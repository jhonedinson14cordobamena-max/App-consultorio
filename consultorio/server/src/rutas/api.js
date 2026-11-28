import { Router } from "express"
import { leerConfig, CONFIG_DEFECTO } from "../db.js"
import { crearCita, cambiarEstado, obtenerCita, ErrorNegocio } from "../servicios/agenda.js"
import { ofrecerHueco } from "../servicios/listaEspera.js"
import { canalActivo } from "../servicios/mensajeria.js"
import { soloDigitos } from "../servicios/formato.js"

const ESTADOS = ["programada", "confirmada", "cancelada", "completada", "no_asistio"]

// Envuelve handlers async para que los errores lleguen al manejador central.
const h = (fn) => (req, res, next) => Promise.resolve(fn(req, res)).catch(next)

export function rutasApi(db) {
  const r = Router()

  // ── Resumen ──
  r.get("/resumen", h((req, res) => {
    const ahora = new Date().toISOString()
    const en7 = new Date(Date.now() + 7 * 86400_000).toISOString()
    const uno = (sql, ...p) => Object.values(db.prepare(sql).get(...p))[0]
    res.json({
      canal: canalActivo(),
      proximas_7_dias: uno("SELECT COUNT(*) FROM citas WHERE estado IN ('programada','confirmada') AND inicio BETWEEN ? AND ?", ahora, en7),
      sin_confirmar: uno("SELECT COUNT(*) FROM citas WHERE estado = 'programada' AND inicio BETWEEN ? AND ?", ahora, en7),
      en_espera: uno("SELECT COUNT(*) FROM lista_espera WHERE estado IN ('esperando','ofrecido')"),
      recordatorios_hoy: uno("SELECT COUNT(*) FROM recordatorios WHERE estado = 'enviado' AND enviado_en >= ?", ahora.slice(0, 10)),
      huecos_recuperados: uno("SELECT COUNT(*) FROM ofertas WHERE estado = 'aceptada'"),
    })
  }))

  // ── Pacientes ──
  r.get("/pacientes", h((req, res) => {
    const q = `%${req.query.q ?? ""}%`
    res.json(db.prepare(
      "SELECT * FROM pacientes WHERE nombre LIKE ? OR telefono LIKE ? ORDER BY nombre LIMIT 200"
    ).all(q, q))
  }))

  r.post("/pacientes", h((req, res) => {
    const { nombre, telefono, email, notas, acepta_mensajes = true } = req.body ?? {}
    const tel = soloDigitos(telefono)
    if (!nombre?.trim() || tel.length < 8) throw new ErrorNegocio("Nombre y teléfono (con indicativo) son obligatorios")
    if (db.prepare("SELECT 1 FROM pacientes WHERE telefono = ?").get(tel)) throw new ErrorNegocio("Ya existe un paciente con ese teléfono", 409)
    const { lastInsertRowid } = db.prepare(
      "INSERT INTO pacientes (nombre, telefono, email, notas, acepta_mensajes) VALUES (?, ?, ?, ?, ?)"
    ).run(nombre.trim(), tel, email || null, notas || null, acepta_mensajes ? 1 : 0)
    res.status(201).json(db.prepare("SELECT * FROM pacientes WHERE id = ?").get(lastInsertRowid))
  }))

  r.put("/pacientes/:id", h((req, res) => {
    const p = db.prepare("SELECT * FROM pacientes WHERE id = ?").get(req.params.id)
    if (!p) throw new ErrorNegocio("Paciente no encontrado", 404)
    const b = { ...p, ...req.body }
    db.prepare("UPDATE pacientes SET nombre = ?, telefono = ?, email = ?, notas = ?, acepta_mensajes = ? WHERE id = ?")
      .run(b.nombre, soloDigitos(b.telefono), b.email || null, b.notas || null, b.acepta_mensajes ? 1 : 0, p.id)
    res.json(db.prepare("SELECT * FROM pacientes WHERE id = ?").get(p.id))
  }))

  // ── Citas ──
  r.get("/citas", h((req, res) => {
    const desde = req.query.desde || new Date(Date.now() - 86400_000).toISOString()
    const hasta = req.query.hasta || new Date(Date.now() + 30 * 86400_000).toISOString()
    res.json(db.prepare(
      `SELECT c.*, p.nombre AS paciente_nombre, p.telefono AS paciente_telefono,
              (SELECT COUNT(*) FROM recordatorios r WHERE r.cita_id = c.id AND r.estado = 'enviado') AS recordatorios_enviados
       FROM citas c JOIN pacientes p ON p.id = c.paciente_id
       WHERE c.inicio BETWEEN ? AND ? ORDER BY c.inicio`
    ).all(desde, hasta))
  }))

  r.post("/citas", h((req, res) => {
    const { paciente_id, inicio, duracion_min, motivo } = req.body ?? {}
    res.status(201).json(crearCita(db, { pacienteId: paciente_id, inicio, duracionMin: duracion_min, motivo }))
  }))

  r.patch("/citas/:id", h(async (req, res) => {
    const { estado } = req.body ?? {}
    if (!ESTADOS.includes(estado)) throw new ErrorNegocio("Estado inválido")
    res.json(await cambiarEstado(db, Number(req.params.id), estado))
  }))

  r.get("/citas/:id", h((req, res) => {
    const c = obtenerCita(db, req.params.id)
    if (!c) throw new ErrorNegocio("Cita no encontrada", 404)
    c.recordatorios = db.prepare("SELECT * FROM recordatorios WHERE cita_id = ? ORDER BY programado_para").all(c.id)
    res.json(c)
  }))

  // ── Lista de espera ──
  r.get("/lista-espera", h((req, res) => {
    res.json(db.prepare(
      `SELECT le.*, p.nombre AS paciente_nombre, p.telefono AS paciente_telefono,
              (SELECT o.expira_en FROM ofertas o WHERE o.lista_espera_id = le.id AND o.estado = 'pendiente') AS oferta_expira
       FROM lista_espera le JOIN pacientes p ON p.id = le.paciente_id
       WHERE le.estado IN ('esperando','ofrecido') OR le.creado_en >= ?
       ORDER BY CASE le.estado WHEN 'ofrecido' THEN 0 WHEN 'esperando' THEN 1 ELSE 2 END,
                le.prioridad DESC, le.creado_en`
    ).all(new Date(Date.now() - 14 * 86400_000).toISOString()))
  }))

  r.post("/lista-espera", h((req, res) => {
    const { paciente_id, motivo, preferencia, desde, hasta, prioridad = 0 } = req.body ?? {}
    if (!db.prepare("SELECT 1 FROM pacientes WHERE id = ?").get(paciente_id)) throw new ErrorNegocio("Paciente no existe", 404)
    const iso = (v) => (v ? new Date(v).toISOString() : null)
    const { lastInsertRowid } = db.prepare(
      "INSERT INTO lista_espera (paciente_id, motivo, preferencia, desde, hasta, prioridad) VALUES (?, ?, ?, ?, ?, ?)"
    ).run(paciente_id, motivo || null, preferencia || null, iso(desde), iso(hasta), Number(prioridad) || 0)
    res.status(201).json(db.prepare("SELECT * FROM lista_espera WHERE id = ?").get(lastInsertRowid))
  }))

  r.patch("/lista-espera/:id", h((req, res) => {
    const { estado, prioridad } = req.body ?? {}
    if (estado === "retirado") {
      db.prepare("UPDATE ofertas SET estado = 'anulada' WHERE lista_espera_id = ? AND estado = 'pendiente'").run(req.params.id)
      db.prepare("UPDATE lista_espera SET estado = 'retirado' WHERE id = ?").run(req.params.id)
    }
    if (prioridad !== undefined) db.prepare("UPDATE lista_espera SET prioridad = ? WHERE id = ?").run(Number(prioridad), req.params.id)
    res.json(db.prepare("SELECT * FROM lista_espera WHERE id = ?").get(req.params.id))
  }))

  /** Ofrecer manualmente un horario libre a la lista de espera. */
  r.post("/lista-espera/ofrecer", h(async (req, res) => {
    const { inicio, duracion_min } = req.body ?? {}
    const ini = new Date(inicio)
    if (isNaN(ini) || ini < new Date()) throw new ErrorNegocio("Indica un horario futuro")
    const dur = Number(duracion_min) || Number(leerConfig(db).duracion_cita_min)
    const oferta = await ofrecerHueco(db, ini.toISOString(), new Date(ini.getTime() + dur * 60_000).toISOString())
    if (!oferta) throw new ErrorNegocio("No hay nadie en espera para ese horario, o ya está ocupado / ofrecido", 409)
    res.status(201).json(oferta)
  }))

  // ── Mensajes y configuración ──
  r.get("/mensajes", h((req, res) => {
    res.json(db.prepare(
      `SELECT m.*, p.nombre AS paciente_nombre FROM mensajes m
       LEFT JOIN pacientes p ON p.id = m.paciente_id ORDER BY m.id DESC LIMIT 100`
    ).all())
  }))

  r.get("/configuracion", h((req, res) => res.json(leerConfig(db))))

  r.put("/configuracion", h((req, res) => {
    const up = db.prepare("UPDATE configuracion SET valor = ? WHERE clave = ?")
    for (const k of Object.keys(CONFIG_DEFECTO)) if (req.body?.[k] !== undefined) up.run(String(req.body[k]), k)
    res.json(leerConfig(db))
  }))

  return r
}
