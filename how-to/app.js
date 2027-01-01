(function () {
  "use strict";
  var G = window.GUIDE, LANGS = ["ar", "tr", "en"], $ = function (id) { return document.getElementById(id); };
  var SHOTS = ["p-home", "p-dhikr", "p-quiet", "p-before", "p-tasbih", "t-adhan", "p-reader", "p-verse"];
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  function list(k) { try { var v = JSON.parse(store.get(k)); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  var lang, t, m = 0, count = 0, pocket = false, hit = false, tv = "homeQ", kind = "want";
  function img(n) { return "img/" + lang + "/" + n + ".webp?v=6"; }

  /* Discoveries: the eight hours, the tasbih, pocket mode, the TV and the setup. */
  var ALL = ["m0", "m1", "m2", "m3", "m4", "m5", "m6", "m7", "tasbih", "pocket", "tv", "setup"];
  var seen = list("howtoSeen").filter(function (x) { return ALL.indexOf(x) >= 0; });
  function found(id) {
    if (seen.indexOf(id) < 0) { seen.push(id); store.set("howtoSeen", JSON.stringify(seen)); }
    beads();
  }
  function beads() {
    var done = seen.length === ALL.length;
    Array.prototype.forEach.call($("string").children, function (b, i) { b.className = i < seen.length ? "on" : ""; });
    $("prog").textContent = done ? t.all : t.prog.replace("{n}", seen.length).replace("{t}", ALL.length);
    $("discover").textContent = done ? t.install : t.nextBtn;
  }
  ALL.forEach(function () { $("string").appendChild(document.createElement("i")); });
  $("discover").addEventListener("click", function () {
    var id = ALL.filter(function (x) { return seen.indexOf(x) < 0; })[0];
    if (!id) { location.href = "../get/?lang=" + lang; return; }
    if (id[0] === "m") { moment(+id[1]); $("day").scrollIntoView(); }
    else { if (id === "pocket") mode(true); $(id === "pocket" ? "tasbih" : id).scrollIntoView(); }
  });

  /* The clips live in ../guide/. A film is [clip number, second it starts at]; the lists follow the order of the texts. */
  var CLIPS = "../guide/clip", V = "?v=4.0.0", LONG = [46, 39, 41, 27, 48, 42, 34, 30, 25, 36, 40, 32, 28, 33];
  var FILM = {
    moments: [[2, 0], [7, 13], [3, 20], [3, 0], [8, 9], [11, 29], [5, 0], [6, 0]],
    want: [[3, 11], [1, 30], [1, 21], [4, 8], [9, 0], [5, 10], [6, 26], [6, 19], [5, 26], [7, 22], [8, 20], [2, 30], 0, [10, 11], [10, 28], [1, 37], [12, 0], [14, 0], [14, 21], [13, 0], [13, 17], [5, 37], [6, 34], 0, 0, 0, 0, 0],
    fix: [0, [3, 30], 0, 0, [4, 15], 0, 0]
  };
  var clip = 1, film = $("film"), player = $("player");
  function watchBtn(b, f, what) {
    b.className = "watch"; b.type = "button"; b.textContent = t.watch;
    b.setAttribute("aria-label", t.watch + ": " + what); b.onclick = function () { play(f[0], f[1]); };
    return b;
  }
  function captions() { // the page's language only; browsers may switch on one of their own
    Array.prototype.forEach.call(film.textTracks, function (k) { k.mode = k.language === lang ? "showing" : "disabled"; });
  }
  function play(n, from) {
    clip = n; film.textContent = ""; $("pErr").hidden = true; film.hidden = false;
    player.classList.toggle("wide", n === 11);
    $("pTitle").textContent = t.clips[n - 1]; film.poster = CLIPS + n + ".jpg" + V; film.src = CLIPS + n + ".mp4" + V;
    LANGS.forEach(function (l) {
      var k = document.createElement("track"); k.kind = "captions"; k.srclang = l; k.label = { ar: "العربية", tr: "Türkçe", en: "English" }[l];
      k.src = CLIPS + n + "." + l + ".vtt" + V; film.appendChild(k);
    });
    $("pPrev").disabled = n === 1; $("pNext").disabled = n === LONG.length;
    film.onloadedmetadata = function () { captions(); if (from) film.currentTime = from; };
    if (!player.open) player.showModal();
    var p = film.play(); if (p) p.catch(function () {}); // refused autoplay: the controls are there
    captions();
  }
  film.addEventListener("play", captions);
  film.addEventListener("error", function () { if (!player.open) return; $("pErr").textContent = t.vErr; $("pErr").hidden = false; });
  player.addEventListener("close", function () { film.pause(); });
  player.addEventListener("click", function (e) { if (e.target === player) player.close(); }); // the dark area around it
  $("pClose").addEventListener("click", function () { player.close(); });
  $("pPrev").addEventListener("click", function () { play(clip - 1, 0); });
  $("pNext").addEventListener("click", function () { play(clip + 1, 0); });
  function reel() {
    var ul = $("reel"); ul.textContent = "";
    t.clips.forEach(function (name, i) {
      var li = document.createElement("li"), b = document.createElement("button"), im = document.createElement("img"), s = document.createElement("span"), d = document.createElement("small");
      b.type = "button"; im.alt = ""; im.loading = "lazy"; im.width = i === 10 ? 960 : 540; im.height = i === 10 ? 540 : 1200; im.src = CLIPS + (i + 1) + ".jpg" + V;
      s.textContent = name; d.textContent = LONG[i] + " " + t.sec;
      b.appendChild(im); b.appendChild(s); b.appendChild(d); b.addEventListener("click", function () { play(i + 1, 0); });
      li.appendChild(b); ul.appendChild(li);
    });
  }

  /* The day */
  function place(f) { // f = 0..1 through the day; the sun rises where reading starts
    var x = 11 + 78 * f;
    $("orb").style.left = (lang === "ar" ? 100 - x : x) + "%";
    $("orb").style.top = 104 + 42 * Math.pow(2 * f - 1, 2) + "px";
  }
  function moment(i) {
    m = Math.max(0, Math.min(7, i));
    var d = t.moments[m], isTv = SHOTS[m][0] === "t", s = $("mShot");
    $("day").dataset.m = m;
    $("mTime").textContent = d[1]; $("mTitle").textContent = d[2]; $("mBody").textContent = d[3]; $("mPath").textContent = d[4].join(t.sep);
    $("device").className = isTv ? "device tv" : "device";
    s.width = isTv ? 1280 : 600; s.height = isTv ? 720 : 1231; s.src = img(SHOTS[m]); s.alt = t.shot + d[2];
    $("prev").disabled = m === 0; $("next").disabled = m === 7;
    Array.prototype.forEach.call($("hours").children, function (b, k) {
      b.setAttribute("aria-pressed", String(k === m));
      if (k === m) { var h = $("hours"), a = b.getBoundingClientRect(), c = h.getBoundingClientRect(); h.scrollLeft += a.left + a.width / 2 - c.left - c.width / 2; }
    });
    watchBtn($("mWatch"), FILM.moments[m], d[2]);
    place(m / 7); found("m" + m);
    if (m < 7) new Image().src = img(SHOTS[m + 1]);
  }
  $("prev").addEventListener("click", function () { moment(m - 1); });
  $("next").addEventListener("click", function () { moment(m + 1); });
  var orb = $("orb");
  orb.addEventListener("pointerdown", function (e) { orb.setPointerCapture(e.pointerId); orb.classList.add("drag"); e.preventDefault(); });
  orb.addEventListener("pointermove", function (e) {
    if (!orb.classList.contains("drag")) return;
    var r = $("sky").getBoundingClientRect(), f = ((e.clientX - r.left) / r.width * 100 - 11) / 78;
    if (lang === "ar") f = 1 - f;
    f = Math.max(0, Math.min(1, f));
    var k = Math.round(f * 7);
    if (k !== m) moment(k);
    place(f);
  });
  ["pointerup", "pointercancel"].forEach(function (n) { orb.addEventListener(n, function () { orb.classList.remove("drag"); place(m / 7); }); });

  /* The tasbih */
  var string = [], NS = "http://www.w3.org/2000/svg";
  for (var b = 0; b < 33; b++) {
    var g = document.createElementNS(NS, "g"), c = document.createElementNS(NS, "circle");
    c.setAttribute("r", 13); g.appendChild(c); $("beads").appendChild(g); string.push(g);
  }
  function draw() { // as in the app: the waiting beads on the side where reading starts, the said ones on the other
    $("num").textContent = count;
    string.forEach(function (g, k) {
      var u = k - count, x = (u >= 0 ? 62 + u * 29 : -62 + (u + 1) * 29) * (lang === "ar" ? 1 : -1);
      g.setAttribute("class", u < 0 ? "said" : ""); g.style.transform = "translate(" + (180 + x) + "px," + (48 - 144 * x * x / 336400) + "px)";
    });
    $("ring").setAttribute("aria-label", t.dhikr + ", " + t.count + " " + count + " / 33");
    $("tHint").textContent = count === 33 ? t.done33 : pocket ? t.swipeHint : t.tapHint;
  }
  function add() {
    count = count >= 33 ? 1 : count + 1;
    if (navigator.vibrate) navigator.vibrate(count === 33 ? [40, 80, 40, 80, 40] : 15);
    draw(); found(pocket ? "pocket" : "tasbih");
  }
  function mode(p) {
    pocket = p; count = 0; $("pad").classList.toggle("pocket", p);
    $("mNormal").setAttribute("aria-pressed", String(!p)); $("mPocket").setAttribute("aria-pressed", String(p));
    $("tNote").textContent = p ? t.pocketNote : t.tapNote; draw();
  }
  $("ring").addEventListener("click", add); // in pocket mode only the keyboard reaches it
  $("mNormal").addEventListener("click", function () { mode(false); });
  $("mPocket").addEventListener("click", function () { mode(true); });
  $("reset").addEventListener("click", function () { if (count) count--; draw(); });
  var y0 = null;
  $("pad").addEventListener("pointerdown", function (e) {
    if (!pocket || e.target === $("reset")) return;
    y0 = e.clientY; hit = false; $("pad").setPointerCapture(e.pointerId);
  });
  $("pad").addEventListener("pointermove", function (e) { if (y0 !== null && !hit && Math.abs(e.clientY - y0) > 40) { hit = true; add(); } });
  ["pointerup", "pointercancel"].forEach(function (n) { $("pad").addEventListener(n, function () { y0 = null; }); });

  /* The TV and its remote. "fwd" = the arrow that follows the reading direction. */
  var GO = {
    homeQ: { ok: "quran", fwd: "homeA" }, homeA: { ok: "adhkar", fwd: "homeS", rev: "homeQ" }, homeS: { ok: "settings", rev: "homeA" },
    quran: { ok: "reader", back: "homeQ" }, reader: { ok: "ok", back: "quran" }, ok: { back: "reader" },
    adhkar: { ok: "tasbih", back: "homeA" }, tasbih: { back: "adhkar" }, settings: { back: "homeS" }
  };
  function show(none) {
    if (!none) { $("tvShot").src = img("t-" + tv); $("tvShot").alt = t.shot + t.tv[tv]; }
    $("tvSay").textContent = (none ? t.tv.none + " " : "") + t.tv[tv];
  }
  $("remote").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var k = b.dataset.k;
    if (k === "left") k = lang === "ar" ? "fwd" : "rev"; else if (k === "right") k = lang === "ar" ? "rev" : "fwd";
    var to = GO[tv][k]; if (to) tv = to;
    show(!to); found("tv");
  });

  /* Setup steps */
  function steps() {
    var done = list("howtoSteps"), ol = $("steps"); ol.textContent = "";
    t.steps.forEach(function (s, i) {
      var li = document.createElement("li"), l = document.createElement("label"), d = document.createElement("span"), b = document.createElement("b"), c = document.createElement("input");
      b.textContent = s[0]; d.appendChild(b); d.appendChild(document.createTextNode(s[1]));
      c.type = "checkbox"; c.checked = done.indexOf(i) >= 0;
      c.addEventListener("change", function () {
        var now = list("howtoSteps").filter(function (x) { return x !== i; }); if (c.checked) now.push(i);
        store.set("howtoSteps", JSON.stringify(now)); found("setup"); doneText();
      });
      l.appendChild(d); l.appendChild(c); li.appendChild(l); ol.appendChild(li);
    });
    doneText();
  }
  function doneText() { $("stepsDone").textContent = $("steps").querySelectorAll(":checked").length === 5 ? t.stepsDone : ""; }

  /* Answers. A search looks through both lists. */
  function norm(s) { return s.toLocaleLowerCase(lang).normalize("NFD").replace(/[\u0300-\u036f\u064b-\u0652]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ı/g, "i"); }
  function answers() {
    var q = norm($("q").value.trim()), src = q ? t.want.concat(t.fix) : t[kind], films = q ? FILM.want.concat(FILM.fix) : FILM[kind], box = $("answers"); box.textContent = "";
    var hits = src.filter(function (a) { return !q || q.split(/\s+/).every(function (w) { return norm(a[0] + " " + a[1]).indexOf(w) >= 0; }); });
    hits.forEach(function (a) {
      var d = document.createElement("details"), s = document.createElement("summary"), p = document.createElement("p");
      s.textContent = a[0]; p.textContent = a[1];
      if (a[2]) { var sm = document.createElement("small"); sm.textContent = "(" + t.phone + ")"; s.appendChild(sm); }
      d.appendChild(s); d.appendChild(p);
      var f = films[src.indexOf(a)]; if (f) d.appendChild(watchBtn(document.createElement("button"), f, a[0]));
      box.appendChild(d); if (q && hits.length < 4) d.open = true;
    });
    $("fState").textContent = q ? (hits.length ? t.found + ": " + hits.length : t.none) : "";
    $("fClear").hidden = !q;
    $("fWant").setAttribute("aria-pressed", String(!q && kind === "want")); $("fFix").setAttribute("aria-pressed", String(!q && kind === "fix"));
  }
  $("q").addEventListener("input", answers);
  $("ff").addEventListener("submit", function (e) { e.preventDefault(); });
  $("fClear").addEventListener("click", function () { $("q").value = ""; answers(); $("q").focus(); });
  [["fWant", "want"], ["fFix", "fix"]].forEach(function (x) { $(x[0]).addEventListener("click", function () { kind = x[1]; $("q").value = ""; answers(); }); });

  function setLang(l) {
    lang = l; t = G[l];
    var h = document.documentElement; h.lang = l; h.dir = l === "ar" ? "rtl" : "ltr"; document.title = t.title;
    document.querySelectorAll("[data-t]").forEach(function (e) { e.textContent = t[e.dataset.t]; });
    document.querySelectorAll(".langs button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
    $("videos").href = "../guide/?lang=" + l;
    document.querySelectorAll("a.get").forEach(function (a) { a.href = "../get/?lang=" + l; });
    var hs = $("hours"); hs.textContent = ""; hs.setAttribute("aria-label", t.sun);
    t.moments.forEach(function (d, i) { var b = document.createElement("button"); b.type = "button"; b.textContent = d[0]; b.addEventListener("click", function () { moment(i); }); hs.appendChild(b); });
    $("remote").setAttribute("aria-label", t.remote);
    ["up", "down", "left", "right"].forEach(function (k) { $("remote").querySelector("[data-k=" + k + "]").setAttribute("aria-label", t[k]); });
    $("remote").querySelector("[data-k=back]").textContent = t.back;
    watchBtn($("tWatch"), [8, 0], t.clips[7]); watchBtn($("tvWatch"), [11, 0], t.clips[10]); watchBtn($("sWatch"), [1, 0], t.clips[0]);
    $("pClose").setAttribute("aria-label", t.close); reel();
    moment(m); mode(pocket); show(); steps(); answers();
  }
  document.querySelectorAll(".langs button").forEach(function (b) { b.addEventListener("click", function () { store.set("guideLang", b.dataset.lang); setLang(b.dataset.lang); }); });
  var q = (location.search.match(/[?&]lang=(ar|tr|en)/) || [])[1], s = store.get("guideLang"), n = (navigator.language || "ar").slice(0, 2);
  setLang(q || (LANGS.indexOf(s) >= 0 ? s : LANGS.indexOf(n) >= 0 ? n : "ar"));
})();
