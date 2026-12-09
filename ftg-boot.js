/* Fairy Tail GDR - avvio (starsprove.forumfree.it). Codice di Skylark.
   Si carica per primo dal riquadro "in cima": tema (Notte, il cielo di Fiore, oppure Giorno, la pergamena)
   e ingresso riservato: chi non ha un account vede solo il portone chiuso della gilda. */
(function () {
  var H = document.documentElement;
  H.classList.add("ftg-skin");
  var t = null;
  try { t = JSON.parse(localStorage.getItem("ftg:theme") || "null"); } catch (e) {}
  H.classList.add(t === "giorno" ? "ftg-giorno" : "ftg-notte");
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add("ftg-locked");
  var day = t === "giorno";
  var sky = day ? "#e9dcc0" : "#0b1230", sky2 = day ? "#d9c69c" : "#16214d", card = day ? "#f6ecd6" : "#f1e6cc", ink = "#2a1c10", gold = day ? "#9a6a1e" : "#e2b85c", txt = day ? "#3b2a18" : "#efe6d2";
  var stars = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><g fill="' + (day ? "rgba(154,106,30,.28)" : "rgba(255,236,190,.7)") + '"><circle cx="20" cy="30" r="1.2"/><circle cx="90" cy="14" r=".8"/><circle cx="150" cy="60" r="1.4"/><circle cx="60" cy="110" r=".9"/><circle cx="130" cy="150" r="1.1"/><circle cx="30" cy="160" r=".7"/><path d="M110 92l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></g></svg>') + '")';
  var css = document.createElement("style");
  css.textContent =
    "html.ftg-locked body>*:not(#ftg-gate){display:none!important}" +
    "html.ftg-locked body{overflow:hidden!important;padding:0!important;margin:0!important;background:" + sky + "!important}" +
    "#ftg-gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:" + stars + ",radial-gradient(ellipse 70% 60% at 50% 40%," + sky2 + "," + sky + ");font-family:'Crimson Pro',Georgia,serif;color:" + txt + "}" +
    "#ftg-gate .fg-card{position:relative;width:min(440px,88vw);padding:46px 34px 34px;background:" + card + ";color:" + ink + ";border-radius:6px;text-align:center;box-shadow:0 0 0 1px rgba(154,106,30,.4),0 0 0 7px " + card + ",0 0 0 8px " + gold + ",0 40px 90px rgba(0,0,0,.5);animation:fgin .9s cubic-bezier(.2,.8,.2,1)}" +
    "#ftg-gate .fg-card::before{content:'';position:absolute;inset:12px;border:1px solid rgba(154,106,30,.35);border-radius:3px;pointer-events:none}" +
    "#ftg-gate .fg-ring{width:96px;height:96px;margin:-94px auto 10px;display:block;color:" + gold + ";filter:drop-shadow(0 6px 14px rgba(0,0,0,.35));animation:fgspin 60s linear infinite}" +
    "#ftg-gate small{display:block;font:600 11px/1.3 'Cinzel',serif;letter-spacing:.22em;text-transform:uppercase;color:#9a6a1e}" +
    "#ftg-gate h1{margin:8px 0 0;font:700 clamp(38px,9vw,52px)/1 'Cinzel Decorative','Cinzel',Georgia,serif;color:#8e2a20;letter-spacing:.02em}" +
    "#ftg-gate .fg-hand{display:block;margin:6px 0 18px;font:600 24px/1.2 'Great Vibes','Caveat',cursive;color:#9a6a1e}" +
    "#ftg-gate p{margin:0 0 22px;font:italic 17px/1.5 'Crimson Pro',Georgia,serif}" +
    "#ftg-gate .fg-b{display:flex;gap:10px;justify-content:center}" +
    "#ftg-gate a{display:inline-flex;align-items:center;justify-content:center;min-width:124px;height:42px;padding:0 16px;border:1px solid #8e2a20;border-radius:999px;font:600 12px/1 'Cinzel',serif;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;color:#8e2a20;transition:all .2s}" +
    "#ftg-gate a.on,#ftg-gate a:hover{background:#8e2a20;color:#f6ecd6}" +
    "@keyframes fgin{from{opacity:0;transform:translateY(30px) scale(.97)}}@keyframes fgspin{to{transform:rotate(360deg)}}" +
    "@media (prefers-reduced-motion:reduce){#ftg-gate .fg-card,#ftg-gate .fg-ring{animation:none}}";
  document.head.appendChild(css);
  var ring = '<svg class="fg-ring" viewBox="-50 -50 100 100" aria-hidden="true"><g fill="none" stroke="currentColor"><circle r="48" stroke-width="1.6"/><circle r="44" stroke-width=".6"/><circle r="31" stroke-width="1.2"/><path d="M0-31L27 15.5H-27Z M0 31L-27-15.5H27Z" stroke-width="1"/></g><path fill="currentColor" d="M0-12C1.6-3 3-1.6 12 0C3 1.6 1.6 3 0 12C-1.6 3-3 1.6-12 0C-3-1.6-1.6-3 0-12Z"/></svg>';
  var g = document.createElement("div");
  g.id = "ftg-gate";
  g.innerHTML = '<div class="fg-card">' + ring + '<small>Regno di Fiore · Magnolia</small><h1>Fairy Tail</h1><span class="fg-hand">Il portone della gilda è chiuso</span>' +
    "<p>Dentro si sente il chiasso di sempre.<br>Per entrare basta un account ForumFree.</p>" +
    '<div class="fg-b"><a class="on" href="/?act=Login">Accedi</a><a href="https://accounts.forumfree.it/?act=Reg&amp;cid=1088605">Registrati</a></div></div>';
  b.appendChild(g);
})();
