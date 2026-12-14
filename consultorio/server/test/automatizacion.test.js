import { test, beforeEach } from "node:test"
import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { mkdtempSync, readdirSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { abrirDB, leerConfig } from "../src/db.js"
import { crearApp } from "../src/app.js"
import { crearCita, cambiarEstado } from "../src/servicios/agenda.js"
import { procesarEntrante, interpretar, mensajesDelWebhook } from "../src/servicios/respuestas.js"
import { enviarSeguimientosPendientes, enviarResumenDiario, respaldoSiToca } from "../src/servicios/planificador.js"
import { enviarMensaje, idiomaPlantilla } from "../src/servicios/mensajeria.js"

delete process.env.WA_TOKEN
console.log = () => {}
let db
beforeEach(() => { db = abrirDB(":memory:") })
const set = (k, v) => db.prepare("UPDATE configuracion SET valor = ? WHERE clave = ?").run(v, k)
const paciente = (n, t) => Number(db.prepare("INSERT INTO pacientes (nombre, telefono) VALUES (?, ?)").run(n, t).lastInsertRowid)
const enHoras = (h) => new Date(Date.now() + h * 3600_000).toISOString()
const ultimo = (tel) => db.prepare("SELECT texto, canal FROM mensajes WHERE telefono = ? ORDER BY id DESC").get(tel)
let n = 0
const escribe = (telefono, texto) => procesarEntrante(db, { telefono, texto, waId: `wamid.${++n}` })

test("interpreta respuestas comunes en español e inglés", () => {
  for (const t of ["1", "Sí", "si señor", "Confirmo!", "OK", "yes"]) assert.equal(interpretar(t), "si", t)
  for (const t of ["2", "No", "cancelar por favor", "cancel"]) assert.equal(interpretar(t), "no", t)
  for (const t of ["3", "Cambiar", "reprogramar"]) assert.equal(interpretar(t), "cambiar", t)
  assert.equal(interpretar("STOP"), "baja")
  assert.equal(interpretar("¿Atienden por EPS?"), null)
})

test("responder 1 confirma, 3 envía enlace, 2 cancela y libera el horario", async () => {
  const id = paciente("Ana Ruiz", "573001111111")
  const c = crearCita(db, { pacienteId: id, inicio: enHoras(48) })
  assert.equal(await escribe("573001111111", "1"), "confirmar")
  assert.equal(db.prepare("SELECT estado FROM citas WHERE id = ?").get(c.id).estado, "confirmada")
  assert.match(ultimo("573001111111").texto, /confirmada/)
  assert.equal(await escribe("+57 300 111 1111", "3"), "cambiar")
  assert.match(ultimo("573001111111").texto, new RegExp(`/c/${c.token}/cambiar`))
  assert.equal(await escribe("573001111111", "2"), "cancelar")
  assert.equal(db.prepare("SELECT estado FROM citas WHERE id = ?").get(c.id).estado, "cancelada")
})

test("SI acepta el espacio ofrecido de la lista de espera", async () => {
  const ana = paciente("Ana", "573001111111"), beto = paciente("Beto", "573002222222")
  db.prepare("INSERT INTO lista_espera (paciente_id) VALUES (?)").run(beto)
  const c = crearCita(db, { pacienteId: ana, inicio: enHoras(48) })
  await cambiarEstado(db, c.id, "cancelada")
  assert.equal(await escribe("573002222222", "Si"), "oferta_si")
  const nueva = db.prepare("SELECT * FROM citas WHERE paciente_id = ? AND estado = 'programada'").get(beto)
  assert.equal(nueva.inicio, c.inicio)
})

test("mensajes no entendidos van a la bandeja; ayuda máximo una vez", async () => {
  paciente("Ana", "573001111111")
  assert.equal(await escribe("573001111111", "¿Atienden por EPS?"), "ayuda")
  assert.equal(await escribe("573001111111", "Hola??"), "atender")
  assert.equal(db.prepare("SELECT COUNT(*) n FROM entrantes WHERE atendido = 0").get().n, 2)
  assert.equal(db.prepare("SELECT COUNT(*) n FROM mensajes").get().n, 1)
  assert.equal(await escribe("573009999999", "hola"), "desconocido") // número desconocido → enlace de reserva
})

test("BAJA desactiva los mensajes; duplicados de Meta se ignoran", async () => {
  const id = paciente("Ana", "573001111111")
  await procesarEntrante(db, { telefono: "573001111111", texto: "BAJA", waId: "x1" })
  assert.equal(await procesarEntrante(db, { telefono: "573001111111", texto: "BAJA", waId: "x1" }), null)
  assert.equal(db.prepare("SELECT acepta_mensajes FROM pacientes WHERE id = ?").get(id).acepta_mensajes, 0)
})

test("el médico pide su agenda escribiendo 'hoy'", async () => {
  set("telefono_medico", "+57 315 000 0000")
  assert.equal(await escribe("573150000000", "hoy"), "medico")
  assert.match(ultimo("573150000000").texto, /📅/)
})

test("plantillas: fuera de la ventana de 24 h se usa la plantilla; dentro, texto libre", async () => {
  set("plantilla_recordatorio", "recordatorio_cita")
  const p = { tipo: "recordatorio", parametros: ["Ana", "X", "lunes", "url"] }
  assert.equal((await enviarMensaje(db, { telefono: "573001111111", texto: "hola", plantilla: p })).via, "plantilla:recordatorio_cita")
  await escribe("573001111111", "hola")
  assert.equal((await enviarMensaje(db, { telefono: "573001111111", texto: "hola", plantilla: p })).via, "texto")
  assert.equal(idiomaPlantilla("en-US"), "en_US"); assert.equal(idiomaPlantilla("es-CO"), "es")
})

test("al marcar atendida: reseña y control en N meses (omitido si ya tiene cita)", async () => {
  set("resena_url", "https://g.page/r/demo/review"); set("resena_horas", "0")
  const id = paciente("Ana", "573001111111")
  const c = crearCita(db, { pacienteId: id, inicio: enHoras(-2) })
  await cambiarEstado(db, c.id, "completada", { controlMeses: 6 })
  const segs = db.prepare("SELECT tipo, programado_para FROM seguimientos ORDER BY tipo").all()
  assert.deepEqual(segs.map((s) => s.tipo), ["control", "resena"])
  assert.ok(Date.parse(segs[0].programado_para) > Date.now() + 150 * 86400_000)
  assert.equal(await enviarSeguimientosPendientes(db), 1)
  assert.match(ultimo("573001111111").texto, /g\.page/)
  // control vencido, pero ya tiene cita futura → omitido
  db.prepare("UPDATE seguimientos SET programado_para = ? WHERE tipo = 'control'").run(enHoras(-1))
  crearCita(db, { pacienteId: id, inicio: enHoras(24) })
  assert.equal(await enviarSeguimientosPendientes(db), 0)
  assert.equal(db.prepare("SELECT estado FROM seguimientos WHERE tipo = 'control'").get().estado, "omitido")
})

test("resumen diario se envía una sola vez por día", async () => {
  set("telefono_medico", "573150000000"); set("resumen_diario_hora", "00:00")
  assert.equal(await enviarResumenDiario(db), true)
  assert.equal(await enviarResumenDiario(db), false)
  assert.ok(!("_resumen_ultimo" in leerConfig(db)), "el estado interno no se expone")
})

test("respaldo diario en disco con rotación", () => {
  const dir = mkdtempSync(join(tmpdir(), "consultorio-"))
  const disco = abrirDB(join(dir, "c.db"))
  assert.ok(respaldoSiToca(disco))
  assert.equal(respaldoSiToca(disco), null)
  assert.equal(readdirSync(join(dir, "respaldos")).length, 1)
})

test("webhook: verificación, firma y procesamiento", async () => {
  process.env.WA_VERIFY_TOKEN = "verif"; process.env.WA_APP_SECRET = "secreto"
  paciente("Ana", "573001111111")
  crearCita(db, { pacienteId: 1, inicio: enHoras(48) })
  const srv = crearApp(db).listen(0)
  const base = `http://localhost:${srv.address().port}`
  try {
    assert.equal(await (await fetch(`${base}/webhook/whatsapp?hub.mode=subscribe&hub.verify_token=verif&hub.challenge=123`)).text(), "123")
    assert.equal((await fetch(`${base}/webhook/whatsapp?hub.mode=subscribe&hub.verify_token=mal&hub.challenge=1`)).status, 403)
    const cuerpo = JSON.stringify({ entry: [{ changes: [{ value: { messages: [{ from: "573001111111", id: "wamid.A", type: "text", text: { body: "1" } }] } }] }] })
    const firma = "sha256=" + createHmac("sha256", "secreto").update(cuerpo).digest("hex")
    assert.equal((await fetch(`${base}/webhook/whatsapp`, { method: "POST", body: cuerpo, headers: { "content-type": "application/json", "x-hub-signature-256": "sha256=malo" } })).status, 401)
    assert.equal((await fetch(`${base}/webhook/whatsapp`, { method: "POST", body: cuerpo, headers: { "content-type": "application/json", "x-hub-signature-256": firma } })).status, 200)
    await new Promise((r) => setTimeout(r, 50))
    assert.equal(db.prepare("SELECT estado FROM citas").get().estado, "confirmada")
  } finally { srv.close(); delete process.env.WA_APP_SECRET; delete process.env.WA_VERIFY_TOKEN }
  assert.equal(mensajesDelWebhook({ entry: [{ changes: [{ value: { statuses: [{}] } }] }] }).length, 0)
})
