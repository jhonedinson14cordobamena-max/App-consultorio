export function fechaLegible(iso, zona) {
  return new Intl.DateTimeFormat("es-CO", {
    timeZone: zona, weekday: "long", day: "numeric", month: "long",
    hour: "numeric", minute: "2-digit",
  }).format(new Date(iso))
}

export const urlPublica = (ruta) =>
  `${(process.env.PUBLIC_URL || `http://localhost:${process.env.PORT || 3000}`).replace(/\/$/, "")}${ruta}`

export const soloDigitos = (s) => String(s ?? "").replace(/\D/g, "")
