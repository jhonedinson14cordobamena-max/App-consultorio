import { useEffect, useState } from "react"
import { api, sesion } from "../api.js"
import { useDatos } from "../hooks.js"

const GRUPOS = [
  ["General", [
    ["nombre_consultorio", "Nombre del consultorio (aparece en los mensajes)"],
    ["duracion_cita_min", "Duración por defecto de la cita (minutos)"],
    ["zona_horaria", "Zona horaria (ej. America/Bogota, Europe/Madrid, America/New_York)", "zonas"],
    ["idioma", "Idioma de mensajes y páginas del paciente", "idiomas"],
  ]],
  ["Recordatorios y lista de espera", [
    ["recordatorios_horas", "Recordatorios: horas antes de la cita, separadas por coma"],
    ["oferta_minutos", "Minutos que tiene un paciente en espera para tomar un espacio"],
  ]],
  ["Reserva en línea", [
    ["reserva_dias", "Días hacia adelante que se pueden reservar"],
    ["reserva_anticipacion_horas", "Horas mínimas de anticipación"],
    ["reserva_max_por_telefono", "Máximo de citas futuras por teléfono"],
  ]],
  ["Tu WhatsApp", [
    ["telefono_medico", "Tu número (recibes el resumen diario y puedes escribir «hoy» o «mañana»)"],
    ["resumen_diario_hora", "Hora del resumen diario (HH:MM, vacío = no enviar)"],
  ]],
  ["Después de la consulta", [
    ["resena_url", "Enlace de reseñas de Google (vacío = no pedir reseña)"],
    ["resena_horas", "Horas después de la consulta para pedir la reseña"],
  ]],
  ["Plantillas de WhatsApp aprobadas en Meta (opcional)", [
    ["plantilla_recordatorio", "Recordatorio · {{1}} nombre {{2}} consultorio {{3}} fecha {{4}} enlace"],
    ["plantilla_nueva_cita", "Cita agendada · {{1}} nombre {{2}} consultorio {{3}} fecha {{4}} enlace"],
    ["plantilla_oferta", "Espacio liberado · {{1}} nombre {{2}} consultorio {{3}} fecha {{4}} enlace"],
    ["plantilla_control", "Control · {{1}} nombre {{2}} consultorio {{3}} enlace"],
    ["plantilla_resena", "Reseña · {{1}} nombre {{2}} consultorio {{3}} enlace"],
  ]],
]
const ZONAS = ["America/Bogota", "America/Mexico_City", "America/Lima", "America/Santiago", "America/Argentina/Buenos_Aires",
  "America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles", "America/Phoenix",
  "Europe/Madrid", "Europe/London", "Europe/Paris", "Europe/Berlin", "Europe/Rome", "Europe/Lisbon"]
const IDIOMAS = [["es-CO", "Español (Latinoamérica)"], ["es-ES", "Español (España)"], ["en-US", "English (US)"], ["en-GB", "English (UK)"]]

async function descargarRespaldo() {
  const r = await fetch("/api/respaldo", { headers: { authorization: `Bearer ${sesion.get()}` } })
  if (!r.ok) return alert((await r.json().catch(() => ({}))).error || "No se pudo generar el respaldo")
  const a = document.createElement("a")
  a.href = URL.createObjectURL(await r.blob())
  a.download = `consultorio-${new Date().toISOString().slice(0, 10)}.db`; a.click()
}

export default function Configuracion() {
  const { datos } = useDatos("/configuracion")
  const { datos: resumen } = useDatos("/resumen")
  const [f, setF] = useState({})
  const [ok, setOk] = useState(false)
  const [error, setError] = useState("")
  useEffect(() => { if (datos) setF(datos) }, [datos])
  const guardar = async (e) => {
    e.preventDefault(); setError("")
    try { await api("/configuracion", { method: "PUT", body: f }); setOk(true); setTimeout(() => setOk(false), 2000) } catch (err) { setError(err.message) }
  }
  return (
    <>
      <form onSubmit={guardar}>
        {GRUPOS.map(([titulo, campos]) => (
          <section key={titulo}>
            <h2>{titulo}</h2>
            <div className="tarjeta columna">
              {campos.map(([k, etiqueta, tipo]) => (
                <label key={k}>{etiqueta}
                  {tipo === "idiomas"
                    ? <select value={f[k] ?? ""} onChange={(e) => setF({ ...f, [k]: e.target.value })}>{IDIOMAS.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select>
                    : <input value={f[k] ?? ""} list={tipo} onChange={(e) => setF({ ...f, [k]: e.target.value })} />}
                </label>
              ))}
              {titulo.startsWith("Plantillas") && <p className="ayuda">
                WhatsApp solo entrega texto libre si el paciente escribió en las últimas 24 h. Fuera de esa ventana se usa la plantilla
                (si la dejas vacía, se intenta texto libre). Webhook para recibir respuestas: <code>{resumen?.webhook}</code></p>}
            </div>
          </section>
        ))}
        <datalist id="zonas">{ZONAS.map((z) => <option key={z} value={z} />)}</datalist>
        <p className="ayuda">Los cambios en recordatorios aplican a las citas que se agenden desde ahora.</p>
        {error && <p className="error">{error}</p>}
        <button className="primario">{ok ? "Guardado ✓" : "Guardar ajustes"}</button>
      </form>
      <h2>Respaldo</h2>
      <div className="tarjeta fila">
        <p className="ayuda">Se hace una copia automática cada día (se guardan las últimas 14). También puedes descargar una ahora.</p>
        <button onClick={descargarRespaldo}>Descargar copia de la base</button>
      </div>
    </>
  )
}
