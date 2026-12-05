// Prueba de extremo a extremo: empieza en España, ataca un vecino acertando siempre y comprueba la conquista
(async () => {
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  localStorage.clear(); start(DATA.europa);
  const buttons = () => [...$('aBody').querySelectorAll('button[data-i]')];
  const expect = (condition, message) => { if (!condition) throw new Error(message); };
  expect(buttons().length === G.N.length, 'Faltan países de origen en la lista');
  $('aBody').querySelector('[data-i="0"]').click();
  const attackable = atacables(G, conq);
  expect(buttons().length === attackable.size && buttons().every(b => attackable.has(Number(b.dataset.i))),
    'La lista no coincide con los territorios atacables');
  const first = [...attackable][0];
  const target = $('aBody').querySelector(`[data-i="${first}"]`);
  target.focus();
  expect($('svg').querySelector(`.node.highlight[data-i="${first}"]`), 'El foco no resalta el nodo');
  target.click();
  await wait(50);
  for (let k = 0; k < 3; k++) { B.q && answer(B.q.ans); await wait(1400); }
  expect(conq.has(first) && $('end').style.display === 'block', 'No se completó el combate');
  $('bk').click();
  expect(!buttons().some(button => Number(button.dataset.i) === first), 'El territorio conquistado sigue listado');
  document.title = 'RESULT conq=' + conq.size + ' endVisible=' + ($('end').style.display) + ' text=' + $('end').innerText.slice(0, 40).replace(/\n/g, ' ');
  document.body.setAttribute('data-r', document.title);
})().catch(error => document.body.setAttribute('data-r', 'FAIL ' + error.message));
