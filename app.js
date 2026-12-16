var NIVEAUX = [
  {id:"6e", nom:"6ème", cycle:"Cycle 3"},
  {id:"5e", nom:"5ème", cycle:"Cycle 4"},
  {id:"4e", nom:"4ème", cycle:"Cycle 4"},
  {id:"3e", nom:"3ème", cycle:"Cycle 4"}
];
var MATIERES = [
  {id:"fr", nom:"Français", c:"#e63946"},
  {id:"maths", nom:"Mathématiques", c:"#3a3dbd"},
  {id:"hg", nom:"Histoire-géographie", c:"#f4a300"},
  {id:"emc", nom:"EMC", c:"#2a9d8f"},
  {id:"en", nom:"Anglais", c:"#4361ee"},
  {id:"lv2", nom:"LV2 (espagnol, allemand...)", c:"#9b5de5", min:"5e"},
  {id:"pc", nom:"Physique-chimie", c:"#00a6a6"},
  {id:"svt", nom:"SVT", c:"#52b788"},
  {id:"techno", nom:"Technologie", c:"#fb8500"},
  {id:"arts", nom:"Arts plastiques", c:"#f15bb5"},
  {id:"musique", nom:"Éducation musicale", c:"#8338ec"},
  {id:"eps", nom:"EPS", c:"#ef476f"},
  {id:"latin", nom:"Latin", c:"#6d6875", min:"5e"}
];
var ONGLETS = NIVEAUX.map(function(n){return {id:n.id, nom:n.nom};}).concat([
  {id:"allo", nom:"Allophones (FLE/FLS)"},
  {id:"adapt", nom:"Adaptations"},
  {id:"ens", nom:"Enseignant"}
]);
var REGLAGES_DEFAUT = {taille:100, inter:16, police:"standard", theme:"clair", anim:false, chrono:false};
var reglages = {};
var ongletActif = "6e";
var sousBrevet = false;

function lireStockage(){
  try { return JSON.parse(localStorage.getItem("df_reglages")) || {}; } catch(e){ return {}; }
}
function ecrireStockage(){
  try { localStorage.setItem("df_reglages", JSON.stringify(reglages)); } catch(e){}
}
function appliquerReglages(){
  var h = document.documentElement;
  h.style.setProperty("--taille", reglages.taille + "%");
  h.style.setProperty("--inter", String(reglages.inter / 10));
  h.setAttribute("data-police", reglages.police);
  h.setAttribute("data-theme", reglages.theme);
  h.classList.toggle("noanim", !!reglages.anim);
}
function initReglages(){
  var k, s = lireStockage();
  for (k in REGLAGES_DEFAUT){ reglages[k] = (s[k] !== undefined) ? s[k] : REGLAGES_DEFAUT[k]; }
  appliquerReglages();
}
function synchroPanneau(){
  document.getElementById("c-taille").value = reglages.taille;
  document.getElementById("c-inter").value = reglages.inter;
  document.getElementById("c-police").value = reglages.police;
  document.getElementById("c-theme").value = reglages.theme;
  document.getElementById("c-anim").checked = reglages.anim;
  document.getElementById("c-chrono").checked = reglages.chrono;
}
function lierPanneau(){
  var dlg = document.getElementById("confort");
  function reg(id, cle, type){
    document.getElementById(id).addEventListener("input", function(e){
      var v = e.target.value;
      if (type === "n") v = Number(v);
      if (type === "b") v = e.target.checked;
      reglages[cle] = v; appliquerReglages(); ecrireStockage();
    });
  }
  reg("c-taille","taille","n"); reg("c-inter","inter","n");
  reg("c-police","police"); reg("c-theme","theme");
  reg("c-anim","anim","b"); reg("c-chrono","chrono","b");
  document.getElementById("btn-confort").addEventListener("click", function(){
    synchroPanneau();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open","");
  });
  document.getElementById("c-fermer").addEventListener("click", function(){
    if (dlg.close) dlg.close(); else dlg.removeAttribute("open");
  });
  document.getElementById("c-reset").addEventListener("click", function(){
    var k; for (k in REGLAGES_DEFAUT){ reglages[k] = REGLAGES_DEFAUT[k]; }
    appliquerReglages(); ecrireStockage(); synchroPanneau();
  });
  document.getElementById("c-lire").addEventListener("click", function(){ lirePage(); });
  document.getElementById("c-stop").addEventListener("click", function(){
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  });
}
function lirePage(){
  if (!window.speechSynthesis) { alert("La lecture vocale n'est pas disponible sur cet appareil."); return; }
  window.speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(document.getElementById("vue").innerText);
  u.lang = "fr-FR";
  window.speechSynthesis.speak(u);
}
function el(tag, texte, classe){
  var e = document.createElement(tag);
  if (texte) e.textContent = texte;
  if (classe) e.className = classe;
  return e;
}
function dessinerOnglets(){
  var nav = document.getElementById("onglets");
  nav.innerHTML = "";
  ONGLETS.forEach(function(o){
    var b = el("button", o.nom);
    b.type = "button";
    b.setAttribute("aria-selected", o.id === ongletActif ? "true" : "false");
    b.addEventListener("click", function(){ ongletActif = o.id; sousBrevet = false; matiereActive = null; chapitreActif = null; afficher(); });
    nav.appendChild(b);
  });
}
function vueNiveau(niv, vue){
  vue.appendChild(el("h2", niv.nom + " : " + niv.cycle));
  vue.appendChild(el("p", "Choisis une matière."));
  if (niv.id === "3e"){
    var b = el("button", "Entraînement au brevet", "plein ret");
    b.type = "button";
    b.addEventListener("click", function(){ sousBrevet = true; afficher(); });
    vue.appendChild(b);
  }
  var ul = el("ul", "", "grille");
  var ordre = ["6e","5e","4e","3e"];
  MATIERES.forEach(function(m){
    if (m.min && ordre.indexOf(niv.id) < ordre.indexOf(m.min)) return;
    var li = el("li");
    var pret = window.DONNEES && window.DONNEES[niv.id + "-" + m.id];
    var b = el("button", "", pret ? "mat" : "mat bientot");
    b.type = "button";
    if (pret) b.addEventListener("click", function(){ matiereActive = m; chapitreActif = null; afficher(); });
    var pt = el("span", "", "pt"); pt.style.background = m.c;
    b.appendChild(pt);
    b.appendChild(document.createTextNode(m.nom));
    b.appendChild(el("small", pret ? "Disponible" : "Bientôt disponible"));
    li.appendChild(b); ul.appendChild(li);
  });
  vue.appendChild(ul);
}
function vueBrevet(vue){
  vue.appendChild(el("h2", "Entraînement au brevet"));
  var r = el("button", "Retour à la 3ème", "ret"); r.type = "button";
  r.addEventListener("click", function(){ sousBrevet = false; afficher(); });
  vue.appendChild(r);
  vue.appendChild(el("p", "Épreuves écrites (français, maths, histoire-géo-EMC, sciences), oral, sujets types, corrigés, méthode et brevet blanc chronométré. Bientôt disponible.", "note"));
}
function vueTexte(titre, texte, vue){
  vue.appendChild(el("h2", titre));
  vue.appendChild(el("p", texte, "note"));
}
function afficher(){
  var vue = document.getElementById("vue");
  var imp = document.getElementById("impression"); if (imp) imp.remove();
  vue.innerHTML = "";
  dessinerOnglets();
  var niv = NIVEAUX.filter(function(n){ return n.id === ongletActif; })[0];
  if (niv && matiereActive) { if (chapitreActif) vueChapitre(vue); else vueMatiere(niv, vue); }
  else if (niv && sousBrevet) vueBrevet(vue);
  else if (niv) vueNiveau(niv, vue);
  else if (ongletActif === "ens") vueEnseignant(vue);
  else if (ongletActif === "allo") vueTexte("Allophones (FLE/FLS)", "Vocabulaire de survie, vocabulaire scolaire par matière, images légendées, audio et glossaires bilingues. Bientôt disponible.", vue);
  else vueTexte("Adaptations", "Dys, handicaps, FALC, haut potentiel : adaptations pour chaque niveau. Bientôt disponible.", vue);
}
function demarrer(){
  initReglages(); lierPanneau(); afficher();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer); else demarrer();
