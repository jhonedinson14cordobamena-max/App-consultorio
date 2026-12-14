import express from "express"
import { existsSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { rutasApi } from "./rutas/api.js"
import { rutasPublicas } from "./rutas/publico.js"
import { login, requiereSesion } from "./auth.js"
import { rutasWebhook } from "./rutas/webhook.js"

export function crearApp(db) {
  const app = express()
  app.disable("x-powered-by")
  app.use(rutasWebhook(db)) // antes de express.json: necesita el cuerpo crudo para validar la firma
  app.use(express.json())
  app.use(express.urlencoded({ extended: false }))

  app.get("/salud", (req, res) => res.json({ ok: true }))
  app.post("/api/login", (req, res) => {
    const token = login(req.body?.password)
    token ? res.json({ token }) : res.status(401).json({ error: "Contraseña incorrecta" })
  })
  app.use("/api", requiereSesion, rutasApi(db))
  app.use(rutasPublicas(db))

  // Panel React compilado (web/dist), servido por el mismo proceso.
  const dist = fileURLToPath(new URL("../../web/dist", import.meta.url))
  if (existsSync(dist)) {
    app.use(express.static(dist))
    app.get(/^\/(?!api\/).*/, (req, res) => res.sendFile("index.html", { root: dist }))
  }

  app.use((err, req, res, next) => {
    const status = err.status || 500
    if (status >= 500) console.error(err)
    res.status(status).json({ error: status >= 500 ? "Error interno" : err.message })
  })
  return app
}
