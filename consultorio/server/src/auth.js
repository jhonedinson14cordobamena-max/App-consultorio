import { createHmac, timingSafeEqual } from "node:crypto"

const secreto = () => process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD || "cambia-esta-clave"
const firmar = (s) => createHmac("sha256", secreto()).update(s).digest("base64url")

function iguales(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b))
  return x.length === y.length && timingSafeEqual(x, y)
}

export function login(password) {
  if (!password || !iguales(password, process.env.ADMIN_PASSWORD || "cambia-esta-clave")) return null
  const vence = String(Date.now() + 30 * 86400_000) // 30 días
  return `${vence}.${firmar(vence)}`
}

export function requiereSesion(req, res, next) {
  const [vence, firma] = (req.headers.authorization || "").replace(/^Bearer /, "").split(".")
  if (vence && firma && iguales(firma, firmar(vence)) && Number(vence) > Date.now()) return next()
  res.status(401).json({ error: "Sesión no válida" })
}
