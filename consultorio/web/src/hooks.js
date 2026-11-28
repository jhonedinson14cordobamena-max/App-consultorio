import { useEffect, useState, useCallback } from "react"
import { api } from "./api.js"

/** Carga datos de la API y expone recargar(). */
export function useDatos(ruta) {
  const [datos, setDatos] = useState(null)
  const [error, setError] = useState("")
  const recargar = useCallback(() => {
    api(ruta).then(setDatos).catch((e) => setError(e.message))
  }, [ruta])
  useEffect(recargar, [recargar])
  return { datos, error, recargar }
}
