/**
 * Zonas horarias sin librerías, con horario de verano (Europa / EE. UU.).
 * Se basa en Intl: calcula el desfase real de la zona en cada instante.
 */
function desfaseMs(ts, zona) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: zona, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit",
    }).formatToParts(new Date(ts)).map((x) => [x.type, x.value])
  )
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - ts
}

/** "2026-03-29" + "09:30" en la zona → Date UTC. */
export function localAUtc(fecha, hhmm, zona) {
  const [y, m, d] = fecha.split("-").map(Number)
  const [h, mi] = hhmm.split(":").map(Number)
  const ingenuo = Date.UTC(y, m - 1, d, h, mi)
  let ts = ingenuo - desfaseMs(ingenuo, zona)
  ts = ingenuo - desfaseMs(ts, zona) // segunda pasada: corrige en el día del cambio de hora
  return new Date(ts)
}

/** Fecha local "YYYY-MM-DD" de un instante en la zona. */
export function fechaLocal(fecha, zona) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: zona, year: "numeric", month: "2-digit", day: "2-digit" }).format(fecha)
}

/** Suma días a "YYYY-MM-DD" y devuelve { fecha, diaSemana } (domingo = 0). */
export function sumarDias(fecha, n) {
  const [y, m, d] = fecha.split("-").map(Number)
  const x = new Date(Date.UTC(y, m - 1, d + n))
  return { fecha: x.toISOString().slice(0, 10), diaSemana: x.getUTCDay() }
}

export const zonaValida = (z) => { try { new Intl.DateTimeFormat("en", { timeZone: z }); return true } catch { return false } }
