-- Consultorio · esquema SQLite
-- Todas las fechas se guardan en UTC, formato ISO 8601 ("2026-11-28T15:00:00.000Z").

CREATE TABLE IF NOT EXISTS configuracion (
  clave TEXT PRIMARY KEY,
  valor TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS pacientes (
  id          INTEGER PRIMARY KEY,
  nombre      TEXT NOT NULL,
  telefono    TEXT NOT NULL UNIQUE,          -- solo dígitos, con indicativo (573001234567)
  email       TEXT,
  notas       TEXT,
  acepta_mensajes INTEGER NOT NULL DEFAULT 1, -- consentimiento para recordatorios
  creado_en   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS citas (
  id           INTEGER PRIMARY KEY,
  paciente_id  INTEGER NOT NULL REFERENCES pacientes(id) ON DELETE CASCADE,
  inicio       TEXT NOT NULL,
  fin          TEXT NOT NULL,
  motivo       TEXT,
  estado       TEXT NOT NULL DEFAULT 'programada'
               CHECK (estado IN ('programada','confirmada','cancelada','completada','no_asistio')),
  token        TEXT NOT NULL UNIQUE,          -- enlace público para confirmar / cancelar
  origen       TEXT NOT NULL DEFAULT 'manual' CHECK (origen IN ('manual','lista_espera','online')),
  creado_en    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  actualizado_en TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX IF NOT EXISTS idx_citas_inicio ON citas(inicio);

-- Un recordatorio por cita y tipo; el planificador envía los que ya vencieron.
CREATE TABLE IF NOT EXISTS recordatorios (
  id              INTEGER PRIMARY KEY,
  cita_id         INTEGER NOT NULL REFERENCES citas(id) ON DELETE CASCADE,
  horas_antes     INTEGER NOT NULL,
  programado_para TEXT NOT NULL,
  estado          TEXT NOT NULL DEFAULT 'pendiente'
                  CHECK (estado IN ('pendiente','enviado','fallido','omitido')),
  enviado_en      TEXT,
  error           TEXT,
  UNIQUE (cita_id, horas_antes)
);
CREATE INDEX IF NOT EXISTS idx_recordatorios_pendientes ON recordatorios(estado, programado_para);

CREATE TABLE IF NOT EXISTS lista_espera (
  id           INTEGER PRIMARY KEY,
  paciente_id  INTEGER NOT NULL REFERENCES pacientes(id) ON DELETE CASCADE,
  motivo       TEXT,
  preferencia  TEXT,                          -- texto libre: "mañanas", "solo martes"…
  desde        TEXT,                          -- ventana aceptable (UTC); NULL = cualquiera
  hasta        TEXT,
  prioridad    INTEGER NOT NULL DEFAULT 0,    -- mayor = primero
  estado       TEXT NOT NULL DEFAULT 'esperando'
               CHECK (estado IN ('esperando','ofrecido','asignado','retirado')),
  creado_en    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

-- Cuando se libera un horario, se ofrece a una persona de la lista a la vez.
CREATE TABLE IF NOT EXISTS ofertas (
  id              INTEGER PRIMARY KEY,
  lista_espera_id INTEGER NOT NULL REFERENCES lista_espera(id) ON DELETE CASCADE,
  inicio          TEXT NOT NULL,
  fin             TEXT NOT NULL,
  token           TEXT NOT NULL UNIQUE,
  expira_en       TEXT NOT NULL,
  estado          TEXT NOT NULL DEFAULT 'pendiente'
                  CHECK (estado IN ('pendiente','aceptada','rechazada','expirada','anulada')),
  cita_id         INTEGER REFERENCES citas(id) ON DELETE SET NULL,
  creado_en       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX IF NOT EXISTS idx_ofertas_pendientes ON ofertas(estado, expira_en);

-- Registro de todo lo que se envió (auditoría y depuración).
CREATE TABLE IF NOT EXISTS mensajes (
  id          INTEGER PRIMARY KEY,
  paciente_id INTEGER REFERENCES pacientes(id) ON DELETE SET NULL,
  telefono    TEXT NOT NULL,
  canal       TEXT NOT NULL,                  -- whatsapp | simulado
  texto       TEXT NOT NULL,
  estado      TEXT NOT NULL,                  -- enviado | fallido
  error       TEXT,
  creado_en   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

-- Horario de atención semanal (hora local del consultorio). Varias franjas por día = pausas.
CREATE TABLE IF NOT EXISTS horarios (
  id          INTEGER PRIMARY KEY,
  dia_semana  INTEGER NOT NULL CHECK (dia_semana BETWEEN 0 AND 6),  -- 0 = domingo
  inicio      TEXT NOT NULL,                  -- "08:00"
  fin         TEXT NOT NULL                   -- "12:00"
);

-- Vacaciones, congresos, festivos: no se ofrecen horarios en estos rangos (UTC).
CREATE TABLE IF NOT EXISTS bloqueos (
  id      INTEGER PRIMARY KEY,
  desde   TEXT NOT NULL,
  hasta   TEXT NOT NULL,
  motivo  TEXT
);

-- Mensajes que escriben los pacientes por WhatsApp (webhook) y qué hizo el sistema con ellos.
CREATE TABLE IF NOT EXISTS entrantes (
  id          INTEGER PRIMARY KEY,
  wa_id       TEXT UNIQUE,                    -- id de Meta: evita procesar dos veces
  paciente_id INTEGER REFERENCES pacientes(id) ON DELETE CASCADE,
  telefono    TEXT NOT NULL,
  texto       TEXT NOT NULL,
  accion      TEXT,                           -- confirmar | cancelar | cambiar | oferta_si | oferta_no | baja | ayuda | atender…
  atendido    INTEGER NOT NULL DEFAULT 0,     -- el médico ya lo revisó
  creado_en   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX IF NOT EXISTS idx_entrantes_tel ON entrantes(telefono, creado_en);

-- Mensajes posteriores a la consulta: pedir reseña y recordar el control.
CREATE TABLE IF NOT EXISTS seguimientos (
  id              INTEGER PRIMARY KEY,
  tipo            TEXT NOT NULL CHECK (tipo IN ('resena','control')),
  paciente_id     INTEGER NOT NULL REFERENCES pacientes(id) ON DELETE CASCADE,
  cita_id         INTEGER REFERENCES citas(id) ON DELETE CASCADE,
  programado_para TEXT NOT NULL,
  motivo          TEXT,
  estado          TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente','enviado','omitido','fallido','anulado')),
  enviado_en      TEXT,
  UNIQUE (cita_id, tipo)
);
CREATE INDEX IF NOT EXISTS idx_seguimientos_pendientes ON seguimientos(estado, programado_para);
