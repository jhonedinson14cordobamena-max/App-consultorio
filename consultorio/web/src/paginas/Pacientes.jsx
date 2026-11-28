import { useState } from "react"
import { api } from "../api.js"
import { useDatos } from "../hooks.js"

export default function Pacientes() {
  const { datos, recargar } = useDatos("/pacientes")
  const [f, setF] = useState({ nombre: "", telefono: "57", email: "" })
  const [filtro, setFiltro] = useState("")
  const [error, setError] = useState("")

  const guardar = async (e) => {
    e.preventDefault(); setError("")
    try { await api("/pacientes", { method: "POST", body: f }); setF({ nombre: "", telefono: "57", email: "" }); recargar() }
    catch (err) { setError(err.message) }
  }
  const alternar = async (p) => { await api(`/pacientes/${p.id}`, { method: "PUT", body: { acepta_mensajes: !p.acepta_mensajes } }); recargar() }
  const lista = (datos ?? []).filter((p) => `${p.nombre} ${p.telefono}`.toLowerCase().includes(filtro.toLowerCase()))

  return (
    <>
      <h2>Nuevo paciente</h2>
      <form className="tarjeta fila" onSubmit={guardar}>
        <input placeholder="Nombre completo" value={f.nombre} onChange={(e) => setF({ ...f, nombre: e.target.value })} required />
        <input placeholder="WhatsApp con indicativo (57…)" value={f.telefono} onChange={(e) => setF({ ...f, telefono: e.target.value })} required inputMode="tel" />
        <input placeholder="Email (opcional)" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <button className="primario">Guardar</button>
        {error && <p className="error">{error}</p>}
      </form>
      <h2>Pacientes ({datos?.length ?? 0})</h2>
      <input className="buscar" placeholder="Buscar…" value={filtro} onChange={(e) => setFiltro(e.target.value)} />
      {lista.map((p) => (
        <div key={p.id} className="tarjeta cita">
          <span className="quien">{p.nombre}<small> · +{p.telefono}</small></span>
          <label className="acciones"><input type="checkbox" checked={!!p.acepta_mensajes} onChange={() => alternar(p)} /> Recibe recordatorios</label>
        </div>
      ))}
    </>
  )
}
