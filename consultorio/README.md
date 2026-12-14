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
- **WhatsApp de doble vía**: el paciente responde **1** (confirmar), **2** (cancelar) o **3** (cambiar fecha), o **SI** para
  tomar un espacio liberado, y el sistema actúa solo. Lo que no entiende queda en una **bandeja** para el médico.
  **BAJA/STOP** desactiva los mensajes automáticos.
- **Resumen diario al médico** por WhatsApp (agenda del día, sin confirmar, mensajes por revisar). Escribiendo
  «hoy» o «mañana» desde su número recibe la agenda al instante.
- **Después de la consulta**: pide una **reseña de Google** y programa el **recordatorio de control** (1–12 meses);
  si el paciente ya tiene cita, no se envía.
- **Plantillas aprobadas de WhatsApp**: se usan solas cuando el paciente no ha escrito en las últimas 24 h.
- **Respaldo automático diario** de la base (se conservan 14) y descarga manual desde Ajustes.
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
│   ├─ /webhook/whatsapp  respuestas de pacientes     │◄── Meta (firma verificada)
│   └─ /*            panel React compilado (web/dist) │
│  Planificador (setInterval, cada minuto)            │
│   ├─ envía recordatorios vencidos                   │
│   ├─ vence ofertas y pasa el hueco al siguiente     │
│   ├─ reseñas y controles programados                │
│   ├─ resumen diario al médico                       │
│   └─ respaldo diario de la base (VACUUM INTO)       │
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
│   │   │   ├── publico.js   páginas del paciente (/reservar, /c, /o) en es/en
│   │   │   └── webhook.js   entrada de WhatsApp (verificación + firma HMAC)
│   │   └── servicios/
│   │       ├── agenda.js        crear cita, cruces de horario, cancelar → lista de espera
│   │       ├── listaEspera.js   ofrecer hueco, aceptar / rechazar / vencer
│   │       ├── planificador.js  recordatorios y vencimientos cada minuto
│   │       ├── disponibilidad.js horarios libres = horario − citas − bloqueos − ofertas
│   │       ├── zona.js          zonas horarias con horario de verano, sin librerías
│   │       ├── textos.js        textos del paciente en español e inglés
│   │       ├── mensajeria.js    WhatsApp Cloud API (texto o plantilla según ventana 24 h) o simulado
│   │       ├── respuestas.js    interpreta 1/2/3/SI/NO/BAJA y actúa
│   │       ├── resumen.js       agenda del día para el médico
│   │       ├── respaldo.js      copias diarias con rotación
│   │       └── formato.js
│   └── test/                pruebas: flujos, reserva, horario de verano, inglés, RGPD, WhatsApp, seguimientos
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
| `mensajes` | registro de cada mensaje enviado o fallido (y si fue texto libre o plantilla) |
| `entrantes` | lo que escriben los pacientes: `texto`, `accion` tomada, `atendido` (bandeja del médico) |
| `seguimientos` | `tipo` (resena / control), `programado_para`, `estado`; uno por cita y tipo |
| `configuracion` | ajustes del panel (nombre, recordatorios, zona, idioma, reserva, WhatsApp del médico, reseñas, plantillas) y estado interno (claves `_…`) |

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
crea un disco persistente para la base y te pide `ADMIN_PASSWORD`, `PUBLIC_URL` y las variables de WhatsApp.

**Cualquier servidor con Docker:**
```bash
docker build -t consultorio consultorio/
docker run -d -p 3000:3000 -v consultorio-datos:/data \
  -e ADMIN_PASSWORD=... -e PUBLIC_URL=https://tu-dominio consultorio
```

> La base es un archivo: necesita un **disco persistente** (Render Disk, volumen Docker, VPS).
> Plataformas sin disco (Netlify, Vercel) no sirven para esta versión.

## WhatsApp (paso a paso)

1. En Meta for Developers crea una app con **WhatsApp Cloud API**. Usa un número **dedicado** al consultorio
   (no el mismo de `daat-whatsapp`: cada número tiene un solo webhook).
2. Variables del servidor: *Phone number ID* → `WA_PHONE_ID`, token permanente → `WA_TOKEN`,
   *App secret* → `WA_APP_SECRET` (valida que los mensajes vengan de Meta) y una palabra cualquiera → `WA_VERIFY_TOKEN`.
3. **Webhook**: en Meta → WhatsApp → Configuración, URL `https://TU-DOMINIO/webhook/whatsapp`, el mismo
   `WA_VERIFY_TOKEN`, y suscríbete al campo **messages**.
4. **Plantillas** (categoría *Utility*), una por tipo. Créalas en Meta con estas variables y escribe su nombre en Ajustes:

   | Ajuste | Variables | Ejemplo de texto |
   |---|---|---|
   | `plantilla_recordatorio` | {{1}} nombre, {{2}} consultorio, {{3}} fecha, {{4}} enlace | Hola {{1}}, te recordamos tu cita en {{2}} el {{3}}. Responde 1 para confirmar, 2 para cancelar o 3 para cambiar la fecha: {{4}} |
   | `plantilla_nueva_cita` | igual | Hola {{1}}, tu cita en {{2}} quedó agendada para el {{3}}. Gestiónala aquí: {{4}} |
   | `plantilla_oferta` | igual | Hola {{1}}, se liberó un espacio en {{2}}: {{3}}. Responde SI para tomarlo o entra aquí: {{4}} |
   | `plantilla_control` | {{1}} nombre, {{2}} consultorio, {{3}} enlace | Hola {{1}}, ya es momento de tu control en {{2}}. Reserva aquí: {{3}} |
   | `plantilla_resena` | igual | Hola {{1}}, gracias por visitarnos en {{2}}. ¿Nos dejas una reseña? {{3}} |

   El sistema usa texto libre si el paciente escribió en las últimas 24 h y la plantilla en caso contrario.
   Idioma de la plantilla: `es` o `en_US`/`en_GB`, según el idioma configurado.
5. En Ajustes → *Tu WhatsApp* pon tu número personal para recibir el **resumen diario** y poder escribir «hoy» / «mañana».

## Respaldos

Cada día se guarda `respaldos/consultorio-AAAA-MM-DD.db` junto a la base (o en `RESPALDOS_DIR`) y se conservan
los últimos 14 (`RESPALDOS_CONSERVAR`). Están en el mismo disco: descarga una copia desde **Ajustes → Respaldo**
de vez en cuando o sincroniza esa carpeta a otro lugar. Para restaurar, detén la app y reemplaza el archivo de la base.

## Próximos pasos sugeridos

- SMS (Twilio) como canal alternativo, muy usado en EE. UU.
- Formularios de ingreso previos a la cita y pago de depósito para reducir inasistencias.
- Varios profesionales / consultorios en la misma instalación.
