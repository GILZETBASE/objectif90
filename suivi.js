// Objectif 90 : suivi des résultats (bilan, courbes, alcool, photos privées, export CSV).
(function(){
  'use strict';
  function A(){ return window.O90; }
  function S(){ return A().state(); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function fmt(n, dec){ return Number(n).toLocaleString('fr-FR', {minimumFractionDigits:dec, maximumFractionDigits:dec}); }
  function key(d){ return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); }
  function parseKey(k){ var a = k.split('-'); return new Date(+a[0], +a[1]-1, +a[2]); }
  function addD(d, n){ return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function shortDate(k){ return parseKey(k).toLocaleDateString('fr-FR', {day:'numeric', month:'short'}); }
  function longDate(k){ return parseKey(k).toLocaleDateString('fr-FR', {day:'numeric', month:'long', year:'numeric'}); }
  function num(x){ return typeof x === 'number' && isFinite(x) ? x : null; }

  var METRICS = [
    {k:'poids',   l:'Poids',      u:'kg',     kind:'line', dec:1, get:function(d){ return num(d.poids); }},
    {k:'tour',    l:'Taille',     u:'cm',     kind:'line', dec:1, get:function(d){ return num(d.tour); }},
    {k:'pas',     l:'Pas',        u:'',       kind:'bar',  dec:0, get:function(d){ return num(d.pas); }},
    {k:'sommeil', l:'Sommeil',    u:'h',      kind:'bar',  dec:1, target:7, get:function(d){ return num(d.sommeil); }},
    {k:'eau',     l:'Eau',        u:'verres', kind:'bar',  dec:1, get:function(d){ return num(d.eau); }},
    {k:'alcool',  l:'Alcool',     u:'verres', kind:'bar',  dec:1, get:function(d){ return num(d.alcool); }},
    {k:'reg',     l:'Régularité', u:'%',      kind:'bar',  dec:0, max:100, get:function(d){ return d.r ? d.r.filter(Boolean).length * 10 : null; }}
  ];
  var RANGES = [{k:7,l:'7 j'},{k:30,l:'30 j'},{k:90,l:'3 mois'},{k:180,l:'6 mois'},{k:365,l:'1 an'}];
  var view = {metric:'poids', range:30, pv:'face', sel:null, photos:[], urls:[], ready:false, busy:false, msg:''};

  function metric(k){ return METRICS.filter(function(m){ return m.k === k; })[0]; }
  function dayVal(m, k){ var d = S().days[k]; return d ? m.get(d) : null; }
  function keysBack(n){ var t = new Date(), o = []; for(var i = n - 1; i >= 0; i--) o.push(key(addD(t, -i))); return o; }
  function avg(a){ return a.length ? a.reduce(function(x, y){ return x + y; }, 0) / a.length : null; }
  function niceMax(m){
    if(m <= 0) return 1;
    var p = Math.pow(10, Math.floor(Math.log10(m))), f = m / p;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : f <= 8 ? 8 : 10) * p;
  }

  /* ---------- Bilan des 7 derniers jours ---------- */
  function bilan(){
    var ks = keysBack(7), s = S(), out = [];
    var pw = ks.filter(function(k){ return dayVal(metric('poids'), k) !== null; });
    var dp = pw.length >= 2 ? dayVal(metric('poids'), pw[pw.length-1]) - dayVal(metric('poids'), pw[0]) : null;
    out.push(['Poids', dp === null ? '—' : (dp > 0 ? '+' : dp < 0 ? '−' : '') + fmt(Math.abs(dp), 1) + ' kg', pw.length >= 2 ? 'sur la semaine' : 'deux pesées requises']);
    function mean(k, dec, u){
      var v = ks.map(function(x){ return dayVal(metric(k), x); }).filter(function(x){ return x !== null; });
      return [v.length ? fmt(avg(v), dec) + (u ? ' ' + u : '') : '—', v.length ? 'moyenne sur ' + v.length + ' j' : 'pas de saisie'];
    }
    var pas = mean('pas', 0, ''), som = mean('sommeil', 1, 'h'), eau = mean('eau', 1, 'verres');
    out.push(['Pas par jour', pas[0], pas[1]]);
    out.push(['Sommeil', som[0], som[1]]);
    out.push(['Eau', eau[0], eau[1]]);
    var tot = 0; ks.forEach(function(k){ var d = s.days[k]; if(d && d.r) tot += d.r.filter(Boolean).length; });
    out.push(['Résolutions', Math.round(tot / 70 * 100) + ' %', 'tenues sur 7 jours']);
    var done = 0, plan = 0;
    if(s.sport && s.sport.start && window.EXO){
      ks.forEach(function(k){
        if(k < s.sport.start) return;
        plan += window.EXO.types[window.EXO.week[parseKey(k).getDay()]].list.length;
        window.EXO.types[window.EXO.week[parseKey(k).getDay()]].list.forEach(function(id){ if(s.sport.done[k + ':' + id]) done++; });
      });
    }
    out.push(['Exercices', plan ? done + ' / ' + plan : '—', plan ? 'faits cette semaine' : 'programme non démarré']);
    var h = '<div class="metric-grid">';
    out.forEach(function(o){ h += '<div class="metric"><div class="mlabel">' + esc(o[0]) + '</div><div class="mvalue">' + esc(o[1]) + '</div><div class="msub">' + esc(o[2]) + '</div></div>'; });
    return h + '</div>';
  }

  /* ---------- Courbes ---------- */
  function chartHtml(m){
    var ks = keysBack(view.range), W = 300, H = 150, L = 34, R = 8, T = 12, B = 20, n = ks.length;
    var vals = ks.map(function(k){ return dayVal(m, k); });
    var rec = []; vals.forEach(function(v, i){ if(v !== null) rec.push({i:i, v:v}); });
    if(rec.length < (m.kind === 'line' ? 2 : 1)){
      return {html:'<div class="hint" style="padding:18px 4px">' + (rec.length ? 'Une seule mesure sur cette période : la courbe apparaît dès la deuxième.' : 'Aucune donnée sur cette période. Saisissez-la depuis l\'accueil.') + '</div>', stats:''};
    }
    var X = function(i){ return L + (n === 1 ? 0 : i / (n - 1)) * (W - L - R); };
    var svg = '', mn, mx, label;
    if(m.kind === 'line'){
      var ws = rec.map(function(r){ return r.v; }); mn = Math.min.apply(null, ws); mx = Math.max.apply(null, ws);
      if(mx - mn < 1){ mn -= .5; mx += .5; } else { mn = Math.floor(mn); mx = Math.ceil(mx); }
      var Y = function(v){ return T + (mx - v) / (mx - mn) * (H - T - B); };
      var pts = rec.map(function(r){ return X(r.i).toFixed(1) + ',' + Y(r.v).toFixed(1); });
      var last = rec[rec.length - 1], first = rec[0];
      svg += grid(mn, mx, L, T, W, R, H, B, m.dec);
      svg += '<path d="M' + X(first.i).toFixed(1) + ',' + (H - B) + ' L' + pts.join(' L') + ' L' + X(last.i).toFixed(1) + ',' + (H - B) + ' Z" fill="var(--accent)" opacity=".14"/>';
      svg += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
      if(rec.length <= 40) rec.forEach(function(r){ svg += '<circle cx="' + X(r.i).toFixed(1) + '" cy="' + Y(r.v).toFixed(1) + '" r="2.2" fill="var(--accent)"/>'; });
      svg += '<circle cx="' + X(last.i).toFixed(1) + '" cy="' + Y(last.v).toFixed(1) + '" r="4.2" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
      svg += '<text x="' + X(last.i).toFixed(1) + '" y="' + (Y(last.v) - 8).toFixed(1) + '" text-anchor="end" style="fill:var(--text);font-weight:700">' + fmt(last.v, m.dec) + '</text>';
      label = ks[first.i];
    } else {
      // barres : par jour jusqu'à 30 j, par semaine (moyenne) au-delà
      var bars = [], step = view.range <= 30 ? 1 : 7;
      for(var i = 0; i < n; i += step){
        var seg = vals.slice(i, i + step).filter(function(v){ return v !== null; });
        bars.push({i:i + (step - 1) / 2, v:seg.length ? avg(seg) : null, span:step});
      }
      var mv = Math.max.apply(null, bars.map(function(b){ return b.v === null ? 0 : b.v; }));
      mx = m.max || niceMax(Math.max(mv, m.target || 0)); mn = 0;
      var Yb = function(v){ return T + (mx - v) / mx * (H - T - B); };
      svg += grid(0, mx, L, T, W, R, H, B, m.dec);
      var bw = Math.max(1.5, (W - L - R) / bars.length * 0.68);
      bars.forEach(function(b){
        if(b.v === null) return;
        var x = L + (n === 1 ? 0 : b.i / (n - 1)) * (W - L - R) - bw / 2, y = Yb(b.v);
        svg += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, H - B - y).toFixed(1) + '" rx="2" fill="var(--accent)"/>';
      });
      if(m.target) svg += '<line x1="' + L + '" y1="' + Yb(m.target).toFixed(1) + '" x2="' + (W - R) + '" y2="' + Yb(m.target).toFixed(1) + '" stroke="var(--good)" stroke-width="1.4" stroke-dasharray="4 3"/><text x="' + (W - R) + '" y="' + (Yb(m.target) - 3).toFixed(1) + '" text-anchor="end" style="fill:var(--good)">objectif ' + m.target + ' ' + m.u + '</text>';
      label = ks[0];
    }
    svg += '<text x="' + L + '" y="' + (H - 4) + '">' + shortDate(label) + '</text><text x="' + (W - R) + '" y="' + (H - 4) + '" text-anchor="end">' + shortDate(ks[n - 1]) + '</text>';
    var all = rec.map(function(r){ return r.v; });
    var stats = '<div class="metric-grid" style="margin-top:10px">' +
      '<div class="metric"><div class="mlabel">Moyenne</div><div class="mvalue">' + fmt(avg(all), m.dec) + ' <small>' + m.u + '</small></div></div>' +
      (m.kind === 'line'
        ? '<div class="metric"><div class="mlabel">Variation</div><div class="mvalue">' + (all[all.length-1] - all[0] > 0 ? '+' : all[all.length-1] - all[0] < 0 ? '−' : '') + fmt(Math.abs(all[all.length-1] - all[0]), m.dec) + ' <small>' + m.u + '</small></div></div>'
        : '<div class="metric"><div class="mlabel">Jours renseignés</div><div class="mvalue">' + rec.length + ' <small>/ ' + n + '</small></div></div>') +
      '</div>';
    return {html:'<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Courbe : ' + esc(m.l) + '">' + svg + '</svg>', stats:stats};
  }
  function grid(mn, mx, L, T, W, R, H, B, dec){
    var s = '', mid = (mn + mx) / 2, ys = [[mx, T], [mid, (T + H - B) / 2], [mn, H - B]];
    ys.forEach(function(p, i){
      s += '<line x1="' + L + '" y1="' + p[1] + '" x2="' + (W - R) + '" y2="' + p[1] + '" stroke="var(--line)"' + (i === 1 ? ' stroke-dasharray="2 3"' : '') + '/>';
      s += '<text x="' + (L - 4) + '" y="' + (p[1] + 3) + '" text-anchor="end">' + fmt(p[0], mx - mn < 5 && dec ? 1 : (dec && p[0] % 1 ? 1 : 0)) + '</text>';
    });
    return s;
  }

  /* ---------- Alcool ---------- */
  function alcoolHtml(){
    var p = S().profile, a = p.alcool, ks = keysBack(7), m = metric('alcool');
    var rec = ks.map(function(k){ return dayVal(m, k); }).filter(function(v){ return v !== null; });
    var tot = rec.reduce(function(x, y){ return x + y; }, 0), zero = rec.filter(function(v){ return v === 0; }).length;
    var base = (parseFloat(String(a.vin).replace(',', '.')) || 0) + (parseFloat(String(a.biere).replace(',', '.')) || 0) + (parseFloat(String(a.apero).replace(',', '.')) || 0) + (parseFloat(String(a.fort).replace(',', '.')) || 0);
    var h = '<div class="card"><h2>Alcool</h2>';
    if(rec.length){
      h += '<div class="metric-grid"><div class="metric"><div class="mlabel">7 derniers jours</div><div class="mvalue">' + fmt(tot, 0) + ' <small>verre' + (tot > 1 ? 's' : '') + '</small></div><div class="msub">≈ ' + fmt(tot * 90, 0) + ' kcal</div></div>' +
        '<div class="metric"><div class="mlabel">Jours sans alcool</div><div class="mvalue">' + zero + ' <small>/ ' + rec.length + ' notés</small></div></div></div>';
    } else {
      h += '<div class="hint">Notez chaque jour le nombre de verres depuis l\'accueil (« Ma saisie du jour »). Appuyez sur − pour noter un jour sans alcool.</div>';
    }
    if(p.alcoolRenseigne && base > 0) h += '<div class="hint" style="margin-top:10px">Votre point de départ : environ ' + fmt(base, 0) + ' verres par semaine' + (rec.length >= 3 ? ' (cette semaine : ' + fmt(tot / rec.length * 7, 0) + ' en projection)' : '') + '. Réduire progressivement est l\'objectif, sans pression.</div>';
    else if(!p.alcoolRenseigne) h += '<div class="hint" style="margin-top:10px">Renseignez votre consommation habituelle dans votre profil pour comparer.</div>';
    h += '<div class="medical-warning" style="margin-top:12px">Si vous buvez chaque jour depuis longtemps, ne vous arrêtez pas brutalement : parlez-en à votre médecin, qui pourra vous accompagner en sécurité. L\'estimation en kcal est une moyenne (≈ 90 kcal par verre).</div></div>';
    return h;
  }

  /* ---------- Photos (stockées sur l'appareil, dans IndexedDB) ---------- */
  var DB = null;
  function db(){
    if(DB) return DB;
    DB = new Promise(function(res, rej){
      if(!window.indexedDB){ rej(new Error('idb')); return; }
      var r = indexedDB.open('objectif90-photos', 1);
      r.onupgradeneeded = function(){ r.result.createObjectStore('photos', {keyPath:'id', autoIncrement:true}); };
      r.onsuccess = function(){ res(r.result); };
      r.onerror = function(){ rej(r.error); };
    });
    return DB;
  }
  function tx(mode, fn){
    return db().then(function(d){
      return new Promise(function(res, rej){
        var t = d.transaction('photos', mode), st = t.objectStore('photos'), out = fn(st);
        t.oncomplete = function(){ res(out && out.result !== undefined ? out.result : undefined); };
        t.onerror = function(){ rej(t.error); }; t.onabort = function(){ rej(t.error); };
      });
    });
  }
  function loadPhotos(){
    return tx('readonly', function(st){ return st.getAll(); }).then(function(a){
      view.photos = (a || []).sort(function(x, y){ return x.date < y.date ? -1 : x.date > y.date ? 1 : x.id - y.id; });
      view.ready = true; view.err = false;
    }).catch(function(){ view.ready = true; view.err = true; view.photos = []; });
  }
  function resize(file){
    return new Promise(function(res, rej){
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function(){
        var max = 1000, w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, max / Math.max(w, h));
        var c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function(b){ b ? res({blob:b, w:c.width, h:c.height}) : rej(new Error('blob')); }, 'image/jpeg', 0.82);
      };
      img.onerror = function(){ URL.revokeObjectURL(url); rej(new Error('img')); };
      img.src = url;
    });
  }
  function addPhoto(file){
    view.busy = true; view.msg = 'Enregistrement de la photo…'; render();
    return resize(file).then(function(r){
      var rec = {date:A().today(), view:view.pv, blob:r.blob, w:r.w, h:r.h};
      return tx('readwrite', function(st){ return st.add(rec); });
    }).then(function(id){ return loadPhotos().then(function(){ view.sel = id; view.msg = 'Photo enregistrée sur cet appareil.'; }); })
      .catch(function(){ view.msg = 'Impossible d\'enregistrer cette photo.'; })
      .then(function(){ view.busy = false; render(); });
  }
  function delPhoto(id){
    tx('readwrite', function(st){ return st.delete(id); }).then(loadPhotos).then(function(){ view.sel = null; view.msg = 'Photo supprimée.'; render(); });
  }
  function wipePhotos(){
    return db().then(function(){ return tx('readwrite', function(st){ return st.clear(); }); }).then(function(){ view.photos = []; view.sel = null; }).catch(function(){});
  }
  function photosHtml(){
    var h = '<div class="card"><h2>Photos de progression</h2><div class="hint" style="margin-bottom:10px">Strictement privées : elles restent sur cet iPhone, ne sont jamais envoyées et ne font pas partie de la sauvegarde texte. Une photo par semaine suffit : même lumière, même pose, même heure.</div>';
    if(view.err){ return h + '<div class="hint">Le stockage des photos n\'est pas disponible dans ce navigateur.</div></div>'; }
    h += '<div class="chips">';
    [['face', 'Face'], ['profil', 'Profil']].forEach(function(v){ h += '<button type="button" class="chip' + (view.pv === v[0] ? ' active' : '') + '" data-pv="' + v[0] + '">' + v[1] + '</button>'; });
    h += '</div>';
    var list = view.photos.filter(function(p){ return p.view === view.pv; });
    view.urls.forEach(function(u){ URL.revokeObjectURL(u); }); view.urls = [];
    function url(p){ var u = URL.createObjectURL(p.blob); view.urls.push(u); return u; }
    if(list.length){
      var first = list[0], cur = list.filter(function(p){ return p.id === view.sel; })[0] || list[list.length - 1];
      h += '<div class="phgrid"><figure><img class="phimg" alt="Photo de départ, ' + esc(longDate(first.date)) + '" src="' + url(first) + '"><figcaption>Départ · ' + esc(shortDate(first.date)) + '</figcaption></figure>' +
        '<figure><img class="phimg" alt="Photo choisie, ' + esc(longDate(cur.date)) + '" src="' + url(cur) + '"><figcaption>' + (cur.id === first.id ? 'Choisissez une autre date' : (cur === list[list.length - 1] ? 'Maintenant' : 'Choisie') + ' · ' + esc(shortDate(cur.date))) + '</figcaption></figure></div>';
      h += '<div class="phthumbs">';
      list.forEach(function(p){ h += '<button type="button" class="phthumb' + (p.id === cur.id ? ' sel' : '') + '" data-ph="' + p.id + '" aria-label="Photo du ' + esc(longDate(p.date)) + '"><img alt="" src="' + url(p) + '"><span>' + esc(shortDate(p.date)) + '</span></button>'; });
      h += '</div>';
      h += '<div class="btnrow"><button type="button" class="btn small ghost" data-phdel="' + cur.id + '">Supprimer cette photo</button></div>';
    } else if(view.ready){
      h += '<div class="hint">Aucune photo de ' + (view.pv === 'face' ? 'face' : 'profil') + ' pour l\'instant. Prenez la première : ce sera votre point de départ.</div>';
    }
    h += '<label class="btn full phadd' + (view.busy ? ' off' : '') + '" style="margin-top:12px">' + (view.busy ? 'Patientez…' : 'Prendre ou choisir une photo de ' + (view.pv === 'face' ? 'face' : 'profil')) + '<input type="file" id="ph-file" accept="image/*"' + (view.busy ? ' disabled' : '') + ' hidden></label>';
    if(view.msg) h += '<div class="status" role="status" style="display:block">' + esc(view.msg) + '</div>';
    return h + '</div>';
  }

  /* ---------- Export CSV ---------- */
  function csv(){
    var s = S(), ks = Object.keys(s.days).sort(), rows = ['date;poids_kg;tour_cm;pas;sommeil_h;eau_verres;alcool_verres;resolutions_pct'];
    function c(v){ return v === undefined || v === null ? '' : String(v).replace('.', ','); }
    ks.forEach(function(k){
      var d = s.days[k];
      rows.push([k, c(d.poids), c(d.tour), c(d.pas), c(d.sommeil), c(d.eau), c(d.alcool), d.r ? d.r.filter(Boolean).length * 10 : ''].join(';'));
    });
    return '\ufeff' + rows.join('\r\n') + '\r\n';
  }
  function downloadCsv(){
    var b = new Blob([csv()], {type:'text/csv;charset=utf-8'}), u = URL.createObjectURL(b), a = document.createElement('a');
    a.href = u; a.download = 'objectif90-historique.csv'; document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(u); a.remove(); }, 1000);
  }

  /* ---------- Rendu ---------- */
  function render(){
    var root = document.getElementById('suivi-root'); if(!root || !A()) return;
    var p = S().profile, m = metric(view.metric);
    var cur = (function(){ var k = Object.keys(S().days).filter(function(x){ return typeof S().days[x].poids === 'number'; }).sort(); return k.length ? S().days[k[k.length - 1]].poids : p.depart; })();
    var hm = (p.tailleCm || 183) / 100, ch = chartHtml(m);
    var h = '<div class="card"><h2>Bilan des 7 derniers jours</h2>' + bilan() + '</div>';
    h += '<div class="card"><h2>Mes courbes</h2><div class="chips">';
    METRICS.forEach(function(x){ h += '<button type="button" class="chip' + (x.k === view.metric ? ' active' : '') + '" data-m="' + x.k + '">' + x.l + '</button>'; });
    h += '</div><div class="chips rng">';
    RANGES.forEach(function(r){ h += '<button type="button" class="chip' + (r.k === view.range ? ' active' : '') + '" data-r="' + r.k + '">' + r.l + '</button>'; });
    h += '</div><div id="chart-box">' + ch.html + '</div>' + ch.stats + '</div>';
    var rest = cur - p.final;
    h += '<div class="card"><h2>Mes repères</h2><div class="metric-grid">' +
      '<div class="metric"><div class="mlabel">Départ</div><div class="mvalue">' + fmt(p.depart, 1) + ' kg</div></div>' +
      '<div class="metric"><div class="mlabel">Aujourd\'hui</div><div class="mvalue">' + fmt(cur, 1) + ' kg</div></div>' +
      '<div class="metric"><div class="mlabel">Perdu depuis le départ</div><div class="mvalue">' + fmt(Math.max(0, p.depart - cur), 1) + ' kg</div></div>' +
      '<div class="metric"><div class="mlabel">Reste jusqu\'à ' + fmt(p.final, 0) + ' kg</div><div class="mvalue">' + fmt(Math.max(0, rest), 1) + ' kg</div></div>' +
      '<div class="metric"><div class="mlabel">Tour de taille</div><div class="mvalue">' + (p.tour ? fmt(p.tour, 0) + ' cm' : '—') + '</div></div>' +
      '<div class="metric"><div class="mlabel">IMC</div><div class="mvalue">' + fmt(cur / (hm * hm), 1) + '</div></div></div></div>';
    h += alcoolHtml() + photosHtml();
    root.innerHTML = h;
    bind(root);
    if(!view.ready && !view.loading){ view.loading = true; loadPhotos().then(function(){ view.loading = false; if(document.getElementById('panel-suivi').classList.contains('active')) render(); }); }
  }
  var bound = false;
  function bind(root){
    if(bound) return; bound = true;
    root.addEventListener('click', function(ev){
      var b = ev.target.closest('button'); if(!b) return;
      if(b.dataset.m){ view.metric = b.dataset.m; render(); }
      else if(b.dataset.r){ view.range = +b.dataset.r; render(); }
      else if(b.dataset.pv){ view.pv = b.dataset.pv; view.sel = null; view.msg = ''; render(); }
      else if(b.dataset.ph){ view.sel = +b.dataset.ph; render(); }
      else if(b.dataset.phdel){
        var id = +b.dataset.phdel;
        A().confirm('Supprimer cette photo ?', 'Elle sera effacée définitivement de cet appareil.', function(){ delPhoto(id); });
      }
    });
    root.addEventListener('change', function(ev){
      if(ev.target.id === 'ph-file' && ev.target.files && ev.target.files[0]){ var f = ev.target.files[0]; ev.target.value = ''; addPhoto(f); }
    });
  }

  window.O90Suivi = {render:render, wipePhotos:wipePhotos, csv:csv, download:downloadCsv};
})();
