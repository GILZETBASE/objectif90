// Objectif 90 : rappels (fichier Calendrier .ics) et import Apple Santé (via Raccourcis).
(function(){
  'use strict';
  function A(){ return window.O90; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function fmt(n, d){ return Number(n).toLocaleString('fr-FR', {minimumFractionDigits:d, maximumFractionDigits:d}); }
  function key(d){ return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); }

  var ITEMS = [
    {id:'pesee', label:'Me peser (le matin, à jeun)', title:'Pesée du matin', def:'07:30', on:true},
    {id:'eau', label:'Boire un verre d\'eau', title:'Un verre d\'eau', def:'11:00', on:false},
    {id:'marche', label:'Marche active', title:'Marche active 30 à 45 minutes', def:'17:30', on:true},
    {id:'exo', label:'Mes exercices du jour', title:'Mes exercices du jour', def:'18:30', on:true},
    {id:'saisie', label:'Noter ma journée', title:'Noter ma journée dans Objectif 90', def:'21:00', on:true}
  ];
  function R(){
    var s = A().state();
    if(!s.rappels) s.rappels = {};
    ITEMS.forEach(function(it){ if(!s.rappels[it.id]) s.rappels[it.id] = {on:it.on, time:it.def}; });
    return s.rappels;
  }

  /* ---------- Fichier .ics : événements quotidiens avec alerte à l'heure ---------- */
  function pad(n){ return String(n).padStart(2, '0'); }
  function stamp(d){ return d.getUTCFullYear() + pad(d.getUTCMonth()+1) + pad(d.getUTCDate()) + 'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + 'Z'; }
  function ics(){
    var r = R(), now = new Date(), L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Objectif 90//FR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'], n = 0;
    ITEMS.forEach(function(it){
      var c = r[it.id]; if(!c.on || !/^\d{2}:\d{2}$/.test(c.time)) return;
      var hh = +c.time.slice(0, 2), mm = +c.time.slice(3), start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm);
      if(start <= now) start.setDate(start.getDate() + 1);
      var ds = start.getFullYear() + pad(start.getMonth()+1) + pad(start.getDate()) + 'T' + pad(hh) + pad(mm) + '00';
      n++;
      L.push('BEGIN:VEVENT', 'UID:objectif90-' + it.id + '-' + ds + '@objectif90', 'DTSTAMP:' + stamp(now), 'DTSTART:' + ds, 'DURATION:PT15M',
        'RRULE:FREQ=DAILY;COUNT=180', 'SUMMARY:Objectif 90 - ' + it.title.replace(/[,;]/g, ' '), 'DESCRIPTION:Rappel Objectif 90',
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Objectif 90 - ' + it.title.replace(/[,;]/g, ' '), 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT');
    });
    L.push('END:VCALENDAR');
    return {text:L.join('\r\n') + '\r\n', count:n};
  }
  function download(){
    var f = ics();
    if(!f.count) return 0;
    var b = new Blob([f.text], {type:'text/calendar;charset=utf-8'}), u = URL.createObjectURL(b), a = document.createElement('a');
    a.href = u; a.download = 'objectif90-rappels.ics'; document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(u); a.remove(); }, 2000);
    return f.count;
  }

  /* ---------- Import Santé : texte produit par le raccourci ---------- */
  function parse(text){
    var today = A().today(), rows = [];
    String(text || '').split(/\r?\n/).map(function(l){ return l.trim(); }).filter(Boolean).forEach(function(l){
      var o = {date:(l.match(/\d{4}-\d{2}-\d{2}/) || [today])[0], err:''}, found = false;
      ['pas', 'poids', 'sommeil'].forEach(function(f){
        var m = l.match(new RegExp('(?:^|[^a-z])' + f + '\\s*=\\s*([0-9]+(?:[.,][0-9]+)?)', 'i'));
        if(m){ o[f] = parseFloat(m[1].replace(',', '.')); found = true; }
      });
      if(!found) return;
      if(o.date > today) o.err = 'date dans le futur';
      else if(o.poids !== undefined && (o.poids < 30 || o.poids > 250)) o.err = 'poids invalide';
      else if(o.sommeil !== undefined && (o.sommeil < 0 || o.sommeil > 24)) o.err = 'sommeil invalide';
      rows.push(o);
    });
    return rows;
  }
  function applyRows(rows){
    var n = 0;
    rows.forEach(function(o){
      if(o.err) return;
      var d = A().day(o.date);
      if(o.pas !== undefined) d.pas = Math.round(o.pas);
      if(o.poids !== undefined) d.poids = Math.round(o.poids * 10) / 10;
      if(o.sommeil !== undefined) d.sommeil = Math.round(o.sommeil * 10) / 10;
      n++;
    });
    A().save(); A().reload();
    return n;
  }

  /* ---------- Interface (dans l'écran Profil) ---------- */
  var view = {text:'', msg:'', err:false};
  function rowHtml(o){
    var d = new Date(+o.date.slice(0, 4), +o.date.slice(5, 7) - 1, +o.date.slice(8)), parts = [];
    if(o.pas !== undefined) parts.push(fmt(o.pas, 0) + ' pas');
    if(o.poids !== undefined) parts.push(fmt(o.poids, 1) + ' kg');
    if(o.sommeil !== undefined) parts.push(fmt(o.sommeil, 1) + ' h de sommeil');
    return '<li' + (o.err ? ' style="color:var(--warn)"' : '') + '>' + esc(d.toLocaleDateString('fr-FR', {day:'numeric', month:'short'})) + ' : ' + esc(parts.join(' · ')) + (o.err ? ' (' + esc(o.err) + ', ignoré)' : '') + '</li>';
  }
  function render(){
    var root = document.getElementById('rappels-root'); if(!root || !A()) return;
    var r = R(), h = '<div class="card"><h2>Rappels</h2><div class="hint" style="margin-bottom:10px">Choisissez vos rappels et leurs horaires, puis ajoutez-les à l\'app Calendrier de l\'iPhone : ils sonneront tous les jours, application fermée, pendant 6 mois.</div>';
    ITEMS.forEach(function(it){
      h += '<div class="rrow"><label class="rlab"><input type="checkbox" data-rc="' + it.id + '"' + (r[it.id].on ? ' checked' : '') + '> ' + esc(it.label) + '</label>' +
        '<input type="time" class="rtime" data-rt="' + it.id + '" value="' + esc(r[it.id].time) + '" aria-label="Heure : ' + esc(it.label) + '"></div>';
    });
    h += '<button type="button" class="btn full" data-ra="ics" style="margin-top:12px">Ajouter à mon calendrier</button>';
    h += '<div class="status" id="ra-st" role="status"></div>';
    h += '<details class="tip" style="margin-top:10px"><summary>Rien ne s\'ouvre ou rien ne sonne ?</summary><div class="sub" style="border:none;margin:0;padding-top:8px">' +
      '<p style="margin:0 0 8px">1. Le fichier doit s\'ouvrir avec « Ajouter à Calendrier » : touchez « Tout ajouter ». S\'il ne s\'ouvre pas, ouvrez l\'application dans Safari (adresse de l\'application), réglez les heures et recommencez.</p>' +
      '<p style="margin:0 0 8px">2. Réglages > Calendrier > Alertes par défaut : vérifiez que les alertes sont actives. Les modes Concentration et Ne pas déranger peuvent les couper.</p>' +
      '<p style="margin:0">3. Pour changer une heure plus tard, modifiez l\'événement dans Calendrier, ou supprimez les événements « Objectif 90 » et recommencez ici.</p></div></details></div>';

    h += '<div class="card"><h2>Apple Santé</h2><div class="hint" style="margin-bottom:10px">Une application web ne peut pas lire Santé directement. Un petit raccourci de l\'app Raccourcis copie vos pas et votre poids sous forme de texte, que vous collez ici. Rien ne quitte votre iPhone.</div>';
    h += '<details class="tip"><summary>Créer le raccourci (une seule fois)</summary><div class="sub" style="border:none;margin:0;padding-top:8px"><ol class="xsteps">' +
      '<li>Ouvrez l\'app Raccourcis, touchez + et nommez-le « Santé vers Objectif 90 ».</li>' +
      '<li>Ajoutez « Trouver des échantillons Santé » : type Pas, date de début « est aujourd\'hui ».</li>' +
      '<li>Ajoutez « Calculer des statistiques » : Somme. Elle donne vos pas du jour.</li>' +
      '<li>Ajoutez « Trouver des échantillons Santé » : type Poids, trié par date de début, du plus récent, limite 1.</li>' +
      '<li>Ajoutez « Formater la date » (date actuelle, format personnalisé aaaa-MM-jj).</li>' +
      '<li>Ajoutez « Texte » avec : <b>O90;</b> [la date formatée] <b>;pas=</b> [la somme] <b>;poids=</b> [l\'échantillon de poids].</li>' +
      '<li>Ajoutez « Copier dans le presse-papiers ».</li>' +
      '<li>Option : dans l\'onglet Automatisation, créez une automatisation « Heure du jour » (21 h 30) qui lance ce raccourci.</li></ol>' +
      '<p style="margin:8px 0 0">Le sommeil se saisit à la main sur l\'accueil : il est trop fastidieux à extraire de Santé. Ce montage est à valider sur votre iPhone ; dites-moi à quelle étape cela bloque.</p></div></details>';
    h += '<div class="field" style="margin-top:12px"><label for="sa-text">Texte du raccourci</label><textarea id="sa-text" rows="2" spellcheck="false" placeholder="O90;2026-12-22;pas=8123;poids=99,4">' + esc(view.text) + '</textarea></div>';
    var rows = parse(view.text);
    if(rows.length) h += '<ul class="xsteps" style="margin:10px 0">' + rows.map(rowHtml).join('') + '</ul>';
    else if(view.text.trim()) h += '<div class="hint" style="margin-top:8px">Texte non reconnu. Il doit contenir par exemple pas=8123 ou poids=99,4.</div>';
    var ok = rows.filter(function(o){ return !o.err; }).length;
    h += '<div class="btnrow"><button type="button" class="btn small ghost" data-ra="paste">Coller</button><button type="button" class="btn small" data-ra="import"' + (ok ? '' : ' disabled') + '>Importer' + (ok ? ' (' + ok + ' jour' + (ok > 1 ? 's' : '') + ')' : '') + '</button></div>';
    h += '<div class="status' + (view.err ? ' err' : '') + '" role="status" style="display:' + (view.msg ? 'block' : 'none') + '">' + esc(view.msg) + '</div></div>';
    root.innerHTML = h;
    bind(root);
  }
  function flash(el, msg, err){ el.textContent = msg; el.classList.toggle('err', !!err); el.style.display = 'block'; }

  var bound = false;
  function bind(root){
    if(bound) return; bound = true;
    root.addEventListener('change', function(ev){
      var t = ev.target, r = R();
      if(t.dataset.rc){ r[t.dataset.rc].on = t.checked; A().save(); }
      else if(t.dataset.rt){ if(/^\d{2}:\d{2}$/.test(t.value)){ r[t.dataset.rt].time = t.value; A().save(); } }
    });
    root.addEventListener('input', function(ev){
      if(ev.target.id !== 'sa-text') return;
      view.text = ev.target.value; view.msg = '';
      var pos = ev.target.selectionStart; render();
      var ta = document.getElementById('sa-text'); ta.focus(); try{ ta.setSelectionRange(pos, pos); }catch(e){}
    });
    root.addEventListener('click', function(ev){
      var b = ev.target.closest('[data-ra]'); if(!b) return;
      var a = b.dataset.ra;
      if(a === 'ics'){
        var st = document.getElementById('ra-st'), n = download();
        if(n) flash(st, n + ' rappel' + (n > 1 ? 's' : '') + ' prêts. Touchez « Tout ajouter » dans Calendrier.');
        else flash(st, 'Activez au moins un rappel.', true);
      }
      else if(a === 'paste'){
        var done = function(t){ view.text = t; view.msg = ''; render(); };
        try{
          if(navigator.clipboard && navigator.clipboard.readText) navigator.clipboard.readText().then(done).catch(function(){ view.msg = 'Collage refusé : touchez le champ, collez avec le menu du téléphone.'; view.err = true; render(); });
          else { view.msg = 'Touchez le champ et collez avec le menu du téléphone.'; view.err = true; render(); }
        }catch(e){ view.msg = 'Touchez le champ et collez avec le menu du téléphone.'; view.err = true; render(); }
      }
      else if(a === 'import'){
        var n2 = applyRows(parse(view.text));
        view.text = ''; view.err = false; view.msg = n2 + ' jour' + (n2 > 1 ? 's' : '') + ' importé' + (n2 > 1 ? 's' : '') + '.'; render();
      }
    });
  }
  window.O90Rappels = {render:render, _ics:ics, _parse:parse};
})();
