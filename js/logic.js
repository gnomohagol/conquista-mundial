// Lógica pura (sin DOM): grafo de fronteras y generación de preguntas.
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dist = (a, b) => Math.hypot((a.lon - b.lon) * 0.7, a.lat - b.lat);

// Todos los nodos de una campaña (incluye el origen fijo, si lo hay)
function nodos(scn) { return scn.home ? [scn.home, ...scn.territorios] : scn.territorios; }

// Fronteras estilo Risk: vecinos cercanos + los 2 más próximos + conexión de todo el mapa
function grafo(scn) {
  const N = nodos(scn), E = new Set();
  const add = (i, j) => { if (i !== j) E.add(Math.min(i, j) + '-' + Math.max(i, j)); };
  N.forEach((a, i) => {
    const d = N.map((b, j) => [dist(a, b), j]).filter(x => x[1] !== i).sort((x, y) => x[0] - y[0]);
    d.slice(0, 2).forEach(x => add(i, x[1]));
    d.filter(x => x[0] <= scn.reach).forEach(x => add(i, x[1]));
  });
  // unir componentes sueltas
  const comp = N.map((_, i) => i);
  const find = (i) => comp[i] === i ? i : (comp[i] = find(comp[i]));
  E.forEach(e => { const [i, j] = e.split('-').map(Number); comp[find(i)] = find(j); });
  for (;;) {
    let best = null;
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++)
      if (find(i) !== find(j)) { const d = dist(N[i], N[j]); if (!best || d < best[0]) best = [d, i, j]; }
    if (!best) break;
    add(best[1], best[2]); comp[find(best[1])] = find(best[2]);
  }
  const adj = N.map(() => []);
  E.forEach(e => { const [i, j] = e.split('-').map(Number); adj[i].push(j); adj[j].push(i); });
  return { N, adj, edges: [...E].map(e => e.split('-').map(Number)) };
}

function atacables(g, conq) { // índices de nodos no conquistados con frontera con un conquistado
  const out = new Set();
  conq.forEach(i => g.adj[i].forEach(j => { if (!conq.has(j)) out.add(j); }));
  return out;
}

function distractores(valor, pool, n = 3) {
  const uniq = [...new Set(pool.filter(v => v != null && v !== valor))];
  return shuffle(uniq).slice(0, n);
}
function mk(texto, correcta, falsas, extra = {}) {
  const opts = shuffle([correcta, ...falsas]);
  return { t: texto, opts, ans: opts.indexOf(correcta), ...extra };
}

const GENERATED = {
  es: { flag: '¿Cuál es la bandera de {name}?', border: '¿Cuál de estos países tiene frontera con {name}?', map: 'Señala {name} en el mapa' },
  en: { flag: 'Which is the flag of {name}?', border: 'Which of these countries borders {name}?', map: 'Find {name} on the map' }
};
// fronteras discutidas: no se usan como respuesta «falsa»
const DISPUTED = [['RS', 'AL']];

// posición en el mapa (mismas cuentas que tools/gen_geo.py: 1000 unidades de ancho)
function proyectar(scn, n) {
  const [lo0, lo1] = scn.vista.lon, [la0, la1] = scn.vista.lat, W = 1000, H = W * ((la1 - la0) / ((lo1 - lo0) * 0.7));
  return { x: 30 + (n.lon - lo0) / (lo1 - lo0) * (W - 60), y: 30 + (la1 - n.lat) / (la1 - la0) * (H - 60), W, H };
}

// «¿cuál tiene frontera con…?»: una vecina y tres países cercanos que no lo son
function preguntaFrontera(scn, t, borders, texto) {
  const vecinos = new Set(borders.filter(b => b.includes(t.id)).map(([a, b]) => a === t.id ? b : a));
  const correctos = scn.territorios.filter(x => vecinos.has(x.id));
  if (!correctos.length) return null;
  const falsos = scn.territorios.filter(x => x !== t && !vecinos.has(x.id) &&
    !DISPUTED.some(d => d.includes(t.id) && d.includes(x.id))).sort((a, b) => dist(a, t) - dist(b, t)).slice(0, 8);
  return mk(texto, shuffle(correctos)[0].name, shuffle(falsos).slice(0, 3).map(x => x.name));
}

// «señálalo en el mapa»: cuatro marcas separadas entre sí, la del territorio y tres cercanas
function preguntaMapa(scn, t, texto) {
  const cerca = nodos(scn).filter(x => x.id !== t.id).sort((a, b) => dist(a, t) - dist(b, t));
  const marcas = [t];
  for (const n of shuffle(cerca.slice(0, 9)).concat(cerca.slice(9))) {
    const p = proyectar(scn, n);
    if (marcas.every(m => { const q = proyectar(scn, m); return Math.hypot(p.x - q.x, p.y - q.y) >= 55; })) marcas.push(n);
    if (marcas.length === 4) break;
  }
  if (marcas.length < 4) return null;
  const orden = shuffle(marcas);
  return { t: texto, map: orden.map(n => n.id), opts: orden.map(n => n.name), ans: orden.indexOf(t) };
}

// Último territorio controlado que conecta con el objetivo.
function origenRuta(g, conq, i) {
  return [...conq].findLast(j => g.adj[i].includes(j)) ?? null;
}

function origenAtaque(g, conq, i) {
  const origen = origenRuta(g, conq, i);
  return origen === conq.values().next().value ? null : origen;
}

// ---------- duelo para dos ----------
// d = { sides: [[azul…], [rojo…]], turn: 0|1, winner }; el primer territorio de cada lado es su capital.
const duelNew = (scn) => ({ sides: scn.home ? [[0], []] : [[], []], turn: scn.home ? 1 : 0, winner: null });
const duelGoal = (g) => Math.min(8, Math.floor(g.N.length / 2) + 1);
// la capital del rival no se puede atacar
function duelTargets(g, d) {
  const rivalHome = d.sides[1 - d.turn][0];
  return new Set([...atacables(g, new Set(d.sides[d.turn]))].filter(i => i !== rivalHome));
}
// solo hay contraataque al atacar al rival (contra un neutral se pierde el turno)
function duelRisk(g, d, i) {
  return d.sides[1 - d.turn].includes(i) ? origenAtaque(g, new Set(d.sides[d.turn]), i) : null;
}
function duelChoose(d, i) {
  d.sides[d.turn].push(i);
  d.turn = d.sides[1 - d.turn].length ? 0 : 1 - d.turn;
}
function duelResolve(g, d, i, win) {
  const me = d.turn, other = 1 - me, risk = duelRisk(g, d, i);
  if (win) {
    d.sides[other] = d.sides[other].filter(j => j !== i);
    d.sides[me].push(i);
  } else if (risk !== null) {
    d.sides[me] = d.sides[me].filter(j => j !== risk);
    d.sides[other].push(risk);
  }
  const winner = [me, other].find(p => d.sides[p].length >= duelGoal(g));
  if (winner !== undefined) { d.winner = winner; return; }
  d.turn = other;
  if (!duelTargets(g, d).size) d.turn = me;   // sin objetivos: se salta el turno
}

// Todas las preguntas posibles de un territorio
function preguntas(scn, t, borders = []) {
  const otros = scn.territorios.filter(x => x !== t);
  const qs = [];
  for (const c of scn.campos) {
    if (t[c.k] == null || (scn.obvias?.[t.id] || []).includes(c.k)) continue;
    const pool = otros.map(x => x[c.k]).concat((scn.extras || {})[c.k] || []);
    const f = distractores(t[c.k], pool);
    if (f.length < 3) continue;
    const txt = ((scn['t_' + c.k] || {})[t.name]) || c.t.replace('{name}', t.name);
    qs.push(mk(txt, t[c.k], f, { k: c.k }));
  }
  const texto = GENERATED[scn.language] || GENERATED.es;
  const pon = k => texto[k].replace('{name}', t.name);
  if (scn.flags) {
    qs.push(mk(pon('flag'), t.icon, distractores(t.icon, otros.map(x => x.icon)), { flags: true, k: 'flag' }));
    const frontera = preguntaFrontera(scn, t, borders, pon('border'));
    if (frontera) qs.push({ ...frontera, k: 'border' });
  }
  const mapa = preguntaMapa(scn, t, pon('map'));
  if (mapa) qs.push({ ...mapa, k: 'map' });
  (t.facts || []).forEach(([q, a, w, topic], n) => {
    qs.push(mk(q, a, distractores(a, w), { k: 'f' + n, topic }));
  });
  // id estable e independiente del idioma (los datos curiosos van por posición: añadir al final)
  return qs.map(q => ({ ...q, id: t.id + ':' + q.k }));
}

// reconstruye en el idioma activo una pregunta guardada por su id
function preguntaPorId(scn, id, borders) {
  const t = scn.territorios.find(x => id.startsWith(x.id + ':'));
  return t ? preguntas(scn, t, borders).find(q => q.id === id) : undefined;
}

// Preguntas nuevas primero; después, las que llevan más tiempo sin aparecer.
// Dentro de cada grupo, se retrasa una segunda pregunta que pide el mismo dato.
function mazo(scn, t, borders, history = [], answered = []) {
  const age = new Map(history.map((id, i) => [id, i]));
  const deck = shuffle(preguntas(scn, t, borders));
  const recentFacts = new Set();
  const keys = q => [q.topic, q.flags || q.map ? undefined : q.opts[q.ans]].filter(Boolean);
  for (const q of deck) if (answered.includes(q.id)) keys(q).forEach(key => recentFacts.add(key));
  const fresh = deck.filter(q => !age.has(q.id));
  const seen = deck.filter(q => age.has(q.id)).sort((a, b) => age.get(a.id) - age.get(b.id));
  const ordered = [];
  for (const tier of [fresh, seen]) {
    const deferred = [];
    for (const q of tier) {
      if (answered.includes(q.id)) continue;
      const facts = keys(q);
      if (facts.some(key => recentFacts.has(key))) deferred.push(q);
      else {
        facts.forEach(key => recentFacts.add(key));
        ordered.push(q);
      }
    }
    ordered.push(...deferred);
  }
  return ordered;
}

if (typeof module !== 'undefined') module.exports = { shuffle, dist, nodos, grafo, atacables, preguntas, preguntaPorId, mazo, proyectar, origenAtaque, origenRuta, duelNew, duelGoal, duelTargets, duelRisk, duelChoose, duelResolve };
