import { randomBytes } from "node:crypto"
import { leerConfig, transaccion, ahoraISO } from "../db.js"
import { enviarMensaje } from "./mensajeria.js"
import { fechaLegible, urlPublica } from "./formato.js"

/**
 * Busca a la siguiente persona de la lista de espera que acepte ese horario
 * y le envía una oferta con enlace. Una sola oferta activa por hueco.
 * Devuelve la oferta creada o null si no hay candidatos.
 */
export async function ofrecerHueco(db, inicio, fin) {
  const cfg = leerConfig(db)

  const oferta = transaccion(db, () => {
    // ¿El hueco sigue libre y sin oferta pendiente?
    const ocupado = db.prepare(
      "SELECT 1 FROM citas WHERE estado <> 'cancelada' AND inicio < ? AND fin > ? LIMIT 1"
    ).get(fin, inicio)
    const yaOfrecido = db.prepare(
      "SELECT 1 FROM ofertas WHERE estado = 'pendiente' AND inicio = ? LIMIT 1"
    ).get(inicio)
    if (ocupado || yaOfrecido) return null

    // Primer candidato: mayor prioridad, más antiguo, ventana compatible,
    // y que no haya rechazado / dejado expirar este mismo hueco.
    const candidato = db.prepare(
      `SELECT le.*, p.nombre, p.telefono FROM lista_espera le
       JOIN pacientes p ON p.id = le.paciente_id
       WHERE le.estado = 'esperando' AND p.acepta_mensajes = 1
         AND (le.desde IS NULL OR le.desde <= ?)
         AND (le.hasta IS NULL OR le.hasta >= ?)
         AND NOT EXISTS (SELECT 1 FROM ofertas o WHERE o.lista_espera_id = le.id AND o.inicio = ?)
         AND NOT EXISTS (SELECT 1 FROM citas c WHERE c.paciente_id = le.paciente_id
                         AND c.estado <> 'cancelada' AND c.inicio < ? AND c.fin > ?)
       ORDER BY le.prioridad DESC, le.creado_en ASC, le.id ASC LIMIT 1`
    ).get(inicio, fin, inicio, fin, inicio)
    if (!candidato) return null

    const token = randomBytes(16).toString("base64url")
    const expira = new Date(Date.now() + Number(cfg.oferta_minutos) * 60_000).toISOString()
    const { lastInsertRowid } = db.prepare(
      "INSERT INTO ofertas (lista_espera_id, inicio, fin, token, expira_en) VALUES (?, ?, ?, ?, ?)"
    ).run(candidato.id, inicio, fin, token, expira)
    db.prepare("UPDATE lista_espera SET estado = 'ofrecido' WHERE id = ?").run(candidato.id)
    return { id: Number(lastInsertRowid), token, candidato }
  })
  if (!oferta) return null

  const { candidato, token } = oferta
  await enviarMensaje(db, {
    pacienteId: candidato.paciente_id,
    telefono: candidato.telefono,
    texto:
      `Hola ${candidato.nombre.split(" ")[0]}, se liberó un espacio en ${cfg.nombre_consultorio}: ` +
      `${fechaLegible(inicio, cfg.zona_horaria)}\n` +
      `Tienes ${cfg.oferta_minutos} minutos para tomarlo aquí: ${urlPublica(`/o/${token}`)}`,
  })
  return db.prepare("SELECT * FROM ofertas WHERE id = ?").get(oferta.id)
}

/** El paciente acepta o rechaza la oferta desde el enlace. */
export async function responderOferta(db, token, acepta, crearCita) {
  const of = db.prepare(
    `SELECT o.*, le.paciente_id, le.motivo FROM ofertas o
     JOIN lista_espera le ON le.id = o.lista_espera_id WHERE o.token = ?`
  ).get(token)
  if (!of) return { ok: false, mensaje: "Enlace no válido." }
  if (of.estado !== "pendiente") return { ok: false, mensaje: "Esta oferta ya no está disponible." }
  if (of.expira_en < ahoraISO()) {
    await expirarOferta(db, of)
    return { ok: false, mensaje: "El tiempo para tomar este espacio ya terminó." }
  }

  if (!acepta) {
    db.prepare("UPDATE ofertas SET estado = 'rechazada' WHERE id = ?").run(of.id)
    db.prepare("UPDATE lista_espera SET estado = 'esperando' WHERE id = ?").run(of.lista_espera_id)
    await ofrecerHueco(db, of.inicio, of.fin)
    return { ok: true, mensaje: "Entendido. Sigues en la lista de espera." }
  }

  const duracion = (new Date(of.fin) - new Date(of.inicio)) / 60_000
  let cita
  try {
    cita = crearCita(db, { pacienteId: of.paciente_id, inicio: of.inicio, duracionMin: duracion, motivo: of.motivo, origen: "lista_espera" })
  } catch (e) {
    db.prepare("UPDATE ofertas SET estado = 'anulada' WHERE id = ?").run(of.id)
    db.prepare("UPDATE lista_espera SET estado = 'esperando' WHERE id = ?").run(of.lista_espera_id)
    return { ok: false, mensaje: "Lo sentimos, ese espacio ya fue tomado. Sigues en la lista de espera." }
  }
  db.prepare("UPDATE ofertas SET estado = 'aceptada', cita_id = ? WHERE id = ?").run(cita.id, of.id)
  db.prepare("UPDATE lista_espera SET estado = 'asignado' WHERE id = ?").run(of.lista_espera_id)
  return { ok: true, mensaje: "¡Listo! Tu cita quedó agendada.", cita }
}

async function expirarOferta(db, of) {
  const r = db.prepare("UPDATE ofertas SET estado = 'expirada' WHERE id = ? AND estado = 'pendiente'").run(of.id)
  if (!r.changes) return
  db.prepare("UPDATE lista_espera SET estado = 'esperando' WHERE id = ? AND estado = 'ofrecido'").run(of.lista_espera_id)
  if (new Date(of.inicio).getTime() > Date.now()) await ofrecerHueco(db, of.inicio, of.fin)
}

/** Llamado por el planificador: vence ofertas y pasa el hueco al siguiente. */
export async function procesarOfertasVencidas(db) {
  const vencidas = db.prepare("SELECT * FROM ofertas WHERE estado = 'pendiente' AND expira_en < ?").all(ahoraISO())
  for (const of of vencidas) await expirarOferta(db, of)
  return vencidas.length
}
