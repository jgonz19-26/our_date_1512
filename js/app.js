/* ============================================================
   app.js  ·  Navegación, estado y renderizado de las pantallas
   ============================================================ */
(function () {
  "use strict";

  var C = window.CONFIG, S = window.SCREENS, K = window.Calendario;
  var DEV = /[?&]dev=1(&|$)/.test(location.search);
  var LAST = S.length - 1;          // índice de la pantalla final
  var STEPS = LAST;                 // pantallas "del recorrido" (sin la final) → puntos
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  var app = document.getElementById("app");
  var viewport = document.getElementById("viewport");
  var dotsEl = document.getElementById("dots");
  var backBtn = document.getElementById("back");
  var idx = 0, current = null;

  /* ---------- utilidades ---------- */
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else e.setAttribute(k, v === true ? "" : v);
    });
    (kids || []).forEach(function (c) {
      if (c == null) return;
      e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return e;
  }
  function store(i) { try { localStorage.setItem(C.storageKey, String(i)); } catch (e) {} }
  function restore() {
    try {
      var v = parseInt(localStorage.getItem(C.storageKey), 10);
      if (v >= 0 && v <= LAST) return v;
    } catch (e) {}
    return 0;
  }
  function clearStore() { try { localStorage.removeItem(C.storageKey); } catch (e) {} }

  /* texto del botón: si termina en "→", la flecha va en su propio span */
  function setLabel(btn, text) {
    var m = /^(.*?)\s*→$/.exec(text);
    if (m) {
      btn.appendChild(document.createTextNode(m[1] + " "));
      btn.appendChild(h("span", { class: "arrow", "aria-hidden": "true", text: "→" }));
    } else {
      btn.appendChild(document.createTextNode(text));
    }
  }

  /* ---------- fotos ---------- */
  function frame(ph, cls) {
    var p = C.photos[ph.key];
    var style = "--ar:" + ph.ar + ";--z:" + (ph.z || 1) + ";--fx:" + (ph.fx == null ? 0.5 : ph.fx) +
      ";--fy:" + (ph.fy == null ? 0.5 : ph.fy) + ";--ir:" + p.ir;
    var img = h("img", { src: p.src, alt: p.alt, loading: "lazy", decoding: "async", draggable: "false" });
    var fr = h("div", { class: "frame" }, [img]);
    var card = h("figure", { class: "card " + (cls || ""), style: style }, [fr]);
    var done = function () { fr.classList.add("loaded"); };
    img.addEventListener("load", done);
    img.addEventListener("error", done);
    if (img.complete) done();
    return card;
  }
  function photos(d) {
    if (!d.photos) return null;
    if (d.layout === "pair") {
      return h("div", { class: "pair" }, d.photos.map(function (p, i) {
        return frame(p, "pair-" + (i + 1));
      }));
    }
    return frame(d.photos[0], "single");
  }

  /* ---------- pantallas ---------- */
  function heartSvg() {
    var ns = "http://www.w3.org/2000/svg";
    var s = document.createElementNS(ns, "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "orn-heart");
    s.setAttribute("width", "30"); s.setAttribute("height", "30");
    var p = document.createElementNS(ns, "path");
    p.setAttribute("d", "M12 18.5s-6-3.7-7.4-7.3C3.7 8.6 5.3 6.2 7.7 6.2c1.6 0 2.8.9 4.300 2.600 1.500-1.700 2.700-2.600 4.300-2.600 2.400 0 4 2.400 3.100 5-1.400 3.600-7.400 7.300-7.400 7.300z");
    s.appendChild(p);
    return s;
  }
  function petals() {
    var box = h("div", { class: "petals", "aria-hidden": "true" });
    for (var i = 0; i < 14; i++) {
      var p = h("i", { class: "petal" });
      var size = 8 + Math.round(Math.random() * 9);
      p.style.setProperty("--l", (Math.random() * 100).toFixed(1) + "%");
      p.style.setProperty("--s", size + "px");
      p.style.setProperty("--t", (9 + Math.random() * 7).toFixed(1) + "s");
      p.style.setProperty("--dl", (-Math.random() * 14).toFixed(1) + "s");
      p.style.setProperty("--sw", (Math.random() * 60 - 30).toFixed(0) + "px");
      p.style.setProperty("--c", i % 3 === 0 ? "var(--rosa)" : "var(--rosa-suave)");
      box.appendChild(p);
    }
    return box;
  }

  function toast(msg) {
    var old = app.querySelector(".toast"); if (old) old.remove();
    var t = h("div", { class: "toast", role: "status", text: msg });
    app.appendChild(t);
    setTimeout(function () { t.classList.add("out"); }, 3600);
    setTimeout(function () { if (t.parentNode) t.remove(); }, 4200);
  }

  function buildScreen(i) {
    var d = S[i];
    var sec = h("section", { class: "screen s-" + d.type, "data-screen": String(i + 1), "data-id": d.id });
    var scroll = h("div", { class: "scroll" });
    var content = h("div", { class: "content" });
    var actions = h("div", { class: "actions" });
    var n = 0;
    function rise(node) { node.classList.add("rise"); node.style.setProperty("--d", n++); return node; }
    function add(node) { content.appendChild(rise(node)); return node; }

    if (d.type === "intro") {
      var orn = h("div", { class: "ornament", "aria-hidden": "true" }, [
        h("span", { class: "ring r1" }), h("span", { class: "ring r2" }), heartSvg()
      ]);
      add(orn);
      add(h("h1", { class: "title title-xl", text: d.title }));
      add(h("p", { class: "text lead", text: d.text }));
    } else if (d.type === "date") {
      if (d.photos && d.photos.length) {
  sec.classList.add("has-photo");
  add(h("div", { class: "datephoto" }, [
    frame(d.photos[0], "single"),
    h("div", { class: "datestamp", "aria-hidden": "true" }, [h("span", { text: d.date })])
  ]));
} else {
  add(h("div", { class: "bigdate", "aria-hidden": "true" }, [h("span", { text: d.date })]));
}
      add(h("h2", { class: "title", text: d.title }));
      add(h("p", { class: "text", text: d.text }));
    } else if (d.type === "final") {
      sec.appendChild(petals());
      add(frame(d.photos[0], "arch"));
      add(h("h2", { class: "title", text: d.title }));
      add(h("p", { class: "text", text: d.text }));
    } else {
      var ph = photos(d);
      if (ph) add(ph);
      add(h("h2", { class: "title", text: d.title }));
      add(h("p", { class: "text", text: d.text }));
    }

    /* acciones */
    if (d.type === "final") {
      var g = h("a", { class: "btn btn-ghost", href: K.googleUrl(), target: "_blank", rel: "noopener noreferrer", "data-action": "google" });
      setLabel(g, d.buttons.google);
      var ics = h("button", { class: "btn btn-ghost", type: "button", "data-action": "ics" });
      setLabel(ics, d.buttons.ics);
      ics.addEventListener("click", function () {
        K.downloadIcs(function (ok) { if (!ok) toast(d.icsError); });
      });
      var wa = h("a", { class: "btn btn-primary", href: K.whatsappUrl(), target: "_blank", rel: "noopener noreferrer", "data-action": "whatsapp" });
      setLabel(wa, d.buttons.whatsapp);
      var restart = h("button", { class: "link", type: "button", "data-action": "restart", text: d.restart });
      restart.addEventListener("click", function () { clearStore(); goTo(0, { dir: "back" }); });
      [g, ics, wa].forEach(function (b) { actions.appendChild(b); });
      actions.appendChild(h("p", { class: "note", text: d.note }));
      actions.appendChild(restart);
    } else {
      var btn = h("button", { class: "btn btn-primary main", type: "button", "data-action": i === LAST - 1 ? "accept" : "next" });
      setLabel(btn, d.button);
      if (i > 0 && !reduce) {
        btn.disabled = true;
        setTimeout(function () { btn.disabled = false; }, 650);
      }
      btn.addEventListener("click", function () {
        if (btn.disabled) return;
        goTo(i + 1, { dir: "fwd" });
      });
      actions.appendChild(btn);
      if (d.hint) actions.appendChild(h("p", { class: "hint", text: d.hint }));
    }

    scroll.appendChild(content);
    sec.appendChild(scroll);
    sec.appendChild(actions);
    return sec;
  }

  /* ---------- navegación ---------- */
  function buildDots() {
    for (var k = 0; k < STEPS; k++) dotsEl.appendChild(h("span", { class: "dot" }));
  }
  function updateChrome() {
    var dots = dotsEl.children;
    for (var k = 0; k < dots.length; k++) {
      dots[k].classList.toggle("on", k <= idx);
      dots[k].classList.toggle("cur", k === Math.min(idx, STEPS - 1));
    }
    backBtn.style.visibility = idx === 0 ? "hidden" : "visible";
    app.setAttribute("data-screen", String(idx + 1));
  }
  function pushHist(i) { try { history.pushState({ i: i }, "", location.href); } catch (e) {} }

  function goTo(i, o) {
    o = o || {};
    if (i < 0 || i > LAST) return;
    if (current && i === idx && !o.force) return;
    var dir = o.dir || (i >= idx ? "fwd" : "back");
    var prev = current;
    idx = i;
    current = buildScreen(i);
    current.classList.add(dir);
    viewport.appendChild(current);
    if (prev) {
      prev.classList.add("leaving");
      prev.setAttribute("aria-hidden", "true");
      setTimeout(function () { if (prev.parentNode) prev.remove(); }, reduce ? 0 : 340);
    }
    updateChrome();
    store(i);
    if (o.push !== false) pushHist(i);
    var t = current.querySelector(".title");
    if (t) { t.setAttribute("tabindex", "-1"); try { t.focus({ preventScroll: true }); } catch (e) {} }
    // precargar las fotos de la siguiente pantalla
    var nx = S[i + 1];
    if (nx && nx.photos) nx.photos.forEach(function (p) { new Image().src = C.photos[p.key].src; });
    if (DEV) devSync();
  }

  backBtn.addEventListener("click", function () { goTo(idx - 1, { dir: "back" }); });
  window.addEventListener("popstate", function (e) {
    var i = e.state && typeof e.state.i === "number" ? e.state.i : 0;
    goTo(i, { push: false });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") goTo(idx - 1, { dir: "back" });
  });

  /* ---------- modo desarrollador (?dev=1) ---------- */
  var devBar = null;
  function devInit() {
    devBar = h("div", { class: "devbar", "data-dev": "1" });
    devBar.appendChild(h("span", { class: "devtag", text: "DEV" }));
    S.forEach(function (d, i) {
      var b = h("button", { type: "button", "data-go": String(i), title: d.id, text: i === LAST ? "F" : String(i + 1) });
      b.addEventListener("click", function () { goTo(i, { force: true }); });
      devBar.appendChild(b);
    });
    var r = h("button", { type: "button", class: "devreset", title: "Reiniciar", text: "↺" });
    r.addEventListener("click", function () { clearStore(); goTo(0, { dir: "back", force: true }); });
    devBar.appendChild(r);
    app.appendChild(devBar);
  }
  function devSync() {
    Array.prototype.forEach.call(devBar.querySelectorAll("button[data-go]"), function (b) {
      b.classList.toggle("cur", Number(b.getAttribute("data-go")) === idx);
    });
  }

  /* ---------- arranque ---------- */
  buildDots();
  if (DEV) devInit();
  var start = restore();
  try { history.replaceState({ i: start }, "", location.href); } catch (e) {}
  goTo(start, { dir: "fwd", push: false, force: true });
})();
