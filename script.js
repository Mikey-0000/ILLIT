{
/* ================= data =================
   Facts follow English Wikipedia (Illit, its EP pages and Wonhee), December 2026.
   Member colours are fan picks for this site. */
const MEMBERS = [
  { id: "yunah", n: "Yunah", ko: "윤아", c: "#f7cdd8", from: "South Korea",
    hl: ["Featured with Minju on Kylie Cantrall's “See U Tonight” (2025)"] },
  { id: "minju", n: "Minju", ko: "민주", c: "#dcc9f7", from: "South Korea",
    hl: ["Featured with Yunah on Kylie Cantrall's “See U Tonight” (2025)"] },
  { id: "moka", n: "Moka", ko: "모카", ja: "もか", c: "#fbe3b8", from: "Japan",
    hl: ["La Roche-Posay Tone Up UV ambassador with Iroha (February 2025)"] },
  { id: "wonhee", n: "Wonhee", ko: "원희", c: "#cfe2f7", from: "South Korea", born: "26 June 2007, Busan",
    hl: ["Model for Pocari Sweat (announced April 2024)"] },
  { id: "iroha", n: "Iroha", ko: "이로하", ja: "いろは", c: "#cfeee2", from: "Japan",
    hl: ["La Roche-Posay Tone Up UV ambassador with Moka (February 2025)"] }
];
const PORTRAIT_CREDIT = "Photo: K-POPIT 케이팝잇, CC BY 3.0, via Wikimedia Commons";

const ALBUMS = [
  { id: "super-real-me", t: "SUPER REAL ME", kind: "1st mini album", date: "25 Mar 2024", ac: "#dfeaf0",
    tr: ["My World", "Magnetic", "Midnight Fiction", "Lucky Girl Syndrome"], lead: 1 },
  { id: "ill-like-you", t: "I'LL LIKE YOU", kind: "2nd mini album", date: "21 Oct 2024", ac: "#f7d9e1",
    tr: ["I'll Like You", "Cherish (My Love)", "IYKYK (If You Know You Know)", "Pimple", "Tick-Tack"], lead: 1 },
  { id: "bomb", t: "bomb", kind: "3rd mini album", date: "16 Jun 2025", ac: "#fbe9c9",
    tr: ["Little Monster", "Do the Dance", "Jellyous", "Oops!", "Night Picnic"], lead: 1 },
  { id: "not-cute-anymore", t: "NOT CUTE ANYMORE", kind: "1st single album", date: "24 Nov 2025", ac: "#d9ecf7",
    tr: ["Not Cute Anymore", "Not Me"], lead: 0 },
  { id: "mamihlapinatapai", t: "MAMIHLAPINATAPAI", kind: "4th mini album", date: "30 Apr 2026", ac: "#e7e3f7",
    tr: ["GRWM (Get Ready With Me)", "It's Me", "Paw, Paw!", "Mamihlapinatapai", "Love, Older You"], lead: 1 },
  { id: "break-even", t: "Break Even", kind: "5th mini album", date: "26 Oct 2026", ac: "#f2d2d8",
    tr: ["Super in Love", "More", "You're Under Arrest", "Pop"], lead: 2 }
];

/* To add a concept photo: save it in images/concepts/ and add a line here. */
const PHOTOS = [
  { src: "images/concepts/white-room.jpg", cap: "In the white room", cr: "Official concept photo © BELIFT LAB", r: -2 },
  { src: "images/group.jpg", cap: "All in white", cr: "Photo: TV10, CC BY 4.0, via Wikimedia Commons", r: 2 },
  { src: "images/magnetic-showcase.jpg", cap: "Magnetic debut week, 26 Mar 2024", cr: "Photo: TV10, CC BY 3.0, via Wikimedia Commons", r: -3 },
  { src: "images/magnetic-musicbank.jpg", cap: "Heart hands, Music Bank, 29 Mar 2024", cr: "Photo: K-POPIT 케이팝잇, CC BY 3.0, via Wikimedia Commons", r: 3 },
  { src: "images/group2.jpg", cap: "Off to the 2024 MAMA Awards", cr: "Photo: K-POPIT 케이팝잇, CC BY 3.0, via Wikimedia Commons", r: -1 },
  { src: "images/covers/super-real-me.jpg", cap: "Super Real Me cover", cr: "Album cover © BELIFT LAB", r: 2 }
];

/* ================= drawings ================= */
const SVG = {
  feather: `<svg viewBox="0 0 30 80"><path d="M15 2C4 18 3 48 14 72c12-24 12-52 1-70z" fill="#fff"/><path d="M15 6v70" stroke="#cdd8d5" stroke-width="1.4"/><path d="M15 26l-7-5M15 38l-8-5M15 50l-7-5M15 26l7-5M15 38l8-5M15 50l7-5" stroke="#e6ecea" stroke-width="1"/></svg>`,
  wing: `<svg viewBox="0 0 124 100"><path d="M120 18C92-2 40-2 4 22c14 1 24 4 30 9C18 35 8 44 2 56c16-3 28-1 36 3C24 65 16 74 13 86c22-9 46-13 68-10 22-2 40-20 39-58z" fill="#f1f5f4" stroke="#d6e0dd" stroke-width="1.5" stroke-linejoin="round"/><path d="M120 18C96 4 56 4 24 20c12 2 20 5 26 9-12 4-20 10-26 18 14-2 24 0 32 4-10 6-16 13-19 22 18-6 36-8 52-6 18-4 30-20 31-49z" fill="#fff"/><path d="M116 24C96 14 70 14 46 22M114 34C92 28 70 30 52 38M110 46C92 44 72 48 58 56M104 58C90 58 76 62 64 68" stroke="#e3eae8" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`,
  moon: `<svg viewBox="0 0 60 60"><path d="M40 8A24 24 0 1 0 52 44 19 19 0 1 1 40 8z" fill="#f2d36b" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/><path d="M47 22l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#f4a3bf"/></svg>`,
  star: `<svg viewBox="0 0 60 60"><path d="M30 3l6 17 18-3-13 12 11 15-17-5-5 18-5-18-17 5 11-15L6 17l18 3z" fill="#c8aaf2" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/><circle cx="26" cy="24" r="3" fill="#ffffffaa"/></svg>`,
  unicorn: `<svg viewBox="0 0 80 60" fill="none" stroke="#9b97ad" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M18 32c6-6 26-6 34 0 3 4 2 8-2 9H22c-5-1-7-5-4-9z" fill="#fff"/><path d="M50 30c2-8 8-12 14-10 3 1 3 5 0 6l-6 1" fill="#fff"/><path d="M62 20l6-12-1 13" stroke="#e7b9c6"/><path d="M26 41v10M34 41v10M44 41v10M50 40v10M18 33c-6 0-10 4-10 8"/><path d="M30 30c4-8 12-9 16-4" stroke="#c8aaf2"/><circle cx="61" cy="23" r=".9" fill="#9b97ad"/></svg>`,
  bow: `<svg viewBox="0 0 120 90"><path d="M60 42C40 10 6 12 10 34c3 18 30 18 50 8z" fill="#f7cdd8" stroke="#eaa6b9" stroke-width="2"/><path d="M60 42C80 10 114 12 110 34c-3 18-30 18-50 8z" fill="#f7cdd8" stroke="#eaa6b9" stroke-width="2"/><path d="M28 26c10 0 20 6 28 14M92 26c-10 0-20 6-28 14" stroke="#fde6ec" stroke-width="3" fill="none"/><path d="M56 46L38 86l12-4 8 6zM64 46l18 40-12-4-8 6z" fill="#f3c0cc" stroke="#eaa6b9" stroke-width="2"/><rect x="50" y="34" width="20" height="18" rx="8" fill="#f9d6de" stroke="#eaa6b9" stroke-width="2"/></svg>`,
  halo: `<svg viewBox="0 0 40 40" width="34" height="34"><ellipse cx="20" cy="12" rx="13" ry="5" fill="none" stroke="#f2d36b" stroke-width="3"/><path d="M20 18l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#c8aaf2"/></svg>`,
  cat: `<svg viewBox="0 0 80 70"><path d="M18 30C2 18 2 6 10 4c4 10 12 16 14 22zM62 30c16-12 16-24 8-26-4 10-12 16-14 22z" fill="#fff" stroke="#e8eeec" stroke-width="1.5"/><path d="M24 64c-4-14 0-30 16-30s20 16 16 30z" fill="#fff"/><circle cx="40" cy="30" r="14" fill="#fff"/><path d="M28 22l2-12 8 8M52 22l-2-12-8 8" fill="#fff"/><circle cx="35" cy="30" r="1.8" fill="#8c8a9c"/><circle cx="45" cy="30" r="1.8" fill="#8c8a9c"/><path d="M38 35q2 2 4 0" stroke="#e7a1b5" stroke-width="1.5" fill="none"/><path d="M56 60c10 2 14-6 10-12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`,
  jar: `<svg viewBox="0 0 100 116"><rect x="26" y="4" width="48" height="12" rx="4" fill="#f7cdd8"/><path d="M30 16h40v8c14 6 20 18 20 34v38c0 10-8 16-18 16H28c-10 0-18-6-18-16V58c0-16 6-28 20-34z" fill="#ffffff90" stroke="#d9d2ee" stroke-width="2.5"/><g id="jarStars"></g><path d="M22 60c0-10 4-18 12-22" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`
};
const draw = root => root.querySelectorAll("[data-svg]").forEach(el => { el.innerHTML = SVG[el.dataset.svg] || ""; });

/* ================= helpers ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const store = {
  get(k, d, s = localStorage) { try { const v = s.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v, s = localStorage) { try { s.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
};
const toast = t => { const e = $("#toast"); if (!e) return; e.textContent = t; e.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(() => e.classList.remove("show"), 2400); };
const squish = el => { el.classList.remove("squish"); void el.offsetWidth; el.classList.add("squish"); };
const page = document.body.dataset.page;

draw(document);

/* ================= sky: feathers + floating stickers ================= */
{
  let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const sky = $("#sky");
  const feathers = Array.from({ length: reduced ? 0 : 9 }, () => `<span class="feather" style="left:${(r() * 96).toFixed(1)}%;animation-duration:${(16 + r() * 14).toFixed(1)}s;animation-delay:-${(r() * 30).toFixed(1)}s;width:${(18 + r() * 14).toFixed(0)}px">${SVG.feather}</span>`).join("");
  const drifts = [["moon", 4, 18], ["star", 92, 12], ["star", 6, 70], ["unicorn", 88, 62], ["moon", 94, 86]].map(([k, x, y], i) => `<span class="drift" style="left:${x}%;top:${y}%;animation-delay:-${i * 1.4}s;${k === "unicorn" ? "width:64px" : ""}">${SVG[k]}</span>`).join("");
  sky.innerHTML = feathers + (innerWidth > 980 ? drifts : "");
}

/* ================= sparkle burst on click ================= */
const COLORS = ["#f7cdd8", "#c8aaf2", "#f2d36b", "#cfe2f7", "#ffffff"];
function burst(x, y, n = 10) {
  if (reduced) return;
  for (let i = 0; i < n; i++) {
    const sp = document.createElement("span");
    const a = (Math.PI * 2 * i) / n + Math.random() * .4, d = 30 + Math.random() * 40;
    sp.className = "spark";
    sp.style.cssText = `left:${x - 6}px;top:${y - 6}px;--c:${COLORS[i % COLORS.length]};--dx:${(Math.cos(a) * d).toFixed(0)}px;--dy:${(Math.sin(a) * d).toFixed(0)}px`;
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 900);
  }
}
addEventListener("pointerdown", e => { if (e.target.closest("input,textarea,dialog")) return; burst(e.clientX, e.clientY, 8); });

/* ================= angel cat cursor ================= */
{
  const cat = $("#cat");
  if (cat && fine && !reduced) {
    let mx = -100, my = -100, cx = -100, cy = -100;
    addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; });
    const loop = () => { cx += (mx + 20 - cx) * .14; cy += (my + 18 - cy) * .14; cat.style.transform = `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px) rotate(${Math.max(-12, Math.min(12, (mx + 20 - cx) * .3)).toFixed(1)}deg)`; requestAnimationFrame(loop); };
    loop();
  } else if (cat) cat.remove();
}

/* ================= home page ================= */
if (page === "home") {
  /* envelope intro, once per visit */
  const intro = $("#intro"), env = $("#env");
  const close = () => { intro.classList.add("done"); store.set("illitOpened", true, sessionStorage); };
  if (store.get("illitOpened", false, sessionStorage) || reduced) intro.remove();
  else {
    env.focus({ preventScroll: true });
    env.addEventListener("click", () => {
      if (env.classList.contains("open")) return;
      env.classList.add("open");
      const b = env.getBoundingClientRect(); burst(b.left + b.width / 2, b.top + b.height / 2, 16);
      setTimeout(() => { close(); toast("✧ welcome to the dream, GLLIT"); }, 1400);
    });
    addEventListener("keydown", e => { if (e.key === "Escape" && document.body.contains(intro)) close(); });
  }

  /* members */
  $("#memberList").innerHTML = MEMBERS.map(m => `<a class="mem" href="${m.id}.html" style="--mc:${m.c}"><span class="bubble"><img src="images/${m.id}.jpg" alt=""></span><b>${m.n}</b><small>${m.ko}</small></a>`).join("");

  /* albums: flip cards */
  $("#albumList").innerHTML = ALBUMS.map(a => `<div class="album" role="button" tabindex="0" aria-pressed="false" aria-label="${esc(a.t)}: show tracklist" style="--ac:${a.ac}">
    <span class="inner"><span class="face front"><img src="images/covers/${a.id}.jpg" alt="${esc(a.t)} cover" loading="lazy"></span>
    <span class="face back"><h3>${esc(a.t)}</h3><span class="when">${a.kind} · ${a.date}</span><ol>${a.tr.map((t, i) => `<li${i === a.lead ? ' class="lead"' : ""}>${esc(t)}</li>`).join("")}</ol></span></span>
    <p><b>${esc(a.t)}</b><span>${a.date.slice(-4)}</span></p></div>`).join("");
  document.querySelectorAll(".album").forEach(b => b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.click(); } }));
  document.querySelectorAll(".album").forEach(b => b.addEventListener("click", () => {
    const on = b.classList.toggle("flip");
    b.setAttribute("aria-pressed", String(on));
    b.setAttribute("aria-label", `${b.querySelector("h3").textContent}: ${on ? "show cover" : "show tracklist"}`);
  }));

  /* dream photos + lightbox */
  $("#photoList").innerHTML = PHOTOS.map((p, i) => `<button class="pol" type="button" data-i="${i}" style="--r:${p.r}deg" aria-label="Open photo: ${esc(p.cap)}"><img src="${p.src}" alt="" loading="lazy"><span>${esc(p.cap)}</span></button>`).join("");
  const lb = $("#lightbox"); let li = 0;
  const open = i => { li = (i + PHOTOS.length) % PHOTOS.length; const p = PHOTOS[li]; $("#lbImg").src = p.src; $("#lbImg").alt = p.cap; $("#lbCap").innerHTML = `${esc(p.cap)}<small>${esc(p.cr)}</small>`; if (!lb.open) lb.showModal(); };
  document.querySelectorAll(".pol").forEach(b => b.addEventListener("click", () => open(+b.dataset.i)));
  $("#lbPrev").addEventListener("click", () => open(li - 1));
  $("#lbNext").addEventListener("click", () => open(li + 1));
  $("#lbClose").addEventListener("click", () => lb.close());
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
  lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") open(li - 1); if (e.key === "ArrowRight") open(li + 1); });

  /* wish jar */
  let wishes = store.get("illitWishes", []);
  const jarStars = () => {
    let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    $("#jarStars").innerHTML = wishes.slice(-40).map((w, i) => `<path transform="translate(${(22 + r() * 56).toFixed(0)} ${(102 - (i % 40) * 1.7 - r() * 14).toFixed(0)}) rotate(${(r() * 60).toFixed(0)}) scale(.95)" d="M0-10l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="${COLORS[i % 4]}"><title>${esc(w.t)}</title></path>`).join("");
    $("#wishCount").textContent = `${wishes.length} ${wishes.length === 1 ? "star" : "stars"} in the jar`;
  };
  jarStars();
  $("#wishForm").addEventListener("submit", e => {
    e.preventDefault();
    const inp = $("#wishText"), t = inp.value.trim();
    if (!t) { inp.focus(); toast("write a little wish first ♡"); return; }
    const from = inp.getBoundingClientRect(), to = $("#jar").getBoundingClientRect();
    const st = document.createElement("span");
    st.className = "spark";
    st.style.cssText = `left:${from.left + 20}px;top:${from.top + 10}px;width:22px;height:22px;--c:#f2d36b;--dx:${(to.left + to.width / 2 - from.left - 30).toFixed(0)}px;--dy:${(to.top + to.height / 2 - from.top - 20).toFixed(0)}px;animation-duration:.9s;box-shadow:none`;
    document.body.appendChild(st);
    setTimeout(() => {
      st.remove();
      wishes.push({ t, d: Date.now() });
      wishes = wishes.slice(-200);
      const ok = store.set("illitWishes", wishes);
      jarStars(); squish($("#jar"));
      toast(ok ? "✧ your wish became a star" : "✧ your wish became a star (it won't be saved in this browser)");
    }, reduced ? 0 : 850);
    inp.value = "";
  });

  /* music box */
  let ctx, playing = false, timer;
  const aud = $("#aud"), cd = $("#cd");
  const TUNE = [76, 79, 83, 84, 83, 79, 76, 74, 76, 79, 81, 79, 76, 72, 74, 76, 79, 83, 86, 84, 83, 79, 81, 79];
  const note = (m, t) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine"; o.frequency.value = 440 * 2 ** ((m - 69) / 12); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.2, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + 1.4); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 1.5); };
  const loop = () => { const t0 = ctx.currentTime + .05; TUNE.forEach((m, i) => note(m, t0 + i * .34)); timer = setTimeout(loop, TUNE.length * 340); };
  const stopBox = () => { clearTimeout(timer); playing = false; $("#wind").textContent = "Wind it up"; };
  $("#wind").addEventListener("click", async () => {
    try {
      aud.pause();
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      await ctx.resume();
      if (playing) { stopBox(); cd.classList.remove("spin"); $("#mstat").textContent = "The music box is resting."; return; }
      playing = true; loop(); cd.classList.add("spin");
      $("#wind").textContent = "Stop"; $("#mstat").textContent = "Now playing: an original dream lullaby."; toast("♪ the music box is singing");
    } catch (err) { $("#mstat").textContent = "Your browser blocked sound here. Try again after a tap."; }
  });
  $("#own").addEventListener("change", async e => {
    const f = e.target.files[0]; if (!f) return;
    stopBox();
    aud.src = URL.createObjectURL(f);
    try { await aud.play(); cd.classList.add("spin"); $("#mstat").textContent = "Now playing: " + f.name; toast("♪ " + f.name); }
    catch (err) { $("#mstat").textContent = "Couldn't play that file."; }
  });
}

/* ================= member page ================= */
if (page === "member") {
  const i = Math.max(0, MEMBERS.findIndex(m => m.id === document.body.dataset.member));
  const m = MEMBERS[i], prev = MEMBERS[(i + 4) % 5], next = MEMBERS[(i + 1) % 5];
  document.body.style.setProperty("--mc", m.c);
  $("#member").innerHTML = `<div class="halo-wrap" style="position:relative">
      <div class="ring" aria-hidden="true"></div>
      <span class="wing l" aria-hidden="true">${SVG.wing}</span><span class="wing r" aria-hidden="true">${SVG.wing}</span>
      <div class="halo"><img src="images/${m.id}.jpg" alt="${m.n}"></div>
      <span class="hero-sticker a" aria-hidden="true">${i % 2 ? SVG.moon : SVG.star}</span>
    </div>
    <div>
      <p class="pixel" style="color:var(--soft);margin:0">member ${i + 1} / 5</p>
      <h1>${m.n}<small>${m.ko}${m.ja ? " · " + m.ja : ""}</small></h1>
      <dl class="facts"><dt>From</dt><dd>${m.from}</dd>${m.born ? `<dt>Born</dt><dd>${m.born}</dd>` : ""}<dt>Joined</dt><dd>Through <i>R U Next?</i> (2023)</dd><dt>Debut</dt><dd>25 March 2024, with “Magnetic”</dd><dt>Her colour here</dt><dd><span class="dot"></span>fan pick</dd></dl>
      <ul>${m.hl.map(h => `<li>${esc(h)}</li>`).join("")}</ul>
      <div class="mp-nav"><a class="jelly blue" href="${prev.id}.html">← ${prev.n}</a><a class="jelly" href="${next.id}.html">${next.n} →</a></div>
    </div>`;
  $("#others").innerHTML = MEMBERS.filter(x => x.id !== m.id).map(x => `<a class="mem" href="${x.id}.html" style="--mc:${x.c}" aria-label="${x.n}'s page"><span class="bubble"><img src="images/${x.id}.jpg" alt=""></span><b>${x.n}</b></a>`).join("");
  $("#credit").textContent = PORTRAIT_CREDIT + ".";
  setTimeout(() => toast(`✧ you're visiting ${m.n}`), 400);
}
}
