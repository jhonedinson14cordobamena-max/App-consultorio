/**
 * Envío de mensajes. Con WA_TOKEN y WA_PHONE_ID usa WhatsApp Cloud API;
 * sin ellos queda en modo "simulado" (registra el mensaje y no envía nada),
 * útil para probar la app sin cuentas externas.
 *
 * Regla de WhatsApp: el texto libre solo se entrega si el paciente escribió en las
 * últimas 24 h. Fuera de esa ventana se usa la plantilla aprobada del tipo de mensaje
 * (configuracion.plantilla_<tipo>), si existe.
 */
import { leerConfig } from "../db.js"

const GRAPH = "https://graph.facebook.com/v21.0"

export const canalActivo = () =>
  process.env.WA_TOKEN && process.env.WA_PHONE_ID ? "whatsapp" : "simulado"

/** "es-CO" → "es", "en-US" → "en_US" (códigos de idioma de plantillas de Meta). */
export const idiomaPlantilla = (idioma) => {
  const [l, r] = String(idioma || "es").split("-")
  return l === "en" && r ? `en_${r.toUpperCase()}` : l
}

async function llamarGraph(cuerpo) {
  const r = await fetch(`${GRAPH}/${process.env.WA_PHONE_ID}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.WA_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", ...cuerpo }),
  })
  if (!r.ok) throw new Error(`WhatsApp ${r.status}: ${(await r.text()).slice(0, 300)}`)
}

/** ¿El paciente escribió en las últimas 24 h? (ventana de servicio de WhatsApp) */
export const ventanaAbierta = (db, telefono) => !!db.prepare(
  "SELECT 1 FROM entrantes WHERE telefono = ? AND creado_en > ? LIMIT 1"
).get(telefono, new Date(Date.now() - 23.5 * 3600_000).toISOString())

/**
 * Envía y registra en la tabla mensajes. Nunca lanza: devuelve { ok, error, via }.
 * plantilla = { tipo: "recordatorio", parametros: [..] } se usa fuera de la ventana de 24 h.
 */
export async function enviarMensaje(db, { pacienteId, telefono, texto, plantilla }) {
  const canal = canalActivo()
  const cfg = leerConfig(db)
  const nombrePlantilla = plantilla && cfg[`plantilla_${plantilla.tipo}`]
  const via = nombrePlantilla && !ventanaAbierta(db, telefono) ? `plantilla:${nombrePlantilla}` : "texto"
  let error = null
  try {
    if (canal === "whatsapp") {
      if (via === "texto") await llamarGraph({ to: telefono, type: "text", text: { body: texto } })
      else await llamarGraph({
        to: telefono, type: "template",
        template: {
          name: nombrePlantilla, language: { code: idiomaPlantilla(cfg.idioma) },
          components: [{ type: "body", parameters: plantilla.parametros.map((t) => ({ type: "text", text: String(t) })) }],
        },
      })
    } else console.log(`[simulado ${via}] → ${telefono}: ${texto}`)
  } catch (e) {
    error = String(e.message || e)
    console.error("Error enviando mensaje:", error)
  }
  db.prepare(
    "INSERT INTO mensajes (paciente_id, telefono, canal, texto, estado, error) VALUES (?, ?, ?, ?, ?, ?)"
  ).run(pacienteId ?? null, telefono, via === "texto" ? canal : `${canal} · ${via}`, texto, error ? "fallido" : "enviado", error)
  return { ok: !error, error, via }
}

/** Marca como leído el mensaje entrante (doble check azul). */
export async function marcarLeido(waId) {
  if (canalActivo() !== "whatsapp" || !waId) return
  await llamarGraph({ status: "read", message_id: waId }).catch(() => {})
}
