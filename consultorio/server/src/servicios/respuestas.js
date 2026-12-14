/**
 * Respuestas de los pacientes por WhatsApp (webhook):
 *  1 / SI  → confirmar la próxima cita (o tomar el espacio ofrecido)
 *  2 / NO  → cancelar (o rechazar el espacio ofrecido)
 *  3       → enlace para cambiar la fecha
 *  BAJA / STOP → deja de recibir mensajes automáticos;  ALTA / START → vuelve a recibirlos
 * Lo que no se entiende queda en la bandeja del médico ("requiere atención").
 */
import { leerConfig, ahoraISO } from "../db.js"
import { enviarMensaje, marcarLeido } from "./mensajeria.js"
import { cambiarEstado, crearCita } from "./agenda.js"
import { responderOferta } from "./listaEspera.js"
import { textos } from "./textos.js"
import { fechaCfg, urlPublica, soloDigitos } from "./formato.js"
import { resumenDelDia } from "./resumen.js"

const normalizar = (t) => String(t ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim()

const INTENCIONES = [
  ["si", /^(1|si|s|sii+|confirmo|confirmar|confirmado|ok|okey|dale|listo|yes|y|yep|confirm|confirmed)( .*)?$/],
  ["no", /^(2|no|cancelar|cancelo|cancela|cancel|cancelled|no puedo|no voy)( .*)?$/],
  ["cambiar", /^(3|cambiar|cambio|reprogramar|reagendar|otra fecha|reschedule|change)( .*)?$/],
  ["baja", /^(baja|stop|parar|unsubscribe|no mas mensajes)$/],
  ["alta", /^(alta|start|unstop|volver)$/],
]
export const interpretar = (texto) => INTENCIONES.find(([, re]) => re.test(normalizar(texto)))?.[0] ?? null

export async function procesarEntrante(db, { telefono, texto, waId }) {
  telefono = soloDigitos(telefono)
  const cfg = leerConfig(db)
  const T = textos(cfg)
  const paciente = db.prepare("SELECT * FROM pacientes WHERE telefono = ?").get(telefono)

  const { changes, lastInsertRowid } = db.prepare(
    "INSERT OR IGNORE INTO entrantes (wa_id, paciente_id, telefono, texto) VALUES (?, ?, ?, ?)"
  ).run(waId ?? null, paciente?.id ?? null, telefono, String(texto).slice(0, 2000))
  if (!changes) return null // Meta reintentó un mensaje ya procesado
  const entranteId = Number(lastInsertRowid)
  const marcar = (accion, atendido = 1) => {
    db.prepare("UPDATE entrantes SET accion = ?, atendido = ? WHERE id = ?").run(accion, atendido, entranteId)
    return accion
  }
  marcarLeido(waId)
  const responder = (t) => enviarMensaje(db, { pacienteId: paciente?.id, telefono, texto: t })

  // El médico consulta su agenda desde su propio WhatsApp
  if (cfg.telefono_medico && telefono === soloDigitos(cfg.telefono_medico)) {
    const n = normalizar(texto)
    const dias = /manana|tomorrow/.test(n) ? 1 : 0
    marcar("medico") // antes del resumen, para no contarse como pendiente
    await responder(resumenDelDia(db, dias))
    return "medico"
  }

  const intencion = interpretar(texto)
  const reserva = urlPublica("/reservar")
  if (!paciente) {
    await responder(T.wa.desconocido(reserva))
    return marcar("desconocido", 0)
  }

  if (intencion === "baja") {
    db.prepare("UPDATE pacientes SET acepta_mensajes = 0 WHERE id = ?").run(paciente.id)
    await responder(T.wa.baja)
    return marcar("baja")
  }
  if (intencion === "alta") {
    db.prepare("UPDATE pacientes SET acepta_mensajes = 1 WHERE id = ?").run(paciente.id)
    await responder(T.wa.alta)
    return marcar("alta")
  }

  // 1) ¿Tiene un espacio ofrecido de la lista de espera?
  const oferta = db.prepare(
    `SELECT o.* FROM ofertas o JOIN lista_espera le ON le.id = o.lista_espera_id
     WHERE le.paciente_id = ? AND o.estado = 'pendiente' AND o.expira_en > ? ORDER BY o.id DESC LIMIT 1`
  ).get(paciente.id, ahoraISO())
  if (oferta && (intencion === "si" || intencion === "no")) {
    const r = await responderOferta(db, oferta.token, intencion === "si", crearCita)
    await responder(r.cita ? T.wa.ofertaAceptada(fechaCfg(r.cita.inicio, cfg)) : T.ofertaRespuestas[r.clave])
    return marcar(intencion === "si" ? "oferta_si" : "oferta_no")
  }

  // 2) Su próxima cita
  const cita = db.prepare(
    "SELECT * FROM citas WHERE paciente_id = ? AND estado IN ('programada','confirmada') AND inicio > ? ORDER BY inicio LIMIT 1"
  ).get(paciente.id, ahoraISO())
  const cuando = cita && fechaCfg(cita.inicio, cfg)

  if (intencion && !["baja", "alta"].includes(intencion) && !cita) {
    await responder(T.wa.sinCitas(reserva))
    return marcar("sin_citas")
  }
  if (intencion === "si") {
    if (cita.estado === "confirmada") await responder(T.wa.yaConfirmada(cuando))
    else { await cambiarEstado(db, cita.id, "confirmada"); await responder(T.wa.confirmada(cuando)) }
    return marcar("confirmar")
  }
  if (intencion === "no") {
    await cambiarEstado(db, cita.id, "cancelada")
    await responder(T.wa.cancelada(cuando, reserva))
    return marcar("cancelar")
  }
  if (intencion === "cambiar") {
    await responder(T.wa.cambiar(urlPublica(`/c/${cita.token}/cambiar`)))
    return marcar("cambiar")
  }

  // 3) No entendimos: el médico lo verá en la bandeja. Ayuda automática como máximo cada 12 h.
  const ayudaReciente = db.prepare(
    "SELECT 1 FROM entrantes WHERE telefono = ? AND accion = 'ayuda' AND creado_en > ? LIMIT 1"
  ).get(telefono, new Date(Date.now() - 12 * 3600_000).toISOString())
  if (!ayudaReciente) { await responder(T.wa.ayuda(cuando)); return marcar("ayuda", 0) }
  return marcar("atender", 0)
}

/** Extrae los mensajes del cuerpo del webhook de Meta. */
export function mensajesDelWebhook(cuerpo) {
  const salida = []
  for (const e of cuerpo?.entry ?? []) for (const c of e.changes ?? []) for (const m of c.value?.messages ?? []) {
    const texto = m.text?.body ?? m.button?.text ?? m.button?.payload ??
      m.interactive?.button_reply?.title ?? m.interactive?.list_reply?.title ??
      (m.type ? `[${m.type}]` : "")
    salida.push({ telefono: m.from, texto, waId: m.id })
  }
  return salida
}
