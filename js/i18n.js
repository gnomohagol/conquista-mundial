// Idioma de la interfaz. Se carga después de data.js y en.js y antes de ui.js.
const savedLanguage = localStorage.getItem('cm_lang');
const LANG = savedLanguage === 'en' ? 'en' : 'es';
if (LANG === 'en') Object.assign(DATA, traducirDatos(DATA));

const UI = {
 es: {
  title: 'Conquista Mundial', beta: 'beta', menu: 'Menú', pick: 'Elige tu campaña',
  how: 'Cómo se juega: empieza con un territorio. Ataca los vecinos que brillan en rojo. Cada ataque es un duelo de preguntas: acierta 3 veces antes de que el enemigo acierte 3 y conquistarás el territorio. Si pierdes, el enemigo recupera el territorio desde el que atacabas (nunca el de partida).',
  conquered: '{n} / {total} conquistados', start: 'Empezar', cont: 'Continuar', reset: 'Reiniciar', confirmReset: '¿Borrar el progreso de esta campaña?',
  land: ' (tierra)', sea: ' (mar)', from: 'Desde ', chooseCountry: 'Elige tu país', targets: 'Territorios atacables', allDone: '🏆 ¡Lo has conquistado todo!',
  album: 'Álbum de conquista', close: 'Cerrar', albumEmpty: 'Tu primer territorio aparecerá aquí cuando lo controles.',
  outline: 'Silueta de ', location: 'Ubicación de ', cityFact: '{city} fue una ciudad destacada de esta región. Hoy, el juego la relaciona con {mod}.', capFact: 'Capital: {cap}. Moneda: {cur}.',
  standing: '{n} / {total} en pie', yourArmy: 'Tu ejército', yourLeg: 'Tu legionario', enemyLeg: 'Legionario enemigo',
  aim: 'Acierta para disparar. ¡Cuidado con el contraataque!', hit: '🎯 ¡Acierto! Disparas…', miss: '❌ Fallo. Respuesta: {a} — ¡te disparan!', next: 'Continuar ▶',
  fastFight: 'Combate rápido', hint: '💡 Pista (quita 2 opciones; premio máx. 2 ⭐)', hintUsed: '💡 Pista usada: dos opciones descartadas.', review: '📖 Para repasar:',
  expedition: 'Expedición romana', expeditionDesc: 'Conquista cinco territorios y repasa los fallos al terminar.', expeditionDone: 'Expedición completada', expeditionReport: 'Ver resumen de la expedición', noMistakes: 'Sin preguntas pendientes de repaso.', britainDefender: 'Auxiliar romano de Britania',
  spanishFighter: 'Soldado de la época de la conquista', americanFighter: 'Combatiente indígena americano',
  gaulDefender: 'Auxiliar romano de la Galia', victorySeal: 'Conquista de {name}', won: '¡Has conquistado {name}!', survivors: 'Soldados en pie: {n} · +{st} ⭐', hintCap: ' (máx. 2 por usar la pista)', campaignDone: '🏆 ¡Campaña completada!', back: 'Volver al mapa',
  lost: 'Tu ejército ha sido derrotado', resists: '{name} resiste. ¡Repasa y vuelve a intentarlo!',
  risk: '⚠️ Si pierdes, cae {name}', stake: '⚠️ Atacas desde {name}: si pierdes, el enemigo lo recupera.', safe: '🛡️ Atacas desde tu territorio de partida: no puedes perderlo.', retaken: 'Contraataque: has perdido {name}.',
  duelHint: '💡 Pista (quita 2 opciones)', solo: 'Solitario', duelMode: 'Duelo (2 jugadores)', blue: 'Azul', red: 'Rojo', goal: 'meta: {n}', turn: 'Turno: {army}', wins: '¡Gana el ejército {army}!',
  howDuel: 'Duelo en el mismo equipo: cada jugador elige su capital (en los imperios, el azul empieza en la metrópoli) y se ataca una vez por turno. Acierta 3 preguntas antes de fallar 3 para conquistar. Las capitales no se pueden atacar. Si pierdes atacando a tu rival, se queda el territorio desde el que atacabas. Gana quien llegue antes a la meta.',
  neutralStake: '🏳️ Territorio neutral: si fallas, solo pierdes el turno.', duelWon: '{army} conquista {name}', duelLost: '{army} no consigue conquistar {name}', duelRetaken: 'Contraataque: {army} se queda con {name}.', pass: 'Ahora le toca a {army}',
  practice: '📖 Practicar mis fallos ({n})', practiceStep: 'Práctica: pregunta {n} de {total}. Aquí no se pierde nada.', practiceAim: 'Si aciertas, la pregunta sale de tus fallos.', practiceHit: '✅ ¡Acierto! Sale de tus fallos.', practiceMiss: '❌ Respuesta: {a}. Sigue en tus fallos.', practiceDone: 'Práctica terminada', practiceResult: 'Aciertos: {ok} de {total}. Fallos pendientes: {left}.', resumed: '⚔️ Retomas el combate donde lo dejaste.'
 },
 en: {
  title: 'World Conquest', beta: 'beta', menu: 'Menu', pick: 'Choose your campaign',
  how: 'How to play: start with one territory. Attack the neighbours glowing red. Each attack is a quiz duel: get 3 answers right before the enemy scores 3 and the territory is yours. Lose and the enemy takes back the territory you attacked from (never your starting one).',
  conquered: '{n} / {total} conquered', start: 'Start', cont: 'Continue', reset: 'Restart', confirmReset: 'Erase your progress in this campaign?',
  land: ' (land)', sea: ' (sea)', from: 'From ', chooseCountry: 'Choose your country', targets: 'Territories to attack', allDone: '🏆 You have conquered everything!',
  album: 'Conquest album', close: 'Close', albumEmpty: 'Your first territory will appear here once you control it.',
  outline: 'Outline of ', location: 'Location of ', cityFact: '{city} was a major city of this region. Today, the game links it to {mod}.', capFact: 'Capital: {cap}. Currency: {cur}.',
  standing: '{n} / {total} standing', yourArmy: 'Your army', yourLeg: 'Your legionary', enemyLeg: 'Enemy legionary',
  aim: 'Answer correctly to throw. Beware of the counter-attack!', hit: '🎯 Correct! You throw…', miss: '❌ Wrong. Answer: {a} — they throw at you!', next: 'Continue ▶',
  fastFight: 'Quick combat', hint: '💡 Hint (removes 2 options; max reward 2 ⭐)', hintUsed: '💡 Hint used: two options removed.', review: '📖 To review:',
  expedition: 'Roman expedition', expeditionDesc: 'Conquer five territories and review your mistakes at the end.', expeditionDone: 'Expedition complete', expeditionReport: 'View expedition summary', noMistakes: 'No questions to review.', britainDefender: 'Roman auxiliary in Britain',
  spanishFighter: 'Soldier from the conquest era', americanFighter: 'Indigenous American combatant',
  gaulDefender: 'Roman auxiliary in Gaul', victorySeal: '{name} conquered', won: '{name} conquered!', survivors: 'Soldiers standing: {n} · +{st} ⭐', hintCap: ' (max 2 after using the hint)', campaignDone: '🏆 Campaign complete!', back: 'Back to the map',
  lost: 'Your army has been defeated', resists: '{name} holds out. Review and try again!',
  risk: '⚠️ Lose and {name} falls', stake: '⚠️ Attacking from {name}: lose and the enemy takes it back.', safe: '🛡️ Attacking from your starting territory: it cannot be lost.', retaken: 'Counter-attack: you have lost {name}.',
  duelHint: '💡 Hint (removes 2 options)', solo: 'Solo', duelMode: 'Duel (2 players)', blue: 'Blue', red: 'Red', goal: 'goal: {n}', turn: 'Turn: {army}', wins: 'The {army} army wins!',
  howDuel: 'Duel on one device: each player picks a capital (in empires, blue starts at the home city) and attacks once per turn. Get 3 answers right before missing 3 to conquer. Capitals cannot be attacked. Lose while attacking your rival and they take the territory you attacked from. First to reach the goal wins.',
  neutralStake: '🏳️ Neutral territory: miss and you only lose your turn.', duelWon: '{army} conquers {name}', duelLost: '{army} fails to conquer {name}', duelRetaken: 'Counter-attack: {army} takes {name}.', pass: '{army} plays next',
  practice: '📖 Practise my mistakes ({n})', practiceStep: 'Practice: question {n} of {total}. Nothing at stake.', practiceAim: 'Get it right and it leaves your mistakes list.', practiceHit: '✅ Correct! Removed from your mistakes.', practiceMiss: '❌ Answer: {a}. It stays on your list.', practiceDone: 'Practice finished', practiceResult: 'Correct: {ok} of {total}. Mistakes left: {left}.', resumed: '⚔️ You pick up the battle where you left it.'
 }
};
const T = (k, p = {}) => UI[LANG][k].replace(/\{(\w+)\}/g, (_, n) => p[n]);

// textos fijos del HTML
document.documentElement.lang = LANG;
document.title = T('title') + ' (' + T('beta') + ')';
document.querySelectorAll('[data-t]').forEach(el => { el.textContent = T(el.dataset.t); });
document.getElementById('meImg').alt = T('yourLeg');
document.getElementById('enImg').alt = T('enemyLeg');

// elección de idioma al abrir el juego (cambiarlo recarga la página)
function elegirIdioma(l) {
  localStorage.setItem('cm_lang', l);
  if (l === LANG) { document.getElementById('langScreen').hidden = true; return; }
  location.reload();
}
document.querySelectorAll('[data-lang]').forEach(b => { b.onclick = () => elegirIdioma(b.dataset.lang); });
document.getElementById('bLang').onclick = () => { document.getElementById('langScreen').hidden = false; };
if (['es', 'en'].includes(savedLanguage) || location.hash) document.getElementById('langScreen').hidden = true;
else document.querySelector(`#langScreen [data-lang="${LANG}"]`).focus();
