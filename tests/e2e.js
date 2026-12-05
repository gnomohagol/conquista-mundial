// Prueba de extremo a extremo: empieza en España, ataca un vecino acertando siempre y comprueba la conquista
(async () => {
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  localStorage.clear(); start(DATA.europa); clickNode(0); await wait(50);
  const first = [...atacables(G, conq)][0]; clickNode(first); await wait(50);
  for (let k = 0; k < 3; k++) { B.q && answer(B.q.ans); await wait(1400); }
  document.title = 'RESULT conq=' + conq.size + ' endVisible=' + ($('end').style.display) + ' text=' + $('end').innerText.slice(0, 40).replace(/\n/g, ' ');
  document.body.setAttribute('data-r', document.title);
})();
