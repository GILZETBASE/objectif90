// Objectif 90 : programme alimentaire sur 30 jours (menu, courses, conseils).
(function(){
  'use strict';
  var R = window.REPAS;
  if(!R) return;

  var view = {sub:'jour', day:0, week:1, open:{}, swap:null};
  var DAYS = ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
  var bound = false, cache = {cycle:-1, days:null};

  function A(){ return window.O90; }
  function P(){
    var p = A().state().plan;
    if(!p.start){ p.start = A().today(); A().save(); }
    p.over = p.over || {}; p.eaten = p.eaten || {}; p.shop = p.shop || {};
    return p;
  }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function n0(x){ return Math.round(x).toLocaleString('fr-FR'); }
  function parseKey(k){ var a = k.split('-'); return new Date(+a[0], +a[1]-1, +a[2]); }
  function todayIndex(){ return Math.round((parseKey(A().today()) - parseKey(P().start)) / 86400000) + 1; }
  function dateOf(n){ var d = parseKey(P().start); d.setDate(d.getDate() + n - 1); return d; }

  /* Plan de base : rotation déterministe, décalée à chaque renouvellement */
  function build(cycle){
    var counters = {}, days = [];
    for(var d = 0; d < 30; d++){
      var o = {};
      o.breakfast = R.order.breakfast[(d + cycle*3) % R.order.breakfast.length];
      o.snack = R.order.snack[(d*3 + cycle*2 + 1) % R.order.snack.length];
      ['lunch','dinner'].forEach(function(slot){
        var tag = R.pattern[slot][d % 7];
        var list = R.order[slot].filter(function(id){ return R.meals[id].tag === tag; });
        var ck = slot + tag;
        if(counters[ck] === undefined) counters[ck] = cycle;
        o[slot] = list[counters[ck]++ % list.length];
      });
      days.push(o);
    }
    return days;
  }
  function baseDays(){
    var c = P().cycle | 0;
    if(cache.cycle !== c){ cache.days = build(c); cache.cycle = c; }
    return cache.days;
  }
  function okey(n, slot){ return 'c' + (P().cycle|0) + 'd' + n + ':' + slot; }
  function mealId(n, slot){
    var o = P().over[okey(n, slot)];
    return (o && R.meals[o]) ? o : baseDays()[n-1][slot];
  }
  function totals(n){
    var k = 0, p = 0, e = 0;
    R.slotOrder.forEach(function(s){
      var m = R.meals[mealId(n, s)];
      k += m.kcal; p += m.prot;
      if(P().eaten[okey(n, s)]) e += m.kcal;
    });
    return {k:k, p:p, e:e};
  }

  /* ---------- Menu du jour ---------- */
  function mealHtml(n, slot){
    var id = mealId(n, slot), m = R.meals[id], key = okey(n, slot), p = P();
    var changed = p.over[key] && p.over[key] !== baseDays()[n-1][slot];
    var h = '<div class="card meal-card">';
    h += '<div class="row space"><span class="slot">' + esc(R.slots[slot]) + (changed ? ' · modifié' : '') + '</span>';
    h += '<label class="eat"><input type="checkbox" data-eat="' + slot + '"' + (p.eaten[key] ? ' checked' : '') + '> Mangé</label></div>';
    h += '<h3>' + esc(m.title) + '</h3><ul class="items">';
    m.items.forEach(function(it){ h += '<li>' + esc(it.t) + '</li>'; });
    h += '</ul><div class="hint">' + m.kcal + ' kcal · ' + m.prot + ' g de protéines · ' + m.time + ' min</div>';
    h += '<div class="btnrow">';
    h += '<button type="button" class="btn small ghost" data-act="recipe" data-slot="' + slot + '">Recette</button>';
    h += '<button type="button" class="btn small ghost" data-act="alts" data-slot="' + slot + '">Alternatives</button>';
    h += '<button type="button" class="btn small ghost" data-act="swap" data-slot="' + slot + '">Changer</button></div>';
    if(view.open['r:' + slot]){
      h += '<div class="sub"><b>Recette</b><ol>';
      m.steps.forEach(function(s){ h += '<li>' + esc(s) + '</li>'; });
      h += '</ol></div>';
    }
    if(view.open['a:' + slot]){
      h += '<div class="sub"><b>Alternatives</b><ul>';
      m.alts.forEach(function(s){ h += '<li>' + esc(s) + '</li>'; });
      h += '</ul></div>';
    }
    if(view.swap === slot){
      h += '<div class="sub"><b>Choisir un autre repas</b><div class="swaplist">';
      R.order[slot].forEach(function(oid){
        var o = R.meals[oid];
        h += '<button type="button" class="swapitem' + (oid === id ? ' cur' : '') + '" data-act="pick" data-slot="' + slot + '" data-id="' + oid + '"><span>' + esc(o.title) + '</span><span>' + o.kcal + ' kcal</span></button>';
      });
      if(changed) h += '<button type="button" class="btn small ghost" data-act="unpick" data-slot="' + slot + '">Revenir au repas prévu</button>';
      h += '</div></div>';
    }
    return h + '</div>';
  }

  function alcNote(n){
    var d = A().state().days[A().today()], v = d && typeof d.alcool === 'number' ? d.alcool : 0;
    return (n === todayIndex() && v > 0) ? ' Alcool noté aujourd\'hui : ' + v + ' verre' + (v > 1 ? 's' : '') + ', environ ' + n0(v * 90) + ' kcal en plus.' : '';
  }

  function dayHtml(){
    var n = view.day, t = totals(n), ti = todayIndex(), d = dateOf(n);
    var lo = R.target[0], hi = R.target[1], inRange = t.k >= lo && t.k <= hi;
    var h = '';
    if(ti > 30) h += '<div class="profile-alert"><span>Votre plan de 30 jours est terminé. Renouvelez-le en bas de page pour de nouveaux menus.</span></div>';
    h += '<div class="daynav"><button type="button" data-act="prev" aria-label="Jour précédent"' + (n <= 1 ? ' disabled' : '') + '>‹</button>';
    h += '<div class="daytitle"><b>Jour ' + n + ' sur 30</b><span>' + DAYS[d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth()+1) + (n === ti ? ' · aujourd\'hui' : '') + '</span></div>';
    h += '<button type="button" data-act="next" aria-label="Jour suivant"' + (n >= 30 ? ' disabled' : '') + '>›</button></div>';
    if(n !== ti && ti >= 1 && ti <= 30) h += '<button type="button" class="btn small ghost" data-act="today" style="margin-bottom:12px">Revenir à aujourd\'hui</button>';
    h += '<div class="card"><div class="row space"><div><div class="bignum">' + n0(t.k) + ' <small>kcal</small></div><div class="hint">cible ' + n0(lo) + ' à ' + n0(hi) + ' kcal · ' + t.p + ' g de protéines</div></div>';
    h += '<div class="pill' + (inRange ? '' : ' warn') + '">' + (inRange ? 'Dans la cible' : 'Hors cible') + '</div></div>';
    h += '<div class="bar-track"><div class="bar-fill" style="width:' + Math.min(100, Math.round(t.k / hi * 100)) + '%"></div></div>';
    h += '<div class="hint" style="margin-top:8px">Déjà mangé : ' + n0(t.e) + ' kcal.' + alcNote(n) + ' Les boissons alcoolisées s\'ajoutent à ce total (un verre de vin de 12 cl représente environ 85 kcal).</div></div>';
    R.slotOrder.forEach(function(s){ h += mealHtml(n, s); });
    h += '<div class="card"><h2>Mon plan</h2><div class="hint" style="margin-bottom:10px">Le plan dure 30 jours. Vous pouvez le redémarrer au jour 1 ou le renouveler avec de nouveaux menus.</div>';
    h += '<div class="btnrow"><button type="button" class="btn small ghost" data-act="restart">Redémarrer au jour 1</button><button type="button" class="btn small" data-act="renew">Renouveler le plan</button></div></div>';
    return h;
  }

  /* ---------- Courses ---------- */
  function fmtBuy(k, g){
    var i = R.ing[k];
    if(i.u === 'pc'){
      var n = Math.max(1, Math.ceil(g / i.pg - 0.01));
      return n + (i.pw ? ' ' + i.pw : '');
    }
    var q = g * i.buy, u = i.su || 'g';
    var step = q < 200 ? 10 : 50, r = Math.ceil(q / step) * step;
    if(r >= 1000){
      var v = Math.ceil(q / 100) / 10;
      return v.toLocaleString('fr-FR') + (u === 'ml' ? ' L' : ' kg');
    }
    return r + ' ' + u;
  }
  function shopHtml(){
    var w = view.week, from = (w-1)*7 + 1, to = Math.min(30, w*7), sum = {}, p = P();
    for(var n = from; n <= to; n++){
      R.slotOrder.forEach(function(s){
        R.meals[mealId(n, s)].items.forEach(function(it){ sum[it.k] = (sum[it.k] || 0) + it.g; });
      });
    }
    var h = '<div class="chips">';
    for(var i = 1; i <= 5; i++) h += '<button type="button" class="chip' + (i === w ? ' active' : '') + '" data-act="week" data-w="' + i + '">Semaine ' + i + '</button>';
    h += '</div><div class="hint" style="margin-bottom:10px">Jours ' + from + ' à ' + to + ' du plan, avec vos changements de repas. Féculents et légumineuses en poids sec, viandes et poissons en poids cru.</div>';
    R.catOrder.forEach(function(cat){
      var keys = Object.keys(sum).filter(function(k){ return R.ing[k].cat === cat; }).sort(function(a, b){ return R.ing[a].n.localeCompare(R.ing[b].n, 'fr'); });
      if(!keys.length) return;
      h += '<div class="card"><h2>' + esc(cat) + '</h2><ul class="reso-list">';
      keys.forEach(function(k){
        var sk = 'c' + (p.cycle|0) + 'w' + w + ':' + k, id = 'shop-' + k;
        h += '<li class="' + (p.shop[sk] ? 'checked' : '') + '"><input type="checkbox" id="' + id + '" data-shop="' + sk + '"' + (p.shop[sk] ? ' checked' : '') + '><label for="' + id + '">' + esc(R.ing[k].n) + '</label><span class="qty">' + esc(fmtBuy(k, sum[k])) + '</span></li>';
      });
      h += '</ul></div>';
    });
    h += '<div class="hint">À vérifier dans vos placards : sel, poivre, épices, herbes, ail, citron, vinaigre, moutarde, sauce soja légère.</div>';
    return h;
  }

  /* ---------- Conseils ---------- */
  function tipsHtml(){
    var h = '<div class="hint" style="margin-bottom:10px">Ces conseils sont généraux. Si votre médecin vous a prescrit un régime particulier, suivez-le en priorité.</div>';
    R.tips.forEach(function(t, i){
      h += '<details class="card tip"' + (i === 0 ? ' open' : '') + '><summary>' + esc(t.title) + '</summary><ul>';
      t.items.forEach(function(x){ h += '<li>' + esc(x) + '</li>'; });
      h += '</ul></details>';
    });
    return h;
  }

  /* ---------- Accueil : menu du jour ---------- */
  function renderHome(){
    var el = document.getElementById('home-menu');
    if(!el || !A()) return;
    var ti = todayIndex();
    if(ti < 1 || ti > 30){
      el.innerHTML = '<h2>Mon menu du jour</h2><div class="hint" style="margin-bottom:10px">Votre plan de 30 jours est terminé.</div><button type="button" class="btn small" data-home="1">Renouveler mes menus</button>';
      return;
    }
    var t = totals(ti), h = '<div class="row space"><h2 style="margin:0">Mon menu du jour</h2><span class="hint">Jour ' + ti + ' sur 30</span></div><div style="margin-top:8px">';
    R.slotOrder.forEach(function(s){
      var m = R.meals[mealId(ti, s)];
      h += '<div class="meal"><div><div class="meal-name">' + esc(R.slots[s]) + '</div><div class="meal-desc">' + esc(m.title) + '</div></div><div class="meal-kcal">' + m.kcal + ' kcal</div></div>';
    });
    h += '</div><div class="kcal-total"><span>Total du jour</span><span class="big">' + n0(t.k) + ' kcal</span></div>';
    h += '<button type="button" class="btn small full" data-home="1" style="margin-top:12px">Voir le détail et les recettes</button>';
    el.innerHTML = h;
  }

  function render(){
    var root = document.getElementById('repas-root');
    if(!root || !A()) return;
    if(!view.day) view.day = Math.min(30, Math.max(1, todayIndex()));
    var h = '<div class="chips">';
    [['jour','Menu'],['courses','Courses'],['conseils','Conseils']].forEach(function(s){
      h += '<button type="button" class="chip' + (view.sub === s[0] ? ' active' : '') + '" data-act="sub" data-sub="' + s[0] + '">' + s[1] + '</button>';
    });
    h += '</div>' + (view.sub === 'jour' ? dayHtml() : view.sub === 'courses' ? shopHtml() : tipsHtml());
    root.innerHTML = h;
    renderHome();
    bind(root);
  }

  function bind(root){
    if(bound) return;
    bound = true;
    root.addEventListener('click', function(ev){
      var b = ev.target.closest('[data-act]');
      if(!b) return;
      var act = b.dataset.act, slot = b.dataset.slot, p = P();
      if(act === 'sub'){ view.sub = b.dataset.sub; }
      else if(act === 'prev'){ view.day = Math.max(1, view.day - 1); view.swap = null; }
      else if(act === 'next'){ view.day = Math.min(30, view.day + 1); view.swap = null; }
      else if(act === 'today'){ view.day = Math.min(30, Math.max(1, todayIndex())); view.swap = null; }
      else if(act === 'recipe'){ view.open['r:' + slot] = !view.open['r:' + slot]; }
      else if(act === 'alts'){ view.open['a:' + slot] = !view.open['a:' + slot]; }
      else if(act === 'swap'){ view.swap = view.swap === slot ? null : slot; }
      else if(act === 'pick'){ p.over[okey(view.day, slot)] = b.dataset.id; A().save(); view.swap = null; }
      else if(act === 'unpick'){ delete p.over[okey(view.day, slot)]; A().save(); view.swap = null; }
      else if(act === 'week'){ view.week = +b.dataset.w; }
      else if(act === 'restart'){
        A().confirm('Redémarrer le plan ?', 'Le plan repart au jour 1 aujourd\'hui, avec les mêmes menus.', function(){
          p.start = A().today(); view.day = 1; view.week = 1; view.swap = null; A().save(); render();
        });
        return;
      }
      else if(act === 'renew'){
        A().confirm('Renouveler le plan ?', 'Un nouveau cycle de 30 jours démarre aujourd\'hui, avec des menus différents. Les repas et les courses cochés du cycle actuel ne seront plus affichés.', function(){
          p.cycle = (p.cycle|0) + 1; p.start = A().today(); p.over = {}; view.day = 1; view.week = 1; view.swap = null; view.open = {}; A().save(); render();
        });
        return;
      }
      render();
    });
    root.addEventListener('change', function(ev){
      var t = ev.target, p = P();
      if(t.dataset.eat){ p.eaten[okey(view.day, t.dataset.eat)] = t.checked; A().save(); render(); }
      else if(t.dataset.shop){ p.shop[t.dataset.shop] = t.checked; A().save(); t.closest('li').classList.toggle('checked', t.checked); }
    });
  }

  document.addEventListener('click', function(ev){
    var b = ev.target.closest('[data-home]');
    if(b){ view.sub = 'jour'; location.hash = '#repas'; }
  });

  function todayMenu(){
    var ti = todayIndex(); if(ti < 1 || ti > 30) return [];
    return R.slotOrder.map(function(s){ var m = R.meals[mealId(ti, s)]; return R.slots[s] + ' : ' + m.title + ' (' + m.kcal + ' kcal)'; });
  }
  window.O90Repas = {render: render, renderHome: renderHome, todayMenu: todayMenu};
})();
