// Objectif 90 : exercices guidés (figures animées, minuteurs, validation).
(function(){
  'use strict';
  var X = window.EXO;
  if(!X) return;

  /* ================= Moteur de figures ================= */
  var FL = 180, TOR = 52, UA = 30, FA = 28, TH = 46, SH = 44, HR = 10, RAD = Math.PI / 180;
  var DEF = {t:0, ua:0, fb:0, ua2:null, fb2:null, th:0, kn:0, th2:null, kn2:null, heel:0, hand:null, foot2:null};
  function dir(a){ a *= RAD; return [Math.sin(a), Math.cos(a)]; }
  function add(p, d, l){ return [p[0] + d[0]*l, p[1] + d[1]*l]; }
  function ik(S, T, l1, l2, pick){
    var dx = T[0]-S[0], dy = T[1]-S[1], d = Math.sqrt(dx*dx + dy*dy) || 0.001;
    var dd = Math.max(Math.abs(l1-l2) + 0.01, Math.min(d, l1 + l2 - 0.01));
    var a = (l1*l1 - l2*l2 + dd*dd) / (2*dd), h = Math.sqrt(Math.max(0, l1*l1 - a*a));
    var ux = dx/d, uy = dy/d, px = S[0] + ux*a, py = S[1] + uy*a;
    var c1 = [px - uy*h, py + ux*h], c2 = [px + uy*h, py - ux*h], m;
    if(pick === 'fwd') m = c1[0] >= c2[0] ? c1 : c2;
    else if(pick === 'back') m = c1[0] <= c2[0] ? c1 : c2;
    else if(pick === 'up') m = c1[1] <= c2[1] ? c1 : c2;
    else m = c1[1] >= c2[1] ? c1 : c2;
    return {mid:m, end:[S[0] + ux*dd, S[1] + uy*dd]};
  }
  function toe(a, grounded, shinA){
    if(grounded) return [a[0] + 16, FL - 1];
    return add(a, dir(shinA + 90), 15);
  }
  function solve(f, fig){
    var th2 = f.th2 == null ? f.th : f.th2, kn2 = f.kn2 == null ? f.kn : f.kn2;
    var nk = add([0,0], dir(f.th), TH), na = add(nk, dir(f.th - f.kn), SH);
    var fk = add([0,0], dir(th2), TH), fa = add(fk, dir(th2 - kn2), SH);
    var hip;
    if(fig.anchor === 'hip') hip = [fig.hx, (FL - 5) - Math.max(na[1], fa[1])];
    else hip = [fig.ax - na[0], (FL - 5 - (f.heel || 0)) - na[1]];
    nk = [nk[0] + hip[0], nk[1] + hip[1]]; na = [na[0] + hip[0], na[1] + hip[1]];
    if(f.foot2 != null){
      var T = [fig.ax + f.foot2, FL - 5], r = ik(hip, T, TH, SH, 'fwd');
      fk = r.mid; fa = r.end; th2 = 0; kn2 = 0;
    } else { fk = [fk[0] + hip[0], fk[1] + hip[1]]; fa = [fa[0] + hip[0], fa[1] + hip[1]]; }
    var td = [Math.sin(f.t * RAD), -Math.cos(f.t * RAD)];
    var sh = add(hip, td, TOR), head = add(sh, td, HR + 7);
    var j = {hip:hip, sh:sh, head:head, nk:nk, na:na, fk:fk, fa:fa};
    j.nt = toe(na, na[1] > FL - 6 - (f.heel || 0), f.th - f.kn);
    j.ft = toe(fa, fa[1] > FL - 7, f.foot2 != null ? 0 : th2 - kn2);
    if(f.hand){
      var T2 = f.hand === 'ankle2' ? [fa[0] - 2, fa[1] - 3] : f.hand === 'ankle1' ? [na[0] - 4, na[1] - 6] : f.hand;
      var r2 = ik(sh, T2, UA, FA, fig.eb || 'down');
      j.ne = r2.mid; j.nh = r2.end;
    } else {
      j.ne = add(sh, dir(f.ua), UA); j.nh = add(j.ne, dir(f.ua + f.fb), FA);
    }
    var ua2 = f.ua2 == null ? f.ua : f.ua2, fb2 = f.fb2 == null ? f.fb : f.fb2;
    j.fe = add(sh, dir(ua2), UA); j.fh = add(j.fe, dir(ua2 + fb2), FA);
    return j;
  }
  function pts(a){ return a.map(function(p){ return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
  function figSvg(j){
    var far = 'stroke="var(--accent)" stroke-opacity=".38" stroke-width="7.5"';
    var near = 'stroke="var(--accent)" stroke-width="8"';
    return '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<polyline ' + far + ' points="' + pts([j.hip, j.fk, j.fa, j.ft]) + '"/>' +
      '<polyline ' + far + ' points="' + pts([j.sh, j.fe, j.fh]) + '"/>' +
      '<line stroke="var(--accent-deep)" stroke-width="11" x1="' + j.hip[0].toFixed(1) + '" y1="' + j.hip[1].toFixed(1) + '" x2="' + j.sh[0].toFixed(1) + '" y2="' + j.sh[1].toFixed(1) + '"/>' +
      '<polyline ' + near + ' points="' + pts([j.hip, j.nk, j.na, j.nt]) + '"/>' +
      '<polyline ' + near + ' points="' + pts([j.sh, j.ne, j.nh]) + '"/>' +
      '</g><circle cx="' + j.head[0].toFixed(1) + '" cy="' + j.head[1].toFixed(1) + '" r="' + HR + '" fill="var(--accent-deep)"/>';
  }
  function figOf(ex){ return ex.fig; }
  function resolve(fig){
    if(!fig.F) fig.F = fig.frames.map(function(f){ return Object.assign({}, DEF, fig.base || {}, f); });
    return fig.F;
  }
  function ease(u){ return u*u*(3 - 2*u); }
  function lerpFrame(a, b, u){
    var o = {};
    Object.keys(DEF).forEach(function(k){
      var x = a[k], y = b[k];
      if(typeof x === 'number' && typeof y === 'number') o[k] = x + (y - x) * u;
      else if(Array.isArray(x) && Array.isArray(y)) o[k] = [x[0] + (y[0]-x[0])*u, x[1] + (y[1]-x[1])*u];
      else o[k] = u < 0.5 ? x : y;
    });
    // jambe lointaine : suit la jambe proche si non définie
    return o;
  }
  function at(fig, time){
    var F = resolve(fig), n = F.length, step = fig.step || 1;
    if(n === 1) return F[0];
    var p = time / step, i0, i1, u;
    if(fig.mode === 'loop'){
      p = p % n; i0 = Math.floor(p); i1 = (i0 + 1) % n; u = p - i0;
    } else {
      var m = 2*n - 2; p = p % m; var k = Math.floor(p); u = p - k;
      function seq(i){ return i < n ? i : m - i; }
      i0 = seq(k); i1 = seq((k + 1) % m);
    }
    return lerpFrame(F[i0], F[i1], ease(u));
  }
  function stage(ex, frameIdx, cls){
    var fig = figOf(ex);
    var f = resolve(fig)[frameIdx == null ? (fig.thumb || 0) : frameIdx];
    return '<svg viewBox="0 0 220 190" class="' + (cls || 'xsvg') + '" role="img" aria-label="' + esc(ex.name) + '"><line x1="0" y1="180" x2="220" y2="180" stroke="var(--text-dim)" stroke-opacity=".45" stroke-width="2.5"/>' + (fig.props || '') + '<g class="xfig">' + figSvg(solve(f, fig)) + '</g></svg>';
  }

  /* ---------- Boucle d'animation (une seule à la fois) ---------- */
  var reduce = false;
  try{ reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){}
  var anim = null;
  function play(svg, ex){
    stopAnim();
    var fig = figOf(ex), g = svg.querySelector('.xfig'), gs = svg.querySelector('.gscroll');
    if(!g) return;
    var F = resolve(fig), last = F.length - 1;
    if(reduce){
      var flip = 0;
      svg.style.cursor = 'pointer';
      svg.addEventListener('click', function(){ flip = flip ? 0 : last; g.innerHTML = figSvg(solve(F[flip], fig)); });
      g.innerHTML = figSvg(solve(F[0], fig));
      return;
    }
    var t0 = performance.now(), alive = true, lastDraw = 0;
    function tick(now){
      if(!alive) return;
      if(now - lastDraw > 33){
        lastDraw = now;
        var t = (now - t0) / 1000;
        g.innerHTML = figSvg(solve(at(fig, t), fig));
        if(gs) gs.setAttribute('stroke-dashoffset', String(Math.round(t * 80) % 24));
      }
      anim.raf = requestAnimationFrame(tick);
    }
    anim = {stop:function(){ alive = false; }, raf:0};
    anim.raf = requestAnimationFrame(tick);
  }
  function stopAnim(){ if(anim){ anim.stop(); cancelAnimationFrame(anim.raf); anim = null; } }

  /* ================= Données et état ================= */
  function A(){ return window.O90; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function S(){
    var s = A().state();
    if(!s.sport) s.sport = {start:'', done:{}};
    if(!s.sport.done) s.sport.done = {};
    return s.sport;
  }
  function parseKey(k){ var a = k.split('-'); return new Date(+a[0], +a[1]-1, +a[2]); }
  function keyOf(d){ return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); }
  function addD(d, n){ return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function start(){ var s = S(); if(!s.start){ s.start = A().today(); A().save(); } return s.start; }
  function weekOf(k){ return Math.max(1, Math.floor(Math.round((parseKey(k) - parseKey(start())) / 86400000) / 7) + 1); }
  function phaseOf(wk){ return Math.min(2, Math.floor((wk - 1) / 4)); }
  function typeOf(k){ return X.week[parseKey(k).getDay()]; }
  function listOf(k){ return X.types[typeOf(k)].list; }
  function isDone(k, id){ return !!S().done[k + ':' + id]; }
  function doneCount(k){ return listOf(k).filter(function(id){ return isDone(k, id); }).length; }
  function rxText(ex, ph){
    var r = ex.rx[ph];
    if(ex.kind === 'time') return r + ' minutes';
    if(ex.kind === 'reps') return r[0] + ' séries de ' + r[1] + ' répétitions' + (ex.per ? ' ' + ex.per : '');
    return r[0] + (r[0] > 1 ? ' séries' : ' série') + ' de ' + r[1] + ' secondes' + (ex.sides ? ' de chaque côté' : '');
  }
  function setsOf(ex, ph){
    var r = ex.rx[ph], out = [], i;
    if(ex.kind === 'time') return [{label:'Marche', secs:r * 60}];
    if(ex.kind === 'reps'){ for(i = 1; i <= r[0]; i++) out.push({label:'Série ' + i + ' sur ' + r[0], reps:r[1]}); return out; }
    var n = ex.sides ? r[0] * 2 : r[0];
    for(i = 0; i < n; i++) out.push({label: ex.sides ? (i % 2 ? 'Côté droit' : 'Côté gauche') + ' · série ' + (Math.floor(i/2) + 1) + ' sur ' + r[0] : 'Série ' + (i+1) + ' sur ' + n, secs:r[1]});
    return out;
  }

  function setDone(k, id, val){
    var s = S(), kk = k + ':' + id;
    if(val) s.done[kk] = true; else delete s.done[kk];
    var d = A().day(k), ids = listOf(k);
    if(id.indexOf('walk') === 0) d.r[1] = !!val;
    d.r[8] = ids.every(function(x){ return isDone(k, x); });
    A().save();
    A().refresh();
  }

  /* ================= Écran Sport ================= */
  var view = {date:null};
  function curDate(){ if(!view.date) view.date = A().today(); return view.date; }

  function mondayOf(k){ var d = parseKey(k), w = (d.getDay() + 6) % 7; return addD(d, -w); }

  function render(){
    var root = document.getElementById('sport-root');
    if(!root || !A()) return;
    var k = curDate(), wk = weekOf(k), ph = phaseOf(wk), ty = X.types[typeOf(k)], ids = listOf(k), today = A().today();
    var h = '<div class="card"><div class="row space"><div><div class="bignum" style="font-size:26px">Semaine ' + Math.min(wk, 99) + '<small> / 12</small></div>' +
      '<div class="hint">' + esc(X.phases[ph].n) + ' · ' + esc(X.phases[ph].d) + '</div></div></div></div>';
    h += '<div class="weekstrip">';
    var mon = mondayOf(k);
    for(var i = 0; i < 7; i++){
      var d = addD(mon, i), dk = keyOf(d), t = X.week[d.getDay()], n = doneCount(dk), tot = listOf(dk).length;
      var cls = 'wd' + (dk === k ? ' sel' : '') + (dk === today ? ' today' : '') + (n === tot ? ' full' : n ? ' part' : '');
      h += '<button type="button" class="' + cls + '" data-day="' + dk + '"><span>' + X.dayNames[d.getDay()] + '</span><b>' + d.getDate() + '</b><i>' + t + '</i></button>';
    }
    h += '</div>';
    var n0 = doneCount(k);
    h += '<div class="card"><div class="row space"><h2 style="margin:0">' + esc(ty.name) + '</h2><span class="pill' + (n0 === ids.length ? '' : ' warn') + '" style="' + (n0 === ids.length ? '' : 'background:var(--accent-weak);color:var(--accent-ink)') + '">' + n0 + ' / ' + ids.length + '</span></div>';
    h += '<div class="hint" style="margin:4px 0 6px">' + esc(X.dayLong[parseKey(k).getDay()]) + (k === today ? ' · aujourd\'hui' : '') + ' · ' + esc(ty.sub) + '</div>';
    ids.forEach(function(id){
      var ex = X.ex[id], dn = isDone(k, id);
      h += '<div class="xitem' + (dn ? ' done' : '') + '"><button type="button" class="xopen" data-open="' + id + '" aria-label="Ouvrir ' + esc(ex.name) + '">' +
        '<span class="xthumb">' + stage(ex, null, 'xthumbsvg') + '</span>' +
        '<span class="xtxt"><b>' + esc(ex.name) + '</b><small>' + esc(rxText(ex, ph)) + '</small></span></button>' +
        '<button type="button" class="xcheck" data-check="' + id + '" aria-pressed="' + dn + '" aria-label="Marquer ' + esc(ex.name) + ' comme fait">' + (dn ? '✓' : '') + '</button></div>';
    });
    h += '</div>';
    h += '<div class="card"><details class="tip"><summary>Avant de commencer : sécurité</summary><div class="sub" style="border:none;margin:0;padding-top:8px">' +
      '<p style="margin:0 0 8px">Ce programme est progressif et doux, mais il ne remplace pas un avis médical. À votre âge, avec une consommation d\'alcool quotidienne, parlez-en à votre médecin avant de débuter.</p>' +
      '<p style="margin:0">Arrêtez immédiatement et contactez un médecin en cas de douleur dans la poitrine, de vertige, de malaise, d\'essoufflement anormal ou de douleur vive dans une articulation. En cas de doute, appelez le 15.</p></div></details></div>';
    root.innerHTML = h;
    bind(root);
  }

  var bound = false;
  function bind(root){
    if(bound) return; bound = true;
    root.addEventListener('click', function(ev){
      var b = ev.target.closest('button'); if(!b) return;
      if(b.dataset.day){ view.date = b.dataset.day; render(); }
      else if(b.dataset.check){ var k = curDate(); setDone(k, b.dataset.check, !isDone(k, b.dataset.check)); render(); }
      else if(b.dataset.open){ openEx(b.dataset.open, curDate()); }
    });
  }

  /* ---------- Accueil ---------- */
  function renderHome(){
    var el = document.getElementById('home-sport'); if(!el || !A()) return;
    var k = A().today(), ty = X.types[typeOf(k)], ids = listOf(k), n = doneCount(k), ph = phaseOf(weekOf(k));
    var h = '<div class="row space"><h2 style="margin:0">Mes exercices du jour</h2><span class="hint">' + n + ' / ' + ids.length + '</span></div>';
    h += '<div class="hint" style="margin:4px 0 8px">' + esc(ty.name) + ' · ' + esc(ty.sub) + '</div>';
    ids.forEach(function(id){
      var ex = X.ex[id], dn = isDone(k, id);
      h += '<div class="meal"><div><div class="meal-name" style="' + (dn ? 'text-decoration:line-through;opacity:.6' : '') + '">' + esc(ex.name) + '</div><div class="meal-desc">' + esc(rxText(ex, ph)) + '</div></div><div class="meal-kcal">' + (dn ? '✓' : '') + '</div></div>';
    });
    h += '<div class="bar-track" style="margin-top:10px"><div class="bar-fill" style="width:' + Math.round(n / ids.length * 100) + '%"></div></div>';
    h += '<button type="button" class="btn small full" data-home-sport="1" style="margin-top:12px">' + (n === ids.length ? 'Revoir ma séance' : 'Commencer ma séance') + '</button>';
    el.innerHTML = h;
  }
  document.addEventListener('click', function(ev){
    if(ev.target.closest('[data-home-sport]')){ view.date = A().today(); location.hash = '#sport'; render(); }
  });

  /* ================= Fenêtre d'un exercice ================= */
  var ov = null, st = null, tick = null, wake = null, actx = null;
  function ensureOverlay(){
    if(ov) return ov;
    ov = document.createElement('div'); ov.className = 'xo'; ov.id = 'xo';
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    (document.querySelector('.phone') || document.body).appendChild(ov);
    ov.addEventListener('click', onOv);
    return ov;
  }
  function openEx(id, k){
    var ex = X.ex[id], ph = phaseOf(weekOf(k));
    st = {id:id, k:k, ex:ex, ph:ph, sets:setsOf(ex, ph), i:0, phase:'ready', end:0, left:0};
    ensureOverlay();
    var note = ex.note && ex.note[ph] ? '<div class="hint" style="margin-top:6px">' + esc(ex.note[ph]) + '</div>' : '';
    var h = '<div class="xohead"><button type="button" class="xclose" data-xa="close" aria-label="Fermer">‹ Retour</button><span class="hint">' + esc(rxText(ex, ph)) + '</span></div>';
    h += '<h2 class="xotitle">' + esc(ex.name) + '</h2>';
    h += '<div class="xstage">' + stage(ex, null, 'xsvg') + '</div>';
    h += '<div id="xo-ctl"></div>' + note;
    h += '<div class="card"><h3 style="margin:0 0 8px;font-size:15px">Comment faire</h3><ol class="xsteps">' + ex.steps.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>';
    h += '<div class="card"><h3 style="margin:0 0 8px;font-size:15px">Conseils</h3><ul class="xsteps">' + ex.tips.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>';
    ov.innerHTML = h;
    ov.classList.add('open'); ov.scrollTop = 0;
    play(ov.querySelector('.xsvg'), ex);
    ctl();
  }
  function closeEx(){
    stopAnim(); clearInterval(tick); tick = null; releaseWake();
    if(ov) ov.classList.remove('open');
    st = null; render(); renderHome();
  }
  function getWake(){ try{ if(navigator.wakeLock && !wake) navigator.wakeLock.request('screen').then(function(w){ wake = w; }).catch(function(){}); }catch(e){} }
  function releaseWake(){ try{ if(wake){ wake.release(); wake = null; } }catch(e){} }
  function beep(){
    try{
      var C = window.AudioContext || window.webkitAudioContext; if(!C) return;
      if(!actx) actx = new C();
      var o = actx.createOscillator(), g = actx.createGain();
      o.frequency.value = 880; g.gain.value = 0.15; o.connect(g); g.connect(actx.destination);
      o.start(); o.stop(actx.currentTime + 0.25);
    }catch(e){}
    try{ if(navigator.vibrate) navigator.vibrate(200); }catch(e){}
  }
  function mmss(ms){ var s = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s / 60); return m + ':' + String(s % 60).padStart(2, '0'); }

  function ctl(){
    var box = document.getElementById('xo-ctl'); if(!box || !st) return;
    var ex = st.ex, s = st.sets[st.i], dn = isDone(st.k, st.id), h = '<div class="card xctl">';
    if(st.phase === 'finished'){
      h += '<div class="xlabel">Terminé</div><div class="xbig">Bravo ✓</div><div class="hint">Exercice validé pour aujourd\'hui.</div>';
      h += '<button type="button" class="btn full" data-xa="close" style="margin-top:12px">Retour au programme</button>';
    } else if(st.phase === 'rest'){
      h += '<div class="xlabel">Repos · respirez calmement</div><div class="xbig" id="xo-big">' + mmss(st.end - Date.now()) + '</div><div class="hint">Prochaine : ' + esc(st.sets[st.i].label) + '</div>';
      h += '<button type="button" class="btn full ghost" data-xa="skip" style="margin-top:12px">Passer le repos</button>';
    } else {
      h += '<div class="xlabel">' + esc(s.label) + '</div>';
      if(s.reps){
        h += '<div class="xbig">' + s.reps + '<small> répétitions</small></div><div class="hint">Mouvements lents et contrôlés.</div>';
        h += '<button type="button" class="btn full" data-xa="setdone" style="margin-top:12px">Série faite</button>';
      } else if(st.phase === 'run'){
        h += '<div class="xbig" id="xo-big">' + mmss(st.end - Date.now()) + '</div>';
        h += '<div class="btnrow" style="margin-top:12px"><button type="button" class="btn ghost" data-xa="pause">Pause</button><button type="button" class="btn" data-xa="setdone">Terminer</button></div>';
      } else if(st.phase === 'paused'){
        h += '<div class="xbig" id="xo-big">' + mmss(st.left) + '</div><div class="hint">En pause</div>';
        h += '<div class="btnrow" style="margin-top:12px"><button type="button" class="btn" data-xa="resume">Reprendre</button><button type="button" class="btn ghost" data-xa="setdone">Terminer</button></div>';
      } else {
        h += '<div class="xbig">' + (ex.kind === 'time' ? Math.round(s.secs / 60) + '<small> minutes</small>' : s.secs + '<small> secondes</small>') + '</div>';
        h += '<button type="button" class="btn full" data-xa="go" style="margin-top:12px">Démarrer le minuteur</button>';
      }
    }
    h += '</div>';
    if(st.phase !== 'finished'){
      h += dn ? '<button type="button" class="btn small ghost full" data-xa="undo" style="margin-bottom:12px">Exercice déjà validé · annuler</button>'
              : '<button type="button" class="btn small ghost full" data-xa="validate" style="margin-bottom:12px">Valider l\'exercice sans minuteur</button>';
    }
    box.innerHTML = h;
    clearInterval(tick); tick = null;
    if(st.phase === 'run' || st.phase === 'rest') tick = setInterval(onTick, 250);
  }
  function onTick(){
    if(!st) return;
    var left = st.end - Date.now(), el = document.getElementById('xo-big');
    if(left <= 0){ beep(); if(st.phase === 'rest') startSet(); else afterSet(); return; }
    if(el) el.textContent = mmss(left);
  }
  function startSet(){
    var s = st.sets[st.i];
    st.phase = s.reps ? 'ready' : 'ready';
    ctl();
  }
  function afterSet(){
    if(st.i >= st.sets.length - 1){ finish(); return; }
    st.i++;
    var rest = st.ex.rest || 45;
    st.phase = 'rest'; st.end = Date.now() + rest * 1000;
    ctl();
  }
  function finish(){
    setDone(st.k, st.id, true);
    st.phase = 'finished'; releaseWake(); ctl();
  }
  function onOv(ev){
    var b = ev.target.closest('[data-xa]'); if(!b || !st) { if(b && b.dataset.xa === 'close') closeEx(); return; }
    var a = b.dataset.xa, s = st.sets[st.i];
    if(a === 'close') return closeEx();
    if(a === 'go'){ st.phase = 'run'; st.end = Date.now() + s.secs * 1000; getWake(); try{ beep.unlock && beep.unlock(); var C = window.AudioContext || window.webkitAudioContext; if(C && !actx) actx = new C(); }catch(e){} ctl(); }
    else if(a === 'pause'){ st.left = st.end - Date.now(); st.phase = 'paused'; ctl(); }
    else if(a === 'resume'){ st.phase = 'run'; st.end = Date.now() + st.left; ctl(); }
    else if(a === 'setdone') afterSet();
    else if(a === 'skip') startSet();
    else if(a === 'validate'){ setDone(st.k, st.id, true); st.phase = 'finished'; releaseWake(); ctl(); }
    else if(a === 'undo'){ setDone(st.k, st.id, false); ctl(); }
  }

  window.O90Exo = {render: render, renderHome: renderHome, _stage: stage, _solve: solve, _resolve: resolve};
})();
