/**
 * Textos que ve el paciente (mensajes y páginas públicas) en español e inglés.
 * El panel del médico queda en español. Idioma = configuracion.idioma ("es-CO", "es-ES", "en-US", "en-GB"…).
 */
const primero = (n) => String(n ?? "").split(" ")[0]

const es = {
  recordatorio: ({ nombre, consultorio, cuando, url, confirmada }) =>
    `Hola ${primero(nombre)}, te recordamos tu cita en ${consultorio} el ${cuando}\n` +
    (confirmada ? `Si necesitas cancelar o cambiar la fecha: ${url}` : `Confirma, cambia o cancela aquí: ${url}`),
  oferta: ({ nombre, consultorio, cuando, minutos, url }) =>
    `Hola ${primero(nombre)}, se liberó un espacio en ${consultorio}: ${cuando}\nTienes ${minutos} minutos para tomarlo aquí: ${url}`,
  nuevaCita: ({ nombre, consultorio, cuando, url }) =>
    `Hola ${primero(nombre)}, tu cita en ${consultorio} quedó agendada para el ${cuando}\nPuedes confirmarla, cambiarla o añadirla a tu calendario aquí: ${url}`,
  enEspera: ({ nombre, consultorio }) =>
    `Hola ${primero(nombre)}, quedaste en la lista de espera de ${consultorio}. Te escribiremos apenas se libere un espacio.`,

  enlaceInvalido: "Enlace no válido",
  noModificable: "Esta cita ya no se puede modificar",
  hola: (n) => `Hola ${n}, tu cita es:`,
  confirmar: "Confirmo mi asistencia", cancelar: "Cancelar cita", cambiar: "Cambiar fecha",
  calendario: "Añadir a mi calendario", confirmadaOk: "✅ Cita confirmada.", estado: "Estado",
  estados: { programada: "programada", confirmada: "confirmada", cancelada: "cancelada", completada: "atendida", no_asistio: "no asistió" },
  graciasConfirmar: "¡Gracias! Tu cita quedó confirmada.", graciasCancelar: "Tu cita fue cancelada. Gracias por avisarnos.",
  eligeHorario: "Elige un nuevo horario", volver: "Volver", masTarde: "Ver más horarios",
  sinHorarios: "No hay horarios disponibles en este momento.",
  cambiada: "¡Listo! Tu cita se cambió para:",

  oferTitulo: "Se liberó un espacio para ti:", tomar: "Tomar este espacio", noPuedo: "No puedo",
  ofertaNoDisponible: "Este espacio ya no está disponible. Sigues en la lista de espera.",
  ofertaRespuestas: {
    invalida: "Enlace no válido.", no_disponible: "Esta oferta ya no está disponible.",
    vencida: "El tiempo para tomar este espacio ya terminó.", rechazada: "Entendido. Sigues en la lista de espera.",
    tomada: "Lo sentimos, ese espacio ya fue tomado. Sigues en la lista de espera.", aceptada: "¡Listo! Tu cita quedó agendada.",
  },

  reservarTitulo: "Reserva tu cita", reservarSub: "Elige el horario que mejor te quede.",
  tusDatos: "Tus datos", nombre: "Nombre completo", telefono: "WhatsApp con indicativo (ej. +57 300 123 4567)",
  motivo: "Motivo de la consulta (opcional)",
  consentimiento: "Acepto que mis datos se usen para gestionar mis citas y recibir recordatorios por WhatsApp.",
  reservar: "Reservar cita", reservaCerrada: "La reserva en línea no está disponible. Comunícate directamente con el consultorio.",
  horarioTomado: "Ese horario acaba de ser tomado. Elige otro.",
  datosInvalidos: "Revisa tu nombre, tu teléfono (con indicativo) y acepta el tratamiento de datos.",
  limite: "Ya tienes citas pendientes con este número. Gestiónalas desde el enlace que te enviamos.",
  unirseEspera: "¿No encuentras horario? Únete a la lista de espera y te avisamos si se libera uno antes.",
  preferencia: "Preferencia (ej. mañanas, solo martes)", unirse: "Unirme a la lista de espera",
  enEsperaOk: "Quedaste en la lista de espera. Te escribiremos por WhatsApp apenas se libere un espacio.",
  ics: { resumen: (c) => `Cita en ${c}` },
}

const en = {
  recordatorio: ({ nombre, consultorio, cuando, url, confirmada }) =>
    `Hi ${primero(nombre)}, this is a reminder of your appointment at ${consultorio} on ${cuando}\n` +
    (confirmada ? `Need to cancel or reschedule? ${url}` : `Confirm, reschedule or cancel here: ${url}`),
  oferta: ({ nombre, consultorio, cuando, minutos, url }) =>
    `Hi ${primero(nombre)}, an earlier slot opened up at ${consultorio}: ${cuando}\nYou have ${minutos} minutes to claim it: ${url}`,
  nuevaCita: ({ nombre, consultorio, cuando, url }) =>
    `Hi ${primero(nombre)}, your appointment at ${consultorio} is booked for ${cuando}\nConfirm, reschedule or add it to your calendar: ${url}`,
  enEspera: ({ nombre, consultorio }) =>
    `Hi ${primero(nombre)}, you're on the waitlist at ${consultorio}. We'll message you as soon as a slot opens up.`,

  enlaceInvalido: "Invalid link",
  noModificable: "This appointment can no longer be changed",
  hola: (n) => `Hi ${n}, your appointment is:`,
  confirmar: "I'll be there", cancelar: "Cancel appointment", cambiar: "Reschedule",
  calendario: "Add to my calendar", confirmadaOk: "✅ Appointment confirmed.", estado: "Status",
  estados: { programada: "scheduled", confirmada: "confirmed", cancelada: "cancelled", completada: "completed", no_asistio: "missed" },
  graciasConfirmar: "Thank you! Your appointment is confirmed.", graciasCancelar: "Your appointment was cancelled. Thanks for letting us know.",
  eligeHorario: "Pick a new time", volver: "Back", masTarde: "Show more times",
  sinHorarios: "No times are available right now.",
  cambiada: "Done! Your appointment was moved to:",

  oferTitulo: "A slot opened up for you:", tomar: "Book this slot", noPuedo: "I can't make it",
  ofertaNoDisponible: "This slot is no longer available. You're still on the waitlist.",
  ofertaRespuestas: {
    invalida: "Invalid link.", no_disponible: "This offer is no longer available.",
    vencida: "The time to claim this slot has run out.", rechazada: "Got it. You're still on the waitlist.",
    tomada: "Sorry, that slot was just taken. You're still on the waitlist.", aceptada: "Done! Your appointment is booked.",
  },

  reservarTitulo: "Book your appointment", reservarSub: "Choose the time that works best for you.",
  tusDatos: "Your details", nombre: "Full name", telefono: "Mobile / WhatsApp with country code (e.g. +1 555 123 4567)",
  motivo: "Reason for visit (optional)",
  consentimiento: "I agree that my data is used to manage my appointments and to receive WhatsApp reminders.",
  reservar: "Book appointment", reservaCerrada: "Online booking is not available. Please contact the practice directly.",
  horarioTomado: "That time was just taken. Please choose another.",
  datosInvalidos: "Please check your name and phone number (with country code) and accept the data policy.",
  limite: "You already have upcoming appointments with this number. Manage them from the link we sent you.",
  unirseEspera: "Can't find a time? Join the waitlist and we'll let you know if an earlier slot opens up.",
  preferencia: "Preference (e.g. mornings, Tuesdays only)", unirse: "Join the waitlist",
  enEsperaOk: "You're on the waitlist. We'll message you on WhatsApp as soon as a slot opens up.",
  ics: { resumen: (c) => `Appointment at ${c}` },
}

const DICCIONARIOS = { es, en }
export const textos = (cfg) => DICCIONARIOS[String(cfg.idioma || "es").slice(0, 2)] ?? es
