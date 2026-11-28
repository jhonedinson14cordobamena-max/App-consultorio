import { abrirDB } from "./db.js"
import { crearApp } from "./app.js"
import { iniciarPlanificador } from "./servicios/planificador.js"
import { canalActivo } from "./servicios/mensajeria.js"

if (!process.env.ADMIN_PASSWORD) console.warn("⚠️  Define ADMIN_PASSWORD (ahora la clave es 'cambia-esta-clave').")

const db = abrirDB()
const puerto = process.env.PORT || 3000
crearApp(db).listen(puerto, () => {
  console.log(`Consultorio en http://localhost:${puerto} · mensajes: ${canalActivo()}`)
  iniciarPlanificador(db)
})
