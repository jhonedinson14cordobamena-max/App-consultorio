import { fecha } from "../api.js"
import { useDatos } from "../hooks.js"

export default function Mensajes() {
  const { datos, recargar } = useDatos("/mensajes")
  return (
    <>
      <h2>Últimos mensajes enviados <button onClick={recargar}>Actualizar</button></h2>
      {datos?.length === 0 && <p className="vacio">Aún no se ha enviado ningún mensaje.</p>}
      {(datos ?? []).map((m) => (
        <div key={m.id} className="tarjeta mensaje">
          <div><b>{m.paciente_nombre ?? `+${m.telefono}`}</b> <small>{fecha(m.creado_en)} · {m.canal}</small>
            <span className={`estado ${m.estado}`}>{m.estado}</span></div>
          <p>{m.texto}</p>
          {m.error && <p className="error">{m.error}</p>}
        </div>
      ))}
    </>
  )
}
