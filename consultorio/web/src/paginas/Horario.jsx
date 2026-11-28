import { useEffect, useState } from "react"
import { api, fecha } from "../api.js"
import { useDatos } from "../hooks.js"

const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]
const ORDEN = [1, 2, 3, 4, 5, 6, 0]

function EnlaceReserva() {
  const { datos: r } = useDatos("/resumen")
  const { datos: cfg, recargar } = useDatos("/configuracion")
  const [copiado, setCopiado] = useState(false)
  if (!r || !cfg) return null
  const activa = cfg.reserva_online === "1"
  const alternar = async () => { await api("/configuracion", { method: "PUT", body: { reserva_online: activa ? "0" : "1" } }); recargar() }
  const copiar = async () => { await navigator.clipboard?.writeText(r.enlace_reserva); setCopiado(true); setTimeout(() => setCopiado(false), 1500) }
  return (
    <div className="tarjeta columna">
      <label className="interruptor"><input type="checkbox" checked={activa} onChange={alternar} /> Reserva en línea 24/7 para pacientes</label>
      {activa && <>
        <p className="ayuda">Comparte este enlace en tu perfil de Google, Instagram, web o estado de WhatsApp. Los pacientes ven solo tus horarios libres, reservan y reciben la confirmación al instante.</p>
        <div className="fila"><input readOnly value={r.enlace_reserva} /><button onClick={copiar}>{copiado ? "Copiado ✓" : "Copiar"}</button>
          <a className="boton" href="/reservar" target="_blank" rel="noreferrer">Ver página</a></div>
      </>}
    </div>
  )
}

function HorarioSemanal() {
  const { datos } = useDatos("/horarios")
  const [franjas, setFranjas] = useState([])
  const [estado, setEstado] = useState("")
  useEffect(() => { if (datos) setFranjas(datos.map(({ dia_semana, inicio, fin }) => ({ dia_semana, inicio, fin }))) }, [datos])

  const cambiar = (i, campo, v) => setFranjas(franjas.map((f, j) => (j === i ? { ...f, [campo]: v } : f)))
  const agregar = (d) => setFranjas([...franjas, { dia_semana: d, inicio: "08:00", fin: "12:00" }])
  const quitar = (i) => setFranjas(franjas.filter((_, j) => j !== i))
  const guardar = async () => {
    try { await api("/horarios", { method: "PUT", body: franjas }); setEstado("Guardado ✓") } catch (e) { setEstado(e.message) }
    setTimeout(() => setEstado(""), 2500)
  }
  return (
    <div className="tarjeta">
      {ORDEN.map((d) => {
        const del = franjas.map((f, i) => [f, i]).filter(([f]) => f.dia_semana === d)
        return (
          <div key={d} className="dia-horario">
            <strong>{DIAS[d]}</strong>
            <div className="franjas">
              {del.length === 0 && <span className="ayuda">Cerrado</span>}
              {del.map(([f, i]) => (
                <span key={i} className="franja">
                  <input type="time" value={f.inicio} onChange={(e) => cambiar(i, "inicio", e.target.value)} />–
                  <input type="time" value={f.fin} onChange={(e) => cambiar(i, "fin", e.target.value)} />
                  <button className="peligro" onClick={() => quitar(i)} aria-label="Quitar">✕</button>
                </span>
              ))}
              <button onClick={() => agregar(d)}>+ franja</button>
            </div>
          </div>
        )
      })}
      <div className="fila"><button className="primario" onClick={guardar}>Guardar horario</button>{estado && <span className="ayuda">{estado}</span>}</div>
    </div>
  )
}

function Bloqueos() {
  const { datos, recargar } = useDatos("/bloqueos")
  const [f, setF] = useState({ desde: "", hasta: "", motivo: "" })
  const [aviso, setAviso] = useState("")
  const agregar = async (e) => {
    e.preventDefault(); setAviso("")
    try {
      const r = await api("/bloqueos", { method: "POST", body: { desde: new Date(f.desde + "T00:00").toISOString(), hasta: new Date(f.hasta + "T23:59").toISOString(), motivo: f.motivo } })
      if (r.citas_afectadas) setAviso(`Ojo: hay ${r.citas_afectadas} cita(s) ya agendadas en esas fechas. Reprográmalas desde la Agenda.`)
      setF({ desde: "", hasta: "", motivo: "" }); recargar()
    } catch (err) { setAviso(err.message) }
  }
  const quitar = async (id) => { await api(`/bloqueos/${id}`, { method: "DELETE" }); recargar() }
  return (
    <>
      <form className="tarjeta fila" onSubmit={agregar}>
        <label>Desde<input type="date" value={f.desde} onChange={(e) => setF({ ...f, desde: e.target.value })} required /></label>
        <label>Hasta<input type="date" value={f.hasta} onChange={(e) => setF({ ...f, hasta: e.target.value })} required /></label>
        <input placeholder="Motivo (vacaciones, congreso…)" value={f.motivo} onChange={(e) => setF({ ...f, motivo: e.target.value })} />
        <button className="primario">Bloquear</button>
        {aviso && <p className="error">{aviso}</p>}
      </form>
      {(datos ?? []).map((b) => (
        <div key={b.id} className="tarjeta cita">
          <span className="quien">{fecha(b.desde, { hour: undefined, minute: undefined })} → {fecha(b.hasta, { hour: undefined, minute: undefined })}<small> · {b.motivo || "sin motivo"}</small></span>
          <button className="peligro" onClick={() => quitar(b.id)}>Quitar</button>
        </div>
      ))}
    </>
  )
}

export default function Horario() {
  return (
    <>
      <h2>Reserva en línea</h2><EnlaceReserva />
      <h2>Horario de atención</h2>
      <p className="ayuda">Define tus franjas por día (agrega dos para tener pausa de almuerzo). Las citas se ofrecen en bloques de la duración por defecto (Ajustes).</p>
      <HorarioSemanal />
      <h2>Vacaciones y días bloqueados</h2><Bloqueos />
    </>
  )
}
