import { test, beforeEach } from "node:test"
import assert from "node:assert/strict"
import { abrirDB } from "../src/db.js"
import { crearApp } from "../src/app.js"
import { crearCita, cambiarEstado } from "../src/servicios/agenda.js"
import { responderOferta, procesarOfertasVencidas } from "../src/servicios/listaEspera.js"
import { enviarRecordatoriosPendientes } from "../src/servicios/planificador.js"

delete process.env.WA_TOKEN // siempre modo simulado en pruebas
console.log = () => {}

let db
const enHoras = (h) => new Date(Date.now() + h * 3600_000).toISOString()
const paciente = (nombre, tel) =>
  Number(db.prepare("INSERT INTO pacientes (nombre, telefono) VALUES (?, ?)").run(nombre, tel).lastInsertRowid)
const enEspera = (pid, prioridad = 0) =>
  Number(db.prepare("INSERT INTO lista_espera (paciente_id, prioridad) VALUES (?, ?)").run(pid, prioridad).lastInsertRowid)
const mensajesA = (tel) => db.prepare("SELECT texto FROM mensajes WHERE telefono = ?").all(tel).map((m) => m.texto)

beforeEach(() => { db = abrirDB(":memory:") })

test("crear cita programa recordatorios y omite los que ya pasaron", () => {
  const p = paciente("Ana Ruiz", "573001111111")
  const c = crearCita(db, { pacienteId: p, inicio: enHoras(5) })
  const r = db.prepare("SELECT horas_antes, estado FROM recordatorios WHERE cita_id = ? ORDER BY horas_antes").all(c.id)
  assert.deepEqual(r.map((x) => [x.horas_antes, x.estado]), [[2, "pendiente"], [24, "omitido"]])
})

test("no permite citas que se cruzan", () => {
  const p = paciente("Ana", "573001111111")
  crearCita(db, { pacienteId: p, inicio: enHoras(48), duracionMin: 30 })
  assert.throws(() => crearCita(db, { pacienteId: p, inicio: new Date(Date.parse(enHoras(48)) + 15 * 60_000).toISOString() }), /ocupado/)
})

test("envía el recordatorio vencido una sola vez, con enlace", async () => {
  const p = paciente("Ana Ruiz", "573001111111")
  const c = crearCita(db, { pacienteId: p, inicio: enHoras(30) })
  db.prepare("UPDATE recordatorios SET programado_para = ? WHERE cita_id = ? AND horas_antes = 24").run(enHoras(-0.1), c.id)
  assert.equal(await enviarRecordatoriosPendientes(db), 1)
  assert.equal(await enviarRecordatoriosPendientes(db), 0)
  assert.match(mensajesA("573001111111")[0], new RegExp(`/c/${c.token}`))
})

test("cancelar una cita ofrece el hueco al de mayor prioridad y aceptar crea la cita", async () => {
  const ana = paciente("Ana", "573001111111")
  const beto = paciente("Beto", "573002222222")
  const caro = paciente("Caro", "573003333333")
  enEspera(beto, 0)
  enEspera(caro, 5)
  const c = crearCita(db, { pacienteId: ana, inicio: enHoras(48) })
  await cambiarEstado(db, c.id, "cancelada")

  const of = db.prepare("SELECT * FROM ofertas WHERE estado = 'pendiente'").get()
  assert.ok(of, "debe existir una oferta")
  assert.equal(mensajesA("573003333333").length, 1, "Caro (prioridad 5) recibe la oferta")
  assert.equal(mensajesA("573002222222").length, 0)

  const r = await responderOferta(db, of.token, true, crearCita)
  assert.ok(r.ok)
  assert.equal(r.cita.paciente_id, caro)
  assert.equal(r.cita.origen, "lista_espera")
  assert.equal(db.prepare("SELECT estado FROM lista_espera WHERE paciente_id = ?").get(caro).estado, "asignado")
})

test("si rechaza, pasa al siguiente; si nadie queda, no hay oferta", async () => {
  const ana = paciente("Ana", "573001111111")
  const beto = paciente("Beto", "573002222222")
  const caro = paciente("Caro", "573003333333")
  enEspera(beto); enEspera(caro)
  const c = crearCita(db, { pacienteId: ana, inicio: enHoras(48) })
  await cambiarEstado(db, c.id, "cancelada")

  let of = db.prepare("SELECT * FROM ofertas WHERE estado = 'pendiente'").get()
  await responderOferta(db, of.token, false, crearCita)
  of = db.prepare("SELECT o.*, le.paciente_id FROM ofertas o JOIN lista_espera le ON le.id = o.lista_espera_id WHERE o.estado = 'pendiente'").get()
  assert.equal(of.paciente_id, caro)
  await responderOferta(db, of.token, false, crearCita)
  assert.equal(db.prepare("SELECT COUNT(*) n FROM ofertas WHERE estado = 'pendiente'").get().n, 0)
  // Ambos siguen esperando otros huecos
  assert.equal(db.prepare("SELECT COUNT(*) n FROM lista_espera WHERE estado = 'esperando'").get().n, 2)
})

test("una oferta vencida pasa al siguiente candidato", async () => {
  const ana = paciente("Ana", "573001111111")
  const beto = paciente("Beto", "573002222222")
  const caro = paciente("Caro", "573003333333")
  enEspera(beto); enEspera(caro)
  const c = crearCita(db, { pacienteId: ana, inicio: enHoras(48) })
  await cambiarEstado(db, c.id, "cancelada")
  db.prepare("UPDATE ofertas SET expira_en = ? WHERE estado = 'pendiente'").run(enHoras(-1))

  assert.equal(await procesarOfertasVencidas(db), 1)
  assert.equal(mensajesA("573003333333").length, 1)
  const vieja = db.prepare("SELECT token FROM ofertas WHERE estado = 'expirada'").get()
  assert.equal((await responderOferta(db, vieja.token, true, crearCita)).ok, false)
})

test("API: login, crear paciente, cita y cancelar desde el enlace público", async () => {
  process.env.ADMIN_PASSWORD = "secreta"
  const srv = crearApp(db).listen(0)
  const base = `http://localhost:${srv.address().port}`
  try {
    assert.equal((await fetch(`${base}/api/pacientes`)).status, 401)
    const { token } = await (await fetch(`${base}/api/login`, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password: "secreta" }),
    })).json()
    const H = { "content-type": "application/json", authorization: `Bearer ${token}` }
    const p = await (await fetch(`${base}/api/pacientes`, { method: "POST", headers: H, body: JSON.stringify({ nombre: "Ana", telefono: "+57 300 111 1111" }) })).json()
    assert.equal(p.telefono, "573001111111")
    const c = await (await fetch(`${base}/api/citas`, { method: "POST", headers: H, body: JSON.stringify({ paciente_id: p.id, inicio: enHoras(72) }) })).json()

    const html = await (await fetch(`${base}/c/${c.token}`)).text()
    assert.match(html, /Confirmo mi asistencia/)
    const r = await fetch(`${base}/c/${c.token}`, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: "accion=cancelar" })
    assert.match(await r.text(), /cancelada/)
    const c2 = await (await fetch(`${base}/api/citas/${c.id}`, { headers: H })).json()
    assert.equal(c2.estado, "cancelada")
  } finally { srv.close() }
})
