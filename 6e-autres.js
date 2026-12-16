window.DONNEES = window.DONNEES || {};
var SRC_AUTRES = "Programme de cycle 3. Contenu de démonstration, À valider par l'enseignant avant usage (je n'ai pas encore vérifié ce programme sur Eduscol).";
function fChap(id, titre, domaine, lecon, ess, comp, qcm){
  return {id:id, titre:titre, domaine:domaine, prete:true, lecon:lecon, essentiel:ess,
    competences: comp.map(function(c){ return c.split("|"); }),
    qcm: qcm.map(function(q){ return {q:q[0], o:q[1], r:q[2], e:q[3]}; })};
}
function fMat(cle, titre, chap){
  window.DONNEES["6e-" + cle] = {titre: titre + " 6ème", source: SRC_AUTRES, chapitres: [chap]};
}
fMat("fr", "Français", fChap("fr-sujet", "Le sujet et le verbe", "Grammaire",
 ["Une phrase simple contient un verbe conjugué et un sujet. Le sujet dit qui fait l'action ou de qui on parle.",
  "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Dans « Les élèves lisent un livre », le sujet est « Les élèves »."],
 ["Le verbe conjugué s'accorde avec son sujet.", "Pour trouver le sujet : Qui est-ce qui + le verbe.", "Sujet pluriel : le verbe est au pluriel."],
 ["Langue|Je sais repérer le sujet d'un verbe.", "Langue|Je sais accorder le verbe avec son sujet."],
 [["Dans « Les oiseaux chantent », quel est le sujet ?", ["Les oiseaux","chantent","Les"], 0, "Qui est-ce qui chante ? Les oiseaux."],
  ["Complète : Mes amis (jouer) au ballon.", ["joue","jouent","jouons"], 1, "Le sujet « Mes amis » est pluriel, donc le verbe aussi."]]));
fMat("hg", "Histoire-géographie", fChap("hg-neolithique", "La révolution néolithique", "Histoire : les débuts de l'humanité",
 ["Pendant des centaines de milliers d'années, les êtres humains sont nomades : ils chassent, pêchent et cueillent pour se nourrir.",
  "Il y a environ 10 000 ans, au Proche-Orient, des groupes humains commencent à cultiver des plantes et à élever des animaux. Ils deviennent sédentaires et construisent des villages : c'est la révolution néolithique."],
 ["Chasseurs-cueilleurs : nomades.", "Agriculteurs-éleveurs : sédentaires.", "Début de l'agriculture : il y a environ 10 000 ans."],
 ["Se repérer dans le temps|Je sais situer la révolution néolithique sur une frise.", "Raisonner|Je sais expliquer ce qui change quand on devient agriculteur."],
 [["Que fait un groupe nomade ?", ["Il cultive des champs","Il se déplace pour chasser et cueillir","Il construit une ville"], 1, "Nomade veut dire qui se déplace."],
  ["Que veut dire sédentaire ?", ["Qui reste installé au même endroit","Qui voyage beaucoup","Qui chasse"], 0, "Les agriculteurs restent près de leurs champs."]]));
fMat("emc", "EMC", fChap("emc-devise", "La devise de la République", "Les valeurs de la République",
 ["La devise de la République française est : Liberté, Égalité, Fraternité. On la trouve sur les mairies et les écoles.",
  "La liberté permet d'agir dans le respect des autres. L'égalité veut dire que tous ont les mêmes droits. La fraternité, c'est la solidarité entre les citoyens."],
 ["Devise : Liberté, Égalité, Fraternité.", "Égalité : les mêmes droits pour tous.", "Fraternité : solidarité et respect."],
 ["Respecter les autres|Je sais citer et expliquer la devise.", "S'engager|Je sais donner un exemple de solidarité à l'école."],
 [["Quelle est la devise de la République française ?", ["Liberté, Égalité, Fraternité","Travail, Famille, Patrie","Unité, Force, Paix"], 0, "C'est la devise inscrite sur les mairies."],
  ["Que veut dire l'égalité ?", ["Tout le monde pense pareil","Tout le monde a les mêmes droits","Il n'y a pas de règles"], 1, "L'égalité concerne les droits."]]));
fMat("en", "Anglais", fChap("en-intro", "Se présenter", "Communication orale",
 ["Pour se présenter en anglais : My name is Sam. I am twelve years old. I live in Créteil.",
  "Pour poser des questions : What is your name ? How old are you ? Where do you live ?"],
 ["My name is... : je m'appelle...", "I am... years old : j'ai... ans.", "I live in... : j'habite à..."],
 ["Parler|Je sais me présenter en trois phrases.", "Interagir|Je sais répondre à How old are you ?"],
 [["Comment dit-on « j'ai douze ans » ?", ["I have twelve years","I am twelve years old","I am twelve year"], 1, "En anglais, on utilise le verbe être."],
  ["Que veut dire Where do you live ?", ["Quel âge as-tu ?","Où habites-tu ?","Comment t'appelles-tu ?"], 1, "Where veut dire où."]]));
fMat("pc", "Physique-chimie", fChap("pc-etats", "Les états de la matière", "Matière, mouvement, énergie, information",
 ["La matière existe sous trois états : solide (forme propre), liquide (prend la forme du récipient) et gaz (occupe tout l'espace disponible).",
  "L'eau gèle à 0 degré, fond à 0 degré et bout à 100 degrés (pression normale). Passer de liquide à gaz s'appelle la vaporisation."],
 ["Trois états : solide, liquide, gaz.", "Fusion : solide vers liquide. Vaporisation : liquide vers gaz.", "L'eau fond à 0 degré et bout à 100 degrés."],
 ["Démarche scientifique|Je sais nommer les changements d'état.", "Outils|Je sais lire un thermomètre."],
 [["Comment s'appelle le passage de liquide à gaz ?", ["Fusion","Vaporisation","Solidification"], 1, "Le liquide devient de la vapeur."],
  ["À quelle température l'eau bout-elle (pression normale) ?", ["0 degré","50 degrés","100 degrés"], 2, "L'eau bout à 100 degrés."]]));
fMat("svt", "SVT", fChap("svt-vegetaux", "Les besoins des végétaux", "Le vivant et ses fonctions",
 ["Une plante verte a besoin de lumière, d'eau, de sels minéraux et de dioxyde de carbone (présent dans l'air) pour vivre et grandir.",
  "Elle fabrique sa propre matière : c'est pourquoi on dit qu'elle est productrice."],
 ["Besoins : lumière, eau, sels minéraux, dioxyde de carbone.", "La plante verte fabrique sa propre matière.", "Sans lumière, elle dépérit."],
 ["Démarche scientifique|Je sais concevoir une expérience sur un besoin des plantes.", "Communiquer|Je sais présenter mes résultats."],
 [["Quel gaz de l'air les plantes vertes utilisent-elles ?", ["Le dioxyde de carbone","L'hélium","Le butane"], 0, "Elles le prennent dans l'air."],
  ["Que devient une plante privée de lumière ?", ["Elle grandit plus vite","Elle dépérit","Rien ne change"], 1, "Elle ne peut plus fabriquer sa matière."]]));
fMat("techno", "Technologie", fChap("techno-besoin", "Besoin, fonction et matériaux", "Design, innovation et créativité",
 ["Un objet technique est créé pour répondre à un besoin. Sa fonction d'usage dit à quoi il sert : un vélo sert à se déplacer.",
  "Il est fabriqué avec des matériaux choisis pour leurs propriétés : métaux, plastiques, bois, verre. On tient compte du besoin, du coût et de l'environnement."],
 ["Objet technique : il répond à un besoin.", "Fonction d'usage : à quoi il sert.", "Le matériau est choisi selon ses propriétés."],
 ["Concevoir|Je sais identifier le besoin auquel répond un objet.", "Analyser|Je sais citer deux matériaux et leurs propriétés."],
 [["Quelle est la fonction d'usage d'un cartable ?", ["Transporter ses affaires","Faire du bruit","Éclairer"], 0, "Il sert à transporter."],
  ["Pourquoi choisit-on du plastique pour une bouteille ?", ["Il est léger et étanche","Il est très lourd","Il brille"], 0, "Léger et étanche : adapté au besoin."]]));
fMat("arts", "Arts plastiques", fChap("arts-couleur", "La couleur", "Expérimenter, produire, créer",
 ["Les trois couleurs primaires sont le jaune, le magenta et le cyan : on ne peut pas les obtenir par mélange.",
  "En mélangeant deux primaires, on obtient une secondaire : jaune et cyan donnent du vert. Deux couleurs complémentaires sont face à face sur le cercle chromatique."],
 ["Primaires : jaune, magenta, cyan.", "Deux primaires mélangées : une secondaire.", "Complémentaires : face à face sur le cercle."],
 ["Expérimenter|Je sais obtenir une couleur secondaire par mélange.", "S'exprimer|Je sais choisir des couleurs pour exprimer une ambiance."],
 [["Que donne le mélange de jaune et de cyan ?", ["Du vert","Du rouge","Du noir"], 0, "Jaune et cyan donnent du vert."],
  ["Où sont les couleurs complémentaires ?", ["Côte à côte","Face à face sur le cercle","Au centre"], 1, "Elles sont opposées."]]));
fMat("musique", "Éducation musicale", fChap("mus-son", "Les caractéristiques du son", "Percevoir et produire",
 ["Un son a quatre caractéristiques : la hauteur (grave ou aigu), l'intensité (fort ou doux), la durée (court ou long) et le timbre.",
  "Le timbre distingue une flûte d'un violon. En musique, piano veut dire jouer doucement et forte veut dire jouer fort."],
 ["Hauteur : grave ou aigu.", "Intensité : fort ou doux.", "Timbre : ce qui distingue les instruments."],
 ["Écouter|Je sais décrire un son avec ces mots.", "Produire|Je sais jouer fort puis doucement."],
 [["Quelle caractéristique distingue une flûte d'un violon ?", ["Le timbre","La durée","Le silence"], 0, "Le timbre est la couleur du son."],
  ["Que veut dire piano en musique ?", ["Jouer doucement","Jouer vite","Jouer fort"], 0, "Piano veut dire doucement."]]));
fMat("eps", "EPS", fChap("eps-echauffement", "S'échauffer et gérer son effort", "Développer sa motricité",
 ["L'échauffement prépare le corps à l'effort et réduit le risque de blessure. Il est progressif : course lente, puis articulations, puis gestes proches de l'activité.",
  "On boit de l'eau pendant l'effort, puis on récupère en marchant et en s'étirant doucement."],
 ["Échauffement : progressif, du lent au rapide.", "Boire de l'eau pendant l'effort.", "Récupérer après l'effort."],
 ["S'organiser|Je sais conduire un échauffement seul.", "Prendre soin de soi|Je sais repérer quand je suis essoufflé."],
 [["À quoi sert l'échauffement ?", ["À préparer le corps","À se fatiguer","À gagner du temps"], 0, "Il prépare et protège."],
  ["Comment doit être un échauffement ?", ["Brutal","Progressif","Inexistant"], 1, "On monte l'intensité peu à peu."]]));
