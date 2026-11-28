# Consultorio · recordatorios y lista de espera

App web para un **médico independiente**:

- **Recordatorios automáticos** por WhatsApp (24 h y 2 h antes, configurable) con un enlace para **confirmar o cancelar**.
- **Lista de espera inteligente**: si un paciente cancela, el espacio se ofrece solo al siguiente de la lista
  (por prioridad y antigüedad). Tiene 30 min para tomarlo; si no responde o dice que no, pasa al siguiente.
- **Reserva en línea 24/7** (como Doctolib en Europa o Zocdoc en EE. UU.): el paciente ve solo tus horarios libres,
  reserva sin llamar y recibe la confirmación al instante. Si no hay horario, se une solo a la lista de espera.
- **El paciente gestiona su cita** desde un enlace: confirmar, **cambiar fecha**, cancelar y **añadir a su calendario** (.ics).
- **Horario de atención y vacaciones**: franjas por día (con pausa de almuerzo) y días bloqueados.
- **Internacional**: mensajes y páginas en **español o inglés**, cualquier zona horaria con **horario de verano**
  (Madrid, Londres, Nueva York, Los Ángeles…) y teléfonos con indicativo de cualquier país.
- **Privacidad (RGPD / buenas prácticas HIPAA)**: consentimiento explícito al reservar, exportar los datos de un paciente
  y borrarlo definitivamente (derecho al olvido).
- **Métricas**: tasa de inasistencia (no-show), reservas en línea y huecos recuperados.
- Panel en React: agenda, lista de espera, pacientes, horario, mensajes y ajustes.

Parte de la serie de automatizaciones para pequeñas empresas de este repositorio (junto a `daat-whatsapp`, `empleo-48-horas`…).

## Arquitectura (simple a propósito)

```
┌────────────── un solo proceso Node.js ──────────────┐
│  Express                                            │
│   ├─ /api/*        API JSON del panel (con sesión)  │
│   ├─ /reservar     reserva en línea 24/7            │
│   ├─ /c/:token     mi cita: confirmar/cambiar/.ics  │──► WhatsApp Cloud API
│   ├─ /o/:token     página: tomar espacio liberado   │    (o modo "simulado")
│   └─ /*            panel React compilado (web/dist) │
│  Planificador (setInterval, cada minuto)            │
│   ├─ envía recordatorios vencidos                   │
│   └─ vence ofertas y pasa el hueco al siguiente     │
│  SQLite (node:sqlite, sin dependencias nativas)     │
└─────────────────────────────────────────────────────┘
```

- **Sin servicios externos obligatorios**: ni Postgres, ni Redis, ni colas. Una base SQLite en un archivo.
- **Sin WhatsApp configurado** la app funciona igual en *modo simulado*: los mensajes se guardan en "Mensajes" y no se envían.
- Las páginas del paciente son HTML servido por el backend: abren al instante en cualquier celular, sin instalar nada.

## Estructura

```
consultorio/
├── server/                  Node.js + Express
│   ├── src/
│   │   ├── index.js         arranque: DB + servidor + planificador
│   │   ├── app.js           rutas y servido del panel
│   │   ├── auth.js          sesión del médico (contraseña + token firmado)
│   │   ├── db.js            conexión SQLite y configuración
│   │   ├── esquema.sql      tablas (se aplica sola al iniciar)
│   │   ├── rutas/
│   │   │   ├── api.js       pacientes, citas, lista de espera, mensajes, ajustes
│   │   │   └── publico.js   páginas del paciente (/reservar, /c, /o) en es/en
│   │   └── servicios/
│   │       ├── agenda.js        crear cita, cruces de horario, cancelar → lista de espera
│   │       ├── listaEspera.js   ofrecer hueco, aceptar / rechazar / vencer
│   │       ├── planificador.js  recordatorios y vencimientos cada minuto
│   │       ├── disponibilidad.js horarios libres = horario − citas − bloqueos − ofertas
│   │       ├── zona.js          zonas horarias con horario de verano, sin librerías
│   │       ├── textos.js        textos del paciente en español e inglés
│   │       ├── mensajeria.js    WhatsApp Cloud API o simulado
│   │       └── formato.js
│   └── test/                pruebas: flujos, reserva en línea, horario de verano, inglés, RGPD
├── web/                     React + Vite
│   └── src/ (App.jsx, api.js, paginas/*.jsx, estilos.css)
├── Dockerfile · render.yaml · .env.example
```

## Base de datos

| Tabla | Para qué |
|---|---|
| `pacientes` | nombre, teléfono WhatsApp (único, con indicativo), `acepta_mensajes` (consentimiento) |
| `citas` | `inicio`/`fin` (UTC), `estado` (programada → confirmada / cancelada / completada / no_asistio), `token` del enlace, `origen` (manual / lista_espera / online) |
| `horarios` | horario semanal: `dia_semana` (0 = domingo), `inicio`, `fin` en hora local; varias franjas por día |
| `bloqueos` | vacaciones / días sin atención (`desde`, `hasta` en UTC) |
| `recordatorios` | uno por cita y `horas_antes`; `programado_para` y `estado` (pendiente / enviado / fallido / omitido) |
| `lista_espera` | paciente, motivo, preferencia, ventana `desde`/`hasta`, `prioridad`, `estado` (esperando / ofrecido / asignado / retirado) |
| `ofertas` | hueco ofrecido a una persona de la lista: `token`, `expira_en`, `estado`, `cita_id` resultante |
| `mensajes` | registro de cada mensaje enviado o fallido |
| `configuracion` | nombre, horas de recordatorio, minutos de oferta, duración, zona horaria, idioma, opciones de reserva en línea |

Reglas que garantiza el código:
- No se pueden crear dos citas que se crucen (validado en transacción).
- Un hueco tiene **una sola oferta activa** a la vez, y nunca se repite a quien ya lo rechazó.
- Si dos personas intentan tomar el mismo hueco, solo la primera lo consigue; la otra sigue en espera.
- Cancelar una cita anula sus recordatorios pendientes.
- Cambiar de fecha = cita nueva + cancelar la anterior, cuyo horario pasa a la lista de espera.
- La reserva en línea solo acepta horarios realmente libres y limita las citas futuras por teléfono (anti-abuso).

## Europa y Estados Unidos

| | Cómo se configura |
|---|---|
| España | Ajustes → idioma `es-ES`, zona `Europe/Madrid` |
| Reino Unido | `en-GB`, `Europe/London` |
| EE. UU. | `en-US`, `America/New_York` / `America/Chicago` / `America/Los_Angeles` |

Notas legales (no son asesoría legal):
- **RGPD (UE)**: hay consentimiento explícito, exportación y borrado. Además necesitas tu aviso de privacidad,
  un contrato de encargado de tratamiento con el hosting y, si aplica, alojar los datos en la UE (Render tiene región Frankfurt).
- **HIPAA (EE. UU.)**: los mensajes no incluyen el motivo de consulta, solo fecha y enlace. Para cumplir HIPAA
  necesitas un hosting que firme un BAA y revisar si WhatsApp es aceptable para tu práctica (muchas usan SMS).

## Uso local

Requiere **Node.js 22.13 o superior**.

```bash
cd consultorio
npm run build                     # instala y compila el panel
ADMIN_PASSWORD=demo npm start     # http://localhost:3000
npm test                          # pruebas
```

Para desarrollar con recarga en caliente: `npm run dev` (panel en http://localhost:5173).

## Despliegue rápido

**Render (recomendado):** New → Blueprint → elige este repositorio. Usa `consultorio/render.yaml`,
crea un disco persistente para la base y te pide `ADMIN_PASSWORD`, `PUBLIC_URL`, `WA_TOKEN` y `WA_PHONE_ID`.

**Cualquier servidor con Docker:**
```bash
docker build -t consultorio consultorio/
docker run -d -p 3000:3000 -v consultorio-datos:/data \
  -e ADMIN_PASSWORD=... -e PUBLIC_URL=https://tu-dominio consultorio
```

> La base es un archivo: necesita un **disco persistente** (Render Disk, volumen Docker, VPS).
> Plataformas sin disco (Netlify, Vercel) no sirven para esta versión.

## WhatsApp

1. En Meta for Developers crea una app con **WhatsApp Cloud API** (la misma cuenta que usa `daat-whatsapp` sirve).
2. Copia el *Phone number ID* → `WA_PHONE_ID` y un token permanente → `WA_TOKEN`.
3. Importante: WhatsApp solo permite texto libre si el paciente escribió en las últimas 24 h.
   Para recordatorios a pacientes que no han escrito, aprueba una **plantilla** en Meta
   (ej. "Hola {{1}}, te recordamos tu cita el {{2}}. Confirma aquí: {{3}}") y adapta `enviarWhatsApp`
   en `server/src/servicios/mensajeria.js` para usarla. Es el siguiente paso natural.

## Próximos pasos sugeridos

- SMS (Twilio) como canal alternativo, muy usado en EE. UU.
- Formularios de ingreso previos a la cita y pago de depósito para reducir inasistencias.
- Plantillas de WhatsApp aprobadas (ver arriba).
- Respuesta por WhatsApp ("SI" / "NO") además del enlace, reutilizando el webhook de `daat-whatsapp`.
- Respaldo diario del archivo SQLite (ej. `sqlite3 .backup` a un bucket).
