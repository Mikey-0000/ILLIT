{
/* ---------- data ----------
   Member and release facts follow English Wikipedia (Illit, the EP articles and Wonhee) as of December 2026.
   Member colours are this site's own picks. */
const MEMBERS = [
  { id: "yunah", n: "Yunah", ko: "윤아", c: "#ffb3d6", nat: "South Korea",
    hl: ["Featured with Minju on Kylie Cantrall's “See U Tonight” (2025)"] },
  { id: "minju", n: "Minju", ko: "민주", c: "#c9b6ff", nat: "South Korea",
    hl: ["Featured with Yunah on Kylie Cantrall's “See U Tonight” (2025)"] },
  { id: "moka", n: "Moka", ko: "모카", ja: "もか", c: "#ffd2b3", nat: "Japan",
    hl: ["Named a La Roche-Posay Tone Up UV ambassador with Iroha (February 2025)"] },
  { id: "wonhee", n: "Wonhee", ko: "원희", c: "#a9d6ff", nat: "South Korea", born: "26 June 2007, Busan",
    hl: ["Announced as a model for Pocari Sweat (April 2024)"] },
  { id: "iroha", n: "Iroha", ko: "이로하", ja: "いろは", c: "#b8f0d2", nat: "Japan",
    hl: ["Named a La Roche-Posay Tone Up UV ambassador with Moka (February 2025)"] }
];

const RELEASES = [
  { id: "super-real-me", t: "Super Real Me", kind: "1st EP", date: "2024-03-25", c: ["#bfe0ff", "#ffc9e3"], motif: "magnet",
    tr: [["My World"], ["Magnetic", "Lead single"], ["Midnight Fiction"], ["Lucky Girl Syndrome"]],
    note: "The debut. “Magnetic” topped South Korea's Circle Digital Chart and entered charts in many other countries." },
  { id: "ill-like-you", t: "I'll Like You", kind: "2nd EP", date: "2024-10-21", c: ["#ffc9e3", "#dccbff"], motif: "clock",
    tr: [["I'll Like You"], ["Cherish (My Love)", "Lead single"], ["IYKYK (If You Know You Know)"], ["Pimple"], ["Tick-Tack", "Single"]],
    note: "Entered the Billboard 200 at number 94. An English version of “Tick-Tack”, “Baby It's Both” featuring Ava Max, followed on 22 November 2024." },
  { id: "almond-chocolate", t: "Almond Chocolate", kind: "Japanese single", date: "2025-02", c: ["#ffe2c4", "#c79a7a"], motif: "heart",
    tr: [["Almond Chocolate", "Single"]],
    note: "A Japanese-language song released in February 2025, later included on the single “Toki Yo Tomare”." },
  { id: "bomb", t: "Bomb", kind: "3rd EP", date: "2025-06-16", c: ["#fff3b0", "#ff9fcd"], motif: "bubbles",
    tr: [["Little Monster"], ["Do the Dance", "Lead single"], ["Jellyous", "Follow-up"], ["Oops!"], ["Night Picnic (밤소풍)"]],
    note: "“Jellyous” got its own music video on 6 July 2025, and a version featuring Sophie Powers came out that August." },
  { id: "toki-yo-tomare", t: "Toki Yo Tomare", sub: "時よ止まれ", kind: "Japanese maxi single", date: "2025-09-01", c: ["#cfe6ff", "#7a8cff"], motif: "clock",
    tr: [["Toki Yo Tomare", "Lead"], ["Topping"], ["Do the Dance (Japanese version)"], ["Almond Chocolate"]],
    note: "Their first Japanese maxi single. The title means “Stop time”. “Topping” was released early, on 11 August." },
  { id: "secret-quest", t: "Secret Quest", kind: "Anime theme", date: "2025-11-04", c: ["#b8f0d2", "#7ac0ff"], motif: "star",
    tr: [["Secret Quest"]],
    note: "Ending theme for the anime series Pokémon Horizons – Rising Hope." },
  { id: "not-cute-anymore", t: "Not Cute Anymore", kind: "1st single album", date: "2025-11-24", c: ["#2b2966", "#ff6fb5"], motif: "heart",
    tr: [["Not Cute Anymore", "Lead single"], ["Not Me"]],
    note: "Their first single album, and a deliberate step away from being called just “cute”." },
  { id: "sunday-morning", t: "Sunday Morning", kind: "Japanese single", date: "2026-01-13", c: ["#fff3b0", "#bfe0ff"], motif: "sun",
    tr: [["Sunday Morning", "Single"]],
    note: "Opening theme for the second season of the anime 'Tis Time for “Torture,” Princess." },
  { id: "mamihlapinatapai", t: "Mamihlapinatapai", kind: "4th EP", date: "2026-04-30", c: ["#dccbff", "#ffc9e3"], motif: "paw",
    tr: [["GRWM (Get Ready With Me)"], ["It's Me", "Lead single"], ["Paw, Paw!"], ["Mamihlapinatapai"], ["Love, Older You"]],
    note: "Announced on stage in Seoul on 15 March 2026, during the Press Start tour." },
  { id: "iconic-by-mistake", t: "Iconic by Mistake", kind: "Collaboration single", date: "2026-06-12", c: ["#ff9fcd", "#2f5bff"], motif: "star",
    tr: [["Iconic by Mistake", "with LE SSERAFIM & KATSEYE"]],
    note: "The first collaboration between ILLIT and their Hybe labelmates LE SSERAFIM and KATSEYE." },
  { id: "i-got-your-back", t: "I Got Your Back", kind: "Japanese single", date: "2026-07-26", c: ["#bfe0ff", "#b8f0d2"], motif: "heart",
    tr: [["I Got Your Back", "feat. Jisoo & Momoka of HANA"]],
    note: "Announced at a concert in Aichi. A Korean version followed on 17 August 2026." },
  { id: "break-even", t: "Break Even", kind: "5th EP", date: "2026-10-26", c: ["#e8c3cf", "#8a6f9e"], motif: "balance",
    tr: [["Super in Love"], ["More"], ["You're Under Arrest", "Lead single"], ["Pop"]],
    note: "Their latest EP. The lead single was first performed a week before release, at a concert in Incheon." }
];

const CONCEPTS = [
  { id: "magnetic", n: "Magnetic", cols: ["#bfe0ff", "#ffc9e3", "#fffaf0", "#2f5bff"],
    p: "The debut feeling: being pulled toward someone and not hiding it. Baby blue sky, powder pink and one electric-blue spark." },
  { id: "superreal", n: "Super Real Me", cols: ["#fff3b0", "#ffc9e3", "#bfe0ff", "#ff5fa2"],
    p: "The diary side: stickers, doodles, pale yellow afternoons and a little surrealism, like scribbling in the margins of a school notebook." },
  { id: "breakeven", n: "Break Even", cols: ["#e8c3cf", "#fff8f0", "#8a6f9e", "#b0577a"],
    p: "The romantic, slightly mysterious side: dusty rose, cream and muted purple, softer and more grown-up." },
  { id: "dreamcore", n: "Dreamcore", cols: ["#dccbff", "#eaf4ff", "#ff8fc8", "#7a6cff"],
    p: "The haze over everything: soft focus, floating stars, heavier grain and the feeling you have been here before." }
];

const PHOTOS = [
  { src: "images/group.jpg", cap: "ILLIT in white at a photo call", meta: "January 2026", cr: "TV10 · CC BY 4.0", pos: [2, 4, 44, 36, -3] },
  { src: "images/magnetic-showcase.jpg", cap: "Debut week, the day after Super Real Me came out", meta: "26 March 2024", cr: "TV10 · CC BY 3.0", pos: [50, 0, 30, 40, 4] },
  { src: "images/magnetic-musicbank.jpg", cap: "Heart hands on the way to Music Bank", meta: "29 March 2024", cr: "K-POPIT 케이팝잇 · CC BY 3.0", pos: [76, 30, 24, 32, -5] },
  { src: "images/group2.jpg", cap: "Leaving Incheon Airport for the 2024 MAMA Awards", meta: "20 November 2024", cr: "K-POPIT 케이팝잇 · CC BY 3.0", pos: [1, 54, 34, 36, 2] },
  { src: "images/yunah.jpg", cap: "Yunah at a photo call", meta: "", cr: "K-POPIT 케이팝잇 · CC BY 3.0", pos: [51, 48, 13, 34, -4] },
  { src: "images/minju.jpg", cap: "Minju at a photo call", meta: "", cr: "K-POPIT 케이팝잇 · CC BY 3.0", pos: [64, 57, 13, 36, 5] },
  { src: "images/moka.jpg", cap: "Moka at a photo call", meta: "", cr: "K-POPIT 케이팝잇 · CC BY 3.0", pos: [37, 46, 13, 30, 7] },
  { src: "images/wonhee.jpg", cap: "Wonhee at a photo call", meta: "", cr: "K-POPIT 케이팝잇 · CC BY 3.0", pos: [84, 65, 14, 32, -3] },
  { src: "images/iroha.jpg", cap: "Iroha at a photo call", meta: "", cr: "K-POPIT 케이팝잇 · CC BY 3.0", pos: [74, 2, 14, 30, 8] }
];

const LINES = [["yunah", "good morning GLLIT ✧"], ["iroha", "is anyone else floating right now"], ["moka", "snack break 🍑"], ["wonhee", "the floor is checkered again..."], ["minju", "that means we're dreaming hehe"], ["yunah", "magnet charged 100%"], ["iroha", "practice room → cloud room"], ["moka", "GLLIT, eat your snacks!"], ["wonhee", "who took my blue jelly"], ["minju", "it was a gift from the moon"]];

const STICKERS = [["♡", "#ffc9e3"], ["✦", "#bfe0ff"], ["☁", "#dccbff"], ["★", "#fff3b0"], ["✿", "#b8f0d2"]];
const SAMPLE_NOTES = [
  { t: "The first time I heard Magnetic I replayed it twelve times in a row.", n: "sample note", s: 0, sample: true },
  { t: "Lucky Girl Syndrome is my exam-week song. It works.", n: "sample note", s: 3, sample: true },
  { t: "Dreaming of a Break Even era concert ✦", n: "sample note", s: 2, sample: true }
];

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
};
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const fmtDate = d => { const [y, m, day] = d.split("-").map(Number); return (day ? day + " " : "") + MONTHS[m - 1] + " " + y; };
const toast = t => { const e = $("#toast"); e.textContent = t; e.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(() => e.classList.remove("show"), 2400); };

/* ---------- stars ---------- */
let seed = 11;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
$("#stars").innerHTML = Array.from({ length: 26 }, () => `<i style="left:${(rnd() * 100).toFixed(1)}%;top:${(rnd() * 100).toFixed(1)}%;animation-delay:-${(rnd() * 4).toFixed(1)}s;transform:scale(${(.4 + rnd() * .8).toFixed(2)})"></i>`).join("");

/* ---------- members ---------- */
const memberById = id => MEMBERS.find(m => m.id === id);
$("#lineup").innerHTML = MEMBERS.map(m => `<button class="mem" data-id="${m.id}" style="--mc:${m.c}" aria-label="Open ${m.n}'s page"><img src="images/${m.id}.jpg" alt="" loading="lazy"><small>${m.ko}${m.ja ? " · " + m.ja : ""}</small><b>${m.n}</b></button>`).join("");

function showMember(id, announce) {
  const i = Math.max(0, MEMBERS.findIndex(m => m.id === id));
  const m = MEMBERS[i], prev = MEMBERS[(i + 4) % 5], next = MEMBERS[(i + 1) % 5];
  document.querySelectorAll(".mem").forEach(b => b.classList.toggle("sel", b.dataset.id === m.id));
  const p = $("#profile");
  p.style.setProperty("--mc", m.c);
  p.classList.toggle("flip", i % 2 === 1);
  p.innerHTML = `<div class="p-photo"><div class="ring" aria-hidden="true"></div><figure class="float" style="--r:${i % 2 ? 3 : -3}deg"><img src="images/${m.id}.jpg" alt="${m.n}"><figcaption>${m.n.toLowerCase()}.jpg</figcaption></figure></div>
  <div class="p-info"><p class="tape-label">member ${i + 1} / 5</p><h3>${m.n}<small>${m.ko}${m.ja ? " · " + m.ja : ""}</small></h3>
  <dl class="facts"><dt>From</dt><dd>${m.nat}</dd>${m.born ? `<dt>Born</dt><dd>${m.born}</dd>` : ""}<dt>Joined</dt><dd>Through <i>R U Next?</i> (2023), debuted 25 March 2024</dd><dt>Site colour</dt><dd><span class="swatch"></span>fan-picked</dd></dl>
  <ul class="hl">${m.hl.map(h => `<li>${esc(h)}</li>`).join("")}</ul>
  <div class="p-nav"><button class="btn" type="button" data-go="${prev.id}" data-mag>← ${prev.n}</button><button class="btn pink" type="button" data-go="${next.id}" data-mag>${next.n} →</button></div></div>`;
  p.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => { showMember(b.dataset.go, true); }));
  bindMagnets(p);
  if (announce) { history.replaceState(null, "", "#" + m.id); toast(`✦ ${m.n}'s page`); }
}
document.querySelectorAll(".mem").forEach(b => b.addEventListener("click", () => {
  showMember(b.dataset.id, true);
  if (innerWidth < 900) $("#profile").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}));

/* ---------- fan-made covers ---------- */
const MOTIFS = {
  magnet: `<path d="M70 60v40a30 30 0 0 0 60 0V60h-18v40a12 12 0 0 1-24 0V60z" fill="#fff"/><rect x="70" y="60" width="18" height="14" fill="#ff5fa2"/><rect x="112" y="60" width="18" height="14" fill="#2f5bff"/>`,
  clock: `<circle cx="100" cy="92" r="42" fill="#fff"/><circle cx="100" cy="92" r="36" fill="none" stroke="#1d1b4f" stroke-width="3" stroke-dasharray="2 9"/><path d="M100 92V64M100 92l20 12" stroke="#1d1b4f" stroke-width="5" stroke-linecap="round"/>`,
  heart: `<path d="M100 132C60 104 56 70 78 62c12-4 20 4 22 12 2-8 10-16 22-12 22 8 18 42-22 70z" fill="#fff"/>`,
  bubbles: `<circle cx="84" cy="96" r="34" fill="#ffffffc0"/><circle cx="128" cy="70" r="20" fill="#ffffffa0"/><circle cx="130" cy="118" r="12" fill="#ffffff90"/><circle cx="74" cy="84" r="8" fill="#fff"/>`,
  star: `<path d="M100 44l13 34 36 2-28 22 10 35-31-20-31 20 10-35-28-22 36-2z" fill="#fff"/>`,
  sun: `<circle cx="100" cy="92" r="30" fill="#fff"/>${Array.from({ length: 12 }, (_, i) => `<rect x="98" y="38" width="4" height="14" rx="2" fill="#fff" transform="rotate(${i * 30} 100 92)"/>`).join("")}`,
  paw: `<ellipse cx="100" cy="108" rx="26" ry="22" fill="#fff"/><circle cx="72" cy="78" r="11" fill="#fff"/><circle cx="92" cy="64" r="11" fill="#fff"/><circle cx="114" cy="64" r="11" fill="#fff"/><circle cx="132" cy="80" r="11" fill="#fff"/>`,
  balance: `<path d="M100 50v80M64 66h72" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M52 100a14 10 0 0 0 28 0zM120 100a14 10 0 0 0 28 0z" fill="#fff"/><path d="M64 66l-12 34M64 66l16 34M136 66l-16 34M136 66l12 34" stroke="#fff" stroke-width="2"/>`
};
const cover = (r, big) => {
  const g = "g" + r.id + (big ? "b" : "");
  const dark = r.c[0] === "#2b2966";
  return `<svg viewBox="0 0 200 200" width="100%" height="100%" role="img" aria-label="Fan-made artwork for ${esc(r.t)}"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${r.c[0]}"/><stop offset="1" stop-color="${r.c[1]}"/></linearGradient></defs>
  <rect width="200" height="200" fill="url(#${g})"/>${[30, 55, 80, 105].map(rr => `<circle cx="100" cy="92" r="${rr + 20}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-dasharray="3 6"/>`).join("")}
  ${MOTIFS[r.motif] || MOTIFS.star}<text x="14" y="178" font-family="Mochiy Pop One, sans-serif" font-size="${r.t.length > 14 ? 13 : 16}" fill="${dark ? "#fff" : "#1d1b4f"}">${esc(r.t)}</text><text x="186" y="24" text-anchor="end" font-family="DotGothic16, monospace" font-size="10" fill="${dark ? "#fff" : "#1d1b4f"}" opacity=".7">${r.date.slice(0, 4)}</text></svg>`;
};

/* ---------- timeline ---------- */
const relById = id => RELEASES.find(r => r.id === id);
let relIdx = RELEASES.length - 1;
$("#timeline").innerHTML = RELEASES.map((r, i) => `<button class="rel" data-i="${i}" data-id="${r.id}" type="button"><div class="cover">${cover(r)}</div><span class="d">${fmtDate(r.date)}</span><span class="t">${esc(r.t)}</span><span class="k">${r.kind}</span></button>`).join("");

function showRelease(i, announce, scroll) {
  relIdx = (i + RELEASES.length) % RELEASES.length;
  const r = RELEASES[relIdx];
  document.querySelectorAll(".rel").forEach(b => b.classList.toggle("sel", +b.dataset.i === relIdx));
  const btn = document.querySelector(`.rel[data-i="${relIdx}"]`);
  if (scroll && btn) { const tl = $("#timeline"); tl.scrollTo({ left: btn.offsetLeft - 16, behavior: reduced ? "auto" : "smooth" }); }
  $("#detail").innerHTML = `<div class="cover">${cover(r, true)}</div><div>
  <p class="tape-label">release ${relIdx + 1} / ${RELEASES.length}</p><h3>${esc(r.t)}${r.sub ? ` <small style="font-size:.5em;color:var(--soft)">${r.sub}</small>` : ""}</h3>
  <p class="meta">${r.kind} · ${fmtDate(r.date)}</p><p>${esc(r.note)}</p>
  <ol class="tracks">${r.tr.map(([n, tag]) => `<li class="${tag ? "lead" : ""}"><span>${esc(n)}</span>${tag ? `<span class="tag">${esc(tag)}</span>` : ""}</li>`).join("")}</ol>
  <p class="fanmade">Artwork is fan-made for this site, not the official cover.</p></div>`;
  if (announce) history.replaceState(null, "", "#" + r.id);
}
document.querySelectorAll(".rel").forEach(b => b.addEventListener("click", () => showRelease(+b.dataset.i, true, false)));
$("#tlPrev").addEventListener("click", () => showRelease(relIdx - 1, true, true));
$("#tlNext").addEventListener("click", () => showRelease(relIdx + 1, true, true));
$("#timeline").addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") { e.preventDefault(); showRelease(relIdx - 1, true, true); }
  if (e.key === "ArrowRight") { e.preventDefault(); showRelease(relIdx + 1, true, true); }
});

/* ---------- concept dial ---------- */
$("#orbButtons").innerHTML = CONCEPTS.map((c, i) => `<button class="orb o${i + 1}" type="button" data-id="${c.id}" aria-pressed="false" style="--oc:linear-gradient(135deg,${c.cols[0]},${c.cols[1]})">${c.n}</button>`).join("");
function setMood(id, announce) {
  const c = CONCEPTS.find(x => x.id === id) || CONCEPTS[0];
  if (c.id === "magnetic") document.documentElement.removeAttribute("data-mood");
  else document.documentElement.setAttribute("data-mood", c.id);
  document.querySelectorAll(".orb").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.id === c.id)));
  $("#core").textContent = c.n.toUpperCase();
  $("#concept").innerHTML = `<p class="tape-label">now playing: ${c.id}</p><h3>${c.n}</h3><div class="palette">${c.cols.map(x => `<i style="background:${x}"></i>`).join("")}</div><p>${c.p}</p><p class="small">How this fan site reads each mood, not official concept descriptions.</p>`;
  store.set("illitMood", c.id);
  if (announce) toast(`✦ concept switched to ${c.n}`);
}
document.querySelectorAll(".orb").forEach(b => b.addEventListener("click", () => setMood(b.dataset.id, true)));
setMood(store.get("illitMood", "magnetic"), false);

/* ---------- gallery + lightbox ---------- */
$("#board").innerHTML = PHOTOS.map((p, i) => { const [x, y, w, h, r] = p.pos; return `<button class="shot" type="button" data-i="${i}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;--r:${r}deg" aria-label="Open photo: ${esc(p.cap)}"><img src="${p.src}" alt="" loading="lazy"><span>${p.meta || "photo call"}</span></button>`; }).join("");
const lb = $("#lightbox");
let lbIdx = 0;
function openPhoto(i) {
  lbIdx = (i + PHOTOS.length) % PHOTOS.length;
  const p = PHOTOS[lbIdx];
  $("#lbImg").src = p.src; $("#lbImg").alt = p.cap;
  $("#lbCap").innerHTML = `${esc(p.cap)}${p.meta ? ", " + esc(p.meta) : ""}<small>Photo: ${esc(p.cr)}, via Wikimedia Commons</small>`;
  if (!lb.open) { if (lb.showModal) lb.showModal(); else lb.setAttribute("open", ""); }
}
document.querySelectorAll(".shot").forEach(b => b.addEventListener("click", () => openPhoto(+b.dataset.i)));
$("#lbPrev").addEventListener("click", () => openPhoto(lbIdx - 1));
$("#lbNext").addEventListener("click", () => openPhoto(lbIdx + 1));
$("#lbClose").addEventListener("click", () => lb.close ? lb.close() : lb.removeAttribute("open"));
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") openPhoto(lbIdx - 1); if (e.key === "ArrowRight") openPhoto(lbIdx + 1); });

/* ---------- fan diary ---------- */
$("#picks").insertAdjacentHTML("beforeend", STICKERS.map(([s, c], i) => `<label><input type="radio" name="st" value="${i}" ${i === 0 ? "checked" : ""}><span style="--pc:${c}" aria-label="Sticker ${s}">${s}</span></label>`).join(""));
let notes = store.get("illitNotes", []);
function renderNotes() {
  const all = [...notes.map((n, i) => ({ ...n, i })), ...SAMPLE_NOTES];
  $("#notes").innerHTML = all.map((n, k) => { const [s, c] = STICKERS[n.s] || STICKERS[0]; return `<article class="note" style="--nc:${c};--r:${[-2, 1.5, -1, 2.5][k % 4]}deg"><span class="st" aria-hidden="true">${s}</span><p>${esc(n.t)}</p><small>— ${esc(n.n || "a GLLIT")}${n.d ? " · " + esc(n.d) : ""}</small>${n.sample ? "" : `<button class="del" type="button" data-i="${n.i}">Remove</button>`}</article>`; }).join("");
  $("#notes").querySelectorAll(".del").forEach(b => b.addEventListener("click", () => { notes.splice(+b.dataset.i, 1); store.set("illitNotes", notes); renderNotes(); toast("Note removed"); }));
}
renderNotes();
$("#noteText").addEventListener("input", e => { $("#count").textContent = `${e.target.value.length} / 160`; });
$("#compose").addEventListener("submit", e => {
  e.preventDefault();
  const t = $("#noteText").value.trim();
  if (!t) return;
  const d = new Date();
  notes.unshift({ t, n: $("#noteName").value.trim(), s: +(document.querySelector("input[name=st]:checked")?.value || 0), d: `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getFullYear()}` });
  notes = notes.slice(0, 30);
  const ok = store.set("illitNotes", notes);
  renderNotes();
  $("#noteText").value = ""; $("#count").textContent = "0 / 160";
  toast(ok ? "✦ pinned to your diary" : "Pinned, but this browser won't keep it after you leave");
});

/* ---------- dream transmissions ---------- */
const feed = $("#feed"), typing = $("#typing");
let li = 0, mins = 3 * 60 + 33;
function addLine() {
  const [id, t] = LINES[li % LINES.length], m = memberById(id);
  li++; mins++;
  const d = document.createElement("div");
  d.className = "msg"; d.style.setProperty("--mc", m.c);
  d.innerHTML = `<img class="av" src="images/${m.id}.jpg" alt=""><div><small>${m.n} · ${String(mins / 60 | 0).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")} AM</small><span class="bub"></span></div>`;
  d.querySelector(".bub").textContent = t;
  feed.appendChild(d); feed.scrollTop = feed.scrollHeight;
  while (feed.children.length > 14) feed.firstChild.remove();
}
for (let i = 0; i < 4; i++) addLine();
setInterval(() => { typing.classList.add("on"); setTimeout(() => { typing.classList.remove("on"); addLine(); }, 1300); }, 3600);

/* ---------- clock ---------- */
const tick = () => { const d = new Date(); $("#clock").textContent = `${d.getHours() < 12 ? "AM" : "PM"} ${String(d.getHours() % 12 || 12).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`; };
tick(); setInterval(tick, 1000);

/* ---------- magnetic interactions ---------- */
const ring = $("#ring");
let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, lastSpark = 0;
function bindMagnets(root) {
  if (!fine || reduced) return;
  root.querySelectorAll("[data-mag]").forEach(el => {
    if (el.dataset.bound) return;
    el.dataset.bound = "1";
    el.addEventListener("pointermove", e => { const b = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * .25}px,${(e.clientY - b.top - b.height / 2) * .35}px)`; });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}
bindMagnets(document);
const floats = [...document.querySelectorAll("#collage .float")];
if (fine && !reduced) {
  addEventListener("pointermove", e => {
    mx = e.clientX; my = e.clientY;
    ring.classList.toggle("big", !!e.target.closest("[data-mag],.mem,.rel,.orb,.shot,button,a,label"));
    const now = performance.now();
    if (now - lastSpark > 50) {
      lastSpark = now;
      const sp = document.createElement("div");
      sp.className = "spark"; sp.style.left = mx - 4 + "px"; sp.style.top = my - 4 + "px";
      sp.style.background = MEMBERS[(now / 300 | 0) % 5].c;
      document.body.appendChild(sp); setTimeout(() => sp.remove(), 800);
    }
  });
}
function frame() {
  if (fine) { rx += (mx - rx) * .2; ry += (my - ry) * .2; ring.style.transform = `translate(${rx}px,${ry}px)`; }
  const cx = (mx / innerWidth - .5), cy = (my / innerHeight - .5), sy = scrollY;
  floats.forEach(f => { const d = +f.dataset.depth; f.style.transform = `translate(${(fine ? cx * d : 0).toFixed(1)}px,${((fine ? cy * d : 0) - sy * d / 300).toFixed(1)}px) rotate(var(--r))`; });
  requestAnimationFrame(frame);
}
if (!reduced) requestAnimationFrame(frame);

/* ---------- music box ---------- */
let ctx, playing = false, timer;
const aud = $("#aud"), disc = $("#disc");
const TUNE = [72, 76, 79, 84, 83, 79, 76, 79, 74, 77, 81, 86, 84, 81, 77, 74, 72, 76, 79, 83, 81, 79, 76, 72];
function note(m, t) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "triangle"; o.frequency.value = 440 * 2 ** ((m - 69) / 12); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.18, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + 1.2); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 1.3); }
function loop() { const t0 = ctx.currentTime + .05; TUNE.forEach((m, i) => note(m, t0 + i * .32)); timer = setTimeout(loop, TUNE.length * 320); }
function stopBox() { clearTimeout(timer); playing = false; $("#wind").textContent = "Wind it up"; }
$("#wind").addEventListener("click", async () => {
  try {
    aud.pause();
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    await ctx.resume();
    if (playing) { stopBox(); disc.classList.remove("spin"); $("#mstat").textContent = "The music box is resting."; return; }
    playing = true; loop(); disc.classList.add("spin");
    $("#wind").textContent = "Stop"; $("#mstat").textContent = "Now playing: an original dream lullaby."; toast("♪ the music box is singing");
  } catch (e) { $("#mstat").textContent = "Your browser blocked sound here. Try again after a tap."; }
});
$("#own").addEventListener("change", async e => {
  const f = e.target.files[0]; if (!f) return;
  stopBox();
  aud.src = URL.createObjectURL(f);
  try { await aud.play(); disc.classList.add("spin"); $("#mstat").textContent = "Now playing: " + f.name; toast("♪ " + f.name); }
  catch (err) { $("#mstat").textContent = "Couldn't play that file."; }
});
aud.addEventListener("pause", () => { if (!playing) disc.classList.remove("spin"); });

/* ---------- hash routing: #yunah … or #super-real-me … ---------- */
function route(initial) {
  const id = decodeURIComponent(location.hash.slice(1));
  const jump = sel => { const go = () => $(sel).scrollIntoView({ block: "start" }); go(); if (initial) addEventListener("load", go, { once: true }); };
  if (memberById(id)) { showMember(id, false); jump(innerWidth < 900 ? "#profile" : "#members"); return true; }
  const ri = RELEASES.findIndex(r => r.id === id);
  if (ri > -1) { showRelease(ri, false, true); jump("#detail"); return true; }
  return false;
}
addEventListener("hashchange", () => route(false));
showMember("yunah", false);
showRelease(0, false, false);
route(true);
}
