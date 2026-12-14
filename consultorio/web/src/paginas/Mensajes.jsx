import { api, fecha } from "../api.js"
import { useDatos } from "../hooks.js"

const ACCION = {
  confirmar: "✅ Confirmó su cita", cancelar: "❌ Canceló su cita", cambiar: "🔁 Se le envió enlace para cambiar fecha",
  oferta_si: "✅ Tomó el espacio liberado", oferta_no: "Rechazó el espacio liberado", baja: "🔕 Pidió no recibir mensajes",
  alta: "🔔 Volvió a aceptar mensajes", sin_citas: "Sin citas: se le envió el enlace de reserva", medico: "Consulta del médico",
  ayuda: "❓ No se entendió: se le enviaron las opciones", atender: "❓ Requiere tu respuesta", desconocido: "Número nuevo: se le envió el enlace de reserva",
}

function Bandeja() {
  const { datos, recargar } = useDatos("/entrantes")
  const marcar = async (e) => { await api(`/entrantes/${e.id}`, { method: "PATCH", body: { atendido: true } }); recargar() }
  const pendientes = (datos ?? []).filter((e) => !e.atendido).length
  return (
    <>
      <h2>Respuestas de pacientes {pendientes > 0 && <span className="insignia">{pendientes}</span>} <button onClick={recargar}>Actualizar</button></h2>
      <p className="ayuda">Los pacientes responden 1 (confirmar), 2 (cancelar) o 3 (cambiar fecha) y el sistema actúa solo. Lo que no entiende queda aquí para que lo respondas tú.</p>
      {datos?.length === 0 && <p className="vacio">Todavía no han escrito pacientes.</p>}
      {(datos ?? []).map((e) => (
        <div key={e.id} className={`tarjeta mensaje ${e.atendido ? "" : "pendiente"}`}>
          <div><b>{e.paciente_nombre ?? `+${e.telefono}`}</b> <small>{fecha(e.creado_en)}</small>
            <span className="estado">{ACCION[e.accion] ?? e.accion}</span></div>
          <p>«{e.texto}»</p>
          {!e.atendido && <div className="acciones">
            <a className="boton" href={`https://wa.me/${e.telefono}`} target="_blank" rel="noreferrer">Responder en WhatsApp</a>
            <button onClick={() => marcar(e)}>Marcar como atendido</button></div>}
        </div>
      ))}
    </>
  )
}

function Enviados() {
  const { datos, recargar } = useDatos("/mensajes")
  return (
    <>
      <h2>Mensajes enviados <button onClick={recargar}>Actualizar</button></h2>
      {datos?.length === 0 && <p className="vacio">Aún no se ha enviado ningún mensaje.</p>}
      {(datos ?? []).map((m) => (
        <div key={m.id} className="tarjeta mensaje">
          <div><b>{m.paciente_nombre ?? `+${m.telefono}`}</b> <small>{fecha(m.creado_en)} · {m.canal}</small>
            <span className={`estado ${m.estado}`}>{m.estado}</span></div>
          <p className="texto-mensaje">{m.texto}</p>
          {m.error && <p className="error">{m.error}</p>}
        </div>
      ))}
    </>
  )
}

export default function Mensajes() {
  return <><Bandeja /><Enviados /></>
}
