"use strict";
/* École de padel : contenu des leçons (l'affichage est dans index.html).
   coups  : mots du journal de match (« À travailler ») reliés à la leçon
   drills : [qui, nom, consigne, changement de rôle ?]  qui = "1" seul sur le terrain, "2" à deux, "4" à quatre, "M" à la maison
   goals  : critères à cocher ; la leçon est validée quand tout est coché
   court  : schéma. Terrain de 20 × 10 m vu de dessus, ton camp à gauche, filet à x = 10, lignes de service à x = 3,05 et 16,95 */
const ETAPES = [
  ["Les fondations", "Remettre la balle, encore et encore"],
  ["Prendre le filet", "C'est là que se gagnent les points"],
  ["Construire le point", "Choisir le bon coup au bon moment"],
  ["Gagner le match", "Tenir, s'adapter, rester lucide"]
];

const LESSONS = [
  /* ------------------------------------------------ Étape 1 */
  { id: "prise", e: 0, name: "La prise et le relâchement", coups: [],
    why: "Une bonne prise te permet de tout jouer sans changer de main ni d'angle. Trop serrer fatigue l'avant-bras et fait perdre du toucher.",
    steps: [
      "Pose la raquette sur la tranche, comme si tu voulais planter un clou avec le cadre, et prends-la comme un marteau. C'est la prise continentale.",
      "Vérifie : le V entre le pouce et l'index tombe sur l'arête du dessus du manche.",
      "Écarte un peu l'index, comme sur une gâchette, pour mieux sentir le tamis.",
      "Passe toujours la dragonne au poignet.",
      "Règle ta pression sur 10 : 3 entre les coups, 5 ou 6 à la frappe, plus ferme seulement en volée rapide.",
      "Entre deux frappes, soutiens la raquette avec l'autre main : ton bras de frappe se repose."
    ],
    errors: [["Tu glisses vers une prise de coup droit", "Les volées de revers partent alors en l'air. Reviens au marteau après chaque point."], ["Tu serres tout le temps", "Remue les doigts pendant que l'adversaire joue. Si tu ne peux pas, tu serres trop."], ["Tu casses le poignet en volée", "Poignet et avant-bras restent alignés, c'est l'épaule qui guide."]],
    drills: [
      ["M", "Le marteau, les yeux fermés", "Pose la raquette, reprends-la sans regarder et vérifie ta prise. 20 fois, plusieurs jours de suite."],
      ["1", "Jongles des deux faces", "Fais rebondir la balle sur le tamis : une fois côté coup droit, une fois côté revers, sans changer de prise. Vise 30 de suite."],
      ["2", "Une seule prise", "Au filet, face à face : volées de coup droit et de revers alternées, sans jamais tourner la raquette dans la main. 5 minutes.", 0]
    ],
    theme: "Points normaux. Après chaque point, vérifie ta prise et relâche ta main.",
    goals: ["Je retrouve la prise marteau sans regarder", "30 jongles alternés sans changer de prise", "Mon avant-bras n'est pas dur après une heure de jeu"],
    tip: "Tiens-la comme un petit oiseau : assez pour qu'il ne s'envole pas, sans l'écraser.",
    video: "padel prise continentale marteau" },

  { id: "regard", e: 0, name: "Le regard : quoi regarder, et quand", coups: [],
    why: "Si tu ne suis que la balle, tu réagis. Si tu regardes aussi l'adversaire au bon moment, tu anticipes.",
    steps: [
      "Quand ta balle part, lève les yeux : où sont-ils, et sont-ils en équilibre ?",
      "Quand l'adversaire se prépare, regarde sa raquette. Haute et ouverte, attends-toi à une balle coupée. Basse, à un lob ou à une balle qui monte.",
      "Regarde aussi son corps : s'il recule ou s'il est en retard, la balle sera souvent plus courte ou plus haute.",
      "Au moment de sa frappe, fixe le contact entre la balle et sa raquette, pendant ton split-step.",
      "Suis ensuite la balle jusqu'à ton propre tamis.",
      "Garde la tête immobile une demi-seconde après l'impact, puis recommence."
    ],
    errors: [["Tu regardes où tu veux jouer pendant la frappe", "Choisis ta cible avant. À l'impact, tes yeux sont sur la balle."], ["Tu te retournes vers ton partenaire quand il joue", "Au filet, regarde les adversaires : c'est d'eux que viendra la suite. Sa position, tu la sens du coin de l'œil."], ["Tu perds la balle de vue sur la vitre", "Tourne les épaules avec elle, pour la garder dans ton champ de vision."]],
    drills: [
      ["M", "Balle au mur, tête fixe", "Exercice « Balle contre le mur » de la séance M. Suis la balle des yeux jusque dans la main, sans bouger la tête."],
      ["2", "Annonce avant la frappe", "Un joueur au fond, l'autre au filet. Celui du filet annonce « lob » ou « bas » avant que la balle soit frappée, en lisant la raquette. Compte tes bonnes réponses sur 20.", 1],
      ["4", "Que vois-tu ?", "Échange à quatre. À tout moment, un joueur peut dire « stop » : chacun ferme les yeux et montre du doigt où sont les trois autres."]
    ],
    theme: "Points normaux. À la fin du point, dis où étaient les deux adversaires au dernier coup.",
    goals: ["Je devine lob ou balle basse 7 fois sur 10", "Je sais où sont les adversaires avant de frapper", "Je garde les yeux sur la balle jusqu'au contact"],
    tip: "Le cycle à répéter : eux, leur raquette, la balle, ma raquette.",
    video: "padel anticipation lire le jeu" },

  { id: "attente", e: 0, name: "Position d'attente et split-step", coups: [],
    why: "Un départ plus rapide rend tous tes coups plus faciles. C'est ce qui rapporte le plus vite si tu te sens en retard sur la balle.",
    steps: [
      "Écarte les pieds un peu plus que les épaules, plie les genoux et garde le poids sur l'avant des pieds.",
      "Tiens la raquette devant toi : à hauteur de poitrine au filet, à hauteur de taille au fond.",
      "Quand l'adversaire arme son coup, fais un tout petit saut sur place : c'est le split-step.",
      "Retombe sur l'avant des deux pieds au moment où il frappe, puis pars tout de suite vers la balle.",
      "Finis par des petits pas pour te régler, frappe, puis replace-toi avant le coup suivant."
    ],
    errors: [["Tu regardes ton coup partir", "Replace-toi dès que la balle a quitté ta raquette."], ["Tu sautes trop haut ou trop tard", "2 à 3 cm suffisent. Tu dois retoucher le sol quand il frappe."], ["Tu attends jambes tendues", "Si tes cuisses ne travaillent pas un peu, tu es trop haut."]],
    drills: [
      ["M", "Signaux de réaction", "Lance l'exercice « Réaction » de la séance M : un split-step avant chaque flèche."],
      ["2", "Départs à la main", "Un joueur lance des balles à la main à droite, à gauche, devant, sans prévenir. L'autre fait un split-step à chaque lancer, joue, puis revient au centre. Séries de 10 balles.", 1],
      ["4", "Échange « split »", "Échange normal à quatre. Dites « hop » à voix haute à chaque frappe adverse, au moment où vos pieds touchent le sol."]
    ],
    theme: "Points normaux. Un point où tu te fais surprendre les pieds à plat compte double pour l'adversaire.",
    goals: ["Je fais un split-step à presque chaque frappe adverse, sans y penser", "Je me replace avant que l'adversaire touche la balle", "Je tiens 10 départs de suite sans me redresser"],
    tip: "Si tu ne dois penser qu'à une chose en match, pense à tes pieds.",
    video: "padel split step déplacement",
    court: { cap: "Tes deux positions de base : un pas derrière la ligne de service au fond, à environ 3 m du filet à l'attaque. Entre les deux, on ne reste pas.", me: [2.5, 7.5], mate: [2.5, 2.5], opp: [[13, 2.5], [13, 7.5]], moves: [[[2.5, 7.5], [7, 7.5]], [[2.5, 2.5], [7, 2.5]]] } },

  { id: "fond", e: 0, name: "Coup droit et revers de fond", coups: ["Coup droit", "Revers"],
    why: "Au fond, ton but n'est pas de gagner le point : c'est de donner une balle basse, difficile à attaquer.",
    steps: [
      "Mets-toi de profil tôt, avec une préparation courte : la raquette ne passe pas loin derrière ton dos.",
      "Laisse descendre la balle et plie les genoux pour descendre à sa hauteur.",
      "Frappe devant toi, avec un geste qui va du bas vers l'avant.",
      "Accompagne vers ta cible, sans donner un coup sec.",
      "Vise le milieu, entre les deux adversaires, à faible hauteur au-dessus du filet."
    ],
    errors: [["Grand geste comme au tennis", "Raccourcis la préparation : la vitre et la vitesse font le reste."], ["Balle qui sort haute", "Tu frappes trop en dessous ou trop en retard. Avance le point de contact."], ["Revers fuyant", "Tourne vraiment les épaules, et aide-toi de l'autre main sur la raquette à la préparation."]],
    drills: [
      ["1", "Régularité contre la vitre", "À 3 m de la vitre, envoie la balle au sol pour qu'elle monte sur la vitre et te revienne. Enchaîne 20 coups droits puis 20 revers, à 50 % de ta force."],
      ["2", "Le couloir du milieu", "Un joueur au filet, l'autre au fond. Celui du fond joue uniquement au milieu et bas. Comptez les balles de suite, battez votre record.", 1],
      ["4", "Fond contre filet", "Une paire au fond, une au filet. La paire du fond n'a pas le droit au lob : elle doit faire jouer des volées basses.", 1]
    ],
    theme: "Points normaux. Une volée adverse jouée en dessous du filet rapporte 1 point bonus à la paire du fond.",
    goals: ["15 balles de suite en diagonale sans faute", "8 balles sur 10 passent bas, au milieu", "Mon revers tient aussi longtemps que mon coup droit"],
    tip: "À 60 % de ta force avec une balle basse, tu gênes plus qu'à 100 % avec une balle à hauteur d'épaule.",
    video: "padel coup droit revers fond de court technique",
    court: { cap: "La cible la plus sûre : le milieu, dans les pieds des deux volleyeurs.", me: [2.5, 7.5], mate: [2.5, 2.5], opp: [[13, 2.5], [13, 7.5]], out: [[[2.5, 7.5], [13, 5]]] } },

  { id: "vitre", e: 0, name: "Sortie de vitre", coups: ["Sortie de vitre"],
    why: "La vitre te rend du temps. Bien utilisée, une balle qui semblait perdue devient facile à remettre.",
    steps: [
      "Lis la balle tôt : si elle est rapide et profonde, laisse-la aller à la vitre.",
      "Tourne-toi de profil, raquette déjà basse, et recule en suivant la balle.",
      "Garde de l'espace : reste à une longueur de bras de la vitre, jamais collé.",
      "Laisse la balle sortir de la vitre et passer devant toi.",
      "Avance avec elle et frappe devant toi, sous la ceinture, du bas vers le haut, sans forcer.",
      "Dans le doute, joue un lob : c'est la réponse la plus sûre."
    ],
    errors: [["Tu es collé à la vitre", "Fais un pas de plus vers l'avant : la balle vient à toi, pas l'inverse."], ["Tu frappes la balle quand elle est derrière toi", "Attends-la une demi-seconde de plus, elle ressort."], ["Tu prépares après le rebond", "La raquette doit être prête avant que la balle touche la vitre."]],
    drills: [
      ["1", "Lancer à la vitre", "Dos au filet, lance la balle à la main pour qu'elle rebondisse au sol puis sur la vitre. Tourne-toi de profil et rejoue-la. 20 en coup droit, 20 en revers."],
      ["2", "Sortie de vitre en série", "Un joueur au filet envoie des balles profondes. L'autre laisse toujours la vitre et remet en lob ou au milieu. Séries de 10.", 1],
      ["4", "Vitre obligatoire", "La paire du fond doit laisser passer la balle à la vitre à chaque fois que c'est possible.", 1]
    ],
    theme: "Points normaux. Un point gagné après une sortie de vitre compte double.",
    goals: ["8 sorties de vitre sur 10 remises en coup droit", "7 sur 10 en revers", "En match, je laisse passer la balle au lieu de la jouer en reculant"],
    tip: "Quand tu hésites, laisse passer : la vitre te donne presque toujours une balle plus lente.",
    video: "padel sortie de vitre technique",
    court: { cap: "La balle rebondit au sol, touche la vitre du fond et ressort vers toi. Tu la joues devant.", me: [2.4, 7.4], mate: [2.5, 2.5], opp: [[13, 2.5], [13, 7.5]], inb: [[13, 2.5], [1.5, 7.9], [0, 8.6], [1.9, 8.8]], out: [[[1.9, 8.8], [18, 1.6]]] } },

  { id: "lob", e: 0, name: "Le lob", coups: ["Lob"],
    why: "C'est le coup qui te fait passer de la défense à l'attaque : il oblige les adversaires à reculer et te libère le filet.",
    steps: [
      "Prépare exactement comme pour une balle basse, pour ne pas l'annoncer.",
      "Passe sous la balle : genoux pliés, tamis ouvert vers le ciel.",
      "Pousse avec les jambes et accompagne longtemps, main qui finit haute. Ce n'est pas un coup sec.",
      "Vise haut, au-dessus du joueur, pour que la balle retombe tout près de la vitre du fond.",
      "Regarde l'effet : si l'adversaire recule vraiment, montez tous les deux au filet."
    ],
    errors: [["Lob trop court", "Le plus coûteux au padel. Vise plus haut et plus long que ce que tu crois."], ["Tu lobes en reculant", "Arrête-toi, même une demi-seconde, puis joue avec les jambes."], ["Tu restes au fond après un bon lob", "Un lob réussi sans montée ne sert qu'à moitié."]],
    drills: [
      ["1", "Lobs en zone", "Lance-toi la balle, laisse-la rebondir et lobe. But : qu'elle rebondisse entre la ligne de service et la vitre du fond. 30 lobs, note ton score."],
      ["2", "Lob contre bandeja", "Un joueur au fond lobe, l'autre au filet répond en bandeja. L'échange continue le plus longtemps possible.", 1],
      ["4", "Lob et on monte", "Deux contre deux. Dès qu'un lob passe derrière les volleyeurs, la paire du fond monte et le point se joue.", 1]
    ],
    theme: "Points normaux. Un lob qui oblige l'adversaire à laisser rebondir donne 1 point tout de suite.",
    goals: ["8 lobs sur 10 rebondissent derrière la ligne de service", "Je sais lober en coup droit et en revers", "Après un bon lob, je monte à chaque fois"],
    tip: "Le meilleur côté pour lober : au-dessus du revers de l'adversaire.",
    video: "padel lob technique défensif",
    court: { cap: "Lob en diagonale : c'est le chemin le plus long, donc le plus sûr. Vous montez ensemble derrière.", me: [2.5, 7.5], mate: [2.5, 2.5], opp: [[13, 2.5], [13, 7.5]], out: [[[2.5, 7.5], [18.2, 1.8]]], moves: [[[2.5, 7.5], [7, 7.5]], [[2.5, 2.5], [7, 2.5]]] } },

  { id: "volee", e: 0, name: "La volée", coups: ["Volée"],
    why: "Au filet, une volée profonde et basse garde l'adversaire coincé au fond. Pas besoin de frapper fort.",
    steps: [
      "Place-toi à environ 3 m du filet, raquette haute devant la poitrine.",
      "Tourne les épaules : presque pas de geste vers l'arrière.",
      "Avance la jambe opposée et va chercher la balle devant toi.",
      "Bloque et accompagne, poignet ferme, tamis légèrement ouvert.",
      "Vise profond, près de la vitre ou dans les coins, puis remets la raquette en position."
    ],
    errors: [["Grand geste qui part de derrière", "Garde toujours la raquette dans ton champ de vision."], ["Volée au milieu du court, à mi-hauteur", "C'est la balle idéale pour l'adversaire. Vise les deux derniers mètres."], ["Tu joues fort une balle basse", "Balle sous le filet : remets-la simplement, profonde. Attaque quand elle est haute."]],
    drills: [
      ["2", "Volées en échelle", "Face à face, chacun à son filet : 20 volées de contrôle, puis reculez d'un pas et recommencez. Aucune balle au sol."],
      ["2", "Volée profonde", "Un joueur au fond envoie, l'autre volleye. Seules comptent les volées qui rebondissent derrière la ligne de service. Séries de 10.", 1],
      ["4", "Tenir le filet", "Une paire au filet, l'autre au fond. Les volleyeurs doivent tenir 8 balles avant d'avoir le droit de finir le point.", 1]
    ],
    theme: "Points normaux. Une volée dans le filet coûte 2 points.",
    goals: ["20 volées de suite avec un partenaire", "7 volées sur 10 rebondissent derrière la ligne de service", "Je fais 3 volées de contrôle avant de chercher à finir"],
    tip: "Volée haute : tu attaques. Volée basse : tu places. Une seule question à te poser.",
    video: "padel volée technique placement",
    court: { cap: "Volée profonde en diagonale, vers le coin : l'adversaire doit gérer deux vitres.", me: [7, 7.5], mate: [7, 2.5], opp: [[17.6, 2.5], [17.6, 7.5]], out: [[[7, 7.5], [18.7, 1.2]]] } },

  /* ------------------------------------------------ Étape 2 */
  { id: "service", e: 1, name: "Service et montée", coups: ["Service"],
    why: "Le service ne sert pas à faire un ace : il sert à arriver au filet avant l'adversaire.",
    steps: [
      "Place-toi derrière la ligne de service, de profil, près de la ligne centrale.",
      "Lâche la balle devant toi, laisse-la rebondir et frappe à hauteur de taille ou plus bas.",
      "Sers à 60 ou 70 %, avec un peu de coupé pour que la balle reste basse après le rebond.",
      "Vise la vitre latérale ou le T (la jonction des lignes), et varie.",
      "Avance dans la foulée, fais un split-step quand le retour part, puis termine ta montée."
    ],
    errors: [["Service trop fort", "La balle revient plus vite et tu es encore à mi-chemin. Ralentis pour arriver au filet."], ["Toujours au même endroit", "Alterne vitre latérale, T et corps."], ["Tu cours pendant le retour", "Marque un appui au moment où il frappe, sinon tu es pris à contre-pied."]],
    drills: [
      ["1", "Zones de service", "Pose un repère près de la vitre latérale et un autre au T. 10 services vers chacun, des deux côtés. Note ton score sur 40."],
      ["2", "Service, montée, volée", "Un joueur sert et monte, l'autre retourne au milieu. Le serveur joue sa première volée profonde, puis stop. 10 services, puis changement.", 1],
      ["4", "Trois coups imposés", "Service, retour, première volée profonde. Le point ne devient libre qu'après.", 1]
    ],
    theme: "Jeux normaux avec un seul service autorisé par point.",
    goals: ["9 premiers services sur 10 dans le carré", "Je touche la vitre latérale au moins 5 fois sur 10 quand je la vise", "Je joue ma première volée au filet, pas au milieu du court"],
    tip: "Un premier service qui passe toujours vaut mieux qu'un boulet une fois sur deux.",
    video: "padel service coupé vitre montée au filet",
    court: { cap: "Service en diagonale vers la vitre latérale, puis tu rejoins ton partenaire au filet.", me: [2.6, 6.2], mate: [7, 2.5], opp: [[18.4, 2.4], [17.6, 7.5]], out: [[[2.6, 6.2], [15.6, .9], [17, 0], [18.2, .9]]], moves: [[[2.6, 6.2], [7, 7.5]]] } },

  { id: "retour", e: 1, name: "Le retour de service", coups: ["Retour"],
    why: "Un retour simple et bien placé enlève déjà la moitié de l'avantage du serveur.",
    steps: [
      "Place-toi en diagonale du serveur, un peu en arrière de la ligne de service, prêt à bouger vers la vitre.",
      "Fais un split-step quand il frappe.",
      "Décide vite : tu la prends avant la vitre si elle est courte, après si elle est profonde.",
      "Choisis entre deux retours : bas dans les pieds du serveur qui monte, ou lob au-dessus de son partenaire.",
      "Après un bon lob, montez tout de suite."
    ],
    errors: [["Tu tentes le retour gagnant", "Garde-le pour les services courts et hauts. Le reste du temps, remets."], ["Retour à mi-hauteur sur le joueur au filet", "C'est lui le plus dangereux : évite-le ou passe au-dessus."], ["Tu es surpris par la vitre latérale", "Recule d'un petit pas et laisse la balle sortir."]],
    drills: [
      ["2", "Deux cibles", "Un joueur sert, l'autre annonce « bas » ou « lob » avant de retourner. 10 retours, puis changement.", 1],
      ["4", "Retour et montée", "Points joués à quatre : tous les retours doivent être des lobs, et la paire qui retourne monte.", 1]
    ],
    theme: "Jeux normaux. Une faute directe en retour coûte 2 points.",
    goals: ["9 retours sur 10 dans le court", "Je sais retourner en lob des deux côtés", "Je décide de mon retour avant la frappe du serveur"],
    tip: "Contre un gros service, pense juste : raquette devant, geste court, balle au milieu.",
    video: "padel retour de service lob",
    court: { cap: "Le retour en lob le long de la ligne, au-dessus du partenaire du serveur.", me: [1.8, 7.6], mate: [2.5, 2.5], opp: [[14.5, 3.4], [13, 7.5]], inb: [[17.4, 4], [4.2, 8.8], [1.9, 7.9]], out: [[[1.8, 7.6], [18.2, 8.6]]] } },

  { id: "montee", e: 1, name: "Monter au filet au bon moment", coups: ["Montée au filet"],
    why: "Chez les pros, plus de 80 % des points gagnants viennent de la paire au filet. Reste à y aller quand c'est possible.",
    steps: [
      "Repère le signal : ton lob passe derrière eux, ou ta balle basse les oblige à jouer sous le filet.",
      "Préviens ton partenaire (« on monte ») et partez en même temps, sur la même ligne.",
      "Avance vite pendant que ta balle voyage.",
      "Arrête-toi et fais un split-step au moment où l'adversaire frappe, même si tu n'es pas encore arrivé.",
      "Joue une première volée simple et profonde, puis gagne le dernier mètre."
    ],
    errors: [["Tu montes derrière une balle courte et haute", "Ils vont attaquer : reste au fond et attends une meilleure balle."], ["Un seul monte", "Le trou au milieu est énorme. Montez ou restez, mais à deux."], ["Tu t'arrêtes au milieu du court", "La balle arrive dans tes pieds. Traverse cette zone, ne t'y installe pas."]],
    drills: [
      ["2", "Lob, course, volée", "Un joueur lobe, sprinte vers le filet, marque son appui et joue une volée profonde sur la balle suivante. 8 répétitions, puis changement.", 1],
      ["4", "Le filet change de mains", "La paire du fond doit prendre le filet en moins de 6 coups. Si elle y arrive, elle marque et garde sa place.", 1]
    ],
    theme: "Jeux normaux. Un point gagné au filet compte double.",
    goals: ["Je monte après chaque bon lob, sans hésiter", "Je marque un appui avant ma première volée", "Avec mon partenaire, on monte ensemble presque à chaque fois"],
    tip: "Pose-toi une seule question : est-ce qu'il frappe en reculant ? Si oui, monte.",
    video: "padel montée au filet quand monter",
    court: { cap: "Le lob part, vous partez : même vitesse, même ligne.", me: [2.5, 7.5], mate: [2.5, 2.5], opp: [[17.4, 2.5], [17.4, 7.5]], out: [[[2.5, 7.5], [18.2, 2]]], moves: [[[2.5, 7.5], [7, 7.5]], [[2.5, 2.5], [7, 2.5]]] } },

  { id: "bandeja", e: 1, name: "La bandeja", coups: ["Bandeja"],
    why: "C'est le coup qui te permet de garder le filet quand on te lobe. Elle sert à continuer le point : chez les pros, l'échange se poursuit près de 9 fois sur 10 après une bandeja.",
    steps: [
      "Dès que le lob part, tourne-toi de profil et recule en pas chassés ou en pas croisés, jamais dos au filet.",
      "Monte la raquette tôt, coude haut, et pointe la balle avec l'autre main.",
      "Frappe devant toi, un peu plus bas qu'un smash, à hauteur du front environ.",
      "Coupe la balle avec un tamis légèrement ouvert et accompagne vers la cible, sans fouetter.",
      "Vise profond, vers le coin, pour que la balle reste basse après la vitre.",
      "Reviens tout de suite au filet : la bandeja n'est finie que quand tu es replacé."
    ],
    errors: [["Tu frappes trop fort", "La balle ressort haute de la vitre et on t'attaque. Vise 60 % de vitesse."], ["Tu la joues au-dessus de la tête, en déséquilibre", "Recule plus vite, avec plus de pas, pour garder la balle devant."], ["Tu restes au fond après", "Prévois deux ou trois pas vers l'avant dans ton geste."]],
    drills: [
      ["1", "Bandeja auto-lancée", "Lance la balle haut devant toi et joue une bandeja vers le coin opposé. 3 séries de 10, tamis ouvert, geste freiné."],
      ["2", "Lob contre bandeja", "L'un lobe du fond, l'autre joue la bandeja et revient toucher le filet avec sa raquette avant la suivante. Séries de 8.", 1],
      ["4", "Bandejas seulement", "La paire au filet n'a pas le droit de smasher. La paire du fond lobe autant qu'elle veut.", 1]
    ],
    theme: "Points normaux, smash interdit : toutes les balles hautes se jouent en bandeja.",
    goals: ["7 bandejas sur 10 rebondissent derrière la ligne de service", "Je suis revenu au filet avant la balle suivante", "Je tiens 5 lobs de suite sans perdre le filet"],
    tip: "Pense « volée haute » plutôt que « petit smash » : le geste devient tout de suite plus propre.",
    video: "padel bandeja technique étape par étape",
    court: { cap: "Tu recules, tu joues profond en diagonale, tu reviens.", me: [5, 7.5], mate: [7, 2.5], opp: [[17.4, 2.5], [17.4, 7.5]], out: [[[5, 7.5], [18.2, 1.2]]], moves: [[[5, 7.5], [7.4, 7.5]]] } },

  { id: "duo", e: 1, name: "Bouger à deux", coups: [],
    why: "Au padel, beaucoup de points se perdent entre les deux partenaires. Bien se déplacer ensemble vaut un nouveau coup.",
    steps: [
      "Imagine une corde de 3 à 4 m entre vous : quand l'un bouge, l'autre suit.",
      "Au filet, glissez tous les deux du côté où se trouve la balle.",
      "Celui qui est face à la balle protège sa ligne, l'autre ferme le milieu.",
      "Avancez et reculez ensemble : jamais un devant et un derrière plus de deux coups.",
      "Parlez sur chaque balle : « moi », « toi », « laisse », « monte »."
    ],
    errors: [["Personne ne joue la balle du milieu", "Mettez-vous d'accord avant le match : en général, celui qui l'a en coup droit la prend."], ["Tu restes au centre de ta moitié", "Le court se couvre selon la balle, pas selon les lignes."], ["Vous parlez seulement après la faute", "Parlez avant : c'est une information, pas un reproche."]],
    drills: [
      ["2", "Glisser ensemble", "Sans balle ou avec un lanceur : déplacez-vous au filet en gardant toujours la même distance entre vous, 30 secondes sur la droite, la gauche, l'avant et l'arrière."],
      ["4", "Annonce obligatoire", "Échange à quatre : toute balle jouée sans annonce est perdue."]
    ],
    theme: "Points normaux. Une balle gagnante au milieu compte double pour ceux qui la jouent.",
    goals: ["On a décidé qui prend le milieu", "J'annonce presque chaque balle", "On perd rarement un point entre nous deux"],
    tip: "Entre les points, dites-vous une seule chose utile, au futur : « la prochaine, on lobe ».",
    video: "padel déplacement en équipe filet",
    court: { cap: "La balle est du côté de ton partenaire : vous glissez tous les deux vers elle et vous laissez l'angle le plus loin.", me: [7, 7.6], mate: [7, 3], opp: [[17.6, 1.5], [17.6, 7]], moves: [[[7, 7.6], [7, 6]], [[7, 3], [7, 1.7]]] } },

  /* ------------------------------------------------ Étape 3 */
  { id: "placement", e: 2, name: "Placer plutôt que frapper", coups: ["Placement"],
    why: "Quatre cibles suffisent pour déplacer n'importe quelle paire. La puissance vient après.",
    steps: [
      "Commence par le milieu : deux joueurs hésitent et l'angle de retour est réduit.",
      "Passe ensuite au coin : la balle prend deux vitres et devient dure à lire.",
      "Garde les pieds pour les joueurs qui montent, et la grille pour les balles faciles à hauteur d'épaule.",
      "Joue deux ou trois fois au même endroit, puis change : c'est le changement qui surprend.",
      "Ne vise jamais une ligne : garde un mètre de marge."
    ],
    errors: [["Tu changes de cible à chaque balle", "Construis : milieu, milieu, puis coin."], ["Tu vises la vitre directement", "La balle doit toucher le sol d'abord."], ["Tu choisis au dernier moment", "Décide avant de frapper, même si le choix n'est pas parfait."]],
    drills: [
      ["2", "Trois cibles", "Pose trois repères : milieu, coin gauche, coin droit. Ton partenaire annonce la cible pendant que la balle arrive. Séries de 12.", 1],
      ["4", "Milieu, milieu, coin", "La paire au filet joue deux balles au milieu avant d'avoir le droit de viser un coin.", 1]
    ],
    theme: "Points normaux. Tu annonces ta cible à voix haute avant chaque volée.",
    goals: ["7 balles sur 10 dans la zone annoncée", "Je construis au moins 3 coups avant d'attaquer", "Je sais quel adversaire est le plus gêné, et où"],
    tip: "Le joueur le plus fatigué ou le plus agacé est souvent la meilleure cible du moment.",
    video: "padel tactique placement zones",
    court: { cap: "Tes trois cibles du filet : milieu, coin en diagonale, coin en face.", me: [7, 7.5], mate: [7, 2.5], opp: [[17.4, 2.5], [17.4, 7.5]], out: [[[7, 7.5], [18.2, 5]], [[7, 7.5], [18.7, .9]], [[7, 7.5], [18.7, 9.1]]] } },

  { id: "chiquita", e: 2, name: "La chiquita", coups: ["Chiquita"],
    why: "Une balle lente dans les pieds des volleyeurs : ils doivent la relever, et toi tu peux monter.",
    steps: [
      "Choisis une balle confortable, jamais une balle où tu es en retard.",
      "Prépare comme pour une frappe normale, puis ralentis ton geste.",
      "Frappe devant, assez bas, avec un léger effet, juste au-dessus du filet.",
      "Vise les pieds du joueur en diagonale, ou le milieu.",
      "Avance derrière ta balle : la prochaine sera haute, à toi de la jouer."
    ],
    errors: [["Trop haute", "Elle se fait attaquer. Mieux vaut un peu trop court que trop haut."], ["Tu restes au fond", "La chiquita ne prend sa valeur que si tu avances."], ["Tu en joues trop", "Alterne avec le lob : l'un rend l'autre plus efficace."]],
    drills: [
      ["2", "Dans les pieds", "Un joueur au filet, l'autre au fond. Celui du fond joue 10 chiquitas de suite. Une balle volleyée au-dessus du filet ne compte pas.", 1],
      ["4", "Lob ou chiquita", "La paire du fond n'a droit qu'à ces deux coups pour prendre le filet.", 1]
    ],
    theme: "Points normaux. Une chiquita suivie d'une volée gagnante compte triple.",
    goals: ["6 chiquitas sur 10 obligent à volleyer sous le filet", "J'avance à chaque chiquita", "J'alterne lob et chiquita sans que ça se voie"],
    tip: "Si les volleyeurs sont collés au filet, lobe. S'ils sont à mi-court, chiquita.",
    video: "padel chiquita technique",
    court: { cap: "Balle lente et basse dans les pieds, puis tu avances.", me: [2.8, 7.5], mate: [2.5, 2.5], opp: [[13, 2.5], [13, 7.5]], out: [[[2.8, 7.5], [12.6, 3]]], moves: [[[2.8, 7.5], [6.4, 7.5]]] } },

  { id: "defense", e: 2, name: "Défendre dans le coin", coups: ["Défense fond"],
    why: "La double vitre fait peur, mais elle suit toujours la même logique. Une fois comprise, tu remets des balles que l'adversaire croyait gagnées.",
    steps: [
      "Repère la première vitre touchée : c'est elle qui décide où la balle va ressortir.",
      "Vitre latérale puis fond : la balle revient vers le centre du court. Tu as deux choix. Tourner avec elle, à petits pas, raquette devant toi. Ou reculer dos au coin, la laisser passer devant toi, puis avancer pour la jouer.",
      "Fond puis latérale : la balle repart vers l'avant, le long de la vitre. Avance avec elle.",
      "Si la balle arrive vite et rebondit peu, ne la laisse pas passer : joue-la tôt, en demi-volée.",
      "Joue simple : lob haut et long, pour vous donner le temps de vous replacer."
    ],
    errors: [["Tu changes d'avis en route", "Choisis tôt entre tourner et attendre dos au coin. C'est l'hésitation qui te coince."], ["Tu cherches un coup gagnant", "En défense, ton objectif est de jouer une balle de plus."], ["Tu te retrouves dos au court", "Pivote plus tôt et garde un œil sur la balle."]],
    drills: [
      ["1", "Lancers dans le coin", "Lance la balle à la main vers le coin, observe où elle ressort sans la jouer (10 fois), puis joue-la en lob (20 fois)."],
      ["2", "Le mur", "Le joueur au filet vise uniquement le coin. L'autre doit remettre 6 balles de suite.", 1],
      ["4", "Survie", "La paire du fond gagne si elle remet 8 balles, même sans marquer.", 1]
    ],
    theme: "Points normaux. À partir de 10 frappes, le point vaut double.",
    goals: ["6 balles sur 10 remises sur double vitre", "Je sais dire à l'avance où la balle va ressortir", "J'oblige l'adversaire à jouer au moins une balle de plus"],
    tip: "Chaque balle remise fait douter celui qui croyait avoir fini le point.",
    video: "padel double vitre défense coin",
    court: { cap: "Latérale puis fond : la balle ressort vers le centre. C'est là que tu l'attends.", me: [2.9, 6.4], mate: [2.5, 2.5], opp: [[13, 2.5], [13, 7.5]], inb: [[13, 2.5], [2, 9.1], [1.1, 10], [0, 8.9], [1.8, 7]], out: [[[1.8, 7], [18.2, 2]]] } },

  { id: "smash", e: 2, name: "Le smash : choisir le bon", coups: ["Smash"],
    why: "Si tu as de la puissance, c'est ton atout, à condition de le garder pour les bonnes balles. Même chez les pros, l'efficacité du smash chute dès qu'on s'éloigne du filet.",
    steps: [
      "Évalue le lob dès qu'il part : court, tu peux finir. Long, tu joues une bandeja.",
      "Recule de profil et place-toi sous la balle, légèrement derrière elle.",
      "Arme avec le coude haut, l'autre bras pointé vers la balle.",
      "Frappe au point le plus haut, bras tendu, un peu devant toi.",
      "Près du filet : fort et assez court, pour que la balle ressorte haut. À mi-court : place plutôt vers la grille ou le milieu.",
      "Replace-toi, même si tu penses que le point est fini."
    ],
    errors: [["Tu smashes tout", "Au-delà de la moitié du court, la balle ressort de la vitre et te revient en cadeau."], ["Tu frappes balle derrière la tête", "Recule un pas de plus. Sinon, c'est ton épaule et ton dos qui paient."], ["Tu forces avec le bras", "La vitesse vient des jambes et de la rotation. Le bras reste relâché."]],
    drills: [
      ["1", "Smash auto-lancé", "Près du filet, lance la balle haut et smashe à 70 %. Observe la sortie de vitre. 3 séries de 8, avec 1 minute de repos."],
      ["2", "Je finis ou je continue ?", "Un joueur lobe à des longueurs variées. L'autre annonce « smash » ou « bandeja » avant de frapper. Séries de 8, pas plus, pour l'épaule.", 1],
      ["4", "Droit à deux smashs", "Chaque paire n'a que deux smashs par jeu. À vous de bien les choisir.", 1]
    ],
    theme: "Points normaux. Un smash gagnant vaut 2 points, un smash raté en coûte 2.",
    goals: ["J'annonce le bon choix 8 fois sur 10", "Je finis au moins 6 lobs courts sur 10", "Je ne smashe plus en déséquilibre"],
    tip: "Pas sûr à 70 % ? Joue une bandeja. Tu auras une meilleure balle deux coups plus tard.",
    video: "padel smash technique quand smasher",
    court: { cap: "Lob court : smash fort, la balle prend la vitre du fond et repart vers le filet.", me: [7.6, 7.2], mate: [7, 2.5], opp: [[17.6, 2.5], [17.6, 7.5]], out: [[[7.6, 7.2], [15, 5.8], [20, 4.8], [10.6, 3]]] } },

  { id: "vibora", e: 2, name: "La víbora", coups: ["Víbora"],
    why: "Plus agressive que la bandeja : beaucoup d'effet, une balle qui glisse et sort mal de la vitre. À travailler quand ta bandeja est solide.",
    steps: [
      "Même préparation que la bandeja : de profil, raquette haute, autre bras en équilibre.",
      "Laisse la balle un peu plus sur le côté, à hauteur du visage.",
      "Brosse le côté de la balle au lieu de la couper par-dessous : c'est la grande différence avec la bandeja.",
      "Accélère avec la rotation du corps et le transfert du poids vers l'avant. Le bras finit enroulé autour du cou, comme une écharpe.",
      "Vise la vitre latérale après le rebond, profond, puis reviens au filet."
    ],
    errors: [["Trop de force, pas assez d'effet", "Baisse la vitesse de moitié et cherche d'abord la rotation de la balle."], ["Balle dans la grille ou directement dans la vitre", "Vise un mètre plus court, avec plus de marge."], ["Tu la joues en reculant", "En retard, c'est une bandeja. La víbora se joue en équilibre."]],
    drills: [
      ["1", "Effet seulement", "Lance-toi la balle et joue à 40 %, juste pour la faire tourner. Regarde si elle glisse après la vitre. 3 séries de 10."],
      ["2", "Víbora en diagonale", "Ton partenaire lobe à mi-court. Tu vises la vitre latérale opposée. Séries de 8.", 1],
      ["4", "Bandeja, puis víbora", "Première balle haute en bandeja, la deuxième en víbora si tu es bien placé.", 1]
    ],
    theme: "Points normaux. Une víbora qui touche la vitre latérale après rebond et gêne la remise compte double.",
    goals: ["6 víboras sur 10 dans la zone", "L'effet se voit : la balle glisse en sortant de la vitre", "Je choisis bandeja ou víbora selon mon équilibre"],
    tip: "Même épaule, même préparation : si l'adversaire ne sait pas laquelle arrive, tu as déjà gagné du temps.",
    video: "padel vibora technique",
    court: { cap: "Diagonale vers la vitre latérale : la balle s'écrase dans le coin.", me: [5.8, 7.5], mate: [7, 2.5], opp: [[17.4, 3], [17.4, 7.5]], out: [[[5.8, 7.5], [16.6, .9], [17.8, 0], [19.2, .8]]], moves: [[[5.8, 7.5], [7.4, 7.5]]] } },

  /* ------------------------------------------------ Étape 4 */
  { id: "bajada", e: 3, name: "Attaquer un lob après la vitre", coups: ["Bajada"],
    why: "Un lob qui rebondit haut sur ta vitre est une occasion d'attaque. On appelle ce coup la bajada.",
    steps: [
      "Laisse passer le lob et recule vite, pour être derrière la balle quand elle ressort.",
      "Attends-la quand elle ressort haute, au-dessus de l'épaule.",
      "Prépare haut et avance vers la balle.",
      "Frappe devant, du haut vers le bas, au milieu ou dans les pieds.",
      "Suis ta balle et montez ensemble."
    ],
    errors: [["Tu attaques une balle basse", "Sous l'épaule, rejoue un lob ou une chiquita."], ["Tu frappes à 100 %", "80 % et bien placé suffisent : ils ont peu de temps."], ["Tu restes sur place", "Ton poids doit partir vers l'avant."]],
    drills: [
      ["1", "Sortie haute", "Lance la balle haut pour qu'elle rebondisse au sol puis sur la vitre. Attaque-la à la descente, vers le milieu. 3 séries de 8."],
      ["2", "Lob long, bajada", "Ton partenaire lobe près de la vitre. Tu annonces « j'attaque » ou « je lobe » avant de jouer.", 1],
      ["4", "Contre-attaque", "Le point commence toujours par un lob profond. La paire qui le reçoit choisit d'attaquer ou de relober.", 1]
    ],
    theme: "Points normaux. Un point gagné sur une sortie de vitre haute compte double.",
    goals: ["6 bajadas sur 10 dans le court, au milieu ou dans les pieds", "J'annonce mon choix à temps", "On monte derrière à chaque fois"],
    tip: "Le milieu est presque toujours libre : les deux volleyeurs s'attendent à la ligne.",
    video: "padel bajada technique",
    court: { cap: "La balle ressort haute de ta vitre : tu avances et tu frappes au milieu.", me: [3, 7.3], mate: [2.5, 2.5], opp: [[13, 2.5], [13, 7.5]], inb: [[17, 3], [1.8, 7.6], [0, 7.9], [2.4, 7.5]], out: [[[3, 7.3], [13.4, 5]]], moves: [[[3, 7.3], [6.6, 7.3]]] } },

  { id: "physique", e: 3, name: "Tenir les longs échanges", coups: ["Physique"],
    why: "La fatigue abîme d'abord tes jambes, puis tes choix. Bien gérer ton énergie, c'est déjà mieux jouer.",
    steps: [
      "Souffle à chaque frappe : ça évite de bloquer la respiration dans les échanges longs.",
      "Économise tes courses : replace-toi en marchant vite plutôt qu'en sprintant quand tu as le temps.",
      "Quand tu es dans le rouge, joue un lob haut : il vous donne quelques secondes à tous les deux.",
      "Entre les points, marche, relâche les épaules et respire lentement par le nez.",
      "Aux changements de côté, bois quelques gorgées même sans soif.",
      "En dehors du terrain, tiens tes séances M et tes séances jambes : ce sont elles qui construisent ta caisse."
    ],
    errors: [["Tu te relèves quand tu fatigues", "Garde les genoux pliés : c'est le premier signe à surveiller."], ["Tu veux raccourcir le point avec un coup risqué", "Choisis le lob, pas le smash désespéré."], ["Tu pars trop vite au premier set", "Garde de la marge sur les 4 premiers jeux."]],
    drills: [
      ["M", "Séance M", "Deux séances M par semaine, avec l'exercice de réaction. C'est court et ça se transfère directement."],
      ["2", "Le long échange", "En diagonale, 3 minutes sans s'arrêter, à rythme régulier. 1 minute de repos, 4 fois.", 0],
      ["2", "Avant, arrière", "Un joueur alterne balle courte et lob. L'autre joue tout pendant 40 secondes, puis 40 secondes de repos. 5 fois.", 1],
      ["4", "Points à rallonge", "Aucun coup gagnant avant la 8e frappe."]
    ],
    theme: "Points normaux, enchaînés sans pause pendant 8 minutes.",
    goals: ["Je tiens 5 séries de 40 secondes sans baisse de qualité", "Mon temps au spider drill s'améliore (onglet Tests)", "Je joue aussi bien au troisième set qu'au premier"],
    tip: "Regarde l'adversaire en fin d'échange : souvent, il est aussi cuit que toi.",
    video: "padel endurance exercices terrain" },

  { id: "mental", e: 3, name: "Rester dans le match", coups: ["Mental"],
    why: "Un match compte beaucoup de points perdus, même quand tu gagnes. Ce qui compte, c'est la vitesse à laquelle tu passes au suivant.",
    steps: [
      "Après chaque point, tourne-toi vers la vitre, souffle longuement une fois.",
      "Fais toujours le même petit geste : remettre le cordon, toucher la vitre, taper la main de ton partenaire.",
      "Choisis une consigne simple pour le point suivant : « lob », « pieds », « milieu ».",
      "Sur les points importants, joue ton coup le plus sûr, pas le plus beau.",
      "Après deux points perdus de suite, ralentis : prends ton temps et parlez-vous."
    ],
    errors: [["Tu repenses à la faute d'avant", "Donne-toi le droit d'être déçu jusqu'à la vitre, pas après."], ["Tu changes tout après un jeu perdu", "Change une seule chose, et laisse-lui trois ou quatre points."], ["Tu râles ou tu t'excuses sans arrêt", "Les deux pèsent sur ton partenaire. Un geste de la main suffit."]],
    drills: [
      ["M", "Respiration 4-6", "2 minutes le soir : inspire 4 secondes, souffle 6 secondes. En match, tu la retrouveras sans réfléchir."],
      ["2", "Dos au mur", "Jouez des mini-jeux en commençant à 0-30. Le but est de rester calme et simple.", 1],
      ["4", "Points de pression", "Tous les jeux commencent à 40-40. Avant chaque point, chaque paire annonce sa consigne."]
    ],
    theme: "Jeux qui commencent tous à 40-40.",
    goals: ["J'ai une routine entre les points et je la fais en match", "Je sais citer mon coup le plus sûr", "Après une série perdue, je ralentis au lieu d'accélérer"],
    tip: "Joue le point, pas le score.",
    video: "padel mental routine entre les points" },

  { id: "plan", e: 3, name: "Lire l'adversaire", coups: [],
    why: "Quatre jeux suffisent pour comprendre une paire. Ensuite, tu joues contre eux, pas seulement contre la balle.",
    steps: [
      "Pendant l'échauffement, regarde trois choses : les revers, les volées basses et qui smashe fort.",
      "Dans les deux premiers jeux, teste : quelques lobs, quelques balles au milieu, quelques balles dans les coins.",
      "Trouve le joueur et la zone qui rendent le plus de balles faciles, et insistez.",
      "S'ils collent au filet, lobez. S'ils reculent beaucoup, jouez dans les pieds. S'ils smashent tout, lobez plus long et plus haut.",
      "Au changement de côté, une question à deux : qu'est-ce qui marche, qu'est-ce qu'on arrête ?"
    ],
    errors: [["Tu joues toujours le même match", "Aie un plan A et un plan B avant d'entrer sur le court."], ["Tu changes un plan qui gagne", "Tant que ça marche, continuez."], ["Tu ne regardes que la balle", "Entre deux coups, un coup d'œil sur leur position suffit."]],
    drills: [
      ["2", "Le détective", "Jouez un tie-break, puis chacun dit à l'autre son point faible du jour. Rejouez en l'exploitant."],
      ["4", "Plan imposé", "Chaque paire choisit un plan en secret (lob, milieu, coin…). Après 4 jeux, l'autre doit deviner."]
    ],
    theme: "Un set normal. À 2-2 et 4-4, chaque paire dit à voix haute ce qu'elle change.",
    goals: ["Au bout de 4 jeux, je sais dire qui est le plus fragile et où", "On a un plan A et un plan B", "Je remplis mon journal de match avec ce qui a fait la différence"],
    tip: "Note le nom et le point faible des paires croisées en tournoi. Tu les reverras.",
    video: "padel tactique analyser adversaire" },

  { id: "tournoi", e: 3, name: "Réussir sa journée de tournoi", coups: [],
    why: "Un tournoi, c'est plusieurs matchs avec de l'attente. La gestion de la journée peut te faire gagner un tour.",
    steps: [
      "La veille : sac prêt, deux surgrips d'avance, repas habituel et coucher à l'heure.",
      "Arrive 45 minutes avant, repère le terrain et lance l'échauffement « Avant-match » de l'appli.",
      "Premiers jeux simples : service au centre, lobs hauts, zéro cadeau.",
      "Entre deux matchs : change de t-shirt, bois, mange léger et connu, reste assis à l'ombre ou au chaud.",
      "15 minutes avant le match suivant, relance-toi : trottiner, élastique, quelques départs.",
      "Le soir : « Récup après », puis note le match tant que c'est frais."
    ],
    errors: [["Tu entres froid sur le court", "Les matchs de tournoi sont souvent courts : tu n'as pas trois jeux pour te chauffer."], ["Tu testes un nouveau coup ou une nouvelle raquette", "Le jour J, joue ce que tu maîtrises."], ["Tu regardes tous les matchs debout", "Garde tes jambes pour les tiens."]],
    drills: [
      ["4", "Format tournoi", "Deux matchs courts avec 30 minutes de pause entre les deux. Répète toute ta routine, pas seulement le jeu."]
    ],
    theme: "Match court en conditions de tournoi, avec échauffement complet avant.",
    goals: ["J'ai ma liste de sac et je la suis", "Je fais l'échauffement complet avant chaque match", "Je connais mes deux coups de sécurité"],
    tip: "Le seul objectif du premier jeu : faire jouer l'adversaire sur chaque balle.",
    video: "padel préparer un tournoi conseils" }
];

// Un conseil différent chaque jour
const TIPS = [
  "Avant de servir, dis à ton partenaire où tu vas viser. Il anticipera le retour.",
  "Un lob trop long touche la vitre et reste jouable. Un lob trop court se fait smasher. Choisis ton erreur.",
  "Tiens la raquette moins fort entre les coups : ton avant-bras te remerciera au troisième set.",
  "Au filet, regarde la raquette de l'adversaire, pas la balle qui part de la tienne.",
  "Balle au milieu et tu hésites ? Joue-la en l'annonçant. Une balle jouée à deux vaut mieux qu'une balle regardée.",
  "En défense, si tu n'as pas le temps de réfléchir : lob en diagonale.",
  "Garde la main libre devant toi sur les balles hautes : elle te donne la distance et l'équilibre.",
  "Tu rates deux fois le même coup ? Baisse la vitesse, garde la cible.",
  "Change ton surgrip avant qu'il glisse, pas après.",
  "Sur balle basse au filet, plie les genoux et garde la tête de raquette plus haute que ton poignet.",
  "Contre une paire très puissante, joue lentement. Donne-leur le moins de vitesse possible à renvoyer.",
  "Le premier point du jeu se joue comme un point important : sûr et patient.",
  "Un cours est bien plus utile si tu arrives avec un seul thème. Regarde ton journal de match pour le choisir.",
  "Quand ton partenaire est sorti du court ou loin derrière, lobe haut pour lui laisser le temps de revenir.",
  "Les volées gagnantes sont souvent des volées lentes, au bon endroit.",
  "Recule sur les lobs en restant de profil : jamais en marche arrière, c'est là qu'on tombe.",
  "En fin de match, réduis tes choix : deux coups que tu maîtrises valent mieux que six.",
  "Demande à ton partenaire ce qui l'aide : certains veulent des mots, d'autres du silence.",
  "Avec le froid, la balle rebondit moins : avance d'un petit pas. Avec la chaleur, elle rebondit plus : laisse-la venir.",
  "Filme dix minutes de match depuis le fond du court. Tu verras surtout ton placement."
];

/* Détails de chaque leçon.
   eyes regard · feet jambes · hand prise et bras · place placement · head dans la tête · easy / hard pour régler la difficulté · cue mot-clé en match
   vids : [identifiant YouTube, titre, auteur s'il est connu, précision]   src : [texte, lien] */
const DETAILS = {
  prise: { eyes: "Au début, regarde ta main une fois entre les points. Ensuite, fais-le au toucher.", feet: "Mets-toi en position d'attente pour tester ta prise : elle doit rester naturelle genoux pliés.", hand: "Marteau, index un peu écarté, main en bas du manche sans dépasser.", place: "Raquette devant toi, au centre, prête des deux côtés.", head: "Souffle et relâche les épaules : la main suit.", easy: "Jongle seulement côté coup droit.", hard: "Jongle en marchant, puis en alternant face et tranche.", cue: "Marteau",
    vids: [["jQWVXCQ4oiQ", "Les seules prises à connaître au padel", "Extreme Padel", ""], ["lD0k7c1RA6E", "La prise à utiliser 95 % du temps", "Padel Now", "Vidéo courte"], ["mddKB8YwVhA", "Les prises de raquette au padel", "Padelonomics", ""]], src: [["Les prises au padel, Horizon Padel", "https://horizon-padel.fr/comment-tenir-raquette-padel-guide/"]] },
  regard: { eyes: "Eux, leur raquette, la balle, ma raquette. Toujours dans cet ordre.", feet: "Le split-step tombe au moment où tu fixes son impact.", hand: "Raquette devant, à la limite basse de ton champ de vision.", place: "De profil dès que la balle part vers la vitre : tu continues à voir la balle et le court.", head: "Décris-toi ce que tu vois : « il recule », « il est haut ».", easy: "Ne lis qu'une chose : raquette haute ou basse.", hard: "Annonce aussi le côté, à droite ou à gauche.", cue: "Raquette",
    vids: [["jRv5_Js4e2E", "La lecture d'un point : ce que les pros voient avant", "", ""]], src: [["Lire l'effet de l'adversaire, Horizon Padel", "https://horizon-padel.fr/effets-padel/"]] },
  attente: { eyes: "Sur la raquette adverse, jusqu'au contact avec la balle.", feet: "Appuis plus larges que les épaules, talons légers. Atterris, puis pousse avec la jambe opposée à la direction.", hand: "Prise relâchée, l'autre main au cœur de la raquette.", place: "Face à la balle, pas face au filet : ton corps tourne un peu avec elle.", head: "Pense « prêt » avant chaque frappe adverse.", easy: "Marque un appui au sol, sans sauter.", hard: "Enchaîne deux directions, puis retour au centre.", cue: "Hop",
    vids: [["Xpw_DlG3vi8", "Comment se déplacer et se replacer ?", "FFT, tuto padel", ""], ["6iQPDfRJs78", "Comment bien se positionner ?", "FFT, tuto padel", ""], ["hpdGd2KdPrk", "How to move your feet for padel", "", "En anglais"]] },
  fond: { eyes: "Sur la balle jusqu'à l'impact. Coup d'œil aux volleyeurs avant, jamais pendant.", feet: "Petits pas pour te régler, puis pied avant vers la cible et poids qui passe devant.", hand: "Prise marteau. Autre main sur la raquette jusqu'à la préparation, puis bras en équilibre.", place: "À une longueur de bras de la balle. Trop près, le geste se bloque.", head: "Une balle de plus, bas, au milieu.", easy: "Ton partenaire envoie à la main.", hard: "Alterne un coup droit et un revers à chaque balle.", cue: "Bas",
    vids: [["GyavSvX_ggI", "Comment maîtriser son coup droit et son revers ?", "FFT, tuto padel", ""], ["ljnaiixu-6w", "Bien se placer par rapport à la balle", "", ""], ["ovI31bdGBWE", "Technique du coup droit en fond de piste", "Julien Bondia", ""]] },
  vitre: { eyes: "Suis la balle sans la lâcher : rebond, vitre, puis ton tamis. Tes épaules tournent avec tes yeux.", feet: "Pas chassés vers l'arrière, puis un pas vers l'avant pour frapper. Pointe du pied avant vers le terrain adverse, pour ménager le genou.", hand: "Raquette basse et déjà en arrière avant que la balle touche la vitre.", place: "Garde un bon mètre entre toi et la vitre.", head: "J'ai le temps.", easy: "Ton partenaire lance la balle à la main contre la vitre.", hard: "Annonce ta cible pendant que la balle est sur la vitre.", cue: "Laisse",
    vids: [["JO6tO1ZUJA4", "6 conseils en défense avec la vitre", "Laura Clergue", ""], ["ZBsQao2XDfU", "Sortie de vitre en coup droit", "Julien Bondia", ""], ["8fbrOSPFn88", "Sortie de vitre en revers", "Julien Bondia", ""]], src: [["Sortie de vitre de revers, Padel Magazine", "https://padelmagazine.fr/sortie-de-vitre-de-revers-techniquement-comment-la-jouer/"]] },
  lob: { eyes: "Avant : la distance entre les volleyeurs et le filet. Pendant : la balle. Après : leurs pieds, pour savoir si tu montes.", feet: "Fléchis sous la balle, puis pousse vers le haut et vers l'avant.", hand: "Tamis ouvert, poignet stable, main qui finit au-dessus de l'épaule.", place: "Derrière la balle, jamais dessous à la verticale.", head: "Haut et long, sans me presser.", easy: "Lobe tout droit, sans adversaire au filet.", hard: "Lobe en mouvement, après une sortie de vitre.", cue: "Haut",
    vids: [["6a3v13ABJKo", "Comment perfectionner le lob ?", "FFT, tuto padel", ""], ["rD3QzM7a6Ss", "Quand lober ?", "Laura Clergue", ""], ["Rix1sKuZIyA", "Les 3 types de lobs", "Julien Bondia", ""]] },
  volee: { eyes: "Sur la raquette du joueur du fond, puis sur la balle jusqu'au tamis.", feet: "Split-step, puis un pas court en avant vers la balle. Les genoux descendent sur balle basse, pas la raquette.", hand: "Prise marteau, tête de raquette au-dessus du poignet, main ferme à l'impact.", place: "À 3 m du filet environ. Avance d'un pas si ta volée les gêne, recule d'un pas si tu sens le lob.", head: "Je bloque, je ne frappe pas.", easy: "Volées à la main, à 3 m l'un de l'autre.", hard: "Alterne une volée basse et une balle haute.", cue: "Devant",
    vids: [["lZSLmBuItms", "Comment assurer ses volées ?", "FFT, tuto padel", ""], ["abwccyLA0Mo", "Les déplacements à la volée", "", ""], ["GW_qQ1W89-I", "Améliorer sa volée de coup droit", "", ""]] },
  service: { eyes: "Un regard sur la position du receveur, puis la balle, du lâcher jusqu'à l'impact.", feet: "De profil, pied avant vers la cible. La jambe arrière part vers le filet juste après la frappe.", hand: "Prise marteau, tamis un peu ouvert pour couper.", place: "Assez près du centre pour rejoindre vite ta moitié de filet.", head: "Je choisis la zone avant de faire rebondir la balle.", easy: "Sers sans monter, seulement pour la précision.", hard: "Ton partenaire annonce la zone au moment où tu lâches la balle.", cue: "Et j'avance",
    vids: [["46NdJPmY26w", "Comment bien servir ?", "FFT, tuto padel", ""], ["gc2-ZLwwm6U", "Le service au padel, étape par étape", "", ""]] },
  retour: { eyes: "Sur la main et la raquette du serveur, puis sur le rebond.", feet: "Split-step à sa frappe, puis pivote : la hanche s'ouvre vers la vitre si la balle est profonde.", hand: "Préparation très courte, raquette déjà devant.", place: "Laisse-toi un mètre avec la vitre latérale.", head: "Décision prise avant : lob ou bas.", easy: "Le serveur sert à mi-vitesse, toujours au même endroit.", hard: "Il varie les zones et monte à chaque fois.", cue: "Remets",
    vids: [["xoofpvZf0gg", "Réussir son retour, avant et après la vitre", "", ""], ["EPUEBT-yhWY", "Quelle tactique au retour de service ?", "Julien Bondia", ""]] },
  montee: { eyes: "Pendant ta course, regarde l'adversaire, pas le filet.", feet: "Grandes foulées au départ, petits pas à la fin, puis split-step à sa frappe.", hand: "Remonte la raquette pendant la course : tu arrives prêt à volleyer.", place: "Sur la même ligne que ton partenaire.", head: "Il recule ? J'y vais.", easy: "Monte en marchant vite, sans balle, juste pour caler l'arrêt.", hard: "Monte, volley, recule sur un lob, puis remonte.", cue: "On monte",
    vids: [["IGVoTYbTC5Q", "Tactiques pour dominer au filet", "", ""], ["BQtsA0bdado", "Le placement à la volée", "", "Le principe de l'attaque en escalier"], ["nlk9krcn36M", "Prendre le filet, mais comment ?", "Andoni Bardasco", "Vidéo courte"]] },
  bandeja: { eyes: "Sur la balle dès qu'elle quitte leur raquette. Regarde le coin visé une seconde avant, pas à la frappe.", feet: "Premier pas arrière avec le pied du côté de la raquette, puis pas chassés ou croisés. Pied avant vers la cible à l'impact.", hand: "Prise marteau, coude haut, geste qui finit devant toi sans fouetter.", place: "La balle reste devant toi. Si elle passe derrière, laisse-la à la vitre.", head: "Je garde le filet.", easy: "Lobs courts lancés à la main.", hard: "Un lob sur deux part sur ton revers : contourne-le ou laisse passer.", cue: "Freine",
    vids: [["hI2r6J3sjMo", "La technique de la bandeja", "Julien Bondia", ""], ["Zs21_ouUbQ4", "Les bases de la bandeja", "", "Très détaillée, 25 min"], ["_apNezoNOXM", "Que faire après un lob ?", "Julien Bondia", ""]] },
  duo: { eyes: "La balle devant toi, ton partenaire du coin de l'œil.", feet: "Pas chassés, en même temps que lui.", hand: "Garde la raquette au centre, prête pour la balle du milieu.", place: "3 à 4 m entre vous, quel que soit l'endroit du court.", head: "On bouge à deux.", easy: "Marchez en vous tenant à la même distance, sans balle.", hard: "Croisez-vous une fois sur un lob, puis gardez les nouveaux côtés.", cue: "Ensemble",
    vids: [["DY6jQ47jhIM", "Les bases du positionnement", "", ""], ["XT1xvdWh8_g", "Le placement dans la maison", "Julien Bondia", ""]] },
  placement: { eyes: "Cherche l'espace libre pendant que la balle vient vers toi, puis reviens sur elle.", feet: "Arrive tôt : on ne place bien qu'avec des appuis arrêtés.", hand: "Même préparation pour toutes les cibles, le tamis décide à la fin.", place: "Après ta frappe, décale-toi du côté où part la balle.", head: "Milieu, milieu, coin.", easy: "Deux cibles seulement.", hard: "Ta cible est annoncée au dernier moment.", cue: "Milieu",
    vids: [["VLVW7FV06Aw", "Les bonnes zones à viser en attaque", "", "Vidéo courte"], ["xXKxyOuly2g", "Étirer le jeu sur un joueur", "", ""]] },
  chiquita: { eyes: "Avant de jouer, regarde leur distance au filet. À l'impact, la balle.", feet: "Appuis bas, puis enchaîne tout de suite deux pas vers l'avant.", hand: "Main souple, geste ralenti. Le tamis reste derrière la balle.", place: "Joue-la dans le court, pas collé à la vitre.", head: "Lent et bas.", easy: "Vise simplement une zone derrière le filet, sans volleyeur.", hard: "Enchaîne chiquita, montée, volée.", cue: "Doux",
    vids: [["_pAwDfJA7ZQ", "La chiquita : 3 astuces pour reprendre le filet", "", ""]] },
  defense: { eyes: "Sur la balle d'un bout à l'autre, en tournant la tête avec elle.", feet: "Beaucoup de petits pas. Si tu tournes, c'est tout le corps qui tourne, pas seulement le buste.", hand: "Raquette devant toi, basse. Protège ton visage si tu joues la balle contre la vitre.", place: "Soit tu tournes avec la balle, soit tu attends dos au coin et tu avances.", head: "Une balle de plus.", easy: "Balles lancées à la main, lentes et hautes.", hard: "Ton partenaire varie : vitre latérale seule ou double vitre.", cue: "Tourne",
    vids: [["IFOYg5jrhjU", "Tout savoir sur la double vitre", "", ""], ["gJvkgHDGm38", "La double vitre", "Julien Bondia", ""]], src: [["Vitre latérale et double vitre, Padel Magazine", "https://padelmagazine.fr/tutoriel-padel-defendre-la-vitre-laterale-et-la-doble-pared/"]] },
  smash: { eyes: "Sur la balle, tête haute jusqu'après l'impact. Baisser les yeux trop tôt envoie la balle dans le filet.", feet: "Recule de profil, place-toi, puis pousse avec la jambe arrière.", hand: "Bras relâché, coude haut, l'autre main vise la balle.", place: "Balle légèrement devant la tête, côté raquette.", head: "Court, je finis. Long, je garde.", easy: "Smash sans élan, à 50 %.", hard: "Enchaîne une bandeja, puis un smash sur le lob suivant.", cue: "Court ?",
    vids: [["Zf4nT3Vrd7w", "Comment effectuer un smash ?", "FFT, tuto padel", ""], ["P0VwRTaz8qA", "Le smash par 3", "Julien Bondia", "Pour plus tard"]] },
  vibora: { eyes: "Sur le côté de la balle que tu vas brosser.", feet: "Deux pieds au sol au début, de trois quarts. Pointe du pied avant vers l'adversaire, pour protéger le genou.", hand: "Raquette au-dessus de l'épaule, l'autre main pointée vers la vitre latérale.", place: "Balle devant toi, à hauteur du visage. Jamais derrière : c'est l'épaule qui prend.", head: "L'effet avant la vitesse.", easy: "Sans adversaire, à 40 %.", hard: "Alterne vitre latérale et milieu lent.", cue: "Brosse",
    vids: [["ixsjrFeK9qQ", "6 conseils pour la víbora", "Laura Clergue", ""], ["RUxXaNEEJ3E", "La víbora décortiquée", "Julien Bondia", ""], ["iRHtOuUVLiw", "Exercices sur la víbora", "Julien Bondia", ""]], src: [["La víbora, comment la réaliser, Padel Magazine", "https://padelmagazine.fr/la-vibora-comment-la-realiser/"]] },
  bajada: { eyes: "Sur la balle à la sortie de vitre. Le trou au milieu, tu l'as repéré avant.", feet: "Recule vite, arrête-toi, puis avance dans la frappe.", hand: "Raquette haute dès le recul.", place: "Derrière la balle, pour la frapper devant ton pied avant.", head: "Haute, j'attaque. Basse, je lobe.", easy: "Balle lancée haut à la main.", hard: "Deux volleyeurs en face, qui défendent vraiment.", cue: "Avance",
    vids: [["cBR4nb6hhxU", "La bajada", "Loïc Le Panse", ""], ["z70-6TDjJK8", "Où jouer ses bajadas ?", "", "Vidéo courte"], ["pcKE02IhQ7Q", "Fix your padel bajada in 7 minutes", "Mauri Andrini", "En anglais"]] },
  physique: { eyes: "Quand tu fatigues, ton regard tombe au sol. Relève-le vers l'adversaire.", feet: "Plus de petits pas, moins de grandes foulées : tu freines moins fort.", hand: "Relâche la main entre chaque frappe, l'avant-bras se fatigue avant le reste.", place: "Un bon replacement t'économise un sprint au coup suivant.", head: "Je souffle à chaque frappe.", easy: "20 secondes d'effort, 40 de repos.", hard: "40 secondes d'effort, 20 de repos.", cue: "Souffle",
    vids: [["_H8PX1sWLt0", "De la préparation physique à la récupération", "Johan Bergeron", ""]] },
  mental: { eyes: "Après un point perdu, pose les yeux sur ton tamis ou sur la vitre, pas sur le score.", feet: "Marche lentement vers le fond entre les points, dos droit.", hand: "Change la raquette de main pour relâcher le bras.", place: "Rapproche-toi de ton partenaire entre les points importants.", head: "Une consigne simple, tournée vers la suite.", easy: "Garde une seule habitude : souffler face à la vitre.", hard: "Tiens ta routine tout un match, même en menant largement.", cue: "Suivant",
    vids: [["QpUUNR19VM8", "Tu perds parce que tu craques mentalement", "Jean-Michel Péquery", "Entretien avec un préparateur mental"]] },
  plan: { eyes: "Entre deux coups : leurs positions. Entre deux points : leur attitude.", feet: "Regarde aussi les leurs : celui qui ne fléchit plus est à jouer.", hand: "Note leur prise : une prise fermée souffre souvent sur les volées de revers.", place: "Rejouez la zone où ils hésitent entre eux.", head: "Qu'est-ce qui les gêne ?", easy: "Cherche une seule faiblesse par set.", hard: "Change volontairement de plan à 3-3, puis compare.", cue: "Insiste",
    vids: [["jRv5_Js4e2E", "La lecture d'un point : ce que les pros voient avant", "", ""], ["xXKxyOuly2g", "Une stratégie pour gagner plus de matchs", "", ""]] },
  tournoi: { eyes: "À l'échauffement, regarde les adversaires plus que tes propres balles.", feet: "Réveille-les avant d'entrer : corde, pas chassés, trois départs.", hand: "Surgrip neuf la veille, pas dix minutes avant.", place: "Repère les vitres et le rebond du court pendant les premières balles.", head: "Simple au début, ambitieux ensuite.", easy: "Un seul match amical avec toute la routine.", hard: "Deux matchs dans la même matinée.", cue: "Fais jouer",
    vids: [["gddHvdyzYg8", "Comment bien s'échauffer ?", "FFT, tuto padel", ""], ["LPHInu-Zvlg", "60 tournois en 1 an : 11 enseignements", "", ""]] }
};
