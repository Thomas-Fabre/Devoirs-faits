var matiereActive = null;
var chapitreActif = null;
var ongletChap = "lecon";
var podEnCours = false;
var CLE_COMP = "df_comp_";

function donneesMatiere(){
  return window.DONNEES[ongletActif + "-" + matiereActive.id];
}
function bouton(txt, fn, classe){
  var b = el("button", txt, classe || "");
  b.type = "button";
  b.addEventListener("click", fn);
  return b;
}
function vueMatiere(niv, vue){
  var d = donneesMatiere();
  vue.appendChild(el("h2", d.titre));
  vue.appendChild(bouton("Retour aux matières", function(){ matiereActive = null; afficher(); }, "ret"));
  vue.appendChild(el("p", "Source : " + d.source, "note"));
  var domaine = "";
  var ul = null;
  d.chapitres.forEach(function(c){
    if (c.domaine !== domaine){
      domaine = c.domaine;
      vue.appendChild(el("h3", domaine));
      ul = el("ul", "", "grille");
      vue.appendChild(ul);
    }
    var li = el("li");
    var b = bouton(c.titre, function(){ if (c.prete){ chapitreActif = c; ongletChap = "lecon"; afficher(); } }, c.prete ? "mat" : "mat bientot");
    b.appendChild(el("small", c.prete ? "Disponible" : "Bientôt disponible"));
    li.appendChild(b); ul.appendChild(li);
  });
}
var ONGLETS_CHAP = [["lecon","Leçon"],["essentiel","L'essentiel"],["schema","Schéma"],["competences","Compétences"],["exercices","Exercices"],["podcast","Podcast"],["video","Vidéo"]];

function vueChapitre(vue){
  var c = chapitreActif;
  vue.appendChild(el("h2", c.titre));
  vue.appendChild(bouton("Retour aux chapitres", function(){ stopPod(); chapitreActif = null; afficher(); }, "ret"));
  var barre = el("div", "", "rangee");
  ONGLETS_CHAP.forEach(function(o){
    var b = bouton(o[1], function(){ stopPod(); ongletChap = o[0]; afficher(); });
    b.setAttribute("aria-pressed", o[0] === ongletChap ? "true" : "false");
    if (o[0] === ongletChap) b.className = "plein";
    barre.appendChild(b);
  });
  vue.appendChild(barre);
  var zone = el("section", "", "zone");
  zone.setAttribute("aria-live", "polite");
  vue.appendChild(zone);
  if (ongletChap === "lecon") c.lecon.forEach(function(p){ zone.appendChild(el("p", p)); });
  if (ongletChap === "essentiel"){ var u = el("ul"); c.essentiel.forEach(function(p){ u.appendChild(el("li", p)); }); zone.appendChild(u); }
  if (ongletChap === "schema"){ var f = el("figure"); f.innerHTML = c.schema; f.appendChild(el("figcaption", c.schemaLegende)); zone.appendChild(f); }
  if (ongletChap === "competences") zoneCompetences(zone, c);
  if (ongletChap === "exercices") zoneQcm(zone, c);
  if (ongletChap === "podcast") zonePodcast(zone, c);
  if (ongletChap === "video") zoneVideo(zone, c);
  var pdf = el("div", "", "rangee");
  pdf.appendChild(bouton("PDF version élève", function(){ imprimer(c, false); }));
  pdf.appendChild(bouton("PDF version corrigée", function(){ imprimer(c, true); }));
  vue.appendChild(pdf);
  vue.appendChild(el("p", "Dans la fenêtre qui s'ouvre, choisis « Enregistrer au format PDF » (sur iPhone : Partager, puis Enregistrer dans Fichiers).", "note"));
}
function zoneCompetences(zone, c){
  var sauv = {};
  try { sauv = JSON.parse(localStorage.getItem(CLE_COMP + c.id)) || {}; } catch(e){}
  var ETATS = ["○ À travailler", "◐ En progrès", "● Acquis"];
  c.competences.forEach(function(cp, i){
    var p = el("p", "", "note");
    p.appendChild(el("strong", cp[0] + " : "));
    p.appendChild(document.createTextNode(cp[1] + " "));
    var b = el("button", ETATS[sauv[i] || 0]); b.type = "button";
    b.addEventListener("click", function(){
      sauv[i] = ((sauv[i] || 0) + 1) % 3;
      b.textContent = ETATS[sauv[i]];
      try { localStorage.setItem(CLE_COMP + c.id, JSON.stringify(sauv)); } catch(e){}
    });
    p.appendChild(b); zone.appendChild(p);
  });
}
function zoneQcm(zone, c){
  var score = 0, repondu = 0;
  var bilan = el("p", "Score : 0 / " + c.qcm.length, "note");
  c.qcm.forEach(function(q, i){
    var bloc = el("fieldset", "", "note");
    bloc.appendChild(el("legend", (i + 1) + ". " + q.q));
    var retour = el("p", "");
    retour.setAttribute("role", "status");
    q.o.forEach(function(txt, j){
      var b = el("button", txt); b.type = "button"; b.style.margin = "4px";
      b.addEventListener("click", function(){
        if (bloc.getAttribute("data-fait")) return;
        bloc.setAttribute("data-fait", "1"); repondu++;
        if (j === q.r){ score++; retour.textContent = "✔ Bravo ! " + q.e; }
        else { retour.textContent = "✘ Pas tout à fait. Bonne réponse : " + q.o[q.r] + ". " + q.e; }
        bilan.textContent = "Score : " + score + " / " + c.qcm.length + (repondu === c.qcm.length ? " : terminé !" : "");
      });
      bloc.appendChild(b);
    });
    bloc.appendChild(retour); zone.appendChild(bloc);
  });
  zone.appendChild(bilan);
}
function stopPod(){
  podEnCours = false;
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}
function jouerLigne(lignes, i, vitesse){
  if (!podEnCours || i >= lignes.length){ podEnCours = false; return; }
  var u = new SpeechSynthesisUtterance(lignes[i][1]);
  u.lang = "fr-FR"; u.rate = vitesse; u.pitch = (lignes[i][0] === "Léa") ? 1.3 : 0.8;
  u.onend = function(){ jouerLigne(lignes, i + 1, vitesse); };
  window.speechSynthesis.speak(u);
}
function zonePodcast(zone, c){
  zone.appendChild(el("p", "Podcast : Maths facile, avec Léa et Sam (voix de synthèse de ton appareil).", "note"));
  if (c.audioUrl){ var a = el("audio"); a.controls = true; a.src = c.audioUrl; zone.appendChild(a); }
  var sel = el("select"); sel.setAttribute("aria-label", "Vitesse");
  [["0.8","Lent"],["1","Normal"],["1.2","Rapide"]].forEach(function(o){ var op = el("option", o[1]); op.value = o[0]; if (o[0] === "1") op.selected = true; sel.appendChild(op); });
  var barre = el("div", "", "rangee");
  barre.appendChild(bouton("Écouter", function(){
    if (!window.speechSynthesis){ alert("La lecture vocale n'est pas disponible sur cet appareil."); return; }
    stopPod(); podEnCours = true; jouerLigne(c.podcast, 0, Number(sel.value));
  }, "plein"));
  barre.appendChild(bouton("Stop", stopPod));
  barre.appendChild(sel);
  zone.appendChild(barre);
  zone.appendChild(el("h3", "Transcription"));
  c.podcast.forEach(function(l){ var p = el("p"); p.appendChild(el("strong", l[0] + " : ")); p.appendChild(document.createTextNode(l[1])); zone.appendChild(p); });
}
function zoneVideo(zone, c){
  if (c.videoUrl){ var v = el("video"); v.controls = true; v.src = c.videoUrl; v.style.maxWidth = "100%"; zone.appendChild(v); }
  else zone.appendChild(el("p", "Aucune vidéo pour ce chapitre pour l'instant. Pour en ajouter une, indique son adresse dans le champ videoUrl du chapitre : elle s'affichera ici.", "note"));
  var a = el("a", "Chercher des vidéos de cours sur Lumni (France Télévisions)");
  a.href = "https://www.lumni.fr/"; a.target = "_blank"; a.rel = "noopener";
  zone.appendChild(a);
}
function imprimer(c, corrige){
  var old = document.getElementById("impression");
  if (old) old.remove();
  var d = el("div"); d.id = "impression";
  d.appendChild(el("h1", c.titre + (corrige ? " (corrigé)" : "")));
  d.appendChild(el("h2", "Leçon")); c.lecon.forEach(function(p){ d.appendChild(el("p", p)); });
  d.appendChild(el("h2", "L'essentiel à retenir"));
  var u = el("ul"); c.essentiel.forEach(function(p){ u.appendChild(el("li", p)); }); d.appendChild(u);
  d.appendChild(el("h2", "Schéma")); var f = el("figure"); f.innerHTML = c.schema; f.appendChild(el("figcaption", c.schemaLegende)); d.appendChild(f);
  d.appendChild(el("h2", "Compétences"));
  c.competences.forEach(function(cp){ d.appendChild(el("p", "☐ " + cp[0] + " : " + cp[1])); });
  d.appendChild(el("h2", "Exercices"));
  c.qcm.forEach(function(q, i){
    d.appendChild(el("p", (i + 1) + ". " + q.q));
    d.appendChild(el("p", q.o.map(function(t){ return "☐ " + t; }).join("    ")));
    if (corrige) d.appendChild(el("p", "Réponse : " + q.o[q.r] + ". " + q.e));
  });
  document.body.appendChild(d);
  window.print();
}
