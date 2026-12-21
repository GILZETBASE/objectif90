// Objectif 90 : bibliothèque d'exercices, séances types et phases du programme.
// Angles en degrés : 0 = vers le bas, +90 = vers l'avant (la figure regarde à droite), 180 = vers le haut.
window.EXO = (function(){
  var WALL = '<rect x="137" y="14" width="16" height="166" fill="var(--accent-weak)"/><line x1="137" y1="14" x2="137" y2="180" stroke="var(--text-dim)" stroke-width="2"/>';
  function chair(hx, seatY, backH){
    return '<g stroke="var(--text-dim)" stroke-width="3.2" stroke-linecap="round" fill="none">' +
      '<line x1="' + (hx-24) + '" y1="' + seatY + '" x2="' + (hx+42) + '" y2="' + seatY + '"/>' +
      '<line x1="' + (hx-24) + '" y1="' + seatY + '" x2="' + (hx-24) + '" y2="' + (seatY-backH) + '"/>' +
      '<line x1="' + (hx-24) + '" y1="' + seatY + '" x2="' + (hx-24) + '" y2="180"/>' +
      '<line x1="' + (hx+40) + '" y1="' + seatY + '" x2="' + (hx+40) + '" y2="180"/></g>';
  }
  var SEAT = {anchor:'hip', hx:72, base:{t:4, th:90, kn:105, ua:0, fb:0}, props:chair(72, 139, 52)};
  var TOP = '<rect x="156" y="93" width="58" height="7" rx="2" fill="var(--text-dim)"/><line x1="164" y1="100" x2="164" y2="180" stroke="var(--text-dim)" stroke-width="3.2"/><line x1="206" y1="100" x2="206" y2="180" stroke="var(--text-dim)" stroke-width="3.2"/>';
  var POST = '<g stroke="var(--text-dim)" stroke-width="3.2" stroke-linecap="round"><line x1="132" y1="88" x2="132" y2="180"/><line x1="124" y1="88" x2="140" y2="88" stroke-width="5"/></g>';
  var MAT = '<rect x="0" y="171" width="220" height="9" rx="3" fill="var(--accent-weak)"/>';

  var ex = {
    walk:{name:'Marche active', kind:'time', rx:[25,30,35], icon:'🚶',
      steps:['Marchez d\'un pas régulier, le dos droit, le regard loin devant vous.','Laissez les bras balancer naturellement, épaules relâchées.','Allure soutenue : vous pouvez parler, mais pas chanter.'],
      tips:['Test de la parole : si vous ne pouvez plus parler, ralentissez.','Chaussures confortables, et de l\'eau avec vous.','Douleur dans la poitrine, vertige ou essoufflement inhabituel : arrêtez et consultez.'],
      fig:{anchor:'hip', hx:110, mode:'loop', step:0.3, scroll:true, props:'<line class="gscroll" x1="0" y1="180" x2="220" y2="180" stroke="var(--text-dim)" stroke-width="2.5" stroke-dasharray="14 10"/>',
        thumb:0,
        frames:[
          {t:4, th:26, kn:3, th2:-20, kn2:8, ua:-28, fb:25, ua2:30, fb2:20},
          {t:4, th:3, kn:3, th2:8, kn2:55, ua:-4, fb:20, ua2:6, fb2:20},
          {t:4, th:-20, kn:8, th2:26, kn2:3, ua:30, fb:20, ua2:-28, fb2:25},
          {t:4, th:8, kn:55, th2:3, kn2:3, ua:6, fb:20, ua2:-4, fb2:20}
        ]}},
    walk_long:{name:'Longue marche', kind:'time', rx:[40,45,50], icon:'🚶', anim:'walk',
      note:['','À partir de cette phase, alternez 3 minutes d\'allure soutenue et 2 minutes plus tranquilles.','Alternez 3 minutes d\'allure soutenue et 2 minutes plus tranquilles.'],
      steps:['Choisissez un parcours plat que vous aimez : parc, bord de mer, quartier.','Gardez une allure régulière, confortable, sans vous essouffler.','Terminez par 2 minutes très lentes pour revenir au calme.'],
      tips:['Faites-en une sortie plaisir : musique, podcast ou compagnie.','Buvez quelques gorgées d\'eau, sans attendre d\'avoir soif.']},
    walk_easy:{name:'Marche tranquille', kind:'time', rx:[20,20,25], icon:'🚶', anim:'walk',
      steps:['Marchez à allure facile, comme pour une promenade.','Respirez calmement par le nez si possible.'],
      tips:['Jour de récupération : le but est de bouger doucement, pas de se fatiguer.']},

    sit_stand:{name:'Se lever d\'une chaise', kind:'reps', rx:[[2,6],[3,8],[3,10]], rest:45, icon:'🪑',
      steps:['Asseyez-vous au bord d\'une chaise stable, adossée à un mur. Pieds écartés comme le bassin, un peu en arrière des genoux.','Penchez le buste vers l\'avant, bras tendus devant vous.','Levez-vous en poussant dans les talons, jusqu\'à être bien droit.','Redescendez lentement, en comptant jusqu\'à 3.'],
      tips:['Soufflez en montant, inspirez en descendant.','Trop difficile ? Posez les mains sur les cuisses pour vous aider.','Vertige : asseyez-vous et arrêtez.'],
      fig:{anchor:'foot', ax:120, step:0.85, thumb:1, props:chair(86, 141, 56),
        base:{ua:85, fb:0},
        frames:[{t:6, th:90, kn:105}, {t:38, th:56, kn:66}, {t:0, th:0, kn:0}]}},
    wall_pushup:{name:'Pompes contre un mur', kind:'reps', rx:[[2,6],[3,8],[3,12]], rest:45, icon:'🧱',
      steps:['Debout face à un mur, mains à plat à hauteur d\'épaules, un peu plus larges qu\'elles.','Reculez les pieds d\'un grand pas, corps bien aligné de la tête aux talons.','Pliez les coudes pour rapprocher la poitrine du mur, puis repoussez.','Gardez le ventre contracté, sans creuser le dos.'],
      tips:['Plus les pieds sont loin du mur, plus c\'est difficile.','Expirez en repoussant le mur.'],
      fig:{anchor:'foot', ax:40, step:0.9, thumb:1, props:WALL, eb:'down',
        base:{hand:[137,56]},
        frames:[{t:17, th:-17, th2:-17}, {t:26, th:-26, th2:-26}]}},
    glute_bridge:{name:'Pont fessier', kind:'reps', rx:[[2,8],[3,10],[3,12]], rest:45, icon:'🌉',
      steps:['Allongé sur le dos sur un tapis, genoux fléchis, pieds à plat, bras le long du corps.','Serrez les fessiers et montez le bassin jusqu\'à aligner épaules, hanches et genoux.','Marquez une pause d\'une seconde en haut.','Redescendez doucement, vertèbre par vertèbre.'],
      tips:['Soufflez en montant.','Ne cambrez pas le bas du dos : la poussée vient des fessiers.','Gêne dans la nuque ou le dos : stoppez.'],
      fig:{anchor:'foot', ax:132, step:0.9, thumb:1, props:MAT,
        base:{ua:86, fb:0},
        frames:[{t:-92, th:143, kn:128}, {t:-113, th:113, kn:113}, {t:-113, th:113, kn:113}]}},
    seated_arm:{name:'Élévations de bras assis', kind:'reps', rx:[[2,8],[3,10],[3,12]], rest:40, icon:'🙌',
      steps:['Asseyez-vous bien droit sur le devant de la chaise, pieds à plat.','Levez les bras tendus devant vous jusqu\'au-dessus de la tête.','Redescendez lentement. Gardez les épaules basses.'],
      tips:['Débutez à vide, puis tenez une bouteille d\'eau de 50 cl dans chaque main.','Soufflez en montant.'],
      fig:Object.assign({step:1, thumb:1}, SEAT, {frames:[{ua:4}, {ua:92}, {ua:172}]})},
    balance:{name:'Équilibre sur une jambe', kind:'hold', sides:true, rx:[[2,15],[2,20],[2,30]], rest:15, icon:'🧍',
      steps:['Debout près d\'un mur ou d\'une chaise, prête à vous rattraper.','Transférez le poids sur une jambe et levez l\'autre genou.','Tenez la position, regard fixé sur un point devant vous.','Changez de côté pour la série suivante.'],
      tips:['Gardez toujours une main près d\'un appui.','Pour progresser, lâchez l\'appui puis fermez les yeux quelques secondes (jamais sans appui proche).'],
      fig:{anchor:'foot', ax:104, step:0.8, thumb:1, props:'<g stroke="var(--text-dim)" stroke-width="3.2" stroke-linecap="round"><line x1="168" y1="88" x2="168" y2="180"/><line x1="160" y1="88" x2="176" y2="88" stroke-width="5"/></g>',
        base:{ua:25, fb:10},
        frames:[{th2:0, kn2:0}, {th2:78, kn2:88}, {th2:78, kn2:88}]}},
    calf_raise:{name:'Montées sur la pointe des pieds', kind:'reps', rx:[[2,8],[3,10],[3,15]], rest:40, icon:'🦶',
      steps:['Debout, une main sur le dossier d\'une chaise, pieds écartés comme le bassin.','Montez lentement sur la pointe des pieds.','Marquez une pause d\'une seconde, puis redescendez en 3 secondes.'],
      tips:['Gardez les genoux tendus mais non bloqués.','Plus facile : pieds au sol, à plat ; plus difficile : une jambe à la fois.'],
      fig:{anchor:'foot', ax:100, step:1, thumb:1, props:POST,
        base:{hand:[132,90]},
        frames:[{heel:0}, {heel:7}, {heel:7}]}},
    plank:{name:'Planche inclinée (plan de travail)', kind:'reps', rx:[[2,6],[3,8],[3,10]], rest:45, icon:'📐',
      steps:['Mains sur le bord d\'un plan de travail ou d\'une table solide, bras tendus.','Reculez les pieds : le corps forme une ligne droite, ventre rentré.','Pliez les coudes pour descendre la poitrine vers le plan, puis repoussez.'],
      tips:['Travaille les abdominaux et le dos : ne laissez pas le bassin s\'affaisser.','Expirez en poussant.','Plan glissant ? Utilisez un support bien stable.'],
      fig:{anchor:'foot', ax:28, step:0.9, thumb:1, props:TOP, eb:'down',
        base:{hand:[168,93]},
        frames:[{t:40, th:-40, th2:-40}, {t:51, th:-51, th2:-51}]}},
    seated_knee:{name:'Montées de genou assis', kind:'reps', per:'par jambe', rx:[[2,8],[2,10],[3,10]], rest:40, icon:'🦵',
      steps:['Asseyez-vous droit, mains posées sur les cuisses ou sur les côtés de la chaise.','Levez un genou vers la poitrine, sans vous pencher en arrière.','Reposez le pied doucement. Alternez les jambes.'],
      tips:['Travail abdominal sans risque pour le dos.','Gardez le ventre contracté.'],
      fig:Object.assign({step:0.9, thumb:1}, SEAT, {frames:[{th:90, kn:105}, {th:116, kn:116}], base:{t:4, th:90, kn:105, th2:90, kn2:105, ua:6, fb:0}})},
    seated_leg:{name:'Extensions de jambe assis', kind:'reps', per:'par jambe', rx:[[2,8],[2,10],[3,10]], rest:40, icon:'🦿',
      steps:['Asseyez-vous droit, dos contre le dossier.','Tendez une jambe devant vous jusqu\'à l\'horizontale.','Tenez 1 seconde, puis redescendez sans poser le pied. Alternez.'],
      tips:['Pointez les orteils vers vous en haut.','Vous pouvez poser les mains sur la chaise.'],
      fig:Object.assign({step:0.9, thumb:1}, SEAT, {base:{t:4, th:90, kn:105, th2:90, kn2:105, ua:6, fb:0}, frames:[{kn:105}, {kn:12}, {kn:12}]})},

    st_calf:{name:'Étirement des mollets', kind:'hold', sides:true, rx:[[1,20],[2,20],[2,30]], rest:10, icon:'🧎',
      steps:['Face à un mur, mains à plat. Reculez une jambe, talon au sol.','Pliez légèrement la jambe avant et avancez le bassin.','Sentez l\'étirement dans le mollet arrière, sans douleur.'],
      tips:['Respirez calmement, ne faites pas de rebonds.','Changez de jambe pour la série suivante.'],
      fig:{anchor:'foot', ax:34, step:1.1, thumb:1, props:'<rect x="146" y="14" width="16" height="166" fill="var(--accent-weak)"/><line x1="146" y1="14" x2="146" y2="180" stroke="var(--text-dim)" stroke-width="2"/>', eb:'down',
        base:{hand:[146,56], foot2:70, th2:null},
        frames:[{t:20, th:-20}, {t:31, th:-31}, {t:31, th:-31}]}},
    st_quad:{name:'Étirement des cuisses (devant)', kind:'hold', sides:true, rx:[[1,20],[2,20],[2,30]], rest:10, icon:'🦩',
      steps:['Debout, une main sur un mur ou une chaise.','Pliez un genou et ramenez le talon vers la fesse, en le tenant avec la main.','Genoux proches l\'un de l\'autre, bassin légèrement rentré.'],
      tips:['Ne forcez pas : étirement doux, sans douleur au genou.','Si vous ne pouvez pas attraper le pied, utilisez une serviette.'],
      fig:{anchor:'foot', ax:104, step:1.1, thumb:1, eb:'down',
        base:{hand:'ankle2', t:0},
        frames:[{th2:0, kn2:0, hand:null, ua:6, fb:8}, {th2:-6, kn2:128, hand:'ankle2'}, {th2:-6, kn2:128, hand:'ankle2'}]}},
    st_ham:{name:'Étirement arrière de cuisse', kind:'hold', sides:true, rx:[[1,20],[2,20],[2,30]], rest:10, icon:'🧘',
      steps:['Assis au bord de la chaise, une jambe tendue devant vous, talon au sol.','Gardez le dos droit et penchez le buste depuis les hanches.','Arrêtez-vous dès que vous sentez l\'étirement derrière la cuisse.'],
      tips:['Dos plat, pas arrondi.','Pas de rebonds : tenez la position en respirant.'],
      fig:Object.assign({step:1.1, thumb:1, eb:'down'}, SEAT, {base:{t:4, th:62, kn:0, th2:90, kn2:105, ua:30, fb:0}, frames:[{t:4, ua:30}, {t:34, hand:'ankle1'}, {t:34, hand:'ankle1'}]})},
    st_tri:{name:'Étirement du triceps', kind:'hold', sides:true, rx:[[1,20],[2,20],[2,30]], rest:10, icon:'💪',
      steps:['Debout ou assis, levez un bras et pliez le coude, la main derrière la nuque.','Avec l\'autre main, poussez doucement le coude vers l\'arrière.','Gardez le dos droit et les épaules basses.'],
      tips:['Changez de bras pour la série suivante.','Étirement doux : aucune douleur dans l\'épaule.']},
    st_ham_alt:null
  };
  ex.st_tri.fig = {anchor:'foot', ax:110, step:1.1, thumb:1, base:{ua2:6, fb2:10},
    frames:[{ua:5, fb:10}, {ua:158, fb:172}, {ua:166, fb:180}]};
  // La marche réutilise la même animation
  ['walk_long','walk_easy'].forEach(function(k){ ex[k].fig = ex.walk.fig; });
  delete ex.st_ham_alt;

  return {
    ex: ex,
    phases: [
      {n:'Découverte', d:'Apprendre les gestes, à votre rythme.'},
      {n:'Progression', d:'On augmente doucement les séries.'},
      {n:'Consolidation', d:'On installe l\'habitude sur la durée.'}
    ],
    types: {
      A:{name:'Renforcement A', sub:'Jambes, bras, fessiers', list:['walk','sit_stand','wall_pushup','glute_bridge','seated_arm','st_calf','st_ham']},
      B:{name:'Renforcement B', sub:'Équilibre, mollets, tronc', list:['walk','balance','calf_raise','plank','seated_knee','seated_leg','st_quad','st_tri']},
      L:{name:'Longue marche', sub:'Endurance douce', list:['walk_long','st_calf','st_quad']},
      R:{name:'Récupération active', sub:'Marche tranquille et étirements', list:['walk_easy','st_calf','st_ham','st_quad','st_tri']}
    },
    // index = jour de la semaine JavaScript (0 = dimanche)
    week: ['R','A','L','B','R','A','L'],
    dayNames: ['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'],
    dayLong: ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi']
  };
})();
