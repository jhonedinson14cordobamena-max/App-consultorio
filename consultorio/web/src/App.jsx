import { useState } from "react"
import { api, sesion } from "./api.js"
import Agenda from "./paginas/Agenda.jsx"
import Pacientes from "./paginas/Pacientes.jsx"
import ListaEspera from "./paginas/ListaEspera.jsx"
import Mensajes from "./paginas/Mensajes.jsx"
import Configuracion from "./paginas/Configuracion.jsx"
import Horario from "./paginas/Horario.jsx"

const PESTANAS = [
  ["agenda", "Agenda", Agenda],
  ["espera", "Lista de espera", ListaEspera],
  ["pacientes", "Pacientes", Pacientes],
  ["horario", "Horario", Horario],
  ["mensajes", "Mensajes", Mensajes],
  ["config", "Ajustes", Configuracion],
]

function Login() {
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const entrar = async (e) => {
    e.preventDefault()
    try { const { token } = await api("/login", { method: "POST", body: { password } }); sesion.set(token); location.reload() }
    catch (err) { setError(err.message) }
  }
  return (
    <form className="login tarjeta" onSubmit={entrar}>
      <h1>Consultorio</h1>
      <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} autoFocus />
      <button className="primario">Entrar</button>
      {error && <p className="error">{error}</p>}
    </form>
  )
}

export default function App() {
  const [pestana, setPestana] = useState("agenda")
  if (!sesion.get()) return <Login />
  const Pagina = PESTANAS.find(([id]) => id === pestana)[2]
  return (
    <div className="app">
      <header>
        <strong>Consultorio</strong>
        <nav>
          {PESTANAS.map(([id, nombre]) => (
            <button key={id} className={id === pestana ? "activa" : ""} onClick={() => setPestana(id)}>{nombre}</button>
          ))}
        </nav>
        <button className="salir" onClick={sesion.salir}>Salir</button>
      </header>
      <main><Pagina /></main>
    </div>
  )
}
