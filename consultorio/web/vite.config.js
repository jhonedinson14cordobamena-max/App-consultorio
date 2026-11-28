import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

// En desarrollo, Vite (5173) reenvía la API al backend (3000).
const backend = "http://localhost:3000"
export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": backend, "/c": backend, "/o": backend } },
})
