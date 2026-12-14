import { Router } from "express"
import { leerConfig, CONFIG_DEFECTO } from "../db.js"
import { crearCita, cambiarEstado, obtenerCita, reprogramarCita, notificarNuevaCita, ErrorNegocio } from "../servicios/agenda.js"
import { horariosLibres } from "../servicios/disponibilidad.js"
import { zonaValida } from "../servicios/zona.js"
import { urlPublica } from "../servicios/formato.js"
import { copiarBase } from "../servicios/respaldo.js"
import { resumenDelDia } from "../servicios/resumen.js"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { rmSync } from "node:fs"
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
    const hace90 = new Date(Date.now() - 90 * 86400_000).toISOString()
    const uno = (sql, ...p) => Object.values(db.prepare(sql).get(...p))[0]
    res.json({
      canal: canalActivo(),
      proximas_7_dias: uno("SELECT COUNT(*) FROM citas WHERE estado IN ('programada','confirmada') AND inicio BETWEEN ? AND ?", ahora, en7),
      sin_confirmar: uno("SELECT COUNT(*) FROM citas WHERE estado = 'programada' AND inicio BETWEEN ? AND ?", ahora, en7),
      en_espera: uno("SELECT COUNT(*) FROM lista_espera WHERE estado IN ('esperando','ofrecido')"),
      recordatorios_hoy: uno("SELECT COUNT(*) FROM recordatorios WHERE estado = 'enviado' AND enviado_en >= ?", ahora.slice(0, 10)),
      huecos_recuperados: uno("SELECT COUNT(*) FROM ofertas WHERE estado = 'aceptada'"),
      reservas_online_30_dias: uno("SELECT COUNT(*) FROM citas WHERE origen = 'online' AND creado_en >= ?", new Date(Date.now() - 30 * 86400_000).toISOString()),
      // Tasa de inasistencia (no-show) de los últimos 90 días
      tasa_inasistencia: (() => {
        const f = db.prepare("SELECT SUM(estado = 'no_asistio') AS no, COUNT(*) AS total FROM citas WHERE estado IN ('completada','no_asistio') AND inicio >= ?").get(hace90)
        return f.total ? Math.round((100 * f.no) / f.total) : null
      })(),
      enlace_reserva: urlPublica("/reservar"),
      bandeja_pendiente: uno("SELECT COUNT(*) FROM entrantes WHERE atendido = 0"),
      controles_pendientes: uno("SELECT COUNT(*) FROM seguimientos WHERE tipo = 'control' AND estado = 'pendiente'"),
      webhook: urlPublica("/webhook/whatsapp"),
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

  /** Derecho al olvido (RGPD/GDPR): borra al paciente, sus citas y su historial de mensajes. */
  r.delete("/pacientes/:id", h((req, res) => {
    const id = Number(req.params.id)
    db.prepare("DELETE FROM mensajes WHERE paciente_id = ?").run(id)
    const { changes } = db.prepare("DELETE FROM pacientes WHERE id = ?").run(id)
    if (!changes) throw new ErrorNegocio("Paciente no encontrado", 404)
    res.json({ ok: true })
  }))

  /** Exportar los datos de un paciente (portabilidad RGPD / solicitud de registros HIPAA). */
  r.get("/pacientes/:id/exportar", h((req, res) => {
    const p = db.prepare("SELECT * FROM pacientes WHERE id = ?").get(req.params.id)
    if (!p) throw new ErrorNegocio("Paciente no encontrado", 404)
    res.attachment(`paciente-${p.id}.json`).json({
      paciente: p,
      citas: db.prepare("SELECT id, inicio, fin, motivo, estado, origen, creado_en FROM citas WHERE paciente_id = ?").all(p.id),
      lista_espera: db.prepare("SELECT * FROM lista_espera WHERE paciente_id = ?").all(p.id),
      mensajes: db.prepare("SELECT canal, texto, estado, creado_en FROM mensajes WHERE paciente_id = ?").all(p.id),
    })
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

  r.post("/citas", h(async (req, res) => {
    const { paciente_id, inicio, duracion_min, motivo } = req.body ?? {}
    const cita = crearCita(db, { pacienteId: paciente_id, inicio, duracionMin: duracion_min, motivo })
    if (req.body.notificar !== false) await notificarNuevaCita(db, cita)
    res.status(201).json(cita)
  }))

  r.patch("/citas/:id", h(async (req, res) => {
    const { estado, inicio, control_meses } = req.body ?? {}
    if (inicio) {
      const nueva = await reprogramarCita(db, Number(req.params.id), inicio)
      await notificarNuevaCita(db, nueva)
      return res.json(nueva)
    }
    if (!ESTADOS.includes(estado)) throw new ErrorNegocio("Estado inválido")
    res.json(await cambiarEstado(db, Number(req.params.id), estado, { controlMeses: control_meses }))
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

  // ── Horario de atención, bloqueos y disponibilidad ──
  const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/
  r.get("/horarios", h((req, res) => res.json(db.prepare("SELECT * FROM horarios ORDER BY dia_semana, inicio").all())))

  /** Reemplaza todo el horario semanal: [{ dia_semana, inicio, fin }]. */
  r.put("/horarios", h((req, res) => {
    const franjas = Array.isArray(req.body) ? req.body : []
    for (const f of franjas)
      if (!(f.dia_semana >= 0 && f.dia_semana <= 6) || !HHMM.test(f.inicio) || !HHMM.test(f.fin) || f.inicio >= f.fin)
        throw new ErrorNegocio("Franja inválida: usa HH:MM y que el inicio sea antes del fin")
    db.exec("BEGIN")
    try {
      db.exec("DELETE FROM horarios")
      const ins = db.prepare("INSERT INTO horarios (dia_semana, inicio, fin) VALUES (?, ?, ?)")
      for (const f of franjas) ins.run(f.dia_semana, f.inicio, f.fin)
      db.exec("COMMIT")
    } catch (e) { db.exec("ROLLBACK"); throw e }
    res.json(db.prepare("SELECT * FROM horarios ORDER BY dia_semana, inicio").all())
  }))

  r.get("/bloqueos", h((req, res) => res.json(db.prepare("SELECT * FROM bloqueos WHERE hasta >= ? ORDER BY desde").all(new Date().toISOString()))))
  r.post("/bloqueos", h((req, res) => {
    const { desde, hasta, motivo } = req.body ?? {}
    const a = new Date(desde), b = new Date(hasta)
    if (isNaN(a) || isNaN(b) || a >= b) throw new ErrorNegocio("Rango inválido")
    const { lastInsertRowid } = db.prepare("INSERT INTO bloqueos (desde, hasta, motivo) VALUES (?, ?, ?)").run(a.toISOString(), b.toISOString(), motivo || null)
    const choques = db.prepare("SELECT COUNT(*) n FROM citas WHERE estado IN ('programada','confirmada') AND inicio < ? AND fin > ?").get(b.toISOString(), a.toISOString()).n
    res.status(201).json({ ...db.prepare("SELECT * FROM bloqueos WHERE id = ?").get(lastInsertRowid), citas_afectadas: choques })
  }))
  r.delete("/bloqueos/:id", h((req, res) => { db.prepare("DELETE FROM bloqueos WHERE id = ?").run(req.params.id); res.json({ ok: true }) }))

  r.get("/disponibles", h((req, res) => res.json(horariosLibres(db, { dias: Number(req.query.dias) || 14, desdeMs: Date.now(), duracionMin: req.query.duracion_min }))))

  // ── Bandeja: lo que escriben los pacientes ──
  r.get("/entrantes", h((req, res) => {
    res.json(db.prepare(
      `SELECT e.*, p.nombre AS paciente_nombre FROM entrantes e
       LEFT JOIN pacientes p ON p.id = e.paciente_id ORDER BY e.atendido, e.id DESC LIMIT 100`
    ).all())
  }))
  r.patch("/entrantes/:id", h((req, res) => {
    db.prepare("UPDATE entrantes SET atendido = ? WHERE id = ?").run(req.body?.atendido === false ? 0 : 1, req.params.id)
    res.json({ ok: true })
  }))

  // ── Seguimientos (reseñas y controles) ──
  r.get("/seguimientos", h((req, res) => {
    res.json(db.prepare(
      `SELECT s.*, p.nombre AS paciente_nombre, p.telefono AS paciente_telefono FROM seguimientos s
       JOIN pacientes p ON p.id = s.paciente_id
       WHERE s.estado = 'pendiente' OR s.enviado_en >= ? ORDER BY s.estado = 'pendiente' DESC, s.programado_para LIMIT 200`
    ).all(new Date(Date.now() - 30 * 86400_000).toISOString()))
  }))
  r.delete("/seguimientos/:id", h((req, res) => {
    db.prepare("UPDATE seguimientos SET estado = 'anulado' WHERE id = ? AND estado = 'pendiente'").run(req.params.id)
    res.json({ ok: true })
  }))

  r.get("/resumen-dia", h((req, res) => res.json({ texto: resumenDelDia(db, Number(req.query.dias) || 0) })))

  /** Descarga una copia completa de la base de datos (respaldo manual). */
  r.get("/respaldo", h((req, res) => {
    if (!db.ruta || db.ruta === ":memory:") throw new ErrorNegocio("Sin base en disco")
    const tmp = join(tmpdir(), `consultorio-${Date.now()}.db`)
    copiarBase(db, tmp)
    res.download(tmp, `consultorio-${new Date().toISOString().slice(0, 10)}.db`, () => rmSync(tmp, { force: true }))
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
    if (req.body?.zona_horaria && !zonaValida(req.body.zona_horaria)) throw new ErrorNegocio("Zona horaria no válida (ej. America/Bogota, Europe/Madrid, America/New_York)")
    if (req.body?.idioma) try { new Intl.DateTimeFormat(req.body.idioma) } catch { throw new ErrorNegocio("Idioma no válido (ej. es-CO, es-ES, en-US)") }
    const hr = req.body?.resumen_diario_hora
    if (hr !== undefined && hr !== "" && !/^([01]\d|2[0-3]):[0-5]\d$/.test(hr)) throw new ErrorNegocio("Hora del resumen inválida (HH:MM)")
    if (req.body?.resena_url && !/^https:\/\//.test(req.body.resena_url)) throw new ErrorNegocio("El enlace de reseñas debe empezar por https://")
    const up = db.prepare("UPDATE configuracion SET valor = ? WHERE clave = ?")
    for (const k of Object.keys(CONFIG_DEFECTO)) if (req.body?.[k] !== undefined) up.run(String(req.body[k]), k)
    res.json(leerConfig(db))
  }))

  return r
}
