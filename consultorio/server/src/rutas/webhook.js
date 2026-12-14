import { Router, raw } from "express"
import { createHmac, timingSafeEqual } from "node:crypto"
import { procesarEntrante, mensajesDelWebhook } from "../servicios/respuestas.js"

/**
 * Webhook de WhatsApp Cloud API: Meta envía aquí lo que escriben los pacientes.
 * En Meta → WhatsApp → Configuración: URL = PUBLIC_URL/webhook/whatsapp,
 * token de verificación = WA_VERIFY_TOKEN, suscribirse al campo "messages".
 */
function firmaValida(cuerpo, firma) {
  const secreto = process.env.WA_APP_SECRET
  if (!secreto) return true // sin secreto configurado no se valida (solo para pruebas)
  if (!firma) return false
  const a = Buffer.from("sha256=" + createHmac("sha256", secreto).update(cuerpo).digest("hex"))
  const b = Buffer.from(firma)
  return a.length === b.length && timingSafeEqual(a, b)
}

export function rutasWebhook(db) {
  const r = Router()

  r.get("/webhook/whatsapp", (req, res) => {
    const ok = req.query["hub.mode"] === "subscribe" && process.env.WA_VERIFY_TOKEN &&
      req.query["hub.verify_token"] === process.env.WA_VERIFY_TOKEN
    ok ? res.send(String(req.query["hub.challenge"] ?? "")) : res.sendStatus(403)
  })

  r.post("/webhook/whatsapp", raw({ type: "*/*", limit: "1mb" }), (req, res) => {
    const cuerpo = Buffer.isBuffer(req.body) ? req.body : Buffer.from("")
    if (!firmaValida(cuerpo, req.get("x-hub-signature-256"))) return res.sendStatus(401)
    let datos
    try { datos = JSON.parse(cuerpo.toString("utf8")) } catch { return res.sendStatus(200) }
    res.sendStatus(200) // Meta exige respuesta rápida; se procesa después
    ;(async () => {
      for (const m of mensajesDelWebhook(datos)) {
        try { await procesarEntrante(db, m) } catch (e) { console.error("Error procesando mensaje entrante:", e) }
      }
    })()
  })

  return r
}
