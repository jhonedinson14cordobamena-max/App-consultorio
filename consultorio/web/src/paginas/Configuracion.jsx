import { useEffect, useState } from "react"
import { api } from "../api.js"
import { useDatos } from "../hooks.js"

const CAMPOS = [
  ["nombre_consultorio", "Nombre del consultorio (aparece en los mensajes)"],
  ["recordatorios_horas", "Recordatorios: horas antes de la cita, separadas por coma"],
  ["oferta_minutos", "Minutos que tiene un paciente en espera para tomar un espacio"],
  ["duracion_cita_min", "Duración por defecto de la cita (minutos)"],
  ["zona_horaria", "Zona horaria"],
]

export default function Configuracion() {
  const { datos } = useDatos("/configuracion")
  const [f, setF] = useState({})
  const [ok, setOk] = useState(false)
  useEffect(() => { if (datos) setF(datos) }, [datos])
  const guardar = async (e) => { e.preventDefault(); await api("/configuracion", { method: "PUT", body: f }); setOk(true); setTimeout(() => setOk(false), 2000) }
  return (
    <form className="tarjeta columna" onSubmit={guardar}>
      {CAMPOS.map(([k, etiqueta]) => (
        <label key={k}>{etiqueta}<input value={f[k] ?? ""} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></label>
      ))}
      <p className="ayuda">Los cambios en recordatorios aplican a las citas que se agenden desde ahora.</p>
      <button className="primario">{ok ? "Guardado ✓" : "Guardar"}</button>
    </form>
  )
}
