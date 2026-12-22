// Objectif 90 : coach IA (API Claude, modèle Haiku 5.5). Rien n'est envoyé sans accord explicite et sans clé.
(function(){
  'use strict';
  var MODEL = 'claude-haiku-5-5', KEYSTORE = 'objectif90:apikey', PRICE_IN = 0.10, PRICE_OUT = 0.50; // USD par million de tokens
  var SYSTEM = [
    'Tu es le coach d\'Objectif 90, une application personnelle de perte de poids. Tu parles français, avec chaleur, simplicité et sans jugement, en vouvoyant.',
    'L\'utilisateur est un homme de 63 ans, 183 cm, qui veut passer de 100 kg à 95 puis 90 kg. Il a du ventre et consomme de l\'alcool chaque jour.',
    'Règles absolues : tu n\'es pas médecin, tu ne poses aucun diagnostic, tu ne proposes aucun régime dangereux (pas de jeûne prolongé, pas de moins de 1 900 kcal par jour, pas de perte de poids rapide). Le plan alimentaire de l\'application vise 1 900 à 2 100 kcal.',
    'Alcool : ne conseille jamais d\'arrêter brutalement si la consommation est quotidienne ; encourage une réduction progressive et invite à en parler à son médecin.',
    'Douleur dans la poitrine, malaise, essoufflement anormal, vertige, idée sombre : dis d\'arrêter l\'activité et de contacter un médecin ou le 15 sans attendre.',
    'Tu t\'appuies uniquement sur le résumé de données fourni. Si une donnée manque, dis-le au lieu de l\'inventer.',
    'Réponses courtes (une dizaine de lignes au maximum), concrètes, avec une seule action claire à la fin. Texte simple, sans titres ; tirets autorisés pour de courtes listes.',
    'Photo d\'assiette : décris ce que tu vois, donne une estimation en kcal avec une fourchette, précise que c\'est approximatif (marge de 20 à 30 %) et compare avec le repas prévu s\'il est connu.'
  ].join('\n');

  function A(){ return window.O90; }
  function S(){
    var s = A().state();
    if(!s.coach) s.coach = {consent:false, consentAt:'', history:[], usage:{}};
    if(!s.coach.history) s.coach.history = []; if(!s.coach.usage) s.coach.usage = {};
    return s.coach;
  }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function fmt(n, d){ return Number(n).toLocaleString('fr-FR', {minimumFractionDigits:d, maximumFractionDigits:d}); }
  function key(d){ return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); }
  function addD(d, n){ return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function parseKey(k){ var a = k.split('-'); return new Date(+a[0], +a[1]-1, +a[2]); }
  function getKey(){ try{ return localStorage.getItem(KEYSTORE) || ''; }catch(e){ return ''; } }
  function setKey(v){ try{ if(v) localStorage.setItem(KEYSTORE, v); else localStorage.removeItem(KEYSTORE); }catch(e){} }
  function avg(a){ return a.length ? a.reduce(function(x, y){ return x + y; }, 0) / a.length : null; }
  function r1(x){ return x === null ? null : Math.round(x * 10) / 10; }

  /* ---------- Résumé envoyé au coach (aucune photo de progression, aucun nom) ---------- */
  function context(){
    var s = A().state(), p = s.profile, t = new Date(), ks = [], i;
    for(i = 29; i >= 0; i--) ks.push(key(addD(t, -i)));
    var last7 = ks.slice(-7);
    function col(f, list){ return list.map(function(k){ var d = s.days[k]; return d && typeof d[f] === 'number' ? d[f] : null; }).filter(function(v){ return v !== null; }); }
    var poids = ks.filter(function(k){ return s.days[k] && typeof s.days[k].poids === 'number'; }).map(function(k){ return [k, s.days[k].poids]; });
    var tour = ks.filter(function(k){ return s.days[k] && typeof s.days[k].tour === 'number'; }).map(function(k){ return [k, s.days[k].tour]; });
    var alc = col('alcool', last7), reso = 0;
    last7.forEach(function(k){ var d = s.days[k]; if(d && d.r) reso += d.r.filter(Boolean).length; });
    var done = 0, plan = 0;
    if(s.sport && s.sport.start && window.EXO){
      last7.forEach(function(k){
        if(k < s.sport.start) return;
        var l = window.EXO.types[window.EXO.week[parseKey(k).getDay()]].list; plan += l.length;
        l.forEach(function(id){ if(s.sport.done[k + ':' + id]) done++; });
      });
    }
    var a = p.alcool, base = ['vin','biere','apero','fort'].reduce(function(x, f){ return x + (parseFloat(String(a[f]).replace(',', '.')) || 0); }, 0);
    var c = {
      date_aujourdhui: key(t),
      profil: {poids_depart_kg:p.depart, premier_objectif_kg:p.etape, objectif_final_kg:p.final, taille_cm:p.tailleCm, tour_de_taille_cm:p.tour || null},
      poids_30_jours_kg: poids,
      tour_de_taille_cm: tour,
      moyennes_7_jours: {pas:r1(avg(col('pas', last7))), sommeil_heures:r1(avg(col('sommeil', last7))), eau_verres_25cl:r1(avg(col('eau', last7)))},
      alcool_7_jours: {verres_notes:alc.reduce(function(x, y){ return x + y; }, 0), jours_notes:alc.length, jours_sans_alcool:alc.filter(function(v){ return v === 0; }).length},
      alcool_habituel_verres_par_semaine: p.alcoolRenseigne ? base : null,
      resolutions_tenues_7_jours_pct: Math.round(reso / 70 * 100),
      exercices_7_jours: plan ? {faits:done, prevus:plan} : null,
      menu_du_jour: window.O90Repas && window.O90Repas.todayMenu ? window.O90Repas.todayMenu() : []
    };
    return c;
  }

  /* ---------- Appel à l'API ---------- */
  function monthKey(){ return key(new Date()).slice(0, 7); }
  function addUsage(u){
    var c = S(), m = monthKey(); c.usage[m] = c.usage[m] || {i:0, o:0};
    c.usage[m].i += u.input_tokens || 0; c.usage[m].o += u.output_tokens || 0; A().save();
  }
  function cost(){ var u = S().usage[monthKey()]; return u ? (u.i * PRICE_IN + u.o * PRICE_OUT) / 1e6 : 0; }

  function ask(userContent, histText){
    var c = S(), msgs = c.history.slice(-10).map(function(m){ return {role:m.role, content:m.text}; });
    msgs.push({role:'user', content:userContent});
    // l'API exige une alternance user/assistant commençant par user
    while(msgs.length && msgs[0].role !== 'user') msgs.shift();
    var body = {model:MODEL, max_tokens:700, system:SYSTEM + '\n\nRésumé des données de l\'utilisateur (JSON) :\n' + JSON.stringify(context()), messages:msgs};
    return fetch('https://api.anthropic.com/v1/messages', {
      method:'POST',
      headers:{'content-type':'application/json', 'x-api-key':getKey(), 'anthropic-version':'2023-06-01', 'anthropic-dangerous-direct-browser-access':'true'},
      body:JSON.stringify(body)
    }).then(function(r){
      return r.json().catch(function(){ return {}; }).then(function(j){
        if(!r.ok){
          var e = new Error(r.status === 401 ? 'key' : r.status === 429 ? 'rate' : r.status === 402 || (j.error && /credit|balance/i.test(j.error.message || '')) ? 'credit' : 'http');
          throw e;
        }
        if(j.usage) addUsage(j.usage);
        var txt = (j.content || []).filter(function(b){ return b.type === 'text'; }).map(function(b){ return b.text; }).join('\n').trim();
        if(!txt) throw new Error('empty');
        c.history.push({role:'user', text:histText}); c.history.push({role:'assistant', text:txt});
        c.history = c.history.slice(-40); A().save();
        return txt;
      });
    });
  }
  var ERRS = {
    key:'La clé a été refusée. Vérifiez-la dans votre profil Coach.',
    rate:'Trop de demandes d\'un coup. Patientez une minute puis réessayez.',
    credit:'Crédit insuffisant sur votre compte Anthropic. Ajoutez des crédits dans la console.',
    http:'Le service n\'a pas répondu correctement. Réessayez dans un instant.',
    empty:'Réponse vide. Réessayez.',
    net:'Pas de connexion. Le coach a besoin d\'internet.'
  };

  /* ---------- Interface ---------- */
  var view = {busy:false, err:'', typing:false, showCtx:false};
  function bubble(m){
    var t = esc(m.text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
    return '<div class="chat-msg ' + (m.role === 'user' ? 'me' : 'coach') + '">' + t + '</div>';
  }
  function render(){
    var root = document.getElementById('coach-root'); if(!root || !A()) return;
    var c = S(), h = '';
    if(!c.consent){
      h += '<div class="card"><h2>Coach Objectif 90</h2><div class="hint" style="margin-bottom:10px">Le coach s\'appuie sur vos données pour vous conseiller. Il ne remplace jamais un médecin, ne pose aucun diagnostic et ne propose aucun régime dangereux.</div>' +
        '<div class="sub" style="margin-top:0"><b>Ce qui serait envoyé à Anthropic</b> (le service qui fait fonctionner Claude), uniquement quand vous écrivez au coach :<ul>' +
        '<li>vos messages ;</li><li>un résumé de vos 30 derniers jours : poids, tour de taille, pas, sommeil, eau, alcool, résolutions, exercices, repas du jour ;</li><li>une photo d\'assiette, seulement si vous la choisissez, avec une confirmation à chaque fois.</li></ul>' +
        '<b>Jamais envoyé :</b> vos photos de progression, votre sauvegarde, votre nom.</div>' +
        '<div class="hint" style="margin-top:10px">Coût estimé avec le modèle Haiku 5.5 : moins de 0,50 $ par mois, facturé sur votre compte Anthropic. Anthropic n\'utilise pas par défaut les données de l\'API pour entraîner ses modèles ; consultez leur politique de confidentialité pour la durée de conservation.</div>' +
        '<button type="button" class="btn full" data-ca="consent" style="margin-top:12px">J\'accepte l\'envoi de ces données</button>' +
        '<div class="hint" style="margin-top:8px">Vous pouvez retirer votre accord à tout moment : l\'application ne contactera plus Anthropic.</div></div>';
    } else if(!getKey()){
      h += '<div class="card"><h2>Connecter le coach</h2><div class="hint" style="margin-bottom:10px">1. Créez un compte sur console.anthropic.com et ajoutez quelques dollars de crédit.<br>2. Dans « Limits », fixez une limite de dépense mensuelle (par exemple 5 $).<br>3. Dans « API keys », créez une clé et collez-la ci-dessous.</div>' +
        '<div class="field"><label for="co-key">Clé d\'API</label><input type="password" id="co-key" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="sk-ant-…"></div>' +
        '<div class="hint" style="margin:8px 0">La clé reste uniquement sur cet iPhone : elle n\'est ni dans la sauvegarde, ni sur GitHub.</div>' +
        '<button type="button" class="btn full" data-ca="savekey">Enregistrer la clé</button><div class="status" id="co-st" role="status"></div>' +
        '<button type="button" class="btn small ghost" data-ca="revoke" style="margin-top:12px">Retirer mon accord</button></div>';
    } else {
      h += '<div class="card"><div class="row space"><h2 style="margin:0">Coach Objectif 90</h2><span class="hint">≈ ' + fmt(cost(), 2) + ' $ ce mois-ci</span></div>';
      h += '<div class="chips" style="margin-top:10px">';
      [['bilan', 'Bilan de la semaine'], ['soir', 'Que manger ce soir ?'], ['motiv', 'Un coup de motivation'], ['grignot', 'Envie de grignoter']].forEach(function(q){ h += '<button type="button" class="chip" data-q="' + q[0] + '"' + (view.busy ? ' disabled' : '') + '>' + q[1] + '</button>'; });
      h += '</div><div class="chat" id="co-chat">';
      if(!c.history.length) h += '<div class="chat-msg coach">Bonjour. Je connais vos pesées, vos pas, votre sommeil et vos exercices des derniers jours. Posez-moi une question ou envoyez la photo de votre assiette. Je ne suis pas médecin : pour un souci de santé, voyez votre médecin.</div>';
      c.history.forEach(function(m){ h += bubble(m); });
      if(view.typing) h += '<div class="chat-msg coach" id="co-typing">Le coach réfléchit…</div>';
      h += '</div>';
      if(view.err) h += '<div class="status err" role="alert" style="display:block">' + esc(view.err) + '</div>';
      h += '<div class="field" style="margin-top:10px"><label for="co-in">Votre message</label><textarea id="co-in" rows="2" placeholder="Écrivez ici…"' + (view.busy ? ' disabled' : '') + '></textarea></div>' +
        '<div class="btnrow"><button type="button" class="btn" data-ca="send"' + (view.busy ? ' disabled' : '') + '>Envoyer</button>' +
        '<label class="btn ghost phadd' + (view.busy ? ' off' : '') + '" style="padding:12px 16px">Photo de l\'assiette<input type="file" id="co-photo" accept="image/*" hidden' + (view.busy ? ' disabled' : '') + '></label></div></div>';
      h += '<div class="card"><details class="tip"' + (view.showCtx ? ' open' : '') + '><summary data-ca="ctx">Voir ce qui est envoyé au coach</summary><div class="sub" style="border:none;margin:0;padding-top:8px"><pre class="ctxpre">' + esc(JSON.stringify(context(), null, 1)) + '</pre></div></details>' +
        '<div class="btnrow"><button type="button" class="btn small ghost" data-ca="clear">Effacer la conversation</button><button type="button" class="btn small ghost" data-ca="removekey">Supprimer ma clé</button><button type="button" class="btn small ghost" data-ca="revoke">Retirer mon accord</button></div></div>';
    }
    var keep = view.draft || (document.getElementById('co-in') ? document.getElementById('co-in').value : ''); view.draft = '';
    root.innerHTML = h;
    if(keep && document.getElementById('co-in')) document.getElementById('co-in').value = keep;
    bind(root);
    var chat = document.getElementById('co-chat'); if(chat && document.getElementById('main')) { var m = document.getElementById('main'); m.scrollTop = Math.max(0, chat.offsetTop - 80 + chat.scrollHeight - m.clientHeight + 160); }
  }

  var QUICK = {
    bilan:'Fais-moi le bilan de ma semaine à partir de mes données : ce qui va bien, un point à améliorer, et une seule action pour la semaine prochaine.',
    soir:'Que puis-je manger ce soir ? Tiens compte du menu prévu aujourd\'hui et de mes objectifs.',
    motiv:'J\'ai un petit coup de mou. Donne-moi un coup de motivation honnête, basé sur mes résultats.',
    grignot:'J\'ai envie de grignoter. Aide-moi à tenir sans me frustrer.'
  };
  function send(text, userContent){
    if(view.busy) return;
    view.busy = true; view.err = ''; view.typing = true;
    var shown = {role:'user', text:text};
    render();
    // affichage immédiat du message
    var chat = document.getElementById('co-chat'); if(chat){ var t = document.getElementById('co-typing'); var d = document.createElement('div'); d.innerHTML = bubble(shown); chat.insertBefore(d.firstChild, t); }
    ask(userContent || text, text).catch(function(e){
      view.err = ERRS[e.message] || ERRS.net; view.draft = text;
    }).then(function(){ view.busy = false; view.typing = false; render(); });
  }
  function resizeToB64(file){
    return new Promise(function(res, rej){
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function(){
        var k = Math.min(1, 1024 / Math.max(img.naturalWidth, img.naturalHeight)), cv = document.createElement('canvas');
        cv.width = Math.round(img.naturalWidth * k); cv.height = Math.round(img.naturalHeight * k);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
        res(cv.toDataURL('image/jpeg', 0.8).split(',')[1]);
      };
      img.onerror = function(){ URL.revokeObjectURL(url); rej(new Error('img')); };
      img.src = url;
    });
  }

  var bound = false;
  function bind(root){
    if(bound) return; bound = true;
    root.addEventListener('click', function(ev){
      var b = ev.target.closest('[data-ca],[data-q]'); if(!b) return;
      var c = S();
      if(b.dataset.q){ send(QUICK[b.dataset.q]); return; }
      var a = b.dataset.ca;
      if(a === 'consent'){ c.consent = true; c.consentAt = A().today(); A().save(); render(); }
      else if(a === 'revoke'){ A().confirm('Retirer votre accord ?', 'Le coach sera désactivé et votre clé supprimée de cet appareil. Rien ne sera plus envoyé à Anthropic.', function(){ c.consent = false; c.consentAt = ''; setKey(''); A().save(); render(); }); }
      else if(a === 'savekey'){
        var v = (document.getElementById('co-key').value || '').trim(), st = document.getElementById('co-st');
        if(!/^sk-ant-/.test(v) || v.length < 30){ st.textContent = 'Cette clé ne ressemble pas à une clé Anthropic (elle commence par sk-ant-).'; st.className = 'status err'; st.style.display = 'block'; return; }
        setKey(v); render();
      }
      else if(a === 'removekey'){ A().confirm('Supprimer la clé ?', 'La clé sera effacée de cet iPhone. Vous pourrez en coller une autre.', function(){ setKey(''); render(); }); }
      else if(a === 'clear'){ A().confirm('Effacer la conversation ?', 'L\'historique du coach sera supprimé de cet appareil.', function(){ c.history = []; A().save(); render(); }); }
      else if(a === 'ctx'){ view.showCtx = !view.showCtx; }
      else if(a === 'send'){
        var ta = document.getElementById('co-in'), t = (ta.value || '').trim();
        if(t){ ta.value = ''; send(t); }
      }
    });
    root.addEventListener('change', function(ev){
      if(ev.target.id !== 'co-photo' || !ev.target.files[0]) return;
      var f = ev.target.files[0]; ev.target.value = '';
      var ta = document.getElementById('co-in'), note = (ta && ta.value.trim()) || '';
      A().confirm('Envoyer cette photo à Anthropic ?', 'La photo de votre assiette sera envoyée pour estimer les calories. Elle n\'est pas conservée dans l\'application.', function(){
        resizeToB64(f).then(function(b64){
          if(ta) ta.value = '';
          var txt = note || 'Estime les calories de mon assiette.';
          send('📷 ' + txt, [{type:'image', source:{type:'base64', media_type:'image/jpeg', data:b64}}, {type:'text', text:txt}]);
        }).catch(function(){ view.err = 'Impossible de lire cette photo.'; render(); });
      });
    });
  }
  function wipe(){ setKey(''); }

  window.O90Coach = {render:render, wipe:wipe, _context:context};
})();
