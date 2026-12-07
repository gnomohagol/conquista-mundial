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

const EUROPE_QUESTIONS = {
  es: ['¿Cuál es la bandera de {name}?', '¿De qué país es esta bandera?', '{capital} es la capital de…'],
  en: ['Which is the flag of {name}?', 'Which country does this flag belong to?', '{capital} is the capital of…']
};

// Todas las preguntas posibles de un territorio
function preguntas(scn, t) {
  const otros = scn.territorios.filter(x => x !== t);
  const qs = [];
  for (const c of scn.campos) {
    if (t[c.k] == null) continue;
    const pool = otros.map(x => x[c.k]).concat((scn.extras || {})[c.k] || []);
    const f = distractores(t[c.k], pool);
    if (f.length < 3) continue;
    const txt = ((scn['t_' + c.k] || {})[t.name]) || c.t.replace('{name}', t.name);
    qs.push(mk(txt, t[c.k], f));
  }
  if (scn.flags) {
    const fl = distractores(t.icon, otros.map(x => x.icon));
    const [flagOf, countryOf, capitalOf] = EUROPE_QUESTIONS[scn.language] || EUROPE_QUESTIONS.es;
    qs.push(mk(flagOf.replace('{name}', t.name), t.icon, fl, { flags: true }));
    qs.push(mk(countryOf, t.name, distractores(t.name, otros.map(x => x.name)), { big: t.icon }));
    qs.push(mk(capitalOf.replace('{capital}', t.cap), t.name, distractores(t.name, otros.map(x => x.name))));
  }
  for (const [q, a, w] of t.facts || []) qs.push(mk(q, a, w));
  return qs;
}

// Batalla: sacar n preguntas distintas, mezclando tipos
function mazo(scn, t) { return shuffle(preguntas(scn, t)); }

if (typeof module !== 'undefined') module.exports = { shuffle, dist, nodos, grafo, atacables, preguntas, mazo };
