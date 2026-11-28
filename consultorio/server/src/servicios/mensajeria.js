/**
 * Envío de mensajes. Con WA_TOKEN y WA_PHONE_ID usa WhatsApp Cloud API;
 * sin ellos queda en modo "simulado" (registra el mensaje y no envía nada),
 * útil para probar la app sin cuentas externas.
 */
const GRAPH = "https://graph.facebook.com/v21.0"

export const canalActivo = () =>
  process.env.WA_TOKEN && process.env.WA_PHONE_ID ? "whatsapp" : "simulado"

async function enviarWhatsApp(telefono, texto) {
  const r = await fetch(`${GRAPH}/${process.env.WA_PHONE_ID}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.WA_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", to: telefono, type: "text", text: { body: texto } }),
  })
  if (!r.ok) throw new Error(`WhatsApp ${r.status}: ${(await r.text()).slice(0, 300)}`)
}

/** Envía y registra en la tabla mensajes. Nunca lanza: devuelve { ok, error }. */
export async function enviarMensaje(db, { pacienteId, telefono, texto }) {
  const canal = canalActivo()
  let error = null
  try {
    if (canal === "whatsapp") await enviarWhatsApp(telefono, texto)
    else console.log(`[simulado] → ${telefono}: ${texto}`)
  } catch (e) {
    error = String(e.message || e)
    console.error("Error enviando mensaje:", error)
  }
  db.prepare(
    "INSERT INTO mensajes (paciente_id, telefono, canal, texto, estado, error) VALUES (?, ?, ?, ?, ?, ?)"
  ).run(pacienteId ?? null, telefono, canal, texto, error ? "fallido" : "enviado", error)
  return { ok: !error, error }
}
