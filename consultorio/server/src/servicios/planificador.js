import { leerConfig, ahoraISO, leerEstado, guardarEstado } from "../db.js"
import { enviarMensaje } from "./mensajeria.js"
import { fechaCfg, urlPublica, soloDigitos } from "./formato.js"
import { textos } from "./textos.js"
import { procesarOfertasVencidas } from "./listaEspera.js"
import { resumenDelDia } from "./resumen.js"
import { respaldoDiario } from "./respaldo.js"
import { fechaLocal } from "./zona.js"

const primerNombre = (n) => String(n).split(" ")[0]

/** Envía los recordatorios cuya hora ya llegó. */
export async function enviarRecordatoriosPendientes(db) {
  const cfg = leerConfig(db)
  const pendientes = db.prepare(
    `SELECT r.id, r.horas_antes, c.id AS cita_id, c.inicio, c.token, c.estado AS estado_cita,
            p.id AS paciente_id, p.nombre, p.telefono, p.acepta_mensajes
     FROM recordatorios r
     JOIN citas c ON c.id = r.cita_id
     JOIN pacientes p ON p.id = c.paciente_id
     WHERE r.estado = 'pendiente' AND r.programado_para <= ?
     ORDER BY r.programado_para LIMIT 50`
  ).all(ahoraISO())

  const marcar = db.prepare("UPDATE recordatorios SET estado = ?, enviado_en = ?, error = ? WHERE id = ?")
  let enviados = 0
  for (const r of pendientes) {
    const vigente = ["programada", "confirmada"].includes(r.estado_cita) && r.inicio > ahoraISO()
    if (!vigente || !r.acepta_mensajes) { marcar.run("omitido", null, null, r.id); continue }

    const url = urlPublica(`/c/${r.token}`)
    const cuando = fechaCfg(r.inicio, cfg)
    const texto = textos(cfg).recordatorio({
      nombre: r.nombre, consultorio: cfg.nombre_consultorio, cuando, url, confirmada: r.estado_cita === "confirmada",
    })
    const { ok, error } = await enviarMensaje(db, {
      pacienteId: r.paciente_id, telefono: r.telefono, texto,
      plantilla: { tipo: "recordatorio", parametros: [primerNombre(r.nombre), cfg.nombre_consultorio, cuando, url] },
    })
    marcar.run(ok ? "enviado" : "fallido", ahoraISO(), error, r.id)
    if (ok) enviados++
  }
  return enviados
}

/** Reseña tras la consulta y recordatorio de control. */
export async function enviarSeguimientosPendientes(db) {
  const cfg = leerConfig(db)
  const T = textos(cfg)
  const pendientes = db.prepare(
    `SELECT s.*, p.nombre, p.telefono, p.acepta_mensajes FROM seguimientos s
     JOIN pacientes p ON p.id = s.paciente_id
     WHERE s.estado = 'pendiente' AND s.programado_para <= ? ORDER BY s.programado_para LIMIT 50`
  ).all(ahoraISO())
  const marcar = db.prepare("UPDATE seguimientos SET estado = ?, enviado_en = ? WHERE id = ?")
  let enviados = 0
  for (const s of pendientes) {
    // Si ya tiene una cita futura, el control sobra
    const tieneCita = db.prepare("SELECT 1 FROM citas WHERE paciente_id = ? AND estado IN ('programada','confirmada') AND inicio > ?").get(s.paciente_id, ahoraISO())
    if (!s.acepta_mensajes || (s.tipo === "control" && tieneCita) || (s.tipo === "resena" && !cfg.resena_url)) {
      marcar.run("omitido", null, s.id); continue
    }
    const url = s.tipo === "resena" ? cfg.resena_url : urlPublica("/reservar")
    const datos = { nombre: s.nombre, consultorio: cfg.nombre_consultorio, url }
    const { ok } = await enviarMensaje(db, {
      pacienteId: s.paciente_id, telefono: s.telefono, texto: T[s.tipo](datos),
      plantilla: { tipo: s.tipo, parametros: [primerNombre(s.nombre), cfg.nombre_consultorio, url] },
    })
    marcar.run(ok ? "enviado" : "fallido", ahoraISO(), s.id)
    if (ok) enviados++
  }
  return enviados
}

const horaLocal = (zona) => new Intl.DateTimeFormat("en-GB", { timeZone: zona, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date())

/** Agenda del día al WhatsApp del médico, una vez al día a la hora configurada. */
export async function enviarResumenDiario(db) {
  const cfg = leerConfig(db)
  if (!cfg.telefono_medico || !cfg.resumen_diario_hora) return false
  const hoy = fechaLocal(new Date(), cfg.zona_horaria)
  if (leerEstado(db, "resumen_ultimo") === hoy || horaLocal(cfg.zona_horaria) < cfg.resumen_diario_hora) return false
  guardarEstado(db, "resumen_ultimo", hoy)
  await enviarMensaje(db, { telefono: soloDigitos(cfg.telefono_medico), texto: resumenDelDia(db, 0) })
  return true
}

export function respaldoSiToca(db) {
  const hoy = fechaLocal(new Date(), leerConfig(db).zona_horaria)
  if (leerEstado(db, "respaldo_ultimo") === hoy) return null
  const archivo = respaldoDiario(db, hoy)
  guardarEstado(db, "respaldo_ultimo", hoy)
  if (archivo) console.log("Respaldo creado:", archivo)
  return archivo
}

export async function ciclo(db) {
  for (const tarea of [enviarRecordatoriosPendientes, procesarOfertasVencidas, enviarSeguimientosPendientes, enviarResumenDiario, respaldoSiToca]) {
    try { await tarea(db) } catch (e) { console.error(`Error en el planificador (${tarea.name}):`, e) }
  }
}

/** Revisa cada minuto. Un solo proceso = sin colas ni servicios extra. */
export function iniciarPlanificador(db, cadaMs = 60_000) {
  ciclo(db)
  return setInterval(() => ciclo(db), cadaMs)
}
