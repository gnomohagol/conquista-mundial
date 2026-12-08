const VERSION = 'beta 1';
const $ = (id) => document.getElementById(id);
const HITS = 3;            // aciertos necesarios para ganar un combate
let save = JSON.parse(localStorage.getItem('cm_save_v1') || '{}');
let mute = localStorage.getItem('cm_mute') === '1';
let scn = null, G = null, conq = null;
const persist = () => localStorage.setItem('cm_save_v1', JSON.stringify(save));

// ---------- sonido ----------
let ac = null;
function beep(freqs, dur = 0.12, type = 'square') {
  if (mute) return;
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    freqs.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.07, ac.currentTime + i * dur); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + (i + 1) * dur);
      o.connect(g); g.connect(ac.destination); o.start(ac.currentTime + i * dur); o.stop(ac.currentTime + (i + 1) * dur); });
  } catch (e) {}
}
$('bSnd').onclick = () => { mute = !mute; localStorage.setItem('cm_mute', mute ? '1' : '0'); $('bSnd').textContent = mute ? '🔇' : '🔊'; };
$('bSnd').textContent = mute ? '🔇' : '🔊';

const fastButton = $('bFast');
fastButton.setAttribute('aria-pressed', localStorage.getItem('cm_fast') === '1');
fastButton.onclick = () => {
  const enabled = fastButton.getAttribute('aria-pressed') !== 'true';
  fastButton.setAttribute('aria-pressed', enabled);
  localStorage.setItem('cm_fast', enabled ? '1' : '0');
};

const expedition = {
  ...DATA.roma,
  id: 'expedicion',
  base: 'roma',
  icono: '🧭',
  color: '#8a5a2b',
  titulo: T('expedition'),
  desc: T('expeditionDesc'),
  territorios: DATA.roma.territorios.filter(t =>
    ['Galia', 'Hispania', 'Britania', 'Germania', 'Dacia'].includes(t.id))
};

const geography = () => GEO[scn.base || scn.id];

// ---------- modo de juego ----------
let mode = localStorage.getItem('cm_mode') === 'duel' ? 'duel' : 'solo';
const asDuel = c => ({ ...c, id: 'duel:' + c.id, base: c.base || c.id, duel: true });
const duel = () => save[scn.id].duel;
const ARMY = ['blue', 'red'], DOT = ['🔵', '🔴'];
const armyName = p => DOT[p] + ' ' + T(ARMY[p]);
const targets = () => !scn.duel ? atacables(G, conq) : duel().winner === null ? duelTargets(G, duel()) : new Set();
// territorio que se pierde si se falla el ataque a i (null: ninguno)
const riskOf = i => scn.duel ? duelRisk(G, duel(), i) : origenAtaque(G, conq, i);
document.querySelectorAll('[data-mode]').forEach(b => { b.onclick = () => { mode = b.dataset.mode; localStorage.setItem('cm_mode', mode); showMenu(); }; });

// ---------- menú ----------
function showMenu() {
  $('menu').style.display = 'block'; $('game').style.display = 'none';
  $('hCamp').textContent = 'Beta ' + VERSION.split(' ')[1]; $('hProg').textContent = ''; $('hStars').textContent = '';
  $('camps').innerHTML = '';
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
  $('how').textContent = T(mode === 'duel' ? 'howDuel' : 'how');
  for (const base of [...Object.values(DATA), expedition]) {
    const c = mode === 'duel' ? asDuel(base) : base;
    const s = save[c.id], n = s && !c.duel ? s.conq.length - (c.home ? 1 : 0) : 0, tot = c.territorios.length;
    const goal = c.duel ? duelGoal(grafo(c)) : 0, d2 = s?.duel;
    const score = c.duel ? d2 ? `${DOT[0]} ${d2.sides[0].length} · ${DOT[1]} ${d2.sides[1].length} · ${T('goal', { n: goal })}` : T('goal', { n: goal })
      : `${T('conquered', { n, total: tot })}${s ? ' · ⭐ ' + s.stars : ''}`;
    const progress = c.duel ? (d2 ? Math.max(d2.sides[0].length, d2.sides[1].length) / goal : 0) : n / tot;
    const d = document.createElement('div'); d.className = 'camp'; d.style.borderTopColor = c.color;
    d.innerHTML = `<div class="ic">${c.icono}</div><h3>${c.titulo}</h3><p>${c.desc}</p>
      <div class="bar"><i style="width:${100 * progress}%"></i></div><small>${score}</small><br><br>
      <button class="btn">${T(s ? 'cont' : 'start')}</button> ${s ? `<button class="btn" data-r="1">${T('reset')}</button>` : ''}`;
    d.querySelector('.btn').onclick = () => start(c);
    const r = d.querySelector('[data-r]'); if (r) r.onclick = () => { if (confirm(T('confirmReset'))) { delete save[c.id]; persist(); showMenu(); } };
    $('camps').appendChild(d);
  }
}
$('bMenu').onclick = () => { $('battle').style.display = 'none'; showMenu(); };

// ---------- mapa ----------
function start(c) {
  scn = c; G = grafo(c);
  if (c.duel && !save[c.id]) { save[c.id] = { duel: duelNew(c) }; persist(); }
  const s = save[c.id];
  conq = new Set(c.duel ? s.duel.sides[s.duel.turn] : s ? s.conq : (c.home ? [0] : []));
  $('game').classList.toggle('duel', Boolean(c.duel));
  $('menu').style.display = 'none'; $('game').style.display = 'grid';
  const narrow = matchMedia('(max-width: 600px)').matches;
  zoom = narrow ? 2.6 : scn.zoom || 1; draw(); centerMap();
  if (s?.battle && targets().has(s.battle.i)) battle(s.battle.i, s.battle);   // un combate a medias no se esquiva
}
// con el mapa ampliado, deja a la vista el territorio de partida (o el centro si aún no se ha elegido)
function centerMap() {
  const wrap = $('mapwrap'), first = [...conq][0];
  const dot = first === undefined ? null : $('svg').querySelector(`.node[data-i="${first}"] circle`);
  const box = $('svg').viewBox.baseVal, scale = Math.min($('svg').clientWidth / box.width, $('svg').clientHeight / box.height);
  const x = dot ? dot.cx.baseVal.value : box.width / 2, y = dot ? dot.cy.baseVal.value : box.height / 2;
  wrap.scrollLeft = x * scale - wrap.clientWidth / 2; wrap.scrollTop = y * scale - wrap.clientHeight / 2;
}
let zoom = 1;
function applyZoom() {
  const sv = $('svg'), fit = !scn.zoom && !matchMedia('(max-width: 800px)').matches;   // campañas sin zoom propio: caben enteras
  sv.style.width = zoom * 100 + '%';
  sv.style.maxHeight = fit ? `calc((100vh - 86px) * ${zoom})` : 'none';
}
$('zp').onclick = () => { zoom = Math.min(3, zoom + 0.4); applyZoom(); };
$('zm').onclick = () => { zoom = Math.max(1, zoom - 0.4); applyZoom(); };
const stars = () => (save[scn.id] || { stars: 0 }).stars;
function isLandRoute(i, j) {
  const a = G.N[i].id, b = G.N[j].id;
  return (geography().borders || []).some(([x, y]) =>
    (a === x && b === y) || (a === y && b === x));
}

function attackOrigins(i) {
  return G.adj[i].filter(j => conq.has(j)).map(j =>
    G.N[j].name + (isLandRoute(i, j) ? T('land') : T('sea'))).join(', ');
}

function draw() {
  const [lo0, lo1] = scn.vista.lon, [la0, la1] = scn.vista.lat, W = 1000;
  const px = (n) => proyectar(scn, n), H = px({ lon: 0, lat: 0 }).H;
  const sv = $('svg'); sv.setAttribute('viewBox', `0 0 ${W} ${H}`); applyZoom();
  const att = targets(), eleccion = conq.size === 0;
  const owner = i => scn.duel ? duel().sides.findIndex(side => side.includes(i)) : -1;
  const state = i => {
    if (!scn.duel) return conq.has(i) ? 'mine' : (att.has(i) || eleccion) ? 'att' : 'free';
    const p = owner(i), a = att.has(i) || (eleccion && p < 0);
    return (p < 0 ? '' : 'p' + (p + 1) + ' ') + (a ? 'att' : p < 0 ? 'free' : '');
  };
  let h = '';
  // rejilla suave
  for (let lo = Math.ceil(lo0 / 10) * 10; lo < lo1; lo += 10) { const x = px({ lon: lo, lat: 0 }).x; h += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#ffffff10"/>`; }
  for (let la = Math.ceil(la0 / 10) * 10; la < la1; la += 10) { const y = px({ lon: 0, lat: la }).y; h += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#ffffff10"/>`; }
  const geo = geography();
  h += `<path class="land" d="${geo.land}"/>`;
  G.N.forEach((n, i) => { const d = geo.regs[n.id]; if (!d) return; 
    h += `<path class="reg ${state(i)}" data-i="${i}" d="${d}"><title>${n.name}</title></path>`; });
  G.edges.forEach(([i, j]) => { const a = px(G.N[i]), b = px(G.N[j]); const hot = (conq.has(i) && att.has(j)) || (conq.has(j) && att.has(i));
    const land = isLandRoute(i, j);
    h += `<line data-edge="${Math.min(i,j)}-${Math.max(i,j)}" class="edge${land ? ' land' : ''}${hot ? ' hot' : ''}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`; });
  G.N.forEach((n, i) => { const p = px(n), r = scn.r * 0.62; 
    h += `<g class="node ${state(i)}" data-i="${i}"><title>${n.name}</title><circle cx="${p.x}" cy="${p.y}" r="${r}"/>
      <text class="fl" x="${p.x}" y="${p.y + 1}" font-size="${r * 1.3}">${n.icon}</text><text class="nm" x="${p.x}" y="${p.y + r + 12}">${n.name}</text><text class="risk-shield" x="${p.x + r + 4}" y="${p.y - r}">🛡</text></g>`; });
  sv.innerHTML = h;
  const mapTargets = sv.querySelectorAll('.node,.reg');
  mapTargets.forEach(target => target.onclick = () => clickNode(Number(target.dataset.i)));
  const total = G.N.length - (scn.home ? 1 : 0), done = conq.size - (scn.home ? 1 : 0);
  $('hCamp').textContent = scn.icono + ' ' + scn.titulo; $('hProg').textContent = T('conquered', { n: done, total }); $('hStars').textContent = '⭐ ' + stars();
  if (scn.duel) {
    const d = duel();
    $('hProg').textContent = d.winner === null ? T('turn', { army: armyName(d.turn) }) : T('wins', { army: armyName(d.winner) });
    $('hStars').textContent = `${DOT[0]} ${d.sides[0].length} · ${DOT[1]} ${d.sides[1].length} · ${T('goal', { n: duelGoal(G) })}`;
  }
  drawTerritoryList(eleccion, att, scn.duel ? duel().winner !== null : done === total, mapTargets);
  $('albumButton').hidden = Boolean(scn.duel);
  $('expeditionReport').hidden = scn !== expedition || done !== total;
  const pending = failedQuestions().length;
  $('practiceButton').hidden = !pending; $('practiceButton').textContent = T('practice', { n: pending });
}
function drawTerritoryList(choosingOrigin, attackable, completed, mapTargets) {
  const panel = $('aBody');
  const turnName = scn.duel && duel().winner === null ? armyName(duel().turn) + ': ' : '';
  $('aTit').textContent = turnName + T(choosingOrigin ? 'chooseCountry' : 'targets');
  panel.replaceChildren();
  if (completed) {
    const message = document.createElement('p');
    message.textContent = scn.duel ? '🏆 ' + T('wins', { army: armyName(duel().winner) }) : T('allDone');
    panel.appendChild(message);
    return;
  }

  const taken = scn.duel ? duel().sides.flat() : [];
  const choices = choosingOrigin ? G.N.map((_, i) => i).filter(i => !taken.includes(i)) : [...attackable];
  choices.sort((a, b) => G.N[a].name.localeCompare(G.N[b].name, LANG));
  const buttons = new Map();
  for (const i of choices) {
    const button = document.createElement('button');
    button.className = 'li';
    button.dataset.i = i;
    const label = document.createElement('span');
    label.textContent = G.N[i].icon + ' ' + G.N[i].name;
    if (!choosingOrigin) {
      const route = document.createElement('small');
      route.className = 'route-source';
      route.textContent = T('from') + attackOrigins(i);
      label.appendChild(route);
      const risk = riskOf(i);
      if (risk !== null) {
        const warning = document.createElement('small');
        warning.className = 'route-source risk';
        warning.textContent = T('risk', G.N[risk]);
        label.appendChild(warning);
      }
    }
    button.appendChild(label);
    button.onclick = () => clickNode(i);
    buttons.set(String(i), button);
    panel.appendChild(button);
  }

  let preview = null;
  const highlight = (i, active) => {
    if (!active && preview !== i) return;
    if (preview !== null) buttons.get(preview).classList.remove('highlight');
    preview = active ? i : null;
    const targetIndex = active ? Number(i) : null;
    const origin = targetIndex === null ? null : origenRuta(G, conq, targetIndex);
    const risk = targetIndex === null ? null : riskOf(targetIndex);
    const edge = origin === null ? '' : [origin, targetIndex].sort((a, b) => a - b).join('-');
    $('svg').querySelectorAll('[data-edge]').forEach(line =>
      line.classList.toggle('route-preview', line.dataset.edge === edge));
    if (active) buttons.get(i).classList.add('highlight');
    for (const target of mapTargets) {
      target.classList.toggle('highlight', active && target.dataset.i === i);
      target.classList.toggle('at-risk', risk !== null && Number(target.dataset.i) === risk);
    }
  };

  for (const [i, button] of buttons) {
    button.addEventListener('pointerenter', () => highlight(i, true));
    button.addEventListener('pointerleave', () => highlight(i, button.matches(':focus-visible')));
    button.addEventListener('focus', () => highlight(i, true));
    button.addEventListener('blur', () => highlight(i, button.matches(':hover')));
  }
  for (const target of mapTargets) {
    const i = target.dataset.i;
    if (!buttons.has(i)) continue;
    target.addEventListener('pointerenter', () => highlight(i, true));
    target.addEventListener('pointerleave', () => highlight(i, buttons.get(i).matches(':focus-visible')));
  }
}

function clickNode(i) {
  if (conq.size === 0) {
    if (scn.duel) {
      if (duel().sides.flat().includes(i)) return;
      duelChoose(duel(), i); persist(); conq = new Set(duel().sides[duel().turn]);
    } else { conq.add(i); saveNow(); }
    draw(); centerMap(); beep([523, 659, 784]); return;
  }
  if (!targets().has(i)) return;
  battle(i);
}
function saveNow(extraStars = 0) { save[scn.id] = { ...save[scn.id], conq: [...conq], stars: stars() + extraStars }; persist(); }

const BATTLE_SCENES = {
  roma: {
    Hispania: { landscape: 'hispania' },
    Britania: { landscape: 'britania', defender: 'assets/britania-auxiliar.webp', alt: 'britainDefender' },
    Galia: { landscape: 'galia', defender: 'assets/galia-auxiliar.webp', alt: 'gaulDefender' }
  }
};
// campañas con un único paisaje para todos sus territorios (pintado con tools/gen_paisaje.py)
const CAMPAIGN_SCENES = { espanol: { landscape: 'espanol' } };
const battleScene = territory => BATTLE_SCENES[scn.base || scn.id]?.[territory.id] ?? CAMPAIGN_SCENES[scn.base || scn.id];

function victorySeal(territory) {
  const seal = document.createElement('span');
  seal.className = 'victory-seal';
  seal.textContent = T('victorySeal', territory);
  return seal;
}

// ---------- álbum ----------
$('albumButton').onclick = () => {
  const cards = $('albumCards');
  cards.replaceChildren();
  $('album').showModal();

  const territories = [...conq].filter(i => !scn.home || i !== 0)
    .map(i => G.N[i]).sort((a, b) => a.name.localeCompare(b.name, LANG));
  if (!territories.length) {
    cards.textContent = T('albumEmpty');
    return;
  }
  for (const territory of territories) {
    const card = document.createElement('article');
    card.className = 'album-card';
    const title = document.createElement('h3');
    title.textContent = territory.icon + ' ' + territory.name;
    card.appendChild(title);

    const svgNS = 'http://www.w3.org/2000/svg';
    const map = document.createElementNS(svgNS, 'svg');
    map.setAttribute('role', 'img');
    const outline = geography().regs[territory.id];
    map.setAttribute('aria-label', T(outline ? 'outline' : 'location') + territory.name);
    const shape = document.createElementNS(svgNS, outline ? 'path' : 'circle');
    if (outline) shape.setAttribute('d', outline);
    else {
      map.setAttribute('viewBox', '0 0 40 40');
      shape.setAttribute('cx', 20);
      shape.setAttribute('cy', 20);
      shape.setAttribute('r', 4);
      map.setAttribute('aria-hidden', 'true');
    }
    map.appendChild(shape);
    card.appendChild(map);

    const fact = document.createElement('p');
    if (territory.city) fact.textContent = T('cityFact', territory);
    else if (territory.cap) fact.textContent = T('capFact', territory);
    card.appendChild(fact);
    if (battleScene(territory)) card.appendChild(victorySeal(territory));
    cards.appendChild(card);
    if (outline) {
      const {x, y, width, height} = shape.getBBox();
      const pad = Math.max(width, height) * .1;
      map.setAttribute('viewBox', [x - pad, y - pad, width + 2 * pad, height + 2 * pad].join(' '));
    }
  }
};

// ---------- combate ----------
let B = null;
function soldiers(el, n, total) {
  el.replaceChildren();
  el.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < total; i++) {
    const token = document.createElement('span');
    token.classList.toggle('dead', i >= n);
    el.appendChild(token);
  }
  if (el.id === 'meS') $('meUnits').textContent = T('standing', { n, total });
  if (el.id === 'enS') $('enUnits').textContent = T('standing', { n, total });
}
// ---------- fallos guardados y combate a medias ----------
const record = () => save[scn.id] ||= { conq: [...conq], stars: 0 };
function savePending(changes) {
  record().battle = { i: B.i, me: B.me, en: B.en, hinted: B.hinted, q: B.q.id, answered: B.answered, ...changes };
  persist();
}
function addFail(id) { const s = record(); s.fails = [...new Set([...(s.fails || []), id])]; persist(); }
function failedQuestions() {
  const s = save[scn.id];
  if (!s) return [];
  const borders = geography().borders;
  if (s.reviews?.[LANG]) {   // formato anterior: guardaba los textos
    const all = scn.territorios.flatMap(t => preguntas(scn, t, borders));
    const ids = s.reviews[LANG].map(old => all.find(q => q.t === old.t)?.id).filter(Boolean);
    s.fails = [...new Set([...(s.fails || []), ...ids])];
    delete s.reviews[LANG];
    persist();
  }
  return (s.fails || []).map(id => preguntaPorId(scn, id, borders)).filter(Boolean);
}

const AMERICAN_TERRITORIES = new Set(['México', 'Perú', 'Colombia', 'Chile', 'Argentina', 'Cuba']);

function battle(i, pending) {
  const t = G.N[i];
  const quick = fastButton.getAttribute('aria-pressed') === 'true' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const turn = scn.duel ? duel().turn : 0;
  const vsRival = Boolean(scn.duel) && duel().sides[1 - turn].includes(i);   // toggle() exige un booleano
  let scene = battleScene(t);
  if (vsRival && scene) scene = { landscape: scene.landscape };   // defiende el ejército rival, no el local
  const spanish = (scn.base || scn.id) === 'espanol';
  const american = spanish && !vsRival && AMERICAN_TERRITORIES.has(t.id);
  DIR = spanish ? { me: 'espanol', en: american ? 'americano' : 'espanol' }
    : turn ? { me: 'rojo', en: 'azul' } : { me: 'azul', en: 'rojo' };
  $('battle').classList.toggle('spanish-campaign', spanish);
  $('battle').classList.toggle('american-defender', american);
  $('meImg').alt = T(spanish ? 'spanishFighter' : 'yourLeg');
  $('battle').classList.toggle('red-turn', turn === 1);
  $('battle').classList.toggle('vs-rival', vsRival);
  $('battle').classList.toggle('neutral', Boolean(scn.duel) && !vsRival);
  const answered = pending?.answered || [];
  const history = save[scn.id]?.seenQuestions || [];
  const deck = mazo(scn, t, geography().borders, history, answered);
  B = { i, t, scene, quick, me: pending?.me ?? HITS, en: pending?.en ?? HITS,
    origin: riskOf(i), deck, answered, n: 0, busy: false, hinted: Boolean(pending?.hinted), fails: [] };
  const k = B.deck.findIndex(q => q.id === pending?.q);
  if (k > 0) B.deck.unshift(...B.deck.splice(k, 1));   // vuelve la misma pregunta
  $('battle').classList.remove('practice');
  $('hint').textContent = T(scn.duel ? 'duelHint' : 'hint');
  $('battle').style.display = 'block'; $('end').style.display = 'none'; $('qbox').style.display = 'block';
  $('meN').textContent = scn.duel ? armyName(turn) : T('yourArmy'); $('enN').textContent = t.name;   // sin bandera: se pregunta por ella
  $('stake').textContent = B.origin !== null ? T('stake', G.N[B.origin]) : T(scn.duel && !vsRival ? 'neutralStake' : 'safe');
  soldiers($('meS'), B.me, HITS); soldiers($('enS'), B.en, HITS); $('msg').textContent = '';
  $('battle').classList.toggle('illustrated', Boolean(scene));
  $('battle').dataset.scene = scene?.landscape || '';
  $('enF').classList.toggle('local-unit', Boolean(scene?.defender));
  $('enImg').alt = T(spanish ? (american ? 'americanFighter' : 'spanishFighter') : scene?.alt || 'enemyLeg');
  $('arena').classList.toggle('quick', quick);
  loadFrames(quick ? 1 : FRAMES);
  for (const side of ['me', 'en']) { $(side + 'F').classList.remove('fallen', 'hurt'); setFrame(side, 0); }
  if (B.me <= 0 || B.en <= 0) return fin(B.en <= 0);   // se cerró justo tras la última respuesta
  nextQ();
  if (pending) $('msg').textContent = T('resumed');
}
function nextQ() {
  const q = B.q = B.deck[B.n % B.deck.length]; B.n++; B.busy = false; $('hint').style.display = B.hinted || B.practice ? 'none' : 'inline-block';
  $('qbig').textContent = q.big || ''; $('qtxt').textContent = q.t; $('msg').textContent = T(B.practice ? 'practiceAim' : 'aim');
  if (B.practice) $('stake').textContent = T('practiceStep', { n: B.n, total: B.deck.length });
  else {
    const history = record().seenQuestions || [];
    record().seenQuestions = [...history.filter(id => id !== q.id), q.id];
    savePending();
  }
  const o = $('opts'); o.innerHTML = ''; o.className = q.map ? 'map' : q.flags ? 'flags' : '';
  q.opts.forEach((txt, k) => { const b = document.createElement('button'); b.textContent = txt; b.onclick = () => answer(k); o.appendChild(b); });
  drawQuizMap(q);
}
// pregunta de mapa: recorte sin nombres con cuatro marcas A-D (los nombres aparecen al responder)
function drawQuizMap(q) {
  const map = $('qmap');
  $('qarea').classList.toggle('map', Boolean(q.map));
  map.innerHTML = '';
  if (!q.map) return;
  const { pts, x0, y0, w, h } = drawMapCrop(map, q);
  map.querySelectorAll('.qreg').forEach(path => { if (path.dataset.k >= 0) path.onclick = () => { const b = $('opts').children[path.dataset.k]; if (!b.disabled) answer(Number(path.dataset.k)); }; });
  [...$('opts').children].forEach((b, k) => {
    b.dataset.name = q.opts[k]; b.textContent = 'ABCD'[k];
    b.style.left = (pts[k].x - x0) / w * 100 + '%'; b.style.top = (pts[k].y - y0) / h * 100 + '%';
  });
}

function drawMapCrop(map, q) {
  const pts = q.map.map(id => proyectar(scn, G.N.find(n => n.id === id)));
  const xs = pts.map(p => p.x), ys = pts.map(p => p.y), span = a => Math.max(...a) - Math.min(...a), mid = a => (Math.max(...a) + Math.min(...a)) / 2;
  const w = Math.max(span(xs) * 1.35, span(ys) * 1.35 * 1.6, 260), h = w / 1.6, { W, H } = pts[0];
  const fit = (c, size, max) => size > max ? (max - size) / 2 : Math.min(Math.max(c - size / 2, 0), max - size);
  const x0 = fit(mid(xs), w, W), y0 = fit(mid(ys), h, H);
  map.setAttribute('viewBox', `${x0} ${y0} ${w} ${h}`);
  const geo = geography();
  map.innerHTML = `<path class="qland" d="${geo.land}"/>` + Object.entries(geo.regs).map(([id, d]) => `<path class="qreg" data-k="${q.map.indexOf(id)}" d="${d}"/>`).join('');
  return { pts, x0, y0, w, h };
}

// ---- legionarios animados (fotogramas de vídeo recortados; ver tools/prep_legionarios.py) ----
const FRAMES = 30, RELEASE = 18;
const FR = { azul: [], rojo: [], espanol: [], americano: [] };
const frameSets = {
  azul: { folder: 'legionarios/azul', release: RELEASE },
  rojo: { folder: 'legionarios/rojo', release: RELEASE },
  espanol: { folder: 'conquista/espanol', release: 20, embeddedEffect: true },
  americano: { folder: 'conquista/americano', release: 20, embeddedEffect: true }
};
let DIR = { me: 'azul', en: 'rojo' };   // color de cada lado; en el turno rojo se intercambian
function loadFrames(count) {
  for (const [side, dir] of Object.entries(DIR)) {
    if (side === 'en' && B.scene?.defender) continue;
    for (let i = FR[dir].length; i < count; i++) {
      const frame = new Image();
      frame.src = `assets/${frameSets[dir].folder}/${String(i).padStart(2, '0')}.webp`;
      FR[dir].push(frame);
    }
  }
}
function setFrame(side, i) {
  $(side + 'Img').src = (side === 'en' && B.scene?.defender) || FR[DIR[side]][i].src;
}
function throwAnim(side, onRelease) {      // reproduce el lanzamiento; llama a onRelease al soltar el pilum
  return new Promise(res => {
    const release = frameSets[DIR[side]].release;
    let i = 0; const t = setInterval(() => {
      setFrame(side, i); if (i === release) onRelease(); i++;
      if (i >= FRAMES) { clearInterval(t); setTimeout(() => { setFrame(side, 0); res(); }, 150); }
    }, 42);
  });
}
function fly(from, to) {                   // pilum volando de un legionario al otro
  return new Promise(res => {
    const ar = $('arena').getBoundingClientRect(), a = $(from + 'Img').getBoundingClientRect(), b = $(to + 'Img').getBoundingClientRect();
    const me = from === 'me';
    const sx = a.left - ar.left + a.width * (me ? 0.5 : 0.42), sy = a.top - ar.top + a.height * (me ? 0.2 : 0.2);
    const ex = b.left - ar.left + b.width * (me ? 0.58 : 0.42), ey = b.top - ar.top + b.height * 0.42;
    const ang = Math.atan2(ey - sy, ex - sx) * 180 / Math.PI + (me ? 0 : 180);
    const el = document.createElement('div'); el.className = 'pilum'; if (me) el.style.transform = `translate(${sx}px,${sy}px) rotate(${ang}deg)`;
    $('arena').appendChild(el);
    const tr = (x, y) => `translate(${x}px,${y}px) rotate(${ang + (me ? 0 : 0)}deg) ${me ? 'scaleX(-1)' : ''}`;
    el.animate([{ transform: tr(sx, sy) }, { transform: tr((sx + ex) / 2, (sy + ey) / 2 - 30) }, { transform: tr(ex, ey) }], { duration: 420, easing: 'ease-in', fill: 'forwards' });
    setTimeout(() => { el.remove(); res(); }, 430);
  });
}
function hurt(side) { const f = $(side + 'F'); f.classList.remove('hurt'); void f.offsetWidth; f.classList.add('hurt'); }
async function attack(from, to, onHit) {
  if (B.quick) { onHit(); return; }
  if (from === 'en' && B.scene?.defender) {
    $('enImg').animate([{ translate: '0' }, { translate: '-9px' }, { translate: '0' }], { duration: 360 });
    await fly(from, to);
    hurt(to);
    onHit();
    return;
  }
  let release; const rel = new Promise(r => { release = r; });
  const embeddedEffect = frameSets[DIR[from]].embeddedEffect;
  const done = throwAnim(from, release);
  await rel;
  if (!embeddedEffect) await fly(from, to);
  hurt(to);
  onHit();
  await done;
}
async function answer(k) {
  const b = B;
  if (b.busy) return; b.busy = true;
  const q = b.q, ok = k === q.ans, bs = $('opts').children;
  bs[q.ans].classList.add('ok'); if (!ok) bs[k].classList.add('no'); $('opts').classList.add('done'); [...bs].forEach(o => o.disabled = true);
  if (b.practice) return practiceAnswer(b, ok);
  // el resultado se guarda antes de la animación: recargar ya no lo borra
  if (!ok) { b.fails.push(q); if (!scn.duel) addFail(q.id); }
  b.answered.push(q.id);
  savePending({ me: b.me - (ok ? 0 : 1), en: b.en - (ok ? 1 : 0), q: null });
  if (ok) { beep([660, 880], .1); $('msg').textContent = T('hit'); await attack('me', 'en', () => { b.en--; soldiers($('enS'), b.en, HITS); $('enS').children[b.en].classList.add('impact'); beep([200, 120], .12, 'sawtooth'); }); }
  else { beep([160, 120], .15, 'sawtooth'); $('msg').textContent = T('miss', { a: q.opts[q.ans] }); await attack('en', 'me', () => { b.me--; soldiers($('meS'), b.me, HITS); $('meS').children[b.me].classList.add('impact'); }); }
  if (B !== b) return;   // se salió al menú a media animación
  if (b.en <= 0) $('enF').classList.add('fallen');
  if (b.me <= 0) $('meF').classList.add('fallen');
  if (ok) await new Promise(r => setTimeout(r, b.quick ? 220 : 500));
  else await continueButton();
  if (B !== b) return;
  if (b.en <= 0) return fin(true); if (b.me <= 0) return fin(false);
  nextQ();
}
function continueButton() {
  return new Promise(r => { const o = document.createElement('button'); o.className = 'btn'; o.textContent = T('next'); o.style.marginLeft = '10px'; o.onclick = r; $('msg').appendChild(o); o.focus(); });
}

// ---------- práctica de fallos: sin ejércitos, sin riesgo y sin estrellas ----------
function practice() {
  const deck = shuffle(failedQuestions());
  if (!deck.length) return;
  $('expeditionDialog').close();
  B = { practice: true, deck, n: 0, ok: 0, busy: false };
  $('battle').style.display = 'block'; $('end').style.display = 'none'; $('qbox').style.display = 'block';
  $('battle').classList.remove('illustrated'); $('battle').classList.add('practice'); $('battle').dataset.scene = '';
  nextQ();
}
async function practiceAnswer(b, ok) {
  if (ok) { b.ok++; save[scn.id].fails = save[scn.id].fails.filter(id => id !== b.q.id); persist(); beep([660, 880], .1); }
  else beep([160, 120], .15, 'sawtooth');
  $('msg').textContent = T(ok ? 'practiceHit' : 'practiceMiss', { a: b.q.opts[b.q.ans] });
  await continueButton();
  if (B !== b) return;
  if (b.n < b.deck.length) return nextQ();
  $('qbox').style.display = 'none'; const e = $('end'); e.style.display = 'block';
  e.innerHTML = `<div class="big">📖</div><h2>${T('practiceDone')}</h2><p>${T('practiceResult', { ok: b.ok, total: b.deck.length, left: failedQuestions().length })}</p><button class="btn" id="bk">${T('back')}</button>`;
  $('bk').onclick = () => { $('battle').style.display = 'none'; draw(); };
}
$('practiceButton').onclick = practice;

// teclas 1-4 (en el mapa, también A-D)
document.addEventListener('keydown', e => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || !$('langScreen').hidden ||
    $('battle').style.display !== 'block' || $('qbox').style.display === 'none') return;
  const key = e.key.toLowerCase();
  const k = $('qarea').classList.contains('map') ? Math.max('1234'.indexOf(key), 'abcd'.indexOf(key)) : '1234'.indexOf(key);
  const option = $('opts').children[k];
  if (option && !option.disabled) option.click();
});

$('hint').onclick = () => {
  if (!B || B.busy || B.hinted) return; B.hinted = true; $('hint').style.display = 'none';
  const bs = [...$('opts').children]; const wrong = bs.map((_, k) => k).filter(k => k !== B.q.ans);
  shuffle(wrong).slice(0, 2).forEach(k => { bs[k].classList.add('gone'); bs[k].disabled = true; });
  $('msg').textContent = T('hintUsed');
  savePending();
};
function renderReview(container, failures) {
  if (!failures.length) return;
  const review = document.createElement('section');
  review.className = 'rev';
  const heading = document.createElement('strong');
  heading.textContent = T('review');
  review.appendChild(heading);
  const items = document.createElement('ul');
  for (const q of failures) {
    const item = document.createElement('li');
    const correct = q.opts[q.ans];
    item.textContent = q.t + ' → ' + correct;
    if (q.map) {
      const map = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      map.classList.add('review-map');
      map.setAttribute('aria-hidden', 'true');
      const { pts } = drawMapCrop(map, q);
      map.querySelector(`[data-k="${q.ans}"]`)?.classList.add('review-correct');
      const pin = document.createElementNS(map.namespaceURI, 'circle');
      pin.setAttribute('cx', pts[q.ans].x);
      pin.setAttribute('cy', pts[q.ans].y);
      pin.setAttribute('r', '8');
      pin.classList.add('review-pin');
      map.appendChild(pin);
      item.appendChild(map);
    }
    items.appendChild(item);
  }
  review.appendChild(items);
  container.appendChild(review);
}

$('expeditionReport').onclick = () => {
  const summary = $('expeditionSummary');
  const map = $('svg').cloneNode(true);
  map.removeAttribute('id');
  map.style.width = '100%';
  map.classList.add('expedition-map');
  map.style.maxHeight = '';
  const pts = G.N.map(n => proyectar(scn, n)), xs = pts.map(p => p.x), ys = pts.map(p => p.y), pad = 45;
  map.setAttribute('viewBox', [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + 2 * pad, Math.max(...ys) - Math.min(...ys) + 2 * pad].join(' '));
  map.setAttribute('role', 'img');
  map.setAttribute('aria-label', T('expeditionDone'));
  summary.replaceChildren(map);
  const seals = document.createElement('div');
  seals.className = 'expedition-seals';
  for (const i of conq) if (i !== 0) seals.appendChild(victorySeal(G.N[i]));
  summary.appendChild(seals);
  const mistakes = failedQuestions();
  if (mistakes.length) {
    const again = document.createElement('button');
    again.className = 'btn';
    again.textContent = T('practice', { n: mistakes.length });
    again.onclick = practice;
    summary.appendChild(again);
    renderReview(summary, mistakes);
  } else summary.append(T('noMistakes'));
  $('expeditionDialog').showModal();
};

function fin(win) {
  $('qbox').style.display = 'none'; const e = $('end'); e.style.display = 'block';
  delete record().battle;
  if (scn.duel) return finDuel(win);
  persist();
  if (win) {
    const st = Math.min(B.me, B.hinted ? 2 : 3); conq.add(B.i); saveNow(st); beep([523, 659, 784, 1046], .14);
    const all = conq.size === G.N.length;
    e.innerHTML = `<div class="big">🏴</div><h2>${T('won', B.t)}</h2><p>${T('survivors', { n: B.me, st })}${B.hinted ? T('hintCap') : ''}</p><div class="sold" id="survivors"></div><div class="battle-review"></div>${all ? `<h2>${T('campaignDone')}</h2>` : ''}<button class="btn" id="bk">${T('back')}</button>`;
    if (B.scene) e.querySelector('.big').replaceWith(victorySeal(B.t));
    soldiers($('survivors'), B.me, HITS);
  } else {
    beep([300, 220, 150], .2, 'sawtooth');
    let counter = '';
    if (B.origin !== null) { conq.delete(B.origin); saveNow(); counter = `<p class="counter">⚔️ ${T('retaken', G.N[B.origin])}</p>`; }
    e.innerHTML = `<div class="big">💀</div><h2>${T('lost')}</h2><p>${T('resists', B.t)}</p>${counter}<div class="battle-review"></div><button class="btn" id="bk">${T('back')}</button>`;
  }
  closeBattle();
}
function finDuel(win) {
  const d = duel(), me = d.turn;
  duelResolve(G, d, B.i, win); persist();
  conq = new Set(d.sides[d.turn]);
  beep(win ? [523, 659, 784, 1046] : [300, 220, 150], .16, win ? 'square' : 'sawtooth');
  const counter = !win && B.origin !== null ? `<p class="counter">⚔️ ${T('duelRetaken', { army: armyName(1 - me), name: G.N[B.origin].name })}</p>` : '';
  const next = d.winner === null ? `<h2>${T('pass', { army: armyName(d.turn) })}</h2>` : `<h2>🏆 ${T('wins', { army: armyName(d.winner) })}</h2>`;
  $('end').innerHTML = `<div class="big">${win ? '🏴' : '💀'}</div><h2>${T(win ? 'duelWon' : 'duelLost', { army: armyName(me), name: B.t.name })}</h2>${counter}<div class="battle-review"></div>${next}<button class="btn" id="bk">${T('back')}</button>`;
  closeBattle();
}
function closeBattle() {
  const e = $('end');
  renderReview(e.querySelector('.battle-review'), B.fails);
  $('bk').onclick = () => {
    $('battle').style.display = 'none';
    draw();
    if (!$('expeditionReport').hidden) $('expeditionReport').click();
  };
}
showMenu();
if (location.hash === '#expedicion') start(expedition);
else if (location.hash.slice(1) in DATA) start(DATA[location.hash.slice(1)]);
