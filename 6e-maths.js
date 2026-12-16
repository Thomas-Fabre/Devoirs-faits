window.DONNEES = window.DONNEES || {};
window.DONNEES["6e-maths"] = {
 titre: "Mathématiques 6ème",
 source: "Programme de cycle 3, BO n°16 du 17 avril 2025, en vigueur en 6ème depuis la rentrée 2025. Intitulés des chapitres : À valider par l'enseignant.",
 chapitres: [
  {id:"fractions", titre:"Les fractions", domaine:"Nombres, calcul et résolution de problèmes", prete:true,
   lecon:[
    "Une fraction partage une unité en parts égales. Dans 3/4, le dénominateur 4 dit en combien de parts égales on partage l'unité. Le numérateur 3 dit combien de parts on prend.",
    "3/4 veut dire 3 fois 1/4. Donc 1/4 + 1/4 + 1/4 = 3/4.",
    "Sur une droite graduée, on partage l'unité en 4 : 3/4 est à la troisième graduation après 0. Quand le numérateur dépasse le dénominateur, la fraction est plus grande que 1 : 5/4 = 1 + 1/4.",
    "Fraction d'une quantité : pour prendre 3/4 de 20 euros, on calcule d'abord 1/4 de 20 (20 ÷ 4 = 5), puis 3 fois ce résultat : 3 × 5 = 15 euros.",
    "Comparer : avec le même dénominateur, la plus grande fraction a le plus grand numérateur (5/7 > 3/7). Avec le même numérateur, plus on partage en parts, plus les parts sont petites (1/3 > 1/5).",
    "Fractions décimales : 1/10 = 0,1 ; 7/10 = 0,7 ; 1/100 = 0,01."],
   essentiel:[
    "Dénominateur = en combien de parts égales on partage l'unité.",
    "Numérateur = combien de parts on prend.",
    "a/b = a fois 1/b.",
    "Fraction d'une quantité : diviser par le dénominateur, puis multiplier par le numérateur.",
    "Même dénominateur : le plus grand numérateur gagne. Même numérateur : le plus petit dénominateur gagne.",
    "7/10 = 0,7 ; 1/100 = 0,01."],
   schemaLegende:"Bande unité partagée en 4 parts égales : 3 parts hachurées représentent 3/4. La droite graduée montre 0, 1/4, 2/4, 3/4 et 1.",
   schema:"<svg viewBox='0 0 440 190' role='img' aria-label='Bande partagée en 4 parts dont 3 hachurées, et droite graduée de 0 à 1'><defs><pattern id='h' width='8' height='8' patternUnits='userSpaceOnUse' patternTransform='rotate(45)'><rect width='8' height='8' fill='#fff'/><line x1='0' y1='0' x2='0' y2='8' stroke='#000' stroke-width='4'/></pattern></defs><g stroke='#000' stroke-width='3'><rect x='20' y='20' width='100' height='50' fill='url(#h)'/><rect x='120' y='20' width='100' height='50' fill='url(#h)'/><rect x='220' y='20' width='100' height='50' fill='url(#h)'/><rect x='320' y='20' width='100' height='50' fill='#fff'/><line x1='20' y1='140' x2='420' y2='140'/></g><g stroke='#000' stroke-width='3'><line x1='20' y1='130' x2='20' y2='150'/><line x1='120' y1='130' x2='120' y2='150'/><line x1='220' y1='130' x2='220' y2='150'/><line x1='320' y1='130' x2='320' y2='150'/><line x1='420' y1='130' x2='420' y2='150'/></g><g font-size='18' text-anchor='middle' fill='currentColor'><text x='20' y='175'>0</text><text x='120' y='175'>1/4</text><text x='220' y='175'>2/4</text><text x='320' y='175'>3/4</text><text x='420' y='175'>1</text><text x='220' y='100'>3/4 de la bande</text></g></svg>",
   competences:[
    ["Représenter","Je sais représenter une fraction sur une bande ou une droite graduée."],
    ["Calculer","Je sais calculer une fraction d'une quantité."],
    ["Raisonner","Je sais comparer deux fractions et expliquer pourquoi."],
    ["Chercher","Je sais résoudre un problème de partage avec des fractions."],
    ["Communiquer","Je sais expliquer à l'oral ce que veulent dire numérateur et dénominateur."]],
   qcm:[
    {q:"Dans la fraction 5/8, quel est le dénominateur ?",o:["5","8","13"],r:1,e:"Le dénominateur est le nombre du bas : il donne le nombre de parts égales de l'unité."},
    {q:"3/4 est égal à...",o:["3 fois 1/4","3 + 4","1/4 de 3"],r:0,e:"a/b veut dire a fois 1/b."},
    {q:"Combien font 3/4 de 20 euros ?",o:["5 euros","15 euros","24 euros"],r:1,e:"20 ÷ 4 = 5, puis 5 × 3 = 15."},
    {q:"Quelle fraction est la plus grande : 3/7 ou 5/7 ?",o:["3/7","5/7","Elles sont égales"],r:1,e:"Même dénominateur : le plus grand numérateur donne la plus grande fraction."},
    {q:"Quelle fraction est la plus grande : 1/3 ou 1/5 ?",o:["1/3","1/5","Elles sont égales"],r:0,e:"Même numérateur : partager en 3 donne des parts plus grandes que partager en 5."},
    {q:"7/10 s'écrit en nombre décimal...",o:["0,07","0,7","7,10"],r:1,e:"7 dixièmes = 0,7."}],
   podcast:[
    ["Léa","Bienvenue dans le podcast Maths facile. Aujourd'hui : les fractions."],
    ["Sam","Léa, une fraction, c'est quoi exactement ?"],
    ["Léa","C'est un partage. Imagine une pizza coupée en 4 parts égales. Le 4, en bas, c'est le dénominateur : le nombre de parts."],
    ["Sam","Et si je mange 3 parts ?"],
    ["Léa","Tu manges 3 quarts de pizza, on écrit 3 sur 4. Le 3 est le numérateur : les parts que tu prends."],
    ["Sam","Et 3 quarts de 20 euros ?"],
    ["Léa","On divise 20 par 4, ça fait 5. Puis on multiplie par 3 : 15 euros."],
    ["Sam","Super. Je retiens : on divise par le bas, on multiplie par le haut."],
    ["Léa","Exactement. À bientôt pour le prochain épisode !"]],
   audioUrl:null, videoUrl:null},
  {id:"entiers", titre:"Nombres entiers et décimaux", domaine:"Nombres, calcul et résolution de problèmes", prete:false},
  {id:"operations", titre:"Opérations et calcul mental", domaine:"Nombres, calcul et résolution de problèmes", prete:false},
  {id:"proportionnalite", titre:"Proportionnalité", domaine:"Proportionnalité", prete:false},
  {id:"grandeurs", titre:"Longueurs, aires, angles, durées", domaine:"Grandeurs et mesures", prete:false},
  {id:"geometrie", titre:"Droites, polygones, cercle, symétrie", domaine:"Espace et géométrie", prete:false},
  {id:"donnees", titre:"Données, graphiques et probabilités", domaine:"Organisation et gestion de données, probabilités", prete:false},
  {id:"algo", titre:"Initiation à la pensée informatique", domaine:"Algorithmique et programmation", prete:false}
 ]
};
