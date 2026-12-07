// node tests/test.js  -> comprueba datos, grafo y preguntas de todas las campañas
const fs = require('fs'), path = require('path');
const src = ["data.js", "en.js", "logic.js"].map(f => fs.readFileSync(path.join(__dirname, '../js', f), 'utf8').replace(/if \(typeof module[^\n]*\n?/g, '')).join('\n');
const { DATA, grafo, atacables, preguntas, traducirDatos } = new Function(src + '\nreturn {DATA,grafo,atacables,preguntas,traducirDatos};')();
let errores = 0; const err = (m) => { errores++; console.log('ERROR', m); };
for (const scn of Object.values(DATA)) {
  const g = grafo(scn);
  // conexo
  const seen = new Set([0]), st = [0]; while (st.length) for (const j of g.adj[st.pop()]) if (!seen.has(j)) { seen.add(j); st.push(j); }
  if (seen.size !== g.N.length) err(scn.id + ' grafo no conexo');
  const ini = scn.home ? 0 : 0; if (!atacables(g, new Set([ini])).size) err(scn.id + ' sin atacables');
  let min = 99, tot = 0;
  for (const t of scn.territorios) {
    const qs = preguntas(scn, t); min = Math.min(min, qs.length); tot += qs.length;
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
  const qs = preguntas(scn, t), es = preguntas(DATA[scn.id], DATA[scn.id].territorios.find(x => x.id === t.id));
  if (qs.length !== es.length) err(`en ${scn.id}/${t.name}: ${qs.length} preguntas frente a ${es.length} en español`);
  for (const q of qs) if (new Set(q.opts).size !== 4) err(`en ${scn.id}/${t.name} opciones repetidas: ${q.t}`);
}
const portugal = EN.europa.territorios.find(t => t.id === 'PT');
const prompts = preguntas(EN.europa, portugal).map(q => q.t);
for (const prompt of ['Which is the flag of Portugal?', 'Which country does this flag belong to?', 'Lisbon is the capital of…']) {
  if (!prompts.includes(prompt)) err('Falta pregunta generada en inglés: ' + prompt);
}
console.log('inglés comprobado');
// las banderas solo caen sobre su país si la vista del juego es la misma con la que se generó el mapa
const gen = fs.readFileSync(path.join(__dirname, '../tools/gen_geo.py'), 'utf8');
for (const scn of Object.values(DATA)) {
  const m = gen.match(new RegExp(`'${scn.id}': \\(\\{'lon':\\[([^\\]]+)\\],'lat':\\[([^\\]]+)\\]`));
  if (!m || m[1] !== String(scn.vista.lon) || m[2] !== String(scn.vista.lat)) err(scn.id + ': la vista no coincide con tools/gen_geo.py');
}
console.log(errores ? errores + ' errores' : 'TODO OK'); process.exit(errores ? 1 : 0);
