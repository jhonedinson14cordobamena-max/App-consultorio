import { useState } from "react"
import { api, fecha, aLocalInput } from "../api.js"
import { useDatos } from "../hooks.js"
import BuscarPaciente from "./BuscarPaciente.jsx"

const ESTADO = { esperando: "Esperando", ofrecido: "Oferta enviada", asignado: "Cita asignada", retirado: "Retirado" }

export default function ListaEspera() {
  const { datos, recargar } = useDatos("/lista-espera")
  const [f, setF] = useState({ paciente_id: "", motivo: "", preferencia: "", prioridad: 0 })
  const [hueco, setHueco] = useState({ inicio: aLocalInput(new Date(Date.now() + 86400_000)), duracion_min: 30 })
  const [msg, setMsg] = useState("")

  const agregar = async (e) => {
    e.preventDefault()
    try { await api("/lista-espera", { method: "POST", body: { ...f, paciente_id: Number(f.paciente_id) } }); setF({ paciente_id: "", motivo: "", preferencia: "", prioridad: 0 }); recargar() }
    catch (err) { alert(err.message) }
  }
  const ofrecer = async (e) => {
    e.preventDefault(); setMsg("")
    try { await api("/lista-espera/ofrecer", { method: "POST", body: { ...hueco, inicio: new Date(hueco.inicio).toISOString() } }); setMsg("Oferta enviada al primero de la lista."); recargar() }
    catch (err) { setMsg(err.message) }
  }
  const retirar = async (id) => { await api(`/lista-espera/${id}`, { method: "PATCH", body: { estado: "retirado" } }); recargar() }
  const prioridad = async (id, p) => { await api(`/lista-espera/${id}`, { method: "PATCH", body: { prioridad: p } }); recargar() }

  return (
    <>
      <p className="ayuda">Cuando se cancela una cita, el espacio se ofrece automáticamente por WhatsApp al primero de esta lista.
        Si no responde a tiempo o dice que no, pasa al siguiente.</p>
      <h2>Agregar a la lista</h2>
      <form className="tarjeta fila" onSubmit={agregar}>
        <BuscarPaciente valor={f.paciente_id} onChange={(v) => setF({ ...f, paciente_id: v })} />
        <input placeholder="Motivo" value={f.motivo} onChange={(e) => setF({ ...f, motivo: e.target.value })} />
        <input placeholder="Preferencia (ej. mañanas)" value={f.preferencia} onChange={(e) => setF({ ...f, preferencia: e.target.value })} />
        <select value={f.prioridad} onChange={(e) => setF({ ...f, prioridad: Number(e.target.value) })}>
          <option value={0}>Prioridad normal</option><option value={5}>Prioridad alta</option><option value={10}>Urgente</option>
        </select>
        <button className="primario">Agregar</button>
      </form>

      <h2>Ofrecer un horario libre</h2>
      <form className="tarjeta fila" onSubmit={ofrecer}>
        <input type="datetime-local" value={hueco.inicio} onChange={(e) => setHueco({ ...hueco, inicio: e.target.value })} required />
        <select value={hueco.duracion_min} onChange={(e) => setHueco({ ...hueco, duracion_min: Number(e.target.value) })}>
          {[15, 20, 30, 45, 60].map((m) => <option key={m} value={m}>{m} min</option>)}
        </select>
        <button>Ofrecer</button>
        {msg && <p className="ayuda">{msg}</p>}
      </form>

      <h2>En espera</h2>
      {datos?.length === 0 && <p className="vacio">Nadie en lista de espera.</p>}
      {(datos ?? []).map((e) => (
        <div key={e.id} className="tarjeta cita">
          <span className="quien">{e.paciente_nombre}<small> · {[e.motivo, e.preferencia].filter(Boolean).join(" · ") || "sin preferencia"}</small></span>
          <span className={`estado ${e.estado}`}>{ESTADO[e.estado]}{e.oferta_expira && ` (vence ${fecha(e.oferta_expira, { weekday: undefined })})`}</span>
          <span className="acciones">
            {["esperando", "ofrecido"].includes(e.estado) && <>
              <select value={e.prioridad} onChange={(ev) => prioridad(e.id, ev.target.value)}>
                <option value={0}>Normal</option><option value={5}>Alta</option><option value={10}>Urgente</option>
              </select>
              <button className="peligro" onClick={() => retirar(e.id)}>Retirar</button></>}
          </span>
        </div>
      ))}
    </>
  )
}
