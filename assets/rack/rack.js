/* NFFP SYSTEMS // broadcast rack. A small modular instrument that plays until a transmission is on air.
   CHANNEL and SCHEDULE are set in broadcast.html. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); }, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var t = function (s) { return window.NFFP_I18N ? window.NFFP_I18N.tr(s) : s; };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rack = $("rack"), CH = window.CHANNEL || { live: false, sources: {} };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* ---- programs: kick, hat, bass steps and bass notes (semitones) */
  var PRG = [
    { k: "x...x...x...x...", h: "..x...x...x...xx", b: ".xx..xx..xx..x.x", n: [0, 0, 12, 0, 0, 3, 0, 0, 0, 7, 0, 0, 0, 10, 0, -2] },
    { k: "x...x...x..xx...", h: "x.x.x.xxx.x.x.x.", b: "x..x..x.x..x..x.", n: [0, 0, 0, 0, 0, 0, 7, 0, 3, 0, 0, 12, 0, 0, 5, 0] },
    { k: "x.....x...x..x..", h: "..x.x...x.x...x.", b: "xx.x....x.xx..x.", n: [0, 12, 0, 0, 0, 0, 0, 0, -5, 0, 7, 3, 0, 0, 1, 0] },
    { k: "x...x...x...x.x.", h: "xxxxxxxxxxxxxxxx", b: "..x...x...x...x.", n: [0, 0, 0, 0, 0, 0, 12, 0, 0, 0, 3, 0, 0, 0, 10, 0] }];
  var steps = [[], [], []], notes = PRG[0].n, prg = 0;

  /* ---- parameters: [min, max, start, curve, text] */
  var P = {
    vol: [0, 1, .7, 1, function (v) { return Math.round(v * 100) + "%"; }], bpm: [90, 170, 132, 1, function (v) { return Math.round(v) + " BPM"; }], swing: [0, .5, .08, 1, function (v) { return Math.round(v * 100) + "%"; }],
    pitch: [-12, 12, 0, 1, function (v) { v = Math.round(v); return (v > 0 ? "+" : "") + v; }], decay: [.05, .8, .2, 2, function (v) { return Math.round(v * 1000) + " ms"; }], shape: [0, 1, .3, 1, function (v) { return Math.round(v * 100) + "%"; }],
    cut: [90, 7000, 620, 3, function (v) { return v < 1000 ? Math.round(v) + " Hz" : (v / 1000).toFixed(1) + " kHz"; }], res: [0, 22, 11, 1, function (v) { return Math.round(v / 22 * 100) + "%"; }],
    rate: [.05, 3, .16, 2, function (v) { return v.toFixed(2) + " Hz"; }], depth: [0, 1, .6, 1, function (v) { return Math.round(v * 100) + "%"; }],
    stat: [0, 1, .12, 1, function (v) { return Math.round(v * 100) + "%"; }], col: [200, 9000, 2400, 2, function (v) { return (v / 1000).toFixed(1) + " kHz"; }],
    time: [0, 5, 3, 1, function (v) { return ["1/16", "1/8", "1/8 T", "3/16", "1/4", "3/8"][Math.round(v)]; }], ret: [0, .85, .38, 1, function (v) { return Math.round(v / .85 * 100) + "%"; }]
  }, V = {}, knobs = {};
  function pos(p, v) { var c = P[p]; return Math.pow((v - c[0]) / (c[1] - c[0]), 1 / c[3]); }
  function setV(p, v) {
    var c = P[p]; V[p] = clamp(v, c[0], c[1]); var x = pos(p, V[p]), k = knobs[p];
    if (k) { k.style.setProperty("--a", (-135 + x * 270) + "deg"); k.setAttribute("aria-valuenow", Math.round(x * 100)); k.setAttribute("aria-valuetext", c[4](V[p])); k.parentNode.querySelector(".val").textContent = c[4](V[p]); }
    push();
  }
  function setX(p, x) { var c = P[p]; x = clamp(x, 0, 1); setV(p, c[0] + Math.pow(x, c[3]) * (c[1] - c[0])); }
  all(".k[data-p]").forEach(function (k) {
    var p = k.getAttribute("data-p"), y0, x0; knobs[p] = k; k.innerHTML = "<i></i>"; k.tabIndex = 0;
    k.setAttribute("role", "slider"); k.setAttribute("aria-valuemin", 0); k.setAttribute("aria-valuemax", 100);
    k.addEventListener("pointerdown", function (e) { e.preventDefault(); k.focus({ preventScroll: true }); k.setPointerCapture(e.pointerId); y0 = e.clientY - e.clientX; x0 = pos(p, V[p]); });
    k.addEventListener("pointermove", function (e) { if (y0 == null) return; setX(p, x0 + (y0 - (e.clientY - e.clientX)) / (e.shiftKey ? 700 : 190)); });
    ["pointerup", "pointercancel"].forEach(function (n) { k.addEventListener(n, function () { y0 = null; }); });
    k.addEventListener("dblclick", function () { setV(p, P[p][2]); });
    k.addEventListener("keydown", function (e) {
      var d = { ArrowUp: .03, ArrowRight: .03, ArrowDown: -.03, ArrowLeft: -.03, PageUp: .15, PageDown: -.15 }[e.key], st = p === "time" ? .2 : p === "pitch" ? 1 / 24 : 0;
      if (e.key === "Home") d = -1; if (e.key === "End") d = 1; if (!d) return; e.preventDefault(); if (st && Math.abs(d) < .1) d = d > 0 ? st : -st; setX(p, pos(p, V[p]) + d);
    });
  });

  /* ---- steps and programs */
  all(".lane").forEach(function (l, r) {
    for (var i = 0; i < 16; i++) (function (i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "st"; l.appendChild(b); steps[r][i] = b;
      b.addEventListener("click", function () { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); });
    })(i);
  });
  function on(r, i) { return steps[r][i].getAttribute("aria-pressed") === "true"; }
  function load(n) {
    prg = n; notes = PRG[n].n; ["k", "h", "b"].forEach(function (q, r) { for (var i = 0; i < 16; i++) steps[r][i].setAttribute("aria-pressed", PRG[n][q][i] === "x"); });
    all("#pats button").forEach(function (b, i) { b.setAttribute("aria-checked", i === n); });
  }
  all("#pats button").forEach(function (b, i) { b.addEventListener("click", function () { load(i); }); });

  /* ---- patch cables: nerve outputs into module inputs */
  var COL = { slow: "#ff6846", fast: "#8fd0ff", rand: "#c6ff26", kick: "#f2f2f2" }, patch = {}, arm = null, svg = $("cables"), drag = null;
  function mid(j) { var a = j.getBoundingClientRect(), b = rack.getBoundingClientRect(); return [a.left + a.width / 2 - b.left, a.top + a.height / 2 - b.top]; }
  function wire(a, b, c, s) {
    var d = Math.hypot(b[0] - a[0], b[1] - a[1]), g = 34 + d * .28 + (s || 0), lim = (rack.clientHeight - 14 - .25 * Math.max(a[1], b[1])) / .75, p = "M" + a[0] + " " + a[1] + "C" + a[0] + " " + Math.min(a[1] + g, lim) + " " + b[0] + " " + Math.min(b[1] + g, lim) + " " + b[0] + " " + b[1];
    return '<path d="' + p + '" transform="translate(4 9)" stroke="#000" stroke-opacity=".45" stroke-width="9"/><path d="' + p + '" stroke="#08080a" stroke-width="10"/><path d="' + p + '" stroke="' + c + '" stroke-width="7"/><path d="' + p + '" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" transform="translate(-1.4 -1.4)"/>' +
      [a, b].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="12.5" fill="' + c + '" stroke="#08080a" stroke-width="2"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="5" fill="#08080a" stroke="none"/>'; }).join("");
  }
  function J(n) { return rack.querySelector('[data-j="' + n + '"]'); }
  function draw() {
    var h = ""; Object.keys(patch).forEach(function (i, n) { h += wire(mid(J(patch[i])), mid(J(i)), COL[patch[i]], n * 12); });
    if (drag) h += wire(mid(J(drag[0])), drag[1], COL[drag[0]]); svg.innerHTML = h; svg.setAttribute("viewBox", "0 0 " + rack.clientWidth + " " + rack.clientHeight);
  }
  function setArm(n) { arm = n; all(".jack").forEach(function (j) { j.classList.toggle("arm", j.getAttribute("data-j") === n); }); rack.classList.toggle("picking", !!n); }
  function say(s) { $("say").textContent = s; }
  function plug(o, i) { patch[i] = o; setArm(null); draw(); say(J(o).getAttribute("aria-label") + " > " + J(i).getAttribute("aria-label")); }
  all(".jack[data-j]").forEach(function (j) {
    var n = j.getAttribute("data-j"), isOut = j.classList.contains("out"), moved, skip;
    j.addEventListener("click", function () {
      if (skip) { skip = false; return; }
      if (isOut) setArm(arm === n ? null : n); else if (arm) plug(arm, n); else if (patch[n]) { delete patch[n]; draw(); say(t("Unplugged")); }
    });
    j.addEventListener("pointerdown", function (e) { var from = isOut ? n : patch[n]; if (!from) return; moved = false; j.setPointerCapture(e.pointerId); drag = [from, mid(j), isOut ? null : n, e.clientX, e.clientY]; });
    j.addEventListener("pointermove", function (e) {
      if (!drag) return; if (!moved && Math.hypot(e.clientX - drag[3], e.clientY - drag[4]) < 8) return;
      if (!moved) { moved = true; if (drag[2]) delete patch[drag[2]]; rack.classList.add("picking"); } var b = rack.getBoundingClientRect(); drag[1] = [e.clientX - b.left, e.clientY - b.top]; draw();
    });
    ["pointerup", "pointercancel"].forEach(function (ev) { j.addEventListener(ev, function (e) {
      if (!drag) return; var d = drag; drag = null; if (!moved) return; skip = true; setTimeout(function () { skip = false; }, 50);
      var best = null, bd = 44; all(".jack.in").forEach(function (q) { var r = q.getBoundingClientRect(), x = Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY); if (x < bd) { bd = x; best = q.getAttribute("data-j"); } });
      if (best && ev === "pointerup") plug(d[0], best); else { setArm(null); draw(); }
    }); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setArm(null); });

  /* ---- sound */
  var AC = null, N = {}, playing = false, nextT = 0, step = 0, q = [], hits = [], rnd = 0, timer = null, ctlT = null, t0 = 0;
  function curve(a) { var c = new Float32Array(1025); for (var i = 0; i < 1025; i++) c[i] = Math.tanh((i / 512 - 1) * a) / Math.tanh(a); return c; }
  function build() {
    AC = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: "playback" });
    var g = function (v, d) { var n = AC.createGain(); n.gain.value = v; if (d) n.connect(d); return n; }, f = function (k, fr, qv, d) { var n = AC.createBiquadFilter(); n.type = k; n.frequency.value = fr; n.Q.value = qv; n.connect(d); return n; };
    N.an = AC.createAnalyser(); N.an.fftSize = 2048; N.an.smoothingTimeConstant = .72; N.aL = AC.createAnalyser(); N.aR = AC.createAnalyser(); N.aL.fftSize = N.aR.fftSize = 1024;
    N.vol = g(0, AC.destination); N.cmp = AC.createDynamicsCompressor(); N.cmp.threshold.value = -12; N.cmp.ratio.value = 5; N.cmp.attack.value = .004; N.cmp.release.value = .14;
    N.cmp.connect(N.vol); N.cmp.connect(N.an); var sp = AC.createChannelSplitter(2); N.vol.connect(sp); sp.connect(N.aL, 0); sp.connect(N.aR, 1);
    var sh = AC.createWaveShaper(); sh.curve = curve(1.7); sh.oversample = "2x"; sh.connect(N.cmp); N.bus = g(.8, sh);
    N.duck = g(1, N.bus); var ds = AC.createWaveShaper(); ds.curve = curve(3); ds.oversample = "2x"; N.bout = g(.5, N.duck); ds.connect(N.bout);
    N.f2 = f("lowpass", 600, .6, ds); N.f1 = f("lowpass", 600, 11, N.f2); N.vca = g(0, N.f1);
    N.saw = g(.6, N.vca); N.sq = g(.3, N.vca); N.o1 = AC.createOscillator(); N.o1.type = "sawtooth"; N.o1.connect(N.saw); N.o2 = AC.createOscillator(); N.o2.type = "square"; N.o2.connect(N.sq); N.o1.start(); N.o2.start();
    var L = AC.sampleRate * 2, b = AC.createBuffer(1, L, AC.sampleRate), d = b.getChannelData(0); for (var i = 0; i < L; i++) d[i] = Math.random() * 2 - 1; N.nb = b;
    N.sg = g(0, N.duck); N.sf = f("bandpass", 2400, .8, N.sg); var ns = AC.createBufferSource(); ns.buffer = b; ns.loop = true; ns.connect(N.sf); ns.start();
    /* River: the echo crosses from one bank to the other */
    N.in = g(.55); N.bout.connect(N.in); N.sg.connect(N.in); N.dl = AC.createDelay(2); N.dr = AC.createDelay(2); var hp = f("highpass", 260, .5, N.dl); N.in.connect(hp); N.fb = g(0, N.dl); N.dl.connect(N.dr); N.dr.connect(N.fb);
    var pan = function (x) { if (AC.createStereoPanner) { var p = AC.createStereoPanner(); p.pan.value = x; p.connect(N.bus); return p; } return N.bus; }; N.rt = [g(0, pan(-.9)), g(0, pan(.9))]; N.dl.connect(N.rt[0]); N.dr.connect(N.rt[1]); N.hp = f("highpass", 7600, .7, N.bus); N.hs = g(.3, N.hp); N.hsend = g(.3, N.in);
  }
  var s16 = function () { return 15 / V.bpm; };
  function kick(w) { var o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(210, w); o.frequency.exponentialRampToValueAtTime(52, w + .07); o.frequency.exponentialRampToValueAtTime(43, w + .3); g.gain.setValueAtTime(.0001, w); g.gain.exponentialRampToValueAtTime(1.05, w + .002); g.gain.exponentialRampToValueAtTime(.001, w + .34); o.connect(g); g.connect(N.bus); o.start(w); o.stop(w + .36);
    N.duck.gain.cancelScheduledValues(w); N.duck.gain.setValueAtTime(.28, w); N.duck.gain.linearRampToValueAtTime(1, w + .17); hits.push(w); if (hits.length > 24) hits.shift(); }
  function hat(w, a, len) { var s = AC.createBufferSource(), g = AC.createGain(); s.buffer = N.nb; g.gain.setValueAtTime(a, w); g.gain.exponentialRampToValueAtTime(.001, w + len); s.connect(g); g.connect(N.hs); g.connect(N.hsend); s.start(w, Math.random()); s.stop(w + len + .02); }
  function bass(w, n, acc) { var fr = 49 * Math.pow(2, (n + Math.round(V.pitch)) / 12); [N.o1, N.o2].forEach(function (o) { o.frequency.setTargetAtTime(fr, w, .006); }); var g = N.vca.gain; g.cancelScheduledValues(w); g.setTargetAtTime(acc ? 1 : .72, w, .003); g.setTargetAtTime(0, w + .02, V.decay * .5); }
  function sched() {
    var ahead = document.hidden ? 1.6 : .14;
    while (nextT < AC.currentTime + ahead) {
      var w = nextT + (step % 2 ? V.swing * s16() : 0); if (on(0, step)) kick(w); if (on(1, step)) hat(w, step % 4 === 2 ? .8 : .42, step % 4 === 2 ? .13 : .045); if (on(2, step)) bass(w, notes[step], step % 4 === 2);
      q.push([step, w, Math.random() * 2 - 1]); nextT += s16(); step = (step + 1) % 16;
    }
  }
  function cv(n) {
    var x = AC.currentTime - t0; if (n === "slow") return Math.sin(6.2832 * V.rate * x); if (n === "fast") return Math.sin(6.2832 * V.rate * 9 * x); if (n === "rand") return rnd;
    var h = 0; hits.forEach(function (w) { if (w <= AC.currentTime) h = w; }); return h ? Math.exp(-(AC.currentTime - h) * 9) : 0;
  }
  var shown = { cut: 0, stat: 0 };
  function push() {
    if (!AC) return; var n = AC.currentTime, m = function (i) { return patch[i] ? cv(patch[i]) * V.depth : 0; }, s = function (p, v, k) { p.setTargetAtTime(v, n, k || .02); };
    var c = clamp(V.cut * Math.pow(2, m("cutin") * 2.3), 60, 12000); shown.cut = c; s(N.f1.frequency, c, .012); s(N.f2.frequency, Math.min(c * 1.25, 14000), .012); s(N.f1.Q, V.res); s(N.bout.gain, .56 - V.res * .009);
    var d = m("pitchin") * 700; s(N.o1.detune, d, .004); s(N.o2.detune, d + 7, .004); s(N.saw.gain, .7 * (1 - V.shape)); s(N.sq.gain, .5 * V.shape);
    shown.stat = clamp(V.stat + m("statin") * .5, 0, 1); s(N.sg.gain, playing ? Math.pow(shown.stat, 1.6) * .55 : 0, .01); s(N.sf.frequency, V.col);
    var r = clamp(V.ret + m("rivin") * .4, 0, .85), dt = [1, 2, 4 / 3, 3, 4, 6][Math.round(V.time)] * s16(); s(N.dl.delayTime, dt, .08); s(N.dr.delayTime, dt, .08); s(N.fb.gain, r * .8); s(N.rt[0].gain, r * .8); s(N.rt[1].gain, r * .8); s(N.hsend.gain, r * .5);
    s(N.vol.gain, playing ? V.vol * V.vol * 1.1 : 0, .02);
  }
  function play(v) {
    if (v && CH.live) return; if (!AC) { if (!v) return; build(); }
    if (v) { if (navigator.audioSession) try { navigator.audioSession.type = "playback"; } catch (e) {} AC.resume(); playing = true; t0 = AC.currentTime; nextT = AC.currentTime + .08; step = 0; q = []; clearInterval(timer); clearInterval(ctlT); timer = setInterval(sched, 25); ctlT = setInterval(push, 22); sched(); }
    else { playing = false; clearInterval(timer); clearInterval(ctlT); N.vca.gain.cancelScheduledValues(AC.currentTime); N.vca.gain.setTargetAtTime(0, AC.currentTime, .02); all(".st.now").forEach(function (b) { b.classList.remove("now"); }); setTimeout(function () { if (!playing) AC.suspend(); }, 400); }
    push(); labels(); kickLoop();
  }
  $("key").addEventListener("click", function () { play(!playing); });
  $("cv").addEventListener("click", function () { play(!playing); });

  /* ---- faces of the signal */
  var FACES = [["Waveform", "Oscilloscope trace of the live audio."], ["Spectrum", "Level bars across the frequency range."], ["Sigil", "The NFFP mark, pulsing with the kick."], ["Gear cam", "Close-up of hands, decks, knobs and cables. Faces out of frame."], ["Masked", "Artist on camera behind a mask or as a silhouette."], ["Void", "Black screen, audio only. Pure signal."]], face = 0, fk = $("facek");
  fk.innerHTML = "<i></i>"; fk.tabIndex = 0;
  function setFace(i) { face = (i + 6) % 6; fk.style.setProperty("--a", (-135 + face * 54) + "deg"); labels(); if (reduce || !raf) frame(0); }
  all("#faces button").forEach(function (b, i) { b.addEventListener("click", function () { setFace(i); }); });
  fk.addEventListener("click", function () { setFace(face + 1); });
  fk.addEventListener("keydown", function (e) { var d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, Enter: 1, " ": 1 }[e.key]; if (d) { e.preventDefault(); setFace(face + d); } });

  /* ---- schedule */
  var SC = window.SCHEDULE || [];
  function fmt(s) { try { return new Date(s).toLocaleString("en-GB", { timeZone: "Africa/Casablanca", weekday: "short", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: false }); } catch (e) { return s; } }
  function nextText() { if (CH.live) return t("Transmission in progress"); var n = SC.filter(function (s) { return Date.parse(s.start) >= Date.now(); }).sort(function (a, b) { return Date.parse(a.start) - Date.parse(b.start); })[0]; return n ? t("Next transmission:") + " " + fmt(n.start) : t("Next transmission: to be announced"); }
  (function () {
    var l = SC.filter(function (s) { return Date.parse(s.start) >= Date.now() - 144e5; }).sort(function (a, b) { return Date.parse(a.start) - Date.parse(b.start); }); if (!l.length) return; var r = $("sched"); r.textContent = "";
    l.forEach(function (s) { var d = document.createElement("div"); d.className = "sched-row mono"; [fmt(s.start), s.alias || t("Unlisted"), t(s.mode || "Waveform")].forEach(function (x) { var e = document.createElement("span"); e.textContent = x; d.appendChild(e); }); r.appendChild(d); });
  })();

  function labels() {
    var f = FACES[face]; $("mode-t").textContent = t(f[0]); $("face-d").textContent = t(f[1]); all("#faces button").forEach(function (b, i) { b.setAttribute("aria-checked", i === face); });
    fk.setAttribute("aria-label", t("Face of the signal") + ": " + t(f[0])); $("lamp-t").textContent = t(CH.live ? "On air" : "Off air"); $("next-t").textContent = nextText();
    $("src-t").textContent = CH.live ? t("Transmission in progress") : (playing ? t("Test signal, played by this rack") : ""); $("key").classList.toggle("on", playing); $("key").setAttribute("aria-pressed", playing); $("key").setAttribute("aria-label", t("Play the rack"));
    $("send").href = "mailto:bookings@nffp-systems.xyz?subject=" + encodeURIComponent("Broadcast // face of the signal: " + f[0]);
    all(".k[data-p]").forEach(function (k) { var c = k.parentNode, m = k.closest(".mod").querySelector("h3").textContent; k.setAttribute("aria-label", m + ", " + c.querySelector(".lab").textContent); });
    all(".jack[data-j]").forEach(function (j) { j.setAttribute("aria-label", j.closest(".mod").querySelector("h3").textContent + ", " + j.parentNode.querySelector(".lab").textContent); });
    steps.forEach(function (r, i) { var n = all(".lane .lab")[i].textContent; r.forEach(function (b, k) { b.setAttribute("aria-label", n + " " + (k + 1)); }); });
  }

  /* ---- live player */
  var SRC = {
    youtube: function (id) { return /^[\w-]{11}$/.test(id) && "https://www.youtube.com/embed/" + id + "?autoplay=1&rel=0"; }, twitch: function (id) { return /^\w{3,25}$/.test(id) && "https://player.twitch.tv/?channel=" + id + "&parent=" + location.hostname + "&autoplay=true"; },
    kick: function (id) { return /^[\w-]{3,25}$/.test(id) && "https://player.kick.com/" + id; }, mixcloud: function (id) { return /^\/[\w\-\/]+\/$/.test(id) && "https://www.mixcloud.com/widget/iframe/?feed=" + encodeURIComponent(id) + "&autoplay=1&light=0"; }
  }, LAB = { youtube: "YouTube", twitch: "Twitch", kick: "Kick", mixcloud: "Mixcloud" };
  function mount(n) {
    var u = SRC[n] && SRC[n](CH.sources[n]); if (!u) return; var o = $("crt").querySelector("iframe"); if (o) o.remove(); var f = document.createElement("iframe"); f.src = u; f.title = LAB[n]; f.allow = "autoplay; fullscreen; encrypted-media"; f.setAttribute("allowfullscreen", ""); $("crt").appendChild(f); $("crt").classList.add("live");
    all("#tabs button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-p") === n); });
  }
  (function () {
    var ns = Object.keys(CH.sources || {}).filter(function (n) { return SRC[n]; }); if (!CH.live || !ns.length) return; $("lamp").classList.add("on"); var tb = $("tabs"); tb.hidden = false;
    ns.forEach(function (n) { var b = document.createElement("button"); b.type = "button"; b.setAttribute("data-p", n); b.textContent = LAB[n]; b.addEventListener("click", function () { mount(n); }); tb.appendChild(b); }); mount(ns[0]); $("key").disabled = true;
  })();

  /* ---- meters and screen: everything is read from the sound itself */
  var vu = $("vu"), seg = [[], []]; [0, 1].forEach(function (c) { var b = document.createElement("b"); for (var i = 0; i < 14; i++) { var s = document.createElement("span"); b.appendChild(s); seg[c].unshift(s); } vu.appendChild(b); });
  var cv2 = $("cv"), x = cv2.getContext("2d"), W = cv2.width, H = cv2.height, td = new Float32Array(2048), fd = new Uint8Array(1024), sd = new Float32Array(1024), pk = [0, 0], logo = new Image(), off = document.createElement("canvas"), ox; off.width = 160; off.height = 100; ox = off.getContext("2d", { willReadFrequently: true }); var tr = document.createElement("canvas"), tx = tr.getContext("2d"); tr.width = W; tr.height = H; logo.src = rack.getAttribute("data-logo"); logo.onload = function () { if (!raf) frame(0); };
  function glow(fn, c, w) { x.save(); x.globalCompositeOperation = "lighter"; x.lineJoin = "round"; x.strokeStyle = c; x.globalAlpha = .22; x.lineWidth = w * 5; fn(); x.stroke(); x.globalAlpha = .5; x.lineWidth = w * 2.2; fn(); x.stroke(); x.globalAlpha = 1; x.strokeStyle = "#eaf4ff"; x.lineWidth = w; fn(); x.stroke(); x.restore(); }
  function txt(s, px, py, al, sz) { x.font = "600 " + (sz || 21) + "px Hanken,Alex,sans-serif"; x.textAlign = al || "left"; x.fillStyle = "#cfe4ff"; x.fillText(s, px, py); }
  function box(bx, by, r, s) { x.strokeStyle = "#fff"; x.lineWidth = 2; x.strokeRect(bx - r, by - r, r * 2, r * 2); txt(s, bx + r + 9 > W - 130 ? bx - r - 9 : bx + r + 9, by + 7, bx + r + 9 > W - 130 ? "right" : "left"); }
  function frame(ms) {
    x.direction = document.documentElement.getAttribute("data-lang") === "ar" ? "rtl" : "ltr";
    var k = 0, pz = 0, i, j; if (AC && playing) { N.an.getFloatTimeDomainData(td); N.an.getByteFrequencyData(fd); k = cv("kick"); } else { td.fill(0); fd.fill(0); }
    var z = 0; for (i = 1; i < 900; i++) if (td[i - 1] <= 0 && td[i] > 0) { z = i; break; } for (i = 0; i < 2048; i++) if (Math.abs(td[i]) > Math.abs(td[pz])) pz = i;
    var peak = Math.abs(td[pz]), f = FACES[face][0]; x.fillStyle = "#02040c"; x.fillRect(0, 0, W, H);
    if (f !== "Void") { x.strokeStyle = "rgba(70,130,255,.16)"; x.lineWidth = 1; x.beginPath(); for (i = 1; i < 10; i++) { x.moveTo(i * W / 10, 0); x.lineTo(i * W / 10, H); } for (i = 1; i < 6; i++) { x.moveTo(0, i * H / 6); x.lineTo(W, i * H / 6); } x.stroke(); }
    if (f === "Waveform") {
      var n = 1100, p2 = z; for (i = z; i < z + n; i++) if (Math.abs(td[i]) > Math.abs(td[p2])) p2 = i;
      tx.globalCompositeOperation = "destination-out"; tx.fillStyle = "rgba(0,0,0,.4)"; tx.fillRect(0, 0, W, H); tx.globalCompositeOperation = "source-over"; if (!playing) tx.clearRect(0, 0, W, H); tx.strokeStyle = "#1d55d8"; tx.lineWidth = 3; tx.beginPath(); for (i = 0; i < n; i += 4) tx[i ? "lineTo" : "moveTo"](i / n * W, H / 2 - td[z + i] * H * .5); x.drawImage(tr, 0, 0); tx.stroke();
      glow(function () { x.beginPath(); for (i = 0; i < n; i += 2) x[i ? "lineTo" : "moveTo"](i / n * W, H / 2 - td[z + i] * H * .5); }, "#2f74ff", 3);
      if (peak > .03) box((p2 - z) / n * W, H / 2 - td[p2] * H * .5, 17, t("peak") + " " + Math.abs(td[p2]).toFixed(2));
    } else if (f === "Spectrum") {
      for (i = 0; i < 48; i++) { var a = Math.floor(Math.pow(i / 48, 2.1) * 760) + 1, b = Math.max(a + 1, Math.floor(Math.pow((i + 1) / 48, 2.1) * 760) + 1), m = 0; for (j = a; j < b; j++) m = Math.max(m, fd[j]); m /= 255;
        for (j = 0; j < 30; j++) { var y = H - 14 - j * 19.4, on_ = m * 30 - j, r = on_ > 0 ? Math.min(9, 4 + on_ * .8) : 1.6; x.fillStyle = on_ > 0 ? (j > 22 ? "#fff" : j > 13 ? "#8fd0ff" : "#2f74ff") : "#15264f"; x.beginPath(); x.arc(i * 20 + 10, y, r, 0, 6.283); x.fill(); } }
    } else if (f === "Sigil") {
      var R = 232, s = 1 + .05 * k; if (logo.complete && logo.naturalWidth) { x.save(); x.beginPath(); x.arc(W / 2, H / 2, R - 6, 0, 6.283); x.clip(); x.drawImage(logo, W / 2 - R * s, H / 2 - R * s, R * 2 * s, R * 2 * s); x.restore(); }
      glow(function () { x.beginPath(); for (i = 0; i <= 720; i++) { var w = i === 720 ? 0 : i, e = Math.min(1, Math.min(w, 720 - w) / 70), rr = R + 22 + td[z + w] * 64 * e, an = w / 720 * 6.2832 - 1.5708; x[i ? "lineTo" : "moveTo"](W / 2 + rr * Math.cos(an), H / 2 + rr * Math.sin(an)); } }, "#2f74ff", 3);
    } else if (f === "Void") { x.fillStyle = "#000"; x.fillRect(0, 0, W, H); txt(t("Audio only"), W / 2, H / 2 + 7, "center", 26); }
    else { /* drawn small, then printed in one bit */
      ox.fillStyle = "#000"; ox.fillRect(0, 0, 160, 100); var g;
      if (f === "Gear cam") [["cut", 46, 52, 37], ["res", 112, 34, 21], ["decay", 134, 76, 17]].forEach(function (c) { var v = c[0] === "cut" && playing ? pos("cut", clamp(shown.cut, 90, 7000)) : pos(c[0], V[c[0]]), an = (-225 + v * 270) * Math.PI / 180; g = ox.createRadialGradient(c[1] - c[3] * .4, c[2] - c[3] * .5, 1, c[1], c[2], c[3]); g.addColorStop(0, "#fff"); g.addColorStop(.75, "#555"); g.addColorStop(1, "#111"); ox.fillStyle = g; ox.beginPath(); ox.arc(c[1], c[2], c[3], 0, 6.283); ox.fill(); ox.strokeStyle = "#000"; ox.lineWidth = c[3] / 6; ox.beginPath(); ox.moveTo(c[1] + Math.cos(an) * c[3] * .35, c[2] + Math.sin(an) * c[3] * .35); ox.lineTo(c[1] + Math.cos(an) * c[3] * .9, c[2] + Math.sin(an) * c[3] * .9); ox.stroke(); });
      else { g = ox.createRadialGradient(80, 46, 8, 80, 50, 78); g.addColorStop(0, "rgba(255,255,255," + (.55 + .4 * k) + ")"); g.addColorStop(1, "#000"); ox.fillStyle = g; ox.fillRect(0, 0, 160, 100); ox.fillStyle = "#000"; ox.beginPath(); ox.ellipse(80, 42 - k * 2, 19, 25, 0, 0, 6.283); ox.fill(); ox.beginPath(); ox.moveTo(28, 100); ox.quadraticCurveTo(38, 70, 68, 64); ox.lineTo(92, 64); ox.quadraticCurveTo(122, 70, 132, 100); ox.fill(); }
      var d = ox.getImageData(0, 0, 160, 100).data, B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; x.fillStyle = "#cfe4ff"; for (j = 0; j < 100; j++) for (i = 0; i < 160; i++) if (d[(j * 160 + i) * 4] / 255 > (B[(j % 4) * 4 + i % 4] + .5) / 16) x.fillRect(i * 6, j * 6, 5, 5);
      if (f === "Gear cam") { x.fillStyle = "#02040c"; x.fillRect(470, 536, 190, 40); txt(t("Cutoff") + " " + P.cut[4](playing ? shown.cut : V.cut), 480, 563); }
    }
    if (!playing && !CH.live && f !== "Void") { x.font = "700 30px Hanken,Alex,sans-serif"; var s0 = t("Press the emblem. The rack plays."), w0 = x.measureText(s0).width; x.fillStyle = "#f2f2f2"; x.fillRect(W / 2 - w0 / 2 - 20, H * .76 - 34, w0 + 40, 52); x.fillStyle = "#08080a"; x.textAlign = "center"; x.fillText(s0, W / 2, H * .76 + 3); }
    [N.aL, N.aR].forEach(function (a, c) { var v = 0; if (a && playing) { a.getFloatTimeDomainData(sd); for (var i = 0; i < 1024; i++) v = Math.max(v, Math.abs(sd[i])); } pk[c] = Math.max(v, pk[c] * .9); var l = pk[c] < .002 ? 0 : clamp((20 * Math.log10(pk[c]) + 36) / 36 * 14, 0, 14); seg[c].forEach(function (s, i) { s.className = i < l ? (i > 11 ? "h" : "l") : ""; }); });
    while (AC && q.length && q[0][1] <= AC.currentTime) { var it = q.shift(); rnd = it[2]; for (i = 0; i < 3; i++) { var pr = rack.querySelector(".ln" + i + " .st.now"); if (pr) pr.classList.remove("now"); steps[i][it[0]].classList.add("now"); } }
  }
  var raf = null; function loop(ms) { frame(ms); raf = playing && !document.hidden ? requestAnimationFrame(loop) : null; }
  function kickLoop() { if (!raf) raf = requestAnimationFrame(loop); } document.addEventListener("visibilitychange", function () { if (!document.hidden) kickLoop(); });

  /* ---- clock, start */
  function tick() { try { $("clock").textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Casablanca", hour12: false }); } catch (e) {} } tick(); setInterval(tick, 1000);
  function zero() { Object.keys(P).forEach(function (p) { setV(p, P[p][2]); }); load(0); patch = { cutin: "slow", statin: "kick" }; setArm(null); draw(); }
  $("zero").addEventListener("click", zero); document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-l]")) setTimeout(function () { labels(); draw(); kickLoop(); }, 0); });
  zero(); setFace(0); if (window.ResizeObserver) new ResizeObserver(draw).observe(rack); if (document.fonts) document.fonts.ready.then(function () { draw(); kickLoop(); }); window.addEventListener("load", draw);
})();
