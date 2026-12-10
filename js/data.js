/* ============================================================
   data.js  ·  El guion: todos los textos y qué foto va en cada pantalla
   ------------------------------------------------------------
   Cada foto se recorta con CSS (nunca se modifica el archivo):
     key  → nombre de la foto en config.js
     ar   → proporción del marco (ancho/alto)
     z    → zoom (1 = sin zoom)
     fx   → punto de interés horizontal (0 izquierda … 1 derecha)
     fy   → punto de interés vertical   (0 arriba … 1 abajo)
   ============================================================ */
window.SCREENS = [
  {
    id: "apertura", type: "intro",
    title: "Un año contigo",
    text: "Antes de invitarte a algo, déjame contarte cómo me fue este año. Spoiler: muy bien.",
    button: "Ver cómo empezó →",
    hint: "Toca el botón para comenzar"
  },
  {
    id: "antes", type: "story", layout: "pair",
    photos: [
      { key: "candelero", ar: 0.75, fx: 0.5, fy: 0.5 },
      { key: "alegria",   ar: 0.75, fx: 0.5, fy: 0.52 }
    ],
    title: "Todo empezó antes de que yo me animara a decirlo.",
    text: "La salida al Candelero es de mis favoritas. Te tome muchas fotos. En noviembre corrimos en Alegría , una de nuestras primeras fotos juntos.",
    button: "Seguir →"
  },
  {
    id: "valor", type: "date",layout: "single",
    photos: [
    { key: "fuego", ar: 0.75, fx: 0.5, fy: 0.5 } ],
    date: "15 · 12",
    title: "Hasta que me animé.",
    text: "Hablabamos y saliamos tanto que ya parecia obvio. Pero yo, nada. Hasta que el 15 de diciembre por fin tomé valor y te lo dije.",
    button: "Seguir →"
  },
  {
    id: "atardecer", type: "story", layout: "single",
    photos: [ { key: "playa", ar: 0.8, fx: 0.5, fy: 0.36 } ],
    title: "1 de enero.",
    text: "Empezamos el año como se debe: con un atardecer en la playa. Año nuevo y yo con mejor compañía.",
    button: "Seguir →"
  },
  {
    id: "carreras", type: "story", layout: "pair",
    /* Los marcos recortan el reloj de la meta: no se muestran tiempos. */
    photos: [
      { key: "ultrataco",     ar: 0.85, z: 1.6, fx: 0.55, fy: 0.62 },
      { key: "ultravolcanes", ar: 0.85, z: 2,   fx: 0.62, fy: 0.585 }
    ],
    title: "Nunca hemos cruzado la meta juntos.",
    text: "Siempre llegas primero. Pero compartimos la salida, el camino, el cansancio y la medalla al final. Y la parte más importante: llegar a la meta sabiendo que hay alguien esperándome ahí.",
    button: "Seguir →"
  },
  {
    id: "montanas", type: "story", layout: "single",
    photos: [ { key: "caminata", ar: 0.8, fx: 0.5, fy: 0.4 } ],
    title: "Contigo, hasta cansarse tiene gracia.",
    text: "Entre carreras, caminatas, amaneceres y camping. Contigo, todo tiene un toque especial.",
    button: "Seguir →"
  },
  {
    id: "celebramos", type: "story", layout: "pair",
    photos: [
      { key: "cumple", ar: 0.85, fx: 0.5,  fy: 0.42 },
      { key: "boda",   ar: 0.85, z: 1.3, fx: 0.52, fy: 0.5 }
    ],
    title: "Celebrar contigo es lo mejor.",
    text: "Celebramos tu cumpleaños juntos, y hace poco hasta nos bañamos para la boda de Michy. Una excusa para verte reír así ya es suficiente razón para celebrar.",
    button: "Seguir →"
  },
  {
    id: "sincera", type: "calm", layout: "single",
    photos: [ { key: "abrazo", ar: 0.9, fx: 0.5, fy: 0.32 } ],
    title: "Y no todo fueron risas.",
    text: "También hubo conversaciones difíciles, enojos y estrés, como en cualquier año de verdad. Pero lo que más me gusta de nosotros es que siempre buscamos la manera de hacerlo funcionar. Eso, para mí, vale más que cualquier medalla.",
    button: "Seguir →"
  },
  {
    id: "invitacion", type: "invite", layout: "single",
    photos: [ { key: "cerroChino", ar: 0.75, fx: 0.5, fy: 0.55 } ],
    title: "Por eso, una cita.",
    text: "El martes 15 de diciembre cumplimos un año. Paso por ti a las 4:00 pm. No te voy a decir a dónde vamos, solo que te pongas linda. Del resto me encargo yo.",
    button: "Acepto ♡"
  },
  {
    id: "final", type: "final",
    photos: [ { key: "cerroChino", ar: 0.75, fx: 0.5, fy: 0.56 } ],
    title: "¡Tenemos cita! ♡",
    text: "Un año, y lo que sigue. Quiero que este sea solo el primero de muchos.",
    buttons: {
      google: "Agregar a Google Calendar",
      ics: "Agregar al calendario del celular (.ics)",
      whatsapp: "Avisarle por WhatsApp"
    },
    note: "Si no se abre bien desde WhatsApp, ábrelo en Chrome o Safari.",
    restart: "Volver a empezar",
    icsError: "No se pudo descargar desde aquí. Ábrelo en Chrome o Safari e inténtalo de nuevo."
  }
];
