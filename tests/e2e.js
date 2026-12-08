// Prueba de extremo a extremo: empieza en España, ataca un vecino acertando siempre y comprueba la conquista
(async () => {
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  start(DATA.europa);
  const en = LANG === 'en';
  expectState();
  function expectState() {
    if (!$('langScreen').hidden || document.documentElement.lang !== LANG) throw new Error('No se restauró el idioma guardado');
    if (FR.azul.length !== 0 || FR.rojo.length !== 0) throw new Error('Se cargaron fotogramas antes del combate');
  }
  if (en) $('bFast').click();
  const buttons = () => [...$('aBody').querySelectorAll('button[data-i]')];
  const expect = (condition, message) => { if (!condition) throw new Error(message); };
  expect(buttons().length === G.N.length, 'Faltan países de origen en la lista');
  $('aBody').querySelector('[data-i="0"]').click();
  const attackable = atacables(G, conq);
  expect(buttons().length === attackable.size && buttons().every(b => attackable.has(Number(b.dataset.i))),
    'La lista no coincide con los territorios atacables');
  const first = [...attackable][0];
  const target = $('aBody').querySelector(`[data-i="${first}"]`);
  expect(target.querySelector('.route-source').textContent.includes(en ? 'Spain (land)' : 'España (tierra)'), 'Falta el origen terrestre');
  target.focus();
  expect($('svg').querySelector(`.node.highlight[data-i="${first}"]`), 'El foco no resalta el nodo');
  target.click();
  await wait(50);
  expect($('meUnits').textContent === (en ? '3 / 3 standing' : '3 / 3 en pie') && $('meS').children.length === 3, 'Faltan las fichas del ejército');
  $('hint').click();
  expect($('opts').querySelectorAll('.gone').length === 2 && B.hinted, 'La pista no descarta 2 opciones');
  expect(FR.azul.length === (en ? 1 : 30), 'Carga de fotogramas incorrecta para el modo activo');
  const wrong = [...$('opts').children].findIndex((button, i) => i !== B.q.ans && !button.disabled);
  answer(wrong);
  await wait(3000);
  expect($('msg').querySelector('button'), 'Tras fallar debe haber botón Continuar');
  $('msg').querySelector('button').click(); await wait(100);
  expect(B.me === 2 && B.fails.length === 1, 'Fallo no registrado');
  for (let k = 0; k < 3; k++) { B.q && answer(B.q.ans); await wait(3000); }
  expect(conq.has(first) && $('end').style.display === 'block', 'No se completó el combate');
  expect($('end').innerText.includes(en ? 'To review' : 'Para repasar') && save.europa.stars === 2, 'Falta repaso o tope de 2 estrellas');
  expect($('survivors').querySelectorAll('span:not(.dead)').length === 2, 'Faltan supervivientes en el resumen');
  $('bk').click();
  expect(!buttons().some(button => Number(button.dataset.i) === first), 'El territorio conquistado sigue listado');
  start(DATA.europa);
  $('albumButton').click();
  const portugal = [...$('albumCards').children].find(card => card.querySelector('h3').textContent.includes('Portugal'));
  expect($('album').open && portugal && portugal.querySelector('svg path') &&
    portugal.querySelector('p').textContent.includes(en ? 'Lisbon' : 'Lisboa'), 'Falta la ficha de Portugal en el álbum guardado');
  $('album').close();
  document.title = 'RESULT lang=' + LANG + ' conq=' + conq.size + ' endVisible=' + ($('end').style.display) + ' text=' + $('end').innerText.slice(0, 40).replace(/\n/g, ' ');
  if (en) {
    start(DATA.roma);
    for (const id of ['Galia', 'Hispania']) {
      const index = G.N.findIndex(territory => territory.id === id);
      $('aBody').querySelector(`[data-i="${index}"]`).click();
      expect($('battle').dataset.scene === id.toLowerCase(), 'Estilo aplicado al territorio incorrecto');
      expect($('enImg').src.endsWith(id === 'Galia' ? 'galia-auxiliar.webp' : 'legionarios/rojo/00.webp'), 'Rival de otra región');
      for (let shot = 0; shot < 3; shot++) await answer(B.q.ans);
      expect(conq.has(index), 'No se guardó la conquista de ' + id);
      expect($('end').querySelector('.victory-seal'), 'Sello de victoria incorrecto');
      $('bk').click();
    }
    start(DATA.roma);
    $('albumButton').click();
    expect([...$('albumCards').querySelectorAll('.victory-seal')].some(seal => seal.textContent === 'Hispania conquered'), 'Falta el sello en el álbum guardado');
    $('album').close();
    document.title += ' hispania=ok';
  }
  // contraataque: perder un ataque lanzado desde Canadá hace que el enemigo lo recupere
  const idx = id => G.N.findIndex(n => n.id === id);
  start(DATA.britanico);
  const canada = idx('Canadá');
  save.britanico = { conq: [0, canada], stars: 3 }; start(DATA.britanico);
  const far = [...atacables(G, conq)].find(i => origenAtaque(G, conq, i) === canada);
  expect(far !== undefined, 'Ningún objetivo se ataca desde Canadá');
  expect($('aBody').querySelector(`[data-i="${far}"] .risk`), 'La lista no avisa del riesgo');
  $('aBody').querySelector(`[data-i="${far}"]`).focus();
  const riskEdge = [canada, far].sort((a, b) => a - b).join('-');
  expect($('svg').querySelector(`[data-edge="${riskEdge}"].route-preview`) &&
    $('svg').querySelector(`.node.at-risk[data-i="${canada}"]`), 'No se resalta la ruta con riesgo');
  clickNode(far);
  expect(B.origin === canada && !$('enN').textContent.includes(G.N[far].icon), 'Origen o bandera del marcador incorrectos');
  // pregunta de mapa: cuatro marcas sin nombre
  B.n = B.deck.findIndex(q => q.map); nextQ();
  expect($('qarea').classList.contains('map') && $('opts').children.length === 4 && $('qmap').querySelectorAll('.qreg').length > 4 &&
    [...$('opts').children].map(b => b.textContent).join('') === 'ABCD', 'No se dibuja la pregunta de mapa');
  for (let k = 0; k < 3; k++) {
    answer((B.q.ans + 1) % 4); await wait(3000);
    $('msg').querySelector('button').click(); await wait(100);
  }
  expect(!conq.has(canada) && conq.has(0) && !save.britanico.conq.includes(canada) && save.britanico.stars === 3, 'El contraataque no recupera Canadá');
  expect($('end').querySelector('.counter'), 'Falta el aviso de contraataque');
  expect($('end').querySelector('.review-map .review-pin'), 'Falta la solución visual tras perder');
  $('bk').click();
  document.title += ' contraataque=ok';
  const originalRome = JSON.stringify(save.roma);
  start(expedition);
  fastButton.setAttribute('aria-pressed', 'true');
  for (const id of ['Galia', 'Hispania', 'Britania', 'Germania', 'Dacia']) {
    const target = idx(id);
    const button = $('aBody').querySelector(`[data-i="${target}"]`);
    expect(button, 'El recorrido de la expedición está bloqueado: ' + id);
    button.focus();
    if (id === 'Galia') {
      expect($('svg').querySelector('.route-preview') && !$('svg').querySelector('.node.at-risk'),
        'Falta la ruta desde el origen protegido');
    }
    button.click();
    if (id === 'Britania') {
      expect($('battle').dataset.scene === 'britania' && $('enImg').src.endsWith('britania-auxiliar.webp'), 'Falta el arte de Britania');
      B.n = B.deck.findIndex(q => q.map); nextQ();
      const miss = answer((B.q.ans + 1) % 4);
      await wait(50);
      $('msg').querySelector('button').click();
      await miss;
    }
    for (let shot = 0; shot < 3; shot++) await answer(B.q.ans);
    if (id === 'Britania') expect($('end').querySelector('.review-map .review-pin'), 'Falta la solución visual tras ganar');
    $('bk').click();
  }
  expect($('expeditionDialog').open && $('expeditionSummary').querySelectorAll('.victory-seal').length === 5 &&
    $('expeditionSummary').querySelector('.review-pin'), 'Resumen incompleto de la expedición');
  expect(JSON.stringify(save.roma) === originalRome && save.expedicion.conq.length === 6,
    'La expedición alteró la campaña romana larga');
  document.title += ' expedicion=ok';
  $('expeditionDialog').close();

  // un combate a medias se retoma con las mismas vidas y la misma pregunta
  const key = k => document.dispatchEvent(new KeyboardEvent('keydown', { key: k }));
  delete save.britanico; start(DATA.britanico);
  const goal = [...atacables(G, conq)][0];
  clickNode(goal);
  key(String((B.q.ans + 1) % 4 + 1));
  await wait(50);
  expect(B.fails.length === 1 && save.britanico.battle.me === 2 && save.britanico.fails.length === 1, 'La tecla no responde o no se guarda al instante');
  $('bMenu').click(); start(DATA.britanico);
  expect($('battle').style.display === 'block' && B.i === goal && B.me === 2, 'Salir al menú esquiva el combate');
  const asked = B.q.id;
  save = JSON.parse(localStorage.getItem('cm_save_v1')); start(DATA.britanico);   // como al recargar
  expect(B.q.id === asked && B.me === 2, 'Al recargar cambia la pregunta');
  for (let shot = 0; shot < 3; shot++) await answer(B.q.ans);
  expect(!save.britanico.battle && conq.has(goal), 'El combate retomado no se cierra');
  $('bk').click();
  // práctica: acertar quita el fallo sin tocar estrellas ni conquistas
  const before = JSON.stringify([save.britanico.stars, save.britanico.conq]);
  expect(!$('practiceButton').hidden && $('practiceButton').textContent.includes('(1)'), 'Falta el botón de práctica');
  $('practiceButton').click();
  expect($('battle').classList.contains('practice') && getComputedStyle($('arena')).display === 'none', 'La práctica no oculta la arena');
  key(String(B.q.ans + 1));
  await wait(50);
  $('msg').querySelector('button').click(); await wait(50);
  expect($('end').style.display === 'block' && save.britanico.fails.length === 0 &&
    JSON.stringify([save.britanico.stars, save.britanico.conq]) === before, 'La práctica no limpia el fallo o altera la partida');
  $('bk').click();
  expect($('practiceButton').hidden, 'El botón sigue sin fallos');
  // fallos guardados por la versión anterior (textos) pasan a ids
  const old = preguntas(scn, scn.territorios[0], geography().borders)[0];
  save.britanico.reviews = { [LANG]: [{ t: old.t, opts: old.opts, ans: old.ans }] }; draw();
  expect(save.britanico.fails[0] === old.id && !save.britanico.reviews[LANG], 'No se migran los fallos antiguos');
  document.title += ' practica=ok';
  // duelo: elección de capitales, turnos, contraataque y victoria, sin tocar las partidas en solitario
  const solo = JSON.stringify([save.europa, save.britanico]);
  const play = async hit => {
    for (let shot = 0; shot < 3; shot++) {
      const done = answer(hit ? B.q.ans : (B.q.ans + 1) % 4);
      if (!hit) { await wait(50); $('msg').querySelector('button').click(); }
      await done;
    }
    $('bk').click();
  };
  $('bMenu').click(); document.querySelector('[data-mode="duel"]').click();
  expect($('camps').children.length === 5 && $('how').textContent === T('howDuel'), 'El menú no cambia a duelo');
  $('camps').querySelector('.btn').click();
  const es = idx('ES'), pt = [...G.adj[es]][0];
  clickNode(es); expect(duel().turn === 1 && conq.size === 0, 'No elige el segundo jugador');
  clickNode(es); expect(duel().sides[1].length === 0, 'Dos jugadores en la misma capital');
  const far2 = G.N.findIndex((_, i) => i !== es && !G.adj[es].includes(i));
  clickNode(far2); expect(duel().turn === 0 && conq.has(es), 'No empieza el azul');
  clickNode(pt); await play(true);
  expect(duel().turn === 1 && duel().sides[0].includes(pt), 'La conquista no pasa el turno');
  clickNode([...targets()][0]);
  expect($('battle').classList.contains('red-turn') && $('enF') && $('meImg').src.includes('/rojo/'), 'El rojo no ataca con su legionario');
  await play(false);
  expect(duel().turn === 0 && duel().sides[1].length === 1, 'Fallar contra un neutral debe costar solo el turno');
  // el rojo recupera con contraataque y no puede atacar la capital azul
  save[scn.id].duel = { sides: [[es, pt], [far2, G.adj[pt].find(i => i !== es)]], turn: 0, winner: null }; start(scn);
  const rivalLand = duel().sides[1][1];
  clickNode(rivalLand); expect(B.origin === pt && $('battle').classList.contains('vs-rival'), 'Falta el riesgo contra el rival');
  await play(false);
  expect(duel().sides[1].includes(pt) && !duel().sides[0].includes(pt) && !targets().has(es), 'Contraataque o capital protegida incorrectos');
  // victoria al llegar a la meta
  const spare = G.N.map((_, i) => i).filter(i => i !== es && i !== far2 && !G.adj[es].includes(i)).slice(0, duelGoal(G) - 2);
  save[scn.id].duel = { sides: [[es, ...spare], [far2]], turn: 0, winner: null }; start(scn);
  clickNode([...targets()][0]); await play(true);
  expect(duel().winner === 0 && targets().size === 0 && $('aBody').textContent.includes('🏆'), 'No se declara ganador');
  expect(JSON.stringify([save.europa, save.britanico]) === solo, 'El duelo alteró las partidas en solitario');
  $('bMenu').click(); document.querySelector('[data-mode="solo"]').click();
  document.title += ' duelo=ok';
  start(DATA.espanol);
  fastButton.setAttribute('aria-pressed', 'true');
  clickNode(idx('Portugal'));
  expect($('meImg').src.includes('/conquista/espanol/') && $('enImg').src.includes('/conquista/espanol/'),
    'Faltan las figuras del Imperio español fuera de América');
  expect($('battle').dataset.scene === 'espanol' && getComputedStyle($('arena')).backgroundImage.includes('espanol-costa'), 'Falta el paisaje del Imperio español');
  const token = () => getComputedStyle($('enS').children[0]).backgroundImage;
  expect(!$('battle').classList.contains('vs-rival') && token().includes('espanol-ficha'), 'Ficha del defensor equivocada en solitario');
  for (let shot = 0; shot < 3; shot++) await answer(B.q.ans);
  $('bk').click();
  fastButton.setAttribute('aria-pressed', 'false');
  clickNode(idx('Cuba'));
  expect($('meImg').src.includes('/conquista/espanol/') && $('enImg').src.includes('/conquista/americano/'),
    'No se muestran los dos vídeos de conquista en América');
  expect(!$('battle').classList.contains('vs-rival') && token().includes('americano-ficha'), 'Ficha americana equivocada');
  expect(FR.espanol.length === 30 && FR.americano.length === 30, 'Faltan fotogramas de conquista');
  await answer(B.q.ans);
  expect(B.en === 2, 'No se resolvió el ataque animado del soldado español');
  const missed = answer((B.q.ans + 1) % 4);
  await wait(2300);
  $('msg').querySelector('button').click();
  await missed;
  expect(B.me === 2 && !$('arena').querySelector('.pilum'), 'No se resolvió el contraataque animado');
  document.title += ' conquista=ok';
  document.body.setAttribute('data-r', document.title);
})().catch(error => document.body.setAttribute('data-r', 'FAIL ' + error.stack.split('\n').slice(0,3).join(' | ')));
