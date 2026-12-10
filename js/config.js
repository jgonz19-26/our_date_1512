/* ============================================================
   config.js  ·  Todo lo que probablemente quieras cambiar está aquí
   ============================================================ */
window.CONFIG = {

  /* Tu número de WhatsApp: solo dígitos, con código de país (sin "+" ni espacios).
     +503 7398 4649  →  50373984649 */
  whatsappNumber: "50373984649",
  whatsappMessage: "¡Acepto! ♡ Nos vemos el martes a las 4:00 pm.",

  /* La cita que se guarda en el calendario de ella */
  event: {
    title: "Nuestra cita ♡",
    description: "Paso por ti a las 4:00 pm. Ponte linda. Del resto me encargo yo. ♡ Un año, y lo que sigue.",
    location: "",                                   // vacío = sorpresa
    date: { year: 2026, month: 12, day: 15 },       // martes 15 de diciembre de 2026
    startTime: { hour: 16, minute: 0 },             // 4:00 pm
    endTime:   { hour: 21, minute: 0 },             // 9:00 pm (cámbialo si quieres)
    utcOffsetHours: -6,                             // Guatemala: UTC-6, sin horario de verano
    reminderMinutes: 120,                           // recordatorio 2 horas antes (solo en el .ics)
    uid: "un-ano-contigo-2026-12-15@invitacion",
    filename: "nuestra-cita.ics"
  },

  /* Clave con la que se recuerda la pantalla actual al recargar */
  storageKey: "un-ano-contigo:pantalla",

  /* Fotos. Para cambiar una, reemplaza el archivo en photos/ (mismo nombre)
     o cambia aquí la ruta "src".
     ir = alto/ancho de la imagen (1280/720 = 1.7778 para las fotos verticales
     normales). Si pones una foto con otra proporción, ajusta "ir". */
  photos: {
    candelero:     { src: "photos/US_ElCandelero.jpg",   ir: 1.3333, alt: "Amanecer en el cerro El Candelero" },
    alegria:       { src: "photos/US_Alegria.jpg",       ir: 1.7778, alt: "Selfie en la carrera Alegría" },
    playa:         { src: "photos/US_beach.jpg",         ir: 1.7778, alt: "Nosotros en la playa el 1 de enero" },
    ultrataco:     { src: "photos/US_Ultraataco.jpg",    ir: 1.7778, alt: "Nosotros en la meta de Ultrataco" },
    ultravolcanes: { src: "photos/US_Ultravolcanes.jpg", ir: 1.7778, alt: "Nosotros en la meta de Ultravolcanes" },
    caminata:      { src: "photos/US_caminata.jpg",      ir: 1.7778, alt: "Riéndonos en la caminata de Apaneca a Los Naranjos" },
    cumple:        { src: "photos/US_Gab_Birthday.jpg",  ir: 1.7778, alt: "Su beso en mi mejilla el día de su cumpleaños" },
    boda:          { src: "photos/US_MichysWed.jpg",     ir: 1.7778, alt: "Nosotros arreglados en la boda de Michy" },
    abrazo:        { src: "photos/US_Hug.jpg",           ir: 1.7778, alt: "Un abrazo" },
    cerroChino:    { src: "photos/US_Cerro_Chino.jpg",   ir: 1.7778, alt: "Nosotros en el Cerro El Chino al amanecer" },
    fuego:         { src: "photos/US_Fuego.jpg",         ir: 1.7778, alt: "Nosotros subiendo el Volcán de Fuego" }
  }
};
