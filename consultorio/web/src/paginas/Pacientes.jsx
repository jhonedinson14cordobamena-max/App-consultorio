import { useState } from "react"
import { api, fecha } from "../api.js"
import { useDatos } from "../hooks.js"

function Controles() {
  const { datos, recargar } = useDatos("/seguimientos")
  const controles = (datos ?? []).filter((s) => s.tipo === "control" && s.estado === "pendiente")
  const anular = async (id) => { await api(`/seguimientos/${id}`, { method: "DELETE" }); recargar() }
  return (
    <>
      <h2>Controles programados ({controles.length})</h2>
      <p className="ayuda">Se programan al marcar una cita como atendida. Llegado el día, el paciente recibe el enlace para reservar (si ya tiene cita, no se envía).</p>
      {controles.map((s) => (
        <div key={s.id} className="tarjeta cita">
          <span className="quien">{s.paciente_nombre}<small> · {s.motivo || "control"}</small></span>
          <span className="estado">{fecha(s.programado_para, { hour: undefined, minute: undefined })}</span>
          <button className="peligro" onClick={() => anular(s.id)}>Anular</button>
        </div>
      ))}
    </>
  )
}

export default function Pacientes() {
  const { datos, recargar } = useDatos("/pacientes")
  const [f, setF] = useState({ nombre: "", telefono: "", email: "" })
  const [filtro, setFiltro] = useState("")
  const [error, setError] = useState("")

  const guardar = async (e) => {
    e.preventDefault(); setError("")
    try { await api("/pacientes", { method: "POST", body: f }); setF({ nombre: "", telefono: "", email: "" }); recargar() }
    catch (err) { setError(err.message) }
  }
  const alternar = async (p) => { await api(`/pacientes/${p.id}`, { method: "PUT", body: { acepta_mensajes: !p.acepta_mensajes } }); recargar() }
  const borrar = async (p) => {
    if (!confirm(`¿Borrar definitivamente a ${p.nombre}, sus citas y sus mensajes? (derecho al olvido, RGPD). No se puede deshacer.`)) return
    await api(`/pacientes/${p.id}`, { method: "DELETE" }); recargar()
  }
  const exportar = async (p) => {
    const datos = await api(`/pacientes/${p.id}/exportar`)
    const a = document.createElement("a")
    a.href = URL.createObjectURL(new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" }))
    a.download = `paciente-${p.id}.json`; a.click()
  }
  const lista = (datos ?? []).filter((p) => `${p.nombre} ${p.telefono}`.toLowerCase().includes(filtro.toLowerCase()))

  return (
    <>
      <h2>Nuevo paciente</h2>
      <form className="tarjeta fila" onSubmit={guardar}>
        <input placeholder="Nombre completo" value={f.nombre} onChange={(e) => setF({ ...f, nombre: e.target.value })} required />
        <input placeholder="WhatsApp con indicativo (+57, +34, +1…)" value={f.telefono} onChange={(e) => setF({ ...f, telefono: e.target.value })} required inputMode="tel" />
        <input placeholder="Email (opcional)" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <button className="primario">Guardar</button>
        {error && <p className="error">{error}</p>}
      </form>
      <h2>Pacientes ({datos?.length ?? 0})</h2>
      <input className="buscar" placeholder="Buscar…" value={filtro} onChange={(e) => setFiltro(e.target.value)} />
      {lista.map((p) => (
        <div key={p.id} className="tarjeta cita">
          <span className="quien">{p.nombre}<small> · +{p.telefono}</small></span>
          <span className="acciones">
            <label><input type="checkbox" checked={!!p.acepta_mensajes} onChange={() => alternar(p)} /> Recibe recordatorios</label>
            <button onClick={() => exportar(p)} title="Portabilidad de datos">Exportar</button>
            <button className="peligro" onClick={() => borrar(p)}>Borrar</button>
          </span>
        </div>
      ))}
      <Controles />
    </>
  )
}
