var matiereActive = null;
var chapitreActif = null;
var ongletChap = "lecon";
var lectureActive = false;
var voixA = null;
var voixB = null;
var enseignantOK = false;
var msgImport = "";
var CODE_ENSEIGNANT = "1234";
var CLE_COMP = "df_comp_";
var EMO = {fr:"📖", maths:"➗", hg:"🏺", emc:"⚖️", en:"🇬🇧", pc:"🧪", svt:"🌱", techno:"⚙️", arts:"🎨", musique:"🎵", eps:"🏃"};
var EMOS = ["⭐","💡","🔑","🧠","✅"];
var ONGLETS_CHAP = [["lecon","Leçon"],["essentiel","L'essentiel"],["schema","Schéma"],["competences","Compétences"],["exercices","Exercices"],["podcast","Podcast"],["video","Vidéo résumé"]];

function donneesMatiere(){ return window.DONNEES[ongletActif + "-" + matiereActive.id]; }
function bouton(txt, fn, classe){
  var b = el("button", txt, classe || ""); b.type = "button";
  b.addEventListener("click", fn); return b;
}
function stockLire(cle, defaut){ try { return JSON.parse(localStorage.getItem(cle)) || defaut; } catch(e){ return defaut; } }
function stockEcrire(cle, v){ try { localStorage.setItem(cle, JSON.stringify(v)); } catch(e){} }

/* ---------- Voix ---------- */
function choisirVoix(){
  if (!window.speechSynthesis) return;
  var l = window.speechSynthesis.getVoices().filter(function(v){ return /^fr/i.test(v.lang); });
  if (!l.length) return;
  function note(v){ return (/google|premium|enhanced|natural|neural|siri/i.test(v.name) ? 2 : 0) + (/fr[-_]fr/i.test(v.lang) ? 1 : 0); }
  l.sort(function(a, b){ return note(b) - note(a); });
  voixA = l.filter(function(v){ return /am[eé]lie|audrey|aur[eé]lie|marie|julie|hortense|denise|eloise|flo\b/i.test(v.name); })[0] || l[0];
  voixB = l.filter(function(v){ return v !== voixA && /thomas|daniel|paul|henri|claude|antoine|nicolas|rocko|reed/i.test(v.name); })[0]
       || l.filter(function(v){ return v !== voixA; })[0] || voixA;
}
if (window.speechSynthesis){ choisirVoix(); window.speechSynthesis.onvoiceschanged = choisirVoix; }
function nettoyer(t){
  return t.replace(/(\d+)\s*\/\s*(\d+)/g, "$1 sur $2").replace(/÷/g, " divisé par ").replace(/×/g, " fois ").replace(/=/g, " égale ").replace(/\+/g, " plus ");
}
function stopLecture(){ lectureActive = false; if (window.speechSynthesis) window.speechSynthesis.cancel(); }
function lireFile(items, vit, surLigne, fin){
  var q = [];
  items.forEach(function(it){
    var ph = (nettoyer(it.t).match(/[^.!?;:]+[.!?;:]?/g) || []).filter(function(s){ return s.trim(); });
    ph.forEach(function(s, k){ q.push({t: s.trim(), who: it.who, n: it.n, fin: k === ph.length - 1}); });
  });
  function pas(i){
    if (!lectureActive) return;
    if (i >= q.length){ lectureActive = false; if (fin) fin(); return; }
    var it = q[i];
    if (surLigne) surLigne(it.n);
    var u = new SpeechSynthesisUtterance(it.t);
    u.lang = "fr-FR"; u.rate = vit;
    var v = (it.who === "B") ? voixB : voixA;
    if (v) u.voice = v;
    u.pitch = (!voixA || voixA === voixB) ? (it.who === "B" ? 0.8 : 1.25) : 1;
    u.onend = function(){ setTimeout(function(){ pas(i + 1); }, it.fin ? 400 : 150); };
    u.onerror = function(e){ if (e.error !== "canceled" && e.error !== "interrupted") lectureActive = false; };
    window.speechSynthesis.speak(u);
  }
  stopLecture(); lectureActive = true;
  setTimeout(function(){ pas(0); }, 60);
}

/* ---------- Vues ---------- */
function vueMatiere(niv, vue){
  var d = donneesMatiere();
  vue.appendChild(el("h2", d.titre));
  vue.appendChild(bouton("Retour aux matières", function(){ matiereActive = null; afficher(); }, "ret"));
  vue.appendChild(el("p", "Source : " + d.source, "note"));
  var domaine = ""; var ul = null;
  d.chapitres.forEach(function(c){
    if (c.domaine !== domaine){ domaine = c.domaine; vue.appendChild(el("h3", domaine)); ul = el("ul", "", "grille"); vue.appendChild(ul); }
    var li = el("li");
    var b = bouton(c.titre, function(){ if (c.prete){ chapitreActif = c; ongletChap = "lecon"; afficher(); } }, c.prete ? "mat" : "mat bientot");
    b.appendChild(el("small", c.prete ? "Disponible" : "Bientôt disponible"));
    li.appendChild(b); ul.appendChild(li);
  });
}
function vueChapitre(vue){
  var c = chapitreActif;
  vue.appendChild(el("h2", c.titre));
  vue.appendChild(bouton("Retour aux chapitres", function(){ stopLecture(); chapitreActif = null; afficher(); }, "ret"));
  var barre = el("div", "", "rangee");
  ONGLETS_CHAP.forEach(function(o){
    if (o[0] === "schema" && !c.schema) return;
    var b = bouton(o[1], function(){ stopLecture(); ongletChap = o[0]; afficher(); });
    b.setAttribute("aria-pressed", o[0] === ongletChap ? "true" : "false");
    if (o[0] === ongletChap) b.className = "plein";
    barre.appendChild(b);
  });
  vue.appendChild(barre);
  var zone = el("section", "", "zone");
  vue.appendChild(zone);
  if (ongletChap === "lecon") c.lecon.forEach(function(p){ zone.appendChild(el("p", p)); });
  if (ongletChap === "essentiel"){ var u = el("ul"); c.essentiel.forEach(function(p){ u.appendChild(el("li", p)); }); zone.appendChild(u); }
  if (ongletChap === "schema" && c.schema){ var f = el("figure"); f.innerHTML = c.schema; f.appendChild(el("figcaption", c.schemaLegende)); zone.appendChild(f); }
  if (ongletChap === "competences"){ zoneCompetences(zone, c); if (enseignantOK) zoneValidation(zone, c); }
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
  var sauv = stockLire(CLE_COMP + c.id, {});
  var ETATS = ["○ À travailler", "◐ En progrès", "● Acquis"];
  zone.appendChild(el("h3", "Mon auto-évaluation"));
  c.competences.forEach(function(cp, i){
    var p = el("p", "", "note");
    p.appendChild(el("strong", cp[0] + " : "));
    p.appendChild(document.createTextNode(cp[1] + " "));
    var b = bouton(ETATS[sauv[i] || 0], function(){ sauv[i] = ((sauv[i] || 0) + 1) % 3; b.textContent = ETATS[sauv[i]]; stockEcrire(CLE_COMP + c.id, sauv); });
    p.appendChild(b); zone.appendChild(p);
  });
}
function zoneValidation(zone, c){
  var eleves = stockLire("df_eleves", []);
  var ETV = ["— non évalué", "✔ validé", "✘ à retravailler"];
  zone.appendChild(el("h3", "Validation par l'enseignant"));
  if (!eleves.length){ zone.appendChild(el("p", "Ajoute d'abord des pseudos dans l'onglet Enseignant.", "note")); return; }
  var cle = "df_val_" + c.id; var val = stockLire(cle, {});
  c.competences.forEach(function(cp, i){
    var bloc = el("fieldset", "", "note");
    bloc.appendChild(el("legend", cp[0] + " : " + cp[1]));
    eleves.forEach(function(p){
      var b = bouton("", function(){
        val[p] = val[p] || {}; val[p][i] = ((val[p][i] || 0) + 1) % 3;
        b.textContent = p + " : " + ETV[val[p][i]]; stockEcrire(cle, val);
      });
      b.textContent = p + " : " + ETV[(val[p] && val[p][i]) || 0];
      b.style.margin = "4px"; bloc.appendChild(b);
    });
    zone.appendChild(bloc);
  });
}
function zoneQcm(zone, c){
  var score = 0, repondu = 0;
  var bilan = el("p", "Score : 0 / " + c.qcm.length, "note");
  c.qcm.forEach(function(q, i){
    var bloc = el("fieldset", "", "note");
    bloc.appendChild(el("legend", (i + 1) + ". " + q.q));
    var retour = el("p", ""); retour.setAttribute("role", "status");
    q.o.forEach(function(txt, j){
      var b = bouton(txt, function(){
        if (bloc.getAttribute("data-fait")) return;
        bloc.setAttribute("data-fait", "1"); repondu++;
        if (j === q.r){ score++; retour.textContent = "✔ Bravo ! " + q.e; }
        else retour.textContent = "✘ Pas tout à fait. Bonne réponse : " + q.o[q.r] + ". " + q.e;
        bilan.textContent = "Score : " + score + " / " + c.qcm.length + (repondu === c.qcm.length ? " : terminé !" : "");
      });
      b.style.margin = "4px"; bloc.appendChild(b);
    });
    bloc.appendChild(retour); zone.appendChild(bloc);
  });
  zone.appendChild(bilan);
}
function lignesPodcast(c){
  if (c.podcast) return c.podcast;
  return [["Léa", "Bienvenue dans Devoirs faits. Aujourd'hui : " + c.titre + "."], ["Sam", "Par quoi on commence ?"],
    ["Léa", c.lecon[0]], ["Sam", "Qu'est-ce qu'il faut absolument retenir ?"],
    ["Léa", c.essentiel.join(". ") + "."], ["Sam", "Merci Léa. Je vais m'entraîner avec les exercices !"]];
}
function selectVitesse(){
  var sel = el("select"); sel.setAttribute("aria-label", "Vitesse");
  [["0.85","Lent"], ["0.95","Normal"], ["1.1","Rapide"]].forEach(function(o){ var op = el("option", o[1]); op.value = o[0]; if (o[0] === "0.95") op.selected = true; sel.appendChild(op); });
  return sel;
}
function zonePodcast(zone, c){
  var lignes = lignesPodcast(c);
  zone.appendChild(el("p", "Podcast avec deux voix : Léa et Sam. Les voix viennent de ton appareil (elles sont plus naturelles sur iPhone, Mac et Chrome récents).", "note"));
  if (c.audioUrl){ var a = el("audio"); a.controls = true; a.src = c.audioUrl; zone.appendChild(a); }
  var sel = selectVitesse(); var barre = el("div", "", "rangee");
  barre.appendChild(bouton("Écouter", function(){
    if (!window.speechSynthesis){ alert("La lecture vocale n'est pas disponible sur cet appareil."); return; }
    choisirVoix();
    lireFile(lignes.map(function(l, n){ return {t: l[1], who: l[0] === "Léa" ? "A" : "B", n: n}; }), Number(sel.value));
  }, "plein"));
  barre.appendChild(bouton("Stop", stopLecture)); barre.appendChild(sel); zone.appendChild(barre);
  zone.appendChild(el("h3", "Transcription"));
  lignes.forEach(function(l){ var p = el("p"); p.appendChild(el("strong", l[0] + " : ")); p.appendChild(document.createTextNode(l[1])); zone.appendChild(p); });
}
function zoneVideo(zone, c){
  if (c.videoUrl){ var v = el("video"); v.controls = true; v.src = c.videoUrl; v.style.maxWidth = "100%"; zone.appendChild(v); return; }
  var emo = EMO[matiereActive.id] || "⭐";
  var diap = [{e: emo, t: c.titre, x: "Résumé en images"}];
  c.essentiel.forEach(function(p, i){ diap.push({e: EMOS[i % EMOS.length], t: "À retenir " + (i + 1), x: p}); });
  diap.push({e: "🎉", t: "Bravo !", x: "Teste-toi avec les exercices."});
  zone.appendChild(el("p", "Vidéo résumé : un diaporama animé et raconté à voix haute. Ce n'est pas un film : pour une vraie vidéo, ajoute un fichier mp4 (champ videoUrl).", "note"));
  var scene = el("div", "", "scene"); scene.setAttribute("aria-live", "polite");
  function montrer(n){
    scene.innerHTML = ""; var d = diap[n];
    var e = el("div", d.e, "emo"); e.setAttribute("aria-hidden", "true");
    scene.appendChild(e); scene.appendChild(el("h3", d.t)); scene.appendChild(el("p", d.x, "gros"));
    scene.appendChild(el("p", (n + 1) + " / " + diap.length));
  }
  montrer(0);
  var sel = selectVitesse(); var barre = el("div", "", "rangee");
  barre.appendChild(bouton("Lancer la vidéo", function(){
    if (!window.speechSynthesis){ var n = 0; var t = setInterval(function(){ n++; if (n >= diap.length){ clearInterval(t); return; } montrer(n); }, 5000); return; }
    choisirVoix();
    lireFile(diap.map(function(d, n){ return {t: d.t + ". " + d.x, who: "A", n: n}; }), Number(sel.value), montrer);
  }, "plein"));
  barre.appendChild(bouton("Stop", function(){ stopLecture(); montrer(0); })); barre.appendChild(sel);
  zone.appendChild(scene); zone.appendChild(barre);
  var a = el("a", "Chercher d'autres vidéos de cours sur Lumni");
  a.href = "https://www.lumni.fr/"; a.target = "_blank"; a.rel = "noopener"; zone.appendChild(a);
}
/* ---------- Enseignant ---------- */
function lireFichier(f, cb){
  var r = new FileReader();
  r.onload = function(){
    var t = r.result;
    if (t.indexOf("\uFFFD") >= 0){ var r2 = new FileReader(); r2.onload = function(){ cb(r2.result); }; r2.readAsText(f, "windows-1252"); }
    else cb(t);
  };
  r.readAsText(f);
}
function analyserListe(texte, ordre, pseudo){
  var out = [];
  texte.split(/\r?\n/).forEach(function(l){
    l = l.trim(); if (!l) return;
    var c = l.split(/[;\t,]/).map(function(x){ return x.replace(/^"|"$/g, "").trim(); }).filter(function(x){ return x; });
    if (c.length < 2){ var j = l.indexOf(" "); c = j > 0 ? [l.slice(0, j), l.slice(j + 1).trim()] : [l, ""]; }
    if (/^(nom|prénom|prenom|élève|eleve|élèves|eleves)$/i.test(c[0])) return;
    var pre = (ordre === "pn") ? c[0] : c[1]; var nom = (ordre === "pn") ? c[1] : c[0];
    if (!pre){ pre = c[0]; nom = ""; }
    out.push(pseudo ? pre + (nom ? " " + nom.charAt(0).toUpperCase() + "." : "") : pre + (nom ? " " + nom : ""));
  });
  return out;
}
function importerListe(texte, ordre, pseudo){
  var eleves = stockLire("df_eleves", []);
  var vus = {}; var ajoutes = 0; var ignores = 0;
  analyserListe(texte, ordre, pseudo).forEach(function(p){
    var base = p; var n = 2;
    while (vus[p]){ p = base + " " + n; n++; }
    vus[p] = true;
    if (eleves.indexOf(p) >= 0){ ignores++; return; }
    eleves.push(p); ajoutes++;
  });
  stockEcrire("df_eleves", eleves);
  msgImport = ajoutes + " élève(s) ajouté(s)" + (ignores ? ", " + ignores + " déjà présent(s) ignoré(s)." : ".");
  afficher();
}
function toutesCompetences(){
  var res = []; var k;
  for (k in window.DONNEES){
    var m = window.DONNEES[k];
    m.chapitres.forEach(function(c){
      if (!c.prete) return;
      c.competences.forEach(function(cp, i){ res.push({mat: m.titre, chap: c, i: i, nom: cp[0] + " : " + cp[1]}); });
    });
  }
  return res;
}
function calculerBilan(pseudo, comps, vals){
  var ok = [], ko = [];
  comps.forEach(function(x){
    var v = vals[x.chap.id]; var s = v && v[pseudo] && v[pseudo][x.i];
    if (s === 1) ok.push(x); if (s === 2) ko.push(x);
  });
  return {ok: ok, ko: ko};
}
function chargerVals(comps){
  var vals = {};
  comps.forEach(function(x){ if (!vals[x.chap.id]) vals[x.chap.id] = stockLire("df_val_" + x.chap.id, {}); });
  return vals;
}
function ligneBilan(x, signe){ return signe + " " + x.mat + " : " + x.chap.titre + " : " + x.nom; }
function zoneBilan(vue, eleves){
  vue.appendChild(el("h3", "Bilan des compétences"));
  vue.appendChild(el("p", "Chaque validation faite dans l'onglet Compétences d'un chapitre apparaît ici automatiquement.", "note"));
  if (!eleves.length){ vue.appendChild(el("p", "Ajoute des élèves pour voir le bilan.", "note")); return; }
  var comps = toutesCompetences(); var vals = chargerVals(comps);
  eleves.forEach(function(p){
    var b = calculerBilan(p, comps, vals);
    var d = el("details", "", "note");
    d.appendChild(el("summary", p + " : " + b.ok.length + " validée(s) sur " + comps.length));
    var ul = el("ul");
    b.ok.forEach(function(x){ ul.appendChild(el("li", ligneBilan(x, "✔"))); });
    b.ko.forEach(function(x){ ul.appendChild(el("li", ligneBilan(x, "✘ à retravailler :"))); });
    if (!b.ok.length && !b.ko.length) ul.appendChild(el("li", "Aucune compétence évaluée."));
    d.appendChild(ul); vue.appendChild(d);
  });
  vue.appendChild(bouton("PDF du bilan (noir et blanc)", function(){ imprimerBilan(eleves, comps, vals); }));
}
function vueEnseignant(vue){
  vue.appendChild(el("h2", "Espace enseignant"));
  if (!enseignantOK){
    var lab = el("label", "Code à 4 chiffres");
    var inp = el("input"); inp.type = "password"; inp.inputMode = "numeric"; inp.maxLength = 4; inp.style.display = "block"; inp.style.minHeight = "44px";
    lab.appendChild(inp); vue.appendChild(lab);
    var msg = el("p", "", "note"); msg.setAttribute("role", "alert");
    vue.appendChild(bouton("Entrer", function(){
      if (inp.value === CODE_ENSEIGNANT){ enseignantOK = true; afficher(); } else msg.textContent = "Code incorrect.";
    }, "plein"));
    vue.appendChild(msg); return;
  }
  var eleves = stockLire("df_eleves", []);
  vue.appendChild(el("h3", "Importer ma liste depuis Pronote"));
  vue.appendChild(el("p", "Copie la liste de ta classe depuis Pronote (une ligne par élève, avec nom et prénom) et colle-la ici, ou charge un fichier .csv ou .txt. Rien n'est envoyé sur Internet : la liste reste sur cet appareil.", "note"));
  var ta = el("textarea"); ta.rows = 6; ta.style.width = "100%"; ta.placeholder = "DUPONT Karim"; ta.setAttribute("aria-label", "Liste d'élèves");
  vue.appendChild(ta);
  var ordre = el("select"); ordre.setAttribute("aria-label", "Ordre des colonnes");
  [["np", "Chaque ligne : Nom puis Prénom"], ["pn", "Chaque ligne : Prénom puis Nom"]].forEach(function(o){ var op = el("option", o[1]); op.value = o[0]; ordre.appendChild(op); });
  vue.appendChild(ordre);
  var lp = el("label", "", "ck"); var cb = el("input"); cb.type = "checkbox"; cb.checked = true;
  lp.appendChild(cb); lp.appendChild(document.createTextNode(" Transformer en pseudos (prénom + initiale du nom), recommandé"));
  vue.appendChild(lp);
  var rg = el("div", "", "rangee");
  rg.appendChild(bouton("Importer le texte", function(){ importerListe(ta.value, ordre.value, cb.checked); }, "plein"));
  var fi = el("input"); fi.type = "file"; fi.accept = ".csv,.txt,text/plain,text/csv"; fi.setAttribute("aria-label", "Charger un fichier");
  fi.addEventListener("change", function(){ if (fi.files[0]) lireFichier(fi.files[0], function(t){ importerListe(t, ordre.value, cb.checked); }); });
  rg.appendChild(fi); vue.appendChild(rg);
  if (msgImport) vue.appendChild(el("p", msgImport, "note"));
  vue.appendChild(el("p", "Si l'import contient une ligne d'en-tête ou une erreur, supprime-la dans la liste ci-dessous.", "note"));
  vue.appendChild(el("h3", "Élèves de Devoirs faits (" + eleves.length + ")"));
  var champ = el("input"); champ.type = "text"; champ.maxLength = 30; champ.placeholder = "Ajouter un pseudo"; champ.setAttribute("aria-label", "Ajouter un pseudo"); champ.style.minHeight = "44px";
  vue.appendChild(champ);
  vue.appendChild(bouton("Ajouter", function(){
    var p = champ.value.trim();
    if (p && eleves.indexOf(p) < 0){ eleves.push(p); stockEcrire("df_eleves", eleves); afficher(); }
  }, "plein"));
  var ul = el("ul", "", "grille");
  eleves.forEach(function(p, i){
    var li = el("li", "", "note"); li.appendChild(el("strong", p + " "));
    li.appendChild(bouton("Supprimer", function(){ eleves.splice(i, 1); stockEcrire("df_eleves", eleves); afficher(); }));
    ul.appendChild(li);
  });
  vue.appendChild(ul);
  zoneBilan(vue, eleves);
  vue.appendChild(bouton("Verrouiller", function(){ enseignantOK = false; msgImport = ""; afficher(); }));
}
/* ---------- PDF ---------- */
function imprimer(c, corrige){
  var old = document.getElementById("impression"); if (old) old.remove();
  var d = el("div"); d.id = "impression"; d.hidden = true;
  d.appendChild(el("h1", c.titre + (corrige ? " (corrigé)" : "")));
  d.appendChild(el("h2", "Leçon")); c.lecon.forEach(function(p){ d.appendChild(el("p", p)); });
  d.appendChild(el("h2", "L'essentiel à retenir"));
  var u = el("ul"); c.essentiel.forEach(function(p){ u.appendChild(el("li", p)); }); d.appendChild(u);
  if (c.schema){ d.appendChild(el("h2", "Schéma")); var f = el("figure"); f.innerHTML = c.schema; f.appendChild(el("figcaption", c.schemaLegende)); d.appendChild(f); }
  d.appendChild(el("h2", "Compétences"));
  c.competences.forEach(function(cp){ d.appendChild(el("p", "☐ " + cp[0] + " : " + cp[1])); });
  d.appendChild(el("h2", "Exercices"));
  c.qcm.forEach(function(q, i){
    d.appendChild(el("p", (i + 1) + ". " + q.q));
    d.appendChild(el("p", q.o.map(function(t){ return "☐ " + t; }).join("    ")));
    if (corrige) d.appendChild(el("p", "Réponse : " + q.o[q.r] + ". " + q.e));
  });
  document.body.appendChild(d);
  window.addEventListener("afterprint", function nettoyerImpression(){
    var x = document.getElementById("impression"); if (x) x.remove();
    window.removeEventListener("afterprint", nettoyerImpression);
  });
  window.print();
}

function imprimerBilan(eleves, comps, vals){
  var old = document.getElementById("impression"); if (old) old.remove();
  var d = el("div"); d.id = "impression"; d.hidden = true;
  d.appendChild(el("h1", "Bilan des compétences : Devoirs faits"));
  eleves.forEach(function(p){
    var b = calculerBilan(p, comps, vals);
    d.appendChild(el("h2", p + " : " + b.ok.length + " validée(s) sur " + comps.length));
    var ul = el("ul");
    b.ok.forEach(function(x){ ul.appendChild(el("li", ligneBilan(x, "✔"))); });
    b.ko.forEach(function(x){ ul.appendChild(el("li", ligneBilan(x, "✘ à retravailler :"))); });
    d.appendChild(ul);
  });
  document.body.appendChild(d);
  window.addEventListener("afterprint", function nettoyerBilan(){
    var x = document.getElementById("impression"); if (x) x.remove();
    window.removeEventListener("afterprint", nettoyerBilan);
  });
  window.print();
}
