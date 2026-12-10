/* ============================================================
   calendar.js  ·  Google Calendar, archivo .ics y WhatsApp (sin backend)
   ============================================================ */
window.Calendario = (function () {
  "use strict";
  var C = window.CONFIG;
  var E = C.event;

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // Hora local de Guatemala → instante UTC
  function toUtc(date, time) {
    return new Date(Date.UTC(date.year, date.month - 1, date.day,
      time.hour - E.utcOffsetHours, time.minute || 0, 0));
  }
  function fmt(d) {
    return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) +
      "T" + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + "Z";
  }
  function startUtc() { return fmt(toUtc(E.date, E.startTime)); }
  function endUtc()   { return fmt(toUtc(E.date, E.endTime)); }

  /* ---------- Google Calendar (enlace de plantilla) ---------- */
  function googleUrl() {
    var enc = encodeURIComponent;
    var url = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + enc(E.title) +
      "&dates=" + startUtc() + "/" + endUtc() +
      "&details=" + enc(E.description);
    if (E.location) url += "&location=" + enc(E.location);
    return url;
  }

  /* ---------- iCalendar (.ics) ---------- */
  function esc(s) {
    return String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;")
      .replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  }
  // Pliegue de líneas a 75 octetos (UTF-8), como pide RFC 5545
  function fold(line) {
    var out = "", bytes = 0, limit = 75;
    Array.from(line).forEach(function (ch) {
      var cp = ch.codePointAt(0);
      var b = cp < 0x80 ? 1 : cp < 0x800 ? 2 : cp < 0x10000 ? 3 : 4;
      if (bytes + b > limit) { out += "\r\n "; bytes = 1; limit = 75; }
      out += ch; bytes += b;
    });
    return out;
  }
  function icsText() {
    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Un año contigo//ES",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:" + E.uid,
      "DTSTAMP:" + fmt(new Date()),
      "DTSTART:" + startUtc(),
      "DTEND:" + endUtc(),
      "SUMMARY:" + esc(E.title),
      "DESCRIPTION:" + esc(E.description)
    ];
    if (E.location) lines.push("LOCATION:" + esc(E.location));
    lines.push(
      "STATUS:CONFIRMED",
      "TRANSP:OPAQUE",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      "DESCRIPTION:" + esc(E.title),
      "TRIGGER:-PT" + E.reminderMinutes + "M",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR"
    );
    return lines.map(fold).join("\r\n") + "\r\n";
  }
  function downloadIcs(cb) {
    try {
      var blob = new Blob([icsText()], { type: "text/calendar;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = E.filename || "cita.ics";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 4000);
      if (cb) cb(true);
    } catch (e) {
      if (cb) cb(false);
    }
  }

  /* ---------- WhatsApp ---------- */
  function whatsappUrl() {
    return "https://wa.me/" + C.whatsappNumber + "?text=" + encodeURIComponent(C.whatsappMessage);
  }

  return { googleUrl: googleUrl, icsText: icsText, downloadIcs: downloadIcs,
           whatsappUrl: whatsappUrl, startUtc: startUtc, endUtc: endUtc };
})();
