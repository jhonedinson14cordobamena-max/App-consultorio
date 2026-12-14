import { randomBytes } from "node:crypto"
import { leerConfig, transaccion, ahoraISO } from "../db.js"
import { ofrecerHueco } from "./listaEspera.js"
import { enviarMensaje } from "./mensajeria.js"
import { textos } from "./textos.js"
import { fechaCfg, urlPublica } from "./formato.js"

export const nuevoToken = () => randomBytes(16).toString("base64url")

export class ErrorNegocio extends Error {
  constructor(msg, status = 400) { super(msg); this.status = status }
}

/** ¿Hay alguna cita activa que se cruce con [inicio, fin)? */
export function horarioOcupado(db, inicio, fin, excluirId = 0) {
  return !!db.prepare(
    `SELECT 1 FROM citas
     WHERE estado NOT IN ('cancelada') AND id <> ? AND inicio < ? AND fin > ? LIMIT 1`
  ).get(excluirId, fin, inicio)
}

function programarRecordatorios(db, citaId, inicio) {
  const horas = leerConfig(db).recordatorios_horas
    .split(",").map((h) => parseInt(h, 10)).filter((h) => h > 0)
  const ahora = Date.now()
  const ins = db.prepare(
    "INSERT OR IGNORE INTO recordatorios (cita_id, horas_antes, programado_para, estado) VALUES (?, ?, ?, ?)"
  )
  for (const h of horas) {
    const cuando = new Date(new Date(inicio).getTime() - h * 3600_000)
    // Si ya pasó la hora del recordatorio (cita agendada con poca antelación), se omite.
    ins.run(citaId, h, cuando.toISOString(), cuando.getTime() < ahora ? "omitido" : "pendiente")
  }
}

/** Crea una cita validando el cruce de horarios y programa sus recordatorios. */
export function crearCita(db, { pacienteId, inicio, duracionMin, motivo, origen = "manual", excluirId = 0 }) {
  const ini = new Date(inicio)
  if (isNaN(ini)) throw new ErrorNegocio("Fecha de inicio inválida")
  const dur = Number(duracionMin) || Number(leerConfig(db).duracion_cita_min)
  const fin = new Date(ini.getTime() + dur * 60_000).toISOString()
  const iniISO = ini.toISOString()

  return transaccion(db, () => {
    if (!db.prepare("SELECT 1 FROM pacientes WHERE id = ?").get(pacienteId))
      throw new ErrorNegocio("Paciente no existe", 404)
    if (horarioOcupado(db, iniISO, fin, excluirId)) throw new ErrorNegocio("Ese horario ya está ocupado", 409)
    const { lastInsertRowid } = db.prepare(
      "INSERT INTO citas (paciente_id, inicio, fin, motivo, token, origen) VALUES (?, ?, ?, ?, ?, ?)"
    ).run(pacienteId, iniISO, fin, motivo ?? null, nuevoToken(), origen)
    const id = Number(lastInsertRowid)
    programarRecordatorios(db, id, iniISO)
    return obtenerCita(db, id)
  })
}

export function obtenerCita(db, id) {
  return db.prepare(
    `SELECT c.*, p.nombre AS paciente_nombre, p.telefono AS paciente_telefono
     FROM citas c JOIN pacientes p ON p.id = c.paciente_id WHERE c.id = ?`
  ).get(id)
}

/** Cambia el estado. Si se cancela una cita futura, el hueco se ofrece a la lista de espera. */
export async function cambiarEstado(db, id, estado, { controlMeses } = {}) {
  const cita = obtenerCita(db, id)
  if (!cita) throw new ErrorNegocio("Cita no encontrada", 404)
  if (cita.estado === estado) return cita
  if (cita.estado === "cancelada") throw new ErrorNegocio("La cita ya estaba cancelada")

  db.prepare("UPDATE citas SET estado = ?, actualizado_en = ? WHERE id = ?").run(estado, ahoraISO(), id)
  if (estado === "cancelada") {
    db.prepare("UPDATE recordatorios SET estado = 'omitido' WHERE cita_id = ? AND estado = 'pendiente'").run(id)
    if (new Date(cita.inicio).getTime() > Date.now()) await ofrecerHueco(db, cita.inicio, cita.fin)
  }
  if (estado === "completada") programarSeguimientos(db, cita, Number(controlMeses) || 0)
  return obtenerCita(db, id)
}

/** Mensaje inmediato al agendar, con el enlace para confirmar / cambiar / añadir al calendario. */
export async function notificarNuevaCita(db, cita) {
  const p = db.prepare("SELECT * FROM pacientes WHERE id = ?").get(cita.paciente_id)
  if (!p?.acepta_mensajes) return
  const cfg = leerConfig(db)
  await enviarMensaje(db, {
    pacienteId: p.id, telefono: p.telefono,
    texto: textos(cfg).nuevaCita({ nombre: p.nombre, consultorio: cfg.nombre_consultorio, cuando: fechaCfg(cita.inicio, cfg), url: urlPublica(`/c/${cita.token}`) }),
    plantilla: { tipo: "nueva_cita", parametros: [p.nombre.split(" ")[0], cfg.nombre_consultorio, fechaCfg(cita.inicio, cfg), urlPublica(`/c/${cita.token}`)] },
  })
}

/**
 * El paciente (o el médico) cambia la fecha: se crea la cita nueva y se cancela la anterior,
 * cuyo horario pasa automáticamente a la lista de espera.
 */
export async function reprogramarCita(db, id, nuevoInicio) {
  const vieja = obtenerCita(db, id)
  if (!vieja) throw new ErrorNegocio("Cita no encontrada", 404)
  if (!["programada", "confirmada"].includes(vieja.estado)) throw new ErrorNegocio("Esta cita ya no se puede cambiar")
  const duracion = (Date.parse(vieja.fin) - Date.parse(vieja.inicio)) / 60_000
  const nueva = crearCita(db, { pacienteId: vieja.paciente_id, inicio: nuevoInicio, duracionMin: duracion, motivo: vieja.motivo, origen: vieja.origen, excluirId: vieja.id })
  await cambiarEstado(db, vieja.id, "cancelada")
  return nueva
}

/** Tras la consulta: pedir reseña (si hay enlace configurado) y recordar el control en N meses. */
export function programarSeguimientos(db, cita, controlMeses = 0) {
  const cfg = leerConfig(db)
  const ins = db.prepare("INSERT OR IGNORE INTO seguimientos (tipo, paciente_id, cita_id, programado_para, motivo) VALUES (?, ?, ?, ?, ?)")
  if (cfg.resena_url) {
    const base = Math.max(Date.parse(cita.fin), Date.now())
    ins.run("resena", cita.paciente_id, cita.id, new Date(base + Number(cfg.resena_horas || 0) * 3600_000).toISOString(), null)
  }
  if (controlMeses > 0) {
    const d = new Date(cita.inicio)
    d.setUTCMonth(d.getUTCMonth() + controlMeses)
    ins.run("control", cita.paciente_id, cita.id, d.toISOString(), cita.motivo)
  }
}
