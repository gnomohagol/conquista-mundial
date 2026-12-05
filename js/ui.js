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

// ---------- menú ----------
function showMenu() {
  $('menu').style.display = 'block'; $('game').style.display = 'none';
  $('hCamp').textContent = 'Beta ' + VERSION.split(' ')[1]; $('hProg').textContent = ''; $('hStars').textContent = '';
  $('camps').innerHTML = '';
  for (const c of Object.values(DATA)) {
    const s = save[c.id], n = s ? s.conq.length - (c.home ? 1 : 0) : 0, tot = c.territorios.length;
    const d = document.createElement('div'); d.className = 'camp'; d.style.borderTopColor = c.color;
    d.innerHTML = `<div class="ic">${c.icono}</div><h3>${c.titulo}</h3><p>${c.desc}</p>
      <div class="bar"><i style="width:${100 * n / tot}%"></i></div><small>${n} / ${tot} conquistados${s ? ' · ⭐ ' + s.stars : ''}</small><br><br>
      <button class="btn">${s ? 'Continuar' : 'Empezar'}</button> ${s ? '<button class="btn" data-r="1">Reiniciar</button>' : ''}`;
    d.querySelector('.btn').onclick = () => start(c);
    const r = d.querySelector('[data-r]'); if (r) r.onclick = () => { if (confirm('¿Borrar el progreso de esta campaña?')) { delete save[c.id]; persist(); showMenu(); } };
    $('camps').appendChild(d);
  }
}
$('bMenu').onclick = () => { $('battle').style.display = 'none'; showMenu(); };

// ---------- mapa ----------
function start(c) {
  scn = c; G = grafo(c);
  const s = save[c.id];
  conq = new Set(s ? s.conq : (c.home ? [0] : []));
  $('menu').style.display = 'none'; $('game').style.display = 'grid';
  zoom = scn.zoom || 1; draw();
}
let zoom = 1;
$('zp').onclick = () => { zoom = Math.min(3, zoom + 0.4); $('svg').style.width = zoom * 100 + '%'; };
$('zm').onclick = () => { zoom = Math.max(1, zoom - 0.4); $('svg').style.width = zoom * 100 + '%'; };
const stars = () => (save[scn.id] || { stars: 0 }).stars;
function draw() {
  const [lo0, lo1] = scn.vista.lon, [la0, la1] = scn.vista.lat, K = 0.7, W = 1000;
  const H = W * ((la1 - la0) / ((lo1 - lo0) * K)); const px = (n) => ({ x: 30 + (n.lon - lo0) / (lo1 - lo0) * (W - 60), y: 30 + (la1 - n.lat) / (la1 - la0) * (H - 60) });
  const sv = $('svg'); sv.setAttribute('viewBox', `0 0 ${W} ${H}`); sv.style.width = zoom * 100 + '%';
  const att = atacables(G, conq), eleccion = conq.size === 0;
  let h = '';
  // rejilla suave
  for (let lo = Math.ceil(lo0 / 10) * 10; lo < lo1; lo += 10) { const x = px({ lon: lo, lat: 0 }).x; h += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#ffffff10"/>`; }
  for (let la = Math.ceil(la0 / 10) * 10; la < la1; la += 10) { const y = px({ lon: 0, lat: la }).y; h += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#ffffff10"/>`; }
  const geo = GEO[scn.id];
  h += `<path class="land" d="${geo.land}"/>`;
  G.N.forEach((n, i) => { const d = geo.regs[n.id]; if (!d) return; const st = conq.has(i) ? 'mine' : (att.has(i) || eleccion) ? 'att' : 'free';
    h += `<path class="reg ${st}" data-i="${i}" d="${d}"><title>${n.name}</title></path>`; });
  G.edges.forEach(([i, j]) => { const a = px(G.N[i]), b = px(G.N[j]); const hot = (conq.has(i) && att.has(j)) || (conq.has(j) && att.has(i));
    const land = (geo.borders || []).some(([x, y]) => (G.N[i].id === x && G.N[j].id === y) || (G.N[i].id === y && G.N[j].id === x));
    h += `<line class="edge${land ? ' land' : ''}${hot ? ' hot' : ''}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`; });
  G.N.forEach((n, i) => { const p = px(n), r = scn.r * 0.62; const mine = conq.has(i), a = att.has(i) || eleccion;
    h += `<g class="node ${mine ? 'mine' : a ? 'att' : 'free'}" data-i="${i}"><title>${n.name}</title><circle cx="${p.x}" cy="${p.y}" r="${r}"/>
      <text class="fl" x="${p.x}" y="${p.y + 1}" font-size="${r * 1.3}">${n.icon}</text><text class="nm" x="${p.x}" y="${p.y + r + 12}">${n.name}</text></g>`; });
  sv.innerHTML = h;
  const mapTargets = sv.querySelectorAll('.node,.reg');
  mapTargets.forEach(target => target.onclick = () => clickNode(Number(target.dataset.i)));
  const total = G.N.length - (scn.home ? 1 : 0), done = conq.size - (scn.home ? 1 : 0);
  $('hCamp').textContent = scn.icono + ' ' + scn.titulo; $('hProg').textContent = `${done} / ${total} conquistados`; $('hStars').textContent = '⭐ ' + stars();
  drawTerritoryList(eleccion, att, done === total, mapTargets);
}
function drawTerritoryList(choosingOrigin, attackable, completed, mapTargets) {
  const panel = $('aBody');
  $('aTit').textContent = choosingOrigin ? 'Elige tu país' : 'Territorios atacables';
  panel.replaceChildren();
  if (completed) {
    const message = document.createElement('p');
    message.textContent = '🏆 ¡Lo has conquistado todo!';
    panel.appendChild(message);
    return;
  }

  const choices = choosingOrigin ? G.N.map((_, i) => i) : [...attackable];
  choices.sort((a, b) => G.N[a].name.localeCompare(G.N[b].name, 'es'));
  const buttons = new Map();
  for (const i of choices) {
    const button = document.createElement('button');
    button.className = 'li';
    button.dataset.i = i;
    button.textContent = G.N[i].icon + ' ' + G.N[i].name;
    button.onclick = () => clickNode(i);
    buttons.set(String(i), button);
    panel.appendChild(button);
  }

  const highlight = (i, active) => {
    buttons.get(i).classList.toggle('highlight', active);
    for (const target of mapTargets) {
      if (target.dataset.i === i) target.classList.toggle('highlight', active);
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
  if (conq.size === 0) { conq.add(i); saveNow(); draw(); beep([523, 659, 784]); return; }
  if (!atacables(G, conq).has(i)) return;
  battle(i);
}
function saveNow(extraStars = 0) { save[scn.id] = { conq: [...conq], stars: stars() + extraStars }; persist(); }

// ---------- combate ----------
let B = null;
function soldiers(el, n, total) { el.innerHTML = ''; for (let i = 0; i < total; i++) { const s = document.createElement('span'); s.textContent = '🪖'; if (i >= n) s.className = 'dead'; el.appendChild(s); } }
function battle(i) {
  const t = G.N[i];
  B = { i, t, me: HITS, en: HITS, deck: mazo(scn, t), n: 0, busy: false, hinted: false, fails: [] };
  $('battle').style.display = 'block'; $('end').style.display = 'none'; $('qbox').style.display = 'block';
  $('meN').textContent = 'Tu ejército'; $('enN').textContent = t.icon + ' ' + t.name;
  soldiers($('meS'), HITS, HITS); soldiers($('enS'), HITS, HITS); $('msg').textContent = '';
  nextQ();
}
function nextQ() {
  const q = B.q = B.deck[B.n % B.deck.length]; B.n++; B.busy = false; $('hint').style.display = B.hinted ? 'none' : 'inline-block';
  $('qbig').textContent = q.big || ''; $('qtxt').textContent = q.t; $('msg').textContent = 'Acierta para disparar. ¡Cuidado con el contraataque!';
  const o = $('opts'); o.innerHTML = ''; o.className = q.flags ? 'flags' : '';
  q.opts.forEach((txt, k) => { const b = document.createElement('button'); b.textContent = txt; b.onclick = () => answer(k); o.appendChild(b); });
}
function shoot(fromLeft, hit) {
  return new Promise(res => {
    const ar = $('arena'), w = ar.clientWidth, ball = document.createElement('div'); ball.className = 'ball'; ar.appendChild(ball);
    const a = fromLeft ? 90 : w - 110, b = fromLeft ? w - 110 : 90;
    ball.animate([{ left: a + 'px' }, { left: b + 'px' }], { duration: 450, easing: 'ease-in' });
    setTimeout(() => { ball.remove(); res(); }, 460);
  });
}
async function answer(k) {
  if (B.busy) return; B.busy = true;
  const q = B.q, ok = k === q.ans, bs = $('opts').children;
  bs[q.ans].classList.add('ok'); if (!ok) bs[k].classList.add('no'); [...bs].forEach(b => b.disabled = true);
  if (ok) { beep([660, 880], .1); $('msg').textContent = '🎯 ¡Acierto! Disparas…'; await shoot(true); B.en--; soldiers($('enS'), B.en, HITS); $('enS').children[B.en].classList.add('shake'); beep([200, 120], .12, 'sawtooth'); }
  else { beep([160, 120], .15, 'sawtooth'); $('msg').textContent = '❌ Fallo. Respuesta: ' + q.opts[q.ans] + ' — ¡te disparan!'; await shoot(false); B.me--; soldiers($('meS'), B.me, HITS); }
  if (ok) await new Promise(r => setTimeout(r, 700));
  else { B.fails.push(q); await new Promise(r => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Continuar ▶'; b.style.marginLeft = '10px'; b.onclick = r; $('msg').appendChild(b); b.focus(); }); }
  if (B.en <= 0) return fin(true); if (B.me <= 0) return fin(false);
  nextQ();
}
$('hint').onclick = () => {
  if (!B || B.busy || B.hinted) return; B.hinted = true; $('hint').style.display = 'none';
  const bs = [...$('opts').children]; const wrong = bs.map((_, k) => k).filter(k => k !== B.q.ans);
  shuffle(wrong).slice(0, 2).forEach(k => { bs[k].classList.add('gone'); bs[k].disabled = true; });
  $('msg').textContent = '💡 Pista usada: dos opciones descartadas.';
};
function repaso() { return B.fails.length ? `<div class="rev"><b>📖 Para repasar:</b><ul>${B.fails.map(q => `<li>${q.t.replace(/</g, '&lt;')} → <b>${q.opts[q.ans]}</b></li>`).join('')}</ul></div>` : ''; }
function fin(win) {
  $('qbox').style.display = 'none'; const e = $('end'); e.style.display = 'block';
  if (win) {
    const st = Math.min(B.me, B.hinted ? 2 : 3); conq.add(B.i); saveNow(st); beep([523, 659, 784, 1046], .14);
    const all = conq.size === G.N.length;
    e.innerHTML = `<div class="big">🏴</div><h2>¡${B.t.name} conquistado!</h2><p>Soldados que te quedan: ${'🪖'.repeat(st)} → +${st} ⭐${B.hinted ? ' (máx. 2 por usar la pista)' : ''}</p>${repaso()}${all ? '<h2>🏆 ¡Campaña completada!</h2>' : ''}<button class="btn" id="bk">Volver al mapa</button>`;
  } else {
    beep([300, 220, 150], .2, 'sawtooth');
    e.innerHTML = `<div class="big">💀</div><h2>Tu ejército ha sido derrotado</h2><p>${B.t.name} resiste. ¡Repasa y vuelve a intentarlo!</p>${repaso()}<button class="btn" id="bk">Volver al mapa</button>`;
  }
  $('bk').onclick = () => { $('battle').style.display = 'none'; draw(); };
}
showMenu();
if (location.hash.slice(1) in DATA) start(DATA[location.hash.slice(1)]);
