"use strict";
/* École, partie « Coups » : une fiche par coup.
   l : leçon du parcours liée   ·   g : famille   ·   oui / non : quand le jouer, quand l'éviter
   fiche : [prise, hauteur d'impact, effet, vitesse]   ·   vids : comme dans ecole.js
   court : schéma (sinon celui de la leçon)   ·   La progression est rangée dans S.ecole.coups */
const FAMILLES = ["Au filet", "Sur les balles hautes", "Depuis le fond"];
const FICHES = [
  { id: "volee-cd", l: "volee", g: 0, n: "Volée de coup droit", but: "Garder l'adversaire au fond avec une balle profonde et basse.",
    fiche: ["Marteau", "Devant toi, à hauteur de poitrine", "Légèrement coupé", "50 à 60 %"],
    oui: "Sur toute balle entre les hanches et les épaules, quand tu es au filet.", non: "Balle sous le filet : ne cherche pas à attaquer, remonte-la profonde et lente.",
    steps: ["Split-step quand l'adversaire frappe, raquette devant toi.", "Tourne les épaules. La raquette ne passe pas derrière ton oreille.", "Avance le pied opposé et va chercher la balle devant.", "Bloque, tamis un peu ouvert, poignet ferme. Le geste est court et finit vers la cible.", "Reviens tout de suite raquette devant."],
    vise: "Profond, vers le coin ou les pieds. Une balle qui meurt près de la vitre vaut mieux qu'une balle rapide.",
    errs: [["Grand geste en arrière", "Mets-toi dos à la grille : si ta raquette la touche, tu armes trop."], ["Poignet qui casse", "Garde la tête de raquette plus haute que la main."]],
    drill: "Ton partenaire t'envoie des balles du fond. Vise une serviette posée à 1 m de la vitre du fond : 3 séries de 12.", cue: "Bloque",
    vids: [["lZSLmBuItms", "Comment assurer ses volées ?", "FFT, tuto padel", ""], ["GW_qQ1W89-I", "Améliorer sa volée de coup droit", "Man Vives", ""], ["gwoNl_kUkW0", "Transformer sa volée de coup droit", "Léo MS", ""]],
    court: { cap: "Volée profonde en diagonale, près de la vitre du fond.", me: [7, 7.5], mate: [7, 2.5], opp: [[17.4, 2.5], [17.4, 7.5]], out: [[[7, 7.5], [18.4, 1.4]]] } },
  { id: "volee-rv", l: "volee", g: 0, n: "Volée de revers", but: "Fermer ton côté revers et tenir le filet sans donner de balle facile.",
    fiche: ["Marteau", "Devant toi, plus en avant que le coup droit", "Coupé", "50 %"],
    oui: "Balles sur ton revers et balles qui arrivent au corps : le revers protège mieux le buste.", non: "Balle haute et lente sur ton revers : si tu as le temps, contourne-la pour jouer une bandeja.",
    steps: ["Split-step, main libre sur le cœur de la raquette.", "La main libre tire la raquette en arrière et fait tourner les épaules.", "Avance le pied du côté de la raquette vers la balle.", "Lâche la main libre et bloque devant, coude légèrement plié, tamis un peu ouvert.", "Les deux mains s'écartent comme si tu tirais sur un élastique, puis tu reviens au centre."],
    vise: "Au milieu, profond : c'est la zone la plus sûre et elle sème le doute entre les deux adversaires.",
    errs: [["Coude en l'air", "La balle flotte. Garde le coude près du corps au départ."], ["Balle prise à côté de toi", "Un petit pas de plus vers l'avant suffit."]],
    drill: "Volées de revers en diagonale à deux, sans chercher à gagner : 20 de suite, puis une sur deux au milieu.", cue: "Épaule",
    vids: [["BrNpGjM2eyA", "Les bases de la volée de revers", "Padelonomics", ""], ["fHxdu_SqIxQ", "La volée de revers", "Julien Bondia", ""], ["2av--p7a7X8", "Transformer sa volée de revers", "Léo MS et Loïc Le Panse", "Plus longue, 23 min"]],
    court: { cap: "Revers au milieu, profond, entre les deux adversaires.", me: [7, 7.5], mate: [7, 2.5], opp: [[17.4, 2.5], [17.4, 7.5]], out: [[[7, 7.5], [18.2, 5]]] } },
  { id: "amortie", l: "volee", g: 0, n: "Volée amortie", but: "Faire mourir la balle près du filet quand ils sont collés au fond.",
    fiche: ["Marteau, main souple", "Au-dessus du filet", "Coupé", "20 %"],
    oui: "Les deux adversaires sont derrière leur ligne de service, et tu es à moins de 2 m du filet.", non: "Balle rapide, basse, ou adversaire déjà en train d'avancer.",
    steps: ["Prépare exactement comme une volée normale : c'est la surprise qui fait le point.", "Desserre la main juste avant l'impact, à 2 ou 3 sur 10.", "Laisse la raquette reculer un peu avec la balle, tamis ouvert.", "Passe juste au-dessus du filet, vers la grille latérale.", "Avance d'un pas : s'ils la touchent, la balle revient courte."],
    vise: "Court et vers la grille, loin du joueur le plus rapide.",
    errs: [["Tu l'annonces en ralentissant ton geste", "Garde la même préparation, seule la main change."], ["Tu la joues trop souvent", "Une ou deux par set suffisent pour les faire douter."]],
    drill: "À la main d'abord : ton partenaire lance, tu amortis. La balle doit rebondir deux fois avant leur ligne de service. 3 séries de 10.", cue: "Main molle",
    vids: [["5oc1C-FjxSU", "La volée amortie, le secret du toucher", "Padel Now", ""]],
    court: { cap: "Amortie courte vers la grille : ils partent de trop loin.", me: [8.2, 7.2], mate: [7.4, 2.5], opp: [[18, 2.5], [18, 7.5]], out: [[[8.2, 7.2], [11.8, 1]]] } },
  { id: "bandeja", l: "bandeja", g: 1, n: "Bandeja", but: "Garder le filet sur un lob, sans prendre de risque.",
    fiche: ["Marteau", "Devant toi, à hauteur de front", "Coupé, tamis ouvert", "50 à 60 %"],
    oui: "Lob correct qui te fait reculer de quelques pas. C'est ton coup par défaut.", non: "Lob très court : finis avec un smash. Lob derrière toi : laisse passer et joue après la vitre.",
    steps: ["De profil dès que le lob part, pas chassés ou croisés.", "Raquette haute, coude haut, l'autre main montre la balle.", "Attends la balle devant toi, sans sauter.", "Coupe et accompagne vers la cible, comme si tu portais un plateau.", "Deux ou trois pas vers l'avant pour reprendre le filet."],
    vise: "Le coin, profond, pour que la balle reste basse après la vitre.",
    errs: [["Trop de vitesse", "La balle ressort haute et on t'attaque."], ["Tu restes au fond", "Le coup sert justement à revenir au filet."]],
    drill: "Lob, bandeja, toucher le filet avec la raquette : 3 séries de 8.", cue: "Freine" },
  { id: "vibora", l: "vibora", g: 1, n: "Víbora", but: "Mettre la pression avec une balle qui glisse et fuit après la vitre.",
    fiche: ["Marteau", "Sur le côté, à hauteur du visage", "Coupé et de côté", "70 %"],
    oui: "Tu es bien placé, en équilibre, et le lob n'est pas trop profond.", non: "Tu recules encore à l'impact : joue une bandeja.",
    steps: ["Même préparation que la bandeja, pour cacher ton choix.", "Laisse la balle venir un peu plus sur le côté.", "Brosse le côté extérieur de la balle, en accélérant avec la rotation du buste.", "Le bras s'enroule devant toi, sans forcer sur l'épaule.", "Avance derrière ta balle."],
    vise: "La vitre latérale après le rebond, ou le milieu si l'adversaire triche sur le coin.",
    errs: [["De la force sans effet", "Baisse à 50 % jusqu'à voir la balle glisser."], ["Balle prise derrière la tête", "C'est l'épaule qui paie. Recule un pas de plus."]],
    drill: "Balle lancée par toi-même, à 40 %, uniquement pour l'effet : 3 séries de 10.", cue: "Brosse",
    vids: [["ixsjrFeK9qQ", "6 conseils pour la víbora", "Laura Clergue", ""], ["RUxXaNEEJ3E", "La víbora décortiquée", "Julien Bondia", ""], ["ABDMhY8tRWk", "Transformer sa víbora en 20 minutes", "Léo MS", ""]] },
  { id: "plat", l: "smash", g: 1, n: "Smash à plat", but: "Finir le point en puissance, ou ramener la balle dans ton camp après leur vitre.",
    fiche: ["Marteau", "Le plus haut possible, un peu devant", "Aucun", "80 à 100 %"],
    oui: "Lob court : tu es devant ta ligne de service, bien placé et en avance.", non: "Tu es derrière la ligne de service ou tu recules : la balle ressort de la vitre et ils contre-attaquent.",
    steps: ["Recule de profil, puis arrête-toi sous la balle, légèrement derrière.", "Coude haut, l'autre bras pointe la balle, jambes fléchies.", "Pousse sur la jambe arrière. La hanche tourne avant l'épaule.", "Bras tendu, frappe à plat au point le plus haut. L'avant-bras tourne vers l'extérieur juste à l'impact.", "Laisse finir le geste et garde les yeux en haut jusqu'au bout."],
    vise: "Assez près du filet et fort : la balle monte sur la vitre du fond et revient vers toi. Sinon, au milieu, entre les deux.",
    errs: [["Balle prise trop derrière", "Elle part longue, directement dans la vitre. Recule un pas de plus."], ["Tout dans le bras", "La vitesse vient des jambes et de la rotation."]],
    drill: "À 3 m du filet, balle lancée par ton partenaire, à 70 % : 3 séries de 6, avec 1 min de repos. Pas plus, pour l'épaule.", cue: "Haut",
    vids: [["rWZLX205F78", "Le smash à plat", "Padel Now", ""], ["21CiLA-nhYM", "Smash à plat ou lifté : bien choisir", "Julien Bondia", ""], ["FNhWwLWWmhU", "Les secrets d'un bon smash", "Maxime Deloyer", ""], ["Zf4nT3Vrd7w", "Comment effectuer un smash ?", "FFT, tuto padel", ""]] },
  { id: "kick", l: "smash", g: 1, n: "Smash kick (par 3)", but: "Faire sortir la balle par-dessus la grille latérale de 3 m, après la vitre du fond.",
    fiche: ["Marteau", "Au-dessus de la tête, un peu en arrière du smash à plat", "Lifté, brossé vers le haut", "80 %"],
    oui: "Balle haute et plutôt courte, tu es arrêté et bien dessous. Plus facile sur piste sèche et balles neuves.", non: "Froid, humidité, balles usées ou lob profond : la balle ne sort pas et revient haute pour eux.",
    steps: ["Place-toi sous la balle, un peu plus que pour le smash à plat.", "Fléchis les jambes et creuse légèrement le buste, épaule côté raquette plus basse.", "Laisse tomber la raquette dans le dos, bras relâché.", "Brosse la balle de bas en haut et vers l'extérieur, en poussant sur les jambes.", "Cherche une balle qui rebondit autour de leur ligne de service, puis prend la vitre du fond."],
    vise: "En diagonale, rebond vers le centre du terrain, pour qu'elle touche la vitre du fond et sorte par le côté.",
    errs: [["Tu frappes au lieu de brosser", "Sans lift, la balle ne monte pas. Commence à 60 % en exagérant l'effet."], ["Rebond trop près de la vitre", "Elle ne prend pas de hauteur. Vise plus court."], ["Tu cambres trop le dos", "La force vient des jambes. Si le dos ou l'épaule tire, arrête."]],
    drill: "Seul, balle lancée haut : 3 séries de 6 à 60 %, juste pour voir la balle gicler après le rebond. Cherche la sortie seulement ensuite.", cue: "Brosse haut",
    vids: [["fjKMQ8q4Wcc", "Le smash par 3 en 5 minutes", "Super Padel et Loïc Le Panse", ""], ["qBPCyOHEutI", "Apprendre le smash par 3", "Léo MS", "19 min"], ["P0VwRTaz8qA", "Le smash par 3", "Julien Bondia", ""]],
    court: { cap: "Rebond au centre, vitre du fond, puis sortie par-dessus la grille latérale.", me: [6.8, 7.4], mate: [7, 2.5], opp: [[17.6, 2.5], [17.6, 7.5]], out: [[[6.8, 7.4], [15.4, 4.6], [20, 3], [16.4, -.3]]] } },
  { id: "rulo", l: "smash", g: 1, n: "Kick à la grille (rulo)", but: "Un smash lifté, pas très fort, qui rebondit puis part mourir dans la grille latérale.",
    fiche: ["Marteau", "Au-dessus de la tête, main relâchée", "Lifté et de côté", "50 à 60 %"],
    oui: "Lob moyen, quand le smash par 3 est trop loin et que tu veux mieux qu'une bandeja. En diagonale, c'est plus naturel du côté gauche pour un droitier.", non: "Tu es en retard ou la balle est basse : l'effet demande du temps.",
    steps: ["Prépare comme un kick : sous la balle, raquette dans le dos, bras relâché.", "Enroule la balle en montant, du bas vers le haut et vers l'extérieur.", "Cherche la rotation, pas la vitesse.", "Fais-la rebondir près de la paroi latérale, un peu avant la jonction entre la vitre et la grille.", "Avance derrière : si elle touche la grille, le retour est souvent court."],
    vise: "La jonction entre la vitre latérale et la grille : le rebond y est imprévisible.",
    errs: [["Trop fort", "La balle file jusqu'à la vitre du fond et ressort facile. Ralentis."], ["Balle directement dans la grille", "Elle doit d'abord rebondir au sol. Vise 1 m plus à l'intérieur."]],
    drill: "Pose une cible au sol, à 1 m de la grille, un peu avant le début de la vitre latérale. Balle lancée, 3 séries de 8 à 50 %.", cue: "Enroule",
    vids: [["_LxcO8J1zjw", "Le smash rulo", "Extreme Padel", "Courte et claire"], ["VViMd8WVuNE", "Apprendre le rulo avec Nicolas Rouanet", "Léo MS", "22 min"], ["IPzvmwaBx0k", "Le rulo en moins de 10 minutes", "Raphael Cuesta", "En anglais"]],
    court: { cap: "Rebond près du côté, puis la balle meurt à la jonction vitre et grille.", me: [5.8, 7.5], mate: [7, 2.5], opp: [[17.4, 2.8], [17.4, 7.5]], out: [[[5.8, 7.5], [14.6, 1.5], [16, 0], [15, .9]]] } },
  { id: "bajada", l: "bajada", g: 2, n: "Bajada", but: "Attaquer de haut en bas un lob qui ressort haut de ta vitre.",
    fiche: ["Marteau", "Devant toi, au-dessus de l'épaule", "À plat ou coupé", "70 à 80 %"],
    oui: "La balle ressort haute et loin de la vitre, et tu es derrière elle.", non: "Balle sous l'épaule : rejoue un lob ou une chiquita.",
    steps: ["Recule vite, plus loin que tu ne le penses.", "Raquette haute dès le recul, arrête tes pieds.", "Laisse la balle ressortir et commence à avancer.", "Frappe devant toi, de haut en bas, en transférant ton poids.", "Suis ta balle et montez à deux."],
    vise: "Le milieu ou les pieds. Garde le couloir pour quand ils se resserrent.",
    errs: [["Tu attends trop près de la vitre", "La balle te colle et tu frappes en reculant."], ["Tu frappes à 100 %", "La précision suffit : ils ont peu de temps."]],
    drill: "Balle lancée haut contre ta vitre, attaque vers une cible au milieu : 3 séries de 8.", cue: "Avance" },
  { id: "sortie", l: "vitre", g: 2, n: "Sortie de vitre", but: "Laisser la vitre ralentir la balle pour la rejouer tranquillement.",
    fiche: ["Marteau", "Devant toi, à hauteur de hanche", "À plat ou légèrement coupé", "40 à 50 %"],
    oui: "Dès que la balle est profonde : le temps joue pour toi.", non: "Balle courte qui n'atteindra pas la vitre : avance et joue-la avant.",
    steps: ["Tourne-toi tout de suite, raquette prête en bas.", "Recule avec la balle, en gardant un bras de distance avec la vitre.", "Laisse-la passer, toucher la vitre et revenir.", "Plie les genoux et accompagne vers l'avant, sans à-coup.", "Joue un lob ou une balle basse au milieu, puis replace-toi."],
    vise: "Un lob profond d'abord. La balle basse au milieu quand tu es à l'aise.",
    errs: [["Collé à la vitre", "Tu n'as plus de place. Écarte-toi d'un pas."], ["Tu te précipites", "Dis « vitre » dans ta tête avant de frapper."]],
    drill: "Seul : lance la balle contre la vitre du fond après un rebond, et rejoue-la en lob. 3 séries de 10 de chaque côté.", cue: "Attends" },
  { id: "lob", l: "lob", g: 2, n: "Lob", but: "Faire reculer les adversaires et reprendre le filet.",
    fiche: ["Marteau", "Devant toi, bas", "À plat ou légèrement coupé", "40 %"],
    oui: "Ils sont collés au filet, ou tu es en difficulté et tu as besoin de temps.", non: "Ils ont déjà reculé : joue plutôt bas, dans leurs pieds.",
    steps: ["Fléchis et passe la raquette sous la balle.", "Ouvre le tamis et pousse vers le haut avec les jambes.", "Finis le geste haut, main au-dessus de l'épaule.", "Regarde où la balle retombe : derrière eux, montez ensemble. Courte, restez au fond."],
    vise: "Profond, en diagonale, au-dessus de l'épaule du côté revers de l'adversaire.",
    errs: [["Trop court", "Tu offres un smash. Vise la vitre du fond, tu corrigeras ensuite."], ["Uniquement le bras", "Ce sont les jambes qui donnent la hauteur."]],
    drill: "Lob sur lob en diagonale à deux : chaque balle doit rebondir derrière la ligne de service. 15 de suite.", cue: "Sous la balle" },
  { id: "chiquita", l: "chiquita", g: 2, n: "Chiquita", but: "Une balle lente et basse dans les pieds, pour les faire volleyer vers le haut et monter.",
    fiche: ["Marteau, main souple", "Devant toi, entre genou et hanche", "Léger lift ou à plat", "30 à 40 %"],
    oui: "Balle facile au fond, et eux un peu en retrait du filet.", non: "Ils sont collés au filet : joue un lob.",
    steps: ["Prépare comme un coup droit normal, sans rien montrer.", "Raccourcis le geste et ralentis la raquette avant l'impact.", "Passe juste au-dessus du filet, la balle redescend aussitôt.", "Avance de deux ou trois pas dès que tu as frappé.", "Attends une volée haute et attaque-la."],
    vise: "Les pieds du joueur en face, ou l'espace entre les deux.",
    errs: [["Trop haute", "Elle devient une volée facile. Vise la bande du filet."], ["Tu restes au fond", "Sans la montée, le coup ne sert à rien."]],
    drill: "Un joueur au filet laisse passer la balle : elle doit rebondir devant ses pieds. 3 séries de 10.", cue: "Doux" },
  { id: "contre", l: "defense", g: 2, n: "Contre-vitre", but: "Sauver une balle qui t'a dépassé, en la jouant contre ta propre vitre.",
    fiche: ["Marteau", "Bas, près de la vitre", "À plat, de bas en haut", "60 à 70 %"],
    oui: "La balle est passée et tu ne peux plus la jouer normalement. C'est un coup de secours.", non: "Tu as encore le temps de te tourner : la sortie de vitre est plus sûre.",
    steps: ["Accepte d'être dépassé et cours vers la vitre du fond.", "Passe la raquette sous la balle.", "Pousse-la vers le haut contre ta vitre, elle repart par-dessus toi vers le filet.", "Cherche de la hauteur pour gagner du temps.", "Replace-toi vite au centre de ton côté."],
    vise: "Haut sur ta vitre, pour que la balle retombe loin chez eux.",
    errs: [["Trop à plat", "La balle ne passe pas le filet. Frappe de bas en haut."], ["Tu la joues par confort", "Elle donne souvent une balle haute à l'adversaire."]],
    drill: "Fais rebondir la balle à 1 m de ta vitre et relance-la par contre-vitre au-dessus du filet : 3 séries de 8.", cue: "Monte",
    vids: [["P-V1nbdgEY4", "Quand jouer une contre-vitre", "Let Padel", "Courte"]],
    court: { cap: "Tu pousses la balle vers le haut contre ta vitre, elle repart de l'autre côté.", me: [1.6, 7.4], mate: [3, 2.5], opp: [[13, 2.5], [13, 7.5]], out: [[[1.6, 7.4], [0, 7], [16.6, 4]]] } }
];
const ficheOf = id => FICHES.find(f => f.id === id);
const NIV = ["À découvrir", "Je travaille", "Je l'ai en match"];
const nivOf = f => E().coups?.[f.id] || 0;
// Quel coup sur un lob ? De la situation la plus facile à la plus difficile
const CHOIX = [["Lob très court, tu es devant et en avance", "plat"], ["Lob court et haut, tu es arrêté dessous", "kick"], ["Lob moyen, tu as le temps", "rulo"], ["Lob moyen, bien équilibré", "vibora"], ["Tu recules, ou tu hésites", "bandeja"], ["Lob trop profond : laisse passer. Sortie haute de la vitre", "bajada"], ["Lob trop profond : laisse passer. Sortie basse de la vitre", "lob"]];
const ecoleSeg = on => `<nav class="seg" style="grid-template-columns:1fr 1fr"><a href="#ecole" class="${on === "p" ? "on" : ""}" style="padding:12px 4px">Parcours</a><a href="#coups" class="${on === "c" ? "on" : ""}" style="padding:12px 4px">Coups</a></nav>`;
const ficheAlerts = f => (lessonOf(f.l)?.coups || []).length ? lessonAlerts(lessonOf(f.l)) : 0;

function renderCoups() {
  const n = FICHES.filter(f => nivOf(f) === 2).length;
  app.innerHTML = `<div class="stack"><h1>École</h1>${ecoleSeg("c")}
    <div><div class="row between"><h2>Tous les coups</h2><span class="small muted num">${n}/${FICHES.length} acquis</span></div><div class="meter" style="margin-top:8px"><i style="width:${n / FICHES.length * 100}%"></i></div></div>
    <section class="stack" style="gap:8px"><h3>Un lob arrive : je joue quoi ?</h3><div class="ex">${CHOIX.map(([q, id]) => `<a class="lesson" href="#coup-${id}" style="grid-template-columns:1fr auto"><span style="font-size:15px">${esc(q)}</span><span class="chip ball">${esc(ficheOf(id).n.replace(/ \(.*/, ""))}</span></a>`).join("")}</div></section>
    ${FAMILLES.map((t, g) => `<section class="stack" style="gap:8px;margin-top:4px"><h3>${t}</h3><div class="ex">${FICHES.filter(f => f.g === g).map(f => { const v = nivOf(f);
      return `<a class="lesson" href="#coup-${f.id}"><span class="lnum ${v === 2 ? "ok" : v ? "cur" : ""}">${v === 2 ? "✓" : v ? "…" : "·"}</span><span><b>${esc(f.n)}</b><span class="small muted" style="display:block">${esc(f.but)}</span></span><span class="arrow">›</span></a>`; }).join("")}</div></section>`).join("")}</div>`;
}
function renderCoup(id) {
  const f = ficheOf(id); if (!f) { location.hash = "#coups"; return; }
  const l = lessonOf(f.l), a = ficheAlerts(f), v = nivOf(f), i = FICHES.indexOf(f), prev = FICHES[i - 1], next = FICHES[i + 1], court = f.court || l?.court, vids = f.vids || DETAILS[f.l].vids;
  app.innerHTML = `<div class="stack"><a class="back" href="#coups">‹ Tous les coups</a>
    <div><div class="eyebrow">${FAMILLES[f.g]}</div><h1>${esc(f.n)}</h1></div>
    <p style="margin:0">${esc(f.but)}</p>
    ${a >= 2 ? `<div class="notice small">Tu as noté ce thème ${a} fois « à travailler » dans ton journal.</div>` : ""}
    <div class="kpis">${["Prise", "Où frapper", "Effet", "Vitesse"].map((t, k) => `<div class="kpi" style="padding:10px 12px"><span>${t}</span><div style="font-weight:600;font-size:15px;line-height:1.3">${esc(f.fiche[k])}</div></div>`).join("")}</div>
    <div class="ex"><div class="det"><i aria-hidden="true">✅</i><div><b>Quand le jouer</b><div style="font-size:15px">${esc(f.oui)}</div></div></div><div class="det"><i aria-hidden="true">⛔</i><div><b>Quand l'éviter</b><div style="font-size:15px">${esc(f.non)}</div></div></div><div class="det"><i aria-hidden="true">🎯</i><div><b>Où viser</b><div style="font-size:15px">${esc(f.vise)}</div></div></div></div>
    ${court ? courtSvg(court) : ""}
    <h2>Le geste</h2><ol class="steps">${f.steps.map(t => `<li><span>${esc(t)}</span></li>`).join("")}</ol>
    <h2 style="margin-top:6px">En vidéo</h2>${vidsHtml(vids)}
    <h2 style="margin-top:6px">Les erreurs fréquentes</h2><div class="ex">${f.errs.map(([e, t], k) => `<div style="padding:11px 14px;${k ? "border-top:1px solid var(--line)" : ""}"><b>${esc(e)}</b><div class="small muted" style="margin-top:2px">${esc(t)}</div></div>`).join("")}</div>
    <h2 style="margin-top:6px">L'exercice</h2><div class="ex" style="padding:12px 14px">${esc(f.drill)}</div>
    <div class="notice info small"><b>Ton mot-clé en match :</b> <span class="chip ball">${esc(f.cue)}</span></div>
    <h2 style="margin-top:6px">Où tu en es</h2><div class="row wrap" id="cp-niv" style="gap:6px">${NIV.map((t, k) => `<button class="chip ${k === v ? "ball" : ""}" data-n="${k}" type="button" aria-pressed="${k === v}" style="border:0;padding:11px 14px">${t}</button>`).join("")}</div>
    ${l ? `<a class="btn block" href="#lecon-${l.id}">Leçon complète : ${esc(l.name)}</a>` : ""}
    <div class="row">${prev ? `<a class="btn sm" href="#coup-${prev.id}" style="flex:1">‹ ${esc(prev.n)}</a>` : ""}${next ? `<a class="btn sm" href="#coup-${next.id}" style="flex:1">${esc(next.n)} ›</a>` : ""}</div></div>`;
  bindVids();
  $("#cp-niv").onclick = e => { const b = e.target.closest("[data-n]"); if (!b) return; E().coups = { ...(E().coups || {}), [f.id]: +b.dataset.n }; saveEcole();
    $("#cp-niv").querySelectorAll("button").forEach(x => { x.classList.toggle("ball", x === b); x.setAttribute("aria-pressed", x === b); }); if (b.dataset.n === "2") toast(f.n + " : acquis 💪"); };
}
