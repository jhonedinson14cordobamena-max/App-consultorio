import { leerConfig } from "../db.js"
import { localAUtc, fechaLocal, sumarDias } from "./zona.js"

const ICONO = { programada: "⏳", confirmada: "✅", completada: "✔️", no_asistio: "❌" }

/** Texto de la agenda de hoy (dias = 0) o mañana (dias = 1) para el médico. */
export function resumenDelDia(db, dias = 0) {
  const cfg = leerConfig(db)
  const zona = cfg.zona_horaria
  const fecha = sumarDias(fechaLocal(new Date(), zona), dias).fecha
  const desde = localAUtc(fecha, "00:00", zona).toISOString()
  const hasta = localAUtc(sumarDias(fecha, 1).fecha, "00:00", zona).toISOString()
  const citas = db.prepare(
    `SELECT c.inicio, c.estado, c.motivo, c.origen, p.nombre FROM citas c JOIN pacientes p ON p.id = c.paciente_id
     WHERE c.estado <> 'cancelada' AND c.inicio >= ? AND c.inicio < ? ORDER BY c.inicio`
  ).all(desde, hasta)
  const hora = (iso) => new Intl.DateTimeFormat("es-CO", { timeZone: zona, hour: "numeric", minute: "2-digit" }).format(new Date(iso))
  const titulo = new Intl.DateTimeFormat("es-CO", { timeZone: zona, weekday: "long", day: "numeric", month: "long" }).format(new Date(desde))
  const espera = db.prepare("SELECT COUNT(*) n FROM lista_espera WHERE estado IN ('esperando','ofrecido')").get().n
  const pendientesBandeja = db.prepare("SELECT COUNT(*) n FROM entrantes WHERE atendido = 0").get().n

  if (!citas.length) return `📅 ${titulo}: no hay citas agendadas.` + (espera ? `\n${espera} paciente(s) en lista de espera.` : "")
  const sinConfirmar = citas.filter((c) => c.estado === "programada").length
  return [
    `📅 ${titulo} · ${citas.length} cita(s)`,
    ...citas.map((c) => `${ICONO[c.estado] ?? "•"} ${hora(c.inicio)} ${c.nombre}${c.motivo ? ` (${c.motivo})` : ""}${c.origen === "online" ? " 🌐" : ""}`),
    "",
    sinConfirmar ? `⏳ ${sinConfirmar} sin confirmar` : "✅ Todas confirmadas",
    espera ? `📋 ${espera} en lista de espera` : null,
    pendientesBandeja ? `💬 ${pendientesBandeja} mensaje(s) de pacientes por revisar` : null,
  ].filter((x) => x !== null).join("\n")
}
