/* =====================================================================
   FAIRY TAIL GDR · motore della skin
   starsprove.forumfree.it · il Regno di Fiore, anno X826, linea temporale originale.
   Notte (il cielo stellato, blu e oro) e Giorno (la pergamena della gilda).
   Il motore (registro dei personaggi, "Con chi entri?", turni, taccuino,
   archivio, bollettino) deriva dai forum precedenti di Skylark;
   testata, Il Sorciere, bento delle sezioni, mappa di Fiore, vie della magia,
   licenza del mago, Emporio, negozi, capitoli, tiri Forged in the Dark e orologi
   sono nuovi. Codice di Skylark, tutti i diritti riservati.
   ===================================================================== */
(function () {
  "use strict";
  var d = document, H = d.documentElement;
  if (window.FTG && window.FTG.ready) return;
  var I = (window.FTG = window.FTG || {});
  /* il compendio (ftg-data.js) arriva solo quando serve */
  var DATA_SRC = (function () { var s = d.currentScript && d.currentScript.src; return s ? s.replace(/ftg(\.min)?\.js(\?.*)?$/, "ftg-data$1.js") : ""; })();
  var DATA_P = null;
  function needData() {
    if (window.FTG_DATA && window.FTG_DATA.magie) return Promise.resolve(window.FTG_DATA);
    if (DATA_P) return DATA_P;
    DATA_P = new Promise(function (res) {
      if (!DATA_SRC) return res(window.FTG_DATA || {});
      var s = d.createElement("script");
      s.src = DATA_SRC;
      s.onload = function () { res(window.FTG_DATA || {}); };
      s.onerror = function () { DATA_P = null; res(window.FTG_DATA || {}); };
      d.head.appendChild(s);
    });
    return DATA_P;
  }
  function idle(fn, wait) {
    setTimeout(function () { (window.requestIdleCallback || function (f) { return setTimeout(f, 1); })(fn, { timeout: 4000 }); }, wait || 0);
  }

  /* ---------- configurazione ---------- */
  var S = {
    bacheca: "65110563", presentazioni: "65110564", alleanze: "65112873", manuale: "65110565",
    schedario: "65112874", approvate: "65112875", revisione: "65112876", prestavolti: "65112877",
    cercasi: "65112878", emporio: "65112879", png: "", cimitero: "", platonici: "", romantici: "", famiglia: "", nemici: "",
    chiacchiere: "65123672", giochi: "65123673", concluse: "65123674", bachecaMissioni: "65123651"
  };
  /* le immagini del forum stanno accanto a questo file, su GitHub */
  var IMGB = (function () { var sc = d.currentScript && d.currentScript.src; return sc ? sc.replace(/[^\/]*$/, "") + "img/" : "img/"; })();
  I.IMGB = IMGB;
  var PH = function (id, w) {
    return "https://images.unsplash.com/photo-" + id + "?w=" + (w || 1400) + "&q=60&auto=format&fit=crop";
  };
  /* luoghi di gioco: id -> [zona, foto, riga, x, y, nome sulla mappa di Fiore] */
  var PLACES = {
    "65123648": ["gilda", "img:hall", "Il cuore della gilda: tavolate, risse, brindisi e la bacheca sempre piena.", 400, 182, "La gilda"],
    "65123649": ["gilda", "img:n01", "Fairy Hills, gli alloggi e le stanze dei maghi.", null, null, ""],
    "65123650": ["gilda", "img:n04", "Libri di magia, archivi e un letto per chi torna ammaccato.", null, null, ""],
    "65123651": ["gilda", "img:d-missioni", "Le richieste appese in gilda: si leggono, si discutono, si accettano.", null, null, ""],
    "65123652": ["missioni", "img:p-bacheca", "Commissioni, consegne, piccoli guai: si comincia da qui.", null, null, "D"],
    "65123653": ["missioni", "img:s-bacheca", "Per maghi in crescita: più rischi, più ricompense.", null, null, "C"],
    "65123654": ["missioni", "img:d-missioni", "Sfide vere per maghi esperti.", null, null, "B"],
    "65123655": ["missioni", "img:s-castello", "Per i più forti. Pericoli seri.", null, null, "A"],
    "65123656": ["missioni", "img:p-magia", "Missioni leggendarie, solo per maghi di rango S.", null, null, "S"],
    "65123657": ["magnolia", "img:p-magnolia", "Piazze, canali, la stazione e le vie dove tutti conoscono la gilda.", 384, 268, "Magnolia"],
    "65123658": ["magnolia", "img:s-festa", "Botteghe di magia, armi, vestiti e il mercato del fine settimana.", null, null, ""],
    "65123659": ["magnolia", "img:n02", "Il grande albero, i sentieri lungo il fiume, gli angoli per allenarsi.", null, null, ""],
    "65123660": ["magnolia", "img:d-fiore", "Campane, cerimonie e le storie più antiche della città.", null, null, ""],
    "65123661": ["fiore", "img:s-arena", "La capitale fiorita, il palazzo reale e l’arena dei Grandi Giochi.", 178, 118, "Crocus"],
    "65123662": ["fiore", "img:a-porto", "Hargeon, Oak Town, Shirotsume, Akane Resort e le città lungo le ferrovie.", 703, 250, "Hargeon"],
    "65123663": ["fiore", "img:d-regni", "La sede del Consiglio Magico e dei Cavalieri delle Rune.", 98, 218, "Era"],
    "65123664": ["fiore", "img:a-paesaggio", "Montagne, foreste, deserti e rovine.", 520, 92, "Terre selvagge"],
    "65123665": ["altreterre", "img:a-paesaggio", "L’isola sacra, il grande albero e le prove dei maghi di rango S.", 793, 170, "Tenrou"],
    "65123666": ["altreterre", "img:a-isole", "Il mondo parallelo dove la magia scarseggia.", 64, 64, "Edolas"],
    "65123667": ["altreterre", "img:d-regni", "Bosco, Seven, Pergrande, il resto di Ishgar e Alakitasia.", 912, 300, "Oltre Fiore"],
    "65123668": ["universi", "img:d-au", "Storie in mondi diversi, con i vostri maghi in altri panni.", null, null, ""],
    "65123669": ["universi", "img:p-magia", "E se le cose fossero andate diversamente?", null, null, ""],
    "65123670": ["universi", "img:a-isole", "Incontri tra mondi e universi.", null, null, ""],
    "65123671": ["universi", "img:s-castello", "Avventure brevi e speciali.", null, null, ""]
  };
  /* la mappa di Fiore (img/mappa.jpg) misura 955 x 512 */
  I.MAPW = 955; I.MAPH = 512;
  var AREAS = {
    gilda: { n: "La Gilda di Fairy Tail", s: "La nostra casa, la nostra famiglia", cat: "c65123648", img: "img:hall", num: "I", c: "#c0392b" },
    missioni: { n: "Missioni", s: "Scegli la tua missione. Accetta la sfida.", cat: "c65123652", img: "img:d-missioni", num: "II", c: "#2f6fb0" },
    magnolia: { n: "Magnolia", s: "La città che ci ha visti crescere", cat: "c65123657", img: "img:p-magnolia", num: "III", c: "#c2668a" },
    fiore: { n: "Regno di Fiore", s: "Il nostro regno, la nostra terra", cat: "c65123661", img: "img:s-arena", num: "IV", c: "#3f8f5a" },
    altreterre: { n: "Altre terre", s: "Altri regni, altri mondi, nuove storie", cat: "c65123665", img: "img:a-paesaggio", num: "V", c: "#7b52ab" },
    universi: { n: "Altri universi", s: "Oltre i confini, infinite possibilità", cat: "c65123668", img: "img:d-au", num: "VI", c: "#d08a2c" }
  };
  /* sezioni fuori dal gioco: foto e riga */
  var OFF = {
    "65110563": ["img:s-schizzo", "Il magazine del Regno: dispacci, eventi e assenze."],
    "65110564": ["img:hall", "Presentati e unisciti a noi."],
    "65112873": ["img:p-stendardo", "Ponti verso gli altri forum."],
    "65110565": ["img:n04", "Il mondo, le regole, il sistema."],
    "65112874": ["img:d-gilda", "Ogni mago ha la sua licenza."],
    "65112875": ["img:e08", "Licenze con il timbro dello staff."],
    "65112876": ["img:a-schizzo", "Schede in attesa del timbro."],
    "65112877": ["img:leonis", "Un volto per ogni mago."],
    "65112878": ["img:d-relax", "Amici, rivali, compagni di squadra."],
    "65112879": ["img:e01", "Jewel, Punti Emporio e premi."],
    "65123672": ["img:d-relax", "Fuori dal personaggio, davanti a un caffè."],
    "65123673": ["img:e08", "Giochi, sondaggi e contest."],
    "65123674": ["img:n04", "Le giocate finite, in biblioteca."]
  };
  var SHEETS = {}; SHEETS[S.approvate] = "approvata"; SHEETS[S.revisione] = "revisione"; SHEETS[S.schedario] = "revisione";
  var CERCASI = [S.cercasi];
  /* le otto vie della magia (i libretti del gioco) */
  var HOUSES = {
    elementalista: { n: "Elementalista", m: "Fuoco, acqua, fulmine, vento", v: "Comanda un elemento e lo scaglia addosso ai problemi. Il più rumoroso della squadra, e spesso il più efficace.", c: "#e0533a", az: "Incanalare ●●, Combattere ●", ic: "flame" },
    creatore: { n: "Creatore", m: "Dà forma alla magia", v: "Plasma ghiaccio, legno, sabbia o luce in scudi, armi e ponti. Pensa con le mani e costruisce mentre gli altri litigano.", c: "#4a9fd8", az: "Plasmare ●●, Destreggiarsi ●", ic: "gem" },
    armigero: { n: "Armigero", m: "Cento armi, un solo colpo", v: "Requip, armature e armi magiche: cambia equipaggiamento a metà salto e non lascia mai la squadra scoperta.", c: "#8f9aa6", az: "Combattere ●●, Plasmare ●", ic: "sword2" },
    trasformista: { n: "Trasformista", m: "Il corpo come incantesimo", v: "Take Over, trasformazioni, magie del corpo: diventa quello che serve, e a volte fatica a tornare indietro.", c: "#8e4fb8", az: "Forzare ●●, Incanalare ●", ic: "mask" },
    evocatore: { n: "Evocatore", m: "Chiavi, contratti, spiriti", v: "Stipula contratti con spiriti ed entità e li chiama quando serve. Non combatte mai da solo, e lo sa.", c: "#d6a531", az: "Percepire ●●, Convincere ●", ic: "key" },
    runico: { n: "Runico", m: "Scrive le regole del campo", v: "Rune, scritture, barriere e trappole: prepara il terreno prima che la rissa cominci, e decide come finirà.", c: "#2a9283", az: "Studiare ●●, Armeggiare ●", ic: "rune" },
    guaritore: { n: "Guaritore", m: "Nessuno resta indietro", v: "Cura, rinforza, protegge. Senza di lui le missioni durano metà del tempo e costano il doppio.", c: "#5bb56a", az: "Sostenere ●●, Osservare ●", ic: "heart" },
    incantatore: { n: "Incantatore", m: "Incanti, carisma, illusioni", v: "Incanta, ispira e confonde: trasforma ogni battaglia in uno spettacolo di luce, e convince gli altri a seguirlo dentro.", c: "#d25c9a", az: "Convincere ●●, Percepire ●", ic: "sparkle" }
  };
  I.S = S; I.PH = PH; I.PLACES = PLACES; I.AREAS = AREAS; I.OFF = OFF; I.SHEETS = SHEETS; I.CERCASI = CERCASI; I.HOUSES = HOUSES;
  I.YEARS = 0;
  I.PGMAX = 6;

  /* ---------- utilita' ---------- */
  function q(s, r) { return (r || d).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function el(tag, cls, html) {
    var e = d.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function txt(e) { return e ? (e.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
  function fold(s) { return String(s || "").toLowerCase().normalize("NFD").replace(MARKS, "").trim(); }
  function slug(s) { return fold(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function ls(k, v) {
    try {
      if (arguments.length < 2) return JSON.parse(localStorage.getItem("ftg:" + k) || "null");
      if (v == null) localStorage.removeItem("ftg:" + k);
      else localStorage.setItem("ftg:" + k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function ss(k, v) {
    try {
      if (arguments.length < 2) return JSON.parse(sessionStorage.getItem("ftg:" + k) || "null");
      if (v == null) sessionStorage.removeItem("ftg:" + k);
      else sessionStorage.setItem("ftg:" + k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function param(k, url) {
    var m = String(url || location.search).match(new RegExp("[?&]" + k + "=([^&#]*)", "i"));
    return m ? decodeURIComponent(m[1]) : "";
  }
  function safe(fn, name) {
    try { fn(); } catch (e) { if (window.console) console.warn("[Fairy Tail GDR] " + (name || "") + ":", e); }
  }
  function api(u) {
    return fetch(u + (u.indexOf("?") > -1 ? "&" : "?") + "cookie=1", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("api " + r.status);
      return r.json();
    });
  }
  function getDoc(u) {
    return fetch(u, { credentials: "same-origin" }).then(function (r) { return r.arrayBuffer(); }).then(function (b) {
      var t = new TextDecoder("windows-1252").decode(b);
      return new DOMParser().parseFromString(t, "text/html");
    });
  }
  function unHtml(h) {
    var s = String(h || "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<a [^>]*href="([^"]+)"[^>]*>[\s\S]*?<\/a>/gi, function (m, u) { return u.replace(/&amp;/g, "&"); })
      .replace(/<img [^>]*src="([^"]+)"[^>]*>/gi, " $1 ")
      .replace(/<\/(p|div|li)>/gi, "\n")
      .replace(/<[^>]+>/g, "");
    var t = d.createElement("textarea");
    t.innerHTML = s;
    return t.value;
  }
  function ago(ms) {
    var s = Math.max(0, (Date.now() - ms) / 1000);
    if (s < 60) return "adesso";
    if (s < 3600) return Math.floor(s / 60) + " min fa";
    if (s < 86400) return Math.floor(s / 3600) + " h fa";
    var g = Math.floor(s / 86400);
    return g === 1 ? "ieri" : g + " giorni fa";
  }
  function parseWhen(str) {
    var low = String(str || "").toLowerCase(), now = new Date(), day = null;
    var tm = low.match(/(\d{1,2}):(\d{2})/), dm = low.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
    if (/oggi|today/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    else if (/ieri|yesterday/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    else if (dm) day = new Date(+dm[3] < 100 ? 2000 + +dm[3] : +dm[3], +dm[2] - 1, +dm[1]);
    if (!day) return 0;
    if (tm) day.setHours(+tm[1], +tm[2]);
    return day.getTime();
  }
  function myId() {
    var a = q(".menuwrap .left > li:first-child > a[class*=user]") || q(".menuwrap a[class^=user]");
    var m = a ? a.className.match(/user(\d+)/) : null;
    return m ? m[1] : "";
  }
  function isStaff() { return /(^|\s)(admin|g1|g2)(\s|$)/.test(d.body.className); }
  function fid() {
    var m = d.body.className.match(/(?:^|\s)f(\d{6,})/);
    return m ? m[1] : param("f");
  }
  function tid() {
    var m = d.body.className.match(/(?:^|\s)t(\d{6,})/);
    return m ? m[1] : param("t");
  }
  function isGame(f) { return !!PLACES[String(f || "")]; }
  function areaOf(f) { var p = PLACES[String(f || "")]; return p ? p[0] : ""; }
  function houseKey(v) {
    var fv = fold(v), k = "";
    Object.keys(HOUSES).some(function (h) { if (fv.indexOf(h) > -1) { k = h; return true; } return false; });
    return k;
  }
  function roman(n) {
    var r = "", v = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    v.forEach(function (p) { while (n >= p[0]) { r += p[1]; n -= p[0]; } });
    return r;
  }

  /* data di gioco: il giorno e il mese reali, l'anno del Regno di Fiore (2026 = X826, 2027 = X827) */
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  var GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  function icDate() {
    var n = new Date(), y = n.getFullYear() - 1200 - I.YEARS;
    if (I.YEAR) y = +String(I.YEAR).replace(/\D/g, "");
    return { d: n, day: GIORNI[n.getDay()], n: n.getDate(), m: MESI[n.getMonth()], y: y, ne: "X" + y };
  }
  /* le feste del Regno */
  var FEASTS = [[3, 6, "la fioritura dei ciliegi di Magnolia", "il Parco del Sud si colora di rosa e tutta la gilda fa picnic"], [6, 1, "i Grandi Giochi della Magia", "le gilde di Fiore si sfidano nell’arena di Crocus"], [9, 18, "la parata Fantasia", "Magnolia festeggia il raccolto e la gilda sfila per le strade"], [11, 24, "la Notte delle Stelle", "la notte più lunga, quando le stelle sopra Magnolia sembrano più vicine"]];
  function season(t) {
    var m = t.getMonth();
    return m === 11 || m < 2 ? "Inverno" : m < 5 ? "Primavera" : m < 8 ? "Estate" : "Autunno";
  }
  function nextFeast(t) {
    var day = new Date(t.getFullYear(), t.getMonth(), t.getDate()), best = null;
    FEASTS.forEach(function (f) {
      var dt = new Date(t.getFullYear(), f[0], f[1]);
      if (dt < day) dt = new Date(t.getFullYear() + 1, f[0], f[1]);
      var g = Math.round((dt - day) / 864e5);
      if (!best || g < best.g) best = { g: g, n: f[2], s: f[3] };
    });
    return best;
  }
  function term(t) {
    var f = nextFeast(t);
    if (!f) return season(t);
    return f.g === 0 ? "Oggi: " + f.n : f.g === 1 ? "Domani: " + f.n : season(t) + " · " + f.n + " tra " + f.g + " giorni";
  }
  function schoolYear(t) { return icDate().ne; }
  function moon(t) {
    var ref = Date.UTC(2000, 0, 6, 18, 14), len = 29.530588853;
    var age = (((t.getTime() - ref) / 864e5) % len + len) % len;
    var names = ["Luna nuova", "Luna crescente", "Primo quarto", "Gibbosa crescente", "Luna piena", "Gibbosa calante", "Ultimo quarto", "Luna calante"];
    var i = Math.floor((age / len) * 8 + 0.5) % 8;
    var toFull = ((14.765 - age) % len + len) % len;
    return { age: age, frac: age / len, name: names[i], full: Math.round(toFull) };
  }
  function moonSvg(fr, size) {
    var r = 10, s = size || 22, k = Math.cos(fr * 2 * Math.PI), wax = fr < 0.5;
    var rx = Math.abs(k) * r, sweep1 = wax ? 1 : 0, sweep2 = (k > 0) === wax ? 0 : 1;
    if (fr < 0.03 || fr > 0.97) return '<svg class="ftg-moon" viewBox="-12 -12 24 24" width="' + s + '" height="' + s + '"><circle r="10" class="mo-dark"/></svg>';
    return '<svg class="ftg-moon" viewBox="-12 -12 24 24" width="' + s + '" height="' + s + '"><circle r="10" class="mo-dark"/><path class="mo-lit" d="M0,-10 A10,10 0 0 ' + sweep1 + ' 0,10 A' + rx + ",10 0 0 " + sweep2 + ' 0,-10Z"/></svg>';
  }

  /* icone (tratto sottile, monocromo) */
  var ICO = {
    owl: '<path d="M6 9c0-3 2.5-5 6-5s6 2 6 5v5c0 4-3 6-6 6s-6-2-6-6z"/><circle cx="9.5" cy="10" r="1.6"/><circle cx="14.5" cy="10" r="1.6"/><path d="M11 13l1 1.2 1-1.2M6 6l2 2M18 6l-2 2"/>',
    fire: '<path d="M12 21c-4 0-6.5-2.6-6.5-6 0-3.5 3-5.5 3.5-9 2 1.5 3 3.5 3 5.5 1-1 1.6-2.4 1.6-3.8 2.6 2 4.4 4.6 4.4 7.3 0 3.4-2.5 6-6 6z"/><path d="M12 21c-1.6 0-2.8-1.2-2.8-2.8 0-1.8 1.6-2.7 2.8-4.4 1.2 1.7 2.8 2.6 2.8 4.4 0 1.6-1.2 2.8-2.8 2.8z"/>',
    quill: '<path d="M20 4C12 5 7 10 5 19"/><path d="M20 4c-1 5-4 9-9 10M8 15l-3-1"/>',
    book: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/>',
    scroll: '<path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7"/><path d="M7 4a2 2 0 0 0-2 2v1h2M7 20a2 2 0 0 1-2-2v-1h2M9 9h7M9 12h7M9 15h5"/>',
    seal: '<circle cx="12" cy="10" r="5.5"/><path d="M9 15l-2 6 5-2.5 5 2.5-2-6"/>',
    wand: '<path d="M4 20L16 8"/><path d="M18 3v3M16.5 4.5h3M21 8h-2M15 2l.5 1.5"/>',
    star: '<path d="M12 3l2.2 6.2L20 12l-5.8 2.8L12 21l-2.2-6.2L4 12l5.8-2.8z"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    map: '<path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z"/><path d="M9 4v14M15 6v14"/>',
    key: '<circle cx="8" cy="12" r="3.5"/><path d="M11.5 12H21M18 12v3M15 12v2"/>',
    cauldron: '<path d="M5 10h14l-1 6c-.5 2.5-3 4-6 4s-5.5-1.5-6-4z"/><path d="M4 10h16M8 7c0-1.5 1-2 2-2M13 6c0-1.5 1-2 2-2M7 20l-1 1.5M17 20l1 1.5"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/>',
    paw: '<circle cx="7" cy="10" r="1.8"/><circle cx="10.5" cy="6.5" r="1.8"/><circle cx="14.5" cy="6.5" r="1.8"/><circle cx="18" cy="10" r="1.8"/><path d="M12.5 11c-3 0-5.5 3.5-5.5 6 0 1.5 1.2 2.5 2.6 2.2l2.9-.7 2.9.7c1.4.3 2.6-.7 2.6-2.2 0-2.5-2.5-6-5.5-6z"/>',
    coin: '<ellipse cx="12" cy="12" rx="8" ry="8"/><ellipse cx="12" cy="12" rx="5" ry="5"/><path d="M12 9.5v5"/>',
    mask: '<path d="M4 7c3 0 5-1 8-3 3 2 5 3 8 3 0 7-3 12-8 13C7 19 4 14 4 7z"/><path d="M8.5 11.5h2M13.5 11.5h2M9.5 15.5c1.5 1 3.5 1 5 0"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    tree: '<path d="M12 21v-6M12 15l-4 2M12 13l4 2"/><path d="M12 3c-3 0-5 2.5-5 5.5S9 14 12 14s5-2.5 5-5.5S15 3 12 3z"/>',
    sword: '<path d="M14.5 3.5L20 3l-.5 5.5L9 19l-4-4z"/><path d="M7 13l4 4M5 17l-2 2 2 2 2-2"/>',
    friend: '<circle cx="8.5" cy="8" r="3"/><circle cx="16" cy="9" r="2.5"/><path d="M3 19c.5-3.5 3-5.5 5.5-5.5S13.5 15.5 14 19M13 15c1-1 2-1.5 3-1.5 2.5 0 4.5 2 5 5"/>',
    moon: '<path d="M19 15.5A8 8 0 0 1 8.5 5a8 8 0 1 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
    door: '<path d="M6 21V4h12v17M4 21h16"/><circle cx="14.5" cy="12.5" r=".9"/>',
    hourglass: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5c0 3 1.5 4.5 3.5 4.8M16 6h3c0 3-1.5 4.5-3.5 4.8M12 13v4M8.5 20h7M10 17h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    pin: '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-4 3.2-6 6-6s5.4 2 6 6"/><path d="M16 4.6a3.2 3.2 0 0 1 0 6.3M18 14.3c1.8.8 3 2.7 3.4 5.7"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    skull: '<path d="M5 11a7 7 0 1 1 14 0c0 2.5-1 4-2.5 5v3h-9v-3C6 15 5 13.5 5 11z"/><circle cx="9.3" cy="11.5" r="1.5"/><circle cx="14.7" cy="11.5" r="1.5"/><path d="M11 19v-2M13 19v-2"/>',
    crown: '<path d="M4 8l4 4 4-7 4 7 4-4-2 11H6z"/>',
    flame: '<path d="M12 2.8c2.6 3.4 5.4 6.6 5.4 10.6a5.4 5.4 0 0 1-10.8 0c0-4 2.8-7.2 5.4-10.6z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z"/><path d="M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21"/>',
    amulet: '<path d="M7.5 3.5c0 3 2 5 4.5 6.2 2.5-1.2 4.5-3.2 4.5-6.2"/><path d="M12 9.7l4.6 4.6L12 21l-4.6-6.7z"/><circle cx="12" cy="14.6" r="1.6"/>',
    spirit: '<path d="M6.5 20.5c-.8-2.6-1.3-5-1.3-7.6a6.8 6.8 0 0 1 13.6 0c0 2.6-.5 5-1.3 7.6l-2.2-1.6-2.1 1.8-1.2-1.8-1.2 1.8-2.1-1.8z"/><circle cx="9.6" cy="12" r=".9"/><circle cx="14.4" cy="12" r=".9"/>',
    d6: '<rect x="4" y="4" width="16" height="16" rx="3.2"/><circle cx="8.6" cy="8.6" r="1"/><circle cx="15.4" cy="8.6" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="8.6" cy="15.4" r="1"/><circle cx="15.4" cy="15.4" r="1"/>',
    clock: '<circle cx="12" cy="12" r="8.6"/><path d="M12 3.4V12l6.1 6.1"/><path d="M12 12h8.6" opacity=".45"/>',
    stamp: '<path d="M9.5 3.5h5l-.8 6.2h3.1a2.2 2.2 0 0 1 2.2 2.2v2.6H5v-2.6a2.2 2.2 0 0 1 2.2-2.2h3.1zM5 17.5h14M6.5 20.5h11"/>',
    train: '<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9 16.5l-2.5 4M15 16.5l2.5 4M8 19h8"/><circle cx="9.2" cy="13.8" r=".8"/><circle cx="14.8" cy="13.8" r=".8"/>',
    camera: '<path d="M4 8.5h3.2l1.6-2.5h6.4l1.6 2.5H20V19H4z"/><circle cx="12" cy="13.2" r="3.4"/>',
    lantern: '<path d="M9 5.5h6M10 3.5h4M8 5.5l-1 3h10l-1-3M7 8.5h10v9.5H7zM9.5 18v2.5h5V18"/><path d="M12 11.2c1.3 1.5 1.6 2.4 1.6 3.1a1.6 1.6 0 0 1-3.2 0c0-.7.3-1.6 1.6-3.1z"/>',
    rune: '<path d="M7 3.5v17M7 8.5l10-5M7 13.5l10 5M17 3.5v6M17 14.5v6"/>',
    sword2: '<path d="M12 2.5v13.5M9 16h6M12 16v4.5M10.5 21h3"/><path d="M10.5 4.5L12 2.5l1.5 2"/>',
    plane: '<path d="M21 12.5l-8.5-2.2L9 3.5H7.3l1.6 7.2-4.3-.8L3 7.5H2l.8 5 .2.5 5.9 1.3-1.6 6.2H9l3.5-5.9 8.5-1.6z"/>',
    route: '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8 17c5-1 1-7 5-8.5s3-1.5 3-1.5" stroke-dasharray="2 2"/>',
    gem: '<path d="M7 4h10l4 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 16M15 4l-3 16" opacity=".55"/>',
    sparkle: '<path d="M12 2.5c.7 4.8 2.7 6.8 7.5 7.5-4.8.7-6.8 2.7-7.5 7.5-.7-4.8-2.7-6.8-7.5-7.5 4.8-.7 6.8-2.7 7.5-7.5z"/><path d="M19 16.5c.3 1.7 1 2.4 2.5 2.7-1.5.3-2.2 1-2.5 2.7-.3-1.7-1-2.4-2.5-2.7 1.5-.3 2.2-1 2.5-2.7z"/>',
    shield: '<path d="M12 3l8 3v6c0 4.6-3.4 8-8 9-4.6-1-8-4.4-8-9V6z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5a3.5 3.5 0 0 0 3.6 4M16 6h3.5a3.5 3.5 0 0 1-3.6 4M12 13v4M8.5 20.5h7M9.5 17h5v3.5h-5z"/>',
    paw: '<circle cx="7.5" cy="9" r="2"/><circle cx="12" cy="6.5" r="2"/><circle cx="16.5" cy="9" r="2"/><path d="M12 11.5c-3 0-5.5 3.5-5.5 5.6 0 1.6 1.4 2.4 2.8 2.4 1.2 0 1.8-.6 2.7-.6s1.5.6 2.7.6c1.4 0 2.8-.8 2.8-2.4 0-2.1-2.5-5.6-5.5-5.6z"/>',
    bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2H4.5zM10 20.5a2 2 0 0 0 4 0"/>',
    ribbon: '<path d="M3 6h18l-3 4.5 3 4.5H3l3-4.5z"/>',
    home: '<path d="M3.5 11.5L12 4l8.5 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'
  };
  function ico(n, s, cls) {
    return '<svg class="ftg-ico' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" width="' + (s || 18) + '" height="' + (s || 18) + '" aria-hidden="true">' + (ICO[n] || ICO.star) + "</svg>";
  }

  /* fotografie magiche: si muovono piano, sempre in bianco e nero */
  function photo(src, cls, alt, extra) {
    if (!src) return "";
    var big = /ftg-(sh|th|front)-ph/.test(cls || ""), url = /^img:/.test(src) ? IMGB + src.slice(4) + ".jpg" : /^\d{9,}-/.test(src) ? PH(src, big ? 1600 : /portrait|mood/.test(cls || "") ? 600 : 900) : src;
    return '<figure class="ftg-photo' + (cls ? " " + cls : "") + '"' + (extra || "") + '><img src="' + esc(url) + '" alt="' + esc(alt || "") + '" loading="' + (big ? "eager" : "lazy") + '" decoding="async" referrerpolicy="no-referrer"><i class="ftg-grain" aria-hidden="true"></i></figure>';
  }

  I.u = { needData: needData, idle: idle, q: q, qa: qa, esc: esc, el: el, txt: txt, fold: fold, slug: slug, ls: ls, ss: ss, param: param, safe: safe, api: api, getDoc: getDoc, unHtml: unHtml, ago: ago, parseWhen: parseWhen, myId: myId, isStaff: isStaff, fid: fid, tid: tid, isGame: isGame, areaOf: areaOf, houseKey: houseKey, roman: roman, icDate: icDate, term: term, schoolYear: schoolYear, moon: moon, moonSvg: moonSvg, ico: ico, photo: photo };

  /* ---------- BBCode sicuro (ForumFree a volte lascia i tag crudi) ---------- */
  function bb(s) {
    var h = esc(s);
    var url = function (u) { return /^https?:\/\//i.test(u) ? u : "#"; };
    for (var i = 0; i < 3; i++) {
      h = h
        .replace(/\[(b|i|u|s)\]([\s\S]*?)\[\/\1\]/gi, function (m, t, x) { return "<" + (t.toLowerCase() === "s" ? "del" : t.toLowerCase()) + ">" + x + "</" + (t.toLowerCase() === "s" ? "del" : t.toLowerCase()) + ">"; })
        .replace(/\[(center|right|justify)\]([\s\S]*?)\[\/\1\]/gi, '<div style="text-align:$1">$2</div>')
        .replace(/\[color=([#a-z0-9]{1,20})\]([\s\S]*?)\[\/color\]/gi, "$2")
        .replace(/\[size=(\d)\]([\s\S]*?)\[\/size\]/gi, '<span class="ftg-sz$1">$2</span>')
        .replace(/\[url=([^\]\s]+)\]([\s\S]*?)\[\/url\]/gi, function (m, u, x) { return '<a href="' + url(u) + '" target="_blank" rel="noopener">' + x + "</a>"; })
        .replace(/\[url\]([^\[\s]+)\[\/url\]/gi, function (m, u) { return '<a href="' + url(u) + '" target="_blank" rel="noopener">' + u + "</a>"; })
        .replace(/\[img\]([^\[\s]+)\[\/img\]/gi, function (m, u) { return '<img src="' + url(u) + '" alt="" loading="lazy">'; })
        .replace(/\[quote\]([\s\S]*?)\[\/quote\]/gi, "<blockquote>$1</blockquote>");
    }
    return h.replace(/\n/g, "<br>");
  }
  /* rende i tag BBCode rimasti crudi dentro un nodo gia' in pagina */
  function bbNode(root) {
    if (!root || !/\[(b|i|u|s|center|right|justify|color|size|url|img|quote)[\]=]/i.test(root.textContent || "")) return;
    var walker = d.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [], n;
    while ((n = walker.nextNode())) if (/\[\/?(b|i|u|s|center|right|justify|color|size|url|img|quote)[\]=]/i.test(n.nodeValue)) list.push(n);
    list.forEach(function (t) {
      var span = el("span", "", bb(t.nodeValue).replace(/<br>/g, "\n"));
      t.parentNode.replaceChild(span, t);
    });
    /* tag aperti e chiusi in nodi diversi: ultima passata sull'HTML */
    if (/\[\/?(b|i|u|center)\]/i.test(root.innerHTML)) {
      root.innerHTML = root.innerHTML
        .replace(/\[(b|i|u)\]/gi, "<$1>").replace(/\[\/(b|i|u)\]/gi, "</$1>")
        .replace(/\[center\]/gi, '<div style="text-align:center">').replace(/\[\/center\]/gi, "</div>");
    }
  }

  /* ---------- la scheda: "Campo: valore" e [b]Sezione[/b] ---------- */
  var FIELDS = {
    nome: "nome", "nome completo": "nome", ritratto: "ritratto", immagine: "ritratto", avatar: "ritratto",
    detto: "alias", soprannome: "alias", alias: "alias", titolo: "alias",
    nazionalita: "nazione", origine: "nazione", "citta natale": "nazione", provenienza: "nazione",
    citta: "residenza", residenza: "residenza", "vive a": "residenza",
    lavoro: "occupazione", occupazione: "occupazione", mestiere: "occupazione",
    via: "vocazione", "via della magia": "vocazione", vocazione: "vocazione", libretto: "vocazione", classe: "vocazione",
    gilda: "fazione", fazione: "fazione", affiliazione: "fazione", marchio: "marchio", "marchio della gilda": "marchio",
    rango: "grado", grado: "grado", "rango del mago": "grado", squadra: "squadra", team: "squadra", eta: "eta", "data di nascita": "nascita", nascita: "nascita",
    magia: "magia", "tipo di magia": "tipomagia", tipo: "tipomagia", categoria: "tipomagia", exceed: "exceed", compagno: "exceed",
    combattere: "combattere", destreggiarsi: "destreggiarsi", furtivita: "furtivita", forzare: "forzare",
    osservare: "osservare", studiare: "studiare", armeggiare: "armeggiare", convincere: "convincere",
    incanalare: "incanalare", plasmare: "plasmare", percepire: "percepire", sostenere: "sostenere",
    sforzo: "stress", stress: "stress", cicatrici: "traumi", traumi: "traumi", ferite: "ferite", sfogo: "sfogo", vizio: "sfogo",
    incantesimi: "incantesimi", tecniche: "incantesimi", "incantesimi conosciuti": "incantesimi", legami: "legame",
    jewel: "borsellino", fondi: "borsellino", denaro: "borsellino", "punti emporio": "punti", punti: "punti",
    equipaggiamento: "inventario", inventario: "inventario", oggetti: "inventario",
    esperienza: "esperienza", px: "esperienza", abilita: "abilita", "abilita speciali": "abilita",
    citazione: "citazione", motto: "citazione", volto: "volto", prestavolto: "volto", "interpretato da": "player", giocatore: "player",
    moodboard: "moodboard", galleria: "moodboard", immagini: "moodboard", stato: "stato", morte: "morte"
  };
  function parseSheet(raw) {
    var lines = String(raw || "").replace(/\r/g, "").split("\n"), c = { secs: {}, order: [] }, cur = null;
    lines.forEach(function (ln) {
      var h = ln.match(/^\s*\[b\]\s*([^\[\]]{2,40}?)\s*\[\/b\]\s*:?\s*$/i) || ln.match(/^\s*<b>\s*([^<>]{2,40}?)\s*<\/b>\s*:?\s*$/i);
      if (h) {
        cur = fold(h[1]);
        c.secs[cur] = [];
        c.order.push([cur, h[1].trim()]);
        return;
      }
      if (cur) { c.secs[cur].push(ln); return; }
      var m = ln.match(/^\s*([^:\n]{2,32}?)\s*:\s*(.*)$/);
      if (m) {
        var k = FIELDS[fold(m[1]).replace(/[^a-z ]/g, "").trim()];
        if (k && !c[k]) c[k] = m[2].trim();
      }
    });
    Object.keys(c.secs).forEach(function (k) { c.secs[k] = c.secs[k].join("\n").replace(/^\s+|\s+$/g, ""); });
    if (c.ritratto) { var rim = c.ritratto.match(/^\s*img:([\w-]+)/); c.ritratto = rim ? I.IMGB + rim[1] + ".jpg" : (c.ritratto.match(/https?:\/\/\S+/) || [""])[0]; }
    c.mood = String(c.moodboard || "").match(/https?:\/\/[^\s,]+/g) || [];
    return c;
  }
  /* le dodici azioni, in tre attributi (Forged in the Dark, versione di Fiore) */
  var AB = [
    ["corpo", "Corpo", [["combattere", "Combattere"], ["destreggiarsi", "Destreggiarsi"], ["furtivita", "Furtività"], ["forzare", "Forzare"]]],
    ["mente", "Mente", [["osservare", "Osservare"], ["studiare", "Studiare"], ["armeggiare", "Armeggiare"], ["convincere", "Convincere"]]],
    ["magia", "Magia", [["incanalare", "Incanalare"], ["plasmare", "Plasmare"], ["percepire", "Percepire"], ["sostenere", "Sostenere"]]]
  ];
  function num(v) { var m = String(v || "").match(/-?\d+/); if (m) return +m[0]; var b = String(v || "").match(/●/g); return b ? b.length : null; }
  function modOf(v) { var n = num(v); return n == null ? null : Math.max(0, Math.min(4, n)); }
  function sgn(n) { return n == null ? "—" : String(n); }
  function profOf(lv) { return null; }
  function corrTier() { return ""; }
  /* il rango del mago, per esteso */
  function levelYear(g) {
    var r = String(g || "").trim().toUpperCase().match(/\b(S|A|B|C|D)\b/);
    return r ? "Mago di rango " + r[1] : "";
  }
  function rankOf(c) { var r = String(c.grado || "").trim().toUpperCase().match(/\b(SS|S|A|B|C|D)\b/); return r ? r[1] : ""; }
  /* chi ha una magia dichiarata */
  function channels(c) { return !!(c.magia && !/^(nessuna|-|—)$/i.test(c.magia.trim())); }
  /* le resistenze: quante azioni hanno almeno un punto, per attributo */
  function resist(c, a) {
    var g = AB.filter(function (x) { return x[0] === a; })[0];
    return g ? g[2].filter(function (x) { return (num(c[x[0]]) || 0) > 0; }).length : 0;
  }

  /* ---------- registro dei personaggi (dalle schede) ---------- */
  var VER = "v5", TTL = 20 * 60 * 1000, IX = null;
  function threads(f) {
    return api("/api.php?f=" + f).then(function (j) {
      var list = (j.threads || []).slice(), pages = (j.info && j.info.pages) || 1, more = [];
      for (var p = 2; p <= Math.min(pages, 12); p++) more.push(api("/api.php?f=" + f + "&st=" + (p - 1) * 30).then(function (k) { return k.threads || []; }).catch(function () { return []; }));
      return Promise.all(more).then(function (r) {
        r.forEach(function (x) { list = list.concat(x); });
        return list.map(function (t) {
          return { t: String(t.id), title: unHtml(t.title || ""), desc: unHtml(t.desc || ""), mid: String((t.info && t.info.start && t.info.start.id) || ""), player: (t.info && t.info.start && t.info.start.name) || "", date: (t.info && t.info.start && t.info.start.date) || "", sec: f, status: SHEETS[f], pinned: t.info && t.info.pinned };
        });
      });
    }).catch(function () { return []; });
  }
  function firstPost(t) {
    return api("/api.php?t=" + t).then(function (j) {
      var m = (j.messages || [])[0];
      return m ? parseSheet(unHtml(m.content)) : {};
    });
  }
  function build() {
    var secs = Object.keys(SHEETS);
    return Promise.all(secs.map(threads)).then(function (lists) {
      var all = [];
      lists.forEach(function (l) { all = all.concat(l); });
      var old = (ls("chars") || {}).list || [], oldBy = {};
      old.forEach(function (c) { oldBy[c.t] = c; });
      var jobs = all.filter(function (x) { return !x.pinned || x.status !== "revisione"; }).map(function (x) {
        return firstPost(x.t).then(function (c) {
          if (!c.nome && !c.vocazione && !c.ritratto) return null;
          c.t = x.t; c.mid = x.mid; c.player = c.player || x.player; c.status = x.status; c.sec = x.sec; c.date = x.date;
          c.nome = c.nome || x.title;
          delete c.moodboard;
          return c;
        }).catch(function () { return oldBy[x.t] || null; });
      });
      return Promise.all(jobs).then(function (r) {
        var list = r.filter(Boolean);
        ls("chars", { v: VER, at: Date.now(), list: list });
        return list;
      });
    });
  }
  function index(force) {
    if (IX && !force) return IX;
    var c = ls("chars");
    if (!force && c && c.v === VER && Date.now() - c.at < TTL && c.list) IX = Promise.resolve(c.list);
    else IX = build().catch(function () { return (c && c.list) || []; });
    return IX;
  }
  function chars(filter) {
    return index().then(function (l) { return filter ? l.filter(filter) : l; });
  }
  function mine() {
    var me = myId();
    return chars(function (c) { return me && c.mid === me && (c.status === "approvata" || c.status === "png"); }).then(function (l) { return l.slice(0, isStaff() ? 40 : I.PGMAX); });
  }
  function byT(t) {
    return chars().then(function (l) {
      for (var i = 0; i < l.length; i++) if (l[i].t === String(t)) return l[i];
      return null;
    });
  }
  function byName(n) {
    var k = fold(n);
    return chars().then(function (l) {
      for (var i = 0; i < l.length; i++) if (fold(l[i].nome) === k) return l[i];
      for (i = 0; i < l.length; i++) if (k && fold(l[i].nome).indexOf(k) === 0) return l[i];
      return null;
    });
  }
  /* il personaggio "in gioco" (scelto entrando in una sezione) */
  function current() { return ls("pg") || ""; }
  function setCurrent(t) { ls("pg", t ? String(t) : null); ss("entered", t ? String(t) : null); }

  function subOf(c) {
    var bits = [], V = HOUSES[houseKey(c.vocazione)];
    if (c.alias) bits.push("“" + c.alias + "”");
    if (c.magia) bits.push(c.magia);
    else if (V) bits.push(V.n);
    if (c.fazione) bits.push(c.fazione);
    var r = rankOf(c);
    if (r) bits.push("rango " + r);
    return bits.join(" · ");
  }
  function statusLabel(s) {
    return { approvata: "Approvata", png: "PNG", cimitero: "Disperso", revisione: "In revisione" }[s] || "";
  }

  I.d = { channels: channels, resist: resist, bb: bb, bbNode: bbNode, parseSheet: parseSheet, AB: AB, num: num, modOf: modOf, sgn: sgn, profOf: profOf, corrTier: corrTier, levelYear: levelYear, index: index, chars: chars, mine: mine, byT: byT, byName: byName, current: current, setCurrent: setCurrent, subOf: subOf, statusLabel: statusLabel };

  /* ---------- nomi e mappa dei luoghi ---------- */
  var NAMES = {
    "65110563": "Il Sorciere", "65110564": "Ingresso alla Gilda", "65110565": "Il Manuale del Mago", "65112873": "Alleanze",
    "65112874": "Registro dei Maghi", "65112875": "Schede approvate", "65112876": "Schede in revisione", "65112877": "Prestavolti", "65112878": "Cercasi legami", "65112879": "Emporio e Negozi",
    "65123648": "Sala Comune", "65123649": "Dormitori", "65123650": "Biblioteca e Infermeria", "65123651": "Bacheca delle Missioni",
    "65123652": "Rango D", "65123653": "Rango C", "65123654": "Rango B", "65123655": "Rango A", "65123656": "Rango S",
    "65123657": "Centro di Magnolia", "65123658": "Negozi e mercato", "65123659": "Parco del Sud", "65123660": "Cattedrale di Kardia",
    "65123661": "Crocus", "65123662": "Altre città di Fiore", "65123663": "Era e il Consiglio Magico", "65123664": "Terre selvagge",
    "65123665": "Isola di Tenrou", "65123666": "Edolas", "65123667": "Oltre Fiore",
    "65123668": "Universi alternativi", "65123669": "Timeline alternative", "65123670": "Crossover", "65123671": "Extra e One Shot",
    "65123672": "Off Topic", "65123673": "Giochi e contest", "65123674": "Missioni concluse"
  };
  var TREE = {
    gilda: [["65123648", []], ["65123649", []], ["65123650", []], ["65123651", []]],
    missioni: [["65123652", []], ["65123653", []], ["65123654", []], ["65123655", []], ["65123656", []]],
    magnolia: [["65123657", []], ["65123658", []], ["65123659", []], ["65123660", []]],
    fiore: [["65123661", []], ["65123662", []], ["65123663", []], ["65123664", []]],
    altreterre: [["65123665", []], ["65123666", []], ["65123667", []]],
    universi: [["65123668", []], ["65123669", []], ["65123670", []], ["65123671", []]]
  };
  var PARENT = {};
  Object.keys(TREE).forEach(function (a) { TREE[a].forEach(function (p) { p[1].forEach(function (s) { PARENT[s] = p[0]; }); }); });
  [S.approvate, S.revisione].forEach(function (s) { PARENT[s] = S.schedario; });
  I.NAMES = NAMES; I.TREE = TREE; I.PARENT = PARENT;
  /* le pagine del compendio (discussioni nel Manuale del Mago) */
  I.COMP = I.COMP || {};
  var COMPS = [["magie", "Le magie", "sparkle"], ["vie", "Le vie della magia", "rune"], ["gilde", "Gilde e ordini", "shield"], ["emporio", "L’Emporio dei Premi", "trophy"], ["mercato", "Negozi e possedimenti", "gem"]];
  function compHref(k) { return I.COMP[k] ? "/?t=" + I.COMP[k] : "/?f=" + S.manuale; }
  I.compHref = compHref;

  /* ---------- tema: Giorno (la pergamena) e Notte (il cielo di Fiore) ---------- */
  function isLumos() { return H.classList.contains("ftg-giorno"); }
  function setTheme(lumos, ev) {
    var go = function () {
      H.classList.toggle("ftg-giorno", lumos);
      H.classList.toggle("ftg-notte", !lumos);
      ls("theme", lumos ? "giorno" : "notte");
      qa(".ftg-theme").forEach(function (b) {
        b.setAttribute("aria-pressed", String(lumos));
        var l = q("b", b);
        if (l) l.textContent = lumos ? "Notte" : "Giorno";
        b.title = lumos ? "Notte: il cielo stellato di Fiore" : "Giorno: la pergamena della gilda";
      });
    };
    if (d.startViewTransition && ev && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      H.style.setProperty("--vx", (ev.clientX || innerWidth - 40) + "px");
      H.style.setProperty("--vy", (ev.clientY || 40) + "px");
      d.startViewTransition(go);
    } else go();
  }
  function themeBtn() {
    var l = isLumos();
    return '<button type="button" class="ftg-theme" aria-pressed="' + l + '" title="' + (l ? "Notte: il cielo stellato di Fiore" : "Giorno: la pergamena della gilda") + '">' + ico("moon", 15, "is-moon") + ico("sun", 15, "is-sun") + "<b>" + (l ? "Notte" : "Giorno") + "</b></button>";
  }
  d.addEventListener("click", function (e) {
    var b = e.target.closest(".ftg-theme");
    if (b) setTheme(!isLumos(), e);
  });

  /* ---------- il cielo sopra Magnolia (Open-Meteo, il tempo vero) ---------- */
  var WMO = { 0: "sereno", 1: "quasi sereno", 2: "nuvole sparse", 3: "coperto", 45: "nebbia sul lago", 48: "nebbia gelata", 51: "pioviggine", 53: "pioviggine", 55: "pioviggine fitta", 56: "pioviggine gelata", 57: "pioviggine gelata", 61: "pioggia leggera", 63: "pioggia", 65: "pioggia forte", 66: "pioggia gelata", 67: "pioggia gelata", 71: "neve leggera", 73: "neve", 75: "neve fitta", 77: "nevischio", 80: "rovesci", 81: "rovesci", 82: "nubifragio", 85: "rovesci di neve", 86: "bufera di neve", 95: "temporale", 96: "temporale e grandine", 99: "temporale e grandine" };
  function weather() {
    var c = ss("wx");
    if (c && Date.now() - c.at < 20 * 60 * 1000) return Promise.resolve(c);
    return fetch("https://api.open-meteo.com/v1/forecast?latitude=45.44&longitude=12.33&current=temperature_2m,weather_code,wind_speed_10m&timezone=Europe%2FRome")
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var o = { at: Date.now(), t: Math.round(j.current.temperature_2m), w: WMO[j.current.weather_code] || "", v: Math.round(j.current.wind_speed_10m) };
        ss("wx", o);
        return o;
      });
  }

  /* ---------- gli ornamenti: cerchi magici, scudi, gradi, sigilli, medaglioni ---------- */
  var TAU = Math.PI * 2;
  var ROM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  /* il cerchio magico (al posto della Ruota): anelli, rune e una stella a sei punte */
  var RUNES = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ";
  function wheelSvg(cls, n) {
    n = n || 6;
    var ticks = "", runes = "", pts = [], pts2 = [], dots = "";
    for (var k = 0; k < 48; k++) { var b = (k / 48) * TAU; ticks += '<path d="M' + (Math.cos(b) * 86).toFixed(1) + " " + (Math.sin(b) * 86).toFixed(1) + "L" + (Math.cos(b) * (k % 4 ? 89 : 92)).toFixed(1) + " " + (Math.sin(b) * (k % 4 ? 89 : 92)).toFixed(1) + '"/>'; }
    for (var i = 0; i < 18; i++) { var a = (i / 18) * TAU - Math.PI / 2, x = Math.cos(a) * 76, y = Math.sin(a) * 76; runes += '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" transform="rotate(' + ((i / 18) * 360).toFixed(0) + " " + x.toFixed(1) + " " + y.toFixed(1) + ')">' + RUNES.charAt((i * 5) % RUNES.length) + "</text>"; }
    for (var p = 0; p < n; p++) { var c = (p / n) * TAU - Math.PI / 2; pts.push([Math.cos(c) * 62, Math.sin(c) * 62]); dots += '<circle cx="' + (Math.cos(c) * 62).toFixed(1) + '" cy="' + (Math.sin(c) * 62).toFixed(1) + '" r="4"/>'; }
    var star = "", st = n === 5 ? 2 : 2;
    for (var q2 = 0; q2 < n; q2++) { var A = pts[q2], B = pts[(q2 + st) % n]; star += "M" + A[0].toFixed(1) + " " + A[1].toFixed(1) + "L" + B[0].toFixed(1) + " " + B[1].toFixed(1); }
    return '<svg class="ftg-wheel ftg-circle' + (cls ? " " + cls : "") + '" viewBox="-100 -100 200 200" aria-hidden="true">' +
      '<g class="mc-out"><circle r="97"/><circle r="93" class="mc-thin"/><g class="mc-ticks">' + ticks + '</g><circle r="66"/><g class="mc-runes">' + runes + "</g></g>" +
      '<g class="mc-in"><circle r="62" class="mc-thin"/><path class="mc-star" d="' + star + '"/><circle r="31"/><circle r="26" class="mc-thin"/><g class="mc-dots">' + dots + '</g><path class="mc-core" d="M0 -18C2.4 -5 5 -2.4 18 0C5 2.4 2.4 5 0 18C-2.4 5 -5 2.4 -18 0C-5 -2.4 -2.4 -5 0 -18Z"/></g></svg>';
  }
  /* lo scudo con la stella (al posto dello stemma) */
  function shieldSvg(cls, c, t) {
    return '<svg class="ftg-shield' + (cls ? " " + cls : "") + '" viewBox="0 0 100 116" aria-hidden="true" style="--c:' + (c || "#c0392b") + '"><path class="sh-b" d="M50 4L92 16V54C92 82 74 102 50 112C26 102 8 82 8 54V16Z"/><path class="sh-i" d="M50 12L84 22V54C84 77 70 94 50 103C30 94 16 77 16 54V22Z"/>' +
      (t ? '<text class="sh-t" x="50" y="70">' + esc(t) + "</text>" : '<path class="sh-s" d="M50 30C52.6 46 56 49.6 72 52C56 54.4 52.6 58 50 74C47.4 58 44 54.4 28 52C44 49.6 47.4 46 50 30Z"/>') + "</svg>";
  }
  /* la corona d'alloro con il rango */
  function rankBadge(r, cls) {
    var leaves = "";
    for (var i = 0; i < 7; i++) {
      var a = 200 - i * 17, rad = a * Math.PI / 180, x = 50 + Math.cos(rad) * 38, y = 52 - Math.sin(rad) * 38;
      leaves += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="7" ry="3" transform="rotate(' + (-a + 90 + 35).toFixed(0) + " " + x.toFixed(1) + " " + y.toFixed(1) + ')"/>';
      var a2 = -20 + i * 17, rad2 = a2 * Math.PI / 180, x2 = 50 + Math.cos(rad2) * 38, y2 = 52 - Math.sin(rad2) * 38;
      leaves += '<ellipse cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" rx="7" ry="3" transform="rotate(' + (-a2 + 90 - 35).toFixed(0) + " " + x2.toFixed(1) + " " + y2.toFixed(1) + ')"/>';
    }
    return '<span class="ftg-rank' + (cls ? " " + cls : "") + '"><svg viewBox="0 0 100 100" aria-hidden="true"><g class="rk-leaf">' + leaves + '</g><path class="rk-ribbon" d="M28 88l22-10 22 10-6-12 6-8-22 6-22-6 6 8z"/></svg><small>Grado</small><b>' + esc(r || "?") + "</b></span>";
  }
  /* il divisore: due svolazzi e una stella */
  function stole(cls) {
    return '<span class="ftg-stole ftg-flourish' + (cls ? " " + cls : "") + '" aria-hidden="true"><i></i><b>★</b><i></i></span>';
  }
  /* le chiavi: sette impugnature diverse, ottone e una pietra del colore della vocazione */
  var KBOW = [
    '<circle cx="30" cy="30" r="22"/>',
    '<circle cx="30" cy="17" r="12"/><circle cx="16" cy="38" r="12"/><circle cx="44" cy="38" r="12"/><circle cx="30" cy="32" r="12"/>',
    '<circle cx="30" cy="12" r="10"/><circle cx="12" cy="30" r="10"/><circle cx="48" cy="30" r="10"/><circle cx="30" cy="48" r="10"/><circle cx="30" cy="30" r="14"/>',
    '<path d="M30 54C5 37 4 12 18 9c6-1 10 3 12 8 2-5 6-9 12-8 14 3 13 28-12 45z"/>',
    '<path d="M30 4l6 14 15-4-6 14 14 8-15 4 3 15-13-8-4 15-4-15-13 8 3-15-15-4 14-8-6-14 15 4z"/>',
    '<path d="M7 48V14l11 12L30 6l12 20 11-12v34z"/>',
    '<path d="M44 10A24 24 0 1 0 44 50 18 18 0 1 1 44 10z"/>'
  ];
  var KBIT = ["M33 152h15v7h-6v6h6v9H33z", "M33 150h11v6h6v7h-6v4h9v8H33z", "M33 154h17v5h-5v5h5v5h-5v6H33z", "M33 150h8v8h8v6h-8v4h10v7H33z", "M33 152h13v4h4v8h-4v4h6v7H33z", "M33 150h16v5h-8v5h8v5h-8v5h8v5H33z", "M33 151h9v6h7v12h-7v6H33z"];
  var KGEM = [[30, 30], [30, 32], [30, 30], [30, 26], [30, 30], [30, 34], [24, 30]];
  var kid = 0;
  function keySvg(v, c, cls) {
    v = ((v % 7) + 7) % 7;
    var g = "relkg" + (++kid), gm = KGEM[v];
    return '<svg class="ftg-key' + (cls ? " " + cls : "") + '" viewBox="0 0 60 186" aria-hidden="true" style="--c:' + (c || "#d4a64a") + '"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe7a6"/><stop offset=".4" stop-color="#d0a046"/><stop offset=".72" stop-color="#7d5620"/><stop offset="1" stop-color="#e6c171"/></linearGradient></defs>' +
      '<g class="k-body" fill="url(#' + g + ')">' + KBOW[v] + '<rect x="27" y="50" width="6" height="128" rx="2"/><rect x="20" y="56" width="20" height="5" rx="2"/><rect x="22" y="65" width="16" height="4" rx="2"/><rect x="23" y="140" width="14" height="3" rx="1"/><path d="' + KBIT[v] + '"/></g>' +
      '<circle class="k-hole" cx="' + gm[0] + '" cy="' + gm[1] + '" r="8"/><circle class="k-gem" cx="' + gm[0] + '" cy="' + gm[1] + '" r="5.5"/><circle class="k-shine" cx="' + (gm[0] - 2) + '" cy="' + (gm[1] - 2) + '" r="1.6"/></svg>';
  }
  /* un sigillo di ceralacca */
  function seal(t, c, cls) {
    var p = [];
    for (var k = 0; k < 22; k++) { var a = (k / 22) * TAU, r = 27 + ((k * 7) % 5 - 2) * 0.9 + (k % 3 ? 0 : 1.2); p.push((Math.cos(a) * r).toFixed(1) + " " + (Math.sin(a) * r).toFixed(1)); }
    return '<svg class="ftg-seal' + (cls ? " " + cls : "") + '" viewBox="-32 -32 64 64" style="--c:' + (c || "#a3352c") + '" aria-hidden="true"><path class="s-blob" d="M' + p.join("L") + 'Z"/><circle r="19.5" class="s-ring"/><circle r="16.5" class="s-ring2"/><text class="s-t" y="' + (String(t).length > 2 ? 4 : 6) + '">' + esc(t) + "</text></svg>";
  }
  /* il sigillo di un nome: un disegno unico ricavato dal nome */
  function sigil(name, cls) {
    var s = fold(name || "").replace(/[^a-z]/g, ""), used = {}, P = [], ticks = "";
    for (var i = 0; i < s.length && P.length < 7; i++) {
      var k = (s.charCodeAt(i) * 7 + i) % 12;
      if (used[k]) continue;
      used[k] = 1;
      var a = (k / 12) * TAU - Math.PI / 2;
      P.push([Math.cos(a) * 28, Math.sin(a) * 28]);
    }
    for (var t2 = 0; t2 < 12; t2++) { var b = (t2 / 12) * TAU; ticks += '<path d="M' + (Math.cos(b) * 33).toFixed(1) + " " + (Math.sin(b) * 33).toFixed(1) + "L" + (Math.cos(b) * 36).toFixed(1) + " " + (Math.sin(b) * 36).toFixed(1) + '"/>'; }
    var d2 = P.length ? "M" + P.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L") : "";
    var st = P[0] || [0, 0], en = P[P.length - 1] || [0, 0];
    return '<svg class="ftg-sigil' + (cls ? " " + cls : "") + '" viewBox="-42 -42 84 84" aria-hidden="true"><circle r="39" class="sg-o"/><circle r="31" class="sg-i"/><g class="sg-t">' + ticks + '</g><path class="sg-p" d="' + d2 + '"/><circle class="sg-a" cx="' + st[0].toFixed(1) + '" cy="' + st[1].toFixed(1) + '" r="3.4"/><circle class="sg-z" cx="' + en[0].toFixed(1) + '" cy="' + en[1].toFixed(1) + '" r="2"/></svg>';
  }
  /* un medaglione con la scritta che gira tutto intorno */
  var mid = 0;
  function medal(ring, inner, cls) {
    var id = "relmd" + (++mid), dots = "";
    for (var k = 0; k < 24; k++) { var a = (k / 24) * TAU; dots += '<circle cx="' + (Math.cos(a) * 55.5).toFixed(1) + '" cy="' + (Math.sin(a) * 55.5).toFixed(1) + '" r=".9"/>'; }
    return '<span class="ftg-medal' + (cls ? " " + cls : "") + '"><svg viewBox="-60 -60 120 120" aria-hidden="true"><defs><path id="' + id + '" d="M-45 0a45 45 0 1 1 90 0a45 45 0 1 1 -90 0"/></defs><circle r="58" class="rm-o"/><circle r="53" class="rm-i"/><circle r="38" class="rm-c"/><g class="rm-dots">' + dots +
      '</g><text class="rm-t"><textPath href="#' + id + '">' + esc(ring) + '</textPath></text></svg><span class="ftg-medal-in">' + inner + "</span></span>";
  }
  /* angoli in filigrana, polvere che brilla */
  var CORNER = '<svg viewBox="0 0 130 130" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round"><path d="M5 128V34Q5 5 34 5H128" stroke-width="1.6"/><path d="M13 128V40Q13 13 40 13H128" stroke-width=".8" opacity=".6"/><path d="M24 66c0-24 18-42 42-42" stroke-width="1.2"/><path d="M33 33c11 0 18 7 18 17s-8 15-15 11-4-13 3-12" stroke-width="1.3"/><path d="M66 24c9-9 22-9 29 0M24 66c-9 9-9 22 0 29" stroke-width="1.1"/><path d="M95 24c6 4 12 4 18 0M24 95c4 6 4 12 0 18" stroke-width=".9" opacity=".7"/></g><g fill="currentColor"><circle cx="33" cy="33" r="3.2"/><path d="M118 13l6-6 6 6-6 6z"/><path d="M13 118l-6 6 6 6 6-6z"/><circle cx="66" cy="24" r="1.8"/><circle cx="24" cy="66" r="1.8"/></g></svg>';
  function ornaments() {
    var c = q(".container");
    if (!c || q(".ftg-corner", c)) return;
    ["tl", "tr", "bl", "br"].forEach(function (k) { c.appendChild(el("span", "ftg-corner c-" + k, CORNER)); });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var m = el("div", "ftg-motes"), h = "";
    for (var i = 0; i < 18; i++) h += '<i style="left:' + ((i * 37) % 100) + "%;top:" + ((i * 61) % 100) + "%;--d:" + (6 + (i % 5) * 2) + "s;--w:" + (i % 3 ? 4 : 1) + "s;--s:" + (0.5 + (i % 4) * 0.25) + '"></i>';
    m.innerHTML = h;
    m.setAttribute("aria-hidden", "true");
    d.body.appendChild(m);
  }
  I.orn = { key: keySvg, seal: seal, sigil: sigil, medal: medal, shield: shieldSvg, rank: rankBadge, circle: wheelSvg };

  /* ---------- la testata: barra nera con la linguetta del logo, poi il banner ---------- */
  function navHtml(mini) {
    var comp = COMPS.map(function (c) { return '<a href="' + compHref(c[0]) + '">' + ico(c[2], 15) + "<span>" + c[1] + "</span></a>"; }).join("");
    var map = Object.keys(TREE).map(function (a) {
      var A = AREAS[a];
      return '<div class="ftg-mm-col" style="--ac:' + A.c + '"><a class="ftg-mm-area" href="/?f=' + TREE[a][0][0] + '"><small>' + A.num + "</small>" + esc(A.n) + "</a>" +
        TREE[a].map(function (p) {
          return '<a class="ftg-mm-sec" href="/?f=' + p[0] + '">' + esc(NAMES[p[0]]) + "</a>" + p[1].map(function (s) { return '<a class="ftg-mm-sub" href="/?f=' + s + '">' + esc(NAMES[s]) + "</a>"; }).join("");
        }).join("") + "</div>";
    }).join("");
    var L = function (h, i, t) { return '<a href="' + h + '">' + ico(i, 14) + "<span>" + t + "</span></a>"; };
    return '<nav class="ftg-nav' + (mini ? " ftg-nav-mini" : "") + '" aria-label="Sezioni">' +
      '<div class="ftg-nav-l">' + L("/", "home", "Home") + L("/?f=" + S.bacheca, "scroll", "Il Sorciere") + L("/?f=" + S.manuale, "book", "Manuale") +
      '<div class="ftg-dd"><button type="button" aria-expanded="false">' + ico("gem", 14) + "<span>Compendio</span>" + ico("chev", 11) + '</button><div class="ftg-dd-panel ftg-comp-menu">' + comp + "</div></div></div>" +
      (mini ? "" : '<a class="ftg-nav-logo" href="/" aria-label="Fairy Tail GDR, home"><b>Fairy Tail</b><small>GDR · X' + String(icDate().y) + "</small></a>") +
      '<div class="ftg-nav-r">' + L("/?f=" + S.schedario, "users", "Maghi") + L("/?f=" + S.bachecaMissioni, "shield", "Missioni") +
      '<div class="ftg-dd ftg-dd-map"><button type="button" aria-expanded="false">' + ico("map", 14) + "<span>Fiore</span>" + ico("chev", 11) + '</button><div class="ftg-dd-panel ftg-mm">' + map + "</div></div>" +
      '<form class="ftg-find" action="/" method="get" role="search"><input type="hidden" name="act" value="Search"><input type="hidden" name="f" value="all"><input type="search" name="q" placeholder="Cerca…" aria-label="Cerca">' + ico("search", 14) + "</form>" +
      themeBtn() + "</div></nav>";
  }
  function masthead() {
    if (q("#ftg-mast")) return;
    var home = d.body.id === "board", t = icDate(), f = nextFeast(t.d);
    var m = el("header", "ftg-mast" + (home ? " is-home" : ""));
    m.id = "ftg-mast";
    var fn = f ? f.n.charAt(0).toUpperCase() + f.n.slice(1) : "";
    m.innerHTML = navHtml() +
      '<div class="ftg-hero"><div class="ftg-hero-img" role="img" aria-label="La gilda al completo"></div>' +
      '<div class="ftg-hl ftg-hl-top"><span>Fairy Tail GDR /// Regno di Fiore /// Anno ' + t.ne + '</span><span><b data-ftg-clock>MG --:--</b> /// <b data-ftg-wx0>Magnolia</b></span></div>' +
      '<a class="ftg-hero-t" href="/"><small>È arrivato il momento di scrivere la tua leggenda</small><b class="ftg-tt">Fairy Tail</b><em class="ftg-tt-s">GDR /// Oltre ogni legame</em></a>' +
      '<div class="ftg-hl ftg-hl-bot"><span data-ftg-hi>Benvenuto, viandante</span><span>' + t.day + " " + t.n + " " + t.m + " " + t.ne + (f ? " /// " + esc(fn) + " tra " + f.g + (f.g === 1 ? " giorno" : " giorni") : "") + '</span><span data-ftg-wx>Magnolia: si guarda il cielo…</span></div></div>';
    var c = q(".container");
    if (!c) return;
    var after = q("#ffHtmlLogoEnd", c);
    if (after) after.parentNode.insertBefore(m, after.nextSibling);
    else c.insertBefore(m, c.firstChild);
    ornaments();
    var me = q(".menuwrap .nick, .menuwrap a[href*='MID='] .nick, #user_info .nick");
    if (me && txt(me)) qa("[data-ftg-hi]").forEach(function (x) { x.textContent = "Bentornato, " + txt(me); });
    weather().then(function (w) {
      qa("[data-ftg-wx]").forEach(function (x) { x.textContent = "Magnolia: " + w.t + "°, " + w.w + (w.v ? " · vento " + w.v + " km/h" : ""); });
      qa("[data-ftg-wx0]").forEach(function (x) { x.textContent = w.t + "° " + w.w; });
    }).catch(function () { qa("[data-ftg-wx]").forEach(function (x) { x.textContent = "Magnolia: cielo di festa"; }); });
    var tk = function () { var h = ""; try { h = new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" }); } catch (e) {} qa("[data-ftg-clock]").forEach(function (x) { x.textContent = "MG " + h; }); qa("[data-ftg-clock2]").forEach(function (x) { x.textContent = h; }); };
    tk(); setTimeout(tk, 900); setInterval(tk, 30000);
    /* barra compatta quando la testata esce dallo schermo */
    var mini = el("div", "ftg-mini", '<a class="ftg-mini-t" href="/">Fairy Tail <small>GDR</small></a>' + navHtml(true));
    d.body.appendChild(mini);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { H.classList.toggle("ftg-stuck", !en[0].isIntersecting); }, { rootMargin: "-40px 0px 0px 0px" }).observe(q(".ftg-nav", m));
    }
  }
  /* menu a tendina della testata */
  d.addEventListener("click", function (e) {
    var b = e.target.closest(".ftg-dd > button");
    qa(".ftg-dd.on").forEach(function (x) { if (!b || x !== b.parentNode) { x.classList.remove("on"); q("button", x).setAttribute("aria-expanded", "false"); } });
    if (b) {
      var on = b.parentNode.classList.toggle("on");
      b.setAttribute("aria-expanded", String(on));
    }
  });
  d.addEventListener("keydown", function (e) {
    if (e.key === "Escape") qa(".ftg-dd.on").forEach(function (x) { x.classList.remove("on"); });
  });

  /* ---------- briciole, piede di pagina ---------- */
  var QUOTES = [
    ["La magia non sta nelle mani: sta in chi ti cammina accanto.", "detto di gilda"],
    ["Una gilda è una casa con troppe porte e un solo tetto.", "proverbio di Magnolia"],
    ["Prima la missione, poi la festa. Di solito.", "regola non scritta del bancone"],
    ["Nessun incantesimo è troppo grande per una squadra testarda.", "dal diario di un mago errante"],
    ["Chi brinda da solo non è mai stato a Magnolia.", "detto delle taverne di Fiore"],
    ["Il Jewel si spende. I legami, invece, si accumulano.", "massima della Bacheca"],
    ["Le stelle di Fiore guardano chi non si arrende.", "canto dei viandanti"]
  ];
  function statGrab() {
    var bot = q("li.skin_tbl.bottom"), top = q("li.skin_tbl.top"), st = bot ? txt(q(".zz", bot) || bot) : "";
    var g = function (re) { var m = st.match(re); return m ? m[1] : "—"; };
    var last = bot ? q(".lastreg a", bot) : null;
    return { msg: g(/([\d.]+)\s*messaggi/i), top: g(/([\d.]+)\s*discussioni/i), usr: g(/([\d.]+)\s*utenti/i), on: top ? qa("ol.users > li > a", top).length : 0, last: last ? { n: txt(last), h: last.getAttribute("href") } : null };
  }
  function footer() {
    if (q(".ftg-colophon")) return;
    var qt = QUOTES[new Date().getDate() % QUOTES.length], n = statGrab();
    var pola = function (img, cap, cls) { return '<figure class="ftg-pola ' + cls + '"><img src="' + IMGB + img + '.jpg" alt="" loading="lazy"><figcaption>' + cap + "</figcaption></figure>"; };
    var bar = el("section", "ftg-statbar",
      pola("p-magnolia", "Magnolia", "is-a") + pola("hall", "La gilda", "is-b") +
      '<div class="ftg-sb-n"><div>' + ico("users", 22) + "<b>" + esc(n.usr) + "</b><small>Membri</small></div><div>" + ico("quill", 22) + "<b>" + esc(n.msg) + "</b><small>Messaggi</small></div><div>" + ico("chat", 22) + "<b>" + esc(n.top) + "</b><small>Discussioni</small></div><div>" + ico("sparkle", 22) + "<b>" + n.on + "</b><small>In linea</small></div></div>" +
      '<div class="ftg-sb-last">' + ico("bell", 18) + "<div><small>Benvenuto all’ultimo iscritto</small>" + (n.last ? '<a href="' + esc(n.last.h) + '">' + esc(n.last.n) + "</a>" : "<b>—</b>") + "</div></div>" +
      '<p class="ftg-sb-script">La magia è in te<span aria-hidden="true">♡</span></p>' +
      pola("p-magia", "Il primo incantesimo", "is-c") + pola("p-bacheca", "Missioni", "is-d"));
    var f = el("footer", "ftg-colophon",
      stole("ftg-col-stole") + '<div class="ftg-col-q"><q>' + esc(qt[0]) + "</q><cite>" + esc(qt[1]) + "</cite></div>" +
      '<div class="ftg-col-grid"><div><b class="ftg-bl">' + wheelSvg("ftg-col-wheel") + 'Fairy Tail <small>GDR</small></b><p>Gioco di ruolo per forum nel Regno di Fiore, anno ' + esc(icDate().ne) + '. Linea temporale originale: nessun evento e nessun personaggio della serie, solo i vostri maghi.</p></div>' +
      '<div><h4>Il gioco</h4><a href="/?f=' + S.manuale + '">Il Manuale del Mago</a><a href="/?f=' + S.schedario + '">Il Registro dei Maghi</a><a href="/?f=' + S.bachecaMissioni + '">Bacheca delle Missioni</a><a href="/?f=' + S.bacheca + '">Il Sorciere</a></div>' +
      '<div><h4>Il compendio</h4>' + COMPS.map(function (c) { return '<a href="' + compHref(c[0]) + '">' + c[1] + "</a>"; }).join("") + "</div>" +
      '<div><h4>Crediti</h4><p><i>Fairy Tail</i> © Hiro Mashima / Kodansha: questo è un gioco amatoriale e non ufficiale. Sistema basato su <i>Blades in the Dark</i> di John Harper (One Seven Design), licenza Creative Commons Attribuzione 3.0. Immagini: tavole dello staff. Skin e codice: Skylark.</p></div></div>' +
      '<p class="ftg-col-end">Fatto con il cuore a Magnolia · ' + themeBtn() + "</p>");
    var foot = q("body > .footer") || q(".footer");
    if (foot) { foot.parentNode.insertBefore(bar, foot); foot.parentNode.insertBefore(f, foot); }
    else { d.body.appendChild(bar); d.body.appendChild(f); }
  }

  /* ---------- la barra di ForumFree in alto: solo ripulita ---------- */
  function menubar() {
    var mw = q("body > .Fixed > .menuwrap, body > div > .menuwrap");
    if (!mw || mw.getAttribute("data-ftg")) return;
    mw.setAttribute("data-ftg", "1");
    var t = icDate();
    var lab = el("div", "ftg-mb-date", '<span>' + ico("quill", 13) + t.n + " " + t.m + " " + t.y + "</span>");
    mw.insertBefore(lab, mw.firstChild);
  }

  I.l = { masthead: masthead, footer: footer, menubar: menubar, setTheme: setTheme, isLumos: isLumos, navHtml: navHtml, COMPS: COMPS, weather: weather };

  /* ---------- homepage: la gilda di Fairy Tail ---------- */
  function homeCfg() {
    var box = q("#ftg-home-cfg");
    var get = function (sel) { return box ? qa(sel, box) : []; };
    return {
      owls: get("[data-news], [data-owl]").map(function (e) { return { date: e.getAttribute("data-date") || "", title: e.getAttribute("data-title") || "", href: e.getAttribute("data-href") || "", img: e.getAttribute("data-img") || "", tag: e.getAttribute("data-tag") || "", text: e.innerHTML.trim() }; }),
      events: get("[data-event]").map(function (e) { return { date: e.getAttribute("data-event") || "", title: e.getAttribute("data-title") || "", href: e.getAttribute("data-href") || "", text: e.innerHTML.trim() }; }),
      head: (function () { var e = get("[data-head]")[0]; return e ? { kicker: e.getAttribute("data-kicker") || "In primo piano", title: e.getAttribute("data-title") || "", href: e.getAttribute("data-href") || "", img: e.getAttribute("data-img") || "", cap: e.getAttribute("data-caption") || "", date: e.getAttribute("data-date") || "", text: e.innerHTML.trim() } : null; })(),
      quote: (function () { var e = get("[data-quote]")[0]; return e ? { text: e.innerHTML.trim(), who: e.getAttribute("data-quote") || "" } : null; })(),
      year: (function () { var e = get("[data-year]")[0]; return e ? e.getAttribute("data-year") : ""; })()
    };
  }
  function recentRows() {
    var out = [], seen = {};
    qa(".board li[id^=f]").forEach(function (li) {
      var where = q(".zz .where a", li), who = q(".zz .who a", li), when = q(".zz .when", li), h3 = q("h3 a", li);
      if (!where || seen[where.getAttribute("href")]) return;
      seen[where.getAttribute("href")] = 1;
      var f = li.id.slice(1);
      out.push({ f: f, sec: NAMES[f] || (h3 ? txt(h3) : ""), secHref: "/?f=" + f, topic: txt(where), href: where.getAttribute("href"), who: txt(who), whoHref: who ? who.getAttribute("href") : "", when: txt(when), t: parseWhen(txt(when)), game: isGame(f) });
    });
    return out.sort(function (a, b) { return b.t - a.t; });
  }
  /* i numeri di una sezione, letti dall'indice di ForumFree */
  function secInfo(f) {
    var li = q(".board li#f" + f), o = { tp: "0", rp: "0", where: "", href: "", who: "", when: "", unread: false };
    if (!li) return o;
    var w = q(".zz .where a", li), u = q(".zz .who a", li), t = q(".zz .when", li);
    o.tp = txt(q(".topics em", li)) || "0"; o.rp = txt(q(".replies em", li)) || "0";
    if (w) { o.where = txt(w); o.href = w.getAttribute("href"); }
    if (u) o.who = txt(u);
    if (t) o.when = txt(t).replace(/,.*$/, "");
    o.unread = /(^|\s)on(\s|$)/.test(li.className);
    return o;
  }
  /* "2026-12-24" diventa "24 dic" */
  function dShort(s, html) {
    var m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return esc(s);
    return html ? +m[3] + "<small>" + MESI[+m[2] - 1].slice(0, 3) + "</small>" : +m[3] + " " + MESI[+m[2] - 1].slice(0, 3);
  }
  function nInt(s) { return parseInt(String(s || "0").replace(/\D/g, ""), 10) || 0; }
  var SICO = {
    "65123648": "users", "65123649": "moon", "65123650": "book", "65123651": "scroll",
    "65123657": "home", "65123658": "coin", "65123659": "tree", "65123660": "bell",
    "65123661": "crown", "65123662": "route", "65123663": "seal", "65123664": "leaf",
    "65123665": "tree", "65123666": "spirit", "65123667": "compass",
    "65123668": "sparkle", "65123669": "hourglass", "65123670": "rune", "65123671": "star",
    "65123672": "chat", "65123673": "trophy", "65123674": "stamp"
  };
  I.SICO = SICO;
  var RANKC = { D: "#5c8f4e", C: "#3f6fb0", B: "#c98a3a", A: "#c0392b", S: "#8e4fb8" };
  I.RANKC = RANKC;
  function boxH(kicker, title, icon) {
    return '<header class="ftg-box-h"><span class="ftg-box-ico">' + ico(icon, 18) + "</span><div><small>" + kicker + "</small><h2>" + title + "</h2></div></header>";
  }

  /* la fascia di benvenuto e lo stato della gilda */
  function homeWelcome() {
    var s = el("section", "ftg-welcome");
    var links = [["/?f=" + S.manuale, "book", "Guida rapida"], [compHref("vie"), "rune", "Le vie della magia"], [compHref("magie"), "sparkle", "Le magie"], ["/?f=" + S.presentazioni, "door", "Entra nella gilda"]];
    s.innerHTML = '<span class="ftg-wel-flag">' + shieldSvg("", "#b8322a") + "</span>" +
      '<div class="ftg-wel-b"><h2>Benvenuto in Fairy Tail GDR!</h2><p>Entra nella gilda più rumorosa e testarda del Regno di Fiore. Crea il tuo mago, stringi legami che niente può spezzare e parti per missioni che diventeranno leggenda. Siamo nell’anno <b>' + esc(icDate().ne) + "</b>: la storia è tutta da scrivere, e la scrivi tu.</p>" +
      '<nav class="ftg-wel-links">' + links.map(function (l) { return '<a href="' + l[0] + '">' + ico(l[1], 14) + l[2] + "</a>"; }).join("") + "</nav></div>" +
      '<aside class="ftg-wel-st">' + wheelSvg("ftg-wel-wm") + '<h3>' + ico("sparkle", 12) + "Stato della gilda" + ico("sparkle", 12) + '</h3><dl><div><dt>Maghi in linea</dt><dd data-ftg-on>·</dd></div><div><dt>Maghi con la licenza</dt><dd data-ftg-reg>·</dd></div><div><dt>Missioni aperte</dt><dd data-ftg-adv>·</dd></div></dl></aside>';
    var adv = ["65123652", "65123653", "65123654", "65123655", "65123656"].reduce(function (a, f) { return a + nInt(secInfo(f).tp); }, 0);
    q("[data-ftg-adv]", s).textContent = adv;
    var top = q("li.skin_tbl.top");
    q("[data-ftg-on]", s).textContent = top ? qa("ol.users > li > a", top).length : "·";
    I.d.chars().then(function (l) { q("[data-ftg-reg]", s).textContent = l.filter(function (c) { return c.status === "approvata"; }).length; });
    return s;
  }

  /* Il Sorciere: il magazine del Regno */
  function homeSorciere(cfg) {
    var t = icDate(), wk = Math.floor((Date.now() - new Date(2026, 0, 1).getTime()) / 6048e5) + 1;
    var h = cfg.head, news = cfg.owls;
    var lead = h ? '<article class="ftg-so-lead"><span class="ftg-ribbon">' + esc(h.kicker) + "</span>" +
      '<div class="ftg-so-lead-b"><h3>' + (h.href ? '<a href="' + esc(h.href) + '">' + esc(h.title) + "</a>" : esc(h.title)) + "</h3>" + (h.date ? '<time>' + esc(h.date) + " " + ico("star", 11) + "</time>" : "") + "<div class=\"ftg-so-text\">" + h.text + "</div>" +
      (h.href ? '<a class="ftg-btn" href="' + esc(h.href) + '">Leggi tutto ' + ico("arrow", 12) + "</a>" : "") + "</div>" +
      (h.img ? '<figure class="ftg-so-lead-ph">' + photo(h.img, "ftg-so-ph", h.title) + (h.cap ? "<figcaption>" + esc(h.cap) + "</figcaption>" : "") + "</figure>" : "") + "</article>"
      : '<article class="ftg-so-lead"><span class="ftg-ribbon">In primo piano</span><div class="ftg-so-lead-b"><h3>Nessun titolo in prima pagina</h3><p>La redazione è in cerca di notizie.</p></div></article>';
    var cards = news.slice(0, 3).map(function (o) {
      return '<article class="ftg-so-card">' + (o.tag ? '<span class="ftg-so-tag">' + esc(o.tag) + "</span>" : "") + (o.img ? photo(o.img, "ftg-so-cph", o.title) : "") +
        "<h4>" + (o.href ? '<a href="' + esc(o.href) + '">' + esc(o.title) + "</a>" : esc(o.title)) + "</h4><time>" + esc(o.date) + "</time><p>" + o.text + "</p>" + (o.href ? '<a class="ftg-more" href="' + esc(o.href) + '">Leggi tutto »</a>' : "") + "</article>";
    }).join("");
    var quick = news.slice(3).concat(cfg.events).slice(0, 5).map(function (o) {
      return "<li><time>" + dShort(o.date) + "</time>" + (o.href ? '<a href="' + esc(o.href) + '">' + esc(o.title) + "</a>" : "<span>" + esc(o.title) + "</span>") + "</li>";
    }).join("");
    var f = nextFeast(t.d);
    var s = el("section", "ftg-so");
    s.innerHTML =
      '<header class="ftg-so-mast"><span class="ftg-so-ico">' + ico("scroll", 30) + '</span><div><h2>Il Sorciere</h2><p>Il magazine del Regno di Fiore · news, cronache e annunci dalla gilda</p></div>' +
      '<div class="ftg-so-ed"><small>Edizione</small><b>N. ' + wk + "</b><span>" + t.n + " " + t.m + " " + t.ne + "</span></div></header>" +
      '<div class="ftg-so-g">' + lead +
      '<aside class="ftg-so-side"><div class="ftg-so-box"><h4>' + ico("sun", 14) + 'Il cielo su Magnolia</h4><p data-ftg-wx0>si guarda il cielo…</p>' +
      (f ? '<p class="ftg-so-feast">' + ico("bell", 13) + "<b>" + esc(f.n.charAt(0).toUpperCase() + f.n.slice(1)) + "</b> tra " + f.g + (f.g === 1 ? " giorno" : " giorni") + "</p>" : "") + "</div>" +
      (cfg.quote ? '<blockquote class="ftg-so-q"><p>' + cfg.quote.text + "</p><cite>— " + esc(cfg.quote.who) + "</cite></blockquote>" : "") +
      '<div class="ftg-so-box ftg-so-quick"><h4>' + ico("bell", 14) + "Notizie rapide</h4>" + (quick ? "<ol>" + quick + "</ol>" : '<p class="ftg-empty">Nessuna notizia, per ora.</p>') + "</div></aside>" +
      (cards ? '<div class="ftg-so-cards">' + cards + "</div>" : "") + "</div>" +
      '<footer class="ftg-so-f"><span>“Un popolo informato è un popolo libero.”</span><a href="/?f=' + S.bacheca + '">Tutti i numeri del Sorciere ' + ico("arrow", 13) + "</a></footer>";
    return s;
  }

  /* la riga delle informazioni: ultimi post, la lacrima della gilda, gli eventi */
  function homeInfo(cfg) {
    var recent = recentRows().slice(0, 7).map(function (r) {
      return '<li class="ftg-act' + (r.game ? " is-game" : "") + '"><span class="ftg-act-i">' + ico(SICO[r.f] || "quill", 14) + '</span><div><a class="ftg-act-t" href="' + esc(r.href) + '">' + esc(r.topic) + '</a><span class="ftg-act-m"><a href="' + esc(r.secHref) + '">' + esc(r.sec) + "</a> · " + esc(r.who) + "</span></div><time>" + esc(r.when) + "</time></li>";
    }).join("");
    var t = icDate(), feasts = [];
    for (var i = 0, dd = new Date(t.d); i < 4 && feasts.length < 3; i++) {
      var nf = nextFeast(dd);
      if (!nf) break;
      if (!cfg.events.some(function (e) { return fold(e.title) === fold(nf.n.replace(/^(la|il|i|le|lo|gli|l[’'])\s*/i, "")) || fold(e.title).indexOf(fold(nf.n.replace(/^(la|il|i|le|lo|gli)\s+/i, ""))) > -1; })) feasts.push(nf);
      dd = new Date(dd.getTime() + (nf.g + 1) * 864e5);
    }
    var ev = cfg.events.slice(0, 3).map(function (e) { return '<li><b>' + dShort(e.date, true) + "</b><div>" + (e.href ? '<a href="' + esc(e.href) + '">' + esc(e.title) + "</a>" : esc(e.title)) + (e.text ? "<p>" + e.text + "</p>" : "<p>Evento della gilda</p>") + "</div></li>"; }).join("") +
      feasts.map(function (fz) { return '<li class="is-feast"><b>' + fz.g + "<small>gg</small></b><div><span>" + esc(fz.n.charAt(0).toUpperCase() + fz.n.slice(1)) + "</span><p>Festa del Regno</p></div></li>"; }).join("");
    var row = el("div", "ftg-info");
    row.innerHTML =
      '<section class="ftg-box ftg-box-act">' + boxH("La lavagna dei post", "Ultimi messaggi", "quill") + '<div class="ftg-box-b">' + (recent ? '<ol class="ftg-acts">' + recent + "</ol>" : '<p class="ftg-empty">Ancora nessun messaggio.</p>') + '</div><footer class="ftg-box-f"><a href="/?act=Search&CODE=getactive">Discussioni attive ' + ico("arrow", 13) + "</a></footer></section>" +
      '<section class="ftg-box ftg-box-tag">' + boxH("La lacrima della gilda", "Chiacchiere al bancone", "chat") + '<div class="ftg-box-b"><div class="ftg-tag-slot"><p class="ftg-empty">La tagboard non è attiva.</p></div></div></section>' +
      '<section class="ftg-box ftg-box-ev">' + boxH("Il calendario del Regno", "Eventi in arrivo", "bell") + '<div class="ftg-box-b"><ol class="ftg-evs">' + ev + '</ol></div><footer class="ftg-box-f"><a href="/?f=' + S.bacheca + '">Tutti gli annunci ' + ico("arrow", 13) + "</a></footer></section>";
    var tag = q(".container div.tag") || q("div.tag");
    if (tag) {
      var slot = q(".ftg-tag-slot", row);
      slot.innerHTML = "";
      slot.appendChild(tag);
      var ta = q("textarea, input[type=text]", tag);
      if (ta) ta.setAttribute("placeholder", "Scrivi alla gilda…");
      var ol = q("#tagObject", tag);
      var dress = function () {
        if (!ol) return;
        var me = myId();
        qa(":scope > li", ol).forEach(function (li) {
          if (li.getAttribute("data-ftg")) return;
          li.setAttribute("data-ftg", "1");
          var nick = q(".nickname, a[class*=user]", li), mid = nick ? (nick.className.match(/user(\d+)/) || [])[1] : "";
          if (mid && mid === me) li.classList.add("is-me");
        });
      };
      dress();
      if (ol) new MutationObserver(dress).observe(ol, { childList: true });
    }
    return row;
  }

  /* le sezioni di gioco come un bento */
  function secRow(f, small) {
    var o = secInfo(f), P = PLACES[f] || OFF[f] || [], line = PLACES[f] ? P[2] : P[1];
    return '<li class="ftg-bn-row' + (o.unread ? " is-new" : "") + '"><span class="ftg-bn-i">' + ico(SICO[f] || "star", small ? 15 : 17) + '</span><div class="ftg-bn-t"><a href="/?f=' + f + '">' + esc(NAMES[f] || "") + "</a>" + (o.unread ? '<i class="ftg-new">Nuovo</i>' : "") + (line ? "<small>" + esc(line) + "</small>" : "") + "</div>" +
      '<span class="ftg-bn-n"><span title="Discussioni">' + ico("chat", 12) + esc(o.tp) + '</span><span title="Messaggi">' + ico("quill", 12) + esc(o.rp) + "</span></span>" +
      (small ? "" : '<span class="ftg-bn-last">' + (o.href ? '<small>Ultimo post</small><a href="' + esc(o.href) + '">' + esc(o.where) + "</a><em>di " + esc(o.who) + " · " + esc(o.when) + "</em>" : "<small>Nessun post</small>") + "</span>") + "</li>";
  }
  function bentoCard(a, cls, ids, extra) {
    var A = AREAS[a];
    return '<article class="ftg-bn ' + cls + '" style="--ac:' + A.c + '">' + photo(A.img, "ftg-bn-ph", A.n) +
      '<header class="ftg-bn-h"><span class="ftg-bn-badge">' + ico(SICO[TREE[a][0][0]] || "star", 18) + '</span><div><h3><a href="/?f=' + TREE[a][0][0] + '">' + esc(A.n) + "</a></h3><p>" + esc(A.s) + "</p></div><b class=\"ftg-bn-num\">" + A.num + "</b></header>" +
      '<ul class="ftg-bn-list">' + ids.map(function (f) { return secRow(f, cls.indexOf("is-s") > -1); }).join("") + "</ul>" + (extra || "") + "</article>";
  }
  function homeBento() {
    var ids = function (a) { return TREE[a].map(function (p) { return p[0]; }); };
    var ranks = ids("missioni").map(function (f, i) {
      var r = PLACES[f][5], o = secInfo(f);
      return '<a class="ftg-rk" href="/?f=' + f + '" style="--rc:' + RANKC[r] + ";--i:" + i + '"><span class="ftg-pinhead" aria-hidden="true"></span>' + shieldSvg("ftg-rk-sh", RANKC[r], r) + "<b>Rango " + r + "</b><small>" + esc(PLACES[f][2]) + '</small><em>' + ico("shield", 11) + esc(o.tp) + " attive</em></a>";
    }).join("");
    var bo = secInfo(S.bachecaMissioni);
    var miss = '<article class="ftg-bn ftg-bn-miss" style="--ac:' + AREAS.missioni.c + '"><header class="ftg-bn-h"><span class="ftg-bn-badge">' + ico("shield", 18) + '</span><div><h3><a href="/?f=' + S.bachecaMissioni + '">Missioni</a></h3><p>' + esc(AREAS.missioni.s) + '</p></div><b class="ftg-bn-num">II</b></header>' +
      '<div class="ftg-rks">' + ranks + "</div>" +
      '<a class="ftg-bn-board" href="/?f=' + S.bachecaMissioni + '">' + ico("scroll", 16) + "<div><b>Bacheca delle Missioni</b><small>Richieste appese, squadre in partenza, ricompense in Jewel.</small></div><span>" + ico("chat", 12) + esc(bo.tp) + " " + ico("quill", 12) + esc(bo.rp) + "</span></a></article>";
    var offIds = [S.chiacchiere, S.giochi, S.concluse];
    var off = '<article class="ftg-bn ftg-bn-off is-s" style="--ac:#8a6a3a"><header class="ftg-bn-h"><span class="ftg-bn-badge">' + ico("fire", 18) + '</span><div><h3><a href="/?f=' + S.chiacchiere + '">Fuori dal gioco</a></h3><p>Relax, giochi e l’archivio delle imprese</p></div><b class="ftg-bn-num">✦</b></header><ul class="ftg-bn-list">' + offIds.map(function (f) { return secRow(f, true); }).join("") + "</ul></article>";
    var s = el("section", "ftg-bento");
    var imgUrl = function (src) { return /^img:/.test(src) ? IMGB + src.slice(4) + ".jpg" : src; };
    var panels = ["gilda", "missioni", "magnolia", "fiore", "altreterre", "universi"].map(function (a, i) {
      var A = AREAS[a], f = a === "missioni" ? S.bachecaMissioni : TREE[a][0][0];
      return '<a class="ftg-sp" href="/?f=' + f + '" style="--ac:' + A.c + ";--i:" + i + '"><span class="ftg-sp-img" style="background-image:url(\'' + imgUrl(A.img) + '\')"></span><b><i>' + A.num + "</i>" + esc(A.n) + "</b></a>";
    }).join("");
    s.innerHTML = '<header class="ftg-slash"><div class="ftg-slash-t"><small>/// Sezioni di gioco /// Anno ' + esc(icDate().ne) + '</small><h2>Vivi la tua<br>leggenda</h2><p>Scegli un luogo, apri una giocata, parti in missione.</p></div><div class="ftg-slash-p">' + panels + "</div></header>" +
      '<div class="ftg-bn-g">' +
      bentoCard("gilda", "ftg-bn-gilda is-wide", ids("gilda").filter(function (f) { return f !== S.bachecaMissioni; })) + miss +
      bentoCard("magnolia", "ftg-bn-c is-s", ids("magnolia")) + bentoCard("fiore", "ftg-bn-c is-s", ids("fiore")) + bentoCard("altreterre", "ftg-bn-c is-s", ids("altreterre")) +
      bentoCard("universi", "ftg-bn-uni is-wide", ids("universi")) + off + "</div>";
    return s;
  }

  /* ---------- la mappa del Regno di Fiore ---------- */
  function homeMap() {
    var last = recentRows().filter(function (r) { return r.game; })[0];
    var hot = last ? (PLACES[last.f] && PLACES[last.f][3] != null ? last.f : null) : null;
    var pins = Object.keys(PLACES).filter(function (f) { return PLACES[f][3] != null; });
    var s = el("section", "ftg-fmap");
    var pinHtml = pins.map(function (f, i) {
      var P = PLACES[f], A = AREAS[P[0]];
      var x = (P[3] / I.MAPW * 100).toFixed(2), y = (P[4] / I.MAPH * 100).toFixed(2);
      return '<a class="ftg-pin' + (f === hot ? " is-hot" : "") + (P[3] > I.MAPW * 0.78 ? " lab-l" : "") + '" href="/?f=' + f + '" data-f="' + f + '" style="left:' + x + "%;top:" + y + "%;--c:" + A.c + ";--i:" + i + '"><i>' + ico(SICO[f] || "star", 12) + "</i><b>" + esc(P[5]) + "</b></a>";
    }).join("");
    var legend = Object.keys(AREAS).filter(function (a) { return a !== "missioni" && a !== "universi"; }).map(function (a) {
      var A = AREAS[a];
      return '<div class="ftg-lg-a" style="--c:' + A.c + '"><h4><small>' + A.num + "</small>" + esc(A.n) + "</h4>" + TREE[a].map(function (p) {
        var f = p[0], o = secInfo(f);
        return '<a href="/?f=' + f + '" data-f="' + f + '">' + ico(SICO[f] || "star", 13) + "<span>" + esc(NAMES[f]) + "</span><em>" + esc(o.tp) + "</em></a>";
      }).join("") + "</div>";
    }).join("");
    s.innerHTML = '<header class="ftg-sec-h"><small class="ftg-kicker">Guida geografica ai luoghi principali</small><h2>Il Regno di Fiore</h2><p>Dalle grandi città alle terre selvagge, dai porti alle isole sacre: ogni luogo racconta una storia. Passa sopra a una bandierina per vedere dove si gioca.</p></header>' +
      '<div class="ftg-fmap-w"><figure class="ftg-fmap-f"><img src="' + IMGB + 'mappa.jpg" alt="La mappa del Regno di Fiore" loading="lazy" decoding="async">' + pinHtml +
      '<span class="ftg-fmap-rose" aria-hidden="true"></span><div class="ftg-fmap-tip" hidden></div></figure><aside class="ftg-fmap-lg">' + legend + "</aside></div>";
    var tip = q(".ftg-fmap-tip", s), fig = q(".ftg-fmap-f", s);
    var show = function (f, on, pin) {
      qa('[data-f="' + f + '"]', s).forEach(function (x) { x.classList.toggle("is-on", on); });
      if (!on || !pin) { tip.hidden = true; return; }
      var P = PLACES[f], o = secInfo(f), A = AREAS[P[0]];
      tip.innerHTML = '<small style="color:' + A.c + '">' + esc(A.n) + "</small><b>" + esc(NAMES[f]) + "</b><p>" + esc(P[2]) + "</p>" + (o.href ? '<span class="ftg-tip-l">' + ico("quill", 11) + esc(o.where) + " · " + esc(o.who) + "</span>" : '<span class="ftg-tip-l">Ancora nessuna giocata</span>');
      tip.hidden = false;
      var px = parseFloat(pin.style.left), py = parseFloat(pin.style.top);
      tip.style.left = Math.min(Math.max(px, 18), 82) + "%";
      tip.style.top = py + "%";
      tip.classList.toggle("is-up", py > 55);
    };
    s.addEventListener("mouseover", function (e) { var t = e.target.closest("[data-f]"); if (t) show(t.getAttribute("data-f"), true, t.classList.contains("ftg-pin") ? t : q('.ftg-pin[data-f="' + t.getAttribute("data-f") + '"]', fig)); });
    s.addEventListener("mouseout", function (e) { var t = e.target.closest("[data-f]"); if (t && !t.contains(e.relatedTarget)) show(t.getAttribute("data-f"), false); });
    return s;
  }

  /* ---------- le vie della magia ---------- */
  function homeVie() {
    var s = el("section", "ftg-vie");
    s.innerHTML = '<header class="ftg-sec-h"><small class="ftg-kicker">Scegli la tua strada</small><h2>Le vie della magia</h2><p>Ogni mago segue una via: decide come combatte, come aiuta i compagni e quali azioni gli vengono naturali.</p></header>' +
      '<div class="ftg-vie-g">' + Object.keys(HOUSES).map(function (k, i) {
        var A = HOUSES[k];
        return '<a class="ftg-via h-' + k + '" href="' + compHref("vie") + '" style="--c:' + A.c + ";--i:" + i + '"><span class="ftg-via-c">' + wheelSvg("ftg-via-circle", 5 + (i % 3)) + '<i>' + ico(A.ic, 22) + "</i></span><h3>" + esc(A.n) + "</h3><small>" + esc(A.m) + "</small><p>" + esc(A.v) + '</p><em>' + esc(A.az) + '</em><b class="ftg-via-n" data-via="' + k + '" title="Maghi su questa via">·</b></a>';
      }).join("") + "</div>" +
      '<div class="ftg-census" data-ftg-census><p class="ftg-empty">Si contano le licenze…</p></div>';
    I.d.chars().then(function (l) {
      var live = l.filter(function (c) { return c.status === "approvata" || c.status === "png"; });
      var by = {}, rk = {};
      live.forEach(function (c) { var k = houseKey(c.vocazione || c.magia); if (k) by[k] = (by[k] || 0) + 1; var r = rankOf(c) || "D"; rk[r] = (rk[r] || 0) + 1; });
      qa("[data-via]", s).forEach(function (b) { var n = by[b.getAttribute("data-via")] || 0; b.textContent = n; b.title = n + (n === 1 ? " mago" : " maghi"); });
      q("[data-ftg-census]", s).innerHTML = '<p class="ftg-cen-big"><b>' + live.length + "</b> maghi con la licenza</p>" +
        '<dl class="ftg-cen">' + ["S", "A", "B", "C", "D"].map(function (r) { return '<div class="ftg-cen-s">' + shieldSvg("", RANKC[r], r) + "<dt>" + (rk[r] || 0) + "</dt></div>"; }).join("") + "</dl>" +
        '<p class="ftg-cen-foot">' + l.filter(function (c) { return c.status === "revisione"; }).length + ' licenze in revisione · <a href="/?f=' + S.schedario + '">Il Registro dei Maghi</a></p>';
    });
    return s;
  }

  function home() {
    if (d.body.id !== "board" || q(".ftg-home")) return;
    var cfg = homeCfg(), c = q(".container"), mast = q("#ftg-mast");
    if (cfg.year) I.YEAR = cfg.year;
    var wrap = el("div", "ftg-home");
    [function () { return homeWelcome(); }, function () { return homeSorciere(cfg); }, function () { return homeInfo(cfg); }, homeBento, homeMap, homeVie].forEach(function (fn, i) {
      try { wrap.appendChild(fn()); } catch (e) { if (window.console) console.warn("FTG home", i, e); }
    });
    if (mast && mast.nextSibling) c.insertBefore(wrap, mast.nextSibling);
    else c.insertBefore(wrap, c.firstChild);
    /* l'indice: le categorie di gioco sono gia' nel bento */
    var board = q(".board");
    if (board) {
      board.classList.add("ftg-index");
      var cats = qa(":scope > li.skin_tbl", board);
      var gameCats = Object.keys(AREAS).map(function (a) { return AREAS[a].cat; }).concat(["c65123672"]);
      cats.forEach(function (li) { if (gameCats.indexOf(li.id) > -1) li.classList.add("ftg-cat-game"); });
    }
    /* il riquadro HTML della homepage (configurazione) resta nascosto */
    var cfgBox = q("#ftg-home-cfg");
    if (cfgBox) { var tbl = cfgBox.closest("table"); if (tbl && !q(".board", tbl)) tbl.classList.add("ftg-hidden"); }
  }

  I.home = home;

  /* ---------- testata della sezione ---------- */
  var CERC_ICO = {}; CERC_ICO[S.platonici] = "friend"; CERC_ICO[S.romantici] = "heart"; CERC_ICO[S.famiglia] = "tree"; CERC_ICO[S.nemici] = "sword";
  function crumbs(f) {
    var out = [], p = PARENT[f];
    var a = areaOf(f);
    if (a) out.push('<a href="/?f=' + TREE[a][0][0] + '">' + esc(AREAS[a].n) + "</a>");
    if (p) out.push('<a href="/?f=' + p + '">' + esc(NAMES[p] || "") + "</a>");
    return out.join('<i class="ftg-cr-sep">/</i>');
  }
  function secHead(f, name) {
    var game = isGame(f), pl = PLACES[f], off = OFF[f];
    var img = pl ? pl[1] : off ? off[0] : "", line = pl ? pl[2] : off ? off[1] : "";
    var h = el("header", "ftg-sh" + (game ? " is-game" : "") + (img ? " has-ph" : ""));
    h.innerHTML = (img ? photo(img, "ftg-sh-ph", name) : "") +
      '<div class="ftg-sh-t"><nav class="ftg-crumbs">' + (crumbs(f) || '<a href="/">Fairy Tail</a>') + "</nav>" +
      "<h1>" + esc(name) + "</h1>" + '<p class="ftg-sh-desc" data-ftg-desc></p>' + (line ? '<p class="ftg-sh-line">' + esc(line) + "</p>" : "") + "</div>";
    api("/api.php?f=" + f).then(function (j) {
      var ds = j.info && j.info.desc;
      var p = q("[data-ftg-desc]", h);
      if (ds && p) p.innerHTML = esc(unHtml(ds));
    }).catch(function () {});
    return h;
  }
  /* ---------- il personaggio con cui si entra ---------- */
  function pgCard(c, extra) {
    return '<button type="button" class="ftg-pick-c" data-t="' + c.t + '">' + (c.ritratto ? photo(c.ritratto, "ftg-ph-portrait", c.nome) : '<span class="ftg-mono">' + esc(c.nome.charAt(0)) + "</span>") +
      "<b>" + esc(c.nome) + "</b><small>" + esc(subOf(c)) + "</small>" + (extra || "") + "</button>";
  }
  function entryBar(where) {
    if (!myId()) return;
    I.d.mine().then(function (list) {
      if (!list.length) return;
      var cur = I.d.current(), c = null;
      list.forEach(function (x) { if (x.t === cur) c = x; });
      if (!c && list.length === 1) { c = list[0]; I.d.setCurrent(c.t); }
      var bar = q(".ftg-entry") || el("div", "ftg-entry");
      var name = NAMES[fid()] || "questo luogo";
      bar.innerHTML = c
        ? '<span class="ftg-entry-ph">' + (c.ritratto ? photo(c.ritratto, "ftg-ph-portrait", c.nome) : "") + '</span><span class="ftg-entry-t"><small>Sei in ' + esc(name) + " come</small><b>" + esc(c.nome) + "</b></span>" + (list.length > 1 ? '<button type="button" class="ftg-btn ftg-btn-ghost" data-ftg-pick>Cambia personaggio</button>' : "")
        : '<span class="ftg-entry-t"><small>Sei in ' + esc(name) + "</small><b>Con chi entri?</b></span>" + '<button type="button" class="ftg-btn" data-ftg-pick>Scegli il personaggio</button>';
      if (!bar.parentNode) where.parentNode.insertBefore(bar, where.nextSibling);
      if (!c || (list.length > 1 && !ss("entered"))) picker(list, name);
    });
  }
  function picker(list, name) {
    if (q(".ftg-pick")) return;
    var m = el("div", "ftg-pick");
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML = '<div class="ftg-pick-in"><button type="button" class="ftg-pick-x" aria-label="Chiudi">' + ico("x", 18) + '</button><small class="ftg-kicker">' + esc(name || "") + "</small><h2>Con chi entri?</h2><p>Il personaggio scelto firma i tuoi post di gioco finché non lo cambi.</p>" +
      '<div class="ftg-pick-list">' + list.map(function (c) { return pgCard(c, c.t === I.d.current() ? '<i class="ftg-pick-on">in gioco</i>' : ""); }).join("") + "</div></div>";
    d.body.appendChild(m);
    requestAnimationFrame(function () { m.classList.add("on"); });
    var close = function () { m.classList.remove("on"); setTimeout(function () { m.remove(); }, 250); };
    m.addEventListener("click", function (e) {
      var b = e.target.closest(".ftg-pick-c");
      if (b) {
        I.d.setCurrent(b.getAttribute("data-t"));
        close();
        entryBar(q(".ftg-sh") || q(".ftg-th") || q("#ftg-mast"));
        qa("textarea[name=Post]").forEach(function (ta) { stampPg(ta); });
        qa(".ftg-who").forEach(function (w) { w.remove(); });
        writeAs();
        return;
      }
      if (e.target === m || e.target.closest(".ftg-pick-x")) { ss("entered", "skip"); close(); }
    });
  }
  d.addEventListener("click", function (e) {
    if (e.target.closest("[data-ftg-pick]")) I.d.mine().then(function (l) { picker(l, NAMES[fid()] || ""); });
  });

  /* ---------- il Registro dei Maghi e le gallerie ---------- */
  function regCard(c) {
    var hk = houseKey(c.vocazione || c.magia), rk = rankOf(c) || "D", H2 = hk ? HOUSES[hk] : null;
    return '<a class="ftg-rc' + (hk ? " h-" + hk : "") + " st-" + c.status + '" href="/?t=' + c.t + '" style="--c:' + (H2 ? H2.c : "#b8932f") + ";--rc:" + (RANKC[rk] || "#888") + '" data-n="' + esc(fold([c.nome, c.alias, c.player, c.magia, c.tipomagia, c.fazione, c.squadra, c.residenza].join(" "))) + '" data-h="' + hk + '" data-s="' + c.status + '" data-r="' + rk + '" data-m="' + (c.mid === myId() ? 1 : 0) + '">' +
      '<span class="ftg-rc-ov">' + (c.ritratto ? photo(c.ritratto, "ftg-ph-portrait", c.nome) : '<span class="ftg-mono">' + esc((c.nome || "?").charAt(0)) + "</span>") + "</span>" +
      '<b class="ftg-rc-rk" title="Rango ' + rk + '">' + rk + "</b>" + (H2 ? '<i class="ftg-rc-ic" title="' + esc(H2.n) + '">' + ico(H2.ic, 13) + "</i>" : "") +
      '<span class="ftg-rc-t"><b>' + esc(c.nome) + "</b><small>" + esc(c.magia || (H2 ? H2.n : "")) + "</small><em>" + esc(subOf(c)) + "</em>" + (c.status !== "approvata" ? '<i class="ftg-chip">' + I.d.statusLabel(c.status) + "</i>" : "") + "</span></a>";
  }
  function registry(host, opts) {
    opts = opts || {};
    var r = el("section", "ftg-reg");
    r.innerHTML = '<header class="ftg-sec-h"><small class="ftg-kicker">' + esc(opts.kicker || "Una licenza per ogni mago") + "</small><h2>" + esc(opts.title || "I membri della gilda") + "</h2></header>" +
      (opts.filters === false ? "" : '<div class="ftg-reg-f"><input type="search" placeholder="Cerca un nome, una magia, un giocatore, una squadra…" aria-label="Cerca tra i maghi">' +
        '<div class="ftg-chips" data-k="h"><button class="on" data-v="">Ogni via</button>' + Object.keys(HOUSES).map(function (k) { return '<button data-v="' + k + '" style="--c:' + HOUSES[k].c + '">' + HOUSES[k].n + "</button>"; }).join("") + "</div>" +
        '<div class="ftg-chips" data-k="r"><button class="on" data-v="">Ogni rango</button>' + ["S", "A", "B", "C", "D"].map(function (x) { return '<button data-v="' + x + '" style="--c:' + RANKC[x] + '">Rango ' + x + "</button>"; }).join("") + "</div>" +
        '<div class="ftg-chips" data-k="s"><button class="on" data-v="">Ogni stato</button><button data-v="approvata">Con la licenza</button><button data-v="revisione">In revisione</button>' + (myId() ? '<button data-v="mine">I miei</button>' : "") + "</div></div>") +
      '<div class="ftg-reg-g"><p class="ftg-empty">Si apre il registro…</p></div>';
    host.appendChild(r);
    I.d.chars().then(function (l) {
      if (opts.sec) l = l.filter(function (c) { return c.sec === opts.sec; });
      l = l.slice().sort(function (a, b) { return a.nome.localeCompare(b.nome); });
      var g = q(".ftg-reg-g", r);
      g.innerHTML = l.length ? l.map(regCard).join("") : '<p class="ftg-empty">' + esc(opts.empty || "Il registro è ancora vuoto.") + "</p>";
      var st = { h: "", r: "", s: "", n: "" };
      var apply = function () {
        qa(".ftg-rc", g).forEach(function (c) {
          var ok = (!st.h || c.getAttribute("data-h") === st.h) && (!st.r || c.getAttribute("data-r") === st.r) &&
            (!st.s || (st.s === "mine" ? c.getAttribute("data-m") === "1" : c.getAttribute("data-s") === st.s)) && (!st.n || c.getAttribute("data-n").indexOf(st.n) > -1);
          c.hidden = !ok;
        });
      };
      r.addEventListener("click", function (e) {
        var b = e.target.closest(".ftg-chips button");
        if (!b) return;
        var k = b.parentNode.getAttribute("data-k");
        qa("button", b.parentNode).forEach(function (x) { x.classList.toggle("on", x === b); });
        st[k] = b.getAttribute("data-v");
        apply();
      });
      var inp = q(".ftg-reg-f input", r);
      if (inp) inp.addEventListener("input", function () { st.n = fold(inp.value); apply(); });
    });
    return r;
  }
  function overview(host) {
    var o = el("aside", "ftg-ov");
    o.innerHTML = '<small class="ftg-kicker">Panoramica</small><h3>La gilda in cifre</h3><p class="ftg-empty">Si contano le licenze…</p>';
    host.appendChild(o);
    I.d.chars().then(function (l) {
      var cnt = function (f) { return l.filter(f).length; };
      var live = l.filter(function (c) { return c.status === "approvata"; });
      var aj = Object.keys(HOUSES).map(function (k) { return [HOUSES[k].n, live.filter(function (c) { return houseKey(c.vocazione || c.magia) === k; }).length, HOUSES[k].c]; });
      var lands = {};
      live.forEach(function (c) { var b = (c.nazione || "Non dichiarata").replace(/\s*\(.*$/, ""); lands[b] = (lands[b] || 0) + 1; });
      var newest = live.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).slice(0, 4);
      var tot = Math.max(1, live.length);
      o.innerHTML = '<small class="ftg-kicker">Panoramica</small><h3>La gilda in cifre</h3>' +
        '<div class="ftg-ov-big"><div><b>' + live.length + "</b><span>con la licenza</span></div><div><b>" + cnt(function (c) { return c.status === "revisione"; }) + "</b><span>in revisione</span></div><div><b>" + live.filter(function (c) { return c.exceed; }).length + "</b><span>con un Exceed</span></div><div><b>" + live.filter(function (c) { return c.squadra; }).length + "</b><span>in una squadra</span></div></div>" +
        '<h4>Per via della magia</h4><ul class="ftg-bars">' + aj.map(function (h) { return '<li style="--c:' + h[2] + '"><span>' + h[0] + '</span><i style="--w:' + Math.round((h[1] / tot) * 100) + '%"></i><b>' + h[1] + "</b></li>"; }).join("") + "</ul>" +
        '<h4>Per rango</h4><ul class="ftg-bars">' + ["S", "A", "B", "C", "D"].map(function (r) { var n = live.filter(function (c) { return (rankOf(c) || "D") === r; }).length; return '<li style="--c:' + RANKC[r] + '"><span>Rango ' + r + '</span><i style="--w:' + Math.round((n / tot) * 100) + '%"></i><b>' + n + "</b></li>"; }).join("") + "</ul>" +
        '<h4>Per città d’origine</h4><ul class="ftg-bars">' + Object.keys(lands).map(function (b) { return "<li><span>" + esc(b) + '</span><i style="--w:' + Math.round((lands[b] / tot) * 100) + '%"></i><b>' + lands[b] + "</b></li>"; }).join("") + "</ul>" +
        (newest.length ? '<h4>Ultime licenze</h4><ul class="ftg-ov-new">' + newest.map(function (c) { return '<li><a href="/?t=' + c.t + '">' + (c.ritratto ? photo(c.ritratto, "ftg-ph-portrait", c.nome) : "") + "<span><b>" + esc(c.nome) + "</b><small>" + esc(subOf(c)) + "</small></span></a></li>"; }).join("") + "</ul>" : "") +
        '<div class="ftg-ov-links"><a href="/?f=' + S.prestavolti + '">' + ico("mask", 15) + "Prestavolti</a>" + (I.MODELLO ? '<a href="/?t=' + I.MODELLO + '">' + ico("scroll", 15) + "Modello di scheda</a>" : "") + '<a href="/?act=Post&CODE=00&f=' + S.revisione + '">' + ico("quill", 15) + "Consegna una scheda</a></div>";
    });
    return o;
  }

  /* ---------- sottosezioni come cartoline ---------- */
  function subCards() {
    qa(".container > ul.board.List li[id^=f], .container > .board li[id^=f]").forEach(function (li) {
      if (li.getAttribute("data-ftg")) return;
      li.setAttribute("data-ftg", "1");
      var f = li.id.slice(1), pl = PLACES[f], off = OFF[f];
      var img = pl ? pl[1] : off ? off[0] : "";
      if (CERC_ICO[f]) li.insertAdjacentHTML("afterbegin", '<span class="ftg-sub-ico">' + ico(CERC_ICO[f], 34) + "</span>");
      else if (img) li.insertAdjacentHTML("afterbegin", photo(img, "ftg-sub-ph", NAMES[f] || ""));
      li.classList.add("ftg-sub");
    });
  }
  /* ---------- annunci di Cercasi come piccola pubblicita' ---------- */
  function classifieds() {
    var list = q(".forum ol.big_list");
    if (!list) return;
    list.classList.add("ftg-annunci");
    qa(":scope > li", list).forEach(function (li) {
      if (li.getAttribute("data-ftg-annuncio")) return;
      li.setAttribute("data-ftg-annuncio", "1");
      var a = q(".bb h3 a", li), ds = q(".bb .desc", li), au = q(".xx a", li), wh = q(".zz .when", li), rp = q(".yy .replies em", li);
      if (!a) return;
      var kind = NAMES[fid()] || "Squadre e legami";
      li.innerHTML = '<div class="ftg-annuncio" data-href="' + esc(a.getAttribute("href")) + '"><small>' + esc(kind) + '</small><b><a href="' + esc(a.getAttribute("href")) + '">' + esc(txt(a)) + "</a></b>" + (ds ? "<span>" + esc(txt(ds)) + "</span>" : "") +
        "<em>" + (au ? "Rispondere a " + esc(txt(au)) : "") + (rp ? " \u00b7 " + txt(rp) + (txt(rp) === "1" ? " risposta" : " risposte") : "") + "</em>" + (wh ? "<time>" + esc(txt(wh)) + "</time>" : "") + "</div>";
      li.firstChild.style.setProperty("display", "flex", "important");
    });
  }
  d.addEventListener("click", function (e) {
    var c = e.target.closest(".ftg-annuncio[data-href]");
    if (c && !e.target.closest("a")) location.href = c.getAttribute("data-href");
  });
  /* ---------- righe delle discussioni ---------- */
  function topicRows() {
    qa(".forum ol.big_list > li").forEach(function (li) {
      if (li.getAttribute("data-ftg")) return;
      li.setAttribute("data-ftg", "1");
      li.classList.add("ftg-tr");
      var zz = q(".zz", li);
      if (zz) {
        var w = q(".when", zz);
        if (w) w.setAttribute("data-ago", (function () { var t = parseWhen(txt(w)); return t ? ago(t) : ""; })());
      }
    });
  }
  function forum() {
    if (d.body.id !== "forum") return;
    var f = fid(), name = NAMES[f] || txt(q("ul.nav li:last-child a")) || "Sezione";
    d.body.classList.add("ftg-f-" + (isGame(f) ? "game" : SHEETS[f] ? "sheets" : CERCASI.indexOf(f) > -1 ? "cercasi" : "off"));
    var a = areaOf(f);
    if (a) H.style.setProperty("--ac", AREAS[a].c);
    var mast = q("#ftg-mast"), h = secHead(f, name);
    mast.parentNode.insertBefore(h, mast.nextSibling);
    subCards();
    topicRows();
    if (isGame(f)) entryBar(h);
    if (CERCASI.indexOf(f) > -1) classifieds();
    var main = q(".forum");
    if (f === S.manuale && main) {
      var D = {}, n = function (k) { var x = D[k] || {}; return x.items ? x.items.length : x.groups ? x.groups.reduce(function (a, g) { return a + g.items.length; }, 0) : x.shops ? x.shops.length : 0; };
      var lab = { magie: "magie", vie: "vie", gilde: "voci", emporio: "premi", mercato: "negozi" };
      var idx = el("section", "ftg-comp-idx", '<header class="ftg-sec-h"><small class="ftg-kicker">Da leggere prima di partire in missione</small><h2>Il Compendio del Mago</h2></header><div class="ftg-comp-grid">' +
        COMPS.map(function (c) { return '<a class="ftg-comp-card" href="' + compHref(c[0]) + '">' + ico(c[2], 34) + "<b>" + c[1] + "</b><small>" + (n(c[0]) ? n(c[0]) + " " + lab[c[0]] : "") + "</small></a>"; }).join("") + "</div>");
      var anchorM = q(".navsub.top") || main;
      anchorM.parentNode.insertBefore(idx, anchorM);
      chapterStrip(idx);
      needData().then(function (DD) {
        D = DD;
        var cards = qa(".ftg-comp-card small", idx);
        COMPS.forEach(function (c, i) { if (cards[i] && n(c[0])) cards[i].textContent = n(c[0]) + " " + lab[c[0]]; });
      });
    }
    if (f === S.schedario) {
      d.body.classList.add("ftg-schedario");
      var grid = el("div", "ftg-sched");
      var col = el("div", "ftg-sched-main"), side = el("div", "ftg-sched-side");
      grid.appendChild(col); grid.appendChild(side);
      var anchor = q(".container > ul.board.List") || q(".navsub.top") || main;
      if (anchor) anchor.parentNode.insertBefore(grid, anchor);
      var subs = q(".container > ul.board.List");
      if (subs) col.appendChild(subs);
      var howto = el("div", "ftg-rev", '<header class="ftg-sec-h"><small class="ftg-kicker">Come si ottiene la licenza</small><h2>Consegnare una scheda</h2><p>Prenota il volto, copia il modello dal Manuale del Mago e apri una discussione in <a href="/?f=' + S.revisione + '">Schede in revisione</a>. Lo staff la legge, commenta e, quando è pronta, mette il marchio della gilda e la sposta tra le approvate.</p></header>');
      col.appendChild(howto);
      if (main && q("ol.big_list > li", main)) [q(".navsub.top"), main, q(".navsub.bottom")].forEach(function (x) { if (x) howto.appendChild(x); });
      registry(col);
      overview(side);
    } else if (f === S.approvate) {
      var host = el("div", "ftg-gal-host");
      main.parentNode.insertBefore(host, main);
      registry(host, { sec: f, filters: false, kicker: "Con il marchio della gilda", title: "I maghi di Fairy Tail", empty: "Ancora nessuna licenza approvata." });
      main.classList.add("ftg-folded");
    }
  }

  I.forum = forum; I.registry = registry; I.entryBar = entryBar; I.picker = picker;

  /* ---------- la pagina della discussione ---------- */
  var PGRE = /\[pg[:=](\d{5,12})\]/i, PGALL = /\s*\[pg[:=]\d{5,12}\]\s*/gi;
  function bodyCell(post) {
    var tds = qa("table.color td", post);
    if (!tds.length) return q(".color", post);
    var best = tds[0];
    tds.forEach(function (t) { if ((t.textContent || "").length > (best.textContent || "").length || (!best.textContent && t.children.length)) best = t; });
    return best;
  }
  function authorCell(post) { return q("tr.center td.left", post) || q("td.left .details", post); }
  function topicTitle() {
    var i = d.title.lastIndexOf(" - ");
    if (i > 0) return d.title.slice(0, i);
    var t = q(".topic .mback h1") || q(".topic .mback_center h1");
    return t ? txt(t) : d.title;
  }
  function topicHead() {
    var f = fid(), name = NAMES[f] || "", pl = PLACES[f];
    var h = el("header", "ftg-th" + (pl ? " has-ph" : ""));
    var desc = q(".topic .mback .mdesc") || q(".topic .mback_center .desc");
    h.innerHTML = (pl ? photo(pl[1], "ftg-th-ph", name) : "") + '<div class="ftg-th-t"><nav class="ftg-crumbs">' + (crumbs(f) ? crumbs(f) + '<i class="ftg-cr-sep">/</i>' : "") + '<a href="/?f=' + f + '">' + esc(name || "Sezione") + "</a></nav><h1>" + esc(topicTitle()) + "</h1>" + (desc && txt(desc) ? '<p class="ftg-th-desc">' + esc(txt(desc)) + "</p>" : "") + "</div>";
    var mast = q("#ftg-mast");
    mast.parentNode.insertBefore(h, mast.nextSibling);
    return h;
  }
  /* il ritratto del personaggio al posto dell'avatar: una fototessera con la graffetta */
  function pgSide(c) {
    var hk = houseKey(c.vocazione), A = HOUSES[hk], st = I.d.num(c.stress);
    return '<div class="ftg-pgside' + (hk ? " h-" + hk : "") + '"' + (A ? ' style="--c:' + A.c + '"' : "") + '>' + '<a class="ftg-pgside-ph" href="/?t=' + c.t + '">' + (c.ritratto ? photo(c.ritratto, "ftg-ph-portrait", c.nome) : '<span class="ftg-mono">' + esc(c.nome.charAt(0)) + "</span>") + "</a>" +
      '<a class="ftg-pgside-n" href="/?t=' + c.t + '">' + esc(c.nome) + "</a><small>" + esc(subOf(c)) + "</small>" +
      (c.numi || st != null ? '<span class="ftg-pgside-lv">' + (c.numi ? ico("spirit", 12) + esc(String(c.numi).split(/\s*[,;]\s*/)[0]) : "") + (st != null ? (c.numi ? " · " : "") + "Stress " + st + "/9" : "") + "</span>" : "") + "</div>";
  }
  function posts() {
    var f = fid(), game = isGame(f), sheetSec = !!SHEETS[f];
    var list = qa(".topic li.post");
    list.forEach(function (post, i) {
      if (post.getAttribute("data-ftg")) return;
      post.setAttribute("data-ftg", "1");
      var cell = bodyCell(post);
      if (!cell) return;
      var raw = cell.textContent || "";
      var m = raw.match(PGRE);
      if (m) {
        /* togli il codice dal testo */
        var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n;
        while ((n = w.nextNode())) if (PGRE.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(PGALL, " ");
        post.classList.add("ftg-is-pg");
        I.d.byT(m[1]).then(function (c) {
          var side = authorCell(post);
          if (!c || !side) return;
          side.insertAdjacentHTML("afterbegin", pgSide(c));
        });
      }
      var isChap = i === 0 && f === S.manuale && /(^|\s)first(\s|$)/.test(d.body.className) && !/#compendio:|#prestavolti/i.test(raw) && /#capitolo/i.test(raw);
      if (isChap) { post.classList.add("ftg-chap-post"); chapter(cell, post); return; }
      bbNode(cell);
      if (game && !m) post.classList.add("ftg-no-pg");
      if (game) cell.classList.add("ftg-prose");
      /* prima lettera ornata nel primo post di gioco */
      if (i === 0 && !sheetSec) post.classList.add("ftg-first");
      if (i === 0 && game && /(^|\s)first(\s|$)/.test(d.body.className)) dropCap(cell);
      if (i === 0 && /(^|\s)first(\s|$)/.test(d.body.className)) post.classList.add("ftg-op");
      /* compendio */
      var cm = raw.match(/#compendio:([a-z]+)/i);
      if (cm && I.comp) { post.classList.add("ftg-comp-post"); I.comp.render(cm[1].toLowerCase(), cell); }
      /* prestavolti */
      if (/#prestavolti\b/i.test(raw) && i === 0) { post.classList.add("ftg-comp-post"); facesPage(cell); }
    });
    if (sheetSec && list[0] && /(^|\s)first(\s|$)/.test(d.body.className)) sheet(list[0]);
  }

  /* capolettera gotico sul primo post di una giocata */
  function dropCap(cell) {
    var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var m = n.nodeValue.match(/^(\s*)([\u00ab"'\u201c(]*)([A-Za-z\u00c0-\u017f])/);
      if (!m) { if (n.nodeValue.trim()) return; continue; }
      var at = m[1].length + m[2].length, rest = n.splitText(at);
      rest.nodeValue = rest.nodeValue.slice(1);
      var sp = el("span", "ftg-drop", m[3]);
      rest.parentNode.insertBefore(sp, rest);
      return;
    }
  }

  /* ---------- la scheda: la licenza del mago ---------- */
  function para(s) {
    return String(s || "").split(/\n{2,}/).map(function (b) {
      var lines = b.split("\n");
      if (lines.every(function (l) { return /^\s*[-–•]\s+/.test(l) || !l.trim(); })) return "<ul>" + lines.filter(function (l) { return l.trim(); }).map(function (l) { return "<li>" + bb(l.replace(/^\s*[-–•]\s+/, "")).replace(/<br>/g, " ") + "</li>"; }).join("") + "</ul>";
      return "<p>" + bb(b) + "</p>";
    }).join("");
  }
  function chips(v, href) {
    return String(v || "").split(/\s*[,;]\s*/).filter(Boolean).map(function (x) {
      return href ? '<a class="ftg-chip" href="' + href + "#q=" + encodeURIComponent(x.replace(/\s*\(.*$/, "")) + '">' + esc(x) + "</a>" : '<i class="ftg-chip">' + esc(x) + "</i>";
    }).join("");
  }
  function dots(n, max, cls) {
    var o = "";
    for (var i = 0; i < max; i++) o += '<i class="' + (i < n ? "on" : "") + '"></i>';
    return '<span class="' + (cls || "ftg-dots") + '" title="' + n + " su " + max + '">' + o + "</span>";
  }
  /* il registro delle azioni: tre attributi, dodici azioni, le resistenze */
  function actionsHtml(c) {
    return '<div class="ftg-acts3">' + AB.map(function (g) {
      var r = resist(c, g[0]);
      return '<div class="ftg-attr ftg-attr-' + g[0] + '"><header><b>' + g[1] + '</b><small title="Dadi per resistere">resiste con ' + r + "d</small></header>" +
        g[2].map(function (a) { var n = Math.max(0, Math.min(4, I.d.num(c[a[0]]) || 0)); return '<div class="ftg-action' + (n ? "" : " is-zero") + '"><span>' + a[1] + "</span>" + dots(n, 4) + "</div>"; }).join("") + "</div>";
    }).join("") + "</div>";
  }
  function trackHtml(c) {
    var st = Math.max(0, Math.min(9, I.d.num(c.stress) || 0)), tr = String(c.traumi || "").split(/\s*[,;]\s*/).filter(function (x) { return x && !/^(nessuno|-|—)$/i.test(x); });
    return '<div class="ftg-tracks"><div class="ftg-track"><small>Stress</small>' + dots(st, 9, "ftg-boxes") + "<b>" + st + "/9</b></div>" +
      '<div class="ftg-track"><small>Traumi</small>' + dots(tr.length, 4, "ftg-boxes is-trauma") + (tr.length ? '<span class="ftg-tags-in">' + tr.map(function (x) { return '<i class="ftg-chip is-red">' + esc(x) + "</i>"; }).join("") + "</span>" : "<b>nessuno</b>") + "</div>" +
      (c.ferite ? '<div class="ftg-track"><small>Ferite</small><b class="ftg-track-t">' + esc(c.ferite) + "</b></div>" : "") +
      (c.sfogo ? '<div class="ftg-track"><small>Sfogo</small><b class="ftg-track-t">' + esc(c.sfogo) + "</b></div>" : "") +
      (c.esperienza ? '<div class="ftg-track"><small>Esperienza</small><b class="ftg-track-t">' + esc(c.esperienza) + "</b></div>" : "") + "</div>";
  }
  /* le barre degli attributi, come nella scheda illustrata */
  function attrBars(c) {
    var ICN = { corpo: "sword", mente: "book", magia: "sparkle" };
    return '<div class="ftg-bars3">' + AB.map(function (g) {
      var tot = g[2].reduce(function (a, x) { return a + Math.max(0, Math.min(4, I.d.num(c[x[0]]) || 0)); }, 0);
      return '<div class="ftg-b3" title="' + tot + ' punti azione su 16"><span class="ftg-b3-i">' + ico(ICN[g[0]] || "star", 16) + "</span><b>" + g[1] + '</b><span class="ftg-b3-bar"><i style="--w:' + Math.round(tot / 16 * 100) + '%"></i></span><em>' + tot + "</em></div>";
    }).join("") + "</div>";
  }
  function sheetHtml(c, t) {
    var hk = houseKey(c.vocazione || c.magia), A = HOUSES[hk], rk = rankOf(c) || "D";
    var facts = [["Gilda", c.fazione], ["Rango", c.grado || "Rango " + rk], ["Via della magia", A ? A.n : c.vocazione], ["Magia", c.magia], ["Tipo", c.tipomagia], ["Marchio", c.marchio], ["Squadra", c.squadra], ["Exceed", c.exceed], ["Lavoro", c.occupazione], ["Origine", c.nazione], ["Vive a", c.residenza], ["Età", c.eta], ["Nascita", c.nascita], ["Volto", c.volto], ["Interpretato da", c.player]]
      .filter(function (x) { return x[1] && !/^da indicare$/i.test(x[1]); });
    if (c.morte || /mort|dispers|defunt/i.test(c.stato || "")) facts.unshift(["Stato", c.morte || c.stato]);
    var sec = c.secs || {}, parts = [], n = 0;
    function part(id, title, kicker, body) { n++; parts.push([id, title, '<section class="ftg-ds2-s" id="ds-' + id + '"><header class="ftg-ds2-sh"><span class="ftg-ds2-n">' + (n < 10 ? "0" : "") + n + "</span><div><small class=\"ftg-kicker\">" + kicker + "</small><h3>" + title + "</h3></div></header>" + body + "</section>"]); }
    var hasAct = AB.some(function (g) { return g[2].some(function (a) { return c[a[0]] != null && c[a[0]] !== ""; }); });
    if (hasAct || c.stress) part("azioni", "Azioni e resistenze", "Il sistema: Forged in the Dark", actionsHtml(c) + trackHtml(c) + (c.abilita ? '<div class="ftg-tags"><b>Abilità speciali</b>' + chips(c.abilita, compHref("vie")) + "</div>" : ""));
    if (c.magia || c.incantesimi) {
      part("magia", "La magia", "Ciò che risponde quando chiami",
        '<div class="ftg-bond">' + (c.magia ? '<p class="ftg-relic">' + ico("sparkle", 22) + "<span><small>" + esc(c.tipomagia || "La magia") + "</small><b>" + esc(c.magia) + "</b></span></p>" : "") +
        (c.incantesimi ? '<div class="ftg-tags ftg-tags-numi"><b>Incantesimi</b>' + chips(c.incantesimi) + "</div>" : "") +
        (sec.incantesimi ? '<div class="ftg-ds2-prose">' + para(sec.incantesimi) + "</div>" : "") + "</div>");
    }
    var KICK = { aspetto: "Come lo si riconosce", carattere: "Come si comporta", storia: "Da dove viene", legami: "Chi conta, e chi gli deve qualcosa", curiosita: "Appunti a margine" };
    c.order.forEach(function (o) {
      if (!sec[o[0]] || o[0] === "inventario" || o[0] === "equipaggiamento" || o[0] === "incantesimi") return;
      part(o[0], esc(o[1]), KICK[o[0]] || "Dalla scheda", o[0] === "legami" ? bonds(sec[o[0]]) : '<div class="ftg-ds2-prose">' + para(sec[o[0]]) + "</div>");
    });
    var eq = sec.inventario || sec.equipaggiamento;
    if (c.borsellino || c.punti || c.inventario || eq) part("zaino", "La borsa", "Jewel, Punti Emporio ed equipaggiamento",
      '<div class="ftg-baule">' + (c.borsellino ? '<p class="ftg-purse">' + ico("coin", 18) + "<b>Jewel</b> " + esc(c.borsellino) + "</p>" : "") +
      (c.punti ? '<p class="ftg-purse">' + ico("trophy", 18) + "<b>Punti Emporio</b> " + esc(c.punti) + "</p>" : "") +
      (c.inventario ? '<ul class="ftg-inv">' + String(c.inventario).split(/\s*[,;]\s*/).filter(Boolean).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") +
      (eq ? '<div class="ftg-ds2-prose">' + para(eq) + "</div>" : "") +
      '<p class="ftg-baule-n">Si guadagna in missione: <a href="' + compHref("mercato") + '">negozi e possedimenti</a> e <a href="' + compHref("emporio") + '">l’Emporio dei Premi</a>.</p></div>');
    if (c.mood && c.mood.length) part("mood", "Galleria", "Istantanee dalla gilda", '<div class="ftg-mood">' + c.mood.slice(0, 9).map(function (u) { return photo(u, "ftg-mood-ph", ""); }).join("") + "</div>");
    var no = String(t).slice(-5), intro = c.citazione ? c.citazione.replace(/^["“«]|["”»]$/g, "") : "";
    var bio = sec.carattere || sec.storia || "";
    var bioShort = bio ? String(bio).split(/\n{2,}/)[0] : "";
    return '<article class="ftg-ds ftg-ds2' + (hk ? " h-" + hk : "") + " st-" + c.status + '" style="--c:' + (A ? A.c : "#b8322a") + ";--rc:" + RANKC[rk] + '">' +
      '<header class="ftg-ds-hero">' + (c.ritratto ? photo(c.ritratto, "ftg-ds-ph ftg-ph-portrait", c.nome) : '<span class="ftg-ds-ph ftg-mono">' + esc(c.nome.charAt(0)) + "</span>") +
      '<div class="ftg-ds-pan"><span class="ftg-ds-cn" aria-hidden="true"></span>' + rankBadge(rk, "ftg-ds-rank") +
      "<h2>" + esc(c.nome) + '</h2><p class="ftg-ds-sub">' + esc([c.fazione || "Senza gilda", A ? "Mago " + A.n : c.vocazione].filter(Boolean).join(" • ")) + "</p>" + stole("ftg-ds-stole") +
      (c.alias ? '<p class="ftg-ds-alias">detto “' + esc(c.alias) + "”</p>" : "") +
      (intro ? '<blockquote class="ftg-ds2-q">' + esc(intro) + "</blockquote>" : "") + (bioShort ? '<div class="ftg-ds-bio">' + para(bioShort) + "</div>" : "") +
      (hasAct ? attrBars(c) : "") + '<i class="ftg-stamp">' + (I.d.statusLabel(c.status) || "Approvata") + "</i></div></header>" +
      '<div class="ftg-ds2-g"><aside class="ftg-ds2-side"><div class="ftg-idcard"><span class="ftg-clip" aria-hidden="true"></span><div class="ftg-id-top"><span>' + ico("seal", 13) + "Consiglio Magico</span><span>Licenza n° " + no + '</span></div><div class="ftg-id-b"><div class="ftg-id-ph">' + (c.ritratto ? photo(c.ritratto, "ftg-ph-portrait", c.nome) : '<span class="ftg-mono">' + esc(c.nome.charAt(0)) + "</span>") + '</div><dl><div><dt>Nome</dt><dd>' + esc(c.nome) + "</dd></div><div><dt>Gilda</dt><dd>" + esc(c.fazione || "—") + "</dd></div><div><dt>Rango</dt><dd>" + esc(rk) + '</dd></div><div><dt>Rilasciata a</dt><dd>Era, ' + esc(icDate().ne) + '</dd></div></dl></div><span class="ftg-id-holo" aria-hidden="true">' + wheelSvg("ftg-id-circle") + '</span><p class="ftg-id-mrz">' + mrz(c, no) + "</p></div>" + (A ? '<span class="ftg-ds-house">' + ico(A.ic, 16) + A.n + "<small>" + esc(A.m) + "</small></span>" : "") +
      '<dl class="ftg-ds2-facts">' + facts.map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>" +
      (parts.length > 1 ? '<nav class="ftg-ds2-toc" aria-label="Nella scheda"><small class="ftg-kicker">Nella scheda</small>' + parts.map(function (x, i) { return '<a href="#ds-' + x[0] + '"><i>' + (i + 1) + "</i>" + x[1] + "</a>"; }).join("") + "</nav>" : "") +
      "</aside>" + '<div class="ftg-ds2-main">' + parts.map(function (x) { return x[2]; }).join("") + "</div></div></article>";
  }
  function mrz(c, no) {
    var n = fold(c.nome || "").toUpperCase().replace(/[^A-Z ]/g, "").trim().split(/\s+/), last = n.length > 1 ? n.pop() : "", first = n.join("<");
    var l1 = ("MAG<FIO<" + last + "<<" + first + "<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<").slice(0, 36);
    var l2 = (no + "<" + fold(c.magia || c.vocazione || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 8) + "<<" + (rankOf(c) || "D") + "<<" + String(icDate().y || 826) + "<<<<<<<<<<<<<<<<<<<<").slice(0, 36);
    return esc(l1) + "<br>" + esc(l2);
  }
  function bonds(s) {
    var rows = String(s || "").split("\n").filter(function (l) { return l.trim(); });
    return '<ul class="ftg-bonds">' + rows.map(function (l) {
      l = l.replace(/^\s*[-–•]\s+/, "");
      var mm = l.match(/^([^:|]{2,40})[:|]\s*(.+)$/), p = mm ? [mm[1], mm[2]] : [l];
      return p.length > 1 ? '<li><b data-bond="' + esc(p[0].trim()) + '">' + esc(p[0].trim()) + "</b><span>" + bb(p.slice(1).join("|").trim()) + "</span></li>" : "<li><span>" + bb(l) + "</span></li>";
    }).join("") + "</ul>";
  }
  function sheet(post) {
    var cell = bodyCell(post);
    if (!cell || q(".ftg-ds", post)) return;
    var c = I.d.parseSheet(unHtml(cell.innerHTML.replace(/<(\/?)(?:b|strong)>/gi, "[$1b]")));
    if (!c.nome && !c.vocazione) return;
    var t = tid();
    c.t = t; c.status = SHEETS[fid()] || "approvata";
    c.player = c.player || txt(q(".nick a", post));
    post.classList.add("ftg-sheet-post");
    var raw = el("div", "ftg-ds-raw");
    while (cell.firstChild) raw.appendChild(cell.firstChild);
    cell.innerHTML = sheetHtml(c, t);
    cell.appendChild(raw);
    cell.addEventListener("click", function (e) {
      var b = e.target.closest(".ftg-ds-tabs nav button");
      if (!b) return;
      var k = b.getAttribute("data-k");
      qa(".ftg-ds-tabs nav button", cell).forEach(function (x) { x.classList.toggle("on", x === b); });
      qa(".ftg-ds-pane", cell).forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-k") === k); });
    });
    /* i legami che hanno una scheda diventano link */
    qa("[data-bond]", cell).forEach(function (b) {
      I.d.byName(b.getAttribute("data-bond")).then(function (x) { if (x) b.innerHTML = '<a href="/?t=' + x.t + '">' + esc(x.nome) + "</a>"; });
    });
  }

  /* ---------- prestavolti: tutti i volti dichiarati nelle schede ---------- */
  function facesPage(cell) {
    var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (/#prestavolti/i.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/#prestavolti/gi, "");
    var host = el("section", "ftg-faces", '<p class="ftg-empty">Si raccolgono i volti…</p>');
    cell.appendChild(host);
    I.d.chars().then(function (l) {
      var rows = l.filter(function (c) { return c.volto && !/^da indicare$/i.test(c.volto) && c.status !== "cimitero"; }).sort(function (a, b) { return a.volto.localeCompare(b.volto); });
      host.innerHTML = '<header class="ftg-sec-h"><small class="ftg-kicker">Volti già in uso</small><h2>' + rows.length + (rows.length === 1 ? " volto occupato" : " volti occupati") + '</h2></header><input type="search" class="ftg-faces-f" placeholder="Cerca un volto…" aria-label="Cerca un volto">' +
        '<ol class="ftg-faces-l">' + rows.map(function (c) { return '<li data-n="' + esc(fold(c.volto + " " + c.nome)) + '"><b>' + esc(c.volto) + '</b><span>→ <a href="/?t=' + c.t + '">' + esc(c.nome) + "</a> · " + esc(c.player || "") + "</span></li>"; }).join("") + "</ol>";
      var inp = q(".ftg-faces-f", host);
      inp.addEventListener("input", function () { var v = fold(inp.value); qa(".ftg-faces-l li", host).forEach(function (li) { li.hidden = v && li.getAttribute("data-n").indexOf(v) < 0; }); });
    });
  }

  /* ---------- "Scrivi come": il codice [pg:N] nei post di gioco ---------- */
  function stampPg(ta) {
    if (!ta || !isGame(fid() || param("f"))) return;
    var cur = I.d.current();
    if (!cur || cur === "skip") return;
    var v = ta.value.replace(/^\s*\[pg[:=]\d+\]\s*\n?/i, "");
    ta.value = "[pg:" + cur + "]\n" + v;
  }
  function writeAs() {
    var f = fid() || param("f");
    if (!isGame(f) || !myId()) return;
    qa("textarea[name=Post]").forEach(function (ta) {
      if (ta.getAttribute("data-ftg-who")) { var old = ta.form && q(".ftg-who", ta.form); if (old) return; }
      ta.setAttribute("data-ftg-who", "1");
      var form = ta.form;
      if (!form) return;
      I.d.mine().then(function (list) {
        if (!list.length || q(".ftg-who", form)) return;
        var cur = I.d.current();
        if (!list.some(function (c) { return c.t === cur; })) { cur = list[0].t; I.d.setCurrent(cur); }
        var w = el("div", "ftg-who", '<span>' + ico("compass", 15) + 'Scrivi come</span><select aria-label="Personaggio che scrive">' + list.map(function (c) { return '<option value="' + c.t + '"' + (c.t === cur ? " selected" : "") + ">" + esc(c.nome) + "</option>"; }).join("") + "</select><small>Il nome compare al posto del tuo nel post.</small>");
        var anchor = ta.closest("table, .editor, div") || ta;
        anchor.parentNode.insertBefore(w, anchor);
        q("select", w).addEventListener("change", function (e) { I.d.setCurrent(e.target.value); });
        var fix = function () { stampPg(ta); };
        form.addEventListener("submit", fix, true);
        qa("input[type=submit], button[type=submit], input[name=submit_post], input[name=preview]", form).forEach(function (b) {
          b.addEventListener("mousedown", fix, true);
          b.addEventListener("click", fix, true);
          b.addEventListener("keydown", fix, true);
        });
      });
    });
  }
  /* il codice non deve comparire nemmeno mentre si modifica un post */
  function cleanEditor() {
    qa("textarea[name=Post]").forEach(function (ta) {
      if (PGRE.test(ta.value) && isGame(fid() || param("f"))) {
        var m = ta.value.match(PGRE);
        if (m) I.d.setCurrent(m[1]);
      }
    });
  }
  /* acquisti: titolo precompilato dal Mercato */
  function prefill() {
    var h = decodeURIComponent((location.hash || "").replace(/^#/, ""));
    var m = h.match(/^acquisto=(.+)$/);
    if (!m) return;
    var tt = q("input[name=TopicTitle]");
    if (tt && !tt.value) tt.value = "Acquisti: " + m[1];
  }

  function topic() {
    if (d.body.id !== "topic") return;
    d.body.classList.add("ftg-t-" + (isGame(fid()) ? "game" : SHEETS[fid()] ? "sheets" : "off"));
    var p0 = q(".topic li.post"), c0 = p0 && bodyCell(p0);
    if (c0 && /#compendio:[a-z]+/i.test(c0.textContent || "")) d.body.classList.add("ftg-cp-page");
    topicHead();
    posts();
    var ol = q(".topic ol.List") || q(".topic");
    safe(rolls, "tiri");
    safe(oldTongue, "formule");
    if (ol) new MutationObserver(function () { posts(); rolls(); oldTongue(); }).observe(ol, { childList: true, subtree: false });
    if (isGame(fid())) entryBar(q(".ftg-th"));
    writeAs();
  }
  function sendPage() {
    if (!q("textarea[name=Post]") || d.body.id === "topic") return;
    d.body.classList.add("ftg-send");
    safe(rolls, "tiri");
    cleanEditor();
    writeAs();
    prefill();
  }
  I.topic = topic; I.sendPage = sendPage;

  /* ---------- il compendio: magie, vie della magia, gilde, Emporio dei Premi, negozi ---------- */
  var RAR = ["Comune", "Rara", "Perduta"];
  var RIB = { leggendario: "#c99a2e", epico: "#b8322a", "epico ": "#7b52ab", raro: "#3f6fb0", "non comune": "#4e8a4a", comune: "#8a7a5a", evento: "#c98a3a" };
  var COMPDEF = {
    magie: {
      kicker: "Dagli archivi della biblioteca di gilda", title: "Le magie", ico: "sparkle",
      filters: [["ca", "Categoria"], ["fa", "Famiglia"], ["lv", "Rarità"]],
      key: function (x) { return { ca: x.ca, fa: x.fa, lv: RAR[x.lv] || "Comune" }; },
      sort: function (a, b) { return a.lv - b.lv || a.fa.localeCompare(b.fa) || a.n.localeCompare(b.n); },
      card: function (x) {
        var hk = houseKey(x.via || ""), c = hk ? HOUSES[hk].c : "#b8932f";
        return '<article class="ftg-cp-i ftg-cp-mg ftg-card" style="--c:' + c + '"><span class="ftg-card-num">' + (RAR[x.lv] || "Comune") + '</span><span class="ftg-cp-circle">' + wheelSvg("", 5 + (x.lv || 0)) + "<i>" + ico(x.ic || (hk ? HOUSES[hk].ic : "sparkle"), 20) + "</i></span><header><h3>" + esc(x.n) + '</h3><span class="ftg-cp-it">' + esc(x.fa) + " · " + esc(x.ca) + "</span></header>" +
          '<dl class="ftg-cp-meta"><div><dt>Via</dt><dd>' + esc(hk ? HOUSES[hk].n : x.via || "—") + "</dd></div><div><dt>Azioni</dt><dd>" + esc(x.az || "Incanalare") + "</dd></div><div><dt>Costo</dt><dd>" + esc(x.co || "—") + "</dd></div></dl>" +
          "<p>" + esc(x.ds) + "</p>" + (x.ex ? '<p class="ftg-cp-tags"><b>Incantesimi d’esempio</b>' + x.ex.split(",").map(function (t) { return '<i class="ftg-chip">' + esc(t.trim()) + "</i>"; }).join("") + "</p>" : "") +
          (x.no ? '<p class="ftg-cp-ing"><b>Nel gioco</b> ' + esc(x.no) + "</p>" : "") + "</article>";
      }
    }
  };
  /* l'Emporio dei Premi: una lista con i nastri di rarità */
  function emporioView(host, data) {
    host.innerHTML = (data.intro ? '<p class="ftg-cp-lead">' + esc(data.intro) + "</p>" : "") + '<div class="ftg-emp">' + data.items.map(function (x, i) {
      var r = fold(x.r || "");
      return '<article class="ftg-emp-i r-' + r.replace(/\s+/g, "") + '" style="--rb:' + (x.rc || RIB[r] || "#8a7a5a") + '"><span class="ftg-emp-med">' + (x.img ? '<img src="' + IMGB + esc(x.img) + '.jpg" alt="" loading="lazy">' : ico("trophy", 30)) + '</span><b class="ftg-emp-n">' + (i < 9 ? "0" : "") + (i + 1) + "</b>" +
        '<div class="ftg-emp-b"><h3>' + esc(x.n) + "</h3><p>" + esc(x.ds) + "</p>" + (x.no ? '<p class="ftg-emp-no">' + esc(x.no) + "</p>" : "") + "</div>" +
        '<div class="ftg-emp-r"><span class="ftg-ribbon2">' + esc(x.r) + "</span>" + (x.pt ? "<small>Richiede</small><b>" + ico("star", 13) + esc(x.pt) + " Punti Emporio</b>" : "<small>Disponibilità</small><b>" + esc(x.av || "Limitata") + "</b>") + "</div></article>";
    }).join("") + "</div>" + (data.rules ? '<section class="ftg-cp-g ftg-cp-rules"><header><small class="ftg-kicker">Come funziona</small><h3>Punti Emporio</h3></header>' + data.rules.map(function (r) { return "<p>" + esc(r) + "</p>"; }).join("") + "</section>" : "");
  }
  /* negozi e possedimenti: la griglia con le illustrazioni e i prezzi in Jewel */
  function mercatoView(host, data) {
    var cats = [];
    data.items.forEach(function (x) { if (cats.indexOf(x.ty) < 0) cats.push(x.ty); });
    host.innerHTML = '<p class="ftg-cp-lead">' + esc(data.intro || "") + "</p>" +
      '<div class="ftg-chips ftg-shop-f" data-k="ty"><button class="on" data-v="">Tutto</button>' + cats.map(function (c) { return '<button data-v="' + esc(c) + '">' + esc(c) + "</button>"; }).join("") + "</div>" +
      '<div class="ftg-shops">' + data.items.map(function (x, i) {
        var href = "/?act=Post&CODE=00&f=" + (x.f || S.emporio) + "#acquisto=" + encodeURIComponent(x.n);
        return '<article class="ftg-shop" data-ty="' + esc(x.ty) + '"><span class="ftg-shop-n">' + (i < 9 ? "0" : "") + (i + 1) + '</span><figure class="ftg-shop-ph">' + (x.img ? '<img src="' + IMGB + esc(x.img) + '.jpg" alt="" loading="lazy">' : "") + (x.tag ? '<span class="ftg-shop-tag">' + esc(x.tag) + "</span>" : "") + "</figure>" +
          '<div class="ftg-shop-b"><h3>' + esc(x.n) + '</h3><p class="ftg-jewel">' + ico("gem", 14) + esc(x.p) + " Jewel</p><p>" + esc(x.ds) + '</p><footer><i class="ftg-chip">' + ico(x.ic || "coin", 12) + esc(x.ty) + '</i><a href="' + href + '">Acquista giocando ' + ico("chev", 10) + "</a></footer></div></article>";
      }).join("") + "</div>" + (data.rules ? '<section class="ftg-cp-g ftg-cp-rules"><header><small class="ftg-kicker">Come funziona</small><h3>Jewel e acquisti</h3></header>' + data.rules.map(function (r) { return "<p>" + esc(r) + "</p>"; }).join("") + "</section>" : "");
    host.addEventListener("click", function (e) {
      var b = e.target.closest(".ftg-shop-f button");
      if (!b) return;
      qa("button", b.parentNode).forEach(function (x) { x.classList.toggle("on", x === b); });
      var v = b.getAttribute("data-v");
      qa(".ftg-shop", host).forEach(function (a) { a.hidden = !!v && a.getAttribute("data-ty") !== v; });
    });
  }
  function listView(kind, host, data) {
    var def = COMPDEF[kind];
    var items = data.items.slice().sort(def.sort);
    var keys = items.map(def.key);
    var opts = {};
    def.filters.forEach(function (f) {
      var seen = [];
      keys.forEach(function (k) { if (k[f[0]] && seen.indexOf(k[f[0]]) < 0) seen.push(k[f[0]]); });
      opts[f[0]] = seen;
    });
    host.innerHTML = '<div class="ftg-cp-f"><input type="search" placeholder="Cerca una magia, un incantesimo, un effetto…" aria-label="Cerca">' +
      def.filters.map(function (f) { return '<div class="ftg-chips" data-k="' + f[0] + '"><span>' + f[1] + '</span><button class="on" data-v="">Tutti</button>' + opts[f[0]].map(function (v) { return '<button data-v="' + esc(v) + '">' + esc(v) + "</button>"; }).join("") + "</div>"; }).join("") +
      '<p class="ftg-cp-count"></p></div><div class="ftg-cp-list">' + items.map(function (x, i) { return def.card(x).replace("<article ", '<article data-i="' + i + '" '); }).join("") + "</div>";
    var st = { q: "" }, cards = qa(".ftg-cp-list > article", host);
    var txts = items.map(function (x) { return fold([x.n, x.fa, x.ca, x.via, x.ds, x.ex, x.az, x.no].join(" ")); });
    var apply = function () {
      var n = 0;
      cards.forEach(function (c, i) {
        var k = keys[i], ok = (!st.q || txts[i].indexOf(st.q) > -1);
        def.filters.forEach(function (f) { if (st[f[0]] && k[f[0]] !== st[f[0]]) ok = false; });
        c.hidden = !ok;
        if (ok) n++;
      });
      q(".ftg-cp-count", host).textContent = n + " su " + items.length;
    };
    host.addEventListener("click", function (e) {
      var b = e.target.closest(".ftg-chips button");
      if (!b) return;
      qa("button", b.parentNode).forEach(function (x) { x.classList.toggle("on", x === b); });
      st[b.parentNode.getAttribute("data-k")] = b.getAttribute("data-v");
      apply();
    });
    var inp = q(".ftg-cp-f input", host);
    inp.addEventListener("input", function (e) { st.q = fold(e.target.value); apply(); });
    var hq = (location.hash.match(/#q=([^&]+)/) || [])[1];
    if (hq) { try { hq = decodeURIComponent(hq); } catch (er) {} inp.value = hq; st.q = fold(hq); }
    apply();
  }
  function razzeView(host, data) {
    host.innerHTML = data.groups.map(function (g) {
      return '<section class="ftg-cp-g"><header><small class="ftg-kicker">' + esc(g.k) + "</small><h3>" + esc(g.n) + "</h3>" + (g.intro ? "<p>" + esc(g.intro) + "</p>" : "") + '</header><div class="ftg-cp-list">' +
        g.items.map(function (x) {
          return '<article class="ftg-cp-i"><header><h3>' + esc(x.n) + "</h3>" + (x.w ? '<span class="ftg-cp-it">' + esc(x.w) + "</span>" : "") + (x.lim ? '<em class="ftg-cp-lv">' + esc(x.lim) + "</em>" : "") + "</header><p>" + esc(x.ds) + "</p>" + (x.req ? '<p class="ftg-cp-ing"><b>Nel gioco</b> ' + esc(x.req) + "</p>" : "") + "</article>";
        }).join("") + "</div></section>";
    }).join("");
  }
  function render(kind, cell) {
    var wrap = el("section", "ftg-cp ftg-cp-" + kind);
    var title = { magie: "Le magie", vie: "Le vie della magia", gilde: "Gilde e ordini", emporio: "L’Emporio dei Premi", mercato: "Negozi, possedimenti ed equipaggiamento" }[kind] || kind;
    var kick = { vie: "Otto strade, otto modi di essere mago", gilde: "Chi protegge Fiore, chi lo governa, chi lo minaccia", emporio: "Ricompense speciali per i vostri maghi", mercato: "Si compra con i Jewel guadagnati in missione" }[kind];
    var icon = (COMPS.filter(function (c) { return c[0] === kind; })[0] || [])[2] || "book";
    var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (/#compendio:\w+/i.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/#compendio:\w+/gi, "");
    var intro = el("div", "ftg-cp-intro");
    while (cell.firstChild) intro.appendChild(cell.firstChild);
    var edit = "";
    if (isStaff()) { var post = cell.closest("li.post"), ed = post && q('a[href*="CODE=08"]', post); if (ed) edit = '<a class="ftg-cp-edit" href="' + esc(ed.getAttribute("href")) + '">' + ico("quill", 13) + " Modifica la pagina</a>"; }
    var nav = '<div class="ftg-cp-crumbs"><nav class="ftg-crumbs"><a href="/?f=' + S.manuale + '">Il Manuale del Mago</a><i class="ftg-cr-sep">/</i>Compendio</nav>' + edit + "</div>" +
      '<nav class="ftg-cp-tabs" aria-label="Compendio">' + COMPS.map(function (c) { return '<a href="' + compHref(c[0]) + '"' + (c[0] === kind ? ' class="on" aria-current="page"' : "") + ">" + ico(c[2], 15) + c[1] + "</a>"; }).join("") + "</nav>";
    wrap.innerHTML = nav + '<header class="ftg-cp-h">' + ico(icon, 40, "ftg-cp-ico") + '<small class="ftg-kicker">' + esc((COMPDEF[kind] || {}).kicker || kick || "Dal Manuale del Mago") + "</small><h2>" + esc(title) + "</h2>" + stole("ftg-cp-stole") + "</header>";
    wrap.appendChild(intro);
    var body = el("div", "ftg-cp-body");
    wrap.appendChild(body);
    cell.appendChild(wrap);
    body.innerHTML = '<p class="ftg-empty">Si sfoglia il compendio…</p>';
    needData().then(function (D) {
      var data = D[kind];
      if (!data) { body.innerHTML = '<p class="ftg-empty">Il compendio non è ancora arrivato.</p>'; return; }
      body.innerHTML = "";
      if (COMPDEF[kind]) listView(kind, body, data);
      else if (kind === "mercato") mercatoView(body, data);
      else if (kind === "emporio") emporioView(body, data);
      else if (data.groups) razzeView(body, data);
      d.dispatchEvent(new CustomEvent("rdt:comp"));
    });
  }
  I.comp = { render: render };

  /* =====================================================================
     GLI STRUMENTI
     la barra, i segnalibri, il taccuino con i turni,
     l'archivio (ricerca), il bollettino, il profilo, gli iscritti, la posta
     ===================================================================== */
  ICO.quote = '<path d="M10 7H6.5A2.5 2.5 0 0 0 4 9.5V12h5v5H4M20 7h-3.5A2.5 2.5 0 0 0 14 9.5V12h5v5h-5"/>';
  ICO.trash = '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>';
  ICO.note = '<path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7z"/><path d="M7 3v18M10.5 8h5M10.5 12h5M10.5 16h3M4.5 7h4M4.5 12h4M4.5 17h4"/>';
  ICO.dots = '<circle cx="5.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.5" cy="12" r="1.2"/>';
  ICO.flag = '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>';
  ICO.chat = '<path d="M4 5h16v11H9.5L5 20v-4H4z"/><path d="M8 9h8M8 12h5"/>';
  ICO.up = '<path d="M6 15l6-6 6 6"/>';
  ICO.castle = '<path d="M4 21V10h2.5V7H9v3h1.5V4h3v6H15V7h2.5v3H20v11z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>';
  ICO.mail = '<path d="M3.5 6h17v12h-17z"/><path d="M3.5 6l8.5 7 8.5-7"/>';
  ICO.gear = '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>';
  ICO.out = '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>';

  var X = {};
  function xPool(list, n, fn) {
    var i = 0, out = new Array(list.length);
    function next() {
      if (i >= list.length) return Promise.resolve();
      var k = i++;
      return Promise.resolve().then(function () { return fn(list[k], k); }).then(function (r) { out[k] = r; }, function () {}).then(next);
    }
    var ps = [];
    for (var j = 0; j < Math.min(n, list.length); j++) ps.push(next());
    return Promise.all(ps).then(function () { return out; });
  }
  function xAvatar(src, name, cls) {
    var ini = esc(String(name || "?").trim().charAt(0).toUpperCase());
    return '<span class="ftg-ava' + (cls ? " " + cls : "") + '">' + (src && !/avatar_nn/.test(src) ? '<img src="' + esc(src) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : "<b>" + ini + "</b>") + "</span>";
  }
  function xDay(t) { return t.day.charAt(0).toUpperCase() + t.day.slice(1) + " " + t.n + " " + t.m + " " + t.ne; }

  /* ---------- la barra (al posto del menu di ForumFree) ---------- */
  var XBAR = [
    [/^messenger/i, "stamp", "Posta"],
    [/^discussioni/i, "chat", "Discussioni"],
    [/^notifiche/i, "bell", "Avvisi"],
    [/^amministrazione/i, "crown", "Pannello"],
    [/^moderazione/i, "key", "Moderazione"]
  ];
  var XM = [
    [/invia nuovo messaggio/i, "quill", "Scrivi una lettera"], [/visualizza messaggi/i, "mail", "La tua posta"], [/modifica cartelle/i, "book", "Cartelle"], [/archiviazione/i, "scroll", "Archivio delle lettere"], [/rubrica/i, "users", "Rubrica"], [/blocco note/i, "note", "Appunti"],
    [/discussioni attive/i, "fire", "Discussioni attive"], [/discussioni popolari/i, "star", "Le più lette"], [/^iscrizioni/i, "bell", "Discussioni che segui"], [/centro notifiche/i, "bell", "Centro notifiche"], [/gi\S lette/i, "eye", "Segna tutto come letto"], [/le mie discussioni/i, "quill", "Le mie discussioni"], [/i miei messaggi/i, "scroll", "I miei messaggi"], [/i miei post/i, "chat", "Cronologia dei miei post"], [/newsletter/i, null], [/messaggi del sito/i, "crown", "Messaggi del sito"],
    [/^sito web/i, "gear", "Impostazioni del sito"], [/^grafica/i, "camera", "Grafica"], [/funzioni aggiuntive/i, "star", "Funzioni aggiuntive"],
    [/staff/i, "crown", "Lo staff"], [/online|collegati/i, "eye", "Chi c’è adesso"], [/^utenti$/i, "users", "Utenti"], [/utenti/i, "users", "Gli iscritti"]
  ];
  var XMH = { Posta: "La posta", Discussioni: "Le discussioni", Iscritti: "Gli iscritti", Pannello: "Il pannello", Moderazione: "Moderazione", Altro: "ForumFree" };
  function xMenu(li, label) {
    var ul = q(":scope > ul", li);
    if (!ul) return;
    if (XMH[label] && !q(".ftg-mb-h", ul)) ul.insertAdjacentHTML("afterbegin", '<li class="ftg-mb-h">' + XMH[label] + "</li>");
    qa("li > a", ul).forEach(function (a) {
      if (a.getAttribute("data-x2")) return;
      a.setAttribute("data-x2", "1");
      var t = txt(a);
      for (var i = 0; i < XM.length; i++) if (XM[i][0].test(t)) {
        if (!XM[i][1]) { a.parentNode.classList.add("ftg-mb-hide"); return; }
        a.innerHTML = ico(XM[i][1], 15) + "<span>" + esc(XM[i][2]) + "</span>";
        return;
      }
      a.insertAdjacentHTML("afterbegin", ico("seal", 15));
    });
  }
  function xDeco(li, a, icon, label) {
    li.classList.add("ftg-mb-i");
    xMenu(li, label);
    a.title = label;
    var orig;
    function sync() {
      orig = q(":scope > .ftg-mb-orig", a);
      if (!orig) {
        orig = d.createElement("span");
        orig.className = "ftg-mb-orig";
        a.appendChild(orig);
      }
      if (!q(":scope > .ftg-mb-ico", a)) a.insertAdjacentHTML("afterbegin", '<span class="ftg-mb-ico">' + ico(icon, 16) + '</span><span class="ftg-mb-lab">' + esc(label) + '</span><i class="ftg-mb-n"></i>');
      Array.prototype.slice.call(a.childNodes).forEach(function (n) {
        if (n === orig || (n.classList && /ftg-mb-(ico|lab|n)\b/.test(n.className))) return;
        orig.appendChild(n);
      });
      var m = (orig.textContent.match(/\d+/) || [])[0], nb = q(":scope > .ftg-mb-n", a);
      if (nb) nb.textContent = m && +m > 0 ? (+m > 99 ? "99+" : m) : "";
      li.classList.toggle("has-n", !!(m && +m > 0));
    }
    sync();
    var mo = new MutationObserver(function () { mo.disconnect(); sync(); mo.observe(a, { childList: true, characterData: true, subtree: true }); });
    mo.observe(a, { childList: true, characterData: true, subtree: true });
  }
  function xMine(li) {
    var ul = q(":scope > ul", li);
    if (!ul) return;
    qa(":scope > li > a", ul).forEach(function (a) {
      var k = fold(txt(a)), n = /esci/.test(k) ? "out" : /notifiche dagli/.test(k) ? "bell" : /avatar|album|upload/.test(k) ? "eye" : /firma/.test(k) ? "quill" : /password/.test(k) ? "key" : /impostazioni|opzioni/.test(k) ? "gear" : "seal";
      a.insertAdjacentHTML("afterbegin", ico(n, 14));
    });
    I.d.mine().then(function (l) {
      if (!l.length) return;
      ul.insertAdjacentHTML("afterbegin", '<li class="ftg-mb-h">I tuoi personaggi</li>' + l.slice(0, 8).map(function (c) {
        return '<li class="ftg-mb-pg"><a href="/?t=' + c.t + '">' + xAvatar(c.ritratto, c.nome, "is-s") + esc(c.nome) + "</a></li>";
      }).join("") + '<li class="ftg-mb-h">Il tuo account</li>');
    });
  }
  function xBar() {
    var mw = q(".menuwrap");
    if (!mw || mw.getAttribute("data-ftg2")) return;
    mw.setAttribute("data-ftg2", "1");
    if (mw.parentNode && mw.parentNode !== d.body) mw.parentNode.classList.add("ftg-barwrap");
    var dt = q(".ftg-mb-date", mw);
    if (dt) {
      var t = icDate(), mo = moon(t.d);
      dt.innerHTML = '<a class="ftg-mb-seal" href="/" title="Fairy Tail GDR">' + ico("sparkle", 18) + '</a><span class="ftg-mb-dates"><b>' + esc(xDay(t)) + "</b><small>" + moonSvg(mo.frac, 12) + esc(mo.name) + ' · <span class="ftg-mb-clock" title="Ora a Magnolia"></span> a Magnolia</small></span>';
      dt.insertAdjacentHTML("afterend", '<button type="button" class="ftg-mb-find" data-x="find">' + ico("search", 15) + '<span>Cerca: maghi, magie, luoghi…</span><kbd>/</kbd></button>');
      var ck = q(".ftg-mb-clock", dt);
      var tick = function () { try { ck.textContent = "ore " + new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" }); } catch (e) {} };
      tick();
      setInterval(tick, 20000);
    }
    qa(":scope > ul > li", mw).forEach(function (li) {
      var a = li.firstElementChild;
      if (!a) return;
      var lab = txt(a), subs = qa(":scope > ul a", li).map(txt).join("|");
      if (/(^|\s)user\d+/.test(a.className || "")) {
        li.classList.add("ftg-mb-me");
        a.insertAdjacentHTML("beforeend", ico("chev", 11));
        xMine(li);
        return;
      }
      if (li.classList.contains("icon")) {
        if (/rss/.test(li.className) || q(".search, form", li)) li.classList.add("ftg-mb-off");
        else if (/preferiti|crea il tuo/i.test(subs)) xDeco(li, a, "dots", "Altro");
        else if (/utenti|staff|online/i.test(subs)) xDeco(li, a, "users", "Iscritti");
        else li.classList.add("ftg-mb-off");
        return;
      }
      for (var i = 0; i < XBAR.length; i++) if (XBAR[i][0].test(lab)) { xDeco(li, a, XBAR[i][1], XBAR[i][2]); return; }
    });
  }

  d.addEventListener("keydown", function (e) {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target;
    if (t && (/^(input|textarea|select)$/i.test(t.tagName) || t.isContentEditable)) return;
    e.preventDefault();
    xFind();
  });

  /* ---------- i segnalibri: le linguette sul bordo del taccuino ---------- */
  function xRail() {
    if (q(".ftg-rail") || !q("#ftg-mast")) return;
    var f = fid(), cp = d.body.classList.contains("ftg-cp-page");
    function inS(x) { return !!f && (f === x || PARENT[f] === x); }
    var area = areaOf(f) || (PARENT[f] ? areaOf(PARENT[f]) : "");
    var items = [
      ["/", ico("home", 17), "La gilda", d.body.id === "board"],
      ["/?f=" + S.bacheca, ico("scroll", 17), "Bacheca", inS(S.bacheca)],
      ["/?f=" + S.manuale, ico("book", 17), "Il Manuale del Mago", inS(S.manuale) && !cp],
      [compHref("magie"), ico("sparkle", 17), "Il Compendio", cp],
      ["/?f=" + S.schedario, ico("stamp", 17), "Il Registro", inS(S.schedario) || [S.approvate, S.revisione].indexOf(f) > -1],
      ["/?f=" + S.cercasi, ico("users", 17), "Squadre e legami", CERCASI.indexOf(f) > -1],
      "La mappa"
    ].concat(Object.keys(TREE).map(function (a) {
      return ["/?f=" + TREE[a][0][0], '<b class="ftg-rl-num">' + AREAS[a].num + "</b>", AREAS[a].n, area === a];
    })).concat(["Fuori", ["/?f=" + S.chiacchiere, ico("fire", 17), "Fuori dal gioco", [S.chiacchiere, S.giochi, S.alleanze, S.concluse, S.presentazioni].indexOf(f) > -1]]);
    var nav = el("nav", "ftg-rail");
    nav.setAttribute("aria-label", "Segnalibri");
    nav.innerHTML = '<div class="ftg-rl-list">' + items.map(function (r) {
      if (typeof r === "string") return '<span class="ftg-rl-g">' + r + "</span>";
      return '<a class="ftg-rl-i' + (r[3] ? " on" : "") + '" href="' + r[0] + '"' + (r[3] ? ' aria-current="page"' : "") + '><span class="ftg-rl-lab">' + esc(r[2]) + '</span><span class="ftg-rl-tab">' + r[1] + "</span></a>";
    }).join("") + '</div><div class="ftg-rl-list ftg-rl-foot">' +
      (myId() ? '<button type="button" class="ftg-rl-i" data-x="nb"><span class="ftg-rl-lab">Il taccuino</span><span class="ftg-rl-tab">' + ico("note", 17) + '<i class="ftg-rl-n"></i></span></button>' : "") +
      '<button type="button" class="ftg-rl-i" data-x="find"><span class="ftg-rl-lab">Archivio</span><span class="ftg-rl-tab">' + ico("search", 17) + "</span></button>" +
      '<button type="button" class="ftg-rl-i ftg-theme"><span class="ftg-rl-lab"><b>' + (isLumos() ? "Notte" : "Giorno") + '</b></span><span class="ftg-rl-tab">' + ico("moon", 16, "is-moon") + ico("sun", 16, "is-sun") + "</span></button>" +
      '<button type="button" class="ftg-rl-i" data-x="up"><span class="ftg-rl-lab">Torna su</span><span class="ftg-rl-tab">' + ico("up", 17) + "</span></button></div>";
    d.body.appendChild(nav);
    H.classList.add("ftg-has-rail");
    if (myId()) idle(function () {
      xTurns().then(function (r) {
        var n = r.next.length, b = q(".ftg-rl-n", nav);
        if (b) b.textContent = n ? String(n) : "";
        nav.classList.toggle("has-turn", n > 0);
      });
    }, 3000);
  }

  /* ---------- finestre: taccuino e archivio ---------- */
  function xLayer(cls, html) {
    xClose();
    var o = el("div", "ftg-layer " + cls, '<div class="ftg-layer-bg" data-x="close"></div><div class="ftg-layer-box" role="dialog" aria-modal="true">' + html + "</div>");
    d.body.appendChild(o);
    H.classList.add("ftg-layer-on");
    requestAnimationFrame(function () { requestAnimationFrame(function () { o.classList.add("on"); }); });
    return o;
  }
  function xClose() {
    qa(".ftg-layer").forEach(function (o) { o.parentNode.removeChild(o); });
    H.classList.remove("ftg-layer-on");
  }
  d.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && q(".ftg-layer")) xClose();
  });
  d.addEventListener("click", function (e) {
    var b = e.target.closest("[data-x]");
    if (!b) return;
    var x = b.getAttribute("data-x");
    if (x === "close") xClose();
    else if (x === "nb") xNotebook();
    else if (x === "find") xFind();
    else if (x === "up") scrollTo({ top: 0, behavior: "smooth" });
    else return;
    e.preventDefault();
  });

  /* ---------- i turni: chi ha scritto, in che ordine, a chi tocca ---------- */
  function xThreads(f) {
    return api("/api.php?f=" + f).then(function (j) {
      return (j.threads || []).map(function (t) {
        var i = t.info || {};
        return { t: String(t.id), title: unHtml(t.title || ""), desc: unHtml(t.desc || ""), f: String(f), last: Date.parse(i.last && i.last.date) || 0, lastBy: (i.last && i.last.name) || "", status: i.status || "", pinned: +i.pinned || 0 };
      });
    }).catch(function () { return []; });
  }
  function xTopics(fids, key) {
    var hit = ls(key);
    if (hit && hit.list && Date.now() - hit.at < 10 * 60e3) return Promise.resolve(hit.list);
    if (X[key]) return X[key];
    X[key] = xPool(fids, 6, xThreads).then(function (r) {
      var list = [];
      r.forEach(function (x) { if (x) list = list.concat(x); });
      ls(key, { at: Date.now(), list: list });
      X[key] = null;
      return list;
    });
    return X[key];
  }
  function xGameTopics() { return xTopics(Object.keys(PLACES), "tp-game"); }
  function xAllTopics() { return xTopics(Object.keys(NAMES), "tp-all"); }
  function xByT() {
    return I.d.chars().then(function (l) { var m = {}; l.forEach(function (c) { m[c.t] = c; }); return m; });
  }
  function xTurn(tp, byT) {
    return api("/api.php?t=" + tp.t).then(function (j) {
      var msgs = j.messages || [], pages = (j.info && j.info.pages) || 1;
      var more = pages > 1 ? api("/api.php?t=" + tp.t + "&st=" + (pages - 1) * 30).then(function (k) { return k.messages || []; }).catch(function () { return []; }) : Promise.resolve([]);
      return more.then(function (m2) {
        var seen = {}, order = [], names = {}, pics = {}, last = null;
        msgs.concat(m2).forEach(function (m) {
          if (seen[m.id]) return;
          seen[m.id] = 1;
          var c = String(m.content || "").match(/\[pg:(\d+)\]/i), u = m.user || {};
          var k = c ? "pg:" + c[1] : "m:" + u.id, pc = c && byT[c[1]];
          names[k] = pc ? pc.nome : (u.nickname || "");
          pics[k] = pc ? pc.ritratto : (u.avatar || "");
          if (order.indexOf(k) < 0) order.push(k);
          last = k;
        });
        return { order: order, names: names, pics: pics, last: last, next: order.length > 1 ? order[(order.indexOf(last) + 1) % order.length] : null };
      });
    }).catch(function () { return null; });
  }
  function xTurns(force) {
    var me = myId();
    if (!me) return Promise.resolve({ next: [], wait: [] });
    var hit = ls("turns");
    if (!force && hit && hit.me === me && Date.now() - hit.at < 10 * 60e3) return Promise.resolve(hit);
    if (X.turns) return X.turns;
    X.turns = Promise.all([I.d.mine(), xGameTopics(), xByT()]).then(function (r) {
      var keys = {};
      r[0].forEach(function (c) { keys["pg:" + c.t] = 1; });
      keys["m:" + me] = 1;
      var cand = r[1].filter(function (tp) { return tp.status !== "closed" && Date.now() - tp.last < 150 * 864e5; }).sort(function (a, b) { return b.last - a.last; }).slice(0, 40);
      return xPool(cand, 5, function (tp) { return xTurn(tp, r[2]); }).then(function (res) {
        var out = { me: me, at: Date.now(), next: [], wait: [] };
        res.forEach(function (tr, i) {
          if (!tr || !tr.order.some(function (k) { return keys[k]; })) return;
          var tp = cand[i];
          var row = { t: tp.t, title: tp.title, f: tp.f, last: tp.last, lastName: tr.names[tr.last] || "", nextName: tr.names[tr.next] || "", nextPic: tr.pics[tr.next] || "", n: tr.order.length };
          if (tr.next && keys[tr.next]) out.next.push(row);
          else out.wait.push(row);
        });
        ls("turns", out);
        X.turns = null;
        return out;
      });
    }).catch(function () { X.turns = null; return { next: [], wait: [] }; });
    return X.turns;
  }
  function xTurnRow(r, mine) {
    return '<a class="ftg-nb-row' + (mine ? " is-mine" : "") + '" href="/?t=' + r.t + '&view=getlastpost">' + xAvatar(r.nextPic, r.nextName, "is-s") +
      "<span><b>" + esc(r.title) + "</b><small>" + esc(NAMES[r.f] || "") + " · ultimo: " + esc(r.lastName || "—") + " · " + esc(ago(r.last)) + "</small>" +
      '<em>' + (mine ? "Tocca a " + esc(r.nextName || "te") : r.n < 2 ? "Aspetta un compagno di scena" : "Tocca a " + esc(r.nextName || "qualcun altro")) + "</em></span></a>";
  }
  /* il giro nella discussione di gioco */
  function xTopicTurn() {
    var t = tid(), f = fid();
    if (!t || !isGame(f) || q(".ftg-turn")) return;
    var anchor = q(".ftg-entry") || q(".ftg-th");
    if (!anchor) return;
    var bar = el("div", "ftg-turn", '<span class="ftg-turn-k">' + ico("flag", 14) + "Il giro</span><span class=\"ftg-turn-o\">Si contano i turni…</span>");
    anchor.parentNode.insertBefore(bar, anchor.nextSibling);
    xByT().then(function (byT) { return xTurn({ t: t }, byT); }).then(function (tr) {
      if (!tr || !tr.order.length) { bar.parentNode.removeChild(bar); return; }
      q(".ftg-turn-o", bar).innerHTML = tr.order.map(function (k) {
        return '<span class="ftg-turn-p' + (k === tr.next ? " is-next" : "") + (k === tr.last ? " is-last" : "") + '">' + xAvatar(tr.pics[k], tr.names[k], "is-s") + esc(tr.names[k] || "?") + "</span>";
      }).join('<i class="ftg-turn-sep">' + ico("arrow", 12) + "</i>") +
        '<span class="ftg-turn-now">' + (tr.next ? "Tocca a <b>" + esc(tr.names[tr.next]) + "</b>" : "Si aspetta un compagno di scena") + "</span>";
    });
  }

  /* ---------- il taccuino ---------- */
  function xNotebook() {
    var t = icDate();
    var o = xLayer("ftg-nb", '<header class="ftg-nb-h"><small class="ftg-kicker">' + esc(xDay(t)) + '</small><h2>Il taccuino</h2><p>Le tue giocate, i turni e i tuoi personaggi.</p><button type="button" class="ftg-layer-x" data-x="close" aria-label="Chiudi">' + ico("x", 18) + "</button></header>" +
      '<div class="ftg-nb-body"><section class="ftg-nb-s"><h3>' + ico("flag", 15) + 'Tocca a te</h3><div class="ftg-nb-turn"><p class="ftg-empty">Si contano i turni…</p></div></section>' +
      '<section class="ftg-nb-s"><h3>' + ico("hourglass", 15) + 'In attesa degli altri</h3><div class="ftg-nb-wait"></div></section>' +
      '<section class="ftg-nb-s"><h3>' + ico("seal", 15) + 'I tuoi personaggi</h3><div class="ftg-nb-pgs"></div></section>' +
      '<nav class="ftg-nb-links"><a href="/?act=Post&CODE=00&f=' + S.revisione + '">' + ico("quill", 14) + "Consegna una scheda</a>" + (I.MODELLO ? '<a href="/?t=' + I.MODELLO + '">' + ico("scroll", 14) + "Il modello</a>" : "") + '<a href="/?f=' + S.prestavolti + '">' + ico("mask", 14) + "Prestavolti</a>" + '<a href="/?f=' + S.cercasi + '">' + ico("users", 14) + "Squadre e legami</a></nav></div>");
    I.d.mine().then(function (l) {
      q(".ftg-nb-pgs", o).innerHTML = l.length ? l.map(function (c) {
        return '<a class="ftg-nb-pg" href="/?t=' + c.t + '">' + xAvatar(c.ritratto, c.nome) + "<span><b>" + esc(c.nome) + "</b><small>" + esc(I.d.subOf(c)) + "</small></span></a>";
      }).join("") : '<p class="ftg-empty">Nessuna scheda approvata, per ora. Il modello è qui sotto.</p>';
    });
    xTurns().then(function (r) {
      q(".ftg-nb-turn", o).innerHTML = r.next.length ? r.next.map(function (x) { return xTurnRow(x, true); }).join("") : '<p class="ftg-empty">Nessuna giocata ti aspetta. Un buon momento per aprirne una.</p>';
      q(".ftg-nb-wait", o).innerHTML = r.wait.length ? r.wait.map(function (x) { return xTurnRow(x, false); }).join("") : '<p class="ftg-empty">Niente in sospeso.</p>';
    });
  }

  /* ---------- l'archivio: la ricerca nel taccuino ---------- */
  function xFindPool() {
    if (X.pool) return X.pool;
    X.pool = needData().then(xFindPool2);
    return X.pool;
  }
  function xFindPool2(D) {
    var items = [];
    [["magie", "Magie"]].forEach(function (k) {
      ((D[k[0]] || {}).items || []).forEach(function (x) {
        var sub = [x.fa, x.ca, x.ty].filter(function (v) { return v && typeof v === "string"; }).slice(0, 2).join(" · ");
        items.push({ g: "Compendio", n: x.n, s: k[1] + (sub ? " · " + sub : ""), h: compHref(k[0]) + "#q=" + encodeURIComponent(x.n), k: fold([x.n, x.it, x.en, x.ds, x.d].join(" ")) });
      });
    });
    ((D.mercato || {}).shops || []).forEach(function (s) {
      var nm = s.n || s.name || "";
      if (nm) items.push({ g: "Compendio", n: nm, s: "Negozi e possedimenti", h: compHref("mercato"), k: fold(nm + " " + (s.d || s.ds || "")) });
    });
    [["vie", "Vie della magia"], ["gilde", "Gilde e ordini"]].forEach(function (k) {
      ((D[k[0]] || {}).groups || []).forEach(function (g) { (g.items || []).forEach(function (x) { items.push({ g: "Compendio", n: x.n, s: k[1] + (x.w ? " · " + x.w : ""), h: compHref(k[0]) + "#q=" + encodeURIComponent(x.n), k: fold([x.n, x.w, x.ds].join(" ")) }); }); });
    });
    Object.keys(NAMES).forEach(function (f) {
      items.push({ g: "Luoghi e sezioni", n: NAMES[f], s: isGame(f) ? ((AREAS[areaOf(f)] || {}).n || "Luogo di gioco") : "Fuori dal gioco", h: "/?f=" + f, k: fold(NAMES[f]) });
    });
    return Promise.all([I.d.chars().catch(function () { return []; }), xAllTopics().catch(function () { return []; })]).then(function (r) {
      r[0].forEach(function (c) {
        items.push({ g: "Personaggi", n: c.nome, s: [I.d.subOf(c), I.d.statusLabel(c.status)].filter(Boolean).join(" · "), h: "/?t=" + c.t, img: c.ritratto || "", k: fold([c.nome, c.alias, c.vocazione, c.fazione, c.squadra, c.magia, c.nazione, c.occupazione, c.volto, c.player].join(" ")) });
      });
      r[1].forEach(function (t) {
        items.push({ g: "Discussioni", n: t.title, s: (NAMES[t.f] || "") + (t.desc ? " · " + t.desc : ""), h: "/?t=" + t.t, k: fold(t.title + " " + t.desc) });
      });
      return items;
    });
  }
  function xMark(s, qy) {
    var f = fold(s), i = qy ? f.indexOf(qy) : -1;
    if (i < 0) return esc(s);
    return esc(s.slice(0, i)) + "<mark>" + esc(s.slice(i, i + qy.length)) + "</mark>" + esc(s.slice(i + qy.length));
  }
  function xFind(pre) {
    var o = xLayer("ftg-fd", '<header class="ftg-fd-h"><small class="ftg-kicker">L’archivio della gilda</small><label class="ftg-fd-in">' + ico("search", 20) + '<input type="search" autocomplete="off" placeholder="Un mago, una magia, una città…" aria-label="Cerca"></label><button type="button" class="ftg-layer-x" data-x="close" aria-label="Chiudi">' + ico("x", 18) + '</button></header><div class="ftg-fd-r"><p class="ftg-fd-tip">Personaggi, compendio, luoghi e discussioni: basta qualche lettera.</p></div>');
    var inp = q("input", o), res = q(".ftg-fd-r", o), timer = 0;
    var ORDER = ["Personaggi", "Discussioni", "Compendio", "Luoghi e sezioni"];
    function run() {
      var qy = fold(inp.value);
      if (qy.length < 2) { res.innerHTML = '<p class="ftg-fd-tip">Personaggi, compendio, luoghi e discussioni: basta qualche lettera.</p>'; return; }
      res.innerHTML = '<p class="ftg-fd-tip">Si sfogliano gli archivi…</p>';
      xFindPool().then(function (items) {
        if (fold(inp.value) !== qy) return;
        var words = qy.split(/\s+/), by = {};
        items.forEach(function (x) {
          if (!words.every(function (w) { return x.k.indexOf(w) > -1; })) return;
          x.sc = fold(x.n).indexOf(words[0]) === 0 ? 0 : fold(x.n).indexOf(words[0]) > -1 ? 1 : 2;
          (by[x.g] = by[x.g] || []).push(x);
        });
        var html = ORDER.filter(function (g) { return by[g]; }).map(function (g) {
          var l = by[g].sort(function (a, b) { return a.sc - b.sc || a.n.localeCompare(b.n); });
          return '<section class="ftg-fd-g"><h3>' + g + " <small>" + l.length + "</small></h3>" + l.slice(0, 7).map(function (x) {
            return '<a class="ftg-fd-i" href="' + x.h + '">' + (g === "Personaggi" ? xAvatar(x.img, x.n, "is-s") : "") + "<span><b>" + xMark(x.n, words[0]) + "</b><small>" + esc(x.s) + "</small></span>" + ico("arrow", 14) + "</a>";
          }).join("") + "</section>";
        }).join("");
        res.innerHTML = html || '<p class="ftg-fd-tip">Nessuna traccia negli archivi. Prova con un’altra parola.</p>';
      });
    }
    inp.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(run, 140); });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { var a = q(".ftg-fd-i", res); if (a) location.href = a.getAttribute("href"); }
    });
    setTimeout(function () { inp.focus(); }, 60);
    xFindPool();
    if (pre) { inp.value = pre; run(); }
  }
  function xFindHook() {
    qa("form.ftg-find").forEach(function (f) {
      if (f.getAttribute("data-x2")) return;
      f.setAttribute("data-x2", "1");
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var i = q("input[type=search]", f);
        xFind(i ? i.value : "");
        if (i) i.value = "";
      });
    });
    /* nel compendio: #q=nome apre la voce cercata */
    var m = location.hash.match(/^#q=(.+)/);
    if (m) d.addEventListener("ftg:comp", function () {
      var inp = q(".ftg-cp-f input");
      if (inp) {
        inp.value = decodeURIComponent(m[1]);
        inp.dispatchEvent(new Event("input", { bubbles: true }));
        var w = q(".ftg-cp-f");
        if (w) setTimeout(function () { w.scrollIntoView({ block: "start" }); scrollBy(0, -90); }, 200);
      }
    }, { once: true });
  }

  /* ---------- il bollettino (al posto delle statistiche di ForumFree) ---------- */
  function xMembers() {
    var hit = ls("mem");
    if (hit && hit.at > Date.now() - 15 * 60e3) return Promise.resolve(hit.users);
    return getDoc("/?act=Members&max_results=100&sort_key=posts&sort_order=desc").then(function (doc) {
      var ids = qa(".members .big_list > li", doc).map(function (li) { return (li.className.match(/box_m(\d+)/) || [])[1]; }).filter(Boolean).slice(0, 120);
      var chunks = [];
      for (var i = 0; i < ids.length; i += 40) chunks.push(ids.slice(i, i + 40));
      return Promise.all(chunks.map(function (c) { return api("/api.php?mid=" + c.join(",")).catch(function () { return {}; }); }));
    }).then(function (res) {
      var users = [];
      res.forEach(function (o) {
        Object.keys(o || {}).forEach(function (k) {
          var u = o[k];
          if (/^m\d+$/.test(k) && u && u.id && !+u.banned) users.push({ id: String(u.id), nick: u.nickname, ava: u.avatar || "", grp: (u.group && u.group.name) || "", cls: (u.group && u.group["class"]) || "", act: Date.parse(u.lastActivity || u.lastVisit) || 0, on: /online/i.test(u.status || ""), reg: Date.parse(u.registration) || 0, msg: u.messages || 0 });
        });
      });
      ls("mem", { at: Date.now(), users: users });
      return users;
    }).catch(function () { return []; });
  }
  function xPerson(u, sub) {
    return '<a class="ftg-bul-p" href="/?act=Profile&MID=' + esc(u.id) + '">' + xAvatar(u.ava, u.nick) + "<span><b>" + esc(u.nick) + "</b><small>" + esc(sub || u.grp || "") + "</small></span></a>";
  }
  function xMedal(u, sub) {
    return '<a class="ftg-bul-m" href="/?act=Profile&MID=' + esc(u.id) + '" title="' + esc(u.nick + (sub ? " · " + sub : "")) + '">' + xAvatar(u.ava, u.nick) + "<b>" + esc(u.nick) + "</b>" + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</a>";
  }
  function xBulletin() {
    if (d.body.id !== "board" || q(".ftg-bul")) return;
    var top = q("li.skin_tbl.top"), bot = q("li.skin_tbl.bottom");
    if (!top && !bot) return;
    var on = top ? qa("ol.users > li > a", top).map(function (a) { return { id: ((a.getAttribute("href") || "").match(/MID=(\d+)/i) || [])[1] || "", nick: txt(a), ava: "" }; }) : [];
    function num(sel) { var e = top ? q(sel + " b", top) : null; return e ? txt(e) : "0"; }
    var st = bot ? txt(q(".zz", bot) || bot) : "";
    function grab(re) { var m = st.match(re); return m ? m[1] : "—"; }
    var rec = st.match(/stato di\s*(\d+)\s*il\s*([\d/]+)/i), lastA = bot ? q(".lastreg a", bot) : null, topA = bot ? q("#top a", bot) : null;
    var legend = top ? qa("dl.groups a", top).map(txt).filter(Boolean) : [];
    if (!legend.length && top) { var dd = q("dl.groups dd", top); if (dd) legend = txt(dd).split(/[\],]+/).map(function (x) { return x.trim(); }).filter(Boolean); }
    var nums = [[grab(/([\d.]+)\s*messaggi/i), "messaggi"], [grab(/([\d.]+)\s*discussioni/i), "discussioni"], [grab(/([\d.]+)\s*utenti/i), "iscritti"], [grab(/([\d.]+)\s*visite totali/i), "visite"], [grab(/([\d.]+)\s*visite mensili/i), "questo mese"]];
    var sec = el("section", "ftg-bul");
    sec.innerHTML = '<header class="ftg-sec-h"><small class="ftg-kicker">Ultima pagina</small><h2>Il bollettino</h2><p>Chi c’è adesso, chi è passato di qui, chi è appena arrivato, e i numeri della gilda.</p></header>' +
      '<div class="ftg-bul-band">' + nums.map(function (n) { return "<div><b>" + esc(n[0]) + "</b><span>" + n[1] + "</span></div>"; }).join('<i aria-hidden="true">·</i>') + "</div>" +
      '<p class="ftg-bul-rec">' + (rec ? "Record di presenze: <b>" + esc(rec[1]) + "</b> il " + esc(rec[2]) : "") + (topA ? (rec ? " · " : "") + 'Top Forum: <a href="' + esc(topA.href) + '" target="_blank" rel="nofollow">' + esc(txt(q("b", topA) || topA)) + "</a>" : "") + "</p>" +
      '<div class="ftg-bul-g4">' +
      '<article class="ftg-bul-c"><h3><i class="ftg-bul-dot"></i>In gilda adesso<small>' + on.length + '</small></h3><div class="ftg-bul-meds" data-now>' + (on.length ? on.map(function (u) { return xMedal(u, "qui ora"); }).join("") : '<p class="ftg-empty">La sala è vuota. Solo il fuoco nel camino.</p>') + "</div>" +
      '<p class="ftg-bul-sub">' + esc(num(".online_guests")) + " visitatori · " + esc(num(".online_anon")) + ' in incognito · <a href="/?act=Online">chi c’è e dove</a></p></article>' +
      '<article class="ftg-bul-c"><h3>' + ico("hourglass", 15) + 'Passati di qui<small>7 giorni</small></h3><div class="ftg-bul-ppl" data-week><p class="ftg-empty">Si leggono le firme sul registro…</p></div></article>' +
      '<article class="ftg-bul-c ftg-bul-newc"><h3>' + ico("seal", 15) + 'Ultima scheda approvata</h3><div data-newpg><p class="ftg-empty">Si cerca il sigillo più fresco…</p></div>' +
      (lastA ? '<p class="ftg-bul-sub">Ultimo arrivato: <a href="' + esc(lastA.getAttribute("href")) + '">' + esc(txt(lastA)) + "</a></p>" : "") + "</article>" +
      '<article class="ftg-bul-c"><h3>' + ico("rune", 15) + 'Le vie della magia</h3><div class="ftg-bul-houses" data-houses></div><h3>' + ico("crown", 15) + 'Lo staff</h3><div class="ftg-bul-meds is-staff" data-staff></div>' +
      (legend.length ? '<p class="ftg-bul-leg">' + legend.map(function (g) { return "<span>" + esc(g) + "</span>"; }).join("") + "</p>" : "") + "</article></div>";
    var anc = top || bot;
    while (anc.parentNode && anc.parentNode !== d.body && !(anc.parentNode.classList && anc.parentNode.classList.contains("container"))) anc = anc.parentNode;
    anc.parentNode.insertBefore(sec, anc.nextSibling);
    [top, bot].forEach(function (b) { if (b) b.classList.add("ftg-ff-off"); });
    I.d.chars().then(function (l) {
      var live = l.filter(function (c) { return c.status === "approvata" || c.status === "png"; });
      var by = {}, max = 1;
      live.forEach(function (c) { var k = houseKey(c.vocazione); if (k) by[k] = (by[k] || 0) + 1; });
      var rows = Object.keys(HOUSES).map(function (k) { return [HOUSES[k].n, by[k] || 0, k]; });
      rows.forEach(function (r) { if (r[1] > max) max = r[1]; });
      q("[data-houses]", sec).innerHTML = rows.map(function (r) { return '<div class="ftg-bul-h h-' + r[2] + '"><span>' + esc(r[0]) + '</span><i><em style="width:' + Math.round(r[1] / max * 100) + '%"></em></i><b>' + r[1] + "</b></div>"; }).join("");
      var nw = l.filter(function (c) { return c.status === "approvata"; }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); })[0];
      q("[data-newpg]", sec).innerHTML = nw ? '<a class="ftg-bul-pg" href="/?t=' + nw.t + '">' + (nw.ritratto ? photo(nw.ritratto, "ftg-ph-portrait", nw.nome) : '<span class="ftg-mono">' + esc(nw.nome.charAt(0)) + "</span>") + "<span><b>" + esc(nw.nome) + "</b><small>" + esc(I.d.subOf(nw)) + "</small><em>interpretato da " + esc(nw.player || "—") + "</em></span></a>" : '<p class="ftg-empty">Nessuna licenza nuova, per ora.</p>';
    });
    xMembers().then(function (users) {
      var byId = {};
      users.forEach(function (u) { byId[u.id] = u; });
      var now = q("[data-now]", sec);
      if (on.length) now.innerHTML = on.map(function (u) { var x = byId[u.id] || u; return xMedal(x, "qui ora"); }).join("");
      var week = users.filter(function (u) { return u.on || Date.now() - u.act < 7 * 864e5; }).sort(function (a, b) { return b.act - a.act; });
      q("[data-week]", sec).innerHTML = week.length ? week.slice(0, 12).map(function (u) { return xPerson(u, u.on ? "qui ora" : ago(u.act)); }).join("") : '<p class="ftg-empty">Nessuno, questa settimana.</p>';
      var staff = users.filter(function (u) { return /staff|ammin|moder|admin/i.test(u.grp); });
      q("[data-staff]", sec).innerHTML = staff.length ? staff.map(function (u) { return xMedal(u, u.grp); }).join("") : '<p class="ftg-empty">Lo staff è in missione.</p>';
    });
  }

  /* ---------- l'indice (al posto delle categorie di ForumFree) ---------- */
  function xIndex() {
    if (d.body.id !== "board" || q(".ftg-idx")) return;
    var board = q(".board");
    if (!board) return;
    var cats = qa(":scope > li.skin_tbl", board).filter(function (li) { return !li.classList.contains("ftg-cat-game") && q(".big_list > li", li); });
    if (!cats.length) return;
    var page = 1;
    var html = cats.map(function (cat) {
      var rows = qa(".big_list > li", cat).map(function (r) {
        var a = q(".bb h3 a", r);
        if (!a) return "";
        var f = ((a.getAttribute("href") || "").match(/f=(\d+)/) || [])[1] || "";
        var desc = txt(q(".desc", r)), subs = qa(".subs dd a", r), off = OFF[f];
        var tp = txt(q(".topics em", r)) || "0", rp = txt(q(".replies em", r)) || "0";
        var lw = q(".zz .where a", r), lu = q(".zz .who a", r), lt = txt(q(".zz .when", r)).replace(/,.*$/, "");
        var unread = /(^|\s)on(\s|$)/.test(r.className);
        page++;
        return '<article class="ftg-idx-r' + (unread ? " is-new" : "") + '">' +
          '<a class="ftg-idx-ph" href="/?f=' + f + '">' + (off ? photo(off[0], "", NAMES[f] || txt(a)) : "") + '<span class="ftg-idx-pg">pag. ' + roman(page) + "</span></a>" +
          '<div class="ftg-idx-b"><h4><a href="/?f=' + f + '">' + esc(txt(a)) + "</a>" + (unread ? '<i class="ftg-idx-new">Novità</i>' : "") + "</h4>" +
          (off ? '<p class="ftg-idx-line">' + esc(off[1]) + "</p>" : "") + (desc ? '<p class="ftg-idx-desc">' + esc(desc) + "</p>" : "") +
          (subs.length ? '<p class="ftg-idx-subs">' + subs.map(function (x) { return '<a href="' + esc(x.getAttribute("href")) + '">' + esc(txt(x)) + "</a>"; }).join("") + "</p>" : "") +
          '<footer class="ftg-idx-f"><span><b>' + esc(tp) + "</b> discussioni</span><span><b>" + esc(rp) + "</b> risposte</span>" +
          (lw ? '<span class="ftg-idx-last">' + ico("quill", 13) + '<a href="' + esc(lw.getAttribute("href")) + '">' + esc(txt(lw)) + "</a><small>" + esc(lt) + (lu ? " · " + esc(txt(lu)) : "") + "</small></span>" : '<span class="ftg-idx-last"><small>Ancora nessuna discussione</small></span>') +
          "</footer></div></article>";
      }).join("");
      return '<section class="ftg-idx-cat"><h3><span>' + esc(txt(q("h2", cat))) + '</span></h3><div class="ftg-idx-g">' + rows + "</div></section>";
    }).join("");
    var sec = el("section", "ftg-idx", '<header class="ftg-sec-h"><small class="ftg-kicker">Fuori dal gioco</small><h2>La sala d’ingresso</h2><p>Il Sorciere, il Manuale, le schede, i legami e tutto ciò che sta fuori dalle missioni.</p></header>' + html);
    var oldH = q(".ftg-index-h");
    if (oldH) oldH.parentNode.removeChild(oldH);
    board.parentNode.insertBefore(sec, board);
    cats.forEach(function (c) { c.classList.add("ftg-ff-off"); });
    board.classList.add("ftg-board-off");
  }

  /* ---------- le fotografie si muovono solo quando si vedono ---------- */
  function xLive() {
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("is-live", e.isIntersecting); }); }, { rootMargin: "40px" });
    qa(".ftg-photo.ftg-sh-ph, .ftg-photo.ftg-th-ph, .ftg-photo.ftg-front-ph").forEach(function (p) { io.observe(p); });
  }

  /* ---------- il profilo ---------- */
  function xProfile() {
    if (!/^profile$/i.test(param("act"))) return;
    var p = q(".profile");
    if (!p || p.getAttribute("data-ftg2")) return;
    p.setAttribute("data-ftg2", "1");
    var heads = { tab1: "Chi è", tab2: "Nel registro", tab3: "Posta e contatti", tab4: "Firma", tab5: "Tracker", tab102: "Chi è passato di qui" };
    var open = function () {
      qa(".main_list > li.list", p).forEach(function (li) {
        li.classList.remove("nascosta");
        li.style.display = "";
        if (heads[li.id] && !q(".ftg-pf-h", li)) li.insertAdjacentHTML("afterbegin", '<h3 class="ftg-pf-h">' + heads[li.id] + "</h3>");
      });
      xIcons(p);
    };
    open();
    setTimeout(open, 1200);
    setTimeout(open, 3500);
    var left = q(".skin_tbl > .left", p), grp = q(".profile-group dd", p), mid = param("MID");
    if (left && !q(".ftg-pf-k", left)) {
      left.insertAdjacentHTML("afterbegin", '<small class="ftg-kicker ftg-pf-k">Giocatore n° ' + esc(String(mid).slice(-5)) + "</small>");
      var h2 = q("h2", left);
      if (grp && h2) h2.insertAdjacentHTML("afterend", '<span class="ftg-pf-grp">' + esc(txt(grp)) + "</span>");
      if (mid && mid !== myId()) left.insertAdjacentHTML("beforeend", '<a class="ftg-pf-owl" href="/?act=Msg&CODE=04&MID=' + esc(mid) + '">' + ico("stamp", 15) + "Scrivi un messaggio</a>");
    }
  }

  /* ---------- icone di ForumFree sostituite ---------- */
  var XI = [[/cancella|elimina|delete/i, "trash"], [/modifica|edit/i, "quill"], [/cita|quote/i, "quote"], [/^mp$|messaggio privato|p_msg|^msg$/i, "mail"], [/contatti|contact/i, "users"], [/member_posts|messaggi/i, "scroll"], [/profilo|profile/i, "seal"], [/email/i, "mail"]];
  function xIcons(root) {
    qa(".mini_buttons img, .title2 .lt img, .u_status img, #online_link img, .profile .left img.member_posts_img", root).forEach(function (img) {
      if (img.getAttribute("data-x2")) return;
      img.setAttribute("data-x2", "1");
      var a = img.closest("a"), k = [img.alt, img.className, img.getAttribute("src"), a ? txt(a) : ""].join(" ");
      for (var i = 0; i < XI.length; i++) if (XI[i][0].test(img.alt || "") || XI[i][0].test(k)) {
        img.insertAdjacentHTML("beforebegin", ico(XI[i][1], 14, "ftg-ffi"));
        break;
      }
      img.style.display = "none";
    });
  }

  /* ---------- liste di servizio: gli iscritti, chi c'è ---------- */
  function xLists() {
    var b = d.body;
    var act = fold(param("act"));
    if (act === "members" || act === "online") {
      b.classList.add("ftg-albo");
      var host = q(".members, .online") || q(".skin_tbl");
      var h = host && q("h2.mtitle", host);
      if (host && !q(".ftg-albo-h", d)) {
        var head = el("header", "ftg-sec-h ftg-albo-h", act === "members" ? '<small class="ftg-kicker">I giocatori</small><h2>Gli iscritti</h2><p>Tutti i giocatori della gilda.</p>' : '<small class="ftg-kicker">In questo momento</small><h2>Chi c’è adesso</h2><p>Chi sta leggendo, e quale pagina ha aperto.</p>');
        host.parentNode.insertBefore(head, host);
        if (h) h.closest("table") && (h.closest("table").style.display = "none");
      }
    }
  }

  /* ---------- la posta (Messenger) e il pannello dell'utente ---------- */
  function xPost() {
    var id = d.body.id;
    if (id !== "msg" && id !== "usercp" && !/usercp/i.test(param("act"))) return;
    d.body.classList.add("ftg-cpanel");
    var cp = q(".cp") || q(".container > .skin_tbl");
    if (!cp || q(".ftg-cp-h")) return;
    var isMsg = id === "msg" || /msg/i.test(param("act"));
    var head = el("header", "ftg-sec-h ftg-cp-h", isMsg ? '<small class="ftg-kicker">La posta</small><h2>I tuoi messaggi</h2><p>Messaggi privati, avvisi e la tua rubrica.</p>' : '<small class="ftg-kicker">Il tuo account</small><h2>Il pannello</h2><p>Profilo, avatar, firma e impostazioni del tuo account.</p>');
    cp.parentNode.insertBefore(head, cp);
  }

  /* ---------- risultati di ricerca: il BBCode e il codice del personaggio ---------- */
  function xSearchPage() {
    if (fold(param("act")) !== "search") return;
    d.body.classList.add("ftg-results");
    qa("li.post td").forEach(function (td) {
      if (q("td", td)) return;
      if (/\[pg:\d+\]/i.test(td.innerHTML)) td.innerHTML = td.innerHTML.replace(/\[pg:\d+\]\s*(<br\s*\/?>)?/gi, "");
      I.d.bbNode(td);
    });
  }

  /* ---------- avvio degli strumenti ---------- */
  function tools() {
    safe(xBar, "barra2");
    safe(xRail, "segnalibri");
    safe(xFindHook, "archivio");
    safe(xIndex, "indice");
    safe(xBulletin, "bollettino");
    safe(xLive, "foto");
    safe(xProfile, "tessera");
    safe(xLists, "albo");
    safe(xPost, "posta");
    safe(xTopicTurn, "giro");
    safe(xSearchPage, "ricerca");
    safe(function () { xIcons(d); }, "icone");
  }
  I.x = { find: xFind, notebook: xNotebook, turns: xTurns, members: xMembers };

  /* ---------- profilo: i personaggi del giocatore ---------- */
  function profile() {
    if (!/^profile$/i.test(param("act"))) return;
    var mid = param("MID");
    if (!mid) return;
    d.body.classList.add("ftg-profile");
    var host = el("section", "ftg-prof-pgs", '<header class="ftg-sec-h"><small class="ftg-kicker">I maghi di questo giocatore</small><h2>I personaggi</h2></header><div class="ftg-reg-g"><p class="ftg-empty">Si sfoglia il registro…</p></div>');
    var anchor = q(".profile") || q(".container .skin_tbl");
    if (!anchor) return;
    anchor.parentNode.insertBefore(host, anchor.nextSibling);
    I.d.chars(function (c) { return c.mid === mid; }).then(function (l) {
      q(".ftg-reg-g", host).innerHTML = l.length ? l.map(regCard).join("") : '<p class="ftg-empty">Nessuna scheda, per ora.</p>';
    });
  }
  /* ---------- pagine di servizio: ricerca, membri, errori ---------- */
  function misc() {
    var act = fold(param("act"));
    if (act) d.body.classList.add("ftg-act-" + act.replace(/[^a-z]/g, ""));
    /* link "torna su" */
    var up = el("button", "ftg-up", ico("chev", 18));
    up.type = "button";
    up.setAttribute("aria-label", "Torna in cima");
    up.addEventListener("click", function () { scrollTo({ top: 0, behavior: "smooth" }); });
    d.body.appendChild(up);
    addEventListener("scroll", function () { up.classList.toggle("on", scrollY > 900); }, { passive: true });
  }

  /* =====================================================================
     IL MANUALE DEL MAGO · capitoli, tiri Forged in the Dark, orologi
     ===================================================================== */
  /* il numero romano di un capitolo ("Capitolo IV · ..." nella descrizione) */
  function romanVal(s) {
    var v = { I: 1, V: 5, X: 10, L: 50, C: 100 }, n = 0, p = 0;
    String(s || "").toUpperCase().split("").reverse().forEach(function (ch) { var x = v[ch] || 0; n += x < p ? -x : x; p = Math.max(p, x); });
    return n;
  }
  function chapNo(desc) {
    var m = String(desc || "").match(/capitolo\s+([ivxlc]+|\d+)/i);
    if (!m) return 0;
    return /^\d+$/.test(m[1]) ? +m[1] : romanVal(m[1]);
  }
  var CHAPS = null;
  function chapters() {
    if (CHAPS) return CHAPS;
    CHAPS = api("/api.php?f=" + S.manuale).then(function (j) {
      return (j.threads || []).map(function (t) { var de = unHtml(t.desc || ""); return { t: String(t.id), title: unHtml(t.title || ""), desc: de, no: chapNo(de) }; })
        .filter(function (x) { return x.no; }).sort(function (a, b) { return a.no - b.no; });
    }).catch(function () { return []; });
    return CHAPS;
  }
  function chapterStrip(after) {
    var s = el("section", "ftg-chaps", '<header class="ftg-sec-h"><small class="ftg-kicker">Da leggere in ordine</small><h2>I capitoli del Manuale</h2></header><div class="ftg-chaps-g"><p class="ftg-empty">Si sfogliano le pagine…</p></div>');
    after.parentNode.insertBefore(s, after);
    chapters().then(function (l) {
      if (!l.length) { s.parentNode.removeChild(s); return; }
      q(".ftg-chaps-g", s).innerHTML = l.map(function (c) {
        var sub = c.desc.replace(/^\s*capitolo\s+[ivxlc\d]+\s*[·:.\-–—]?\s*/i, "");
        return '<a class="ftg-chap-card" href="/?t=' + c.t + '"><i>' + roman(c.no) + "</i><b>" + esc(c.title) + "</b>" + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</a>";
      }).join("");
    });
  }
  /* strumenti dentro i capitoli: {{vie}}, {{mappa}}, {{azioni}}, {{esiti}}, {{ranghi}} */
  function chapTool(k) {
    k = fold(k);
    if (k === "vie" || k === "vocazioni") return '<div class="ftg-vie-g is-tool">' + Object.keys(HOUSES).map(function (h, i) { var A = HOUSES[h]; return '<article class="ftg-via h-' + h + '" style="--c:' + A.c + ';--i:' + i + '"><span class="ftg-via-c">' + wheelSvg("ftg-via-circle", 5 + (i % 3)) + "<i>" + ico(A.ic, 22) + "</i></span><h3>" + esc(A.n) + "</h3><small>" + esc(A.m) + "</small><p>" + esc(A.v) + "</p><em>" + esc(A.az) + "</em></article>"; }).join("") + "</div>";
    if (k === "ranghi") return '<div class="ftg-tool-ranks">' + ["D", "C", "B", "A", "S"].map(function (r, i) { var f = TREE.missioni[i][0]; return '<a class="ftg-rk" href="/?f=' + f + '" style="--rc:' + RANKC[r] + ";--i:" + i + '"><span class="ftg-pinhead" aria-hidden="true"></span>' + shieldSvg("ftg-rk-sh", RANKC[r], r) + "<b>Rango " + r + "</b><small>" + esc(PLACES[f][2]) + "</small></a>"; }).join("") + "</div>";
    if (k === "mappa" || k === "terre") return '<div class="ftg-tool-lands">' + Object.keys(TREE).map(function (a) { var A = AREAS[a]; return '<div class="ftg-tl" style="--ac:' + A.c + '"><b><i>' + A.num + "</i>" + esc(A.n) + "</b><small>" + esc(A.s) + "</small>" + TREE[a].map(function (p) { return '<a href="/?f=' + p[0] + '">' + esc(NAMES[p[0]]) + "</a>"; }).join("") + "</div>"; }).join("") + "</div>";
    if (k === "azioni") return '<div class="ftg-tool-acts">' + AB.map(function (g) { return '<div class="ftg-attr ftg-attr-' + g[0] + '"><header><b>' + g[1] + "</b></header>" + g[2].map(function (a) { return '<div class="ftg-action"><span>' + a[1] + "</span></div>"; }).join("") + "</div>"; }).join("") + "</div>";
    if (k === "esiti") return '<div class="ftg-tool-esiti">' + [["66", "Critico", "Due 6 o più: riesci, e meglio del previsto.", "crit"], ["6", "Successo pieno", "Fai quello che volevi, senza prezzi.", "ok"], ["4–5", "Successo parziale", "Ci riesci, ma qualcosa va storto.", "mid"], ["1–3", "Fallimento", "Non ci riesci, e qualcosa va storto.", "ko"]].map(function (x) { return '<div class="ftg-esito is-' + x[3] + '"><b>' + x[0] + "</b><span><strong>" + x[1] + "</strong>" + x[2] + "</span></div>"; }).join("") + "</div>";
    return "";
  }
  function chapter(cell, post) {
    /* i riquadri [code] di ForumFree tornano testo, per diventare modelli con il tasto Copia */
    qa(".code", cell).forEach(function (c) {
      if (/code_top/.test(c.className)) return;
      var t = unHtml(c.innerHTML), top = c.previousElementSibling;
      if (top && /code_top/.test(top.className)) top.parentNode.removeChild(top);
      c.parentNode.replaceChild(d.createTextNode("\n[code]\n" + t + "\n[/code]\n"), c);
    });
    qa(".code_top", cell).forEach(function (x) { x.parentNode.removeChild(x); });
    var raw = unHtml(cell.innerHTML.replace(/<(\/?)(?:b|strong)>/gi, "[$1b]").replace(/<(\/?)(?:i|em)>/gi, "[$1i]")).replace(/#capitolo/gi, "");
    var blocks = raw.replace(/\r/g, "").split("\n"), secs = [], cur = { id: "intro", t: "", html: [] }, buf = [], defs = [];
    function flushP() { if (buf.length) { cur.html.push("<p>" + bb(buf.join("\n")) + "</p>"); buf = []; } }
    function flushD() { if (defs.length) { cur.html.push('<div class="ftg-defs">' + defs.join("") + "</div>"); defs = []; } }
    var code = null;
    blocks.forEach(function (ln) {
      if (code) {
        if (/^\s*\[\/code\]\s*$/i.test(ln)) { cur.html.push('<div class="ftg-code"><button type="button" class="ftg-code-cp" data-ftg-copy>' + ico("scroll", 14) + 'Copia</button><pre>' + esc(code.join("\n").replace(/^\n+|\n+$/g, "")) + "</pre></div>"); code = null; }
        else code.push(ln);
        return;
      }
      if (/^\s*\[code\]\s*$/i.test(ln)) { flushP(); flushD(); code = []; return; }
      var h = ln.match(/^\s*\[b\]\s*([^\[\]]{2,60}?)\s*\[\/b\]\s*:?\s*$/i);
      var tool = ln.match(/^\s*\{\{\s*([a-zà-ù]+)\s*\}\}\s*$/i);
      var df = ln.match(/^\s*[-–•]\s*\[b\]([^\[\]]{1,60})\[\/b\]\s*[:–—-]?\s*(.*)$/i);
      var li = ln.match(/^\s*[-–•]\s+(.*)$/);
      var nt = ln.match(/^\s*(?:>|&gt;)\s?(.*)$/);
      if (h) { flushP(); flushD(); if (cur.t || cur.html.length) secs.push(cur); cur = { id: slug(h[1]) || "s" + secs.length, t: h[1].trim(), html: [] }; return; }
      if (tool) { flushP(); flushD(); cur.html.push(chapTool(tool[1])); return; }
      if (df) { flushP(); defs.push('<div class="ftg-def"><b>' + bb(df[1]) + "</b><span>" + bb(df[2]) + "</span></div>"); return; }
      if (li) { flushP(); flushD(); var last = cur.html[cur.html.length - 1]; var item = "<li>" + bb(li[1]) + "</li>"; if (last && /^<ul class="ftg-ul">/.test(last)) cur.html[cur.html.length - 1] = last.replace(/<\/ul>$/, item + "</ul>"); else cur.html.push('<ul class="ftg-ul">' + item + "</ul>"); return; }
      if (nt) { flushP(); flushD(); cur.html.push('<aside class="ftg-note">' + ico("flame", 15) + "<p>" + bb(nt[1]) + "</p></aside>"); return; }
      if (!ln.trim()) { flushP(); flushD(); return; }
      flushD();
      buf.push(ln);
    });
    flushP(); flushD();
    if (cur.t || cur.html.length) secs.push(cur);
    var desc = txt(q(".topic .mback .mdesc") || q(".topic .mback_center .desc")), no = chapNo(desc);
    var sub = desc.replace(/^\s*capitolo\s+[ivxlc\d]+\s*[·:.\-–—]?\s*/i, "");
    var titled = secs.filter(function (s) { return s.t; });
    var art = el("article", "ftg-chap");
    art.innerHTML = '<header class="ftg-chap-h">' + wheelSvg("ftg-chap-wheel") + '<small class="ftg-kicker">' + (no ? "Capitolo " + roman(no) : "Il Manuale del Mago") + "</small><h2>" + esc(topicTitle()) + "</h2>" + (sub ? "<p>" + esc(sub) + "</p>" : "") + stole("ftg-chap-stole") + "</header>" +
      '<div class="ftg-chap-g">' + (titled.length > 1 ? '<nav class="ftg-chap-toc" aria-label="In questo capitolo"><small class="ftg-kicker">In questo capitolo</small>' + titled.map(function (s, i) { return '<a href="#cp-' + s.id + '"><i>' + (i + 1) + "</i>" + esc(s.t) + "</a>"; }).join("") + "</nav>" : "") +
      '<div class="ftg-chap-body">' + secs.map(function (s) { return '<section class="ftg-chap-s" id="cp-' + s.id + '">' + (s.t ? "<h3>" + esc(s.t) + "</h3>" : "") + s.html.join("") + "</section>"; }).join("") + "</div></div>" +
      '<nav class="ftg-chap-nav" data-ftg-chapnav></nav>';
    var edit = "";
    if (isStaff() && post) { var ed = q('a[href*="CODE=08"]', post); if (ed) edit = '<a class="ftg-cp-edit" href="' + esc(ed.getAttribute("href")) + '">' + ico("quill", 13) + " Modifica il capitolo</a>"; }
    cell.innerHTML = "";
    if (edit) cell.insertAdjacentHTML("beforeend", '<div class="ftg-cp-crumbs"><nav class="ftg-crumbs"><a href="/?f=' + S.manuale + '">Il Manuale del Mago</a></nav>' + edit + "</div>");
    cell.appendChild(art);
    d.body.classList.add("ftg-chap-page");
    chapters().then(function (l) {
      var i = -1, t = tid();
      l.forEach(function (c, k) { if (c.t === t) i = k; });
      var nav = q("[data-ftg-chapnav]", art);
      if (i < 0 || !nav) return;
      var p = l[i - 1], n = l[i + 1];
      nav.innerHTML = (p ? '<a class="is-prev" href="/?t=' + p.t + '"><small>' + ico("arrow", 13) + " Capitolo " + roman(p.no) + "</small><b>" + esc(p.title) + "</b></a>" : "<span></span>") +
        '<a class="is-up" href="/?f=' + S.manuale + '">' + ico("book", 16) + "Tutti i capitoli</a>" +
        (n ? '<a class="is-next" href="/?t=' + n.t + '"><small>Capitolo ' + roman(n.no) + " " + ico("arrow", 13) + "</small><b>" + esc(n.title) + "</b></a>" : "<span></span>");
    });
  }

  d.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ftg-copy]");
    if (!b) return;
    var pre = b.parentNode.querySelector("pre"), txt0 = pre ? pre.textContent : "";
    var done = function () { var o = b.innerHTML; b.innerHTML = ico("seal", 14) + "Copiato"; setTimeout(function () { b.innerHTML = o; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt0).then(done, function () {});
    else { var ta = el("textarea"); ta.value = txt0; d.body.appendChild(ta); ta.select(); try { d.execCommand("copy"); done(); } catch (er) {} ta.remove(); }
  });

  /* ---------- i tiri, Forged in the Dark ----------
     [tira 3d Studiare rischiosa]   azione: un d6 per punto, conta il piu' alto
     [tira 0d Combattere disperata] con zero punti si tirano due dadi e conta il piu' basso
     [resisti 2d Corpo]             resistenza: lo stress e' 6 meno il dado piu' alto
     [fortuna 2d]  [ingaggio 2d]    fortuna e ingaggio della missione
     [orologio 3/6 Le guardie]      un orologio con 3 spicchi pieni su 6
     Il risultato dipende dal numero del messaggio: e' uguale per tutti e modificare il testo non lo cambia. */
  var ROLL = /\[\s*(?:(tira|resisti|fortuna|ingaggio)\s+(\d)\s*d(?:6)?(?![a-z0-9])([^\]]{0,60})|orologio\s+(\d{1,2})\s*\/\s*(\d{1,2})([^\]]{0,60}))\]/gi;
  function rng(seed) {
    var h = 2166136261;
    for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h += 0x6d2b79f5;
      var t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var POS = { controllata: "controllata", rischiosa: "rischiosa", disperata: "disperata" }, EFF = { nullo: 1, limitato: 1, standard: 1, grande: 1, eccezionale: 1 };
  var HINT = {
    controllata: { mid: "ci riesci, con un piccolo prezzo", ko: "non ci riesci: puoi riprovare in un altro modo" },
    rischiosa: { mid: "ci riesci, ma arriva una conseguenza", ko: "le cose vanno storte" },
    disperata: { mid: "ci riesci, a caro prezzo", ko: "le cose vanno molto male" }
  };
  function roll(m, seed) {
    var kind = m[1].toLowerCase(), n = Math.max(0, Math.min(9, +m[2])), zero = n === 0, k = zero ? 2 : n, r = rng(seed), faces = [];
    for (var i = 0; i < k; i++) faces.push(1 + Math.floor(r() * 6));
    var top = zero ? Math.min.apply(null, faces) : Math.max.apply(null, faces), keep = faces.indexOf(top);
    var sixes = faces.filter(function (f) { return f === 6; }).length, crit = !zero && sixes >= 2;
    var words = String(m[3] || "").trim().split(/\s+/).filter(Boolean), pos = "", eff = "", lab = [];
    words.forEach(function (w) { var f = fold(w); if (POS[f] && !pos) pos = POS[f]; else if (EFF[f] && !eff) eff = f; else lab.push(w); });
    var lv = crit ? "crit" : top === 6 ? "ok" : top >= 4 ? "mid" : "ko", out = "", hint = "";
    if (kind === "resisti") {
      var st = crit ? -1 : 6 - top;
      out = crit ? "Critico: recuperi 1 stress" : st === 0 ? "Resisti senza fatica" : "Resisti: " + st + " stress";
      lv = crit ? "crit" : st <= 1 ? "ok" : st <= 3 ? "mid" : "ko";
    } else if (kind === "ingaggio") {
      out = crit ? "Critico: si parte in vantaggio" : top === 6 ? "Si parte da posizione controllata" : top >= 4 ? "Si parte da posizione rischiosa" : "Si parte da posizione disperata";
    } else if (kind === "fortuna") {
      out = crit ? "Critico: effetto eccezionale" : top === 6 ? "Buono: effetto pieno" : top >= 4 ? "Così così: effetto limitato" : "Male: effetto scarso o nullo";
    } else {
      out = crit ? "Critico" : top === 6 ? "Successo pieno" : top >= 4 ? "Successo parziale" : "Fallimento";
      if ((lv === "mid" || lv === "ko") && HINT[pos || "rischiosa"]) hint = HINT[pos || "rischiosa"][lv];
      if (crit) hint = "ci riesci, e meglio del previsto";
    }
    return { kind: kind, n: n, zero: zero, faces: faces, keep: keep, top: top, lv: lv, out: out, hint: hint, pos: pos, eff: eff, what: lab.join(" ") };
  }
  function clockSvg(a, b) {
    b = Math.max(2, Math.min(12, b)); a = Math.max(0, Math.min(b, a));
    var o = "";
    for (var i = 0; i < b; i++) {
      var a0 = (i / b) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / b) * Math.PI * 2 - Math.PI / 2;
      o += '<path class="' + (i < a ? "on" : "") + '" d="M0 0L' + (Math.cos(a0) * 10).toFixed(2) + " " + (Math.sin(a0) * 10).toFixed(2) + "A10 10 0 0 1 " + (Math.cos(a1) * 10).toFixed(2) + " " + (Math.sin(a1) * 10).toFixed(2) + 'Z"/>';
    }
    return '<svg class="ftg-clock-svg" viewBox="-11 -11 22 22" aria-hidden="true">' + o + "</svg>";
  }
  var KINDS = { tira: "Azione", resisti: "Resistenza", fortuna: "Fortuna", ingaggio: "Ingaggio" };
  function rolls() {
    if (d.body.id !== "topic" && d.body.id !== "send") return;
    qa("li.post").forEach(function (li) {
      if (li.getAttribute("data-ftg-dice")) return;
      var pid = String(li.id || "").replace(/[^0-9]/g, "");
      var w = d.createTreeWalker(li, NodeFilter.SHOW_TEXT), nodes = [], t;
      while ((t = w.nextNode())) if (/\[\s*(tira|resisti|fortuna|ingaggio|orologio)\s/i.test(t.nodeValue) && !(t.parentNode.closest && t.parentNode.closest("textarea, .ftg-ds-raw, pre"))) nodes.push(t);
      li.setAttribute("data-ftg-dice", "1");
      if (!nodes.length) return;
      var k = 0;
      nodes.forEach(function (tn) {
        var s = tn.nodeValue, frag = d.createDocumentFragment(), last = 0, m;
        ROLL.lastIndex = 0;
        while ((m = ROLL.exec(s))) {
          frag.appendChild(d.createTextNode(s.slice(last, m.index)));
          var span = d.createElement("span");
          if (m[4] != null) {
            var ca = +m[4], cb = +m[5];
            span.className = "ftg-clock" + (ca >= cb ? " is-full" : "");
            span.title = "Orologio: " + ca + " spicchi su " + cb;
            span.innerHTML = clockSvg(ca, cb) + "<b>" + esc(String(m[6] || "").trim() || "Orologio") + "</b><small>" + Math.min(ca, cb) + "/" + cb + (ca >= cb ? " · pieno" : "") + "</small>";
          } else if (!pid) {
            span.className = "ftg-roll is-wait";
            span.innerHTML = '<i class="ftg-die">?</i><b>' + esc(m[0].replace(/^\[\s*|\s*\]$/g, "")) + "</b><em>i dadi si tirano quando il messaggio è inviato</em>";
          } else {
            var R = roll(m, "fairytail:" + pid + ":" + k++);
            span.className = "ftg-roll is-" + R.lv + " k-" + R.kind;
            span.title = "Tiro legato al messaggio n. " + pid + ": è uguale per tutti e non cambia.";
            span.innerHTML = '<span class="ftg-dice">' + R.faces.map(function (f, i) { return '<i class="ftg-die' + (i === R.keep ? " is-keep" : "") + (f === 6 ? " is-six" : "") + '">' + f + "</i>"; }).join("") + "</span>" +
              '<span class="ftg-roll-t"><small>' + KINDS[R.kind] + (R.zero ? " · zero dadi" : " · " + R.n + "d") + (R.pos ? " · " + R.pos : "") + (R.eff ? " · effetto " + R.eff : "") + "</small>" + (R.what ? "<u>" + esc(R.what) + "</u>" : "") + "<strong>" + esc(R.out) + "</strong>" + (R.hint ? "<em>" + esc(R.hint) + "</em>" : "") + "</span>";
          }
          frag.appendChild(span);
          last = ROLL.lastIndex;
        }
        frag.appendChild(d.createTextNode(s.slice(last)));
        tn.parentNode.replaceChild(frag, tn);
      });
    });
  }

  /* ---------- il glossario della magia: le parole si accendono al passaggio ---------- */
  var OTR = null, OTM = {};
  function oldTongue() {
    if (d.body.id !== "topic") return;
    needData().then(function (D) {
      var list = D.glossario || [];
      if (!list.length) return;
      if (!OTR) {
        list.forEach(function (e) { OTM[e[0].toLowerCase().replace(/’/g, "'")] = e[1]; });
        OTR = new RegExp("(^|[^\\wÀ-ÿ'’])(" + list.map(function (e) { return e[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/['’]/g, "['’]"); }).sort(function (a, b) { return b.length - a.length; }).join("|") + ")(?![\\wÀ-ÿ'’])", "i");
      }
      qa("li.post .ftg-prose, li.post .ftg-chap-body, li.post .ftg-ds2-prose").forEach(function (root) {
        if (root.getAttribute("data-ot")) return;
        root.setAttribute("data-ot", "1");
        var w = d.createTreeWalker(root, NodeFilter.SHOW_TEXT), t, nodes = [];
        while ((t = w.nextNode())) if (OTR.test(t.nodeValue) && !(t.parentNode.closest && t.parentNode.closest("a, abbr, h2, h3, h4, button, .ftg-roll"))) nodes.push(t);
        nodes.forEach(function (tn) {
          var s = tn.nodeValue, frag = d.createDocumentFragment(), m, guard = 0;
          while ((m = s.match(OTR)) && guard++ < 20) {
            var i = m.index + m[1].length;
            frag.appendChild(d.createTextNode(s.slice(0, i)));
            var ab = d.createElement("abbr");
            ab.className = "ftg-ot";
            ab.title =  (OTM[m[2].toLowerCase().replace(/’/g, "'")] || "");
            ab.textContent = m[2];
            frag.appendChild(ab);
            s = s.slice(i + m[2].length);
          }
          frag.appendChild(d.createTextNode(s));
          tn.parentNode.replaceChild(frag, tn);
        });
      });
    });
  }

  /* ---------- le scritte giganti in filigrana dietro i titoli di sezione ---------- */
  function ghosts() {
    var run = function () { qa(".ftg-sec-h").forEach(function (h) { if (h.hasAttribute("data-ghost")) return; var t = q("h2", h); if (t && txt(t)) h.setAttribute("data-ghost", txt(t)); }); };
    run(); setTimeout(run, 1200); setTimeout(run, 4000);
  }

  function init() {
    if (I.ready) return;
    I.ready = true;
    H.classList.add("ftg-skin");
    if (!H.classList.contains("ftg-giorno")) H.classList.add("ftg-notte");
    safe(menubar, "barra");
    safe(masthead, "testata");
    safe(home, "home");
    safe(forum, "sezione");
    safe(topic, "discussione");
    safe(sendPage, "modulo");
    safe(profile, "profilo");
    safe(misc, "varie");
    safe(footer, "piede");
    tools();
    safe(ghosts, "scritte");
    d.body.classList.add("ftg-ready");
    /* il registro si aggiorna in silenzio */
    setTimeout(function () { I.d.index(); }, 1200);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init);
  else init();
})();
