import { leerConfig, ahoraISO } from "../db.js"
import { enviarMensaje } from "./mensajeria.js"
import { fechaLegible, urlPublica } from "./formato.js"
import { procesarOfertasVencidas } from "./listaEspera.js"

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

    const cuando = fechaLegible(r.inicio, cfg.zona_horaria)
    const accion = r.estado_cita === "confirmada"
      ? `Si necesitas cancelar: ${urlPublica(`/c/${r.token}`)}`
      : `Confirma o cancela aquí: ${urlPublica(`/c/${r.token}`)}`
    const texto = `Hola ${r.nombre.split(" ")[0]}, te recordamos tu cita en ${cfg.nombre_consultorio} el ${cuando}\n${accion}`

    const { ok, error } = await enviarMensaje(db, { pacienteId: r.paciente_id, telefono: r.telefono, texto })
    marcar.run(ok ? "enviado" : "fallido", ahoraISO(), error, r.id)
    if (ok) enviados++
  }
  return enviados
}

export async function ciclo(db) {
  try {
    await enviarRecordatoriosPendientes(db)
    await procesarOfertasVencidas(db)
  } catch (e) {
    console.error("Error en el planificador:", e)
  }
}

/** Revisa cada minuto. Un solo proceso = sin colas ni servicios extra. */
export function iniciarPlanificador(db, cadaMs = 60_000) {
  ciclo(db)
  return setInterval(() => ciclo(db), cadaMs)
}
