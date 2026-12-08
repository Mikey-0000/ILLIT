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
/* Japanese singles, for the album player */
const JP_SINGLES = [
  { id: "toki-yo-tomare", sp: "34XoGWHnpRwZZieuoUN6sP", t: "Toki Yo Tomare", kind: "Japan 1st single", date: "1 Sep 2025", ac: "#f3dfe9" },
  { id: "i-got-your-back", sp: "6vw2GCTaDdPhzCvgMRcIjW", t: "I Got Your Back", kind: "Japan 2nd single", date: "26 Jul 2026", ac: "#e3ecf2" }
];
const MEM = Object.fromEntries(MEMBERS.map(m => [m.id, m]));

/* Photocards. Real photos from Wikimedia Commons: [id, photographer, licence, when].
   Concept cards (id ends in -c1, -c2…) are official concept photos © BELIFT LAB, shared for fan use. */
const KP = "K-POPIT 케이팝잇", TV = "TV10", MS = "theMEGASTUDY", TB = "티비텐 TV10", CO = ["BELIFT LAB", "official concept photo", "concept"];
const CARDS = [
  ["yunah-1", TV, "CC BY 3.0", "Feb 2024"], ["yunah-2", MS, "CC BY 4.0", "Nov 2025"], ["yunah-3", KP, "CC BY 4.0", "Oct 2026"], ["yunah-4", "티비텐", "CC BY 3.0", "Dec 2024"],
  ["yunah-c1", ...CO], ["yunah-c2", ...CO], ["yunah-c3", ...CO], ["yunah-c4", ...CO], ["yunah-c5", ...CO],
  ["minju-1", KP, "CC BY 4.0", "Jul 2026"], ["minju-2", TV, "CC BY 3.0", "Feb 2024"], ["minju-3", KP, "CC BY 4.0", "Jul 2026"], ["minju-4", MS, "CC BY 4.0", "Nov 2025"],
  ["minju-5", KP, "CC BY 4.0", "Jul 2026"], ["minju-6", KP, "CC BY 4.0", "Jul 2026"], ["minju-7", KP, "CC BY 4.0", "Aug 2026"],
  ["minju-c1", ...CO], ["minju-c2", ...CO], ["minju-c3", ...CO], ["minju-c4", ...CO], ["minju-c5", ...CO],
  ["moka-1", KP, "CC BY 4.0", "Feb 2026"], ["moka-2", TB, "CC BY 4.0", "Estée Lauder"], ["moka-3", MS, "CC BY 4.0", "Nov 2025"], ["moka-4", KP, "CC BY 4.0", "Feb 2026"],
  ["moka-5", KP, "CC BY 4.0", "Feb 2026"], ["moka-6", KP, "CC BY 4.0", "Feb 2026"], ["moka-7", KP, "CC BY 4.0", "Feb 2026"],
  ["moka-c1", ...CO], ["moka-c2", ...CO], ["moka-c3", ...CO], ["moka-c4", ...CO], ["moka-c5", ...CO],
  ["wonhee-1", KP, "CC BY 4.0", "2026"], ["wonhee-2", TV, "CC BY 3.0", "Apr 2024"], ["wonhee-3", MS, "CC BY 4.0", "Nov 2025"], ["wonhee-4", TV, "CC BY 3.0", "Mar 2024"],
  ["wonhee-5", KP, "CC BY 4.0", "Oct 2026"], ["wonhee-6", KP, "CC BY 4.0", "May 2026"], ["wonhee-7", KP, "CC BY 4.0", "May 2026"],
  ["wonhee-c1", ...CO], ["wonhee-c2", ...CO], ["wonhee-c3", ...CO], ["wonhee-c4", ...CO], ["wonhee-c5", ...CO], ["wonhee-c6", ...CO],
  ["iroha-1", MS, "CC BY 4.0", "Nov 2025"], ["iroha-2", KP, "CC BY 4.0", "Aug 2026"], ["iroha-3", KP, "CC BY 4.0", "Aug 2026"],
  ["iroha-c1", ...CO], ["iroha-c2", ...CO], ["iroha-c3", ...CO], ["iroha-c4", ...CO], ["iroha-c5", ...CO], ["iroha-c6", ...CO]
].map(([id, by, lic, when]) => { const concept = /-c\d$/.test(id); return { id, m: id.split("-")[0], src: concept ? `images/concepts/${id}.jpg` : `images/members/${id}.jpg`, by, lic, when, concept }; });
const CARD = Object.fromEntries(CARDS.map(c => [c.id, c]));
const cardsOf = m => CARDS.filter(c => c.m === m);
const RAR = { normal: "dream", holo: "holo ✧", angel: "angel ♡" };
const RANK = { normal: 0, holo: 1, angel: 2 };

const ALBUMS = [
  { id: "super-real-me", sp: "6irebIc6UO8fN0jl4UlzBS", t: "SUPER REAL ME", kind: "1st mini album", date: "25 Mar 2024", ac: "#dfeaf0",
    tr: ["My World", "Magnetic", "Midnight Fiction", "Lucky Girl Syndrome"], lead: 1 },
  { id: "ill-like-you", sp: "7CBwpeVQ27cWwyEYjByVH1", t: "I'LL LIKE YOU", kind: "2nd mini album", date: "21 Oct 2024", ac: "#f7d9e1",
    tr: ["I'll Like You", "Cherish (My Love)", "IYKYK (If You Know You Know)", "Pimple", "Tick-Tack"], lead: 1 },
  { id: "bomb", sp: "6tcKWEXikmRDB9KufEHvLp", t: "bomb", kind: "3rd mini album", date: "16 Jun 2025", ac: "#fbe9c9",
    tr: ["Little Monster", "Do the Dance", "Jellyous", "Oops!", "Night Picnic"], lead: 1 },
  { id: "not-cute-anymore", sp: "6wKHLrZczZAhDVsMEG4JXt", t: "NOT CUTE ANYMORE", kind: "1st single album", date: "24 Nov 2025", ac: "#d9ecf7",
    tr: ["Not Cute Anymore", "Not Me"], lead: 0 },
  { id: "mamihlapinatapai", sp: "5VIt2dA2StboE900mllWdJ", t: "MAMIHLAPINATAPAI", kind: "4th mini album", date: "30 Apr 2026", ac: "#e7e3f7",
    tr: ["GRWM (Get Ready With Me)", "It's Me", "Paw, Paw!", "Mamihlapinatapai", "Love, Older You"], lead: 1 },
  { id: "break-even", sp: "1LDp3KxiAmehFGoKcVI1Pw", t: "Break Even", kind: "5th mini album", date: "26 Oct 2026", ac: "#f2d2d8",
    tr: ["Super in Love", "More", "You're Under Arrest", "Pop"], lead: 2 }
];

/* To add a concept photo: save it in images/concepts/ and add a line here (tag "concept" or "out"). */
const BL = "Official concept photo © BELIFT LAB";
const SM = "SUPER ME concept · SUPER REAL ME", TO = "I'LL LIKE YOU · TO version", WI = "I'LL LIKE YOU · WITH version", BE = "I'LL LIKE YOU · BETWEEN version", BO = "bomb concept",
  MG = "MAGIC BOMB · bomb", SB = "STAR BOMB · bomb", TN = "Night Out · Toki Yo Tomare", TH = "Home Playing · Toki Yo Tomare",
  FR = "FREE RIDER · MAMIHLAPINATAPAI", AR = "Armor · I Got Your Back", GR = "GRWM · MAMIHLAPINATAPAI", BU = "BURNING · BREAK EVEN";
const PHOTOS = [
  { src: "images/concepts/bomb-magic-1.jpg", cap: "ILLIT turn into magical girls · MAGIC BOMB", cr: BL, r: -2, tag: "bomb" },
  { src: "images/concepts/toki-night-1.jpg", cap: TN, cr: BL, r: 2, tag: "jp" },
  { src: "images/concepts/superme-1.jpg", cap: SM, cr: BL, r: -2, tag: "srm" },
  { src: "images/concepts/mami-grwm-1.jpg", cap: GR, cr: BL, r: -2, tag: "mami" },
  { src: "images/concepts/toki-night-8.jpg", cap: TN, cr: BL, r: 2, tag: "jp" },
  { src: "images/concepts/be-burning-1.jpg", cap: BU, cr: BL, r: -1, tag: "be" },
  { src: "images/concepts/toki-home-6.jpg", cap: TH, cr: BL, r: 3, tag: "jp" },
  { src: "images/concepts/mami-grwm-4.jpg", cap: GR, cr: BL, r: -3, tag: "mami" },
  { src: "images/concepts/bomb-school-1.jpg", cap: BO, cr: BL, r: 1, tag: "bomb" },
  { src: "images/concepts/toki-night-11.jpg", cap: TN, cr: BL, r: 2, tag: "jp" },
  { src: "images/concepts/mami-grwm-2.jpg", cap: GR, cr: BL, r: -2, tag: "mami" },
  { src: "images/concepts/be-burning-2.jpg", cap: BU, cr: BL, r: -2, tag: "be" },
  { src: "images/concepts/toki-home-9.jpg", cap: TH, cr: BL, r: 2, tag: "jp" },
  { src: "images/concepts/bomb-star-5.jpg", cap: SB, cr: BL, r: -1, tag: "bomb" },
  { src: "images/concepts/mami-grwm-5.jpg", cap: GR, cr: BL, r: 3, tag: "mami" },
  { src: "images/concepts/toki-home-7.jpg", cap: TH, cr: BL, r: -3, tag: "jp" },
  { src: "images/concepts/igy-armor-4.jpg", cap: AR, cr: BL, r: 1, tag: "jp" },
  { src: "images/concepts/bomb-school-2.jpg", cap: BO, cr: BL, r: 2, tag: "bomb" },
  { src: "images/concepts/be-burning-3.jpg", cap: BU, cr: BL, r: -2, tag: "be" },
  { src: "images/concepts/mami-grwm-3.jpg", cap: GR, cr: BL, r: -2, tag: "mami" },
  { src: "images/concepts/toki-night-9.jpg", cap: TN, cr: BL, r: 2, tag: "jp" },
  { src: "images/concepts/mami-free-4.jpg", cap: FR, cr: BL, r: -1, tag: "mami" },
  { src: "images/concepts/bomb-long-1.jpg", cap: BO, cr: BL, r: 3, tag: "bomb" },
  { src: "images/concepts/toki-home-8.jpg", cap: TH, cr: BL, r: -3, tag: "jp" },
  { src: "images/concepts/mami-grwm-6.jpg", cap: GR, cr: BL, r: 1, tag: "mami" },
  { src: "images/concepts/be-burning-4.jpg", cap: BU, cr: BL, r: 2, tag: "be" },
  { src: "images/concepts/bomb-star-6.jpg", cap: SB, cr: BL, r: -2, tag: "bomb" },
  { src: "images/concepts/toki-night-10.jpg", cap: TN, cr: BL, r: -2, tag: "jp" },
  { src: "images/concepts/igy-armor-5.jpg", cap: AR, cr: BL, r: 2, tag: "jp" },
  { src: "images/concepts/bomb-school-3.jpg", cap: BO, cr: BL, r: -1, tag: "bomb" },
  { src: "images/concepts/toki-home-10.jpg", cap: TH, cr: BL, r: 3, tag: "jp" },
  { src: "images/concepts/mami-free-5.jpg", cap: FR, cr: BL, r: -3, tag: "mami" },
  { src: "images/concepts/bomb-long-2.jpg", cap: BO, cr: BL, r: 1, tag: "bomb" },
  { src: "images/concepts/toki-home-11.jpg", cap: TH, cr: BL, r: 2, tag: "jp" },
  { src: "images/concepts/mami-free-6.jpg", cap: FR, cr: BL, r: -2, tag: "mami" },
  { src: "images/concepts/superme-5.jpg", cap: "Wonhee on a cloud bed · SUPER ME", cr: BL, r: 2, tag: "srm" },
  { src: "images/concepts/superme-6.jpg", cap: "Iroha and the floral unicorn · SUPER ME", cr: BL, r: -1, tag: "srm" },
  { src: "images/concepts/superme-4.jpg", cap: SM, cr: BL, r: 3, tag: "srm" },
  { src: "images/concepts/superme-3.jpg", cap: SM, cr: BL, r: -3, tag: "srm" },
  { src: "images/concepts/superme-2.jpg", cap: SM, cr: BL, r: 1, tag: "srm" },
  { src: "images/concepts/superme-7.jpg", cap: SM, cr: BL, r: -2, tag: "srm" },
  { src: "images/concepts/ily-to-7.jpg", cap: TO, cr: BL, r: 2, tag: "ily" },
  { src: "images/concepts/ily-to-6.jpg", cap: TO, cr: BL, r: -1, tag: "ily" },
  { src: "images/concepts/ily-to-1.jpg", cap: TO, cr: BL, r: 3, tag: "ily" },
  { src: "images/concepts/ily-to-2.jpg", cap: TO, cr: BL, r: -3, tag: "ily" },
  { src: "images/concepts/ily-to-3.jpg", cap: TO, cr: BL, r: 1, tag: "ily" },
  { src: "images/concepts/ily-to-4.jpg", cap: TO, cr: BL, r: -2, tag: "ily" },
  { src: "images/concepts/ily-to-5.jpg", cap: TO, cr: BL, r: 2, tag: "ily" },
  { src: "images/concepts/ily-with-2.jpg", cap: WI, cr: BL, r: -1, tag: "ily" },
  { src: "images/concepts/ily-with-1.jpg", cap: WI, cr: BL, r: 3, tag: "ily" },
  { src: "images/concepts/ily-with-3.jpg", cap: WI, cr: BL, r: -3, tag: "ily" },
  { src: "images/concepts/ily-with-4.jpg", cap: WI, cr: BL, r: 2, tag: "ily" },
  { src: "images/concepts/ily-with-5.jpg", cap: WI, cr: BL, r: -2, tag: "ily" },
  { src: "images/concepts/ily-with-6.jpg", cap: WI, cr: BL, r: 3, tag: "ily" },
  { src: "images/concepts/ily-with-7.jpg", cap: WI, cr: BL, r: -1, tag: "ily" },
  { src: "images/concepts/ily-to-8.jpg", cap: TO, cr: BL, r: 1, tag: "ily" },
  { src: "images/concepts/ily-between-1.jpg", cap: BE, cr: BL, r: -3, tag: "ily" },
  { src: "images/concepts/ily-between-2.jpg", cap: BE, cr: BL, r: 2, tag: "ily" },
  { src: "images/concepts/ily-between-3.jpg", cap: BE, cr: BL, r: -1, tag: "ily" },
  { src: "images/concepts/ily-between-4.jpg", cap: BE, cr: BL, r: 3, tag: "ily" },
  { src: "images/concepts/ily-between-5.jpg", cap: BE, cr: BL, r: -2, tag: "ily" },
  { src: "images/concepts/bomb-1.jpg", cap: BO, cr: BL, r: 2, tag: "bomb" },
  { src: "images/concepts/bomb-2.jpg", cap: BO, cr: BL, r: -2, tag: "bomb" },
  { src: "images/concepts/bomb-3.jpg", cap: BO, cr: BL, r: 1, tag: "bomb" },
  { src: "images/concepts/bomb-4.jpg", cap: BO, cr: BL, r: -2, tag: "bomb" },
  { src: "images/concepts/bomb-5.jpg", cap: BO, cr: BL, r: 3, tag: "bomb" },
  { src: "images/concepts/bomb-6.jpg", cap: BO, cr: BL, r: -1, tag: "bomb" },
  { src: "images/concepts/bomb-7.jpg", cap: BO, cr: BL, r: 2, tag: "bomb" },
  { src: "images/concepts/bomb-8.jpg", cap: BO, cr: BL, r: -3, tag: "bomb" },
  { src: "images/concepts/bomb-9.jpg", cap: BO, cr: BL, r: 1, tag: "bomb" },
  { src: "images/concepts/bomb-10.jpg", cap: BO, cr: BL, r: -2, tag: "bomb" },
  { src: "images/concepts/bomb-magic-2.jpg", cap: MG, cr: BL, r: 2, tag: "bomb" },
  { src: "images/concepts/bomb-magic-3.jpg", cap: MG, cr: BL, r: -2, tag: "bomb" },
  { src: "images/concepts/bomb-magic-4.jpg", cap: MG, cr: BL, r: 3, tag: "bomb" },
  { src: "images/concepts/bomb-magic-5.jpg", cap: MG, cr: BL, r: -1, tag: "bomb" },
  { src: "images/concepts/bomb-magic-6.jpg", cap: MG, cr: BL, r: 1, tag: "bomb" },
  { src: "images/concepts/bomb-magic-7.jpg", cap: MG, cr: BL, r: -3, tag: "bomb" },
  { src: "images/concepts/bomb-star-1.jpg", cap: SB, cr: BL, r: 1, tag: "bomb" },
  { src: "images/concepts/bomb-star-2.jpg", cap: SB, cr: BL, r: -3, tag: "bomb" },
  { src: "images/concepts/bomb-star-3.jpg", cap: SB, cr: BL, r: 2, tag: "bomb" },
  { src: "images/concepts/bomb-star-4.jpg", cap: SB, cr: BL, r: -2, tag: "bomb" },
  { src: "images/concepts/toki-night-2.jpg", cap: TN, cr: BL, r: 2, tag: "jp" },
  { src: "images/concepts/toki-night-3.jpg", cap: TN, cr: BL, r: -2, tag: "jp" },
  { src: "images/concepts/toki-night-4.jpg", cap: TN, cr: BL, r: 3, tag: "jp" },
  { src: "images/concepts/toki-night-5.jpg", cap: TN, cr: BL, r: -1, tag: "jp" },
  { src: "images/concepts/toki-night-6.jpg", cap: TN, cr: BL, r: 1, tag: "jp" },
  { src: "images/concepts/toki-night-7.jpg", cap: TN, cr: BL, r: -3, tag: "jp" },
  { src: "images/concepts/toki-home-1.jpg", cap: TH, cr: BL, r: 1, tag: "jp" },
  { src: "images/concepts/toki-home-2.jpg", cap: TH, cr: BL, r: -3, tag: "jp" },
  { src: "images/concepts/toki-home-3.jpg", cap: TH, cr: BL, r: 2, tag: "jp" },
  { src: "images/concepts/toki-home-4.jpg", cap: TH, cr: BL, r: -2, tag: "jp" },
  { src: "images/concepts/toki-home-5.jpg", cap: TH, cr: BL, r: 3, tag: "jp" },
  { src: "images/concepts/igy-armor-1.jpg", cap: AR, cr: BL, r: 1, tag: "jp" },
  { src: "images/concepts/igy-armor-2.jpg", cap: AR, cr: BL, r: -3, tag: "jp" },
  { src: "images/concepts/igy-armor-3.jpg", cap: AR, cr: BL, r: 2, tag: "jp" },
  { src: "images/concepts/mami-free-1.jpg", cap: FR, cr: BL, r: 1, tag: "mami" },
  { src: "images/concepts/mami-free-2.jpg", cap: FR, cr: BL, r: -3, tag: "mami" },
  { src: "images/concepts/mami-free-3.jpg", cap: FR, cr: BL, r: 2, tag: "mami" },
  { src: "images/concepts/white-room.jpg", cap: "In the white room", cr: BL, r: -2, tag: "srm" },
  { src: "images/concepts/ily-group-1.jpg", cap: "I'LL LIKE YOU concept", cr: BL, r: 2, tag: "ily" },
  { src: "images/concepts/ily-group-2.jpg", cap: "I'LL LIKE YOU concept", cr: BL, r: -1, tag: "ily" },
  { src: "images/concepts/ily-group-3.jpg", cap: "I'LL LIKE YOU concept", cr: BL, r: 3, tag: "ily" },
  { src: "images/concepts/ily-group-4.jpg", cap: "I'LL LIKE YOU concept", cr: BL, r: -3, tag: "ily" },
  { src: "images/concepts/ily-group-5.jpg", cap: "I'LL LIKE YOU concept", cr: BL, r: 1, tag: "ily" },
  { src: "images/concepts/ily-group-6.jpg", cap: "I'LL LIKE YOU concept", cr: BL, r: -2, tag: "ily" },
  { src: "images/concepts/srm-group-4.jpg", cap: "SUPER REAL ME era", cr: "© BELIFT LAB", r: 3, tag: "srm" },
  { src: "images/concepts/srm-group-5.jpg", cap: "SUPER REAL ME era", cr: "© BELIFT LAB", r: -1, tag: "srm" },
  { src: "images/concepts/srm-group-6.jpg", cap: "SUPER REAL ME era", cr: "© BELIFT LAB", r: 2, tag: "srm" },
  { src: "images/concepts/srm-group-7.jpg", cap: "SUPER REAL ME era", cr: "© BELIFT LAB", r: -3, tag: "srm" },
  { src: "images/concepts/srm-group-1.jpg", cap: "SUPER REAL ME era", cr: "© BELIFT LAB", r: 2, tag: "srm" },
  { src: "images/concepts/srm-group-2.jpg", cap: "SUPER REAL ME era", cr: "© BELIFT LAB", r: -2, tag: "srm" },
  { src: "images/concepts/srm-group-3.jpg", cap: "SUPER REAL ME era", cr: "© BELIFT LAB", r: 1, tag: "srm" },
  { src: "images/group-jan2026.jpg", cap: "Dreamy in white, January 2026", cr: "Photo: TV10, CC BY 4.0, via Wikimedia Commons", r: -1, tag: "out" },
  { src: "images/group-canadagoose.jpg", cap: "Photo call, 11 Dec 2024", cr: "Photo: 티비텐, CC BY 3.0, via Wikimedia Commons", r: 2, tag: "out" },
  { src: "images/group-commute.jpg", cap: "On the way to the radio, 26 Mar 2024", cr: "Photo: 티비텐, CC BY 3.0, via Wikimedia Commons", r: -2, tag: "out" },
  { src: "images/group.jpg", cap: "All in white", cr: "Photo: TV10, CC BY 4.0, via Wikimedia Commons", r: 2, tag: "out" },
  { src: "images/magnetic-showcase.jpg", cap: "Magnetic debut week, 26 Mar 2024", cr: "Photo: TV10, CC BY 3.0, via Wikimedia Commons", r: -3, tag: "out" },
  { src: "images/magnetic-musicbank.jpg", cap: "Heart hands, Music Bank, 29 Mar 2024", cr: "Photo: K-POPIT 케이팝잇, CC BY 3.0, via Wikimedia Commons", r: 3, tag: "out" },
  { src: "images/group2.jpg", cap: "Off to the 2024 MAMA Awards", cr: "Photo: K-POPIT 케이팝잇, CC BY 3.0, via Wikimedia Commons", r: -1, tag: "out" },
  { src: "images/covers/super-real-me.jpg", cap: "Super Real Me cover", cr: "Album cover © BELIFT LAB", r: 2, tag: "srm" }
];

/* ================= drawings ================= */
const SVG = {
  feather: `<svg viewBox="0 0 30 80"><path d="M15 2C4 18 3 48 14 72c12-24 12-52 1-70z" fill="#fff"/><path d="M15 6v70" stroke="#cdd8d5" stroke-width="1.4"/><path d="M15 26l-7-5M15 38l-8-5M15 50l-7-5M15 26l7-5M15 38l8-5M15 50l7-5" stroke="#e6ecea" stroke-width="1"/></svg>`,
  wing: `<svg viewBox="0 0 124 100"><path d="M120 18C92-2 40-2 4 22c14 1 24 4 30 9C18 35 8 44 2 56c16-3 28-1 36 3C24 65 16 74 13 86c22-9 46-13 68-10 22-2 40-20 39-58z" fill="#f1f5f4" stroke="#d6e0dd" stroke-width="1.5" stroke-linejoin="round"/><path d="M120 18C96 4 56 4 24 20c12 2 20 5 26 9-12 4-20 10-26 18 14-2 24 0 32 4-10 6-16 13-19 22 18-6 36-8 52-6 18-4 30-20 31-49z" fill="#fff"/><path d="M116 24C96 14 70 14 46 22M114 34C92 28 70 30 52 38M110 46C92 44 72 48 58 56M104 58C90 58 76 62 64 68" stroke="#e3eae8" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`,
  moon: `<svg viewBox="0 0 60 60"><path d="M40 8A24 24 0 1 0 52 44 19 19 0 1 1 40 8z" fill="url(#gMoon)" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/><path d="M40 8A24 24 0 1 0 52 44 19 19 0 1 1 40 8z" fill="url(#gShade)"/><path d="M17 17c-5 6-7 14-4 22" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".85"/><g class="face"><path d="M14 33q2.4 2.4 4.8 0M24 37q2.4 2.4 4.8 0" stroke="#7b5a3c" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M19.5 40.5q1.6 1.6 3.2 0" stroke="#7b5a3c" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="13" cy="38" rx="2.6" ry="1.6" fill="#f6a6bd" opacity=".85"/><ellipse cx="30" cy="42" rx="2.6" ry="1.6" fill="#f6a6bd" opacity=".85"/></g><path class="tw" d="M48 17l1.8 3.6 3.6 1.8-3.6 1.8-1.8 3.6-1.8-3.6-3.6-1.8 3.6-1.8z" fill="#fff"/></svg>`,
  star: `<svg viewBox="0 0 60 60"><path d="M30 6l5.5 14.5 15.5-2.5-11 11.5 9 13-15-4.5-4 15.5-4-15.5-15 4.5 9-13L9 18l15.5 2.5z" fill="#fff" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="M30 6l5.5 14.5 15.5-2.5-11 11.5 9 13-15-4.5-4 15.5-4-15.5-15 4.5 9-13L9 18l15.5 2.5z" fill="url(#gStar)" stroke="url(#gStar)" stroke-width="4" stroke-linejoin="round"/><path d="M30 6l5.5 14.5 15.5-2.5-11 11.5 9 13-15-4.5-4 15.5-4-15.5-15 4.5 9-13L9 18l15.5 2.5z" fill="url(#gShade)"/><ellipse cx="23" cy="21" rx="4.5" ry="2.6" fill="#fff" opacity=".9" transform="rotate(-35 23 21)"/><g class="face"><circle cx="25.5" cy="31" r="1.9" fill="#5b4a78"/><circle cx="34.5" cy="31" r="1.9" fill="#5b4a78"/><circle cx="26.1" cy="30.3" r=".6" fill="#fff"/><circle cx="35.1" cy="30.3" r=".6" fill="#fff"/><path d="M28.4 34.2q1.6 1.6 3.2 0" stroke="#5b4a78" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="22.5" cy="34.5" rx="2.4" ry="1.4" fill="#f6a6bd" opacity=".9"/><ellipse cx="37.5" cy="34.5" rx="2.4" ry="1.4" fill="#f6a6bd" opacity=".9"/></g></svg>`,
  unicorn: `<svg viewBox="0 0 80 60" fill="none" stroke="#9b97ad" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M18 32c6-6 26-6 34 0 3 4 2 8-2 9H22c-5-1-7-5-4-9z" fill="#fff"/><path d="M50 30c2-8 8-12 14-10 3 1 3 5 0 6l-6 1" fill="#fff"/><path d="M62 20l6-12-1 13" stroke="#e7b9c6"/><path d="M26 41v10M34 41v10M44 41v10M50 40v10M18 33c-6 0-10 4-10 8"/><path d="M30 30c4-8 12-9 16-4" stroke="#c8aaf2"/><circle cx="61" cy="23" r=".9" fill="#9b97ad"/></svg>`,
  bow: `<svg viewBox="0 0 120 90"><path d="M60 42C40 10 6 12 10 34c3 18 30 18 50 8z" fill="#f7cdd8" stroke="#eaa6b9" stroke-width="2"/><path d="M60 42C80 10 114 12 110 34c-3 18-30 18-50 8z" fill="#f7cdd8" stroke="#eaa6b9" stroke-width="2"/><path d="M28 26c10 0 20 6 28 14M92 26c-10 0-20 6-28 14" stroke="#fde6ec" stroke-width="3" fill="none"/><path d="M56 46L38 86l12-4 8 6zM64 46l18 40-12-4-8 6z" fill="#f3c0cc" stroke="#eaa6b9" stroke-width="2"/><rect x="50" y="34" width="20" height="18" rx="8" fill="#f9d6de" stroke="#eaa6b9" stroke-width="2"/></svg>`,
  halo: `<svg viewBox="0 0 40 40" width="34" height="34"><ellipse cx="20" cy="12" rx="13" ry="5" fill="none" stroke="#f2d36b" stroke-width="3"/><path d="M20 18l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#c8aaf2"/></svg>`,
  cat: `<svg viewBox="0 0 80 70"><path d="M18 30C2 18 2 6 10 4c4 10 12 16 14 22zM62 30c16-12 16-24 8-26-4 10-12 16-14 22z" fill="#fff" stroke="#e8eeec" stroke-width="1.5"/><path d="M24 64c-4-14 0-30 16-30s20 16 16 30z" fill="#fff"/><circle cx="40" cy="30" r="14" fill="#fff"/><path d="M28 22l2-12 8 8M52 22l-2-12-8 8" fill="#fff"/><circle cx="35" cy="30" r="1.8" fill="#8c8a9c"/><circle cx="45" cy="30" r="1.8" fill="#8c8a9c"/><path d="M38 35q2 2 4 0" stroke="#e7a1b5" stroke-width="1.5" fill="none"/><path d="M56 60c10 2 14-6 10-12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`,
  capsule: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#fff"/><path d="M10 50a40 40 0 0 1 80 0z" fill="#f4a3bf"/><circle cx="50" cy="50" r="40" fill="none" stroke="#fff" stroke-width="4"/><path d="M10 50h80" stroke="#e9d2f5" stroke-width="4"/><ellipse cx="36" cy="30" rx="9" ry="6" fill="#fff" opacity=".8"/></svg>`,
  mbox: `<svg viewBox="0 0 100 100"><rect x="14" y="18" width="72" height="30" rx="10" fill="#ead2fb"/><ellipse cx="50" cy="33" rx="20" ry="10" fill="#eef6ff" stroke="#f6dc8a" stroke-width="3"/><rect x="10" y="48" width="80" height="38" rx="12" fill="#f6bcd2"/><path d="M50 74c-9-6-14-10-14-15a6 6 0 0 1 14-3 6 6 0 0 1 14 3c0 5-5 9-14 15z" fill="#fff"/><rect x="88" y="60" width="8" height="5" rx="2" fill="#f2d36b"/></svg>`,
  jar: `<svg viewBox="0 0 100 116"><rect x="26" y="4" width="48" height="12" rx="4" fill="#f7cdd8"/><path d="M30 16h40v8c14 6 20 18 20 34v38c0 10-8 16-18 16H28c-10 0-18-6-18-16V58c0-16 6-28 20-34z" fill="#ffffff90" stroke="#d9d2ee" stroke-width="2.5"/><g id="jarStars"></g><path d="M22 60c0-10 4-18 12-22" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`,
  clasp: `<svg viewBox="0 0 22 34"><circle cx="11" cy="4" r="3" fill="none" stroke="#b7bfbd" stroke-width="2"/><path d="M11 8c-7 0-9 8-9 13s4 11 9 11 9-5 9-11-2-13-9-13z" fill="#eef1f0" stroke="#aeb6b4" stroke-width="1.5"/><path d="M10 12c-3 1-5 5-5 9s2 7 5 7" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M15 14l3 4" stroke="#aeb6b4" stroke-width="2" stroke-linecap="round"/></svg>`,
  satin: `<svg viewBox="0 0 160 130"><g stroke="#ead9df" stroke-width="2" stroke-linejoin="round"><path d="M80 40C58 6 12 4 10 34c-2 24 34 30 70 14z" fill="#fff"/><path d="M80 40C102 6 148 4 150 34c2 24-34 30-70 14z" fill="#fff"/><path d="M74 50L44 112l18-6 10 12 8-62zM86 50l30 62-18-6-10 12-8-62z" fill="#fbf7f8"/></g><path d="M24 30c12-14 34-10 48 6M136 30c-12-14-34-10-48 6" stroke="#fbe1e8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M30 42c10 6 26 8 40 4M130 42c-10 6-26 8-40 4M60 100l10-40M100 100L90 60" stroke="#f1e4e8" stroke-width="2" fill="none"/><rect x="68" y="32" width="24" height="24" rx="10" fill="#fff" stroke="#ead9df" stroke-width="2"/><path d="M73 38c3-2 8-2 12 0" stroke="#fbe1e8" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M80 56v16" stroke="#e3c46a" stroke-width="2"/><circle cx="80" cy="72" r="2.5" fill="#f3dc8e"/><path d="M80 106c-14-9-20-16-20-23 0-6 5-10 10-10 4 0 7 2 10 6 3-4 6-6 10-6 5 0 10 4 10 10 0 7-6 14-20 23z" fill="#f4a3bf" stroke="#fff" stroke-width="3"/><path d="M67 82c1-3 3-5 6-5" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
  mochi: `<svg viewBox="0 0 130 112"><defs><radialGradient id="mg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#fff"/><stop offset="1" style="stop-color:var(--mc, #fbe4ea)"/></radialGradient></defs><ellipse cx="65" cy="106" rx="44" ry="5" fill="#e7d9de" opacity=".7"/><ellipse cx="65" cy="10" rx="20" ry="6" fill="none" stroke="#f2d36b" stroke-width="3"/><path d="M10 90C4 58 30 20 65 20s61 38 55 70c-2 10-20 14-55 14S12 100 10 90z" fill="url(#mg)" stroke="#efdfe5" stroke-width="2"/><path d="M30 46c6-10 16-16 26-17" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="38" cy="74" rx="9" ry="5" fill="#f7c3d0" opacity=".8"/><ellipse cx="92" cy="74" rx="9" ry="5" fill="#f7c3d0" opacity=".8"/><g class="e1" fill="#4b4858"><circle cx="48" cy="64" r="4"/><circle cx="82" cy="64" r="4"/><circle cx="49.5" cy="62.5" r="1.3" fill="#fff"/><circle cx="83.5" cy="62.5" r="1.3" fill="#fff"/></g><g class="e2" stroke="#4b4858" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M42 59l9 5-9 5M88 59l-9 5 9 5"/></g><path d="M58 74q3.5 4 7 0 3.5 4 7 0" stroke="#4b4858" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`
};
/* cute angel wing: a puffy arm rising to the tip, feathers hanging under it,
   longest at the outer tip, with pink-tinted ends. Drawn for the left side; CSS flips it for the right. */
SVG.wing = (() => {
  const S = [120, 66], C = [76, 22], T = [18, 12];
  const A = t => [(1 - t) ** 2 * S[0] + 2 * (1 - t) * t * C[0] + t * t * T[0], (1 - t) ** 2 * S[1] + 2 * (1 - t) * t * C[1] + t * t * T[1]];
  const f = (t, ang, L, w) => { const [x, y] = A(t); return `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - w / 2).toFixed(1)}" width="${w}" height="${L.toFixed(1)}" rx="${w / 2}" transform="rotate(${ang.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; };
  let pri = "", sec = "";
  for (let i = 5; i >= 0; i--) { const k = i / 5; pri += f(.12 + k * .84, 2 + k * 16, 22 + k * 66, 22); }
  for (let i = 5; i >= 0; i--) { const k = i / 5; sec += f(.06 + k * .8, -2 + k * 12.8, (22 + k * 66) * .5, 24); }
  const arm = `M${S[0]} ${S[1]}Q${C[0]} ${C[1]} ${T[0]} ${T[1]}`;
  const dots = r0 => Array.from({ length: 8 }, (_, i) => { const [x, y] = A(.04 + i * .125); return `<circle cx="${x.toFixed(1)}" cy="${(y + 7).toFixed(1)}" r="${(12 - i * .6 - r0).toFixed(1)}"/>`; }).join("");
  const blush = [.45, .7].map(q => { const [x, y] = A(q); return `<circle cx="${x.toFixed(1)}" cy="${(y - 2).toFixed(1)}" r="2.3"/>`; }).join("");
  return `<svg viewBox="0 0 132 120" overflow="visible">
<g fill="url(#gWingTip)" stroke="#d6cbef" stroke-width="2">${pri}</g>
<g fill="url(#gWingTip2)" stroke="#ddd3f2" stroke-width="2">${sec}</g>
<g fill="#d6cbef">${dots(0)}</g><path d="${arm}" fill="none" stroke="#d6cbef" stroke-width="27" stroke-linecap="round"/>
<g fill="#fff">${dots(2.2)}</g><path d="${arm}" fill="none" stroke="#fff" stroke-width="22.6" stroke-linecap="round"/>
<path d="M${S[0] - 16} ${S[1] - 16}Q${C[0] + 4} ${C[1] - 2} ${T[0] + 12} ${T[1] - 4}" fill="none" stroke="#f1ecfb" stroke-width="3" stroke-linecap="round"/>
<g fill="#f9c9dc">${blush}</g>
<path d="M${S[0] - 4} ${S[1] - 8}c-3-4-9-1-6 4l6 5 6-5c3-5-3-8-6-4z" fill="#f4a3bf" stroke="#fff" stroke-width="1.5"/>
<g class="glint" fill="#fff"><path d="M40 70l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z"/><path d="M70 74l1.2 2.4 2.4 1.2-2.4 1.2-1.2 2.4-1.2-2.4-2.4-1.2 2.4-1.2z"/></g>
</svg>`;
})();
/* a glossy jelly heart: colour comes from CSS `color` */
SVG.gheart = `<svg viewBox="-2 -2 44 42"><path d="M20 34C8 26 1 19 1 11 1 5 5.5 1 11 1c4 0 7 2 9 5.5C22 3 25 1 29 1c5.5 0 10 4 10 10 0 8-7 15-19 23z" fill="currentColor"/><path d="M20 34C8 26 1 19 1 11 1 5 5.5 1 11 1c4 0 7 2 9 5.5C22 3 25 1 29 1c5.5 0 10 4 10 10 0 8-7 15-19 23z" fill="url(#gShade)"/><path d="M20 34C8 26 1 19 1 11 1 5 5.5 1 11 1c4 0 7 2 9 5.5C22 3 25 1 29 1c5.5 0 10 4 10 10 0 8-7 15-19 23z" fill="url(#gGloss)"/><ellipse cx="11" cy="9.5" rx="5.2" ry="3" fill="#fff" opacity=".9" transform="rotate(-32 11 9.5)"/><circle cx="29.5" cy="7.5" r="1.7" fill="#fff" opacity=".75"/><path d="M20 34C8 26 1 19 1 11 1 5 5.5 1 11 1c4 0 7 2 9 5.5C22 3 25 1 29 1c5.5 0 10 4 10 10 0 8-7 15-19 23z" fill="none" stroke="#fff" stroke-width="2.2" opacity=".95"/></svg>`;
/* shared gradients for the glossy stickers */
const DEFS = `<svg class="defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
<linearGradient id="gGloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="gShade" cx=".38" cy=".32" r=".85"><stop offset=".55" stop-color="#5a3a80" stop-opacity="0"/><stop offset="1" stop-color="#5a3a80" stop-opacity=".32"/></radialGradient>
<linearGradient id="gMoon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6cc"/><stop offset=".5" stop-color="#f7d870"/><stop offset="1" stop-color="#eeb34e"/></linearGradient>
<linearGradient id="gStar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6eeff"/><stop offset=".45" stop-color="#d2b0fa"/><stop offset="1" stop-color="#a57fe8"/></linearGradient>
<linearGradient id="gFeather" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#f6f2ff"/><stop offset="1" stop-color="#e9e0ff"/></linearGradient>
<linearGradient id="gWingTip" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fbe0ee"/></linearGradient>
<linearGradient id="gWingTip2" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#efe8fd"/></linearGradient>
<radialGradient id="gCovert" cx=".4" cy=".35" r=".7"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#f1ebfb"/></radialGradient>
</defs></svg>`;
SVG.sparkle = `<svg viewBox="0 0 40 40"><path d="M20 1c2 10 6 15 19 19-13 4-17 9-19 19-2-10-6-15-19-19C14 16 18 11 20 1z" fill="#fff3bf" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke"/><path d="M20 1c2 10 6 15 19 19-13 4-17 9-19 19-2-10-6-15-19-19C14 16 18 11 20 1z" fill="url(#gShade)"/><path d="M19 9c1 5 3 8 8 10" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;
SVG.note = `<svg viewBox="0 0 40 44"><path d="M14 34V9l22-6v26" fill="none" stroke="#c8aaf2" stroke-width="5" stroke-linejoin="round"/><ellipse cx="9" cy="35" rx="8" ry="6.5" fill="#c8aaf2"/><ellipse cx="31" cy="30" rx="8" ry="6.5" fill="#f4a3bf"/><ellipse cx="6.5" cy="33" rx="3" ry="1.8" fill="#fff" opacity=".85"/><ellipse cx="28.5" cy="28" rx="3" ry="1.8" fill="#fff" opacity=".85"/></svg>`;
SVG.seal = `<svg viewBox="0 0 80 74"><path d="M40 70C14 52 2 38 2 22 2 10 11 2 22 2c8 0 14 4 18 11C44 6 50 2 58 2c11 0 20 8 20 20 0 16-12 30-38 48z" fill="#f4a3bf" stroke="#fff" stroke-width="4"/><path d="M40 58C22 45 14 35 14 24c0-6 4-11 10-11 6 0 11 4 16 12 5-8 10-12 16-12 6 0 10 5 10 11 0 11-8 21-26 34z" fill="#f7b8cb"/><path d="M20 18c3-4 8-5 12-3" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/><text x="40" y="42" text-anchor="middle" font-family="DotGothic16, monospace" font-size="13" fill="#fff">ILLIT</text></svg>`;
const draw = root => root.querySelectorAll("[data-svg]").forEach(el => { el.innerHTML = SVG[el.dataset.svg] || ""; });

/* ================= helpers ================= */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const th = s => String(s).replace("images/concepts/", "images/thumbs/");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const store = {
  get(k, d, s = localStorage) { try { const v = s.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v, s = localStorage) { try { s.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
};
const toast = t => { const e = $("#toast"); if (!e) return; e.textContent = t; e.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(() => e.classList.remove("show"), 2600); };
const page = document.body.dataset.page;
/* ================= stamps: every toy on the site has one to find ================= */
const STAMPS = [
  ["letter", "Opened the dream letter", "Open the envelope", "seal", "#fde3ec"],
  ["magic", "Became a magical girl", "Press ✧ transform", "halo", "#f3e8ff"],
  ["bubbles", "Popped 25 bubbles", "Pop 25 soap bubbles", "gheart:#9ec9f2", "#e3f1fb"],
  ["wings", "Made the wings flap", "Tap an angel wing", "wing", "#eef0fb"],
  ["pack", "Opened a photocard pack", "Open a dream pack", "star", "#f1e8ff"],
  ["binder10", "Collected 10 photocards", "Collect 10 cards", "bow", "#fde8ef"],
  ["angel", "Pulled an angel card", "Find an angel card", "gheart:#f2d36b", "#fff6d6"],
  ["fanchant", "Did a fanchant", "Fill GLLIT power", "lightstick", "#ece4ff"],
  ["concert", "Went to concert mode", "Turn on concert mode", "moon", "#e6e2f7"],
  ["jukebox", "Spun 3 albums", "Pick 3 albums in the jukebox", "note", "#fbe9f2"],
  ["deco", "Decorated a polaroid", "Save a decorated polaroid", "sparkle", "#fff4dc"],
  ["wish", "Made a wish", "Put a wish in the jar", "jar", "#eef6ff"],
  ["mochi", "Squished the mochi 20 times", "Squish the mochi 20 times", "mochi", "#fdeef2"],
  ["sleepy", "Tried sleepy mode", "Turn on sleepy mode", "cat", "#e9eef7"],
  ["members", "Visited all five members", "Visit every member page", "unicorn", "#e8f7f1"],
  ["musicbox", "Wound the music box", "Play Magnetic in the music box", "mbox", "#fdeaf3"],
  ["capsule", "Opened a dream capsule", "Twist the capsule machine", "capsule", "#eaf3ff"],
  ["album10", "Filled 10 album slots", "Collect 10 capsule photos", "gheart:#8fe8c9", "#e9f8f2"],
  ["fortune", "Saved a fortune card", "Save your dream fortune", "feather", "#fff0f6"]
];
const stampIcon = k => { const [n, c] = k.split(":"); return n === "lightstick" ? `<img src="images/lightstick/lightstick-sm.png" alt="">` : c ? `<span style="color:${c};display:contents">${SVG[n]}</span>` : SVG[n] || ""; };
let stamps = store.get("illitStamps", {}), renderStamps = null;
function stamp(id, quiet = false) {
  if (stamps[id]) return;
  const s = STAMPS.find(x => x[0] === id); if (!s) return;
  stamps[id] = Date.now(); store.set("illitStamps", stamps);
  if (renderStamps) renderStamps(id);
  if (quiet) return;
  const pop = document.createElement("div");
  pop.className = "stamp-pop"; pop.setAttribute("aria-hidden", "true");
  pop.innerHTML = `<span class="stp" style="--bg:${s[4]}"><i>${stampIcon(s[3])}</i></span><b>new stamp!</b><small>${esc(s[1])}</small>`;
  document.body.appendChild(pop); setTimeout(() => pop.remove(), 3200);
  const n = Object.keys(stamps).length;
  setTimeout(() => toast(n === STAMPS.length ? "✧ stamp book complete! you're a true GLLIT ♡" : `✿ new stamp: ${s[1]} (${n}/${STAMPS.length})`), 300);
}
let jukeboxPick = null, openDeco = null;

document.body.insertAdjacentHTML("afterbegin", DEFS);
draw(document);

/* ================= squish engine: every soft thing wobbles like jelly ================= */
const SQ = ".jelly,.bubble,.album,.pol,.pack,.slot,.chip,.pill,.pc-mini,.mochi,.reveal,.jar";
const springs = new Map();
let sqRaf = 0, sqLast = 0, held = null;
const spring = el => { let s = springs.get(el); if (!s) { s = { x: 1, y: 1, vx: 0, vy: 0, tx: 1, ty: 1 }; springs.set(el, s); } return s; };
const runSq = () => { if (!sqRaf && !reduced) sqRaf = requestAnimationFrame(sqTick); };
function sqTick(now) {
  const dt = sqLast ? Math.min(.032, (now - sqLast) / 1000) : .016; sqLast = now;
  let alive = false;
  springs.forEach((s, el) => {
    s.vx += (-420 * (s.x - s.tx) - 12 * s.vx) * dt; s.vy += (-420 * (s.y - s.ty) - 12 * s.vy) * dt;
    s.x += s.vx * dt; s.y += s.vy * dt;
    if (s.tx === 1 && Math.abs(s.x - 1) + Math.abs(s.y - 1) + Math.abs(s.vx) + Math.abs(s.vy) < .003) { el.style.scale = ""; springs.delete(el); }
    else { el.style.scale = `${s.x.toFixed(4)} ${s.y.toFixed(4)}`; alive = true; }
  });
  sqRaf = alive ? requestAnimationFrame(sqTick) : 0;
  if (!alive) sqLast = 0;
}
const press = el => { const s = spring(el), k = el.classList.contains("mochi") ? .3 : .09; s.tx = 1 + k; s.ty = 1 - k; runSq(); };
const release = el => { const s = springs.get(el); if (s) { s.tx = 1; s.ty = 1; runSq(); } };
const poke = (el, k = 1) => { if (!el) return; const s = spring(el); s.vx += 4 * k; s.vy -= 4 * k; runSq(); };
addEventListener("pointerdown", e => { held = e.target.closest(SQ); if (held) press(held); });
["pointerup", "pointercancel"].forEach(t => addEventListener(t, () => { if (held) { release(held); held = null; } }));
addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.closest) poke(e.target.closest(SQ)); });

/* ================= sky: feathers + floating stickers ================= */
{
  let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const sky = $("#sky");
  const feathers = Array.from({ length: reduced ? 0 : 9 }, () => `<span class="feather" style="left:${(r() * 96).toFixed(1)}%;animation-duration:${(16 + r() * 14).toFixed(1)}s;animation-delay:-${(r() * 30).toFixed(1)}s;width:${(18 + r() * 14).toFixed(0)}px">${SVG.feather}</span>`).join("");
  const drifts = [["moon", 4, 18], ["star", 92, 12], ["star", 6, 70], ["unicorn", 88, 62], ["moon", 94, 86]].map(([k, x, y], i) => `<span class="drift" style="left:${x}%;top:${y}%;animation-delay:-${i * 1.4}s;${k === "unicorn" ? "width:64px" : ""}">${SVG[k]}</span>`).join("");
  const clouds = [[8, 1.2, 70], [22, .8, 95], [38, 1.5, 120], [55, .9, 80], [72, 1.3, 110], [86, .7, 90]].map(([y, s, d], i) => `<span class="cloud" style="top:${y}%;--s:${s};animation-duration:${d}s;animation-delay:-${(r() * d).toFixed(0)}s"></span>`).join("");
  const twinkles = Array.from({ length: 16 }, () => `<span class="twinkle" style="left:${(r() * 100).toFixed(1)}%;top:${(r() * 100).toFixed(1)}%;animation-delay:-${(r() * 4).toFixed(1)}s;--c:${["#fff", "#f7cdd8", "#c8aaf2", "#f2d36b"][Math.floor(r() * 4)]}"></span>`).join("");
  const flyby = reduced ? "" : `<span class="flyby">${SVG.unicorn}<span class="cloud mini"></span></span>`;
  const hearts = Array.from({ length: reduced ? 0 : 5 }, () => `<span class="feather fheart" style="left:${(r() * 96).toFixed(1)}%;animation-duration:${(18 + r() * 12).toFixed(1)}s;animation-delay:-${(r() * 30).toFixed(1)}s;color:${["#f4a3bf", "#c8aaf2", "#9ec9f2"][Math.floor(r() * 3)]}">${SVG.gheart}</span>`).join("");
  sky.innerHTML = clouds + twinkles + feathers + hearts + flyby + (innerWidth > 980 ? drifts : "");
  document.body.insertAdjacentHTML("afterbegin", '<div class="floor" aria-hidden="true"></div>');
}

/* ================= night (sleepy dream) mode ================= */
{
  const top = $(".top");
  if (top) {
    top.insertAdjacentHTML("beforeend", `<button class="pill moon-btn" id="night" type="button" aria-pressed="false">☾ sleepy mode</button>`);
    const btn = $("#night");
    const set = on => { document.body.classList.toggle("night", on); btn.setAttribute("aria-pressed", String(on)); btn.textContent = on ? "☀ wake up" : "☾ sleepy mode"; store.set("illitNight", on); };
    set(store.get("illitNight", false));
    btn.addEventListener("click", () => { const on = !document.body.classList.contains("night"); set(on); if (on) stamp("sleepy"); toast(on ? "☾ sweet dreams, GLLIT" : "☀ good morning, GLLIT"); });
  }
  $$(".sec-head h2").forEach(h => h.insertAdjacentHTML("afterbegin", `<span class="hbow" aria-hidden="true">${SVG.bow}</span>`));
}

/* ================= magical girl transformation ================= */
/* the official lightstick with little angel wings and a glowing dome */
const winged = (cls = "") => `<span class="wls ${cls}" aria-hidden="true"><span class="wl l">${SVG.wing}</span><span class="wl r">${SVG.wing}</span><span class="wls-glow"></span><img src="images/lightstick/lightstick.png" alt=""><span class="wls-dome"></span></span>`;
let transform = null;
{
  const top = $(".top");
  if (top) {
    top.insertAdjacentHTML("beforeend", `<button class="pill magic-btn" id="magicBtn" type="button" aria-pressed="false">✧ transform</button>`);
    const btn = $("#magicBtn");
    const set = on => { document.body.classList.toggle("magical", on); btn.setAttribute("aria-pressed", String(on)); btn.textContent = on ? "✧ magical!" : "✧ transform"; store.set("illitMagic", on); };
    set(store.get("illitMagic", false));
    const done = () => { set(true); stamp("magic"); toast("✧ magical girl mode! press it again to change back"); };
    transform = () => {
      if (document.body.classList.contains("magical")) { set(false); toast("☁ back to a normal girl… for now"); return; }
      if (reduced || $(".tfx")) { if (!$(".tfx")) done(); return; }
      const fx = document.createElement("div"); fx.className = "tfx"; fx.setAttribute("aria-hidden", "true");
      const orbit = Array.from({ length: 14 }, (_, i) => `<i style="--a:${(i * 360 / 14).toFixed(1)}deg;--c:${["#f4a3bf", "#c8aaf2", "#9ec9f2", "#f2d36b", "#8fe8c9", "#fff"][i % 6]};--z:${(.7 + (i % 3) * .25).toFixed(2)}"></i>`).join("");
      const hearts = Array.from({ length: 12 }, (_, i) => `<i style="--x:${(6 + i * 8 + (i % 2) * 3).toFixed(0)}%;--t:${(1350 + (i * 97) % 700).toFixed(0)}ms;--s:${(18 + (i * 7) % 18).toFixed(0)}px;color:${["#f4a3bf", "#c8aaf2", "#9ec9f2"][i % 3]}">${SVG.gheart}</i>`).join("");
      const letters = (t, d) => [...t].map((ch, i) => `<span style="--i:${i + d}">${ch === " " ? "&nbsp;" : ch}</span>`).join("");
      fx.innerHTML = `<div class="tfx-veil"></div><div class="tfx-hearts">${hearts}</div>
        <div class="tfx-stage"><div class="tfx-rings"><i></i><i></i><i></i></div><div class="tfx-orbit">${orbit}</div>${winged("big")}</div>
        <p class="tfx-word"><small>${letters("✧ magical girl ✧", 0)}</small><b>${letters("transform!", 8)}</b></p>`;
      document.body.appendChild(fx);
      setTimeout(() => { const d = fx.querySelector(".wls-dome"); if (d) burstAt(d, 18, true, 140); }, 1300);
      setTimeout(() => set(true), 2300);
      setTimeout(() => fx.classList.add("out"), 3300);
      setTimeout(() => { fx.remove(); stamp("magic"); toast("✧ magical girl mode! press it again to change back"); }, 3900);
    };
    btn.addEventListener("click", () => transform());
    addEventListener("click", e => { const t = e.target.closest && e.target.closest("[data-magic]"); if (t) { burstAt(t.querySelector(".wls-dome") || t, 10, true, 50); transform(); } });
    $$(".wls-btn").forEach(b => b.insertAdjacentHTML("afterbegin", winged("mini")));
  }
}

/* ================= performance: pause what you can't see ================= */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(en => en.target.classList.toggle("zz", !en.isIntersecting)), { rootMargin: "200px 0px" });
  $$(".page section, .page footer").forEach(s => io.observe(s));
}

/* ================= mikey0000's little signature ================= */
{
  const wingSm = `<svg viewBox="0 0 24 16" aria-hidden="true"><path d="M23 9C18 1 8 0 1 3c3 1 4 2 4 3-2 0-3 1-3 2 2 0 3 1 3 2-1 0-2 1-1 2 5 1 13 1 19-3z" fill="#fff" stroke="#d9a3e0" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  document.body.insertAdjacentHTML("beforeend", `<button class="mk-badge" type="button" aria-label="Site made by mikey0000"><span class="mk-w l">${wingSm}</span><span class="mk-halo"></span><span class="mk-txt">made by <b>mikey0000</b> <i>♡</i></span><span class="mk-w r">${wingSm}</span></button>`);
  const mk = $(".mk-badge"), says = ["hi from mikey0000 ♡", "thanks for visiting ✧", "made with love by a GLLIT", "stay magical ☁", "ILLIT forever ♡"];
  let n = 0;
  mk.addEventListener("click", () => { const r = mk.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 14, true, 90); toast(says[n++ % says.length]); mk.classList.remove("boing"); void mk.offsetWidth; mk.classList.add("boing"); });
  $$("footer").forEach(f => f.insertAdjacentHTML("beforeend", `<p class="mk-sign">✧ site made with <span>♡</span> by <b>mikey0000</b> ✧</p>`));
}

/* ================= sparkles + hearts ================= */
const COLORS = ["#f7cdd8", "#c8aaf2", "#f2d36b", "#cfe2f7", "#ffffff"];
function burst(x, y, n = 10, hearts = false, far = 40) {
  if (reduced) return;
  for (let i = 0; i < n; i++) {
    const sp = document.createElement("span");
    const a = (Math.PI * 2 * i) / n + Math.random() * .4, d = 30 + Math.random() * far;
    sp.className = "spark" + (hearts && i % 2 === 0 ? " heart" : "");
    sp.style.cssText = `left:${x - 6}px;top:${y - 6}px;--c:${hearts && i % 2 === 0 ? "#f4a3bf" : COLORS[i % COLORS.length]};--dx:${(Math.cos(a) * d).toFixed(0)}px;--dy:${(Math.sin(a) * d).toFixed(0)}px`;
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 900);
  }
}
/* cached element positions. Reading layout (getBoundingClientRect) inside pointermove or an
   animation loop forced the browser to restyle every running animation first: ~40ms a time. */
const rectOf = (() => {
  const m = new Map(), clear = () => m.clear();
  addEventListener("resize", clear);
  if ("ResizeObserver" in window) new ResizeObserver(clear).observe(document.body);
  return el => {
    let c = m.get(el);
    if (!c) { const b = el.getBoundingClientRect(); c = [b.left + scrollX, b.top + scrollY, b.width, b.height]; m.set(el, c); }
    const left = c[0] - scrollX, top = c[1] - scrollY;
    return { left, top, width: c[2], height: c[3], right: left + c[2], bottom: top + c[3] };
  };
})();
/* Spotify's iFrame API has one global ready hook, so the jukebox and the music box share this loader */
const withSpotify = (() => {
  let api = null, loading = false; const q = [], fails = [];
  return (cb, fail) => {
    if (api) return cb(api);
    q.push(cb); if (fail) fails.push(fail);
    if (loading) return; loading = true;
    window.onSpotifyIframeApiReady = A => { api = A; q.splice(0).forEach(f => f(A)); };
    const s = document.createElement("script"); s.src = "https://open.spotify.com/embed/iframe-api/v1"; s.async = true;
    s.onerror = () => fails.splice(0).forEach(f => f());
    document.head.appendChild(s);
  };
})();
const burstAt = (el, n, hearts, far) => { const b = el.getBoundingClientRect(); burst(b.left + b.width / 2, b.top + b.height / 2, n, hearts, far); };
addEventListener("pointerdown", e => { if (e.target.closest("input,textarea,dialog,.swing")) return; burst(e.clientX, e.clientY, 8, !!e.target.closest(SQ)); });

/* ================= soap bubbles you can pop ================= */
if (!reduced) {
  const layer = document.createElement("div");
  layer.className = "bubbles"; layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);
  let pops = store.get("illitPops", 0);
  const blow = () => {
    if (document.hidden || layer.childElementCount > 9) return;
    const b = document.createElement("span"), size = 26 + Math.random() * 46;
    b.className = "soap";
    b.style.cssText = `left:${(Math.random() * 94).toFixed(1)}%;width:${size.toFixed(0)}px;height:${size.toFixed(0)}px;animation-duration:${(12 + Math.random() * 10).toFixed(1)}s;--sw:${(Math.random() * 60 - 30).toFixed(0)}px`;
    b.addEventListener("pointerdown", e => {
      e.stopPropagation();
      burst(e.clientX, e.clientY, 10, true, 40);
      b.classList.add("pop"); setTimeout(() => b.remove(), 250);
      pops++; store.set("illitPops", pops); if (pops >= 25) stamp("bubbles");
      if (pops % 10 === 0) toast(`✧ ${pops} bubbles popped`);
    });
    b.addEventListener("animationend", e => { if (e.animationName === "rise") b.remove(); });
    layer.appendChild(b);
  };
  for (let i = 0; i < 3; i++) setTimeout(blow, i * 900);
  setInterval(blow, 2600);
}

/* ================= the ILLIT lightstick is your cursor =================
   The cursor is a cut-out of the official lightstick (product photo © BELIFT LAB).
   A glow sits on its dome in the colour you pick in the lightstick section. */
const LS = {
  colors: [["pink", "#ff9ec7"], ["lilac", "#c39cff"], ["sky", "#8ccbff"], ["mint", "#8fe8c9"], ["butter", "#ffe07a"], ["aurora", ""]],
  i: store.get("illitLight", 0) % 6,
  hue: 0,
  get aurora() { return this.colors[this.i][0] === "aurora"; },
  color(off = 0) { return this.aurora ? `hsl(${(this.hue + off) % 360} 95% 76%)` : this.colors[this.i][1]; },
  subs: new Set(),
  set(i) { this.i = (i + 6) % 6; store.set("illitLight", this.i); this.paint(); this.subs.forEach(f => f()); },
  paint() { document.documentElement.style.setProperty("--ls", this.color()); }
};
LS.paint();
{
  let rafA = 0;
  /* --ls lives on <html>, so each change restyles the whole page: step it 10x a second, not every frame */
  const auroraTick = () => { LS.hue = (LS.hue + 9) % 360; if (!document.hidden) LS.paint(); rafA = LS.aurora && !reduced ? setTimeout(auroraTick, 110) : 0; };
  LS.subs.add(() => { if (LS.aurora && !rafA) auroraTick(); });
  if (LS.aurora) auroraTick();
}
{
  const cat = $("#cat"); if (cat) cat.remove();
  if (fine) {
    document.documentElement.classList.add("ls-cursor");
    const glow = document.createElement("div");
    glow.className = "ls-glow"; glow.setAttribute("aria-hidden", "true");
    document.body.appendChild(glow);
    const HOT = "a,button,label,select,summary,.pol,.soap,.slot,.mochi,.album,.ls-big,.hero-sticker,.drift,.wing,.mag";
    let lastTrail = 0;
    addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      const x = e.clientX + 10, y = e.clientY + 20; // the dome sits 10px right, 20px below the hotspot
      glow.style.transform = `translate(${x}px,${y}px)`;
      glow.classList.add("on");
      glow.classList.toggle("hot", !!(e.target.closest && e.target.closest(HOT)));
      const now = performance.now();
      if (!reduced && now - lastTrail > 45) {
        lastTrail = now;
        const sp = document.createElement("span");
        sp.className = "spark lspark";
        sp.style.cssText = `left:${x - 4}px;top:${y - 4}px;--c:${LS.color(now / 8)};--dx:${(Math.random() * 18 - 9).toFixed(0)}px;--dy:${(14 + Math.random() * 18).toFixed(0)}px`;
        document.body.appendChild(sp);
        setTimeout(() => sp.remove(), 900);
      }
    }, { passive: true });
    addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; glow.classList.remove("flash"); void glow.offsetWidth; glow.classList.add("flash"); });
    document.addEventListener("mouseleave", () => glow.classList.remove("on"));
  }
  /* the spotlight for concert mode follows any pointer */
  /* (written to the shade itself, once a frame and only in concert mode: writing it on <html> restyled the whole page on every mouse move) */
  let spot = 0, spx = 0, spy = 0;
  addEventListener("pointermove", e => {
    if (!document.body.classList.contains("concert")) return;
    spx = e.clientX; spy = e.clientY;
    if (!spot) spot = requestAnimationFrame(() => { spot = 0; const el = $(".concert-dark"); if (el) { el.style.setProperty("--px", spx + "px"); el.style.setProperty("--py", spy + "px"); } });
  }, { passive: true });
}

/* ================= stickers you can play with ================= */
{
  const LINES = ["hi GLLIT ♡", "you're magnetic ✧", "sweet dreams ☾", "squish me!", "I'll like you ♡", "kira kira ✧", "super real me!", "boop ♡"];
  let said = 0;
  const say = t => {
    if (t.querySelector(".say")) return;
    const s = document.createElement("span"); s.className = "say"; s.textContent = LINES[said++ % LINES.length];
    t.appendChild(s); setTimeout(() => s.remove(), 1800);
  };
  addEventListener("pointerover", e => { const t = e.target.closest && e.target.closest(".hero-sticker,.drift"); if (t && e.pointerType === "mouse") say(t); });
  addEventListener("click", e => { const t = e.target.closest && e.target.closest(".hero-sticker,.drift"); if (t) say(t); });
}
{
  const PUFF = SVG.feather;
  addEventListener("click", e => {
    const t = e.target.closest && e.target.closest(".hero-sticker,.drift,.wing,.side-wing");
    if (!t) return;
    t.classList.remove("boing"); void t.offsetWidth; t.classList.add("boing");
    setTimeout(() => t.classList.remove("boing"), 1300);
    if (reduced) return;
    const b = t.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    burst(cx, cy, 14, true, 70);
    if (t.matches(".wing,.side-wing")) stamp("wings");
    if (t.matches(".wing,.side-wing")) for (let i = 0; i < 6; i++) {
      const f = document.createElement("span");
      f.className = "puff"; f.innerHTML = PUFF;
      f.style.cssText = `left:${cx}px;top:${cy}px;--dx:${(Math.random() * 160 - 80).toFixed(0)}px;--dy:${(60 + Math.random() * 120).toFixed(0)}px;--rot:${(Math.random() * 300 - 150).toFixed(0)}deg;animation-delay:${i * 60}ms`;
      document.body.appendChild(f); setTimeout(() => f.remove(), 2200);
    }
  });
}

/* ================= photocards ================= */
function pcHTML(c, r = "normal") {
  const m = MEM[c.m];
  return `<span class="pc" data-r="${r}" data-id="${c.id}"${c.concept ? ' data-set="concept"' : ""} style="--mc:${m.c}">
    <span class="side front"><img src="${th(c.src)}" alt="${m.n} photocard" loading="lazy" decoding="async">${c.concept ? `<span class="set">concept ✧</span>` : ""}<span class="tag">${m.n}</span><span class="date">${esc(c.when)}</span>${r !== "normal" ? `<span class="rar">${RAR[r]}</span>` : ""}<span class="holo"></span></span>
    <span class="side back"><span class="note"><b>${m.n} ${m.ko}</b>${c.concept ? "ILLIT · concept card<br>Official concept photo © BELIFT LAB" : `ILLIT · ${esc(c.when)}<br>Photo: ${esc(c.by)}, ${c.lic}, via Wikimedia Commons`}</span></span></span>`;
}
let collection = store.get("illitCards", {});
const rollRarity = () => { const x = Math.random(); return x < .08 ? "angel" : x < .3 ? "holo" : "normal"; };

/* inspect dialog: tilt, shine and flip a card */
document.body.insertAdjacentHTML("beforeend", `<dialog class="inspect" id="inspect" aria-label="Photocard">
  <div class="stage3d"><div class="tilt" id="tilt"></div></div>
  <p class="cap" id="inspCap"></p>
  <div class="bar"><button class="jelly blue" id="inspFlip" type="button">Flip</button><button class="jelly" id="inspHold" type="button">Put in my holder</button><button class="jelly lilac" id="inspClose" type="button">Close</button></div>
</dialog>`);
const insp = $("#inspect"), tilt = $("#tilt");
let inspCard = null;
function inspect(id, r) {
  inspCard = CARD[id]; if (!inspCard) return;
  r = r || collection[id] || "normal";
  tilt.innerHTML = pcHTML(inspCard, r);
  $("#inspCap").textContent = `${MEM[inspCard.m].n} · ${RAR[r]} card · drag to tilt, tap to flip`;
  $("#inspHold").hidden = !holder;
  if (!insp.open) insp.showModal();
}
const flipInsp = () => { const pc = tilt.querySelector(".pc"); if (pc) pc.classList.toggle("flip"); };
tilt.addEventListener("click", flipInsp);
$("#inspFlip").addEventListener("click", flipInsp);
$("#inspClose").addEventListener("click", () => insp.close());
$("#inspHold").addEventListener("click", () => { insp.close(); if (holder && inspCard) { holder.set(inspCard.id); holder.el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" }); } });
insp.addEventListener("click", e => { if (e.target === insp) insp.close(); });
let tiltBox = null;
tilt.addEventListener("pointerenter", () => { tiltBox = null; });
tilt.addEventListener("pointermove", e => {
  const b = tiltBox || (tiltBox = tilt.getBoundingClientRect()), x = clamp((e.clientX - b.left) / b.width, 0, 1), y = clamp((e.clientY - b.top) / b.height, 0, 1);
  if (!reduced) tilt.style.transform = `rotateX(${((.5 - y) * 26).toFixed(1)}deg) rotateY(${((x - .5) * 30).toFixed(1)}deg)`;
  const pc = tilt.querySelector(".pc"); if (!pc) return;
  pc.style.setProperty("--mx", (x * 100).toFixed(0) + "%"); pc.style.setProperty("--my", (y * 100).toFixed(0) + "%"); pc.style.setProperty("--hx", (x * 100).toFixed(0) + "%");
});
tilt.addEventListener("pointerleave", () => { tilt.style.transform = ""; tiltBox = null; });

/* ================= the swaying photocard holder ================= */
function scallop(cx, cy, a, b, n, pow = 4) {
  // even points around a squircle, joined with outward bumps
  const raw = []; let len = [0];
  for (let i = 0; i <= 400; i++) {
    const t = i / 400 * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    raw.push([cx + a * Math.sign(c) * Math.abs(c) ** (2 / pow), cy + b * Math.sign(s) * Math.abs(s) ** (2 / pow)]);
    if (i) len.push(len[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  }
  const total = len[400], pts = [];
  for (let k = 0, j = 0; k < n; k++) { const want = k / n * total; while (len[j + 1] < want) j++; pts.push(raw[j]); }
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  pts.forEach((p, i) => { const q = pts[(i + 1) % n], r = (Math.hypot(q[0] - p[0], q[1] - p[1]) * .56).toFixed(1); d += `A${r} ${r} 0 0 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`; });
  return { d: d + "Z", pts };
}
const RUFFLE = (() => {
  const o = scallop(39.5, 51, 36, 46, 40), i = scallop(39.5, 51, 30, 39.5, 32);
  const pleats = i.pts.map(([x, y]) => `M${(39.5 + (x - 39.5) * .78).toFixed(1)} ${(51 + (y - 51) * .78).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`).join("");
  const opleats = o.pts.map(([x, y]) => `M${(39.5 + (x - 39.5) * .86).toFixed(1)} ${(51 + (y - 51) * .86).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`).join("");
  return `<svg class="ruffle" viewBox="0 0 79 100" aria-hidden="true"><path d="${o.d}" fill="#ffffffd9" stroke="#f0dbe2" stroke-width=".5"/><path d="${opleats}" stroke="#f6e7ec" stroke-width=".4"/><path d="${i.d}" fill="#fde7ed" stroke="#f3c6d2" stroke-width=".5"/><path d="${pleats}" stroke="#f8d4de" stroke-width=".45"/></svg>`;
})();
function fluffHeart(fill, edge, seed) {
  let s = seed; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const pts = [];
  for (let i = 0; i < 36; i++) { const t = i / 36 * Math.PI * 2; pts.push([50 + 16 * Math.sin(t) ** 3 * 2.3, 46 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 2.3]); }
  const rs = pts.map(() => 6 + r() * 3.5);
  const ring = k => pts.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(rs[i] - k).toFixed(1)}"/>`).join("");
  const heart = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join("") + "Z";
  const tufts = Array.from({ length: 14 }, () => `<circle cx="${(30 + r() * 40).toFixed(1)}" cy="${(30 + r() * 40).toFixed(1)}" r="${(3 + r() * 3).toFixed(1)}"/>`).join("");
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="${edge}">${ring(0)}<path d="${heart}"/></g><g fill="${fill}">${ring(1.6)}<path d="${heart}"/></g><g fill="#ffffff" opacity=".55">${tufts}</g>
    <g transform="translate(50 40)"><path d="M0 0C-6-8-15-7-14 0s9 6 14 0C6-8 15-7 14 0S5 6 0 0z" fill="#fff" stroke="#ecd9df" stroke-width="1.2"/><path d="M-1 1l-5 11 4-1 2 3zM1 1l5 11-4-1-2 3z" fill="#fff" stroke="#ecd9df" stroke-width="1"/><circle r="3.6" fill="#fbf6ee" stroke="#e6dccd" stroke-width=".8"/><circle cx="-1" cy="-1" r="1.1" fill="#fff"/></g></svg>`;
}
const PEARLS = (() => {
  const dots = [], big = [];
  const xs = [6, 56, 102, 152];
  for (let k = 0; k < 3; k++) {
    const x0 = xs[k], x1 = xs[k + 1], xm = (x0 + x1) / 2, hw = (x1 - x0) / 2;
    for (let x = x0 + 5; x < x1 - 3; x += 5) dots.push([x, 4 + 11 * (1 - ((x - xm) / hw) ** 2)]);
  }
  xs.forEach(x => big.push([x, 4]));
  const pearl = ([x, y], r) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="url(#pearl)"/>`;
  return `<svg class="pearls" viewBox="0 0 158 22" aria-hidden="true"><defs><radialGradient id="pearl" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f8f3ee"/><stop offset="1" stop-color="#dcd3cb"/></radialGradient></defs>${dots.map(p => pearl(p, 2.4)).join("")}${big.map(p => pearl(p, 3.6)).join("")}</svg>`;
})();
const EARS = `<div class="ears"><span class="ear l">${fluffHeart("#f9d3dd", "#f0b3c3", 11)}</span><span class="ear r">${fluffHeart("#ffffff", "#ecdfe4", 29)}</span></div>`;

let holder = null;
function makeHolder(mount, startId, onChange) {
  mount.innerHTML = `<div class="hang">
    <span class="hook" aria-hidden="true"></span>
    <div class="swing" role="img" aria-label="Photocard holder with lace, fluffy heart wings, pearls and a satin bow. Drag or tap it to make it sway.">
      <div class="chain" aria-hidden="true"></div><span class="clasp" aria-hidden="true">${SVG.clasp}</span>
      <div class="holder">${RUFFLE}${EARS}
        <span class="nameplate"></span>
        <div class="frame"><span class="frill" aria-hidden="true"></span><div class="window"><img alt=""></div></div>
        ${PEARLS}
        <span class="side-wing l" aria-hidden="true">${SVG.wing}</span><span class="side-wing r" aria-hidden="true">${SVG.wing}</span>
        <span class="bigbow" aria-hidden="true">${SVG.satin}</span>
      </div>
    </div></div>`;
  const hang = mount.querySelector(".hang"), sw = hang.querySelector(".swing"), bow = hang.querySelector(".bigbow"), body = hang.querySelector(".holder");
  const img = hang.querySelector(".window img"), plate = hang.querySelector(".nameplate");
  let th = 0, w = 0, b = 0, bw = 0, t = 0, last = 0, drag = null, on = true, raf = 0, cur = null;

  const show = id => { cur = CARD[id] || CARDS[0]; const m = MEM[cur.m]; img.src = cur.src; img.alt = `${m.n} photocard`; plate.textContent = `${m.n} ♡`; hang.style.setProperty("--mc", m.c); };
  const set = id => {
    if (cur && cur.id === id) { kick(80); return; }
    store.set("illitHolder", id);
    if (reduced) { show(id); onChange && onChange(cur); return; }
    img.classList.add("out");
    setTimeout(() => { show(id); img.classList.add("in"); img.classList.remove("out"); requestAnimationFrame(() => requestAnimationFrame(() => img.classList.remove("in"))); onChange && onChange(cur); }, 260);
    kick(140); burstAt(img, 12, true, 60);
  };
  const kick = v => { w += v; start(); };

  const pivot = () => { const r = hang.querySelector(".hook").getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const ang = e => { const [px, py] = pivot(); return -Math.atan2(e.clientX - px, Math.max(40, e.clientY - py)) * 180 / Math.PI; };
  sw.addEventListener("pointerdown", e => { drag = { a0: ang(e) - th, x: e.clientX, y: e.clientY, moved: false, lt: performance.now() }; try { sw.setPointerCapture(e.pointerId); } catch (_) {} });
  sw.addEventListener("pointermove", e => {
    if (!drag) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) drag.moved = true;
    if (!drag.moved || reduced) return;
    const now = performance.now(), nt = clamp(ang(e) - drag.a0, -40, 40), dt = Math.max(8, now - drag.lt) / 1000;
    w = w * .5 + ((nt - th) / dt) * .5; th = nt; drag.lt = now; start();
  });
  const up = e => {
    if (!drag) return;
    if (!drag.moved) {
      const r = sw.getBoundingClientRect();
      kick((e.clientX > r.left + r.width / 2 ? -1 : 1) * 160);
      burst(e.clientX, e.clientY, 10, true);
      poke(body, .6);
    }
    w = clamp(w, -500, 500); drag = null;
  };
  sw.addEventListener("pointerup", up); sw.addEventListener("pointercancel", up);

  if (fine) addEventListener("pointermove", e => {
    if (drag || !on) return;
    const r = rectOf(hang);
    if (e.clientX > r.left - 20 && e.clientX < r.right + 20 && e.clientY > r.top && e.clientY < r.bottom) { w -= e.movementX * .9; start(); }
  });
  let lastY = scrollY;
  addEventListener("scroll", () => { const dy = scrollY - lastY; lastY = scrollY; if (on) { w += clamp(dy * .35, -30, 30); start(); } }, { passive: true });

  function step(now) {
    const dt = last ? Math.min(.033, (now - last) / 1000) : .016; last = now; t += dt;
    if (!drag) { const idle = 2.4 * Math.sin(t * 1.3); w += (-30 * (th - idle) - 1.3 * w) * dt; th += w * dt; th = clamp(th, -50, 50); }
    const bt = clamp(-w * .05, -25, 25); bw += (-110 * (b - bt) - 5 * bw) * dt; b += bw * dt;
    sw.style.transform = `rotate(${th.toFixed(2)}deg)`;
    bow.style.rotate = `${b.toFixed(2)}deg`;
    const sq = Math.min(.035, Math.abs(w) / 6000);
    if (!springs.has(body)) body.style.scale = `${(1 + sq).toFixed(4)} ${(1 - sq).toFixed(4)}`;
    raf = on ? requestAnimationFrame(step) : 0;
    if (!raf) last = 0;
  }
  function start() { if (!raf && on && !reduced) raf = requestAnimationFrame(step); }
  new IntersectionObserver(([en]) => { on = en.isIntersecting; if (on) start(); }).observe(hang);

  show(startId);
  start();
  return { el: hang, set, kick, get card() { return cur; } };
}

/* ================= home page ================= */
if (page === "home") {
  /* envelope intro, once per visit */
  const intro = $("#intro"), env = $("#env");
  const close = () => { intro.classList.add("done"); store.set("illitOpened", true, sessionStorage); };
  if (store.get("illitOpened", false, sessionStorage) || reduced) { intro.remove(); stamp("letter", true); }
  else {
    env.focus({ preventScroll: true });
    env.addEventListener("click", () => {
      if (env.classList.contains("open")) return;
      env.classList.add("open");
      stamp("letter");
      burstAt(env.querySelector(".seal"), 22, true, 90);
      setTimeout(() => burstAt(env, 16, true, 140), 900);
      setTimeout(() => { close(); toast("✧ welcome to the dream, GLLIT"); }, 2300);
    });
    addEventListener("keydown", e => { if (e.key === "Escape" && document.body.contains(intro)) close(); });
  }

  /* hero: dreamy crossfade through concept photos */
  {
    const halo = $(".hero .halo"), SLIDES = ["images/concepts/white-room.jpg", "images/concepts/superme-1.jpg", "images/concepts/superme-5.jpg", "images/concepts/ily-to-7.jpg", "images/concepts/superme-6.jpg", "images/concepts/ily-to-6.jpg", "images/concepts/superme-7.jpg", "images/concepts/ily-with-2.jpg", "images/concepts/ily-to-8.jpg", "images/concepts/bomb-magic-1.jpg", "images/concepts/toki-night-1.jpg"];
    if (halo && !reduced) {
      halo.insertAdjacentHTML("beforeend", SLIDES.slice(1).map(s => `<img class="slide" src="${s}" alt="" loading="lazy">`).join(""));
      const imgs = [halo.querySelector("img"), ...halo.querySelectorAll(".slide")];
      let k = 0;
      setInterval(() => { if (document.hidden) return; imgs[k].classList.remove("on"); k = (k + 1) % imgs.length; imgs[k].classList.add("on"); }, 5200);
      imgs[0].classList.add("on");
      halo.classList.add("slideshow");
    }
  }

  /* magnetic hearts: they drift to your cursor or finger like magnets */
  {
    const hero = $(".hero");
    if (hero && !reduced) {
      const box = document.createElement("div"); box.className = "magnets"; box.setAttribute("aria-hidden", "true");
      const HS = Array.from({ length: 14 }, (_, i) => ({ hx: 6 + (i * 37 % 88), hy: 8 + (i * 53 % 84), x: 0, y: 0, vx: 0, vy: 0, el: null, c: i % 3 === 0 ? "#9ec9f2" : i % 3 === 1 ? "#f4a3bf" : "#c8aaf2" }));
      box.innerHTML = HS.map(h => `<span class="mag" style="left:${h.hx}%;top:${h.hy}%;color:${h.c}">${SVG.gheart}</span>`).join("");
      hero.appendChild(box);
      HS.forEach((h, i) => { h.el = box.children[i]; });
      let px = -1e4, py = -1e4, strong = 0, run = false, on = true;
      const move = e => { if (!on && e.type === "pointermove") return; const r = rectOf(hero); px = e.clientX - r.left; py = e.clientY - r.top; start(); };
      addEventListener("pointermove", move, { passive: true });
      hero.addEventListener("pointerdown", e => { move(e); strong = 1; burst(e.clientX, e.clientY, 8, true); });
      addEventListener("pointerup", () => { strong = 0; });
      new IntersectionObserver(([en]) => { on = en.isIntersecting; if (on) start(); }).observe(hero);
      let last = 0;
      const step = now => {
        const dt = last ? Math.min(.033, (now - last) / 1000) : .016; last = now;
        const r = rectOf(hero); let moving = false;
        HS.forEach(h => {
          const hx = h.hx / 100 * r.width, hy = h.hy / 100 * r.height, cx = hx + h.x, cy = hy + h.y;
          const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy), reach = strong ? 520 : 170;
          let fx = -26 * h.x, fy = -26 * h.y;
          if (d < reach && d > 8) { const f = (strong ? 2600 : 1500) * (1 - d / reach); fx += dx / d * f; fy += dy / d * f; }
          h.vx = (h.vx + fx * dt) * .9; h.vy = (h.vy + fy * dt) * .9; h.x += h.vx * dt; h.y += h.vy * dt;
          const sp = Math.min(1, Math.hypot(h.vx, h.vy) / 900);
          h.el.style.transform = `translate(${h.x.toFixed(1)}px,${h.y.toFixed(1)}px) rotate(${clamp(h.vx * .05, -40, 40).toFixed(1)}deg) rotateY(${clamp(h.vx * .12, -60, 60).toFixed(0)}deg) rotateX(${clamp(-h.vy * .1, -50, 50).toFixed(0)}deg) scale(${(1 + sp * .35).toFixed(3)})`;
          if (Math.abs(h.vx) + Math.abs(h.vy) + Math.abs(h.x) + Math.abs(h.y) > .5) moving = true;
        });
        run = on && (moving || px > -1e3);
        if (run) requestAnimationFrame(step); else last = 0;
      };
      function start() { if (!run && on) { run = true; requestAnimationFrame(step); } }
      addEventListener("pointerleave", () => { px = py = -1e4; });
    }
  }

  /* lightstick stage: wave it, change its colour, light up the GLLIT ocean */
  {
    const stage = $("#lsStage"), big = $("#lsBig"), crowd = $("#lsCrowd"), sw = $("#lsSw"), pow = $("#lsPow"), words = $("#lsWords"), cbtn = $("#concertBtn");
    if (stage) {
      sw.innerHTML = LS.colors.map(([n, c], i) => `<button class="lsw" type="button" data-i="${i}" aria-pressed="false" aria-label="${n}" style="--c:${c || "conic-gradient(#ff9ec7,#ffe07a,#8fe8c9,#8ccbff,#c39cff,#ff9ec7)"}"></button>`).join("");
      const markSw = () => sw.querySelectorAll(".lsw").forEach((b, i) => b.setAttribute("aria-pressed", String(i === LS.i)));
      LS.subs.add(markSw); markSw();
      sw.addEventListener("click", e => { const b = e.target.closest(".lsw"); if (!b) return; LS.set(+b.dataset.i); burstAt(big.querySelector(".ls-dome"), 12, true, 60); toast(`✧ ${LS.colors[LS.i][0]} light`); });

      /* the crowd: little lightsticks in two rows */
      const N = innerWidth < 640 ? 12 : 22;
      const fans = Array.from({ length: N }, (_, i) => { const row = i % 2, x = ((i + .5) / N) * 100; return { x, row, el: null, j: 0 }; });
      crowd.innerHTML = fans.map((f, i) => `<span class="fan-ls r${f.row}" style="left:${f.x.toFixed(1)}%;--k:${i}"><i></i><img src="images/lightstick/lightstick-sm.png" alt=""></span>`).join("");
      fans.forEach((f, i) => { f.el = crowd.children[i]; });
      const paintCrowd = () => fans.forEach((f, i) => f.el.style.setProperty("--c", LS.color(i * 22)));
      LS.subs.add(paintCrowd); paintCrowd();

      /* sky dots */
      $(".ls-stars").innerHTML = Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37 % 100)}%;top:${(i * 23 % 70)}%;animation-delay:-${(i * .37 % 3).toFixed(2)}s"></i>`).join("");

      let ang = 0, va = 0, tgt = 0, power = 0, dragging = false, moved = 0, last = 0, run = false, on = false, cheers = store.get("illitCheers", 0);
      const hist = new Float32Array(90); let hi = 0;
      const aim = e => { const r = rectOf(stage); tgt = clamp((e.clientX - (r.left + r.width / 2)) / (r.width * .36), -1, 1) * 34; start(); };
      stage.addEventListener("pointermove", e => { if (e.pointerType === "mouse" || dragging) { moved += Math.abs(e.movementX || 0); aim(e); } });
      stage.addEventListener("pointerleave", () => { if (!dragging) tgt = 0; });
      stage.addEventListener("pointerdown", e => { dragging = true; moved = 0; aim(e); });
      addEventListener("pointerup", () => { if (dragging) { dragging = false; tgt = 0; start(); } });
      big.addEventListener("click", () => { if (moved > 30) return; LS.set(LS.i + 1); burstAt(big.querySelector(".ls-dome"), 14, true, 70); toast(`✧ ${LS.colors[LS.i][0]} light`); });
      big.addEventListener("keydown", e => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); va += e.key === "ArrowLeft" ? -260 : 260; power = Math.min(1, power + .05); start(); } });

      const shout = ["ILLIT!", "GLLIT ♡", "magnetic!", "I'll like you ♡", "super real me ✧", "yunah · minju · moka · wonhee · iroha"];
      const fanchant = () => {
        cheers++; store.set("illitCheers", cheers); stamp("fanchant");
        stage.classList.add("party"); setTimeout(() => stage.classList.remove("party"), 2600);
        const r = stage.getBoundingClientRect();
        if (!reduced) for (let k = 0; k < 6; k++) setTimeout(() => burst(r.left + r.width * (.15 + Math.random() * .7), r.top + r.height * (.1 + Math.random() * .4), 16, true, 90), k * 220);
        shout.forEach((w, k) => setTimeout(() => {
          const s = document.createElement("b"); s.textContent = w; s.style.cssText = `left:${10 + Math.random() * 60}%;top:${8 + (k % 3) * 18}%;--c:${LS.color(k * 50)}`;
          words.appendChild(s); setTimeout(() => s.remove(), 2200);
        }, k * 260));
        toast(cheers === 1 ? "✧ fanchant! you lit up the GLLIT ocean" : `✧ fanchant no.${cheers}! the ocean glows ${LS.colors[LS.i][0]}`);
      };

      const step = now => {
        const dt = last ? Math.min(.033, (now - last) / 1000) : .016; last = now;
        va += (-90 * (ang - tgt) - 7 * va) * dt; ang += va * dt;
        hist[hi = (hi + 1) % 90] = ang;
        power = clamp(power + Math.abs(va) * dt * .0011 - dt * .06, 0, 1);
        if (power >= 1) { power = 0; fanchant(); }
        big.style.transform = `rotate(${ang.toFixed(2)}deg)`;
        big.style.setProperty("--wave", Math.min(1, Math.abs(va) / 260).toFixed(2));
        pow.style.width = (power * 100).toFixed(1) + "%";
        fans.forEach((f, i) => {
          const lag = Math.round(Math.abs(f.x - 50) / 50 * 40) + f.row * 6, a2 = hist[(hi - lag + 90) % 90];
          f.el.style.transform = `translateX(-50%) rotate(${(a2 * .9).toFixed(1)}deg) translateY(${(-Math.abs(a2) * .25).toFixed(1)}px)`;
        });
        const moving = Math.abs(va) + Math.abs(ang - tgt) > .05 || power > .001;
        run = on && moving && !reduced;
        if (run) requestAnimationFrame(step); else last = 0;
      };
      function start() { if (!run && on && !reduced) { run = true; requestAnimationFrame(step); } }
      new IntersectionObserver(([en]) => { on = en.isIntersecting; if (on) start(); }).observe(stage);

      /* concert mode: the whole page goes dark and your lightstick is the spotlight */
      const setConcert = v => {
        document.body.classList.toggle("concert", v); cbtn.setAttribute("aria-pressed", String(v)); if (v) stamp("concert");
        cbtn.textContent = v ? "☀ lights on" : "☾ concert mode";
      };
      /* the shade lives inside .page so the stage can shine above it */
      if (!$(".concert-dark")) (stage.closest(".page") || document.body).insertAdjacentHTML("beforeend", '<div class="concert-dark" aria-hidden="true"></div>');
      cbtn.addEventListener("click", () => { const v = !document.body.classList.contains("concert"); setConcert(v); toast(v ? "☾ lights down… wave your lightstick" : "☀ lights back on"); });
      addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("concert")) setConcert(false); });
    }
  }

  /* dream jukebox: official ILLIT albums from Spotify, one tap each */
  {
    const juke = $("#juke");
    if (juke) {
      const LIST = [...ALBUMS, ...JP_SINGLES];
      const tabs = $("#jukeTabs"), frame = $("#jukeFrame"), disc = $("#discImg"), now = $("#jukeNow"), notes = $("#notes");
      tabs.innerHTML = LIST.map((a, i) => `<button class="pill" type="button" data-i="${i}" aria-pressed="${i === 0}" style="--ac:${a.ac}">${esc(a.t)}</button>`).join("");
      let cur = 0, ctrl = null, iframe = null, started = false, noteT = 0;
      const uri = a => `spotify:album:${a.sp}`;
      const url = a => `https://open.spotify.com/embed/album/${a.sp}?utm_source=generator`;
      const setPlaying = p => {
        juke.classList.toggle("playing", p);
        clearInterval(noteT);
        if (p && !reduced) noteT = setInterval(() => {
          const n = document.createElement("i"); n.textContent = ["♪", "♫", "♡", "✧"][Math.random() * 4 | 0];
          n.style.cssText = `left:${20 + Math.random() * 60}%;--dx:${(Math.random() * 60 - 30).toFixed(0)}px;color:${COLORS[Math.random() * 4 | 0]}`;
          notes.appendChild(n); setTimeout(() => n.remove(), 2600);
        }, 420);
      };
      const spun = new Set();
      const spin = i => { spun.add((i + LIST.length) % LIST.length); if (spun.size >= 3) stamp("jukebox"); };
      const show = i => {
        cur = (i + LIST.length) % LIST.length; const a = LIST[cur];
        tabs.querySelectorAll(".pill").forEach((b, k) => b.setAttribute("aria-pressed", String(k === cur)));
        disc.src = `images/covers/${a.id}.jpg`; disc.alt = `${a.t} cover`;
        now.innerHTML = `<b>${esc(a.t)}</b><span>${esc(a.kind)} · ${a.date.slice(-4)}</span>`;
        juke.style.setProperty("--ac", a.ac);
        if (ctrl) ctrl.loadUri(uri(a)); else if (iframe) iframe.src = url(a);
        setPlaying(false);
      };
      const fallback = () => {
        if (ctrl || iframe) return;
        iframe = document.createElement("iframe");
        Object.assign(iframe, { title: "ILLIT on Spotify", loading: "lazy", allow: "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" });
        iframe.src = url(LIST[cur]); frame.replaceChildren(iframe);
      };
      const start = () => {
        if (started) return; started = true;
        withSpotify(API => {
          if (iframe) return;
          const el = document.createElement("div"); frame.replaceChildren(el);
          API.createController(el, { uri: uri(LIST[cur]), width: "100%", height: 352 }, c => {
            ctrl = c; c.addListener("playback_update", e => setPlaying(!!e.data && !e.data.isPaused && e.data.position < e.data.duration));
          });
        }, fallback);
        setTimeout(() => { if (!ctrl) fallback(); }, 7000);
      };
      tabs.addEventListener("click", e => { const b = e.target.closest(".pill"); if (b) { start(); show(+b.dataset.i); spin(+b.dataset.i); } });
      $("#discWrap").addEventListener("click", () => { burstAt($("#discWrap"), 12, true, 60); if (ctrl) ctrl.togglePlay(); });
      $("#jukePrev").addEventListener("click", () => { start(); show(cur - 1); spin(cur); });
      $("#jukeNext").addEventListener("click", () => { start(); show(cur + 1); spin(cur); });
      new IntersectionObserver(([en], ob) => { if (en.isIntersecting) { start(); ob.disconnect(); } }, { rootMargin: "300px" }).observe(juke);
      jukeboxPick = (id, scroll) => {
        const i = LIST.findIndex(a => a.id === id); if (i < 0) return;
        start(); show(i); spin(i);
        if (scroll) juke.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
        toast(`♫ ${LIST[i].t} is in the jukebox`);
      };
      show(0);
    }
  }

  /* members */
  $("#memberList").innerHTML = MEMBERS.map(m => `<a class="mem" href="${m.id}.html" style="--mc:${m.c}"><span class="bubble"><img src="images/members/${m.id}-1.jpg" alt=""></span><b>${m.n}</b><small>${m.ko}</small></a>`).join("");

  /* holder + member chips */
  const saved = store.get("illitHolder", "minju-1");
  const chips = $("#chips");
  const markChip = c => chips.querySelectorAll(".chip").forEach(ch => ch.setAttribute("aria-pressed", String(ch.dataset.m === c.m)));
  holder = makeHolder($("#holderMount"), CARD[saved] ? saved : "minju-1", markChip);
  chips.innerHTML = MEMBERS.map(m => `<button class="chip" type="button" data-m="${m.id}" aria-pressed="false" style="--mc:${m.c}"><img src="images/members/${m.id}-1.jpg" alt="">${m.n}</button>`).join("");
  markChip(holder.card);
  chips.addEventListener("click", e => {
    const ch = e.target.closest(".chip"); if (!ch) return;
    const list = cardsOf(ch.dataset.m), cur = holder.card;
    const next = cur.m === ch.dataset.m ? list[(list.indexOf(cur) + 1) % list.length] : list[0];
    holder.set(next.id);
    toast(`${MEM[next.m].n} is in your holder ♡`);
  });
  $("#closer").addEventListener("click", () => inspect(holder.card.id, collection[holder.card.id]));

  /* photocard packs + binder */
  const pack = $("#pack"), reveal = $("#reveal"), openBtn = $("#openPack"), again = $("#again"), result = $("#result");
  let pulled = null, binderTab = "all";
  const TABS = [["all", "All"], ...MEMBERS.map(m => [m.id, m.n]), ["concept", "Concept ✧"]];
  $("#binderTabs").innerHTML = TABS.map(([k, n]) => `<button class="pill" type="button" data-k="${k}" aria-pressed="${k === "all"}">${n}</button>`).join("");
  $("#binderTabs").addEventListener("click", e => { const b = e.target.closest(".pill"); if (!b) return; binderTab = b.dataset.k; $$("#binderTabs .pill").forEach(x => x.setAttribute("aria-pressed", String(x === b))); renderBinder(); });
  const renderBinder = () => {
    const owned = CARDS.filter(c => collection[c.id]).length;
    const shown = CARDS.filter(c => binderTab === "all" || (binderTab === "concept" ? c.concept : c.m === binderTab));
    const hud = $("#hud");
    if (hud) { const lv = Math.round(owned / CARDS.length * 5); hud.innerHTML = `<span aria-hidden="true">${"♥".repeat(lv)}${"♡".repeat(5 - lv)}</span> dream lv.${owned}`; hud.setAttribute("aria-label", `${owned} of ${CARDS.length} photocards collected`); }
    $("#slots").innerHTML = shown.map(c => collection[c.id]
      ? `<button class="slot" type="button" data-id="${c.id}" style="--mc:${MEM[c.m].c}" aria-label="${MEM[c.m].n}, ${RAR[collection[c.id]]} card. Open it">${pcHTML(c, collection[c.id])}</button>`
      : `<span class="slot empty" style="--mc:${MEM[c.m].c}" title="${MEM[c.m].n}: not pulled yet"><span>?</span><span class="sr">${MEM[c.m].n}: not pulled yet</span></span>`).join("");
    $("#binderCount").textContent = `${owned} / ${CARDS.length} collected`;
    $("#clearBinder").hidden = !owned;
  };
  renderBinder();
  $("#slots").addEventListener("click", e => { const s = e.target.closest(".slot[data-id]"); if (s) inspect(s.dataset.id); });
  $("#clearBinder").addEventListener("click", () => { if (!confirm("Empty your binder? Your cards will be gone from this browser.")) return; collection = {}; store.set("illitCards", collection); renderBinder(); toast("binder emptied ☁"); });

  const pullOne = () => {
    const c = CARDS[Math.floor(Math.random() * CARDS.length)], r = rollRarity();
    const isNew = !collection[c.id], better = !isNew && RANK[r] > RANK[collection[c.id]];
    if (isNew || better) collection[c.id] = r;
    return { c, r, isNew, better };
  };
  const openPack = (n = 1) => {
    if (pack.classList.contains("torn")) return;
    const pulls = Array.from({ length: n }, pullOne);
    const best = pulls.reduce((a, b) => (RANK[b.r] > RANK[a.r] || (b.isNew && !a.isNew && RANK[b.r] === RANK[a.r])) ? b : a);
    const { c, r, isNew, better } = best;
    const ok = store.set("illitCards", collection);
    stamp("pack"); if (pulls.some(p => p.r === "angel")) stamp("angel"); if (Object.keys(collection).length >= 10) stamp("binder10");
    pulled = { c, r };
    pack.classList.add("torn");
    reveal.innerHTML = pcHTML(c, r);
    reveal.setAttribute("aria-label", `${MEM[c.m].n}, ${RAR[r]} card. Look closer`);
    setTimeout(() => {
      reveal.classList.add("show");
      setTimeout(() => burstAt(reveal, r === "normal" ? 12 : 26, true, r === "angel" ? 130 : 70), reduced ? 0 : 700);
    }, reduced ? 0 : 200);
    const m = MEM[c.m];
    result.textContent = n === 1
      ? `${r === "angel" ? "✧ an ANGEL card! " : r === "holo" ? "✧ holo! " : ""}${m.n}${c.concept ? " concept card" : ""} · ${isNew ? "new for your binder" : better ? "upgraded in your binder" : "you already have this one"}${ok ? "" : " (this browser can't save it)"}`
      : `5 cards: ${pulls.map(p => `${MEM[p.c.m].n}${p.r !== "normal" ? " (" + p.r + ")" : ""}${p.isNew ? " new" : ""}`).join(", ")}. Showing your best one ♡${ok ? "" : " (this browser can't save them)"}`;
    toast(n === 1 ? `${m.n} ${RAR[r]} card ♡` : `✧ 5 cards! ${pulls.filter(p => p.isNew).length} new for your binder`);
    openBtn.hidden = true; $("#open5").hidden = true; again.hidden = false; again.focus({ preventScroll: true });
    renderBinder();
  };
  pack.addEventListener("click", () => openPack(1));
  openBtn.addEventListener("click", () => openPack(1));
  $("#open5").addEventListener("click", () => openPack(5));
  reveal.addEventListener("click", () => pulled && inspect(pulled.c.id, pulled.r));
  reveal.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && pulled) { e.preventDefault(); inspect(pulled.c.id, pulled.r); } });
  again.addEventListener("click", () => {
    reveal.classList.remove("show"); reveal.innerHTML = ""; pulled = null;
    pack.classList.remove("torn"); result.textContent = "";
    again.hidden = true; openBtn.hidden = false; $("#open5").hidden = false; openBtn.focus({ preventScroll: true });
  });

  /* albums: flip cards */
  $("#albumList").innerHTML = ALBUMS.map(a => `<div class="album" role="button" tabindex="0" aria-pressed="false" aria-label="${esc(a.t)}: show tracklist" style="--ac:${a.ac}">
    <span class="inner"><span class="face front"><img src="images/covers/${a.id}.jpg" alt="${esc(a.t)} cover" loading="lazy"></span>
    <span class="face back"><h3>${esc(a.t)}</h3><span class="when">${a.kind} · ${a.date}</span><ol>${a.tr.map((t, i) => `<li${i === a.lead ? ' class="lead"' : ""}>${esc(t)}</li>`).join("")}</ol></span></span>
    <p><b>${esc(a.t)}</b><span>${a.date.slice(-4)}</span></p><button class="listen-btn" type="button" data-al="${a.id}">▶ listen</button></div>`).join("");
  $$(".album").forEach(b => b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.click(); } }));
  $$(".listen-btn").forEach(b => b.addEventListener("click", e => { e.stopPropagation(); jukeboxPick && jukeboxPick(b.dataset.al, true); }));
  $$(".album").forEach(b => b.addEventListener("click", () => {
    const on = b.classList.toggle("flip");
    b.setAttribute("aria-pressed", String(on));
    b.setAttribute("aria-label", `${b.querySelector("h3").textContent}: ${on ? "show cover" : "show tracklist"}`);
  }));

  /* dream photos + lightbox */
  let view = PHOTOS;
  const renderPhotos = tag => {
    view = tag === "all" ? PHOTOS : PHOTOS.filter(p => p.tag === tag);
    $("#photoList").innerHTML = view.map((p, i) => `<button class="pol${i % 4 === 1 ? " heart" : ""}" type="button" data-i="${i}" style="--r:${p.r}deg;animation-delay:-${(i * .7).toFixed(1)}s" aria-label="Open photo: ${esc(p.cap)}"><img src="${th(p.src)}" alt="" loading="lazy" decoding="async"><span>${esc(p.cap)}</span>${i % 3 === 0 ? `<i class="pstk ${["h", "s", "m"][i % 9 / 3 | 0]}" aria-hidden="true">${i % 9 === 0 ? SVG.gheart : i % 9 === 3 ? SVG.star : SVG.moon}</i>` : ""}</button>`).join("");
  };
  renderPhotos("all");
  $("#photoFilter").addEventListener("click", e => { const b = e.target.closest(".pill"); if (!b) return; $$("#photoFilter .pill").forEach(x => x.setAttribute("aria-pressed", String(x === b))); renderPhotos(b.dataset.k); });
  const lb = $("#lightbox"); let li = 0;
  const open = i => { li = (i + view.length) % view.length; const p = view[li]; $("#lbImg").src = p.src; $("#lbImg").alt = p.cap; $("#lbCap").innerHTML = `${esc(p.cap)}<small>${esc(p.cr)}</small>`; if (!lb.open) lb.showModal(); };
  $("#photoList").addEventListener("click", e => { const b = e.target.closest(".pol"); if (b) open(+b.dataset.i); });
  window.openPhoto = k => {
    let i = view.indexOf(PHOTOS[k]);
    if (i < 0) { $$("#photoFilter .pill").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.k === "all"))); renderPhotos("all"); i = k; }
    open(i);
  };
  $("#lbPrev").addEventListener("click", () => open(li - 1));
  $("#lbNext").addEventListener("click", () => open(li + 1));
  $("#lbClose").addEventListener("click", () => lb.close());
  $("#lbDeco").addEventListener("click", () => { lb.close(); if (openDeco) openDeco(view[li]); });
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
  lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") open(li - 1); if (e.key === "ArrowRight") open(li + 1); });

  /* decorate a polaroid: stickers on any concept photo, saved as a picture */
  {
    const TRAY = ["gheart:#f4a3bf", "gheart:#c8aaf2", "gheart:#9ec9f2", "star", "moon", "sparkle", "bow", "wing", "halo", "seal", "note", "unicorn", "mochi", "cat", "feather", "lightstick"];
    const BASE = { wing: 34, lightstick: 9, seal: 18, unicorn: 24, bow: 22, feather: 8, note: 13 };
    document.body.insertAdjacentHTML("beforeend", `<dialog class="deco" id="deco" aria-label="Decorate a polaroid">
      <div class="deco-wrap">
        <div class="deco-stage" id="decoStage"><div class="deco-photo"><img id="decoImg" alt=""></div><input class="deco-cap" id="decoCap" maxlength="30" placeholder="write a caption ♡" aria-label="Caption"><div class="deco-layer" id="decoLayer"></div></div>
        <div class="deco-side">
          <h3 class="pixel">decorate ✿</h3>
          <p>Tap a sticker to add it, then drag it around.</p>
          <div class="deco-tray" id="decoTray">${TRAY.map(k => `<button class="tray-btn" type="button" data-k="${k}" aria-label="Add ${k.split(":")[0]} sticker">${stampIcon(k)}</button>`).join("")}</div>
          <div class="deco-tools" id="decoTools" aria-label="Selected sticker">
            <button class="pill" type="button" data-t="big" aria-label="Bigger">＋</button><button class="pill" type="button" data-t="small" aria-label="Smaller">－</button>
            <button class="pill" type="button" data-t="left" aria-label="Turn left">↺</button><button class="pill" type="button" data-t="right" aria-label="Turn right">↻</button>
            <button class="pill" type="button" data-t="flip" aria-label="Flip">⇋</button><button class="pill" type="button" data-t="del" aria-label="Remove sticker">✕</button>
          </div>
          <div class="deco-actions"><button class="jelly" id="decoSave" type="button">Save picture ✿</button><button class="jelly blue" id="decoClear" type="button">Clear</button><button class="jelly lilac" id="decoClose" type="button">Close</button></div>
        </div>
      </div>
    </dialog>`);
    const dlg = $("#deco"), stage = $("#decoStage"), layer = $("#decoLayer"), cap = $("#decoCap"), img = $("#decoImg");
    let items = [], sel = null, photo = null;
    const place = it => { it.el.style.cssText = `left:${it.x}%;top:${it.y}%;width:${(BASE[it.k.split(":")[0]] || 16) * it.s}%;--r:${it.r}deg;--fx:${it.f}`; };
    const select = it => { sel = it; items.forEach(o => o.el.classList.toggle("sel", o === it)); $("#decoTools").classList.toggle("on", !!it); };
    const add = (k, x = 25 + Math.random() * 50, y = 18 + Math.random() * 46) => {
      const el = document.createElement("button"); el.type = "button"; el.className = "dstk"; el.innerHTML = stampIcon(k); el.setAttribute("aria-label", `${k.split(":")[0]} sticker`);
      const it = { k, x: x + (Math.random() * 10 - 5), y: y + (Math.random() * 10 - 5), s: 1, r: Math.round(Math.random() * 30 - 15), f: 1, el };
      items.push(it); layer.appendChild(el); place(it); select(it);
      el.addEventListener("pointerdown", e => {
        e.preventDefault(); select(it); el.setPointerCapture(e.pointerId);
        const b = stage.getBoundingClientRect();
        const mv = ev => { it.x = clamp((ev.clientX - b.left) / b.width * 100, 0, 100); it.y = clamp((ev.clientY - b.top) / b.height * 100, 0, 100); place(it); };
        const up = () => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
        el.addEventListener("pointermove", mv); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
      });
      el.addEventListener("keydown", e => {
        const d = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key];
        if (d) { e.preventDefault(); it.x = clamp(it.x + d[0], 0, 100); it.y = clamp(it.y + d[1], 0, 100); place(it); }
        if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); tool("del"); }
      });
      el.addEventListener("focus", () => select(it));
      return it;
    };
    const tool = t => {
      if (!sel) return;
      if (t === "big") sel.s = Math.min(3, sel.s * 1.2);
      if (t === "small") sel.s = Math.max(.35, sel.s / 1.2);
      if (t === "left") sel.r -= 15;
      if (t === "right") sel.r += 15;
      if (t === "flip") sel.f *= -1;
      if (t === "del") { sel.el.remove(); items = items.filter(o => o !== sel); select(items[items.length - 1] || null); return; }
      place(sel);
    };
    $("#decoTray").addEventListener("click", e => { const b = e.target.closest(".tray-btn"); if (b) { add(b.dataset.k); poke(b); } });
    $("#decoTools").addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (b) tool(b.dataset.t); });
    stage.addEventListener("pointerdown", e => { if (e.target === stage || e.target.closest(".deco-photo")) select(null); });
    const clearAll = () => { items.forEach(o => o.el.remove()); items = []; select(null); };
    $("#decoClear").addEventListener("click", clearAll);
    $("#decoClose").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

    const DEFS_IN = DEFS.slice(DEFS.indexOf("<defs>"), DEFS.indexOf("</defs>") + 7);
    const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
    const stickerImg = k => {
      const [n, c] = k.split(":");
      if (n === "lightstick") return loadImg("images/lightstick/lightstick.png");
      let s = SVG[n].replace(/^<svg([^>]*)>/, (m, a) => `<svg${a.replace(/\s(width|height|class)="[^"]*"/g, "")}>`);
      const vb = /viewBox="([^"]+)"/.exec(s)[1].trim().split(/\s+/).map(Number);
      s = s.replace(/^<svg/, `<svg xmlns="http://www.w3.org/2000/svg" width="${vb[2] * 6}" height="${vb[3] * 6}" style="color:${c || "#f4a3bf"}"`).replace(/^(<svg[^>]*>)/, `$1${DEFS_IN}`);
      return loadImg("data:image/svg+xml;charset=utf-8," + encodeURIComponent(s));
    };
    $("#decoSave").addEventListener("click", async () => {
      const W = 1080, H = 1320, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      const g = cv.getContext("2d");
      g.fillStyle = "#fffdfd"; g.fillRect(0, 0, W, H);
      const ph = await loadImg(photo.src);
      if (ph) { const s = Math.max(960 / ph.width, 960 / ph.height), w = ph.width * s, h = ph.height * s; g.save(); g.beginPath(); g.rect(60, 60, 960, 960); g.clip(); g.drawImage(ph, 60 + (960 - w) / 2, 60 + (960 - h) / 2, w, h); g.restore(); }
      try { await document.fonts.load('400 56px "DotGothic16"'); } catch (e) {}
      g.fillStyle = "#4b4858"; g.font = '400 56px "DotGothic16", monospace'; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(cap.value.trim() || "ILLIT ♡", W / 2, 1172);
      g.font = '400 22px "DotGothic16", monospace'; g.fillStyle = "#a59fb5"; g.fillText("dream photo · © BELIFT LAB · decorated by a GLLIT · mikey0000", W / 2, 1268);
      for (const it of items) {
        const im = await stickerImg(it.k); if (!im) continue;
        const w = (BASE[it.k.split(":")[0]] || 16) * it.s / 100 * W, h = w * im.height / im.width;
        g.save(); g.translate(it.x / 100 * W, it.y / 100 * H); g.rotate(it.r * Math.PI / 180); g.scale(it.f, 1);
        g.shadowColor = "rgba(122,90,168,.28)"; g.shadowBlur = 14; g.shadowOffsetY = 8;
        g.drawImage(im, -w / 2, -h / 2, w, h); g.restore();
      }
      cv.toBlob(b => {
        if (!b) { toast("couldn't make the picture in this browser ☁"); return; }
        const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "illit-polaroid.png";
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        stamp("deco"); burstAt($("#decoSave"), 14, true, 60); toast("✿ your polaroid is saved");
      }, "image/png");
    });
    openDeco = p => {
      photo = p; img.src = p.src; img.alt = p.cap; cap.value = ""; clearAll();
      add("gheart:#f4a3bf", 86, 10); add("sparkle", 12, 70); select(null);
      dlg.showModal();
    };
  }

  /* stamp book */
  {
    const book = $("#stampBook");
    if (book) {
      book.innerHTML = STAMPS.map(([id, name, hint, icon, bg], i) => `<div class="stp-card" data-id="${id}" style="--bg:${bg};--r:${((i * 37) % 9 - 4)}deg"><span class="stp"><i>${stampIcon(icon)}</i></span><b>${esc(name)}</b><small>${esc(hint)}</small></div>`).join("");
      renderStamps = fresh => {
        const n = STAMPS.filter(s => stamps[s[0]]).length;
        book.querySelectorAll(".stp-card").forEach(c => {
          const got = stamps[c.dataset.id];
          c.classList.toggle("got", !!got);
          c.setAttribute("aria-label", `${c.querySelector("b").textContent}: ${got ? "collected " + new Date(got).toLocaleDateString() : "not yet. " + c.querySelector("small").textContent}`);
          if (got) c.querySelector("small").textContent = new Date(got).toLocaleDateString(undefined, { day: "numeric", month: "short" });
          if (fresh === c.dataset.id) { c.classList.remove("thunk"); void c.offsetWidth; c.classList.add("thunk"); }
        });
        $("#stampCount").textContent = `${n} / ${STAMPS.length} stamps`;
        book.classList.toggle("complete", n === STAMPS.length);
      };
      book.querySelectorAll(".stp-card").forEach(c => c.setAttribute("role", "listitem"));
      /* stamps you already earned before the book existed */
      if (store.get("illitPops", 0) >= 25) stamp("bubbles", true);
      if (store.get("illitCheers", 0) >= 1) stamp("fanchant", true);
      if (store.get("illitMochi", 0) >= 20) stamp("mochi", true);
      if (store.get("illitWishes", []).length) stamp("wish", true);
      const col = store.get("illitCards", {});
      if (Object.keys(col).length) stamp("pack", true);
      if (Object.keys(col).length >= 10) stamp("binder10", true);
      if (Object.values(col).includes("angel")) stamp("angel", true);
      if (store.get("illitVisited", []).length >= 5) stamp("members", true);
      if (store.get("illitMagic", false)) stamp("magic", true);
      renderStamps();
    }
  }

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
    st.style.cssText = `left:${from.left + 20}px;top:${from.top + 10}px;width:22px;height:22px;--c:#f2d36b;--dx:${(to.left + to.width / 2 - from.left - 30).toFixed(0)}px;--dy:${(to.top + to.height / 2 - from.top - 20).toFixed(0)}px;animation-duration:.9s`;
    document.body.appendChild(st);
    setTimeout(() => {
      st.remove();
      wishes.push({ t, d: Date.now() });
      wishes = wishes.slice(-200);
      const ok = store.set("illitWishes", wishes);
      jarStars(); poke($("#jar"), 1.4); stamp("wish");
      toast(ok ? "✧ your wish became a star" : "✧ your wish became a star (it won't be saved in this browser)");
    }, reduced ? 0 : 850);
    inp.value = "";
  });

  /* squishy mochi */
  const mochi = $("#mochi");
  let squishes = store.get("illitMochi", 0);
  const LINES = { 1: "boing ♡", 10: "the mochi likes you", 25: "mochi is blushing", 50: "fifty squishes! mochi is your bestie", 100: "100 squishes ✧ certified GLLIT hands", 250: "the mochi has ascended ☁" };
  const showCount = () => { $("#mochiCount").textContent = `${squishes} ${squishes === 1 ? "squish" : "squishes"} so far`; };
  showCount();
  const squishMochi = () => {
    squishes++; store.set("illitMochi", squishes); showCount(); if (squishes >= 20) stamp("mochi");
    mochi.style.setProperty("--mc", MEMBERS[squishes % 5].c);
    burstAt(mochi, 8, true, 50);
    if (LINES[squishes]) toast(LINES[squishes]);
  };
  mochi.addEventListener("pointerdown", () => mochi.classList.add("on"));
  ["pointerup", "pointerleave", "pointercancel"].forEach(t => mochi.addEventListener(t, () => mochi.classList.remove("on")));
  mochi.addEventListener("click", squishMochi);

  /* ---------- dream capsule machine: twist for a random concept photo + a little fortune ---------- */
  {
    const gm = $("#gacha");
    if (gm) {
      const POOL = PHOTOS.filter(p => p.tag !== "out");
      const FORTUNES = [
        "today you're super real ✧", "someone thinks you're magnetic ♡", "a lucky girl syndrome kind of day ☘",
        "eat something sweet, you earned it", "your wish is already on its way ☁", "drink water and sparkle ✧",
        "a cute photocard is coming your way", "be your own magical girl today", "it's a good day to start something new",
        "sleep early and dream big ☾", "someone will make you smile today", "wear your favourite colour ♡",
        "sing your favourite song out loud ♪", "your angel wings are showing ✧", "tiny steps still count ☁",
        "call a friend you miss ♡", "let your heart do the dance", "you shine brighter than a lightstick"
      ];
      const caps = ["#f7b8cf", "#d3b6fa", "#a9d3f5", "#a8ecd4", "#ffe59a"];
      const globe = $("#gGlobe"), out = $("#gOut"), res = $("#gRes");
      globe.innerHTML = Array.from({ length: 13 }, (_, i) =>
        `<i style="--c:${caps[i % 5]};left:${(8 + (i * 37) % 70)}%;top:${(34 + (i * 53) % 46)}%;--r:${(i * 47) % 360}deg"></i>`).join("");
      let turns = store.get("illitCapsules", 0), busy = false, last = null;
      const got = new Set(store.get("illitAlbum", []).filter(s => POOL.some(p => p.src === s)));
      const count = () => { $("#gCount").textContent = turns ? `${turns} capsule${turns > 1 ? "s" : ""} opened` : "twist the knob ✧"; };
      count();
      /* capsule album: every photo you pull is kept, era by era */
      const ERAS = [["srm", "SUPER REAL ME"], ["ily", "I'LL LIKE YOU"], ["bomb", "bomb"], ["jp", "Japan singles"], ["mami", "MAMIHLAPINATAPAI"], ["be", "BREAK EVEN"]];
      const album = $("#gAlbum");
      const renderAlbum = fresh => {
        if (!album) return;
        $("#gAlbumCount").textContent = `${got.size} / ${POOL.length} collected`;
        album.innerHTML = ERAS.map(([k, name]) => {
          const set = POOL.filter(p => p.tag === k), have = set.filter(p => got.has(p.src)).length;
          return `<div class="ga-era${have === set.length ? " full" : ""}"><p class="ga-name"><b>${esc(name)}</b><span class="pixel">${have}/${set.length}${have === set.length ? " ♡" : ""}</span></p><div class="ga-slots">${set.map((p, i) => got.has(p.src)
            ? `<button class="ga-slot has${p.src === fresh ? " fresh" : ""}" type="button" data-src="${p.src}" aria-label="Open photo: ${esc(p.cap)}"><img src="${th(p.src)}" alt="" loading="lazy" decoding="async"></button>`
            : `<span class="ga-slot" style="--c:${caps[i % 5]}" aria-hidden="true"><i></i></span>`).join("")}</div></div>`;
        }).join("");
        if (got.size >= 10) stamp("album10", true);
      };
      renderAlbum();
      album && album.addEventListener("click", e => { const b = e.target.closest(".ga-slot.has"); if (b) { const i = PHOTOS.findIndex(q => q.src === b.dataset.src); if (i >= 0 && window.openPhoto) window.openPhoto(i); } });

      /* save your fortune as a card image (drawn in the browser, nothing is uploaded) */
      const loadImg = src => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = src; });
      const wrap = (ctx, text, max) => { const out = []; let line = ""; for (const w of text.split(" ")) { const t = line ? line + " " + w : w; if (ctx.measureText(t).width > max && line) { out.push(line); line = w; } else line = t; } out.push(line); return out; };
      const fortuneCard = async ({ p, f, lc }) => {
        await Promise.all(['700 34px "Zen Maru Gothic"', 'italic 66px "Instrument Serif"', '34px "DotGothic16"'].map(s => document.fonts.load(s).catch(() => 0)));
        const img = await loadImg(p.src);
        const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
        const x = cv.getContext("2d");
        let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#fdfdfc"); g.addColorStop(.55, "#eef2f1"); g.addColorStop(1, "#f6e4ea");
        x.fillStyle = g; x.fillRect(0, 0, W, H);
        g = x.createRadialGradient(W / 2, 420, 40, W / 2, 420, 620); g.addColorStop(0, "#ffffffee"); g.addColorStop(1, "#ffffff00");
        x.fillStyle = g; x.fillRect(0, 0, W, H);
        /* soft sparkles */
        const spark = (cx, cy, r, c) => { x.save(); x.translate(cx, cy); x.fillStyle = c; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .28 : r; x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.closePath(); x.fill(); x.restore(); };
        [[110, 150, 26, "#f2d36b"], [960, 210, 20, "#c8aaf2"], [150, 760, 16, "#eaa6b9"], [940, 700, 28, "#a9d3f5"], [90, 1180, 14, "#c8aaf2"], [1000, 1010, 15, "#f2d36b"], [880, 90, 12, "#eaa6b9"]].forEach(s => spark(...s));
        /* polaroid */
        const pw = 560, ph = 700, px = (W - pw) / 2, py = 120;
        x.save(); x.translate(W / 2, py + ph / 2 + 30); x.rotate(-2.5 * Math.PI / 180); x.translate(-W / 2, -(py + ph / 2 + 30));
        x.shadowColor = "#6c6f7a40"; x.shadowBlur = 40; x.shadowOffsetY = 18;
        x.fillStyle = "#fff"; x.beginPath(); x.roundRect(px - 30, py - 30, pw + 60, ph + 130, 18); x.fill();
        x.shadowColor = "transparent";
        const s = Math.max(pw / img.width, ph / img.height), sw = pw / s, sh = ph / s;
        x.save(); x.beginPath(); x.roundRect(px, py, pw, ph, 8); x.clip();
        x.filter = "brightness(1.05) contrast(.94) saturate(.9)";
        x.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 3, sw, sh, px, py, pw, ph); x.restore(); x.filter = "none";
        x.fillStyle = "#9a86c4"; x.font = '34px "DotGothic16"'; x.textAlign = "center";
        x.fillText("ILLIT ♡ dream capsule", W / 2, py + ph + 66);
        /* washi tape */
        x.translate(W / 2, py - 34); x.rotate(-4 * Math.PI / 180);
        for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? "#fde9eecc" : "#f7cdd8cc"; x.fillRect(-90 + i * 20, -18, 20, 40); }
        x.restore();
        /* fortune */
        x.textAlign = "center"; x.fillStyle = "#9a86c4"; x.font = '34px "DotGothic16"'; x.fillText("dream fortune ✧", W / 2, 1000);
        x.fillStyle = "#3b3a48"; x.font = 'italic 66px "Instrument Serif", serif';
        wrap(x, f, 900).slice(0, 2).forEach((l, i) => x.fillText(l, W / 2, 1078 + i * 70));
        x.font = '700 30px "Zen Maru Gothic", sans-serif';
        const lt = `lucky colour  ${lc[0]}`, tw = x.measureText(lt).width + 70, ty = 1190;
        x.fillStyle = "#fff"; x.beginPath(); x.roundRect(W / 2 - tw / 2, ty - 38, tw, 54, 27); x.fill();
        x.strokeStyle = lc[1]; x.lineWidth = 4; x.stroke();
        x.fillStyle = lc[1]; x.beginPath(); x.arc(W / 2 - tw / 2 + 30, ty - 11, 10, 0, 7); x.fill();
        x.fillStyle = "#7d7b8c"; x.fillText(lt, W / 2 + 14, ty);
        x.font = '400 22px "Zen Maru Gothic", sans-serif'; x.fillStyle = "#9a99a8";
        x.fillText(`${p.cap} · ${p.cr}`.slice(0, 80), W / 2, 1262);
        x.textAlign = "left"; x.fillText("unofficial ILLIT fan site", 48, 1316);
        x.textAlign = "right"; x.fillStyle = "#c39cff"; x.font = 'italic 40px "Instrument Serif", serif'; x.fillText("mikey0000 ♡", W - 48, 1318);
        return new Promise(ok => cv.toBlob(ok, "image/png"));
      };
      const saveCard = async share => {
        if (!last) return;
        const btns = res.querySelectorAll(".g-act button"); btns.forEach(b => b.disabled = true);
        try {
          const blob = await fortuneCard(last), name = "illit-dream-fortune.png";
          const file = new File([blob], name, { type: "image/png" });
          if (share && navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: "my ILLIT dream fortune" }).catch(() => 0);
          } else {
            const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
            document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
            toast("✧ fortune card saved");
          }
          stamp("fortune");
        } catch (e) { toast("the card didn't draw, try again ☁"); }
        btns.forEach(b => b.disabled = false);
      };
      const canShareFiles = (() => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File([""], "a.png", { type: "image/png" })] })); } catch (e) { return false; } })();

      $("#gKnob").addEventListener("click", () => {
        if (busy) return; busy = true;
        const p = POOL[Math.random() * POOL.length | 0], f = FORTUNES[Math.random() * FORTUNES.length | 0];
        const c = caps[Math.random() * 5 | 0], lc = LS.colors[Math.random() * 5 | 0];
        gm.classList.remove("open"); gm.classList.add("turn");
        res.hidden = true;
        out.innerHTML = `<button class="g-cap" type="button" style="--c:${c}" aria-label="Open the capsule"><span></span></button>`;
        const done = () => {
          gm.classList.remove("turn", "drop"); gm.classList.add("open");
          const isNew = !got.has(p.src); got.add(p.src); store.set("illitAlbum", [...got]);
          last = { p, f, lc };
          res.innerHTML = `<img src="${th(p.src)}" alt="${esc(p.cap)}" data-src="${p.src}"><div><p class="pixel">dream fortune ✧ ${isNew ? `<span class="g-new">new in your album!</span>` : `<span class="g-dup">already in your album</span>`}</p><p class="g-f">${esc(f)}</p>
            <p class="g-l">lucky colour <b style="--lc:${lc[1]}">${lc[0]}</b></p><p class="g-cap-txt">${esc(p.cap)} · ${esc(p.cr)}</p>
            <p class="g-act"><button class="jelly lilac" type="button" data-save>save my card ↓</button>${canShareFiles ? `<button class="jelly blue" type="button" data-share>share ✧</button>` : ""}</p></div>`;
          res.hidden = false;
          burstAt(res, 18, true, 80); poke(res, 1);
          turns++; store.set("illitCapsules", turns); count(); stamp("capsule");
          renderAlbum(isNew ? p.src : null);
          busy = false;
        };
        setTimeout(() => {
          gm.classList.add("drop");
          const cap = out.querySelector(".g-cap");
          let opened = false;
          const open = () => { if (opened) return; opened = true; cap.classList.add("pop"); setTimeout(done, reduced ? 0 : 380); };
          cap.addEventListener("click", open);
          setTimeout(open, reduced ? 0 : 1300);
        }, reduced ? 0 : 900);
      });
      res.addEventListener("click", e => {
        if (e.target.closest("[data-save]")) return saveCard(false);
        if (e.target.closest("[data-share]")) return saveCard(true);
        if (e.target.matches("img")) { const i = PHOTOS.findIndex(q => q.src === e.target.dataset.src); if (i >= 0 && window.openPhoto) window.openPhoto(i); }
      });
    }
  }

  /* ---------- dream road (discography timeline) + dream calendar ----------
     Dates from English Wikipedia (Illit and its release pages); birthdays from Korean Wikipedia member pages, checked December 2026. */
  {
    const MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
    const day = s => { const [d, m, y] = s.split(" "); return new Date(+y, MON[m], +d); };
    const today = (() => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); })();
    const DAY = 864e5, DEBUT = new Date(2024, 2, 25);
    const since = Math.round((today - DEBUT) / DAY) + 1;

    const road = $("#roadList");
    if (road) {
      const ERA = {
        "super-real-me": p => p.tag === "srm", "ill-like-you": p => p.tag === "ily", bomb: p => p.tag === "bomb",
        mamihlapinatapai: p => p.tag === "mami", "break-even": p => p.tag === "be",
        "toki-yo-tomare": p => p.tag === "jp" && /Toki/.test(p.cap), "i-got-your-back": p => p.tag === "jp" && /I Got Your Back/.test(p.cap)
      };
      const LIST = [...ALBUMS, ...JP_SINGLES].map(a => ({ ...a, d: day(a.date) })).sort((a, b) => a.d - b.d);
      $("#roadDays").textContent = `day ${since.toLocaleString()} together ♡`;
      road.innerHTML = LIST.map((a, i) => {
        const pics = PHOTOS.filter(ERA[a.id] || (() => false));
        const pick = pics.length ? [0, 1, 2].map(k => pics[Math.floor(k * pics.length / 3)]).filter((p, k, arr) => arr.indexOf(p) === k) : [];
        const lead = a.tr ? a.tr[a.lead] : a.t;
        return `<li class="rd${i % 2 ? " r" : ""}" style="--ac:${a.ac}">
          <span class="rd-dot" aria-hidden="true"></span>
          <div class="rd-card">
            <img class="rd-cover" src="images/covers/${a.id}.jpg" alt="${esc(a.t)} cover" loading="lazy" decoding="async" width="300" height="300">
            <div class="rd-txt">
              <p class="pixel rd-date">${esc(a.date)}${i === 0 ? " · debut ✧" : ""}</p>
              <h3>${esc(a.t)}</h3>
              <p class="rd-kind">${esc(a.kind)} · lead single <b>♡ ${esc(lead)}</b></p>
              ${pick.length ? `<div class="rd-pics">${pick.map(p => `<button type="button" data-k="${PHOTOS.indexOf(p)}" aria-label="Open photo: ${esc(p.cap)}"><img src="${th(p.src)}" alt="" loading="lazy" decoding="async"></button>`).join("")}</div>` : ""}
              <button class="jelly ${i % 2 ? "blue" : "lilac"} rd-play" type="button" data-al="${a.id}">▶ play in the jukebox</button>
            </div>
          </div>
        </li>`;
      }).join("") + `<li class="rd rd-now" aria-label="Today"><span class="rd-dot" aria-hidden="true"></span><p class="pixel">today · day ${since.toLocaleString()} ☁ the dream continues…</p></li>`;
      road.addEventListener("click", e => {
        const pl = e.target.closest(".rd-play"); if (pl) { jukeboxPick && jukeboxPick(pl.dataset.al, true); return; }
        const ph = e.target.closest("[data-k]"); if (ph && window.openPhoto) window.openPhoto(+ph.dataset.k);
      });
    }

    const cal = $("#calList");
    if (cal) {
      const BD = { yunah: [0, 15], minju: [4, 11], moka: [9, 8], wonhee: [5, 26], iroha: [1, 4] };
      const next = (m, d) => { let t = new Date(today.getFullYear(), m, d); if (t < today) t = new Date(today.getFullYear() + 1, m, d); return t; };
      const fmt = t => t.toLocaleDateString("en-GB", { day: "numeric", month: "long" });
      const ev = MEMBERS.map(m => { const t = next(...BD[m.id]); return { k: m.id, t, left: Math.round((t - today) / DAY), title: `${m.n}'s birthday`, c: m.c, img: `images/members/${m.id}-1.jpg`, who: m.n }; });
      const an = next(2, 25), nth = an.getFullYear() - 2024;
      ev.push({ k: "debut", t: an, left: Math.round((an - today) / DAY), title: `ILLIT's ${nth}${["th", "st", "nd", "rd"][nth % 10 > 3 || (nth % 100 > 10 && nth % 100 < 14) ? 0 : nth % 10]} anniversary`, c: "#f2d36b", img: "images/covers/super-real-me.jpg", who: "ILLIT" });
      ev.sort((a, b) => a.left - b.left);
      const top = ev[0], when = n => n === 0 ? "today! ♡" : n === 1 ? "tomorrow ✧" : `in ${n} days`;
      $("#calNext").innerHTML = `<span class="cal-bub" style="--mc:${top.c}"><img src="${top.img}" alt=""></span>
        <div><p class="pixel">${top.left === 0 ? "it's today ✧" : "next up ✧"}</p><h3>${esc(top.title)}</h3><p class="cal-when"><b>${when(top.left)}</b> · ${fmt(top.t)}</p></div>
        ${top.left ? `<p class="cal-big pixel" aria-hidden="true"><b>${top.left}</b><small>day${top.left > 1 ? "s" : ""}</small></p>` : `<p class="cal-big pixel party" aria-hidden="true">♡</p>`}`;
      $("#calNext").style.setProperty("--mc", top.c);
      cal.innerHTML = ev.slice(1).map(e => `<li style="--mc:${e.c}"><span class="cal-bub"><img src="${e.img}" alt="" loading="lazy"></span><b>${esc(e.title)}</b><span>${fmt(e.t)}</span><em class="pixel">${when(e.left)}</em></li>`).join("");
      $("#calDays").textContent = `ILLIT debuted on 25 March 2024 · today is day ${since.toLocaleString()} ♡`;
      const party = ev.filter(e => e.left === 0);
      if (party.length) {
        const key = "illitParty" + today.toDateString();
        new IntersectionObserver(([en], ob) => { if (en.isIntersecting) { ob.disconnect(); burstAt($("#calNext"), 26, true, 110); } }).observe($("#calNext"));
        if (!store.get(key, false, sessionStorage)) { store.set(key, true, sessionStorage); setTimeout(() => toast(party[0].k === "debut" ? `✧ happy anniversary, ILLIT & GLLIT ♡` : `♡ happy birthday, ${party[0].who}! ♡`), 1800); }
      }
    }
  }

  /* ---------- music box: the winged lightstick twirls to ILLIT's "Magnetic" (official Spotify embed) ---------- */
  {
    const box = $("#mbox"), toy = $("#wind"), aud = $("#aud"), stat = $("#mstat"), spot = $("#mbSp");
    $(".mb-dancer").innerHTML = winged("dancer");
    const TRACK = "spotify:track:1aKvZDoLGkNMxoRYgkckZG";          // Magnetic, SUPER REAL ME (official)
    const BEAT = 60000 / 131;                                          // Magnetic runs at 131 BPM
    let ctrl = null, iframe = null, sp = false, own = false, asked = false, ready = false, pending = null, noteT = 0, lastPos = -1, lastAt = 0;
    const notes = $(".mb-notes");
    const sing = on => {
      clearInterval(noteT);
      if (!on || reduced) return;
      noteT = setInterval(() => {
        if (document.hidden || box.closest(".zz")) return;
        const n = document.createElement("i"); n.textContent = ["♪", "♫", "♡", "✧"][Math.random() * 4 | 0];
        n.style.cssText = `left:${30 + Math.random() * 40}%;--dx:${(Math.random() * 80 - 40).toFixed(0)}px;color:${COLORS[Math.random() * 4 | 0]}`;
        notes.appendChild(n); setTimeout(() => n.remove(), 2600);
      }, 380);
    };
    /* every lightstick on the page pulses on the beat while Magnetic plays */
    const beat = (on, pos = 0) => {
      document.body.classList.toggle("beat", on);
      if (on) document.body.style.setProperty("--beat-delay", `${-(pos % BEAT).toFixed(0)}ms`);
    };
    const show = () => {
      const on = sp || own;
      box.classList.toggle("on", on); toy.setAttribute("aria-pressed", String(on)); sing(on);
      stat.textContent = sp ? "♪ now playing: Magnetic — every lightstick is dancing to the beat" : own ? "♪ now playing your own song" : ctrl || iframe ? "The music box is resting. Tap it to play again." : "Tap the music box to wind it up.";
      if (on) stamp("musicbox");
    };
    const update = e => {
      const d = e.data || {};
      const now = !!d.duration && !d.isPaused && d.position < d.duration;
      if (now !== sp) { sp = now; if (sp) { own = false; aud.pause(); } show(); beat(sp, d.position || 0); lastPos = d.position; lastAt = performance.now(); return; }
      /* re-sync the beat after a seek */
      if (sp && lastPos >= 0 && Math.abs((d.position - lastPos) - (performance.now() - lastAt)) > 900) beat(true, d.position);
      lastPos = d.position; lastAt = performance.now();
    };
    const fallback = () => {
      if (ctrl || iframe) return;
      iframe = document.createElement("iframe");
      Object.assign(iframe, { title: "Magnetic by ILLIT on Spotify", loading: "lazy", allow: "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" });
      iframe.src = "https://open.spotify.com/embed/track/1aKvZDoLGkNMxoRYgkckZG";
      spot.replaceChildren(iframe); box.classList.add("ready");
      stat.textContent = "Press ▶ in the Spotify player to hear Magnetic.";
    };
    const load = then => {
      if (ready) return then && then();
      if (then) pending = then;
      if (then) stat.textContent = "Winding up the music box…";
      if (asked) return; asked = true;
      withSpotify(API => {
        if (iframe) return;
        const el = document.createElement("div"); spot.replaceChildren(el);
        API.createController(el, { uri: TRACK, width: "100%", height: 80 }, c => {
          ctrl = c; box.classList.add("ready"); c.addListener("playback_update", update);
          c.addListener("ready", () => { ready = true; if (pending) { const f = pending; pending = null; f(); } });
        });
      }, fallback);
      setTimeout(() => { if (!ctrl) fallback(); }, 7000);
    };
    const tryPlay = () => {
      ctrl.play();
      setTimeout(() => { if (!sp) stat.textContent = "Press ▶ in the Spotify player to start Magnetic ♪"; }, 2500);
    };
    toy.addEventListener("click", () => {
      poke(toy, .5);
      if (own) { aud.pause(); own = false; show(); return; }
      if (iframe) { stat.textContent = "Press ▶ in the Spotify player to hear Magnetic."; return; }
      if (!ready) { load(tryPlay); return; }
      if (sp) ctrl.pause(); else tryPlay();
    });
    $("#own").addEventListener("change", async e => {
      const f = e.target.files[0]; if (!f) return;
      if (ctrl && sp) ctrl.pause();
      aud.src = URL.createObjectURL(f);
      try { await aud.play(); own = true; sp = false; beat(false); show(); stat.textContent = "♪ now playing: " + f.name; toast("♪ " + f.name); }
      catch (err) { stat.textContent = "Couldn't play that file."; }
    });
    aud.addEventListener("ended", () => { own = false; show(); });
    new IntersectionObserver(([en], ob) => { if (en.isIntersecting) { load(); ob.disconnect(); } }, { rootMargin: "250px" }).observe(box);
  }
}

/* ================= member page ================= */
if (page === "member") {
  const i = Math.max(0, MEMBERS.findIndex(m => m.id === document.body.dataset.member));
  const m = MEMBERS[i], prev = MEMBERS[(i + 4) % 5], next = MEMBERS[(i + 1) % 5], mine = cardsOf(m.id);
  document.body.style.setProperty("--mc", m.c);
  { const v = new Set(store.get("illitVisited", [])); v.add(m.id); store.set("illitVisited", [...v]); if (v.size >= 5) stamp("members"); }
  $("#member").innerHTML = `<div class="halo-wrap" style="position:relative">
      <div class="ring" aria-hidden="true"></div>
      <span class="wing l" aria-hidden="true">${SVG.wing}</span><span class="wing r" aria-hidden="true">${SVG.wing}</span>
      <div class="halo"><img src="${(mine.find(c => c.concept) || mine[0]).src}" alt="${m.n}"></div>
      <span class="hero-sticker a" aria-hidden="true">${i % 2 ? SVG.moon : SVG.star}</span>
    </div>
    <div>
      <p class="pixel" style="color:var(--soft);margin:0">member ${i + 1} / 5</p>
      <h1>${m.n}<small>${m.ko}${m.ja ? " · " + m.ja : ""}</small></h1>
      <dl class="facts"><dt>From</dt><dd>${m.from}</dd>${m.born ? `<dt>Born</dt><dd>${m.born}</dd>` : ""}<dt>Joined</dt><dd>Through <i>R U Next?</i> (2023)</dd><dt>Debut</dt><dd>25 March 2024, with “Magnetic”</dd><dt>Her colour here</dt><dd><span class="dot"></span>fan pick</dd></dl>
      <ul>${m.hl.map(h => `<li>${esc(h)}</li>`).join("")}</ul>
      <div class="mp-nav"><a class="jelly blue" href="${prev.id}.html">← ${prev.n}</a><a class="jelly" href="${next.id}.html">${next.n} →</a></div>
    </div>`;

  const saved = store.get("illitHolder", "");
  holder = makeHolder($("#holderMount"), saved.startsWith(m.id + "-") && CARD[saved] ? saved : mine[1 % mine.length].id,
    c => $$("#fan .pc-mini").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.id === c.id))));
  $("#fan").innerHTML = mine.map((c, k) => `<button class="pc-mini" type="button" data-id="${c.id}" aria-pressed="${c.id === holder.card.id}" aria-label="Put ${m.n}'s ${esc(c.when)} card in the holder" style="--r:${(((k % 4) - 1.5) * 6).toFixed(1)}deg">${pcHTML(c, collection[c.id] || "normal")}</button>`).join("");
  $("#fan").addEventListener("click", e => { const b = e.target.closest(".pc-mini"); if (b) holder.set(b.dataset.id); });
  $("#closer").addEventListener("click", () => inspect(holder.card.id));

  $("#others").innerHTML = MEMBERS.filter(x => x.id !== m.id).map(x => `<a class="mem" href="${x.id}.html" style="--mc:${x.c}" aria-label="${x.n}'s page"><span class="bubble"><img src="images/members/${x.id}-1.jpg" alt=""></span><b>${x.n}</b></a>`).join("");
  $("#credit").innerHTML = "Photos via Wikimedia Commons: " + mine.filter(c => !c.concept).map(c => `${esc(c.when)}: ${esc(c.by)}, ${c.lic}`).join(" · ") + ". Concept photos © BELIFT LAB, shared for fan use.";
  setTimeout(() => toast(`✧ you're visiting ${m.n}`), 400);
}
}
