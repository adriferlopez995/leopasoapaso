/*
 * Leo Paso a Paso — Lógica de la aplicación
 * © 2026 Aula TIC · Licencia CC BY-NC-SA 4.0
 * Todos los datos se guardan solo en este dispositivo (localStorage).
 */
(function () {
  "use strict";

  /* ================== Datos y lectores ================== */
  const CLAVE = "leoPasoAPaso.v2";
  const CLAVE_V1 = "leoPasoAPaso.v1";
  const AJUSTES_BASE = { letra: "mayus", velocidad: 2, exigirComprobar: true, desbloquearTodo: false, lecturaVoz: "alargada" };
  const AVATARES = [
    ["🦊", "#E76F51"], ["🐱", "#F4A261"], ["🐶", "#B9824E"], ["🐼", "#6B6E85"],
    ["🐸", "#4F9D69"], ["🦁", "#E2A12F"], ["🐰", "#D16BA5"], ["🐻", "#8D6346"],
    ["🐧", "#3D5A98"], ["🦄", "#9C6ADE"], ["🐢", "#2A9D8F"], ["🐙", "#E63973"]
  ];
  const MAX_NOMBRE = 16;
  const COLORES = ["#E76F51", "#F4A261", "#E9C46A", "#8AB17D", "#2A9D8F", "#3D8FB8", "#6D6BD1", "#9C6ADE", "#D16BA5", "#C0504D", "#4F772D", "#264653"];
  const CODIGOS = Object.keys(IDIOMAS);
  function idiomaNavegador() {
    const l = (navigator.language || "es").slice(0, 2).toLowerCase();
    return CODIGOS.includes(l) ? l : "es";
  }
  let memoria = null; // copia en memoria si el navegador no deja guardar

  function nuevoPerfil(nombre, avatar, ajustes, idioma) {
    return {
      id: "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      nombre, avatar, idioma: idioma || "es", ajustes: Object.assign({}, AJUSTES_BASE, ajustes), lecciones: {}, fichas: {}
    };
  }
  // Las claves de progreso llevan delante el idioma ("es:b0-l0"); las antiguas eran de castellano
  function conPrefijo(obj) {
    const r = {};
    Object.keys(obj || {}).forEach(k => { r[/^[a-z]{2}:/.test(k) ? k : "es:" + k] = obj[k]; });
    return r;
  }
  // Convierte los datos de la primera versión (un solo lector) en un lector
  function desdeV1(v1) {
    const a = Object.assign({}, v1.ajustes);
    const voz = a.voz || "";
    delete a.voz; delete a.vozGuia;
    const p = nuevoPerfil(String(v1.nombre || "lector").toLowerCase().slice(0, MAX_NOMBRE), 0, a);
    p.lecciones = v1.lecciones || {}; p.fichas = v1.fichas || {};
    return { voz, actual: p.id, perfiles: [p] };
  }
  function normalizar(d) {
    d = d && typeof d === "object" ? d : {};
    const perfiles = (Array.isArray(d.perfiles) ? d.perfiles : []).filter(p => p && p.id).map(p => ({
      id: String(p.id),
      nombre: String(p.nombre || "").slice(0, MAX_NOMBRE),
      avatar: Number.isInteger(p.avatar) && AVATARES[p.avatar] ? p.avatar : 0,
      idioma: CODIGOS.includes(p.idioma) ? p.idioma : "es",
      ajustes: Object.assign({}, AJUSTES_BASE, p.ajustes),
      lecciones: conPrefijo(p.lecciones),
      fichas: conPrefijo(p.fichas)
    }));
    const voces = d.voces && typeof d.voces === "object" ? Object.assign({}, d.voces) : {};
    if (d.voz && !voces.es) voces.es = d.voz;
    return {
      version: 3, voces, idioma: CODIGOS.includes(d.idioma) ? d.idioma : idiomaNavegador(),
      actual: perfiles.some(p => p.id === d.actual) ? d.actual : null, perfiles
    };
  }
  function cargar() {
    let d = null;
    try { d = JSON.parse(localStorage.getItem(CLAVE)); } catch (e) { d = memoria; }
    if (!d) {
      try {
        const v1 = JSON.parse(localStorage.getItem(CLAVE_V1));
        if (v1 && (v1.nombre || Object.keys(v1.lecciones || {}).length || Object.keys(v1.fichas || {}).length)) d = desdeV1(v1);
      } catch (e) { }
    }
    return normalizar(d);
  }
  function guardar() {
    memoria = datos;
    try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (e) { /* modo privado: queda en memoria */ }
  }
  let datos = cargar();
  guardar(); // deja guardados los datos ya convertidos al formato actual
  const perfil = () => datos.perfiles.find(p => p.id === datos.actual) || null;
  const aj = () => (perfil() || { ajustes: AJUSTES_BASE }).ajustes;
  // Idioma de la interfaz: el del lector activo o, si no hay, el elegido en el dispositivo
  const idioma = () => (perfil() ? perfil().idioma : datos.idioma);
  const L = () => IDIOMAS[idioma()];
  const T = () => L().t;
  const BL = () => CONTENIDO[idioma()];
  const clave = k => `${idioma()}:${k}`;
  const colorBloque = i => COLORES[i % COLORES.length];
  // Una ficha puede ser un texto o { t: texto, voz: lo que dice el audio al comprobar }
  const fichaTexto = f => typeof f === "string" ? f : f.t;
  const fichaVoz = f => typeof f === "string" ? f : (f.voz || f.t);

  /* ================== Utilidades ================== */
  const $app = document.getElementById("app");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const idLeccion = (b, l) => clave(`b${b}-l${l}`);
  const barajar = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pintarEstrellas = n => [1, 2, 3].map(i => `<span class="${i <= n ? "" : "apagada"}">⭐</span>`).join("");
  const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

  // Iconos dibujados (se ven igual en todos los dispositivos)
  const TRAZOS = {
    izq: '<path d="M15 4l-8 8 8 8"/>',
    der: '<path d="M9 4l8 8-8 8"/>',
    check: '<path d="M4.5 12.5l5 5L19.5 7"/>',
    repetir: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4v5h5"/>',
    altavoz: '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19.3 5.7a9 9 0 0 1 0 12.6"/>',
    casa: '<path d="M3.5 11L12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    borrar: '<path d="M9 5h11v14H9l-6-7z"/><path d="M12 9l5 6M17 9l-5 6"/>',
    lapiz: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>'
  };
  const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${TRAZOS[n]}</svg>`;
  const botonVolver = (destino, texto) => `<button class="nav-volver" data-ir="${destino}">${ico("izq")}<span>${esc(texto)}</span></button>`;

  function nombreVisible(n, letra) {
    if (!n) return "";
    return letra === "mayus" ? n.toLocaleUpperCase("es") : n.replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toLocaleUpperCase("es"));
  }
  const htmlNombre = (p, letra) => `<span class="fuente-${letra || p.ajustes.letra}">${esc(nombreVisible(p.nombre, letra || p.ajustes.letra))}</span>`;
  const htmlAvatar = (i, clase) => `<span class="${clase || "av"}" style="background:${AVATARES[i][1]}" aria-hidden="true">${AVATARES[i][0]}</span>`;

  let temporizadorAviso = null;
  function avisar(texto) {
    const el = document.getElementById("aviso");
    el.textContent = texto; el.classList.remove("oculto");
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => el.classList.add("oculto"), 3200);
  }

  function leccionCompletada(b, l) { const p = perfil().lecciones[idLeccion(b, l)]; return !!(p && p.completada); }
  function bloqueCompletado(b) { return BL()[b].lecciones.every((_, l) => leccionCompletada(b, l)); }
  function bloqueDesbloqueado(b) { return aj().desbloquearTodo || b === 0 || bloqueCompletado(b - 1); }
  function progresoBloque(b) {
    const total = BL()[b].lecciones.length;
    const hechas = BL()[b].lecciones.filter((_, l) => leccionCompletada(b, l)).length;
    return { total, hechas, pct: Math.round(hechas / total * 100) };
  }

  /* ================== Cabecera: tipo de letra y lector ================== */
  function aplicarLetra() {
    document.body.classList.remove("letra-mayus", "letra-imprenta", "letra-ligada");
    document.body.classList.add("letra-" + aj().letra);
    document.querySelectorAll(".cabecera .selector-letra button").forEach(b =>
      b.setAttribute("aria-pressed", String(b.dataset.letra === aj().letra)));
    const t = document.getElementById("texto");
    if (t) ajustarTamano(t);
  }
  function traducirFijos() {
    const t = T();
    document.documentElement.lang = idioma();
    document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t[el.dataset.t]; });
    document.querySelectorAll("[data-t-title]").forEach(el => { el.title = t[el.dataset.tTitle]; el.setAttribute("aria-label", t[el.dataset.tTitle]); });
    document.querySelectorAll(".pie a[data-legal]").forEach(a => { a.href = `${a.dataset.legal}.html?lang=${idioma()}`; });
  }
  function pintarCabecera() {
    traducirFijos();
    document.body.classList.toggle("sin-lector", !perfil());
    const chip = document.getElementById("chipLector");
    const p = perfil();
    chip.classList.toggle("oculto", !p);
    if (p) chip.innerHTML = `${htmlAvatar(p.avatar)}<span class="nom">${htmlNombre(p)}</span>`;
    aplicarLetra();
  }
  document.querySelectorAll(".cabecera .selector-letra button").forEach(b => b.addEventListener("click", () => {
    const p = perfil(); if (!p) return;
    p.ajustes.letra = b.dataset.letra; guardar(); pintarCabecera();
    if (!document.body.classList.contains("leyendo") && !teclado) router();
  }));

  /* ================== Voz (síntesis del propio dispositivo) ================== */
  const sintesis = "speechSynthesis" in window ? window.speechSynthesis : null;
  // Velocidad 1 (tortuga) a 5 (liebre): cambia también lo rápido que habla la voz
  const RITMO_VOZ = [0.3, 0.5, 0.75, 0.95, 1.2];
  function vocesIdioma() {
    if (!sintesis) return [];
    const pre = idioma();
    return sintesis.getVoices().filter(v => new RegExp(`^${pre}([-_]|$)`, "i").test(v.lang));
  }
  function vozElegida() {
    let voces = vocesIdioma();
    if (!voces.length) return null;
    const elegida = voces.find(v => v.voiceURI === datos.voces[idioma()]);
    if (elegida) return elegida;
    // Las voces «multilingües» adivinan el idioma por el texto y con sílabas sueltas se equivocan
    const mono = voces.filter(v => !/multiling/i.test(v.name));
    if (mono.length) voces = mono;
    const region = new RegExp(L().voz.replace("-", "[-_]"), "i");
    return voces.find(v => region.test(v.lang) && v.localService)
      || voces.find(v => region.test(v.lang))
      || voces.find(v => v.localService) || voces[0];
  }
  // La lista de voces llega con retraso en muchos navegadores: se espera antes de hablar
  // para no caer en la voz por defecto del sistema (a menudo, inglés)
  let vocesCargadas = false;
  function esperarVoces() {
    if (!sintesis) return Promise.resolve();
    if (vocesCargadas || sintesis.getVoices().length) { vocesCargadas = true; return Promise.resolve(); }
    return new Promise(res => {
      const listo = () => { vocesCargadas = true; sintesis.removeEventListener("voiceschanged", listo); res(); };
      sintesis.addEventListener("voiceschanged", listo);
      setTimeout(listo, 1500);
    });
  }
  if (sintesis) esperarVoces();
  // Si el dispositivo no da la lista de voces (algunos Android), se intenta igualmente
  const hayVoz = () => !!sintesis && (vozElegida() !== null || sintesis.getVoices().length === 0);

  /* ================== Partir el texto en unidades de lectura ================== */
  // Los dígrafos (ch, ll, rr, qu, gu+e/i) se iluminan juntos porque suenan como uno.
  const LETRA = /[a-záéíóúüñàèòïç]/i;
  function grafemaEn(texto, i) {
    const bajo = texto.toLowerCase();
    for (const g of L().grafemas) {
      if (bajo.substr(i, g.g.length) !== g.g) continue;
      const sig = bajo[i + g.g.length] || "", ant = bajo[i - 1] || "";
      if (g.sig && !g.sig.test(sig)) continue;
      if (g.ant && !g.ant.test(ant)) continue;
      if (g.fin && LETRA.test(sig)) continue;
      return g.g.length;
    }
    return 1;
  }
  function unidades(texto) {
    const res = [];
    for (let i = 0; i < texto.length;) {
      const c = texto[i];
      if (!LETRA.test(c)) { res.push({ t: c, leer: false }); i++; continue; }
      const n = grafemaEn(texto, i);
      res.push({ t: texto.substr(i, n), leer: true }); i += n;
    }
    return res;
  }
  // Cada letra guarda su posición en el texto (data-i) para iluminar sílabas y palabras
  function htmlFicha(texto) {
    let off = 0;
    return texto.split(" ").map(p => {
      let k = off; off += p.length + 1;
      return `<span class="palabra">${unidades(p).map(u => {
        const i = k; k += u.t.length;
        return u.leer ? `<span class="u" data-i="${i}">${esc(u.t)}</span>` : esc(u.t);
      }).join("")}</span>`;
    }).join(" ");
  }
  function ajustarTamano(el) {
    const n = el.textContent.length;
    const tam = n <= 2 ? 11 : n <= 4 ? 9 : n <= 7 ? 7 : n <= 10 ? 5.6 : n <= 18 ? 4.2 : n <= 28 ? 3.3 : 2.7;
    el.style.setProperty("--tam", `min(${tam}rem, ${tam * 2.2}vw + 1.5rem, ${tam * 2.6}vh)`);
  }

  function hablar(texto, ritmo) {
    if (!sintesis) { avisar(T().sin_tts); return; }
    reproducir([{ texto, ritmo: ritmo || ritmoActual() }]);
  }
  // El nombre solo se dice en voz alta con voces que funcionan dentro del dispositivo,
  // para que nunca se envíe a un servicio de voz en línea.
  function hablarConNombre(texto, ritmo) {
    const voz = vozElegida();
    if (voz && voz.localService) hablar(texto, ritmo);
  }
  if (sintesis) sintesis.onvoiceschanged = () => { if (location.hash === "#ajustes") rellenarVoces(); };

  /* ---------- Lectura por pasos: sílaba a sílaba, alargando, con la sílaba iluminada ---------- */
  const ritmoActual = () => RITMO_VOZ[aj().velocidad - 1] || 0.8;
  const PAUSA_SILABA = [750, 550, 380, 260, 160];
  let turnoVoz = 0;
  const enCurso = []; // evita que el navegador descarte las frases antes de terminar
  function reproducir(pasos) {
    if (!sintesis) return;
    const id = ++turnoVoz;
    sintesis.cancel();
    if (!vocesCargadas) { esperarVoces().then(() => { if (id === turnoVoz) { turnoVoz--; reproducir(pasos); } }); return; }
    const voz = vozElegida();
    let i = 0;
    const siguiente = () => {
      if (id !== turnoVoz || i >= pasos.length) return;
      const p = pasos[i++];
      marcarTramo(p.marcar);
      const u = new SpeechSynthesisUtterance(p.texto.toLowerCase());
      try { if (voz) u.voice = voz; } catch (e) { /* voz no válida: se usa la del idioma */ }
      u.lang = voz ? voz.lang : L().voz;
      u.rate = p.ritmo;
      u.pitch = 1.05;
      let hecho = false;
      const fin = () => {
        if (hecho) return; hecho = true; clearTimeout(reserva);
        enCurso.splice(enCurso.indexOf(u), 1);
        setTimeout(siguiente, p.pausa || 0);
      };
      // Algunos navegadores no avisan al terminar: plan B por tiempo
      const reserva = setTimeout(fin, 1800 + p.texto.length * 420 / p.ritmo);
      u.onend = fin; u.onerror = fin;
      enCurso.push(u);
      sintesis.speak(u);
    };
    siguiente();
  }
  function callarVoz() { turnoVoz++; if (sintesis) sintesis.cancel(); }
  // Ilumina en la ficha las letras de un tramo [desde, hasta) del texto; "todo" = la ficha entera
  function marcarTramo(tramo) {
    const cont = document.getElementById("texto");
    if (!cont || !tramo) return;
    cont.querySelectorAll(".u").forEach(u => {
      const i = +u.dataset.i;
      const dentro = tramo === "todo" || (i >= tramo[0] && i < tramo[1]);
      u.classList.toggle("activa", dentro);
      u.classList.toggle("leida", tramo !== "todo" && i < tramo[0]);
    });
  }

  /* ---------- Dividir en sílabas (castellano, catalán, gallego, euskera) ---------- */
  const VOCAL = /[aeiouáéíóúàèòïü]/;
  const FUERTE = /[aeoáéóàèò]/;
  const SIN_TILDE = { á: "a", é: "e", í: "i", ó: "o", ú: "u", à: "a", è: "e", ò: "o", ï: "i", ü: "u" };
  function esVocal(s, i) {
    const c = s[i];
    if (VOCAL.test(c)) return true;
    // la y suena a vocal al final de palabra (muy, hoy)
    return c === "y" && !LETRA.test(s[i + 1] || "");
  }
  // Dígrafos que cuentan como una sola consonante al dividir en sílabas
  function digrafoConsonante(s, i) {
    for (const g of L().grafemas) {
      if (g.g === "ix" || g.g === "ig") continue;
      if (s.substr(i, g.g.length) !== g.g) continue;
      const sig = s[i + g.g.length] || "", ant = s[i - 1] || "";
      if (g.sig && !g.sig.test(sig)) continue;
      if (g.ant && !g.ant.test(ant)) continue;
      return g.g.length;
    }
    return 1;
  }
  // Devuelve los tramos [desde, hasta) de cada sílaba de una palabra
  function silabas(palabra) {
    const s = palabra.toLowerCase();
    const tk = [];
    for (let i = 0; i < s.length;) {
      const n = digrafoConsonante(s, i);
      if (n > 1) { tk.push({ a: i, b: i + n, v: false, t: s.substr(i, n) }); i += n; continue; }
      tk.push({ a: i, b: i + 1, v: esVocal(s, i), t: s[i] }); i++;
    }
    // Núcleos vocálicos: las vocales seguidas van juntas salvo dos fuertes o una débil con tilde (hiato)
    const nucleos = [];
    tk.forEach((t, k) => {
      if (!t.v) return;
      const previo = nucleos[nucleos.length - 1];
      const hiato = previo && previo[1] === k - 1 && (FUERTE.test(tk[k - 1].t) || /[íú]/.test(tk[k - 1].t)) && (FUERTE.test(t.t) || /[íú]/.test(t.t));
      if (previo && previo[1] === k - 1 && !hiato) previo[1] = k; else nucleos.push([k, k]);
    });
    if (nucleos.length < 2) return [[0, s.length]];
    const inseparable = (x, y) => /^[bcdfgkpt]$/.test(x.t) && /^[lr]$/.test(y.t) && !(x.t === "d" && y.t === "l") && !(x.t === "t" && y.t === "l");
    const cortes = [];
    for (let n = 0; n < nucleos.length - 1; n++) {
      const c = [];
      for (let k = nucleos[n][1] + 1; k < nucleos[n + 1][0]; k++) c.push(k);
      let corte;
      if (c.length === 0) corte = nucleos[n + 1][0];
      else if (c.length === 1) corte = c[0];
      else if (c.length === 2) corte = inseparable(tk[c[0]], tk[c[1]]) ? c[0] : c[1];
      else if (c.length === 3) corte = inseparable(tk[c[1]], tk[c[2]]) ? c[1] : c[2];
      else corte = c[2];
      cortes.push(tk[corte].a);
    }
    const res = []; let desde = 0;
    cortes.forEach(c => { res.push([desde, c]); desde = c; });
    res.push([desde, s.length]);
    return res;
  }
  const limpiarVoz = s => s.replace(/l·l/gi, "l").replace(/[¿¡.,;:!?"«»()]/g, "").trim();
  // "ma" → "maaa": repite la vocal del final de la sílaba para que la voz la alargue
  function alargar(silaba) {
    const m = silaba.match(/[aeiouáéíóúàèòïü]+(?=[^aeiouáéíóúàèòïü]*$)/i);
    if (!m) return silaba;
    const ultima = m[0][m[0].length - 1].toLowerCase();
    const fin = m.index + m[0].length;
    return silaba.slice(0, fin) + (SIN_TILDE[ultima] || ultima).repeat(2) + silaba.slice(fin);
  }
  // Prepara cómo se lee una ficha al comprobar, según el modo elegido en Ajustes
  function pasosComprobacion(texto, voz, modo) {
    const R = ritmoActual(), P = PAUSA_SILABA[aj().velocidad - 1] || 380;
    if (modo === "seguida" || voz !== texto) return [{ texto: voz, ritmo: R, marcar: "todo" }];
    const palabras = []; let off = 0;
    texto.split(" ").forEach(w => { palabras.push({ w, off }); off += w.length + 1; });
    const conLetras = palabras.filter(p => LETRA.test(p.w));
    if (conLetras.length > 1) {
      // Frases: palabra a palabra y después la frase entera
      return conLetras.map(p => {
        let dicho = limpiarVoz(p.w);
        if (idioma() === "es" && dicho.toLowerCase() === "y") dicho = "i";
        return { texto: dicho, ritmo: R, marcar: [p.off, p.off + p.w.length], pausa: P };
      }).concat([{ texto: limpiarVoz(texto), ritmo: R, marcar: "todo" }]);
    }
    if (idioma() === "en") return [{ texto: limpiarVoz(texto), ritmo: R, marcar: "todo" }];
    const w = conLetras[0] || palabras[0];
    const sil = silabas(w.w);
    const pasos = sil.map(([a, b]) => {
      const trozo = limpiarVoz(w.w.slice(a, b));
      return { texto: modo === "alargada" ? alargar(trozo) : trozo, ritmo: modo === "alargada" ? R * 0.85 : R, marcar: [w.off + a, w.off + b], pausa: P };
    }).filter(p => p.texto);
    if (sil.length === 1 && modo === "silabas") return [{ texto: limpiarVoz(texto), ritmo: R, marcar: "todo" }];
    return pasos.concat([{ texto: limpiarVoz(texto), ritmo: R, marcar: "todo" }]);
  }
  function leerComprobacion(ficha) {
    if (!sintesis) { avisar(T().sin_tts); return; }
    reproducir(pasosComprobacion(ficha.texto, ficha.voz, aj().lecturaVoz));
  }

  /* ================== ¿Quién va a leer? ================== */
  function selectorIdioma(actual, attr) {
    return `<div class="selector-idioma" role="group" aria-label="${esc(T().idioma)}">
      ${CODIGOS.map(c => `<button type="button" ${attr}="${c}" aria-pressed="${c === actual}" lang="${c}">${esc(IDIOMAS[c].nombre)}</button>`).join("")}
    </div>`;
  }
  function vistaQuien() {
    detenerTodo();
    // En esta pantalla manda el idioma del dispositivo (todavía no hay lector elegido)
    datos.actual = null; guardar(); pintarCabecera();
    const t = T();
    const hay = datos.perfiles.length > 0;
    $app.innerHTML = `
      ${selectorIdioma(datos.idioma, "data-idioma")}
      <h1 class="centrado">${esc(t.quien)}</h1>
      <p class="subtitulo centrado">${esc(hay ? t.toca : t.primero)}</p>
      <div class="lectores">
        ${datos.perfiles.map(p => `
          <button class="lector-card" data-id="${esc(p.id)}">
            ${htmlAvatar(p.avatar, "av-grande")}
            <span class="lector-nombre">${htmlNombre(p)}</span>
            <span class="lector-idioma">${esc(IDIOMAS[p.idioma].nombre)}</span>
          </button>`).join("")}
        <button class="lector-card nuevo" data-ir="#nuevo">
          <span class="av-grande mas">${ico("mas")}</span>
          <span class="lector-nombre">${esc(t.nuevo)}</span>
        </button>
      </div>`;
    enlazarBotonesIr();
    $app.querySelectorAll("[data-idioma]").forEach(b => b.addEventListener("click", () => {
      datos.idioma = b.dataset.idioma; guardar(); vistaQuien();
    }));
    $app.querySelectorAll(".lector-card[data-id]").forEach(el => el.addEventListener("click", () => {
      datos.actual = el.dataset.id; guardar(); pintarCabecera();
      hablarConNombre(T().hola(perfil().nombre), 0.95);
      location.hash = "#inicio";
    }));
  }

  /* ================== Teclado para escribir el nombre ================== */
  let teclado = null; // estado del editor de nombre mientras está abierto

  function vistaTeclado(modo) {
    detenerTodo();
    // Un lector nuevo se crea en el idioma elegido en «¿Quién va a leer?»
    if (modo === "nuevo" && datos.actual) { datos.actual = null; guardar(); pintarCabecera(); }
    const p = modo === "editar" ? perfil() : null;
    const t = T();
    const usados = datos.perfiles.map(x => x.avatar);
    const libre = AVATARES.findIndex((_, i) => !usados.includes(i));
    teclado = {
      modo,
      nombre: p ? p.nombre : "",
      avatar: p ? p.avatar : (libre >= 0 ? libre : Math.floor(Math.random() * AVATARES.length)),
      // En inglés la fonética se trabaja en minúscula
      letra: p ? p.ajustes.letra : (datos.idioma === "en" ? "imprenta" : "mayus")
    };
    $app.innerHTML = `
      <section class="editor-nombre">
        ${botonVolver(modo === "editar" ? "#ajustes" : "#quien", t.volver)}
        <h1>${esc(modo === "editar" ? t.cambia : t.escribe)}</h1>
        <div class="nombre-caja" id="nombreCaja"></div>
        <p class="etiqueta-paso">${esc(t.animal)}</p>
        <div class="avatares" role="group" aria-label="${esc(t.animal)}">
          ${AVATARES.map((a, i) => `<button class="av-btn" data-av="${i}" style="background:${a[1]}" aria-label="${i + 1}">${a[0]}</button>`).join("")}
        </div>
        <div class="selector-letra grande" role="group" aria-label="${esc(t.tipo_letra)}">
          <button type="button" data-tl="mayus">ABC</button>
          <button type="button" data-tl="imprenta">abc</button>
          <button type="button" data-tl="ligada" class="muestra-ligada">abc</button>
        </div>
        <div class="teclado" id="teclado"></div>
        <button class="boton-grande bien listo" id="btnListo">${ico("check")}<span>${esc(t.listo)}</span></button>
      </section>`;
    enlazarBotonesIr();
    $app.querySelectorAll(".av-btn").forEach(b => b.addEventListener("click", () => { teclado.avatar = +b.dataset.av; pintarEditor(); }));
    $app.querySelectorAll("[data-tl]").forEach(b => b.addEventListener("click", () => { teclado.letra = b.dataset.tl; pintarEditor(); }));
    document.getElementById("btnListo").addEventListener("click", terminarNombre);
    pintarEditor();
  }
  function pintarEditor() {
    const tk = teclado, f = `fuente-${tk.letra}`, t = T(), conf = L().teclado;
    document.getElementById("nombreCaja").innerHTML = `
      ${htmlAvatar(tk.avatar, "av-grande")}
      <span class="nombre-texto ${f}">${esc(nombreVisible(tk.nombre, tk.letra))}<span class="cursor" aria-hidden="true"></span></span>`;
    $app.querySelectorAll(".av-btn").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.av === tk.avatar)));
    $app.querySelectorAll("[data-tl]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tl === tk.letra)));
    const tecla = (k, extra) => `<button class="tecla ${f} ${extra || ""}" data-k="${esc(k)}">${esc(k)}</button>`;
    document.getElementById("teclado").innerHTML =
      conf.filas.map(fila => `<div class="fila">${[...fila].map(k => tecla(k)).join("")}</div>`).join("") +
      (conf.extra ? `<div class="fila">${[...conf.extra].map(k => tecla(k, "acento")).join("")}</div>` : "") +
      `<div class="fila">
        <button class="tecla espacio" data-k=" " aria-label="${esc(t.espacio)}">${esc(t.espacio)}</button>
        <button class="tecla borrar" data-k="borrar" aria-label="${esc(t.borrar)}">${ico("borrar")}</button></div>`;
    $app.querySelectorAll(".tecla").forEach(b => b.addEventListener("click", () => pulsarTecla(b.dataset.k)));
    document.getElementById("btnListo").disabled = !tk.nombre.trim();
  }
  function pulsarTecla(k) {
    const tk = teclado; if (!tk) return;
    if (k === "borrar") tk.nombre = tk.nombre.slice(0, -1);
    else if (k === " ") { if (tk.nombre && !tk.nombre.endsWith(" ") && tk.nombre.length < MAX_NOMBRE) tk.nombre += " "; }
    else if (tk.nombre.length < MAX_NOMBRE) tk.nombre += k;
    pintarEditor();
  }
  function terminarNombre() {
    const tk = teclado; const nombre = tk.nombre.trim();
    if (!nombre) return;
    if (tk.modo === "editar" && perfil()) {
      const p = perfil(); p.nombre = nombre; p.avatar = tk.avatar; p.ajustes.letra = tk.letra;
    } else {
      const p = nuevoPerfil(nombre, tk.avatar, { letra: tk.letra }, datos.idioma);
      datos.perfiles.push(p); datos.actual = p.id;
    }
    teclado = null;
    guardar(); pintarCabecera();
    hablarConNombre(T().hola(nombre), 0.95);
    location.hash = "#inicio";
  }

  /* ================== Inicio y bloques ================== */
  function vistaInicio() {
    detenerTodo();
    const p = perfil(), t = T();
    $app.innerHTML = `
      <h1>${t.holaTitulo(htmlNombre(p))}</h1>
      <p class="subtitulo">${esc(t.elige)}</p>
      <div class="camino">
        ${BL().map((b, i) => {
          const abierto = bloqueDesbloqueado(i);
          const pr = progresoBloque(i);
          return `<button class="tarjeta-bloque" style="--c:${colorBloque(i)}" data-bloque="${i}" ${abierto ? "" : "disabled"} aria-label="${esc(t.bloque(i + 1))}: ${esc(b.titulo)}${abierto ? "" : ", " + esc(t.bloqueado)}">
            <span class="cab"><span class="numero">${esc(t.bloque(i + 1))}</span><span class="estado" aria-hidden="true">${!abierto ? "🔒" : pr.hechas === pr.total ? "🏅" : ""}</span></span>
            <h2>${esc(b.titulo)}</h2>
            <p class="desc">${esc(b.descripcion)}</p>
            <span class="ejemplo" lang="${idioma()}">${esc(b.muestra)}</span>
            <span class="pie-tarjeta"><span class="barra"><span style="width:${pr.pct}%"></span></span><span>${pr.hechas}/${pr.total}</span></span>
          </button>`;
        }).join("")}
      </div>`;
    $app.querySelectorAll(".tarjeta-bloque").forEach(el =>
      el.addEventListener("click", () => { location.hash = `#bloque-${el.dataset.bloque}`; }));
  }

  function vistaBloque(b) {
    detenerTodo();
    const bloque = BL()[b], t = T();
    if (!bloque) return (location.hash = "#inicio");
    if (!bloqueDesbloqueado(b)) { avisar(t.bloque_cerrado); return (location.hash = "#inicio"); }
    $app.innerHTML = `
      ${botonVolver("#inicio", t.bloques)}
      <h1><span style="color:${colorBloque(b)}">${b + 1}.</span> ${esc(bloque.titulo)}</h1>
      <p class="subtitulo">${esc(bloque.descripcion)}</p>
      <div class="lista-lecciones">
        ${bloque.lecciones.map((l, i) => {
          const p = perfil().lecciones[idLeccion(b, i)];
          return `<button class="leccion" data-ir="#leer-${b}-${i}">
            <span class="n">${i + 1}</span>
            <span class="info"><strong>${esc(l.titulo)}</strong><span class="ejemplo" lang="${idioma()}">${esc(l.fichas.map(fichaTexto).join(" · "))}</span></span>
            <span class="estrellas" aria-label="${esc(t.estrellas(p ? p.estrellas : 0))}">${pintarEstrellas(p ? p.estrellas : 0)}</span>
            <span class="ir">${ico("der")}</span>
          </button>`;
        }).join("")}
      </div>`;
    enlazarBotonesIr();
  }

  /* ================== Sesión de lectura ================== */
  let sesion = null;
  let guia = { activa: false, temporizador: null };

  function iniciarSesion(b, l, fichasExtra) {
    const t = T();
    let fichas, titulo, subtitulo, aleatorio;
    if (fichasExtra) {
      fichas = fichasExtra; titulo = t.repaso_t; subtitulo = t.repaso_s; aleatorio = true;
    } else {
      const bloque = BL()[b], leccion = bloque && bloque.lecciones[l];
      if (!leccion || !bloqueDesbloqueado(b)) return (location.hash = "#inicio");
      fichas = leccion.fichas; titulo = leccion.titulo; subtitulo = `${t.bloque(b + 1)} · ${bloque.titulo}`; aleatorio = leccion.aleatorio;
    }
    let orden = (aleatorio ? barajar(fichas) : fichas.slice()).map(f => ({ texto: fichaTexto(f), voz: fichaVoz(f) }));
    // Primero las que se fallaron la última vez
    const registro = perfil().fichas;
    const fallada = f => { const r = registro[clave(f.texto)]; return r && r.ultima === "mal"; };
    orden = orden.filter(fallada).concat(orden.filter(f => !fallada(f)));
    sesion = {
      b, l, titulo, subtitulo, total: orden.length,
      cola: orden.map(f => ({ texto: f.texto, voz: f.voz, rachaMal: 0, falladaHoy: false })),
      fallos: 0, id: fichasExtra ? null : idLeccion(b, l)
    };
    pintarFicha();
  }

  function pintarFicha() {
    detenerTodo();
    if (!sesion.cola.length) return vistaFinal();
    const actual = sesion.cola[0], t = T();
    const hechas = sesion.total - new Set(sesion.cola.map(c => c.texto)).size;
    const repaso = sesion.cola.filter(c => c.falladaHoy).length;
    $app.innerHTML = `
      <section class="lectura" aria-label="${esc(sesion.titulo)}">
        <div class="lectura-top">
          ${botonVolver(sesion.id ? `#bloque-${sesion.b}` : "#progreso", t.salir)}
          <div class="titulo"><strong>${esc(sesion.titulo)}</strong><span>${esc(sesion.subtitulo)}</span></div>
          ${repaso ? `<span class="contador-repaso" title="${esc(t.repaso_t)}">↺ ${repaso}</span>` : ""}
        </div>
        <div class="barra" aria-label="${hechas} / ${sesion.total}"><span style="width:${Math.round(hechas / sesion.total * 100)}%"></span></div>
        <div class="ficha entra" id="ficha">
          <div class="texto-ficha" id="texto" lang="${idioma()}">${htmlFicha(actual.texto)}</div>
        </div>
        <div class="ayudas">
          <button class="boton-ayuda" id="btnGuiar" aria-pressed="false">${esc(t.guiar)}</button>
          <label class="velocidad" title="${esc(t.velocidad)}">
            <span aria-hidden="true">🐢</span>
            <input type="range" id="vel" min="1" max="5" step="1" value="${aj().velocidad}" aria-label="${esc(t.velocidad)}">
            <span aria-hidden="true">🐇</span>
          </label>
        </div>
        <div id="zonaRespuesta"></div>
        <p class="atajos">${t.atajos}</p>
      </section>`;
    ajustarTamano(document.getElementById("texto"));
    enlazarBotonesIr();
    document.getElementById("btnGuiar").addEventListener("click", alternarGuia);
    document.getElementById("vel").addEventListener("input", e => { aj().velocidad = +e.target.value; guardar(); });
    // Sin voz en este idioma, un adulto escucha y marca directamente
    sesion.sinVoz = !hayVoz();
    sesion.comprobado = !aj().exigirComprobar || sesion.sinVoz;
    pintarRespuesta();
    // Tras 3 fallos seguidos, la ficha se guía sola con el color (sin voz: el audio es para comprobar)
    if (actual.rachaMal >= 3) setTimeout(empezarGuia, 500);
  }

  /* El audio sirve para COMPROBAR, no para guiar: primero se lee en voz alta,
     luego se escucha la respuesta correcta y solo entonces se marca Bien o Repasar. */
  function pintarRespuesta() {
    const zona = document.getElementById("zonaRespuesta");
    if (!zona) return;
    const t = T();
    if (!sesion.comprobado) {
      zona.innerHTML = `
        <div class="respuesta una">
          <button class="boton-grande comprobar" id="btnComprobar">${ico("altavoz")}<span>${esc(t.comprobar)}</span></button>
        </div>
        <p class="pista">${t.pista}</p>`;
      document.getElementById("btnComprobar").addEventListener("click", comprobar);
    } else {
      zona.innerHTML = `
        <div class="respuesta">
          <button class="boton-grande mal" id="btnMal">${ico("repetir")}<span>${esc(t.repasar)}</span></button>
          <button class="boton-grande bien" id="btnBien">${ico("check")}<span>${esc(t.bien)}</span>${ico("der")}</button>
        </div>
        ${sesion.sinVoz ? `<p class="pista aviso-voz">${esc(t.sin_voz)}</p>`
          : `<div class="pista"><button class="boton-ayuda pequeno" id="btnOtraVez">${ico("altavoz")} ${esc(t.oir)}</button></div>`}`;
      document.getElementById("btnBien").addEventListener("click", () => responder(true));
      document.getElementById("btnMal").addEventListener("click", () => responder(false));
      const otra = document.getElementById("btnOtraVez");
      if (otra) otra.addEventListener("click", () => leerComprobacion(sesion.cola[0]));
    }
  }
  function comprobar() {
    if (!sesion || !sesion.cola.length || sesion.comprobado) return;
    pararGuia();
    sesion.comprobado = true;
    pintarRespuesta();
    leerComprobacion(sesion.cola[0]);
  }

  function alternarGuia() { guia.activa ? pararGuia() : empezarGuia(); }
  function empezarGuia() {
    pararGuia();
    const cont = document.getElementById("texto");
    if (!cont) return;
    const us = Array.from(cont.querySelectorAll(".u"));
    cont.classList.add("guiando");
    guia.activa = true;
    const btn = document.getElementById("btnGuiar");
    if (btn) { btn.setAttribute("aria-pressed", "true"); btn.textContent = T().parar; }
    const ms = [1200, 900, 650, 450, 300][aj().velocidad - 1] || 650;
    let i = 0;
    const paso = () => {
      if (i > 0) { us[i - 1].classList.remove("activa"); us[i - 1].classList.add("leida"); }
      if (i < us.length) { us[i].classList.add("activa"); i++; guia.temporizador = setTimeout(paso, ms); return; }
      guia.temporizador = setTimeout(() => terminarGuia(false), 250);
    };
    paso();
  }
  function terminarGuia(limpiar) {
    clearTimeout(guia.temporizador);
    guia.activa = false;
    const cont = document.getElementById("texto");
    if (cont) {
      cont.classList.remove("guiando");
      if (limpiar) cont.querySelectorAll(".u").forEach(u => u.classList.remove("activa", "leida"));
    }
    const btn = document.getElementById("btnGuiar");
    if (btn) { btn.setAttribute("aria-pressed", "false"); btn.textContent = T().guiar; }
  }
  function pararGuia() { terminarGuia(true); }
  function detenerTodo() { pararGuia(); callarVoz(); }

  function responder(bien) {
    if (!sesion || !sesion.cola.length || !sesion.comprobado) return;
    detenerTodo();
    const actual = sesion.cola.shift();
    const registro = perfil().fichas;
    const k = clave(actual.texto);
    const reg = registro[k] || { ok: 0, mal: 0 };
    if (bien) {
      reg.ok++; reg.ultima = "ok"; actual.rachaMal = 0;
    } else {
      reg.mal++; reg.ultima = "mal";
      sesion.fallos++;
      actual.rachaMal++; actual.falladaHoy = true;
      // Vuelve a salir 3 fichas después (o al final si quedan menos)
      sesion.cola.splice(Math.min(3, sesion.cola.length), 0, actual);
    }
    registro[k] = reg;
    guardar();
    const ficha = document.getElementById("ficha");
    if (ficha) ficha.classList.add(bien ? "acierto" : "fallo");
    setTimeout(pintarFicha, 380);
  }

  function vistaFinal() {
    const estrellas = sesion.fallos === 0 ? 3 : sesion.fallos <= 3 ? 2 : 1;
    let siguiente = null;
    const p = perfil(), t = T();
    if (sesion.id) {
      const previo = p.lecciones[sesion.id];
      p.lecciones[sesion.id] = { completada: true, estrellas: Math.max(estrellas, previo ? previo.estrellas : 0), fecha: hoy() };
      guardar();
      const { b, l } = sesion;
      if (l + 1 < BL()[b].lecciones.length) siguiente = `#leer-${b}-${l + 1}`;
      else if (b + 1 < BL().length) siguiente = `#bloque-${b + 1}`;
    }
    const mensaje = t.mensajes[estrellas - 1];
    $app.innerHTML = `
      <section class="final">
        ${htmlAvatar(p.avatar, "av-grande")}
        <h1>${esc(mensaje)}</h1>
        <div class="grandes" aria-label="${esc(t.estrellas(estrellas))}">${pintarEstrellas(estrellas)}</div>
        <p>${esc(t.final(sesion.total, sesion.fallos))}</p>
        <div class="botonera-final">
          ${siguiente ? `<button class="boton-grande bien" data-ir="${siguiente}"><span>${esc(t.siguiente)}</span>${ico("der")}</button>` : ""}
          <button class="boton-grande neutro" id="repetir">${ico("repetir")}<span>${esc(t.repetir)}</span></button>
          <button class="boton-grande neutro" data-ir="#inicio">${ico("casa")}<span>${esc(t.inicio)}</span></button>
        </div>
      </section>`;
    enlazarBotonesIr();
    const { b, l, id } = sesion;
    document.getElementById("repetir").addEventListener("click", () => id ? iniciarSesion(b, l) : vistaRepasoDificiles());
    hablarConNombre(`${mensaje} ${p.nombre}`, 1);
  }

  /* ================== Progreso ================== */
  function fichasDificiles() {
    const pre = idioma() + ":";
    return Object.entries(perfil().fichas)
      .filter(([k, r]) => k.startsWith(pre) && (r.ultima === "mal" || r.mal > r.ok))
      .sort((a, b) => b[1].mal - a[1].mal)
      .slice(0, 20).map(([k]) => k.slice(pre.length));
  }
  // Recupera la ficha completa (con su audio) a partir de su texto
  function buscarFicha(texto) {
    for (const b of BL()) for (const l of b.lecciones) for (const f of l.fichas) if (fichaTexto(f) === texto) return f;
    return texto;
  }
  function vistaRepasoDificiles() {
    const lista = fichasDificiles();
    if (!lista.length) { avisar(T().no_dificiles); location.hash = "#progreso"; return; }
    iniciarSesion(null, null, lista.map(buscarFicha));
  }
  function vistaProgreso() {
    detenerTodo();
    const p = perfil(), t = T(), pre = idioma() + ":";
    const lecc = Object.entries(p.lecciones).filter(([k, x]) => k.startsWith(pre) && x.completada).map(([, x]) => x);
    const estrellas = lecc.reduce((s, x) => s + x.estrellas, 0);
    const lecturas = Object.entries(p.fichas).filter(([k]) => k.startsWith(pre)).reduce((s, [, r]) => s + r.ok, 0);
    const dificiles = fichasDificiles();
    $app.innerHTML = `
      ${botonVolver("#inicio", t.inicio)}
      <h1 class="con-avatar">${htmlAvatar(p.avatar)} ${t.progreso_de(htmlNombre(p))}</h1>
      <p class="subtitulo">${esc(IDIOMAS[idioma()].nombre)} · ${esc(t.solo_aqui)}</p>
      <div class="panel"><div class="cifras">
        <div class="cifra"><b>${lecc.length}</b><span>${esc(t.c_lecc)}</span></div>
        <div class="cifra"><b>${estrellas}</b><span>${esc(t.c_estr)}</span></div>
        <div class="cifra"><b>${lecturas}</b><span>${esc(t.c_fichas)}</span></div>
        <div class="cifra"><b>${BL().filter((_, i) => bloqueCompletado(i)).length}/${BL().length}</b><span>${esc(t.c_bloques)}</span></div>
      </div></div>
      <div class="panel">
        <h2>${esc(t.cuestan)}</h2>
        ${dificiles.length ? `<div class="chips">${dificiles.map(x => `<span class="chip ejemplo" lang="${idioma()}">${esc(x)}</span>`).join("")}</div>
          <button class="boton primario" data-ir="#repaso">${esc(t.practicar)}</button>`
          : `<p>${esc(t.ninguna)}</p>`}
      </div>
      <div class="panel">
        <h2>${esc(t.bloques)}</h2>
        ${BL().map((b, i) => { const pr = progresoBloque(i); return `
          <div class="fila-progreso"><span>${i + 1}. ${esc(b.titulo)}</span>
          <span class="barra"><span style="width:${pr.pct}%;background:${colorBloque(i)}"></span></span>
          <span>${pr.hechas}/${pr.total}</span></div>`; }).join("")}
      </div>`;
    enlazarBotonesIr();
  }

  /* ================== Ajustes ================== */
  function rellenarVoces() {
    const sel = document.getElementById("selVoz");
    if (!sel) return;
    const ayuda = document.getElementById("ayudaVoz");
    if (ayuda) {
      const v = vozElegida(), t = T();
      ayuda.innerHTML = `<p class="${v ? "" : "aviso-voz"}">${v ? `${esc(t.voz_en_uso)}: <b>${esc(v.name)}</b> (${esc(v.lang)})` : esc(t.no_voces)}</p>
        <details ${v ? "" : "open"}><summary>${esc(t.voz_otro_idioma)}</summary><ul>${t.instalar_voz.map(x => `<li>${esc(x)}</li>`).join("")}</ul></details>`;
    }
    const voces = vocesIdioma(), t = T();
    const elegida = vozElegida();
    sel.innerHTML = voces.length
      ? voces.map(v => `<option value="${esc(v.voiceURI)}" ${elegida && v.voiceURI === elegida.voiceURI ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})${v.localService ? "" : " · " + esc(t.en_linea)}</option>`).join("")
      : `<option value="">${esc(t.no_voces)}</option>`;
  }
  function confirmarDoble(btn, texto, accion) {
    btn.addEventListener("click", () => {
      if (!btn.dataset.seguro) { btn.dataset.seguro = "1"; btn.textContent = texto; return; }
      accion();
    });
  }
  function vistaAjustes() {
    detenerTodo();
    const p = perfil(), a = p.ajustes, t = T();
    $app.innerHTML = `
      ${botonVolver("#inicio", t.inicio)}
      <h1>${esc(t.ajustes)}</h1>
      <p class="subtitulo">${esc(t.para_adulto)}</p>
      <div class="panel">
        <h2>${esc(t.lector)}</h2>
        <div class="ajuste"><span class="etiqueta con-avatar">${htmlAvatar(p.avatar)} ${htmlNombre(p)}</span>
          <span class="botonera izq">
            <button class="boton" data-ir="#nombre">${ico("lapiz")} ${esc(t.cambiar_nombre)}</button>
            <button class="boton" data-ir="#quien">${esc(t.cambiar_lector)}</button>
          </span></div>
        <div class="ajuste"><label for="selIdioma">${esc(t.idioma_lectura)}<small>${esc(t.idioma_desc)}</small></label>
          <select id="selIdioma">${CODIGOS.map(c => `<option value="${c}" ${c === p.idioma ? "selected" : ""}>${esc(IDIOMAS[c].nombre)}</option>`).join("")}</select></div>
        <div class="ajuste"><label for="selLetra">${esc(t.tipo_letra)}</label>
          <select id="selLetra">
            <option value="mayus" ${a.letra === "mayus" ? "selected" : ""}>${esc(t.mayus)}</option>
            <option value="imprenta" ${a.letra === "imprenta" ? "selected" : ""}>${esc(t.imprenta)}</option>
            <option value="ligada" ${a.letra === "ligada" ? "selected" : ""}>${esc(t.ligada)}</option>
          </select></div>
        <div class="ajuste"><label for="velAj">${esc(t.velocidad)}<small>${esc(t.vel_desc)}</small></label>
          <span class="velocidad"><span aria-hidden="true">🐢</span><input type="range" id="velAj" min="1" max="5" value="${a.velocidad}"><span aria-hidden="true">🐇</span></span></div>
        <div class="ajuste"><label for="selLectura">${esc(t.lectura_voz)}<small>${esc(t.lectura_desc)}</small></label>
          <span><select id="selLectura">
            <option value="alargada" ${a.lecturaVoz === "alargada" ? "selected" : ""}>${esc(t.op_alargada)}</option>
            <option value="silabas" ${a.lecturaVoz === "silabas" ? "selected" : ""}>${esc(t.op_silabas)}</option>
            <option value="seguida" ${a.lecturaVoz === "seguida" ? "selected" : ""}>${esc(t.op_seguida)}</option>
          </select> <button class="boton" id="probarLectura">🔊 ${esc(t.probar)} «${esc(t.palabra_prueba)}»</button></span></div>
        <div class="ajuste"><label for="exigir">${esc(t.comprobar_aj)}<small>${esc(t.comprobar_desc)}</small></label>
          <input type="checkbox" class="interruptor" id="exigir" ${a.exigirComprobar ? "checked" : ""}></div>
        <div class="ajuste"><label for="desbloquear">${esc(t.abrir)}<small>${esc(t.abrir_desc)}</small></label>
          <input type="checkbox" class="interruptor" id="desbloquear" ${a.desbloquearTodo ? "checked" : ""}></div>
        <div class="ajuste"><span class="etiqueta">${esc(t.borrar_lector)}<small>${esc(t.borrar_lector_desc)}</small></span>
          <button class="boton peligro" id="borrarLector">🗑 ${esc(t.borrar_a(nombreVisible(p.nombre, "imprenta")))}</button></div>
      </div>
      <div class="panel">
        <h2>${esc(t.voz)}</h2>
        <div class="ajuste"><label for="selVoz">${esc(t.voz)} · ${esc(IDIOMAS[p.idioma].nombre)}<small>${esc(t.voz_desc)}</small></label>
          <span><select id="selVoz"></select> <button class="boton" id="probarVoz">🔊 ${esc(t.probar)}</button></span></div>
        <div class="ayuda-voz" id="ayudaVoz"></div>
      </div>
      <div class="panel">
        <h2>${esc(t.datos)}</h2>
        <p>${esc(t.datos_desc)}</p>
        <div class="botonera izq">
          <button class="boton" id="exportar">⬇ ${esc(t.descargar)}</button>
          <label class="boton" for="importar">⬆ ${esc(t.cargar)}</label>
          <input type="file" id="importar" accept="application/json,.json" class="oculto">
          <button class="boton peligro" id="borrar">🗑 ${esc(t.borrar_todos)}</button>
        </div>
      </div>`;
    enlazarBotonesIr();
    rellenarVoces();
    const on = (id, ev, fn) => document.getElementById(id).addEventListener(ev, fn);
    on("selIdioma", "change", e => { p.idioma = e.target.value; guardar(); pintarCabecera(); vistaAjustes(); });
    on("selLetra", "change", e => { a.letra = e.target.value; guardar(); pintarCabecera(); vistaAjustes(); });
    on("velAj", "input", e => { a.velocidad = +e.target.value; guardar(); });
    on("velAj", "change", () => hablar(T().asi_habla));
    on("selLectura", "change", e => { a.lecturaVoz = e.target.value; guardar(); });
    on("probarLectura", "click", () => leerComprobacion({ texto: T().palabra_prueba, voz: T().palabra_prueba }));
    on("selVoz", "change", e => { datos.voces[idioma()] = e.target.value; guardar(); });
    on("probarVoz", "click", () => hablar(T().frase_prueba));
    on("exigir", "change", e => { a.exigirComprobar = e.target.checked; guardar(); });
    on("desbloquear", "change", e => { a.desbloquearTodo = e.target.checked; guardar(); });
    confirmarDoble(document.getElementById("borrarLector"), t.seguro, () => {
      datos.perfiles = datos.perfiles.filter(x => x.id !== p.id); datos.actual = null;
      guardar(); pintarCabecera(); avisar(T().lector_borrado); location.hash = "#quien";
    });
    on("exportar", "click", () => {
      const blob = new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" });
      const enlace = document.createElement("a");
      enlace.href = URL.createObjectURL(blob);
      enlace.download = `leo-paso-a-paso-copia-${hoy()}.json`;
      enlace.click(); setTimeout(() => URL.revokeObjectURL(enlace.href), 1000);
    });
    on("importar", "change", e => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(txt => {
        const d = JSON.parse(txt);
        if (!d || typeof d !== "object") throw new Error();
        const nuevos = Array.isArray(d.perfiles) ? normalizar(d) : d.ajustes ? normalizar(desdeV1(d)) : null;
        if (!nuevos || !nuevos.perfiles.length) throw new Error();
        // Se añaden los lectores de la copia; si ya existía uno con el mismo id, se sustituye
        nuevos.perfiles.forEach(np => {
          const i = datos.perfiles.findIndex(x => x.id === np.id);
          if (i >= 0) datos.perfiles[i] = np; else datos.perfiles.push(np);
        });
        Object.keys(nuevos.voces).forEach(k => { if (!datos.voces[k]) datos.voces[k] = nuevos.voces[k]; });
        guardar(); pintarCabecera(); avisar(T().copia_ok(nuevos.perfiles.length)); vistaAjustes();
      }).catch(() => avisar(T().copia_mal));
    });
    confirmarDoble(document.getElementById("borrar"), t.seguro_todos, () => {
      const msg = T().datos_borrados;
      try { localStorage.removeItem(CLAVE); localStorage.removeItem(CLAVE_V1); } catch (e) { }
      memoria = null; datos = normalizar(null); pintarCabecera(); avisar(msg); location.hash = "#quien";
    });
  }

  /* ================== Navegación ================== */
  function enlazarBotonesIr() {
    $app.querySelectorAll("[data-ir]").forEach(el => el.addEventListener("click", () => {
      if (location.hash === el.dataset.ir) router(); else location.hash = el.dataset.ir;
    }));
  }
  function router() {
    const [ruta, x, y] = location.hash.replace(/^#/, "").split("-");
    document.body.classList.toggle("leyendo", ruta === "leer" || ruta === "repaso");
    if (ruta !== "nuevo" && ruta !== "nombre") teclado = null;
    if (!perfil() && ruta !== "nuevo") { if (ruta !== "quien") return (location.hash = "#quien"); return vistaQuien(); }
    if (ruta === "quien") vistaQuien();
    else if (ruta === "nuevo") vistaTeclado("nuevo");
    else if (ruta === "nombre") vistaTeclado("editar");
    else if (ruta === "bloque") vistaBloque(+x);
    else if (ruta === "leer") iniciarSesion(+x, +y);
    else if (ruta === "repaso") vistaRepasoDificiles();
    else if (ruta === "progreso") vistaProgreso();
    else if (ruta === "ajustes") vistaAjustes();
    else vistaInicio();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", router);

  document.addEventListener("keydown", e => {
    if (e.target.matches("input, select, textarea")) return;
    if (teclado && document.getElementById("teclado")) {
      if (e.key === "Backspace") { e.preventDefault(); pulsarTecla("borrar"); }
      else if (e.key === "Enter") { e.preventDefault(); terminarNombre(); }
      else if (e.key === " ") { e.preventDefault(); pulsarTecla(" "); }
      else if (e.key.length === 1 && (LETRA.test(e.key) || "·'-".includes(e.key))) pulsarTecla(e.key.toLowerCase());
      return;
    }
    if (!document.getElementById("ficha")) return;
    if (e.key === " ") { e.preventDefault(); alternarGuia(); }
    else if (e.key === "Enter" && !sesion.comprobado) { e.preventDefault(); comprobar(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); responder(true); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); responder(false); }
  });

  /* Funciona sin conexión cuando se publica (GitHub Pages usa https) */
  if ("serviceWorker" in navigator && location.protocol === "https:" && /github\.io$/.test(location.hostname)) {
    navigator.serviceWorker.register("sw.js").catch(() => { });
  }

  pintarCabecera();
  router();
})();
