export function fechaLegible(iso, zona, idioma = "es-CO") {
  return new Intl.DateTimeFormat(idioma, {
    timeZone: zona, weekday: "long", day: "numeric", month: "long",
    hour: "numeric", minute: "2-digit",
  }).format(new Date(iso))
}

/** Fecha legible usando zona e idioma de la configuración. */
export const fechaCfg = (iso, cfg) => fechaLegible(iso, cfg.zona_horaria, cfg.idioma)

export const urlPublica = (ruta) =>
  `${(process.env.PUBLIC_URL || `http://localhost:${process.env.PORT || 3000}`).replace(/\/$/, "")}${ruta}`

export const soloDigitos = (s) => String(s ?? "").replace(/\D/g, "")
