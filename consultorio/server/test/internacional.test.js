import { test, beforeEach } from "node:test"
import assert from "node:assert/strict"
import { abrirDB } from "../src/db.js"
import { crearApp } from "../src/app.js"
import { crearCita, reprogramarCita } from "../src/servicios/agenda.js"
import { horariosLibres } from "../src/servicios/disponibilidad.js"
import { localAUtc } from "../src/servicios/zona.js"

delete process.env.WA_TOKEN
console.log = () => {}
let db
beforeEach(() => { db = abrirDB(":memory:") })
const set = (k, v) => db.prepare("UPDATE configuracion SET valor = ? WHERE clave = ?").run(v, k)
const paciente = (n, t) => Number(db.prepare("INSERT INTO pacientes (nombre, telefono) VALUES (?, ?)").run(n, t).lastInsertRowid)

test("zonas horarias con horario de verano (Madrid y Nueva York)", () => {
  // Madrid: invierno UTC+1, verano UTC+2 (cambio 29-mar-2026)
  assert.equal(localAUtc("2026-01-15", "09:00", "Europe/Madrid").toISOString(), "2026-01-15T08:00:00.000Z")
  assert.equal(localAUtc("2026-03-30", "09:00", "Europe/Madrid").toISOString(), "2026-03-30T07:00:00.000Z")
  // Nueva York: EST UTC-5, EDT UTC-4 (cambio 8-mar-2026)
  assert.equal(localAUtc("2026-03-06", "09:00", "America/New_York").toISOString(), "2026-03-06T14:00:00.000Z")
  assert.equal(localAUtc("2026-03-09", "09:00", "America/New_York").toISOString(), "2026-03-09T13:00:00.000Z")
  // Bogotá no cambia
  assert.equal(localAUtc("2026-07-01", "09:00", "America/Bogota").toISOString(), "2026-07-01T14:00:00.000Z")
})

test("disponibilidad respeta horario, citas, bloqueos y ofertas", () => {
  db.exec("DELETE FROM horarios")
  for (let d = 0; d < 7; d++) db.prepare("INSERT INTO horarios (dia_semana, inicio, fin) VALUES (?, '09:00', '11:00')").run(d)
  const todos = horariosLibres(db, { dias: 3, desdeMs: Date.now() })
  assert.ok(todos.length >= 8, "4 horarios de 30 min por día")
  const [a, b, c] = todos.slice(-3)
  crearCita(db, { pacienteId: paciente("Ana", "573001111111"), inicio: a.inicio })
  db.prepare("INSERT INTO bloqueos (desde, hasta) VALUES (?, ?)").run(b.inicio, b.fin)
  db.prepare("INSERT INTO lista_espera (paciente_id) VALUES (1)").run()
  db.prepare("INSERT INTO ofertas (lista_espera_id, inicio, fin, token, expira_en) VALUES (1, ?, ?, 'x', ?)").run(c.inicio, c.fin, new Date(Date.now() + 3600_000).toISOString())
  const despues = horariosLibres(db, { dias: 3, desdeMs: Date.now() }).map((h) => h.inicio)
  for (const h of [a, b, c]) assert.ok(!despues.includes(h.inicio))
  assert.equal(despues.length, todos.length - 3)
})

test("reprogramar libera el horario anterior para la lista de espera", async () => {
  const ana = paciente("Ana", "573001111111")
  const beto = paciente("Beto", "573002222222")
  db.prepare("INSERT INTO lista_espera (paciente_id) VALUES (?)").run(beto)
  const ini = new Date(Date.now() + 48 * 3600_000).toISOString()
  const c = crearCita(db, { pacienteId: ana, inicio: ini })
  const nueva = await reprogramarCita(db, c.id, new Date(Date.now() + 72 * 3600_000).toISOString())
  assert.notEqual(nueva.token, c.token)
  assert.equal(db.prepare("SELECT estado FROM citas WHERE id = ?").get(c.id).estado, "cancelada")
  assert.equal(db.prepare("SELECT inicio FROM ofertas WHERE estado = 'pendiente'").get().inicio, ini)
})

async function servidor(fn) {
  process.env.ADMIN_PASSWORD = "secreta"
  const srv = crearApp(db).listen(0)
  try { await fn(`http://localhost:${srv.address().port}`) } finally { srv.close() }
}
const form = (o) => ({ method: "POST", redirect: "manual", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(o).toString() })

test("reserva en línea: crea paciente con consentimiento, cita y mensaje; pide consentimiento", async () => {
  db.exec("DELETE FROM horarios")
  for (let d = 0; d < 7; d++) db.prepare("INSERT INTO horarios (dia_semana, inicio, fin) VALUES (?, '08:00', '18:00')").run(d)
  const libre = horariosLibres(db)[0]
  await servidor(async (base) => {
    assert.match(await (await fetch(`${base}/reservar`)).text(), /Reserva tu cita/)
    const sinConsent = await fetch(`${base}/reservar`, form({ inicio: libre.inicio, nombre: "Eva", telefono: "+34 600 111 222" }))
    assert.equal(sinConsent.status, 400)
    const r = await fetch(`${base}/reservar`, form({ inicio: libre.inicio, nombre: "Eva Martín", telefono: "+34 600 111 222", consentimiento: "1" }))
    assert.equal(r.status, 303)
    const cita = db.prepare("SELECT * FROM citas").get()
    assert.equal(cita.origen, "online")
    assert.match(r.headers.get("location"), new RegExp(cita.token))
    assert.equal(db.prepare("SELECT COUNT(*) n FROM mensajes WHERE telefono = '34600111222'").get().n, 1)
    // mismo horario otra vez → ya no está
    const doble = await fetch(`${base}/reservar`, form({ inicio: libre.inicio, nombre: "Otro", telefono: "+34 600 999 999", consentimiento: "1" }))
    assert.equal(doble.status, 409)
    // calendario
    const ics = await fetch(`${base}/c/${cita.token}/calendario.ics`)
    assert.match(ics.headers.get("content-type"), /text\/calendar/)
    assert.match(await ics.text(), /BEGIN:VEVENT/)
  })
})

test("páginas y mensajes en inglés (EE. UU.)", async () => {
  set("idioma", "en-US"); set("zona_horaria", "America/New_York"); set("nombre_consultorio", "Dr. Smith")
  const c = crearCita(db, { pacienteId: paciente("John Doe", "15551234567"), inicio: new Date(Date.now() + 72 * 3600_000).toISOString() })
  await servidor(async (base) => {
    const html = await (await fetch(`${base}/c/${c.token}`)).text()
    assert.match(html, /I&#39;ll be there/); assert.match(html, /Reschedule/); assert.match(html, /lang="en"/)
    assert.match(await (await fetch(`${base}/reservar`)).text(), /Book your appointment/)
  })
})

test("RGPD: exportar y borrar un paciente", async () => {
  const id = paciente("Ana", "573001111111")
  crearCita(db, { pacienteId: id, inicio: new Date(Date.now() + 72 * 3600_000).toISOString() })
  db.prepare("INSERT INTO mensajes (paciente_id, telefono, canal, texto, estado) VALUES (?, '573001111111', 'simulado', 'hola', 'enviado')").run(id)
  await servidor(async (base) => {
    const { token } = await (await fetch(`${base}/api/login`, { method: "POST", headers: { "content-type": "application/json" }, body: '{"password":"secreta"}' })).json()
    const H = { authorization: `Bearer ${token}` }
    const exp = await (await fetch(`${base}/api/pacientes/${id}/exportar`, { headers: H })).json()
    assert.equal(exp.citas.length, 1)
    assert.equal((await fetch(`${base}/api/pacientes/${id}`, { method: "DELETE", headers: H })).status, 200)
  })
  for (const t of ["pacientes", "citas", "mensajes"]) assert.equal(db.prepare(`SELECT COUNT(*) n FROM ${t}`).get().n, 0)
})
