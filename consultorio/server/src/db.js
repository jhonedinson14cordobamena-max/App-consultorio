import { DatabaseSync } from "node:sqlite"
import { readFileSync, mkdirSync } from "node:fs"
import { dirname } from "node:path"

export const CONFIG_DEFECTO = {
  nombre_consultorio: "Consultorio",
  zona_horaria: "America/Bogota",
  recordatorios_horas: "24,2",          // horas antes de la cita
  oferta_minutos: "30",                 // tiempo para aceptar un hueco liberado
  duracion_cita_min: "30",
}

export function abrirDB(ruta = process.env.DB_PATH || "./datos/consultorio.db") {
  if (ruta !== ":memory:") mkdirSync(dirname(ruta), { recursive: true })
  const db = new DatabaseSync(ruta)
  db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;")
  db.exec(readFileSync(new URL("./esquema.sql", import.meta.url), "utf8"))
  const ins = db.prepare("INSERT OR IGNORE INTO configuracion (clave, valor) VALUES (?, ?)")
  for (const [k, v] of Object.entries(CONFIG_DEFECTO)) ins.run(k, v)
  return db
}

export function leerConfig(db) {
  const filas = db.prepare("SELECT clave, valor FROM configuracion").all()
  return Object.fromEntries(filas.map((f) => [f.clave, f.valor]))
}

/** Ejecuta fn dentro de una transacción. */
export function transaccion(db, fn) {
  db.exec("BEGIN IMMEDIATE")
  try { const r = fn(); db.exec("COMMIT"); return r }
  catch (e) { db.exec("ROLLBACK"); throw e }
}

export const ahoraISO = () => new Date().toISOString()
