import { leerConfig } from "../db.js"
import { localAUtc, fechaLocal, sumarDias } from "./zona.js"

/**
 * Horarios libres para reserva en línea, según:
 *  horario de atención (tabla horarios) − bloqueos/vacaciones − citas activas − ofertas pendientes.
 * Devuelve [{ inicio, fin }] en UTC, ordenados.
 */
export function horariosLibres(db, { dias, desdeMs, duracionMin } = {}) {
  const cfg = leerConfig(db)
  const zona = cfg.zona_horaria
  const dur = (Number(duracionMin) || Number(cfg.duracion_cita_min)) * 60_000
  const limiteInf = desdeMs ?? Date.now() + Number(cfg.reserva_anticipacion_horas) * 3600_000
  const nDias = Number(dias ?? cfg.reserva_dias)

  const franjas = db.prepare("SELECT dia_semana, inicio, fin FROM horarios ORDER BY inicio").all()
  if (!franjas.length) return []

  const hoy = fechaLocal(new Date(), zona)
  const finRango = localAUtc(sumarDias(hoy, nDias + 1).fecha, "00:00", zona).toISOString()
  const inicioRango = new Date(limiteInf).toISOString()

  // Todo lo que ocupa tiempo en el rango
  const ocupados = [
    ...db.prepare("SELECT inicio, fin FROM citas WHERE estado <> 'cancelada' AND fin > ? AND inicio < ?").all(inicioRango, finRango),
    ...db.prepare("SELECT inicio, fin FROM ofertas WHERE estado = 'pendiente' AND fin > ? AND inicio < ?").all(inicioRango, finRango),
    ...db.prepare("SELECT desde AS inicio, hasta AS fin FROM bloqueos WHERE hasta > ? AND desde < ?").all(inicioRango, finRango),
  ].map((o) => [Date.parse(o.inicio), Date.parse(o.fin)])
  const libre = (a, b) => !ocupados.some(([x, y]) => x < b && y > a)

  const libres = []
  for (let i = 0; i <= nDias; i++) {
    const { fecha, diaSemana } = sumarDias(hoy, i)
    for (const f of franjas.filter((x) => x.dia_semana === diaSemana)) {
      const fin = localAUtc(fecha, f.fin, zona).getTime()
      for (let t = localAUtc(fecha, f.inicio, zona).getTime(); t + dur <= fin; t += dur) {
        if (t >= limiteInf && libre(t, t + dur))
          libres.push({ inicio: new Date(t).toISOString(), fin: new Date(t + dur).toISOString() })
      }
    }
  }
  return libres.sort((a, b) => a.inicio.localeCompare(b.inicio))
}

/** ¿Este inicio exacto es un horario libre reservable? */
export const esHorarioLibre = (db, inicio) =>
  horariosLibres(db).some((h) => h.inicio === new Date(inicio).toISOString())
