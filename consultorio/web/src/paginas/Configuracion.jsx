import { useEffect, useState } from "react"
import { api } from "../api.js"
import { useDatos } from "../hooks.js"

const CAMPOS = [
  ["nombre_consultorio", "Nombre del consultorio (aparece en los mensajes)"],
  ["recordatorios_horas", "Recordatorios: horas antes de la cita, separadas por coma"],
  ["oferta_minutos", "Minutos que tiene un paciente en espera para tomar un espacio"],
  ["duracion_cita_min", "Duración por defecto de la cita (minutos)"],
  ["zona_horaria", "Zona horaria (ej. America/Bogota, Europe/Madrid, America/New_York)", "zonas"],
  ["idioma", "Idioma de mensajes y páginas del paciente", "idiomas"],
  ["reserva_dias", "Reserva en línea: días hacia adelante"],
  ["reserva_anticipacion_horas", "Reserva en línea: horas mínimas de anticipación"],
  ["reserva_max_por_telefono", "Reserva en línea: máximo de citas futuras por teléfono"],
]
const ZONAS = ["America/Bogota", "America/Mexico_City", "America/Lima", "America/Santiago", "America/Argentina/Buenos_Aires",
  "America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles", "America/Phoenix",
  "Europe/Madrid", "Europe/London", "Europe/Paris", "Europe/Berlin", "Europe/Rome", "Europe/Lisbon"]
const IDIOMAS = [["es-CO", "Español (Latinoamérica)"], ["es-ES", "Español (España)"], ["en-US", "English (US)"], ["en-GB", "English (UK)"]]

export default function Configuracion() {
  const { datos } = useDatos("/configuracion")
  const [f, setF] = useState({})
  const [ok, setOk] = useState(false)
  useEffect(() => { if (datos) setF(datos) }, [datos])
  const [error, setError] = useState("")
  const guardar = async (e) => {
    e.preventDefault(); setError("")
    try { await api("/configuracion", { method: "PUT", body: f }); setOk(true); setTimeout(() => setOk(false), 2000) } catch (err) { setError(err.message) }
  }
  return (
    <form className="tarjeta columna" onSubmit={guardar}>
      {CAMPOS.map(([k, etiqueta, tipo]) => (
        <label key={k}>{etiqueta}
          {tipo === "idiomas"
            ? <select value={f[k] ?? ""} onChange={(e) => setF({ ...f, [k]: e.target.value })}>{IDIOMAS.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select>
            : <input value={f[k] ?? ""} list={tipo} onChange={(e) => setF({ ...f, [k]: e.target.value })} />}
        </label>
      ))}
      <datalist id="zonas">{ZONAS.map((z) => <option key={z} value={z} />)}</datalist>
      {error && <p className="error">{error}</p>}
      <p className="ayuda">Los cambios en recordatorios aplican a las citas que se agenden desde ahora.</p>
      <button className="primario">{ok ? "Guardado ✓" : "Guardar"}</button>
    </form>
  )
}
