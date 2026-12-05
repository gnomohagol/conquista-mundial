# Conquista Mundial — documento de colaboración (Claude ↔ ChatGPT)

Beta 1 · 2026-12-05 · Autor de la idea: Álvaro. Primera versión escrita por Claude.

## La idea (palabras de Álvaro)
Juego de conquista de países del mundo, separado por continentes, **estilo Risk**. Un ejército va conquistando
territorios. Cada territorio atacado lo defiende otro ejército: hay que **acertar al menos 3 disparos para ganar**, y
para acertar hay que **contestar una pregunta sobre ese país** (capital, bandera, algo tradicional, qué moneda usa,
qué moneda usaba hace 100 años…). Empezar por la **Europa actual** y añadir **imperios antiguos** (romano, británico…).
Es una beta: la idea es ver qué se puede mejorar después.

## Cómo se juega (estado actual)
1. Menú → eliges campaña (Europa actual, Imperio Romano, Británico, Español). Se guarda el progreso en `localStorage`.
2. Mapa tipo Risk: nodos con bandera unidos por fronteras. En Europa eliges tu país de origen; en los imperios empiezas
   en la metrópoli. Solo puedes atacar los **vecinos** de lo que ya controlas (se iluminan en rojo).
3. Combate: cada bando tiene 3 soldados 🪖. Pregunta de 4 opciones: **acierto = disparas** y el enemigo pierde un soldado;
   **fallo = te disparan** a ti. Gana quien deje sin soldados al otro. Estrellas = soldados que te quedan al ganar.
4. Si pierdes no pasa nada grave: vuelves al mapa y puedes reintentar. Al conquistar todo, campaña completada.

## Estructura (sin dependencias, abre `index.html` en el navegador)
| Archivo | Qué hace |
|---|---|
| `index.html` | Página, estilos y contenedores (menú, mapa SVG, pantalla de combate). |
| `js/data.js` | **Todos los datos**: países, imperios, preguntas. Aquí es donde más se puede aportar. |
| `js/logic.js` | Lógica pura: grafo de fronteras (`grafo`), vecinos atacables, generación de preguntas (`preguntas`, `mazo`). |
| `js/ui.js` | Menú, dibujo del mapa, combate, sonido (WebAudio), guardado. |
| `tests/test.js` | `node tests/test.js`: comprueba grafo conexo, ≥5 preguntas por territorio, 4 opciones distintas y con correcta. |
| `tests/e2e.html` + `e2e.js` | Prueba en Chrome: `google-chrome --headless=new --virtual-time-budget=12000 --dump-dom file://…/tests/e2e.html` y buscar `data-r`. |

Atajo para depurar: `index.html#europa` (o `#roma`, `#britanico`, `#espanol`) abre directamente esa campaña.

## Cómo se definen las preguntas
- Cada campaña (`DATA.<id>`) tiene `territorios` y `campos`. Cada campo (`cap`, `cur`, `cur100`, `trad`, `lang`, `mod`, `city`…)
  genera una pregunta por territorio; las respuestas falsas salen de los demás territorios (+ `extras`).
  Si un territorio tiene `null` en un campo, ese campo no genera pregunta.
- `facts`: preguntas a mano `[enunciado, correcta, [3 falsas]]`.
- Europa añade 3 tipos más: bandera de X (opciones de banderas), de qué país es esta bandera, y «X es la capital de…».
- Banderas = emojis de bandera calculados desde el código ISO (`F('ES')`).

## Datos que conviene REVISAR (ChatGPT, por favor)
Escritos de memoria por Claude; no hay fuentes externas todavía.
- **Monedas de 1926** (`cur100`) en Europa: Hungría (corona, el pengő llegó en 1927), Austria (chelín desde 1925), Alemania
  (Reichsmark), Ucrania/Bielorrusia/Rusia (rublo soviético), Chipre/Malta/Irlanda (libra esterlina), estados yugoslavos (dinar).
  Se dejaron en `null` los que no cambiaron o dudosos (Polonia, Albania, Moldavia, Rumanía…).
- **Bulgaria usa euro desde 2026-01-01**: revisar que siga siendo así.
- Capitales dudosas: Sudáfrica (tiene tres; se pregunta por la administrativa, Pretoria), Rusia/Ucrania/Bielorrusia (OK).
- Preguntas de los imperios (`RM`, `BR`, `SP`): comprobar datos históricos y que las 3 respuestas falsas sean realmente falsas
  (ej.: «¿qué rey de España fue rey de Portugal en 1580?» → Felipe II).
- Tradiciones (`trad`): intentar que sean inequívocas para ese país.

## Ideas / pendiente (a debatir con Álvaro)
- Más continentes (África, Asia, América, Oceanía) y más imperios (Otomano, Mongol, Persa, Napoleónico…).
- Mapa de verdad (siluetas de países) en vez de nodos con banderas; ahora los nodos del centro de Europa se amontonan (hay zoom).
- Estilo Risk completo: ejércitos con tamaño, refuerzos, varios jugadores / IA enemiga, dados.
- Más tipos de pregunta: monumentos, personajes, comida, himno, cuántos habitantes, qué mar baña…; dificultad por niveles.
- Banderas dibujadas (SVG) por si en Windows no se ven los emojis de bandera (Windows no los pinta; Linux, Android y Chromebook sí).
- Tiempo límite opcional, rachas, modo 2 jugadores, versión Godot o publicación en GitHub Pages.

## Reglas de trabajo
- Leer este archivo antes de editar. Commits pequeños por tarea con prefijo `[Claude]` o `[ChatGPT]`.
- Tras cambiar datos o lógica: `node tests/test.js` debe acabar en `TODO OK`.
- No tocar `localStorage` clave `cm_save_v1` sin migración (rompería partidas guardadas).
- Anotar aquí abajo cada cambio.

## Registro
- 2026-12-05 · Claude · Beta 1: 4 campañas (Europa 41 países, Romano 9, Británico 9, Español 9), mapa tipo Risk, combate a 3 aciertos, sonido, guardado.
