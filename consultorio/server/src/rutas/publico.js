import { Router } from "express"
import { leerConfig, ahoraISO, transaccion } from "../db.js"
import { cambiarEstado, crearCita, reprogramarCita, notificarNuevaCita, ErrorNegocio } from "../servicios/agenda.js"
import { responderOferta } from "../servicios/listaEspera.js"
import { horariosLibres, esHorarioLibre } from "../servicios/disponibilidad.js"
import { enviarMensaje } from "../servicios/mensajeria.js"
import { textos } from "../servicios/textos.js"
import { fechaCfg, soloDigitos, urlPublica } from "../servicios/formato.js"

/**
 * Páginas del paciente: HTML mínimo servido por el backend (sin JS),
 * abre al instante en cualquier celular. Idioma según configuración.
 */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c])

function pagina(cfg, titulo, cuerpo) {
  return `<!doctype html><html lang="${esc(String(cfg.idioma).slice(0, 2))}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${esc(titulo)} · ${esc(cfg.nombre_consultorio)}</title>
<style>
:root{--f:#f4f7f8;--t:#fff;--x:#1d2b30;--s:#5f7378;--b:#dfe6e8;--m:#0e6e6e;--mt:#fff}
@media(prefers-color-scheme:dark){:root{--f:#111a1c;--t:#1a2629;--x:#e4ecee;--s:#93a6ab;--b:#2b3a3e;--m:#3fb3b3;--mt:#08201f}}
body{font-family:system-ui,sans-serif;background:var(--f);color:var(--x);margin:0;padding:24px 16px;box-sizing:border-box}
*{box-sizing:border-box}.c{background:var(--t);border:1px solid var(--b);border-radius:14px;padding:24px;max-width:480px;margin:0 auto;text-align:center}
h1{font-size:1.2rem;margin:0 0 6px}h2{font-size:1rem;margin:20px 0 8px;text-align:left}p{line-height:1.5}small,.s{color:var(--s)}
.f{font-size:1.1rem;font-weight:600;color:var(--m)}form{margin:0}
button,.btn{display:inline-block;border:1px solid var(--b);border-radius:10px;padding:11px 18px;font:inherit;margin:4px;cursor:pointer;background:var(--f);color:var(--x);text-decoration:none}
.si{background:var(--m);color:var(--mt);border-color:var(--m)}
.dia{text-align:left;margin:14px 0 4px;font-weight:600}.dia::first-letter{text-transform:uppercase}
.horas{display:flex;flex-wrap:wrap;gap:6px}.horas .btn{margin:0;padding:8px 12px}
input,textarea{width:100%;font:inherit;padding:10px;border:1px solid var(--b);border-radius:8px;margin:4px 0 10px;background:var(--t);color:var(--x)}
label{display:block;text-align:left;font-size:.9rem}.chk{display:flex;gap:8px;align-items:flex-start;text-align:left}.chk input{width:auto;margin-top:4px}
.err{color:#c0392b}
</style></head><body><div class="c"><h1>${esc(cfg.nombre_consultorio)}</h1>${cuerpo}</div></body></html>`
}

const hora = (iso, cfg) => new Intl.DateTimeFormat(cfg.idioma, { timeZone: cfg.zona_horaria, hour: "numeric", minute: "2-digit" }).format(new Date(iso))
const dia = (iso, cfg) => new Intl.DateTimeFormat(cfg.idioma, { timeZone: cfg.zona_horaria, weekday: "long", day: "numeric", month: "long" }).format(new Date(iso))

/** Lista de horarios agrupada por día; cada uno es un enlace a `base?inicio=…`. */
function listaHorarios(cfg, libres, base, T, maxDias) {
  const porDia = new Map()
  for (const h of libres) {
    const d = dia(h.inicio, cfg)
    if (!porDia.has(d) && porDia.size >= maxDias) break
    if (!porDia.has(d)) porDia.set(d, [])
    porDia.get(d).push(h)
  }
  if (!porDia.size) return `<p class="s">${esc(T.sinHorarios)}</p>`
  let html = ""
  for (const [d, hs] of porDia) html += `<div class="dia">${esc(d)}</div><div class="horas">${hs.map((h) =>
    `<a class="btn" href="${base}?inicio=${encodeURIComponent(h.inicio)}">${esc(hora(h.inicio, cfg))}</a>`).join("")}</div>`
  if (libres.length && porDia.size >= maxDias) html += `<p><a class="btn" href="${base}?dias=${maxDias + 7}">${esc(T.masTarde)}</a></p>`
  return html
}

/** Archivo .ics para "Añadir al calendario" (Google, Apple, Outlook). */
function ics(cita, cfg, T) {
  const f = (iso) => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "")
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Consultorio//ES", "METHOD:PUBLISH", "BEGIN:VEVENT",
    `UID:cita-${cita.id}@consultorio`, `DTSTAMP:${f(new Date().toISOString())}`,
    `DTSTART:${f(cita.inicio)}`, `DTEND:${f(cita.fin)}`,
    `SUMMARY:${T.ics.resumen(cfg.nombre_consultorio).replace(/[,;]/g, " ")}`,
    `DESCRIPTION:${urlPublica(`/c/${cita.token}`)}`,
    "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", "DESCRIPTION:Cita", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR"].join("\r\n")
}

export function rutasPublicas(db) {
  const r = Router()
  const ctx = () => { const cfg = leerConfig(db); return { cfg, T: textos(cfg) } }
  const citaPorToken = (t) => db.prepare(
    "SELECT c.*, p.nombre FROM citas c JOIN pacientes p ON p.id = c.paciente_id WHERE c.token = ?"
  ).get(t)
  const modificable = (c) => c && c.inicio > ahoraISO() && ["programada", "confirmada"].includes(c.estado)
  const asincrono = (fn) => (req, res, next) => Promise.resolve(fn(req, res)).catch(next)

  // ── Mi cita: confirmar, cancelar, cambiar fecha, calendario ──
  r.get("/c/:token", (req, res) => {
    const { cfg, T } = ctx()
    const c = citaPorToken(req.params.token)
    if (!c) return res.status(404).send(pagina(cfg, T.enlaceInvalido, `<p>${esc(T.enlaceInvalido)}</p>`))
    let acciones = ""
    if (modificable(c)) {
      const boton = (accion, texto, clase = "") => `<form method="post" style="display:inline"><input type="hidden" name="accion" value="${accion}"><button class="${clase}">${esc(texto)}</button></form>`
      acciones = (c.estado === "programada" ? boton("confirmar", T.confirmar, "si") : `<p>${esc(T.confirmadaOk)}</p>`) +
        `<a class="btn" href="/c/${esc(c.token)}/cambiar">${esc(T.cambiar)}</a>` + boton("cancelar", T.cancelar) +
        `<p><a class="btn" href="/c/${esc(c.token)}/calendario.ics">📅 ${esc(T.calendario)}</a></p>`
    } else acciones = `<p>${esc(T.estado)}: ${esc(T.estados[c.estado])}</p>`
    res.send(pagina(cfg, fechaCfg(c.inicio, cfg), `<p>${esc(T.hola(c.nombre))}</p><p class="f">${esc(fechaCfg(c.inicio, cfg))}</p>${acciones}`))
  })

  r.post("/c/:token", asincrono(async (req, res) => {
    const { cfg, T } = ctx()
    const c = citaPorToken(req.params.token)
    if (!modificable(c)) return res.status(400).send(pagina(cfg, T.noModificable, `<p>${esc(T.noModificable)}</p>`))
    const accion = req.body?.accion
    if (accion === "confirmar") await cambiarEstado(db, c.id, "confirmada")
    else if (accion === "cancelar") await cambiarEstado(db, c.id, "cancelada")
    else return res.redirect(`/c/${req.params.token}`)
    res.send(pagina(cfg, "OK", `<p>${esc(accion === "confirmar" ? T.graciasConfirmar : T.graciasCancelar)}</p>`))
  }))

  r.get("/c/:token/calendario.ics", (req, res) => {
    const { cfg, T } = ctx()
    const c = citaPorToken(req.params.token)
    if (!c) return res.status(404).end()
    res.type("text/calendar").attachment("cita.ics").send(ics(c, cfg, T))
  })

  r.get("/c/:token/cambiar", (req, res) => {
    const { cfg, T } = ctx()
    const c = citaPorToken(req.params.token)
    if (!modificable(c)) return res.status(400).send(pagina(cfg, T.noModificable, `<p>${esc(T.noModificable)}</p>`))
    const dur = (Date.parse(c.fin) - Date.parse(c.inicio)) / 60_000
    const base = `/c/${esc(c.token)}/cambiar`
    if (req.query.inicio) {
      return res.send(pagina(cfg, T.cambiar, `<p class="f">${esc(fechaCfg(req.query.inicio, cfg))}</p>
        <form method="post"><input type="hidden" name="inicio" value="${esc(req.query.inicio)}"><button class="si">${esc(T.cambiar)}</button></form>
        <a class="btn" href="${base}">${esc(T.volver)}</a>`))
    }
    const libres = horariosLibres(db, { duracionMin: dur })
    res.send(pagina(cfg, T.cambiar, `<p class="s">${esc(T.eligeHorario)}</p>${listaHorarios(cfg, libres, base, T, Number(req.query.dias) || 7)}
      <p><a class="btn" href="/c/${esc(c.token)}">${esc(T.volver)}</a></p>`))
  })

  r.post("/c/:token/cambiar", asincrono(async (req, res) => {
    const { cfg, T } = ctx()
    const c = citaPorToken(req.params.token)
    if (!modificable(c)) return res.status(400).send(pagina(cfg, T.noModificable, `<p>${esc(T.noModificable)}</p>`))
    const dur = (Date.parse(c.fin) - Date.parse(c.inicio)) / 60_000
    const inicio = req.body?.inicio
    if (!horariosLibres(db, { duracionMin: dur }).some((h) => h.inicio === inicio))
      return res.status(409).send(pagina(cfg, T.cambiar, `<p class="err">${esc(T.horarioTomado)}</p><a class="btn" href="/c/${esc(c.token)}/cambiar">${esc(T.volver)}</a>`))
    const nueva = await reprogramarCita(db, c.id, inicio)
    await notificarNuevaCita(db, nueva)
    res.redirect(303, `/c/${nueva.token}`)
  }))

  // ── Oferta de la lista de espera ──
  r.get("/o/:token", (req, res) => {
    const { cfg, T } = ctx()
    const o = db.prepare("SELECT * FROM ofertas WHERE token = ?").get(req.params.token)
    if (!o) return res.status(404).send(pagina(cfg, T.enlaceInvalido, `<p>${esc(T.enlaceInvalido)}</p>`))
    if (o.estado !== "pendiente" || o.expira_en < ahoraISO())
      return res.send(pagina(cfg, T.oferTitulo, `<p>${esc(T.ofertaNoDisponible)}</p>`))
    res.send(pagina(cfg, T.oferTitulo, `<p>${esc(T.oferTitulo)}</p><p class="f">${esc(fechaCfg(o.inicio, cfg))}</p>
      <form method="post" style="display:inline"><input type="hidden" name="acepta" value="1"><button class="si">${esc(T.tomar)}</button></form>
      <form method="post" style="display:inline"><input type="hidden" name="acepta" value="0"><button>${esc(T.noPuedo)}</button></form>`))
  })

  r.post("/o/:token", asincrono(async (req, res) => {
    const { cfg, T } = ctx()
    const r2 = await responderOferta(db, req.params.token, req.body?.acepta === "1", crearCita)
    if (r2.cita) return res.redirect(303, `/c/${r2.cita.token}`)
    res.send(pagina(cfg, "OK", `<p>${esc(T.ofertaRespuestas[r2.clave])}</p>`))
  }))

  // ── Reserva en línea 24/7 ──
  const cerrada = (cfg, T) => pagina(cfg, T.reservarTitulo, `<p>${esc(T.reservaCerrada)}</p>`)

  function formularioDatos(T, extra = "", error = "", v = {}) {
    return `${error ? `<p class="err">${esc(error)}</p>` : ""}<h2>${esc(T.tusDatos)}</h2>
      <label>${esc(T.nombre)}<input name="nombre" required autocomplete="name" value="${esc(v.nombre)}"></label>
      <label>${esc(T.telefono)}<input name="telefono" required inputmode="tel" autocomplete="tel" value="${esc(v.telefono)}"></label>
      ${extra}
      <label class="chk"><input type="checkbox" name="consentimiento" value="1" required>${esc(T.consentimiento)}</label>`
  }

  function paginaReserva(cfg, T, query, error = "", v = {}) {
    if (query.inicio) {
      return pagina(cfg, T.reservarTitulo, `<p class="f">${esc(fechaCfg(query.inicio, cfg))}</p>
        <form method="post">${formularioDatos(T, `<label>${esc(T.motivo)}<input name="motivo" value="${esc(v.motivo)}"></label>`, error, v)}
        <input type="hidden" name="inicio" value="${esc(query.inicio)}"><button class="si">${esc(T.reservar)}</button></form>
        <a class="btn" href="/reservar">${esc(T.volver)}</a>`)
    }
    const libres = horariosLibres(db)
    return pagina(cfg, T.reservarTitulo, `<p class="s">${esc(T.reservarSub)}</p>
      ${error ? `<p class="err">${esc(error)}</p>` : ""}
      ${listaHorarios(cfg, libres, "/reservar", T, Number(query.dias) || 7)}
      <h2>${esc(T.unirse)}</h2><p class="s" style="text-align:left">${esc(T.unirseEspera)}</p>
      <form method="post" action="/reservar/espera">${formularioDatos(T, `<label>${esc(T.preferencia)}<input name="preferencia"></label>`)}
      <button>${esc(T.unirse)}</button></form>`)
  }

  r.get("/reservar", (req, res) => {
    const { cfg, T } = ctx()
    if (cfg.reserva_online !== "1") return res.send(cerrada(cfg, T))
    res.send(paginaReserva(cfg, T, req.query))
  })

  /** Busca al paciente por teléfono o lo crea (consentimiento explícito). */
  function pacienteDesdeFormulario(b, T) {
    const tel = soloDigitos(b.telefono)
    if (!b.nombre?.trim() || tel.length < 8 || b.consentimiento !== "1") throw new ErrorNegocio(T.datosInvalidos)
    const existe = db.prepare("SELECT * FROM pacientes WHERE telefono = ?").get(tel)
    if (existe) { db.prepare("UPDATE pacientes SET acepta_mensajes = 1 WHERE id = ?").run(existe.id); return existe }
    const { lastInsertRowid } = db.prepare("INSERT INTO pacientes (nombre, telefono, acepta_mensajes, notas) VALUES (?, ?, 1, ?)")
      .run(b.nombre.trim().slice(0, 120), tel, `Registrado en línea ${ahoraISO().slice(0, 10)} (consentimiento aceptado)`)
    return db.prepare("SELECT * FROM pacientes WHERE id = ?").get(lastInsertRowid)
  }

  r.post("/reservar", asincrono(async (req, res) => {
    const { cfg, T } = ctx()
    if (cfg.reserva_online !== "1") return res.send(cerrada(cfg, T))
    const b = req.body ?? {}
    let cita
    try {
      cita = transaccion(db, () => {
        if (!esHorarioLibre(db, b.inicio)) throw new ErrorNegocio(T.horarioTomado, 409)
        const p = pacienteDesdeFormulario(b, T)
        const futuras = db.prepare("SELECT COUNT(*) n FROM citas WHERE paciente_id = ? AND estado IN ('programada','confirmada') AND inicio > ?").get(p.id, ahoraISO()).n
        if (futuras >= Number(cfg.reserva_max_por_telefono)) throw new ErrorNegocio(T.limite, 409)
        return { pacienteId: p.id }
      })
      cita = crearCita(db, { ...cita, inicio: b.inicio, motivo: b.motivo?.slice(0, 200) || null, origen: "online" })
    } catch (e) {
      if (!(e instanceof ErrorNegocio)) throw e
      // Cualquier error que no sea de datos o límite = el horario ya no está (p. ej. dos reservas a la vez).
      const propio = [T.datosInvalidos, T.limite].includes(e.message)
      return res.status(e.status).send(paginaReserva(cfg, T, propio ? { inicio: b.inicio } : {}, propio ? e.message : T.horarioTomado, b))
    }
    await notificarNuevaCita(db, cita)
    res.redirect(303, `/c/${cita.token}`)
  }))

  r.post("/reservar/espera", asincrono(async (req, res) => {
    const { cfg, T } = ctx()
    if (cfg.reserva_online !== "1") return res.send(cerrada(cfg, T))
    let p
    try { p = pacienteDesdeFormulario(req.body ?? {}, T) }
    catch (e) { if (!(e instanceof ErrorNegocio)) throw e; return res.status(400).send(paginaReserva(cfg, T, {}, e.message)) }
    const ya = db.prepare("SELECT 1 FROM lista_espera WHERE paciente_id = ? AND estado IN ('esperando','ofrecido')").get(p.id)
    if (!ya) {
      db.prepare("INSERT INTO lista_espera (paciente_id, preferencia) VALUES (?, ?)").run(p.id, req.body.preferencia?.slice(0, 200) || null)
      await enviarMensaje(db, { pacienteId: p.id, telefono: p.telefono, texto: T.enEspera({ nombre: p.nombre, consultorio: cfg.nombre_consultorio }) })
    }
    res.send(pagina(cfg, T.unirse, `<p>${esc(T.enEsperaOk)}</p>`))
  }))

  return r
}
