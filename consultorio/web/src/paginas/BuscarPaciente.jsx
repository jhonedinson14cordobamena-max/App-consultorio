import { useDatos } from "../hooks.js"

/** Selector simple de paciente (lista completa; suficiente para un consultorio). */
export default function BuscarPaciente({ valor, onChange }) {
  const { datos } = useDatos("/pacientes")
  return (
    <select value={valor} onChange={(e) => onChange(e.target.value)} required>
      <option value="">Paciente…</option>
      {(datos ?? []).map((p) => <option key={p.id} value={p.id}>{p.nombre} · {p.telefono}</option>)}
    </select>
  )
}
