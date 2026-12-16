var ADAPTS = [
 {nom:"Dyslexie", preset:{police:"lexend", inter:20, taille:120, theme:"creme"},
  conseils:["Police Lexend, interlignage large, fond crème (bouton ci-dessous).","Lecture à voix haute avec le bouton Écouter.","Phrases courtes, mots clés en gras, un seul exercice visible à la fois."]},
 {nom:"Dysorthographie et dysgraphie", preset:null,
  conseils:["Privilégier les réponses cliquables (QCM) plutôt que l'écriture.","Fournir une banque de mots avant les exercices.","Ne pas pénaliser l'orthographe en dehors des exercices de français."]},
 {nom:"Dyscalculie", preset:null,
  conseils:["Schémas et manipulations avant les calculs.","Tables de multiplication et droites graduées toujours disponibles.","Une étape de calcul par ligne."]},
 {nom:"Dyspraxie", preset:{taille:130, chrono:true},
  conseils:["Grands boutons, peu de saisie au clavier.","Pas de chronomètre obligatoire (réglage appliqué).","Documents imprimés avec espaces d'écriture agrandis."]},
 {nom:"TDA/H et attention", preset:{anim:true, chrono:true, taille:110},
  conseils:["Séquences courtes de 5 à 10 minutes, une consigne à la fois.","Animations réduites et pas de chronomètre (réglage appliqué).","Cocher chaque étape terminée pour garder le fil."]},
 {nom:"Dysphasie et langage", preset:null,
  conseils:["Phrases très courtes, vocabulaire illustré.","Pictogrammes et schémas à côté de chaque consigne.","Laisser le temps de répondre à l'oral."]},
 {nom:"Déficience visuelle", preset:{theme:"contraste", taille:180, police:"atkinson", inter:20},
  conseils:["Contraste élevé, texte agrandi (bouton ci-dessous).","Compatible avec les lecteurs d'écran (VoiceOver, TalkBack) : les schémas ont un texte alternatif.","Zoom du navigateur possible jusqu'à 200 pour cent."]},
 {nom:"Déficience auditive", preset:null,
  conseils:["Podcasts : lire la transcription écrite sous le lecteur.","Vidéo résumé : le texte s'affiche à l'écran en même temps.","Privilégier schémas et pictogrammes ; LSF quand une vidéo existe."]},
 {nom:"Handicap moteur", preset:{taille:130, chrono:true},
  conseils:["Navigation possible au clavier (touche Tab).","Grandes zones à toucher, aucun geste complexe.","Pas de chronomètre obligatoire (réglage appliqué)."]},
 {nom:"Autisme (TSA)", preset:{anim:true, theme:"clair"},
  conseils:["Interface calme, sans animation (réglage appliqué).","Structure identique à chaque chapitre : leçon, essentiel, exercices.","Consignes explicites, sans sous-entendus ni humour implicite."]},
 {nom:"Déficience intellectuelle (FALC)", preset:{taille:130, inter:20},
  conseils:["Textes en Facile à lire et à comprendre : bientôt disponible pour chaque chapitre.","Une idée par phrase, des images à côté des mots difficiles.","Pictogrammes ARASAAC si la licence le permet (à vérifier)."]},
 {nom:"Haut potentiel", preset:null,
  conseils:["Défis supplémentaires et questions ouvertes en fin de chapitre : bientôt disponible.","Proposer le rôle de tuteur pour expliquer à un camarade.","Varier les supports plutôt qu'ajouter du volume."]}
];
function vueAdaptations(vue){
  vue.appendChild(el("h2", "Adaptations"));
  vue.appendChild(el("p", "Choisis un besoin : tu vois les aides proposées. Le bouton règle le Confort de lecture pour toi. Ces aides valent pour tous les niveaux ; les versions adaptées de chaque leçon arriveront avec les contenus. Ces conseils sont à valider avec ton équipe (PIAL, référent handicap).", "note"));
  var msg = el("p", "", "note"); msg.setAttribute("role", "status");
  ADAPTS.forEach(function(a){
    var d = el("details", "", "note");
    d.appendChild(el("summary", a.nom));
    var ul = el("ul"); a.conseils.forEach(function(c){ ul.appendChild(el("li", c)); }); d.appendChild(ul);
    if (a.preset) d.appendChild(bouton("Régler mon confort de lecture", function(){
      var k; for (k in a.preset){ reglages[k] = a.preset[k]; }
      appliquerReglages(); ecrireStockage(); msg.textContent = "Confort réglé pour : " + a.nom + ". Tu peux l'ajuster dans Confort de lecture.";
    }, "plein"));
    vue.appendChild(d);
  });
  vue.appendChild(msg);
}
var LANGUES = [
 {c:"en", n:"English", tts:"en-GB"}, {c:"es", n:"Español", tts:"es-ES"}, {c:"ar", n:"العربية", tts:"ar-SA", rtl:true},
 {c:"tr", n:"Türkçe", tts:"tr-TR"}, {c:"uk", n:"Українська", tts:"uk-UA"}];
var PHRASES = [
 ["Bonjour", {en:"Hello", es:"Hola", ar:"مرحبا", tr:"Merhaba", uk:"Привіт"}],
 ["Merci", {en:"Thank you", es:"Gracias", ar:"شكرا", tr:"Teşekkür ederim", uk:"Дякую"}],
 ["S'il vous plaît", {en:"Please", es:"Por favor", ar:"من فضلك", tr:"Lütfen", uk:"Будь ласка"}],
 ["Je ne comprends pas", {en:"I don't understand", es:"No entiendo", ar:"لا أفهم", tr:"Anlamıyorum", uk:"Я не розумію"}],
 ["Peux-tu répéter ?", {en:"Can you repeat?", es:"¿Puedes repetir?", ar:"هل يمكنك أن تعيد؟", tr:"Tekrar edebilir misin?", uk:"Можеш повторити?"}],
 ["J'ai besoin d'aide", {en:"I need help", es:"Necesito ayuda", ar:"أحتاج إلى مساعدة", tr:"Yardıma ihtiyacım var", uk:"Мені потрібна допомога"}],
 ["Où sont les toilettes ?", {en:"Where are the toilets?", es:"¿Dónde están los baños?", ar:"أين دورات المياه؟", tr:"Tuvaletler nerede?", uk:"Де туалет?"}],
 ["Je suis malade", {en:"I am sick", es:"Estoy enfermo", ar:"أنا مريض", tr:"Hastayım", uk:"Я хворий"}],
 ["Quelle heure est-il ?", {en:"What time is it?", es:"¿Qué hora es?", ar:"كم الساعة؟", tr:"Saat kaç?", uk:"Котра година?"}],
 ["Au revoir", {en:"Goodbye", es:"Adiós", ar:"إلى اللقاء", tr:"Hoşça kal", uk:"До побачення"}]];
function direTexte(t, lang){
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(t); u.lang = lang; u.rate = 0.9;
  window.speechSynthesis.speak(u);
}
function vueAllophones(vue){
  vue.appendChild(el("h2", "Allophones (FLE/FLS)"));
  vue.appendChild(el("p", "Vocabulaire de survie à l'école. Choisis ta langue. Traductions de démonstration, À valider par un locuteur de chaque langue. Le vocabulaire scolaire par matière, les images légendées et les glossaires arriveront ensuite.", "note"));
  var sel = el("select"); sel.setAttribute("aria-label", "Ma langue");
  LANGUES.forEach(function(l){ var o = el("option", l.n); o.value = l.c; sel.appendChild(o); });
  vue.appendChild(sel);
  var liste = el("div"); vue.appendChild(liste);
  function dessiner(){
    liste.innerHTML = "";
    var L = LANGUES.filter(function(l){ return l.c === sel.value; })[0];
    PHRASES.forEach(function(p){
      var bloc = el("div", "", "note");
      var fr = el("p"); fr.appendChild(el("strong", p[0] + " "));
      fr.appendChild(bouton("🔊 Français", function(){ direTexte(p[0], "fr-FR"); }));
      var tr = el("p", p[1][L.c]); tr.lang = L.c; if (L.rtl) tr.className = "rtl";
      tr.appendChild(document.createTextNode(" "));
      tr.appendChild(bouton("🔊 " + L.n, function(){ direTexte(p[1][L.c], L.tts); }));
      bloc.appendChild(fr); bloc.appendChild(tr); liste.appendChild(bloc);
    });
  }
  sel.addEventListener("change", dessiner); dessiner();
}
var LANGUES_PAGE = [["ar","العربية"],["en","English"],["es","Español"],["tr","Türkçe"],["uk","Українська"],["ru","Русский"],["pt","Português"],["zh-CN","中文"],["fa","فارسی"],["ur","اردو"],["ta","தமிழ்"],["ro","Română"],["bm","Bamanankan"]];
function initLangue(){
  var top = document.querySelector(".top"); if (!top) return;
  var zone = el("span"); zone.style.display = "flex"; zone.style.gap = "8px";
  var sel = el("select"); sel.setAttribute("aria-label", "Langue de la page"); sel.style.minHeight = "44px";
  var o0 = el("option", "Langue"); o0.value = ""; sel.appendChild(o0);
  LANGUES_PAGE.forEach(function(l){ var o = el("option", l[1]); o.value = l[0]; sel.appendChild(o); });
  sel.addEventListener("change", function(){
    if (!sel.value) return;
    var h = location.hostname;
    if (!/github\.io$/.test(h)){ alert("La traduction fonctionne seulement sur le site publié (github.io)."); return; }
    var proxy = h.replace(/-/g, "--").replace(/\./g, "-") + ".translate.goog";
    window.open("https://" + proxy + location.pathname + "?_x_tr_sl=fr&_x_tr_tl=" + sel.value + "&_x_tr_hl=fr&_x_tr_pto=wapp", "_blank");
    sel.value = "";
  });
  zone.appendChild(sel); top.insertBefore(zone, document.getElementById("btn-confort"));
}
function initHorsLigne(){
  try { if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js"); } catch(e){}
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ initLangue(); initHorsLigne(); });
else { initLangue(); initHorsLigne(); }
