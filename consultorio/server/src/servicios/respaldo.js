import { mkdirSync, readdirSync, rmSync, existsSync } from "node:fs"
import { dirname, join } from "node:path"

export const carpetaRespaldos = (db) => process.env.RESPALDOS_DIR || join(dirname(db.ruta), "respaldos")

/** Copia consistente de la base (VACUUM INTO funciona con la app en marcha). */
export function copiarBase(db, destino) {
  if (existsSync(destino)) rmSync(destino)
  db.exec(`VACUUM INTO '${destino.replace(/'/g, "''")}'`)
  return destino
}

/** Respaldo diario con rotación: conserva los últimos `conservar` archivos. */
export function respaldoDiario(db, fecha, conservar = Number(process.env.RESPALDOS_CONSERVAR || 14)) {
  if (!db.ruta || db.ruta === ":memory:") return null
  const dir = carpetaRespaldos(db)
  mkdirSync(dir, { recursive: true })
  const archivo = copiarBase(db, join(dir, `consultorio-${fecha}.db`))
  const viejos = readdirSync(dir).filter((f) => /^consultorio-\d{4}-\d{2}-\d{2}\.db$/.test(f)).sort().slice(0, -conservar)
  for (const f of viejos) rmSync(join(dir, f))
  return archivo
}
