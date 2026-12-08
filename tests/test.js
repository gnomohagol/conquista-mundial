// node tests/test.js  -> comprueba datos, grafo y preguntas de todas las campañas
const fs = require('fs'), path = require('path');
const src = ["data.js", "geo.js", "en.js", "logic.js"].map(f => fs.readFileSync(path.join(__dirname, '../js', f), 'utf8').replace(/if \(typeof module[^\n]*\n?/g, '')).join('\n');
const { DATA, GEO, grafo, atacables, preguntas, preguntaPorId, mazo, origenAtaque, traducirDatos } = new Function(src + '\nreturn {DATA,GEO,grafo,atacables,preguntas,preguntaPorId,mazo,origenAtaque,traducirDatos};')();
let errores = 0; const err = (m) => { errores++; console.log('ERROR', m); };
for (const scn of Object.values(DATA)) {
  const g = grafo(scn);
  // conexo
  const seen = new Set([0]), st = [0]; while (st.length) for (const j of g.adj[st.pop()]) if (!seen.has(j)) { seen.add(j); st.push(j); }
  if (seen.size !== g.N.length) err(scn.id + ' grafo no conexo');
  const ini = scn.home ? 0 : 0; if (!atacables(g, new Set([ini])).size) err(scn.id + ' sin atacables');
  let min = 99, tot = 0;
  for (const t of scn.territorios) {
    const qs = preguntas(scn, t, GEO[scn.id].borders); min = Math.min(min, qs.length); tot += qs.length;
    if (qs.length < 5) err(`${scn.id}/${t.name} solo ${qs.length} preguntas`);
    for (const q of qs) {
      if (new Set(q.opts).size !== 4) err(`${scn.id}/${t.name} opciones repetidas: ${q.t}`);
      if (q.opts[q.ans] == null) err(`${scn.id}/${t.name} sin correcta: ${q.t}`);
    }
  }
  console.log(`${scn.id}: ${scn.territorios.length} territorios, ${g.edges.length} fronteras, mín ${min} preguntas, total ${tot}`);
}
// versión en inglés: nada sin traducir y preguntas válidas
const missing = new Set(), EN = traducirDatos(DATA, missing);
missing.forEach(m => err('sin traducir: ' + m));
for (const scn of Object.values(EN)) for (const t of scn.territorios) {
  const qs = preguntas(scn, t, GEO[scn.id].borders), es = preguntas(DATA[scn.id], DATA[scn.id].territorios.find(x => x.id === t.id), GEO[scn.id].borders);
  if (qs.length !== es.length) err(`en ${scn.id}/${t.name}: ${qs.length} preguntas frente a ${es.length} en español`);
  for (const q of qs) if (new Set(q.opts).size !== 4) err(`en ${scn.id}/${t.name} opciones repetidas: ${q.t}`);
}
const portugal = EN.europa.territorios.find(t => t.id === 'PT');
const prompts = preguntas(EN.europa, portugal, GEO.europa.borders).map(q => q.t);
for (const prompt of ['Which is the flag of Portugal?', 'Which of these countries borders Portugal?', 'Find Portugal on the map']) {
  if (!prompts.includes(prompt)) err('Falta pregunta generada en inglés: ' + prompt);
}
console.log('inglés comprobado');
// las banderas solo caen sobre su país si la vista del juego es la misma con la que se generó el mapa
const gen = fs.readFileSync(path.join(__dirname, '../tools/gen_geo.py'), 'utf8');
for (const scn of Object.values(DATA)) {
  const m = gen.match(new RegExp(`'${scn.id}': \\(\\{'lon':\\[([^\\]]+)\\],'lat':\\[([^\\]]+)\\]`));
  if (!m || m[1] !== String(scn.vista.lon) || m[2] !== String(scn.vista.lat)) err(scn.id + ': la vista no coincide con tools/gen_geo.py');
}
// ninguna respuesta escrita se puede deducir del nombre del territorio (si se añaden datos, apuntarlos en `obvias`)
const words = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z]+/).filter(w => w.length > 2 && !['del', 'los', 'las'].includes(w));
for (const scn of Object.values(DATA)) for (const t of scn.territorios) for (let k = 0; k < 20; k++) {
  const qs = preguntas(scn, t, GEO[scn.id].borders);
  for (const q of qs) {
    if (q.map) {
      if (q.opts[q.ans] !== t.name || q.map[q.ans] !== t.id) err(`${t.name}: pregunta de mapa mal formada`);
    } else if (q.t.startsWith('¿Cuál de estos países tiene frontera')) {
      const b = GEO[scn.id].borders, es = n => b.some(p => p.includes(t.id) && p.includes(scn.territorios.find(x => x.name === n).id));
      if (!q.opts.every((o, i) => es(o) === (i === q.ans))) err(`${t.name}: fronteras mal: ${q.opts}`);
    } else if (!q.flags && words(q.opts[q.ans]).some(a => words(t.name).some(w => a.slice(0, 4) === w.slice(0, 4)))) {
      err(`${scn.id}/${t.name} se delata: ${q.t} -> ${q.opts[q.ans]}`); k = 20;
    }
  }

}
// ids de pregunta: únicos, iguales en los dos idiomas y recuperables
for (const scn of Object.values(DATA)) for (const t of scn.territorios) {
  const b = GEO[scn.id].borders, ids = preguntas(scn, t, b).map(q => q.id);
  const en = preguntas(EN[scn.id], EN[scn.id].territorios.find(x => x.id === t.id), b).map(q => q.id);
  if (new Set(ids).size !== ids.length || String(ids) !== String(en)) err(t.name + ': ids repetidos o distintos en inglés');
  if (!ids.every(id => preguntaPorId(EN[scn.id], id, b)?.id === id)) err(t.name + ': pregunta no recuperable por id');
}
// contraataque: se arriesga el último vecino conquistado, nunca el de partida
const g0 = { adj: [[1, 2], [0, 2], [0, 1]] };
if (origenAtaque(g0, new Set([0]), 2) !== null || origenAtaque(g0, new Set([0, 1]), 2) !== 1 || origenAtaque(g0, new Set([1, 0]), 2) !== 0) err('origenAtaque');
for (const name of ['Hispania', 'Galia', 'Britania', 'Germania', 'Dacia']) {
  const t = DATA.roma.territorios.find(t => t.id === name);
  const borders = GEO.roma.borders;
  const history = [];
  const bank = preguntas(DATA.roma, t, borders);
  if (bank.length < 12 || bank.length > 15) err(name + ': tamaño del banco');
  for (let attempt = 0; attempt < 3; attempt++) {
    const ids = mazo(DATA.roma, t, borders, history).slice(0, 4).map(q => q.id);
    if (ids.length !== 4 || ids.some(id => history.includes(id))) err(name + ': repetición antes de agotar nuevas');
    history.push(...ids);
  }
  const answered = history.slice(-2);
  if (mazo(DATA.roma, t, borders, history, answered).some(q => answered.includes(q.id))) err(name + ': preguntas respondidas al retomar');
}
console.log(errores ? errores + ' errores' : 'TODO OK'); process.exit(errores ? 1 : 0);
