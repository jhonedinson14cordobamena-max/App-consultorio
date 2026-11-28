const CLAVE = "consultorio_token"
export const sesion = {
  get: () => localStorage.getItem(CLAVE),
  set: (t) => localStorage.setItem(CLAVE, t),
  salir: () => { localStorage.removeItem(CLAVE); location.reload() },
}

export async function api(ruta, { method = "GET", body } = {}) {
  const r = await fetch(`/api${ruta}`, {
    method,
    headers: { "content-type": "application/json", authorization: `Bearer ${sesion.get() ?? ""}` },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (r.status === 401 && ruta !== "/login") sesion.salir()
  const datos = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(datos.error || `Error ${r.status}`)
  return datos
}

export const fecha = (iso, op = {}) =>
  new Intl.DateTimeFormat("es-CO", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", ...op }).format(new Date(iso))
export const hora = (iso) => new Intl.DateTimeFormat("es-CO", { hour: "numeric", minute: "2-digit" }).format(new Date(iso))
export const dia = (iso) => new Intl.DateTimeFormat("es-CO", { weekday: "long", day: "numeric", month: "long" }).format(new Date(iso))

/** Valor para <input type="datetime-local"> en hora local. */
export const aLocalInput = (d) => {
  const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset())
  return x.toISOString().slice(0, 16)
}
