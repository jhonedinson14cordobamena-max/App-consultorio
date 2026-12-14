import { useState } from "react"
import { api, hora, dia, fecha, aLocalInput } from "../api.js"
import { useDatos } from "../hooks.js"
import BuscarPaciente from "./BuscarPaciente.jsx"

const ETIQUETA = { programada: "Sin confirmar", confirmada: "Confirmada", cancelada: "Cancelada", completada: "Atendida", no_asistio: "No asistió" }

function Resumen() {
  const { datos: r } = useDatos("/resumen")
  if (!r) return null
  return (
    <div className="kpis">
      <div><b>{r.proximas_7_dias}</b><span>citas en 7 días</span></div>
      <div><b>{r.sin_confirmar}</b><span>sin confirmar</span></div>
      <div><b>{r.en_espera}</b><span>en lista de espera</span></div>
      <div><b>{r.huecos_recuperados}</b><span>huecos recuperados</span></div>
      <div><b>{r.reservas_online_30_dias}</b><span>reservas en línea (30 días)</span></div>
      <div><b>{r.tasa_inasistencia === null ? "—" : `${r.tasa_inasistencia}%`}</b><span>inasistencia (90 días)</span></div>
      {r.bandeja_pendiente > 0 && <div className="alerta"><b>{r.bandeja_pendiente}</b><span>mensajes de pacientes por revisar (pestaña Mensajes)</span></div>}
      {r.canal === "simulado" && <p className="aviso">Modo simulado: los mensajes se registran pero no se envían. Configura WhatsApp en el servidor.</p>}
    </div>
  )
}

/** Cambiar de fecha: muestra los próximos horarios libres. */
function Reprogramar({ cita, alTerminar }) {
  const dur = (new Date(cita.fin) - new Date(cita.inicio)) / 60000
  const { datos } = useDatos(`/disponibles?duracion_min=${dur}`)
  const [inicio, setInicio] = useState("")
  const guardar = async () => {
    try { await api(`/citas/${cita.id}`, { method: "PATCH", body: { inicio } }); alTerminar() } catch (e) { alert(e.message) }
  }
  return (
    <span className="acciones reprogramar">
      <select value={inicio} onChange={(e) => setInicio(e.target.value)}>
        <option value="">{datos ? (datos.length ? "Nuevo horario…" : "Sin horarios libres") : "Cargando…"}</option>
        {(datos ?? []).slice(0, 120).map((h) => <option key={h.inicio} value={h.inicio}>{fecha(h.inicio)}</option>)}
      </select>
      <button className="primario" disabled={!inicio} onClick={guardar}>Mover</button>
      <button onClick={alTerminar}>✕</button>
    </span>
  )
}

/** Marcar atendida y, si aplica, programar el recordatorio de control. */
function Atendida({ cita, alTerminar }) {
  const [meses, setMeses] = useState(0)
  const guardar = async () => {
    try { await api(`/citas/${cita.id}`, { method: "PATCH", body: { estado: "completada", control_meses: Number(meses) } }); alTerminar() }
    catch (e) { alert(e.message) }
  }
  return (
    <span className="acciones reprogramar">
      <span className="ayuda">Recordarle control en:</span>
      <select value={meses} onChange={(e) => setMeses(e.target.value)}>
        <option value={0}>No hace falta</option>
        {[1, 2, 3, 6, 12].map((m) => <option key={m} value={m}>{m} {m === 1 ? "mes" : "meses"}</option>)}
      </select>
      <button className="primario" onClick={guardar}>Guardar</button>
      <button onClick={alTerminar}>✕</button>
    </span>
  )
}

function NuevaCita({ alCrear }) {
  const manana = new Date(); manana.setDate(manana.getDate() + 1); manana.setHours(9, 0, 0, 0)
  const [f, setF] = useState({ paciente_id: "", inicio: aLocalInput(manana), duracion_min: 30, motivo: "" })
  const [error, setError] = useState("")
  const guardar = async (e) => {
    e.preventDefault(); setError("")
    try {
      await api("/citas", { method: "POST", body: { ...f, paciente_id: Number(f.paciente_id), inicio: new Date(f.inicio).toISOString() } })
      setF({ ...f, paciente_id: "", motivo: "" }); alCrear()
    } catch (err) { setError(err.message) }
  }
  return (
    <form className="tarjeta fila" onSubmit={guardar}>
      <BuscarPaciente valor={f.paciente_id} onChange={(v) => setF({ ...f, paciente_id: v })} />
      <input type="datetime-local" value={f.inicio} onChange={(e) => setF({ ...f, inicio: e.target.value })} required />
      <select value={f.duracion_min} onChange={(e) => setF({ ...f, duracion_min: Number(e.target.value) })}>
        {[15, 20, 30, 45, 60].map((m) => <option key={m} value={m}>{m} min</option>)}
      </select>
      <input placeholder="Motivo (opcional)" value={f.motivo} onChange={(e) => setF({ ...f, motivo: e.target.value })} />
      <button className="primario">Agendar</button>
      {error && <p className="error">{error}</p>}
    </form>
  )
}

export default function Agenda() {
  const { datos: citas, recargar } = useDatos("/citas")
  const [clave, setClave] = useState(0) // refresca el resumen
  const [moviendo, setMoviendo] = useState(null)
  const [atendiendo, setAtendiendo] = useState(null)
  const refrescar = () => { recargar(); setClave((k) => k + 1) }

  const cambiar = async (c, estado) => {
    if (estado === "cancelada" && !confirm(`¿Cancelar la cita de ${c.paciente_nombre}? El espacio se ofrecerá a la lista de espera.`)) return
    try { await api(`/citas/${c.id}`, { method: "PATCH", body: { estado } }); refrescar() } catch (e) { alert(e.message) }
  }

  const porDia = {}
  for (const c of citas ?? []) (porDia[dia(c.inicio)] ??= []).push(c)
  const futura = (c) => new Date(c.inicio) > new Date()

  return (
    <>
      <Resumen key={clave} />
      <h2>Nueva cita</h2>
      <NuevaCita alCrear={refrescar} />
      <h2>Próximas citas</h2>
      {citas?.length === 0 && <p className="vacio">No hay citas agendadas.</p>}
      {Object.entries(porDia).map(([d, lista]) => (
        <section key={d}>
          <h3>{d}</h3>
          {lista.map((c) => (
            <div key={c.id} className={`tarjeta cita ${c.estado}`}>
              <span className="hora">{hora(c.inicio)}</span>
              <span className="quien">{c.paciente_nombre}{c.motivo && <small> · {c.motivo}</small>}
                {c.origen === "lista_espera" && <small className="chip">desde lista de espera</small>}
                {c.origen === "online" && <small className="chip">reserva en línea</small>}</span>
              <span className={`estado ${c.estado}`}>{ETIQUETA[c.estado]}{c.recordatorios_enviados > 0 && " · 🔔"}</span>
              <span className="acciones">
                {futura(c) && c.estado === "programada" && <button onClick={() => cambiar(c, "confirmada")}>Confirmar</button>}
                {["programada", "confirmada"].includes(c.estado) && !futura(c) && <>
                  <button onClick={() => setAtendiendo(c.id)}>Atendida</button>
                  <button onClick={() => cambiar(c, "no_asistio")}>No vino</button></>}
                {futura(c) && ["programada", "confirmada"].includes(c.estado) && <>
                  <button onClick={() => setMoviendo(c.id)}>Cambiar fecha</button>
                  <button className="peligro" onClick={() => cambiar(c, "cancelada")}>Cancelar</button></>}
              </span>
              {atendiendo === c.id && <Atendida cita={c} alTerminar={() => { setAtendiendo(null); refrescar() }} />}
              {moviendo === c.id && <Reprogramar cita={c} alTerminar={() => { setMoviendo(null); refrescar() }} />}
            </div>
          ))}
        </section>
      ))}
    </>
  )
}
