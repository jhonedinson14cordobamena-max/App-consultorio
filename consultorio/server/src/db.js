import { DatabaseSync } from "node:sqlite"
import { readFileSync, mkdirSync } from "node:fs"
import { dirname } from "node:path"

export const CONFIG_DEFECTO = {
  nombre_consultorio: "Consultorio",
  zona_horaria: "America/Bogota",
  recordatorios_horas: "24,2",          // horas antes de la cita
  oferta_minutos: "30",                 // tiempo para aceptar un hueco liberado
  duracion_cita_min: "30",
  idioma: "es-CO",                      // idioma de mensajes y páginas del paciente (es-*, en-*)
  reserva_online: "1",                  // página pública /reservar
  reserva_dias: "21",                   // cuántos días hacia adelante se pueden reservar
  reserva_anticipacion_horas: "2",      // mínimo de antelación para reservar
  reserva_max_por_telefono: "2",        // citas futuras por número (evita abusos)
  telefono_medico: "",                  // recibe el resumen diario y puede pedir "hoy" / "mañana"
  resumen_diario_hora: "07:00",         // hora local del resumen ("" = desactivado)
  resena_url: "",                       // enlace de reseñas de Google; vacío = no se pide reseña
  resena_horas: "3",                    // horas después de la consulta
  // Plantillas aprobadas en Meta (vacío = texto libre, solo válido 24 h después de que el paciente escriba)
  plantilla_recordatorio: "",           // {{1}} nombre {{2}} consultorio {{3}} fecha {{4}} enlace
  plantilla_nueva_cita: "",             // {{1}} nombre {{2}} consultorio {{3}} fecha {{4}} enlace
  plantilla_oferta: "",                 // {{1}} nombre {{2}} consultorio {{3}} fecha {{4}} enlace
  plantilla_control: "",                // {{1}} nombre {{2}} consultorio {{3}} enlace
  plantilla_resena: "",                 // {{1}} nombre {{2}} consultorio {{3}} enlace
}

// Primer arranque: lunes a viernes 8–12 y 14–18.
const HORARIO_INICIAL = [1, 2, 3, 4, 5].flatMap((d) => [[d, "08:00", "12:00"], [d, "14:00", "18:00"]])

export function abrirDB(ruta = process.env.DB_PATH || "./datos/consultorio.db") {
  if (ruta !== ":memory:") mkdirSync(dirname(ruta), { recursive: true })
  const db = new DatabaseSync(ruta)
  db.ruta = ruta
  db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;")
  db.exec(readFileSync(new URL("./esquema.sql", import.meta.url), "utf8"))
  const primeraVez = !db.prepare("SELECT 1 FROM configuracion LIMIT 1").get()
  const ins = db.prepare("INSERT OR IGNORE INTO configuracion (clave, valor) VALUES (?, ?)")
  for (const [k, v] of Object.entries(CONFIG_DEFECTO)) ins.run(k, v)
  if (primeraVez) {
    const h = db.prepare("INSERT INTO horarios (dia_semana, inicio, fin) VALUES (?, ?, ?)")
    for (const f of HORARIO_INICIAL) h.run(...f)
  }
  return db
}

export function leerConfig(db) {
  const filas = db.prepare("SELECT clave, valor FROM configuracion WHERE clave NOT LIKE '\\_%' ESCAPE '\\'").all()
  return Object.fromEntries(filas.map((f) => [f.clave, f.valor]))
}

/** Ejecuta fn dentro de una transacción. */
export function transaccion(db, fn) {
  db.exec("BEGIN IMMEDIATE")
  try { const r = fn(); db.exec("COMMIT"); return r }
  catch (e) { db.exec("ROLLBACK"); throw e }
}

/** Estado interno (último resumen, último respaldo…): claves con "_" que el panel no edita. */
export const leerEstado = (db, k) => db.prepare("SELECT valor FROM configuracion WHERE clave = ?").get(`_${k}`)?.valor
export const guardarEstado = (db, k, v) =>
  db.prepare("INSERT INTO configuracion (clave, valor) VALUES (?, ?) ON CONFLICT(clave) DO UPDATE SET valor = excluded.valor").run(`_${k}`, String(v))

export const ahoraISO = () => new Date().toISOString()
