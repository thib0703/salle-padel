"use strict";
/* Sac & ravito : sac de tournoi, boisson de l'effort, repas et recettes blender.
   Les données sont dans S.ravito (clé « ravito », synchronisée comme le reste) :
   bags  : { idTournoi: { id de l'objet: true } }   ce qui est dans le sac
   plus  : objets ajoutés   ·   moins : objets retirés de la liste
   meteo : froid | normal | chaud
   drink : boisson en cours   ·   drinks : boissons enregistrées
   no    : aliments à éviter  ·   fav : recettes préférées   ·   mine : recettes perso */
const RV = () => (S.ravito = S.ravito || {});
function saveRavito() { return Store.set("ravito", S.ravito).catch(() => toast("Sauvegarde impossible")); }
const METEO = [["froid", "🥶 Froid"], ["normal", "🌤️ Normal"], ["chaud", "🥵 Chaud"]];
const meteo = () => RV().meteo || "normal";
const chipBtn = (attr, k, label, on) => `<button class="chip ${on ? "ball" : ""}" data-${attr}="${esc(k)}" type="button" aria-pressed="${!!on}" style="border:0;padding:11px 14px">${label}</button>`;
const meteoHtml = () => `<div class="row wrap" style="gap:6px"><span class="small muted" style="width:100%">Il va faire</span>${METEO.map(([k, l]) => chipBtn("meteo", k, l, meteo() === k)).join("")}</div>`;

/* ------------------------------------------------------------------ SAC */
// [id, nom, rayon, options]  t : tournoi seulement   w : seulement par ce temps
const RAYONS = ["🎾 Jeu", "👕 Vêtements", "🍌 Ravito", "🩹 Soins", "📱 Infos"];
const SAC = [
  ["raq1", "Raquette principale", 0], ["raq2", "Raquette de secours", 0, { t: 1 }], ["chauss", "Chaussures de padel", 0],
  ["grip", "2 surgrips neufs", 0], ["balles", "Tube de balles pour l'échauffement", 0],
  ["tshirt", "T-shirts de rechange", 1], ["short", "Short de rechange", 1, { t: 1 }], ["chaussettes", "Chaussettes de rechange", 1],
  ["sweat", "Sweat ou veste entre les matchs", 1], ["coupevent", "Couche chaude, bonnet, gants pour l'attente", 1, { w: "froid" }],
  ["serviette", "Serviette et poignets éponge", 1], ["casquette", "Casquette et lunettes de soleil", 1, { w: "chaud" }], ["douche", "Affaires de douche et claquettes", 1, { t: 1 }],
  ["boisson", "Ta boisson de l'effort", 2], ["eau", "Une bouteille d'eau à part", 2], ["fruits", "Bananes et compotes à boire", 2, { t: 1 }],
  ["barres", "Pain d'épices ou barres de céréales", 2, { t: 1 }], ["repas", "Sandwich, riz ou pâtes froides", 2, { t: 1 }],
  ["shaker", "Shake de récup", 2, { t: 1 }], ["glace", "Sac isotherme et pains de glace", 2, { t: 1 }],
  ["elast", "Élastique léger pour l'échauffement", 3], ["pans", "Pansements anti-ampoules et strap", 3], ["solaire", "Crème solaire", 3, { w: "chaud" }],
  ["tel", "Téléphone chargé et batterie", 4], ["licence", "Numéro de licence et pièce d'identité", 4, { t: 1 }], ["adresse", "Adresse du club et heure de convocation", 4, { t: 1 }], ["paie", "De quoi payer l'inscription", 4, { t: 1 }]
];
let sacSel = null, sacEdit = false;
const nextTours = () => (S.comp?.upcoming || []).filter(t => t.date >= isoDate(new Date())).sort((a, b) => a.date.localeCompare(b.date));
// Le sac « match » est propre à chaque jour : il se vide tout seul le lendemain
const bagId = t => t ? t.id : "m-" + isoDate(new Date());
const bagOf = t => (RV().bags || {})[bagId(t)] || {};
function sacItems(t) {
  const m = meteo(), rk = S.extras?.rackets || [], main = rk.find(r => r.main), spare = rk.find(r => !r.main);
  const list = SAC.filter(([, , , o = {}]) => (t || !o.t) && (!o.w || o.w === m)).map(([id, n, r]) => ({ id, n, r }));
  for (const i of list) {
    if (i.id === "raq1" && main) i.s = main.name;
    if (i.id === "raq2" && spare) i.s = spare.name;
    if (i.id === "tshirt") i.n = (t ? (m === "chaud" ? 4 : 3) : 1) + (t ? " t-shirts" : " t-shirt") + " de rechange";
    if (i.id === "chaussettes") i.n = t ? "2 paires de chaussettes" : "Chaussettes de rechange";
    if (i.id === "boisson") { i.s = drinkLine(); i.go = 1; }
    if (i.id === "adresse" && t) i.s = [t.name, t.time && "début " + t.time.replace(":", "h")].filter(Boolean).join(" · ");
    if (i.id === "licence" && t?.partner) i.s = "Celle de " + t.partner + " aussi";
  }
  return [...list, ...(RV().plus || []).filter(p => t || !p.t)].filter(i => !(RV().moins || []).includes(i.id));
}
function sacCount(t) { const b = bagOf(t), l = sacItems(t); return { n: l.filter(i => b[i.id]).length, tot: l.length }; }
function setBag(t, id, on) {
  const r = RV(), k = bagId(t); r.bags = r.bags || {};
  const b = { ...(r.bags[k] || {}) }; if (on) b[id] = true; else delete b[id]; r.bags[k] = b;
  // Sacs des tournois terminés et des jours passés : on fait le ménage
  const keep = new Set([k, bagId(null), ...(S.comp?.upcoming || []).map(x => x.id)]);
  for (const x of Object.keys(r.bags)) if (!keep.has(x)) delete r.bags[x];
  syncReminders(); return saveRavito();
}
const dansJ = iso => { const d = Math.round((parseISO(iso) - parseISO(isoDate(new Date()))) / DAY); return d === 0 ? "aujourd'hui" : d === 1 ? "demain" : "dans " + d + " jours"; };
function selTour() { const l = nextTours(); return sacSel === "match" ? null : l.find(t => t.id === sacSel) || l[0] || null; }
function sacHtml() {
  const l = nextTours().slice(0, 4), t = selTour(), b = bagOf(t), items = sacItems(t), c = sacCount(t), full = c.tot > 0 && c.n === c.tot;
  return `<div class="row wrap" style="gap:6px">${l.map(x => chipBtn("sac", x.id, `🏆 ${esc(x.cat)} · ${frDate(parseISO(x.date))}`, t === x)).join("")}${chipBtn("sac", "match", "Match ou entraînement", !t)}</div>
    ${l.length ? "" : `<p class="small muted" style="margin:0">Aucun tournoi prévu. Ajoute-le dans <a href="#competition" style="color:var(--ball)">Compét</a> et son sac apparaît ici.</p>`}
    <section class="week-head"><div class="eyebrow">${t ? "Tournoi " + dansJ(t.date) : "Match ou entraînement"}</div>
      <div class="row" style="align-items:baseline;gap:8px;margin-top:6px"><span class="big num">${c.n}</span><span class="muted">/ ${c.tot} dans le sac</span></div>
      <div class="meter" style="margin-top:12px"><i style="width:${c.tot ? c.n / c.tot * 100 : 0}%"></i></div>
      ${full ? `<p style="margin:10px 0 0;color:var(--good);font-weight:700">Sac prêt. Tu peux dormir tranquille.</p>` : ""}</section>
    ${meteoHtml()}
    ${RAYONS.map((r, i) => { const its = items.filter(x => x.r === i); return its.length ? `<div class="stack" style="gap:6px"><div class="row between"><h3>${r}</h3><span class="small muted num">${its.filter(x => b[x.id]).length}/${its.length}</span></div>
      <div class="ex" style="padding:2px 14px">${its.map(x => sacEdit
        ? `<div class="goal" style="grid-template-columns:1fr auto"><span>${esc(x.n)}</span><button class="btn sm danger" data-rm="${esc(x.id)}" type="button" aria-label="Retirer ${esc(x.n)}">Retirer</button></div>`
        : `<div class="rvi"><button class="goal ${b[x.id] ? "on" : ""}" data-it="${esc(x.id)}" type="button" aria-pressed="${!!b[x.id]}"><span class="box">✓</span><span>${esc(x.n)}${x.s ? `<span class="small muted" style="display:block">${esc(x.s)}</span>` : ""}</span></button>${x.go ? `<a class="btn sm ghost" href="#ravito-boisson">Doser</a>` : ""}</div>`).join("")}</div></div>` : ""; }).join("")}
    <div class="row"><button class="btn" id="sac-add" type="button" style="flex:1">+ Ajouter</button><button class="btn ghost" id="sac-edit" type="button" style="flex:1">${sacEdit ? "Terminé" : "Modifier la liste"}</button></div>
    ${sacEdit && (RV().moins || []).length ? `<button class="btn ghost block" id="sac-reset" type="button">Remettre les objets retirés</button>` : ""}
    ${c.n && !sacEdit ? `<button class="btn ghost block" id="sac-zero" type="button">Tout décocher</button>` : ""}`;
}
function bindSac() {
  const t = selTour(), on = (s, f) => { const e = $(s); if (e) e.onclick = f; };
  app.querySelectorAll("[data-sac]").forEach(b => b.onclick = () => { sacSel = b.dataset.sac; renderRavito("sac"); });
  app.querySelectorAll("[data-it]").forEach(b => b.onclick = () => { const k = b.dataset.it; setBag(t, k, !bagOf(t)[k]); renderRavito("sac"); });
  app.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => { const r = RV(), k = b.dataset.rm;
    if ((r.plus || []).some(p => p.id === k)) r.plus = r.plus.filter(p => p.id !== k); else r.moins = [...(r.moins || []), k];
    saveRavito(); renderRavito("sac"); });
  on("#sac-edit", () => { sacEdit = !sacEdit; renderRavito("sac"); });
  on("#sac-reset", () => { RV().moins = []; saveRavito(); renderRavito("sac"); });
  on("#sac-zero", () => { RV().bags[bagId(t)] = {}; saveRavito(); syncReminders(); renderRavito("sac"); });
  on("#sac-add", () => openSheet(`<h2>Ajouter au sac</h2><label class="fld">Objet${inp("sa-n", "ex. Genouillère, enceinte…")}</label>
    <label class="fld">Rayon<select id="sa-r">${RAYONS.map((r, i) => `<option value="${i}">${r}</option>`).join("")}</select></label>
    <label class="toggle" style="padding:10px 14px"><b>Seulement pour les tournois</b><input id="sa-t" type="checkbox" style="width:24px;height:24px"></label>`, async () => {
    const n = $("#sa-n").value.trim(); if (!n) { toast("Écris le nom de l'objet"); return false; }
    RV().plus = [...(RV().plus || []), { id: "p" + Date.now(), n, r: +$("#sa-r").value, t: $("#sa-t").checked ? 1 : 0 }]; await saveRavito(); toast("Ajouté à tous tes prochains sacs");
  }, () => renderRavito("sac")));
}

/* ------------------------------------------------------------------ BOISSON */
// c : grammes de glucides par g ou ml   ·   liq : prend de la place dans la bouteille
const DOSES = {
  sucre: { n: "Sucre", u: "g", st: 5, c: 1, max: 250 }, sel: { n: "Sel", u: "g", st: .1, c: 0, max: 6 },
  pulco: { n: "Pulco citron", u: "ml", st: 5, c: .016, max: 200, liq: 1 },
  miel: { n: "Miel", u: "g", st: 5, c: .8, max: 200, add: 30 }, sirop: { n: "Sirop", u: "ml", st: 5, c: .8, max: 200, add: 40, liq: 1 },
  raisin: { n: "Jus de raisin", u: "ml", st: 50, c: .16, max: 1000, add: 300, liq: 1 }, pomme: { n: "Jus de pomme", u: "ml", st: 50, c: .11, max: 1000, add: 300, liq: 1 },
  malto: { n: "Maltodextrine", u: "g", st: 5, c: .95, max: 200, add: 40 }
};
const VOLS = [.5, .75, 1, 1.5, 2];
// Repères par litre : [glucides g, sel g]
const CIBLE = { tournoi: { froid: [70, 1.2], normal: [60, 1.3], chaud: [40, 1.7] }, match: { froid: [50, 1.2], normal: [40, 1.2], chaud: [30, 1.5] } };
const carbs = (d, skip) => Object.entries(d.q).reduce((s, [k, v]) => s + (k === skip ? 0 : v * DOSES[k].c), 0);
const roundTo = (v, st) => Math.round(Math.round(v / st) * st * 10) / 10;
function dose(d) {
  const [g, s] = CIBLE[d.pour][meteo()];
  delete d.ref; d.q.sucre = Math.max(0, roundTo(g * d.vol - carbs(d, "sucre"), 5)); d.q.sel = roundTo(s * d.vol, .1); return d;
}
const drink = () => (RV().drink = RV().drink || dose({ vol: 1.5, pour: "tournoi", q: { sucre: 0, sel: 0, pulco: 40 } }));
const volTxt = v => fmt(v) + " L";
function drinkLine() { const d = drink(); return volTxt(d.vol) + " · " + Object.entries(d.q).filter(x => x[1] > 0).map(([k, v]) => fmt(v) + " " + DOSES[k].u + " " + (k === "sucre" || k === "sel" ? "de " : "") + DOSES[k].n.toLowerCase()).join(", "); }
function mesure(k, v) {
  const frac = x => { let n = Math.floor(x), b = [[0, ""], [.25, "¼"], [.33, "⅓"], [.5, "½"], [.67, "⅔"], [.75, "¾"], [1, ""]].sort((p, q) => Math.abs(p[0] - x + n) - Math.abs(q[0] - x + n))[0]; if (b[0] === 1) n++; return [n || "", b[1]].filter(Boolean).join(" ") || "une pincée"; };
  if (!v) return "";
  const cu = (x, w) => { const f = frac(x); return f === "une pincée" ? f : "≈ " + f + " " + w; };
  if (k === "sucre") return cu(v / 15, "c. à soupe") + " ou " + Math.round(v / 6) + " morceaux";
  if (k === "sel") return cu(v / 5, "c. à café rase");
  if (k === "miel") return cu(v / 20, "c. à soupe");
  if (DOSES[k].liq) return v < 100 ? cu(v / 15, "c. à soupe") : "≈ " + fmt(v / 10) + " cl";
  return "";
}
function avis(d) {
  const g = carbs(d) / d.vol, s = d.q.sel / d.vol, [cg, cs] = CIBLE[d.pour][meteo()];
  const G = g > 80 ? ["warn", "Trop sucrée : elle risque de peser sur l'estomac"] : g > cg + 15 ? ["warn", meteo() === "chaud" ? "Un peu trop sucrée pour la chaleur" : "Plus sucrée que le repère"] : g < cg - 15 ? ["warn", "Peu de sucre : complète avec une banane ou une compote"] : ["good", "Sucre bien dosé"];
  const L = s > 2.5 ? ["warn", "Trop salée : baisse le sel"] : s > cs + .6 ? ["warn", "Plus salée que le repère"] : s < cs - .4 ? ["warn", "Peu de sel" + (meteo() === "chaud" ? ", alors que tu vas transpirer" : "")] : ["good", "Sel bien dosé"];
  return { g, s, G, L };
}
function jauge(v, max, lo, hi, col) { return `<div class="rvj"><span style="left:${lo / max * 100}%;width:${(hi - lo) / max * 100}%"></span><i style="left:${Math.min(98, v / max * 100)}%;background:var(--${col})"></i></div>`; }
function boissonHtml() {
  const d = drink(), a = avis(d), [cg, cs] = CIBLE[d.pour][meteo()], liq = Object.entries(d.q).reduce((s, [k, v]) => s + (DOSES[k].liq ? v : 0), 0);
  const reste = Object.keys(DOSES).filter(k => !(k in d.q)), sec = ["sucre", "miel", "malto", "sel"].filter(k => d.q[k] > 0).map(k => DOSES[k].n.toLowerCase());
  const l2 = Object.keys(d.q).filter(k => DOSES[k].liq && d.q[k] > 0).map(k => k === "pulco" ? "Pulco" : DOSES[k].n.toLowerCase());
  return `<section class="week-head"><div class="eyebrow">Ta boisson</div>
      <div class="row" style="align-items:baseline;gap:8px;margin-top:6px"><span class="big num">${fmt(d.vol)}</span><span class="muted">litre${d.vol >= 2 ? "s" : ""}</span></div>
      <div class="row wrap" style="gap:6px;margin-top:12px">${VOLS.map(v => chipBtn("vol", v, volTxt(v), v === d.vol)).join("")}</div></section>
    <div class="row wrap" style="gap:6px"><span class="small muted" style="width:100%">C'est pour</span>${chipBtn("pour", "tournoi", "Un tournoi", d.pour === "tournoi")}${chipBtn("pour", "match", "Un match d'1 h 30", d.pour === "match")}</div>
    ${meteoHtml()}
    <div class="ex" style="padding:4px 14px">${Object.keys(DOSES).filter(k => k in d.q).map(k => { const x = DOSES[k]; return `<div class="rvd"><span><b>${x.n}</b><span class="small muted" style="display:block">${mesure(k, d.q[k])}</span>${"add" in x ? `<button class="rvx" data-off="${k}" type="button">Retirer</button>` : ""}</span>
        <button class="btn" data-q="${k}" data-s="-1" type="button" aria-label="Moins de ${x.n}">−</button><b class="num rvq">${fmt(d.q[k])}<small> ${x.u}</small></b><button class="btn" data-q="${k}" data-s="1" type="button" aria-label="Plus de ${x.n}">+</button></div>`; }).join("")}
      <div class="rvd" style="grid-template-columns:1fr auto"><span><b>Eau</b><span class="small muted" style="display:block">Complète jusqu'à ${volTxt(d.vol)}</span></span><b class="num rvq">≈ ${fmt(Math.max(0, Math.round((d.vol * 1000 - liq) / 50) * 50 / 1000))}<small> L</small></b></div></div>
    ${reste.length ? `<div class="row wrap" style="gap:6px"><span class="small muted" style="width:100%">Ajouter</span>${reste.map(k => chipBtn("addq", k, "+ " + DOSES[k].n, false)).join("")}</div>` : ""}
    <div class="ex" style="padding:14px;display:grid;gap:14px">
      <div><div class="row between"><b>Sucre</b><span class="num">${Math.round(a.g)} g / L</span></div>${jauge(a.g, 110, cg - 15, Math.min(80, cg + 15), a.G[0])}<span class="small" style="color:var(--${a.G[0]});font-weight:600">${a.G[1]}</span></div>
      <div><div class="row between"><b>Sel</b><span class="num">${fmt(Math.round(a.s * 10) / 10)} g / L</span></div>${jauge(a.s, 3.2, cs - .4, cs + .6, a.L[0])}<span class="small" style="color:var(--${a.L[0]});font-weight:600">${a.L[1]}</span></div>
      <button class="btn" id="dr-dose" type="button">Doser pour moi</button></div>
    <h2>Préparation</h2>
    <ol class="steps">${sec.length ? `<li><span>Verse ${sec.join(", ").replace(/, ([^,]*)$/, " et $1")} dans la bouteille avec un fond d'eau tiède, puis secoue jusqu'à ce que tout soit dissous.</span></li>` : ""}${l2.length ? `<li><span>Ajoute ${l2.map(x => "le " + x).join(", ").replace(/, ([^,]*)$/, " et $1")}.</span></li>` : ""}<li><span>Complète avec de l'eau froide jusqu'à ${volTxt(d.vol)}, secoue et mets au frigo.</span></li><li><span>Pendant le match, quelques gorgées à chaque changement de côté. Garde une bouteille d'eau à part.</span></li></ol>
    <div class="row"><button class="btn primary" id="dr-ok" type="button" style="flex:1">C'est prêt, dans le sac</button><button class="btn" id="dr-save" type="button" style="flex:1">Enregistrer</button></div>
    ${(RV().drinks || []).length ? `<h2>Mes boissons</h2>${RV().drinks.map(x => `<div class="ex" style="padding:12px 14px;display:grid;gap:8px"><div><h3>${esc(x.name)}</h3><div class="small muted">${esc(x.line)}</div></div><div class="row"><button class="btn sm" data-load="${x.id}" type="button">Reprendre</button><button class="btn sm ghost" data-deld="${x.id}" type="button">Supprimer</button></div></div>`).join("")}` : ""}
    <p class="small muted" style="margin:0">Pèse le sel si tu peux : une cuillère trompe vite. Teste ta recette à l'entraînement avant un tournoi. Si un médecin surveille ton sel ou ton sucre, vois avec lui. « Pulco citron » est ici le citron à diluer, pas la citronnade déjà sucrée.</p>`;
}
function bindBoisson() {
  const d = drink(), up = () => { saveRavito(); renderRavito("boisson"); }, each = (a, f) => app.querySelectorAll(`[data-${a}]`).forEach(b => b.onclick = () => f(b.dataset[a], b));
  each("vol", v => { // On repart toujours de la dernière recette réglée à la main, pour ne pas cumuler les arrondis
    const ref = d.ref || { vol: d.vol, q: { ...d.q } }, k = +v / ref.vol;
    for (const x in ref.q) d.q[x] = Math.min(DOSES[x].max, roundTo(ref.q[x] * k, x === "sel" ? .1 : 5)); d.vol = +v; d.ref = ref; up(); });
  each("pour", v => { d.pour = v; dose(d); up(); });
  each("q", (k, b) => { const x = DOSES[k]; delete d.ref; d.q[k] = Math.max(0, Math.min(x.max, roundTo(d.q[k] + b.dataset.s * x.st, x.st))); up(); });
  each("addq", k => { d.q[k] = DOSES[k].add; dose(d); toast("Sucre recalculé"); up(); });
  each("off", k => { delete d.q[k]; dose(d); toast("Sucre recalculé"); up(); });
  each("load", id => { const x = RV().drinks.find(y => y.id === id); RV().drink = JSON.parse(JSON.stringify(x.d)); up(); window.scrollTo(0, 0); toast(x.name + " reprise"); });
  each("deld", id => { RV().drinks = RV().drinks.filter(y => y.id !== id); up(); });
  $("#dr-dose").onclick = () => { dose(d); up(); toast("Dosé pour " + (d.pour === "tournoi" ? "un tournoi" : "un match")); };
  $("#dr-ok").onclick = () => { const t = d.pour === "tournoi" ? selTour() : null; setBag(t, "boisson", true); toast("Boisson cochée dans ton sac"); };
  $("#dr-save").onclick = () => openSheet(`<h2>Enregistrer la boisson</h2><p class="small muted" style="margin:0">${esc(drinkLine())}</p><label class="fld">Nom${inp("dr-n", "ex. Citron spécial chaleur")}</label>`, async () => {
    const name = $("#dr-n").value.trim(); if (!name) { toast("Donne-lui un nom"); return false; }
    RV().drinks = [...(RV().drinks || []), { id: "d" + Date.now(), name, line: drinkLine(), d: JSON.parse(JSON.stringify(d)) }]; await saveRavito(); toast("Boisson enregistrée");
  }, () => renderRavito("boisson"));
}

/* ------------------------------------------------------------------ MANGER */
const JOURS = [["veille", "Veille de tournoi"], ["tournoi", "Tournoi"], ["match", "Match"], ["salle", "Salle"], ["repos", "Repos"]];
// [décalage en minutes avant le début (ou null), quand, quoi, moment de recette]
const REPAS = {
  veille: [[null, "Midi et soir", "Des féculents à chaque repas : pâtes, riz ou pommes de terre, avec du poulet, du poisson ou des œufs."], [null, "Ce soir", "Rien de nouveau, de très gras ou de très épicé, et pas d'alcool."], [null, "Avant de dormir", "Prépare ta boisson, mets-la au frigo et boucle ton sac."]],
  tournoi: [[180, "3 h avant", "Un vrai repas facile à digérer : pain, riz ou avoine, un yaourt ou des œufs, un fruit. Peu de gras.", "avant"], [60, "1 h avant", "Une banane, une compote ou un smoothie léger.", "juste"], [0, "Pendant", "Quelques gorgées de ta boisson à chaque changement de côté."],
    [null, "Moins d'1 h entre deux matchs", "Compote, banane ou pain d'épices, et ta boisson.", "juste"], [null, "Plus de 2 h entre deux matchs", "Un sandwich au jambon ou au poulet, ou du riz ou des pâtes froides."], [null, "Dans l'heure après le dernier match", "Un shake de récup, puis un vrai repas.", "recup"]],
  match: [[120, "2 h avant", "Un repas léger ou une collation : tartines, fruit, yaourt.", "avant"], [45, "45 min avant", "Une banane si tu as faim.", "juste"], [0, "Pendant", "De l'eau, ou ta boisson si ça dure plus d'1 h."], [null, "Après", "Un shake, ou directement un repas avec féculents et protéines.", "recup"]],
  salle: [[null, "1 à 2 h avant", "Une collation : banane, tartine ou smoothie.", "avant"], [null, "Pendant", "De l'eau suffit."], [null, "Après", "Un shake de récup si le repas est loin, sinon un repas complet.", "recup"]],
  repos: [[null, "À chaque repas", "Une source de protéines (œufs, poisson, viande, légumineuses) et des légumes."], [null, "Féculents", "Selon ta faim, sans les supprimer : ils rechargent tes muscles."], [null, "Boisson", "De l'eau. Garde la boisson sucrée pour le terrain."]]
};
const MOMENTS = [["avant", "2 à 3 h avant"], ["juste", "Juste avant"], ["recup", "Récup"], ["repos", "Repos et veille"]];
const ALIM = { banane: "Banane", avoine: "Flocons d'avoine", lait: "Lait", skyr: "Skyr ou fromage blanc", rouges: "Fruits rouges surgelés", mangue: "Mangue", orange: "Jus d'orange", pomme: "Pomme", dattes: "Dattes", cacao: "Cacao", cacah: "Beurre de cacahuète", whey: "Whey", epinard: "Épinards" };
const REMPL = { lait: "Boisson d'avoine ou de soja", skyr: "Yaourt au soja" };
// i : [aliment ou "", quantité, unité, nom si pas dans ALIM, facultatif]
const RECETTES = [
  { id: "matin", m: "avant", n: "Petit-déj de tournoi", why: "Il tient au ventre sans peser.", i: [["banane", 1, ""], ["avoine", 50, "g"], ["lait", 250, "ml"], ["", 1, "c. à café", "Miel"], ["", 1, "pincée", "Sel"]], how: "Mixe d'abord l'avoine seule 20 s, ajoute le reste et mixe 45 s." },
  { id: "choco", m: "avant", n: "Banane, cacao, avoine", why: "Le goût d'un dessert, l'énergie d'un repas léger.", i: [["banane", 1, ""], ["avoine", 40, "g"], ["lait", 250, "ml"], ["cacao", 1, "c. à café"]], how: "Tout dans le blender, 45 s. Laisse reposer 5 min : l'avoine épaissit." },
  { id: "mangue", m: "avant", n: "Mangue, orange, avoine", why: "Sans lait, plus digeste si ton ventre se noue avant de jouer.", i: [["mangue", 150, "g"], ["avoine", 40, "g"], ["orange", 150, "ml"], ["", 100, "ml", "Eau"]], how: "Mixe l'avoine seule, puis tout le reste 45 s." },
  { id: "express", m: "juste", n: "Banane orange express", why: "Du sucre rapide, très peu de gras et de fibres.", i: [["banane", 1, ""], ["orange", 200, "ml"], ["", 100, "ml", "Eau"], ["", 1, "pincée", "Sel"]], how: "Mixe 30 s. Bois-le par petites gorgées." },
  { id: "dattes", m: "juste", n: "Dattes, pomme, gingembre", why: "Petit volume, facile à emporter entre deux matchs.", i: [["dattes", 2, ""], ["", 200, "ml", "Jus de pomme"], ["", 100, "ml", "Eau"], ["", 1, "pincée", "Gingembre"]], how: "Retire les noyaux, laisse tremper les dattes 5 min, puis mixe 1 min." },
  { id: "compote", m: "juste", n: "Gourde entre deux matchs", why: "Liquide et douce : elle passe même sans faim.", i: [["", 100, "g", "Compote de pomme"], ["banane", .5, ""], ["", 200, "ml", "Eau"], ["", 1, "c. à café", "Miel"]], how: "Mixe 30 s et garde au frais jusqu'au dernier moment." },
  { id: "rchoco", m: "recup", n: "Récup choco banane", why: "Des glucides et des protéines dans l'heure qui suit.", i: [["lait", 300, "ml"], ["banane", 1, ""], ["cacao", 1, "c. à soupe"], ["", 1, "c. à café", "Miel"], ["whey", 1, "dose", "", 1]], how: "Mixe 30 s. Tu peux y mettre ta créatine du jour." },
  { id: "rrouge", m: "recup", n: "Fruits rouges et skyr", why: "Frais et acidulé, parfait après un match au chaud.", i: [["skyr", 200, "g"], ["rouges", 150, "g"], ["banane", 1, ""], ["lait", 100, "ml"], ["", 1, "c. à café", "Miel"]], how: "Lait au fond, fruits par-dessus, mixe 1 min." },
  { id: "rcacah", m: "recup", n: "Cacahuète après la salle", why: "Plus costaud : à garder pour les séances de muscu.", i: [["lait", 300, "ml"], ["banane", 1, ""], ["cacah", 1, "c. à soupe"], ["avoine", 30, "g"], ["whey", 1, "dose", "", 1]], how: "Mixe l'avoine seule, puis tout le reste 45 s." },
  { id: "vert", m: "repos", n: "Vert léger", why: "Une façon simple d'ajouter des légumes un jour calme.", i: [["epinard", 1, "poignée"], ["pomme", 1, ""], ["skyr", 150, "g"], ["", 150, "ml", "Eau"]], how: "Épinards et eau d'abord, 30 s, puis le reste 45 s." },
  { id: "baies", m: "repos", n: "Bol de fruits rouges", why: "Une collation rassasiante, à manger à la cuillère.", i: [["rouges", 150, "g"], ["skyr", 150, "g"], ["lait", 80, "ml"], ["", 1, "c. à café", "Graines de chia"]], how: "Mixe 45 s. Moins de lait pour une texture de glace." },
  { id: "soir", m: "repos", n: "Banane cannelle du soir", why: "Pour la veille : doux, avec un supplément de glucides.", i: [["banane", 1, ""], ["lait", 250, "ml"], ["avoine", 30, "g"], ["", 1, "pincée", "Cannelle"], ["", 1, "c. à café", "Miel"]], how: "Mixe 45 s. Tu peux le faire tiédir." }
];
let mJour = null, mMom = null, mPort = 1;
// Situation d'aujourd'hui : jour conseillé, heure de début et moment de recette
function situation() {
  const today = isoDate(new Date()), pad = padelOn(today), now = new Date().getHours() * 60 + new Date().getMinutes();
  const ev = pad.find(p => p.type === "tournoi") || pad[0];
  if (ev) {
    const jour = ev.type === "tournoi" ? "tournoi" : "match", st = ev.time ? hmMin(ev.time) : null;
    const left = st == null ? 999 : st - now;
    return { jour, st, mom: left > 90 ? "avant" : left > -(+ev.dur || 90) ? "juste" : "recup" };
  }
  if (padelOn(plusDays(today, 1)).some(p => p.type === "tournoi")) return { jour: "veille", st: null, mom: "repos" };
  if (S.logs.some(l => isGym(l.session) && isoDate(new Date(l.date)) === today)) return { jour: "salle", st: null, mom: "recup" };
  return dayKind(today) === "actif" ? { jour: "salle", st: null, mom: "avant" } : { jour: "repos", st: null, mom: "repos" };
}
function startOf(j, sit) {
  if (j === sit.jour) return sit.st;
  if (j === "tournoi") { const t = nextTours()[0]; return t?.time ? hmMin(t.time) : null; }
  return null;
}
const hh = m => { m = (m + 1440) % 1440; return Math.floor(m / 60) + "h" + String(m % 60).padStart(2, "0"); };
const recOk = r => (r.i || []).every(([k, , , , o]) => !k || o || !(RV().no || []).includes(k) || REMPL[k]);
function qte(q, u) { const v = q * mPort, n = Math.floor(v), t = v - n === .5 ? (n ? n + " " : "") + "½" : fmt(v); return t + (u ? " " + (v > 1 && /^(pincée|poignée|dose)$/.test(u) ? u + "s" : u) : ""); }
function recHtml(r, open) {
  const no = RV().no || [], fav = (RV().fav || []).includes(r.id);
  const ing = r.i ? r.i.filter(([k, , , , o]) => !(o && no.includes(k))).map(([k, q, u, n, o]) => `<li>${esc(k ? (no.includes(k) ? REMPL[k] : ALIM[k]) : n)} : <b class="num">${qte(q, u)}</b>${o ? ` <span class="muted">(facultatif)</span>` : ""}</li>`).join("") : (r.txt || "").split("\n").filter(Boolean).map(l => `<li>${esc(l)}</li>`).join("");
  return `<details class="ex rvr" data-r="${r.id}" ${open ? "open" : ""}><summary><span><b>${esc(r.n)}</b>${r.why ? `<span class="small muted" style="display:block">${esc(r.why)}</span>` : `<span class="small muted" style="display:block">Ta recette</span>`}</span><span aria-hidden="true">${fav ? "★" : "+"}</span></summary>
    <div class="how-body"><ul>${ing}</ul>${r.how ? `<div>${esc(r.how)}</div>` : ""}
    <div class="row"><button class="btn sm ghost" data-fav="${r.id}" type="button">${fav ? "★ Favori" : "☆ Mettre en favori"}</button>${r.i ? "" : `<button class="btn sm danger" data-delr="${r.id}" type="button">Supprimer</button>`}</div></div></details>`;
}
function mangerHtml() {
  const sit = situation(), j = mJour || sit.jour, mom = mMom || sit.mom, st = startOf(j, sit), fav = RV().fav || [];
  const recs = [...(RV().mine || []), ...RECETTES].filter(r => r.m === mom && recOk(r)).sort((a, b) => fav.includes(b.id) - fav.includes(a.id));
  const cachees = RECETTES.filter(r => r.m === mom && !recOk(r)).length;
  const ligne = ([off, q, txt, m]) => {
    let o = off, lab = q;
    if (off === 180 && st != null && st - 180 < 390) { o = 120; lab = "2 h avant"; txt = "Ça démarre tôt : un petit-déjeuner plus léger, pain, yaourt et banane, ou un smoothie."; }
    return `<div class="rvt"><b class="num">${o != null && st != null ? hh(st - o) : ""}</b><span><b>${lab}</b><span style="display:block">${txt}</span>${m ? `<button class="rvx" data-goto="${m}" type="button">Voir les recettes</button>` : ""}</span></div>`; };
  return `<div class="row wrap" style="gap:6px">${JOURS.map(([k, l]) => chipBtn("jour", k, l, k === j)).join("")}</div>
    <section class="week-head"><div class="eyebrow">${j === sit.jour ? "Aujourd'hui" : "Pour ce jour-là"}</div><h2 style="margin-top:6px;font-size:28px">${JOURS.find(x => x[0] === j)[1]}${st != null ? " à " + hh(st) : ""}</h2>
      <div class="${st != null ? "" : "rvn"}" style="margin-top:6px">${REPAS[j].map(ligne).join("")}</div></section>
    <div class="row between" id="blender" style="margin-top:6px;scroll-margin-top:16px"><h2>Recettes blender</h2><div class="mseg-row">${[1, 2].map(n => `<button class="mseg ${mPort === n ? "on" : ""}" data-port="${n}" type="button" aria-label="Pour ${n}" style="width:44px;height:44px">×${n}</button>`).join("")}</div></div>
    <div class="row wrap" style="gap:6px">${MOMENTS.map(([k, l]) => chipBtn("mom", k, l, k === mom)).join("")}</div>
    ${recs.map((r, i) => recHtml(r, i === 0)).join("") || `<p class="muted" style="margin:0">Rien ici sans ces aliments. Réactives-en un, ou ajoute ta recette.</p>`}
    ${cachees && recs.length ? `<p class="small muted" style="margin:0">${cachees} recette${cachees > 1 ? "s" : ""} masquée${cachees > 1 ? "s" : ""} à cause d'un aliment à éviter.</p>` : ""}
    <button class="btn block" id="rc-add" type="button">+ Ma recette</button>
    <details class="how" id="rv-no" style="border:1px solid var(--line);border-radius:var(--r)"><summary>Je n'aime pas ou je n'ai pas${(RV().no || []).length ? " (" + RV().no.length + ")" : ""}</summary><div class="how-body"><div class="row wrap" style="gap:6px">${Object.entries(ALIM).map(([k, l]) => chipBtn("no", k, l, (RV().no || []).includes(k))).join("")}</div><p class="small muted" style="margin:0">L'aliment est remplacé quand c'est possible, sinon la recette disparaît.</p></div></details>
    <p class="small muted" style="margin:0">Un smoothie se garde au frigo et se transporte au frais, dans un sac isotherme.</p>`;
}
function bindManger() {
  const each = (a, f) => app.querySelectorAll(`[data-${a}]`).forEach(b => b.onclick = () => f(b.dataset[a])), up = () => renderRavito("manger");
  const goR = () => $("#blender").scrollIntoView({ block: "start" }), tog = (k, id) => { const l = RV()[k] || []; RV()[k] = l.includes(id) ? l.filter(x => x !== id) : [...l, id]; saveRavito(); };
  each("jour", k => { mJour = k; up(); }); each("mom", k => { mMom = k; up(); }); each("port", n => { mPort = +n; up(); });
  each("goto", k => { mMom = k; up(); goR(); });
  each("no", k => { tog("no", k); up(); $("#rv-no").open = true; });
  each("fav", id => { tog("fav", id); up(); });
  each("delr", id => confirmSheet("Supprimer cette recette ?", "Elle disparaît de ta liste.", "Supprimer", async () => { RV().mine = RV().mine.filter(r => r.id !== id); await saveRavito(); up(); }));
  const ta = (id, ph) => `<textarea id="${id}" rows="4" placeholder="${ph}" style="width:100%;background:var(--court);color:var(--chalk);border:1px solid var(--line);border-radius:10px;padding:11px;font:inherit;font-weight:400"></textarea>`;
  $("#rc-add").onclick = () => openSheet(`<h2>Ma recette</h2><label class="fld">Nom${inp("rc-n", "ex. Le shake de Thib")}</label>
    <label class="fld">Pour quand<select id="rc-m">${MOMENTS.map(([k, l]) => `<option value="${k}" ${k === (mMom || situation().mom) ? "selected" : ""}>${l}</option>`).join("")}</select></label>
    <label class="fld">Ingrédients, un par ligne${ta("rc-i", "1 banane&#10;250 ml de lait")}</label><label class="fld">Préparation${ta("rc-h", "Facultatif")}</label>`, async () => {
    const n = $("#rc-n").value.trim(), txt = $("#rc-i").value.trim(); if (!n || !txt) { toast("Il faut un nom et des ingrédients"); return false; }
    mMom = $("#rc-m").value; RV().mine = [{ id: "r" + Date.now(), m: mMom, n, txt, how: $("#rc-h").value.trim() }, ...(RV().mine || [])]; await saveRavito(); toast("Recette ajoutée");
  }, up);
}

/* ------------------------------------------------------------------ PAGE */
function renderRavito(tab) {
  const now = situation().jour;
  tab = ["sac", "boisson", "manger"].includes(tab) ? tab : nextTours()[0] && nextTours()[0].date <= plusDays(isoDate(new Date()), 2) ? "sac" : now === "match" ? "boisson" : "manger";
  app.innerHTML = `<div class="stack"><a class="back" href="#accueil">‹ Semaine</a><h1>Sac & ravito</h1>
    <nav class="seg">${[["sac", "Sac"], ["boisson", "Boisson"], ["manger", "Manger"]].map(([k, l]) => `<a href="#ravito-${k}" class="${k === tab ? "on" : ""}" style="padding:12px 4px">${l}</a>`).join("")}</nav>
    ${tab === "sac" ? sacHtml() : tab === "boisson" ? boissonHtml() : mangerHtml()}</div>`;
  app.querySelectorAll("[data-meteo]").forEach(b => b.onclick = () => { RV().meteo = b.dataset.meteo; dose(drink()); saveRavito(); renderRavito(tab); });
  (tab === "sac" ? bindSac : tab === "boisson" ? bindBoisson : bindManger)();
}
// Texte du rappel de la veille
function sacRappel(iso) {
  const t = nextTours().find(x => x.date === iso), c = t && sacCount(t), n = c ? c.tot - c.n : 0;
  return (n > 0 ? `Il manque ${n} chose${n > 1 ? "s" : ""} dans ton sac. ` : c ? "Ton sac est prêt. " : "") + "Bois bien et couche-toi tôt.";
}
// Carte de l'accueil et de l'onglet Compét
function ravitoTeaser() {
  const t = nextTours()[0], near = t && t.date <= plusDays(isoDate(new Date()), 3), c = near && sacCount(t), ok = near && c.n === c.tot;
  return `<a class="sess ${near && !ok ? "next" : ""}" href="#ravito${near ? "-sac" : ""}"><div class="letter" style="font-size:26px">🎒</div><div><h3>Sac & ravito</h3><div class="small muted">${near ? `Tournoi ${dansJ(t.date)} · ${ok ? "sac prêt" : c.n + "/" + c.tot + " dans le sac"}` : "Sac, boisson, repas et recettes blender"}</div></div>${ok ? `<span class="chip good">Prêt</span>` : `<span class="arrow">›</span>`}</a>`;
}
