import { Router } from "express"
import { leerConfig, ahoraISO } from "../db.js"
import { cambiarEstado, crearCita } from "../servicios/agenda.js"
import { responderOferta } from "../servicios/listaEspera.js"
import { fechaLegible } from "../servicios/formato.js"

/**
 * Páginas que abre el paciente desde el enlace del mensaje.
 * HTML mínimo servido por el backend: funciona en cualquier celular sin cargar React.
 */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c])

function pagina(titulo, cuerpo) {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titulo)}</title>
<style>
body{font-family:system-ui,sans-serif;background:#f4f7f8;color:#1d2b30;margin:0;display:grid;place-items:center;min-height:100vh;padding:16px;box-sizing:border-box}
.c{background:#fff;border-radius:14px;padding:28px;max-width:420px;width:100%;box-shadow:0 4px 20px #0001;text-align:center}
h1{font-size:1.2rem;margin:0 0 6px}p{line-height:1.5}.f{font-size:1.1rem;font-weight:600;color:#0e6e6e}
form{display:inline}button{border:0;border-radius:10px;padding:12px 20px;font-size:1rem;margin:6px;cursor:pointer}
.si{background:#0e6e6e;color:#fff}.no{background:#eef1f2;color:#1d2b30}
</style></head><body><div class="c">${cuerpo}</div></body></html>`
}

export function rutasPublicas(db) {
  const r = Router()
  const citaPorToken = (t) => db.prepare(
    "SELECT c.*, p.nombre FROM citas c JOIN pacientes p ON p.id = c.paciente_id WHERE c.token = ?"
  ).get(t)

  r.get("/c/:token", (req, res) => {
    const cfg = leerConfig(db)
    const c = citaPorToken(req.params.token)
    if (!c) return res.status(404).send(pagina("No encontrada", "<h1>Enlace no válido</h1>"))
    const cuando = `<p class="f">${esc(fechaLegible(c.inicio, cfg.zona_horaria))}</p>`
    let acciones = ""
    if (c.inicio > ahoraISO() && c.estado === "programada")
      acciones = `<form method="post"><input type="hidden" name="accion" value="confirmar"><button class="si">Confirmo mi asistencia</button></form>
                  <form method="post"><input type="hidden" name="accion" value="cancelar"><button class="no">Cancelar cita</button></form>`
    else if (c.inicio > ahoraISO() && c.estado === "confirmada")
      acciones = `<p>✅ Cita confirmada.</p><form method="post"><input type="hidden" name="accion" value="cancelar"><button class="no">Cancelar cita</button></form>`
    else acciones = `<p>Estado: ${esc(c.estado.replace("_", " "))}</p>`
    res.send(pagina("Tu cita", `<h1>${esc(cfg.nombre_consultorio)}</h1><p>Hola ${esc(c.nombre)}, tu cita es:</p>${cuando}${acciones}`))
  })

  r.post("/c/:token", async (req, res, next) => {
    try {
      const cfg = leerConfig(db)
      const c = citaPorToken(req.params.token)
      if (!c || c.inicio <= ahoraISO() || !["programada", "confirmada"].includes(c.estado))
        return res.status(400).send(pagina("No disponible", "<h1>Esta cita ya no se puede modificar</h1>"))
      const accion = req.body?.accion
      if (accion === "confirmar") await cambiarEstado(db, c.id, "confirmada")
      else if (accion === "cancelar") await cambiarEstado(db, c.id, "cancelada")
      else return res.redirect(`/c/${req.params.token}`)
      const msg = accion === "confirmar" ? "¡Gracias! Tu cita quedó confirmada." : "Tu cita fue cancelada. Gracias por avisarnos."
      res.send(pagina("Listo", `<h1>${esc(cfg.nombre_consultorio)}</h1><p>${msg}</p>`))
    } catch (e) { next(e) }
  })

  r.get("/o/:token", (req, res) => {
    const cfg = leerConfig(db)
    const o = db.prepare("SELECT * FROM ofertas WHERE token = ?").get(req.params.token)
    if (!o) return res.status(404).send(pagina("No encontrada", "<h1>Enlace no válido</h1>"))
    if (o.estado !== "pendiente" || o.expira_en < ahoraISO())
      return res.send(pagina("No disponible", `<h1>${esc(cfg.nombre_consultorio)}</h1><p>Este espacio ya no está disponible. Sigues en la lista de espera.</p>`))
    res.send(pagina("Espacio disponible", `<h1>${esc(cfg.nombre_consultorio)}</h1>
      <p>Se liberó un espacio para ti:</p><p class="f">${esc(fechaLegible(o.inicio, cfg.zona_horaria))}</p>
      <form method="post"><input type="hidden" name="acepta" value="1"><button class="si">Tomar este espacio</button></form>
      <form method="post"><input type="hidden" name="acepta" value="0"><button class="no">No puedo</button></form>`))
  })

  r.post("/o/:token", async (req, res, next) => {
    try {
      const cfg = leerConfig(db)
      const r2 = await responderOferta(db, req.params.token, req.body?.acepta === "1", crearCita)
      const extra = r2.cita ? `<p class="f">${esc(fechaLegible(r2.cita.inicio, cfg.zona_horaria))}</p>` : ""
      res.send(pagina("Respuesta", `<h1>${esc(cfg.nombre_consultorio)}</h1><p>${esc(r2.mensaje)}</p>${extra}`))
    } catch (e) { next(e) }
  })

  return r
}
