# Un año contigo ♡

Invitación interactiva de aniversario: un recorrido pantalla por pantalla por el primer año, con fotos reales, que termina invitando a Gaby a una cita el **martes 15 de diciembre de 2026, 4:00 pm**.

Es un sitio **estático** (HTML + CSS + JavaScript, sin compilar, sin servidor). Se sube tal cual a GitHub Pages o Netlify.

```
index.html        página y meta tags (vista previa de WhatsApp)
styles.css        estilos
js/config.js      ⭐ número de WhatsApp, datos de la cita, rutas de fotos
js/data.js        ⭐ todos los textos del guion y el recorte de cada foto
js/calendar.js    Google Calendar, archivo .ics y enlace de WhatsApp
js/app.js         navegación, estado, pantallas
photos/           las 10 fotos ya optimizadas
```

---

## 1. Qué se puede cambiar

### `js/config.js`
| Variable | Qué hace |
|---|---|
| `whatsappNumber` | Tu número, solo dígitos con código de país: `50373984649` |
| `whatsappMessage` | Mensaje que se pre-escribe al presionar «Avisarle por WhatsApp» |
| `event.title` / `event.description` | Título y descripción del evento en el calendario |
| `event.location` | Vacío = sorpresa. Si lo llenas, aparece en el calendario |
| `event.date`, `startTime`, `endTime` | Fecha y horas **en hora de Guatemala** (fin por defecto: 9:00 pm) |
| `event.utcOffsetHours` | `-6` (Guatemala no tiene horario de verano) |
| `event.reminderMinutes` | Recordatorio previo (120 = 2 horas) |
| `photos.*.src` | Ruta de cada foto |
| `photos.*.ir` | Alto ÷ ancho de la foto (1.7778 para las verticales de 720×1280) |

### `js/data.js`
Aquí están **todos los textos** (títulos, párrafos, botones, nota final) y, para cada foto, su recorte:
`ar` (proporción del marco), `z` (zoom), `fx` / `fy` (punto de interés, de 0 a 1).
Los recortes se hacen solo con CSS: los archivos de `photos/` nunca se modifican.

### Cambiar una foto
Reemplaza el archivo en `photos/` conservando el nombre (máx. ~1280 px de alto, JPEG calidad ~82). Si tiene otra proporción, ajusta `ir` en `config.js` y revisa `fx`/`fy` en `data.js` para que no se corten las caras.

> En las pantallas 5 (carreras) las fotos están recortadas a propósito para **no mostrar el reloj con los tiempos**. Si cambias esas fotos, revisa que no aparezcan.

---

## 2. Qué hace (y qué no) el guardado en calendario

Todo ocurre en el navegador de ella, sin iniciar sesión ni dar permisos:

- **Agregar a Google Calendar**: abre una pestaña con el evento pre-llenado; ella confirma con «Guardar». *Limitación:* los enlaces de Google no permiten fijar el recordatorio; se aplica su notificación predeterminada.
- **Agregar al calendario del celular (.ics)**: descarga un archivo de calendario estándar (4:00 pm de Guatemala = 22:00 UTC, con recordatorio 2 horas antes) que iPhone y Android pueden importar.
- **Avisarle por WhatsApp**: abre un chat contigo con el mensaje «¡Acepto! ♡ Nos vemos el martes a las 4:00 pm.» lista para enviar.

⚠️ **Esto agrega el evento al calendario de ella, pero a ti no te llega ninguna confirmación**, salvo que ella toque el botón de WhatsApp y envíe el mensaje (no hay backend que registre nada).

⚠️ **El navegador interno de WhatsApp a veces bloquea las descargas** (el .ics) y puede abrir mal otras pestañas. Por eso la pantalla final incluye la nota «Si no se abre bien desde WhatsApp, ábrelo en Chrome o Safari.».

---

## 3. Publicar gratis con GitHub Pages (paso a paso, sin experiencia)

1. **Crea tu cuenta** en <https://github.com> (botón *Sign up*) si no tienes una.
2. **Crea un repositorio público** con un nombre poco obvio: botón verde *New* → escribe un nombre como `f7k2-invitacion` (**no** `aniversario-gaby`) → marca **Public** → *Create repository*.
3. **Sube los archivos**: en el repositorio vacío, clic en *uploading an existing file* (o *Add file → Upload files*). Arrastra **todo el contenido** de esta carpeta: `index.html`, `styles.css`, la carpeta `js/` y la carpeta `photos/` (arrastra las carpetas completas, no solo sus archivos). Espera a que terminen de subir y presiona *Commit changes*.
4. **Activa Pages**: *Settings → Pages* → en *Build and deployment*, *Source*: **Deploy from a branch** → *Branch*: **main**, carpeta **/(root)** → **Save**.
5. **Obtén el enlace**: en 1 a 2 minutos aparece arriba en esa misma página: `https://TU-USUARIO.github.io/NOMBRE-REPO/`.
6. **Corrige la imagen de la vista previa**: abre `index.html` en GitHub (ícono del lápiz ✏️) y cambia la línea
   `og:image` por tu enlace real, por ejemplo
   `https://TU-USUARIO.github.io/NOMBRE-REPO/photos/US_Cerro_Chino.jpg` → *Commit changes*.
7. **Pruébalo en tu celular**: abre el enlace (y también `…/?dev=1`, que muestra una barra para saltar entre pantallas). Prueba los tres botones de la pantalla final y envíate el enlace por WhatsApp para ver cómo se abre y cómo se ve la vista previa.
8. **Envíale el enlace SIN `?dev=1`.**

### Advertencias
- Un repositorio público y sus fotos son **visibles para cualquiera que tenga el enlace** (y el repositorio es público en GitHub). Usa un nombre poco obvio y no compartas el enlace en otros lugares. El sitio lleva `noindex` para que no aparezca en buscadores, pero eso no lo hace privado.
- **WhatsApp guarda en caché la vista previa** de los enlaces: si cambias la imagen o el título después de enviarlo, puede tardar en actualizarse (a veces días). Deja `og:image` bien puesto **antes** de mandárselo a ella.
- Quita el repositorio (o hazlo privado) cuando pase la fecha si no quieres que las fotos sigan accesibles.

### Alternativa igual de gratuita: Netlify Drop
1. Entra a <https://app.netlify.com/drop> (te pedirá crear una cuenta gratis).
2. Arrastra **la carpeta completa** del proyecto a la zona indicada.
3. En segundos te da un enlace tipo `https://nombre-aleatorio.netlify.app`. Puedes cambiar el nombre en *Site configuration → Change site name*.
4. Pon ese enlace en `og:image` de `index.html` y vuelve a arrastrar la carpeta (mismo sitio: *Deploys → drag and drop*).

---

## 4. Probar en tu computadora (opcional)
Desde esta carpeta: `python3 -m http.server 8000` y abre <http://localhost:8000>.
(Abrir `index.html` con doble clic también funciona, pero algunos navegadores limitan `localStorage`.)

## 5. Notas técnicas
- Respeta `prefers-reduced-motion` (sin animaciones ni pétalos).
- La pantalla actual se conserva al recargar (`localStorage`, con `try/catch`). «Volver a empezar» está en la pantalla final.
- Las fotos usan `loading="lazy"`, se precargan las de la siguiente pantalla.
- La única conexión externa es a Google Fonts (Cormorant Garamond e Inter); si no cargan, se usan tipografías del sistema.
