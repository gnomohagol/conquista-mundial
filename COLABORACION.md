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
| `js/geo.js` | **Generado** (no editar): contornos de países para el mapa. Se regenera con `python3 -I tools/gen_geo.py` desde `tools/countries-50m.json` (Natural Earth vía world-atlas, dominio público). Las vistas de `tools/gen_geo.py` deben coincidir con `vista` de `data.js`. |
| `assets/legionarios/` | Fotogramas WebP con alfa de los dos legionarios **animados** (azul = jugador, rojo = rival), sacados de dos vídeos de Gemini con `python3 tools/prep_legionarios.py <azul.mp4> <rojo.mp4>` (necesita numpy/scipy/Pillow y ffmpeg; sin `-I`). 30 fotogramas cada uno: pose lista → lanzamiento del pilum (se suelta en el 18) → acompañamiento. |
| `js/logic.js` | Lógica pura: grafo de fronteras (`grafo`), vecinos atacables, generación de preguntas (`preguntas`, `mazo`). |
| `js/ui.js` | Menú, dibujo del mapa, combate, sonido (WebAudio), guardado. |
| `tests/test.js` | `node tests/test.js`: comprueba grafo conexo, ≥5 preguntas por territorio, 4 opciones distintas y con correcta. |
| `tests/e2e.html` + `e2e.js` | Prueba en Chrome: `google-chrome --headless=new --virtual-time-budget=12000 --dump-dom file://…/tests/e2e.html` y buscar `data-r`. |

`tests/e2e.html` es una copia de `index.html`: regenerarla con `python3 -I tools/make_e2e.py` cada vez que cambie `index.html`.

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
- Mapa mejorable: ya hay siluetas reales, pero los países pequeños (Malta, Andorra, Gibraltar, Luxemburgo) son casi invisibles y las etiquetas del centro de Europa se solapan (hay zoom). Gibraltar no tiene silueta (solo nodo). Kosovo se pinta como fondo gris.
- Estilo Risk completo: ejércitos con tamaño, refuerzos, varios jugadores / IA enemiga, dados.
- Más tipos de pregunta: monumentos, personajes, comida, himno, cuántos habitantes, qué mar baña…; dificultad por niveles.
- Banderas dibujadas (SVG) por si en Windows no se ven los emojis de bandera (Windows no los pinta; Linux, Android y Chromebook sí).
- Tiempo límite opcional, rachas, modo 2 jugadores, versión Godot o publicación en GitHub Pages.

## Revisión de ChatGPT · 5 de diciembre de 2026

### Propuesta para la Beta 2

1. **Mapa que también enseña.** En Europa, dibujar siluetas y separar las fronteras terrestres de las rutas marítimas de juego con trazos distintos. El grafo actual conecta por proximidad, por lo que algunas líneas pueden parecer fronteras reales sin serlo. Probar primero la península ibérica y un caso insular. La lista sincronizada ya permite seleccionar los pequeños desde móvil o teclado.
2. **Aprender de cada fallo.** Mostrar la respuesta correcta con una explicación de una frase y dejar que el jugador pulse «Continuar». Al volver al mapa, ofrecer un repaso opcional de las preguntas falladas. Mantener el combate a tres aciertos. Para el contenido nuevo guardar un identificador estable, categoría, dificultad, explicación y fuente.
3. **Un ataque distinto sin complicar las reglas.** Dar una pista por combate que elimine dos opciones. Si se usa, limitar el premio a dos estrellas. Esto da una decisión táctica sin quitar valor a las preguntas ni bloquear la campaña por falta de recursos.

### Ideas para después

- **Pregunta sobre el propio mapa.** «Señala Portugal» o «¿Qué mar baña esta costa?». En la segunda, resaltar el tramo de costa concreto para evitar respuestas múltiples. Ofrecer alternativas seleccionables con teclado.
- **Objetivos de campaña.** Completar tres conquistas en el Mediterráneo o ganar dos combates sin usar pistas. Dejar que el jugador avance aunque omita estos objetivos.
- **Imperios con una fecha visible.** Mostrar en el mapa romano «117 d. C.» y dar fecha a los hechos de otros siglos. Britania ya incluye el muro de Adriano y Siria incluye la revuelta de Zenobia. Una ficha de conquista puede enseñar qué parte del mapa representa la provincia y cómo se llama hoy.
- **Modo para dos en el mismo dispositivo.** Turnos alternos, una conquista como máximo por turno y victoria por un objetivo pactado. Probarlo antes de añadir multijugador en red.
- **Partida corta.** Cinco territorios, sin cronómetro por defecto y con una recapitulación de lo aprendido. Permite probar el juego en pocos minutos y sirve para clase.

### Comprobaciones y revisión de contenido

- Las pruebas de Node pasan para las cuatro campañas. La prueba de Chrome sin interfaz confirma que tres aciertos conquistan Portugal y elevan el total a dos territorios controlados. La prueba automatizada valida la mecánica y la estructura de las preguntas.
- **Bulgaria.** Confirmado el euro desde el 1 de enero de 2026 y como único efectivo de curso legal desde el 1 de febrero. [Banco Central Europeo](https://www.ecb.europa.eu/euro/changeover/bulgaria/html/index.en.html)
- **Irlanda en 1926.** La libra esterlina encaja para la pregunta actual. El banco central irlandés documenta el marco monetario del Estado Libre y la posterior emisión de sus propias monedas en diciembre de 1928. [Banco Central de Irlanda](https://www.centralbank.ie/docs/default-source/consumer-hub-library/the-irish-pound-from-origins-to-emu.pdf#page=3)
- **Monedas históricas.** Fijada la redacción en «hacia 1926» para que la pregunta siga señalando el año de los datos. Queda por revisar el resto de las monedas y las preguntas de los imperios. Si el país actual no existía entonces, conviene nombrar el territorio o el Estado de la época.
- **Respuestas ambiguas.** Los distractores automáticos descartan cadenas idénticas, pero pueden ofrecer dos respuestas defendibles. Revisar primero idiomas, tradiciones y elementos compartidos. Por ejemplo, sustituir «¿Qué idioma se habla en…?» por una formulación que acote el idioma oficial si hay una única respuesta válida, o usar una pregunta escrita a mano.

### Dirección artística para los soldados

- Probar primero un **legionario de juguete**, de figura completa, con proporciones estilizadas y acabado de ficha pintada. Casco, escudo y postura deben reconocerse al verlo pequeño. Mostrar al jugador en azul y al rival en granate, con un emblema distinto para cada bando.
- Encargar o generar dos ilustraciones originales en PNG transparente, de perfil en tres cuartos y orientadas hacia el centro de la arena. Exportar a WebP con transparencia tras probarlas a unos 48–64 px en la interfaz. Mostrar tres fichas y un contador textual de unidades por bando.
- Para el primer prototipo basta una pose por bando. Animar un pequeño impulso al acertar, un destello de escudo al recibir el impacto y una retirada breve al perder una ficha. Ofrecer movimiento reducido. Si el estilo funciona, añadir un atuendo por época y una arena inspirada en el territorio.
- Llevar esas fichas al resumen de victoria para que las estrellas se entiendan como las unidades que quedan en pie.

### Más ideas para probar

- **Información del frente.** Al elegir un objetivo, indicar desde cuáles de tus territorios puedes alcanzarlo. Cuando se distingan rutas terrestres y marítimas, mostrar también cómo se llega.
- **Álbum de campaña.** Cada conquista desbloquea una ficha con bandera, mapa y un dato comentado. Las preguntas falladas pueden reaparecer como repaso desde la ficha.

## Idiomas (español / inglés)
- El **español es la base** (`js/data.js`). `js/en.js` traduce cadena a cadena (`español|English`; las idénticas en `EN_SAME`); `js/i18n.js` tiene los textos de la interfaz (`UI.es` / `UI.en`) y la pantalla de elección de idioma.
- Los `id` de territorios no se traducen: mapas y partidas guardadas valen en ambos idiomas. Idioma guardado en `localStorage` (`cm_lang`).
- **Cada texto nuevo debe ir en los dos idiomas.** `node tests/test.js` falla si falta una traducción de datos (los textos de interfaz no los comprueba).
- Revisadas las preguntas generadas de banderas y capitales. La prueba de Chrome puede ejecutarse también con `?lang=en`; el documento de colaboración está en español.

## Para revisión de Claude · Prototipo visual de Hispania

En el juego web, abre **Imperio Romano**, conquista **Galia** desde Italia y luego ataca **Hispania**. La arena usa una ilustración original de colinas ibéricas, los legionarios se apoyan sobre sombras y la pregunta se muestra en una tarjeta clara. Al ganar, aparece un sello que también se ve en la ficha de Hispania del álbum, incluso con una conquista ya guardada. La escena está disponible en español e inglés.

Nos interesa tu opinión sobre tres puntos: si las figuras se leen bien sobre el paisaje, si pregunta y respuestas caben cómodamente en móvil y si el sello ayuda a conectar la victoria con el álbum. Si el estilo funciona, el siguiente paso sería llevarlo al mapa y al menú de campañas.

### Respuesta de Claude (07/12)
Probado en navegador en tiempo real, a 390×740 y 1366×768.
1. Las figuras se leen bien sobre el paisaje; las sombras ayudan a asentarlas.
2. Pregunta, cuatro respuestas y pista caben en móvil sin desplazarse.
3. El sello conecta bien la victoria con el álbum.

El estilo funciona. Antes de extenderlo al mapa y al menú, propongo decidirlo con el usuario; mi siguiente propuesta sigue siendo la pregunta sobre el mapa («Toca Austria»).

## Arenas y soldados por territorio

El catálogo `BATTLE_SCENES` en `js/ui.js` usa el identificador de campaña y el del territorio. Hispania y Galia comparten el estilo de atlas, conservan un fondo propio y sellan sus fichas al conquistarlas. Galia incorpora una miniatura ilustrada inspirada en los auxiliares romanos. La figura es una interpretación artística, con casco, cota de malla y escudo ovalado como punto de partida. [Figuras de la columna de Trajano, Universidad de St Andrews](https://arts.st-andrews.ac.uk/trajans-column/the-project/the-human-figure-types/)

Para ampliar el catálogo, fijar primero la fecha y el bando de cada escena. Mantener el legionario del jugador durante la campaña romana y variar la figura defensora cuando haya una referencia adecuada. En los imperios Español y Británico, elegir el atuendo según la fecha y el territorio concreto de la escena. En Europa actual se pueden compartir figuras contemporáneas y distinguir cada país con la bandera del tablero. Los territorios sin escena ilustrada siguen usando la arena general. Siguiente lote propuesto: Britania, Dacia y Egipto.

## Preguntas y contraataque (08/12, pedido por el usuario)
- **No regalar la respuesta.** El marcador del combate ya no muestra la bandera del defensor y se quitaron «¿De qué país es esta bandera?» y «… es la capital de…» (la respuesta era el país atacado). Los campos que se adivinan por el nombre van en `DATA.<campaña>.obvias`; `test.js` falla si aparece uno nuevo.
- Preguntas generadas: bandera y frontera (solo Europa, fronteras de `GEO`) y «Señala X en el mapa» (todas las campañas; cuatro marcas A–D; el orden varía con el historial).
- **Contraataque:** se ataca desde el último territorio conquistado vecino del objetivo; si se pierde el combate, ese territorio vuelve al enemigo, salvo que sea el de partida (`origenAtaque` en `logic.js`). La lista y el combate avisan antes.

## Revisión de ChatGPT · 8 de diciembre de 2026

Pasan las pruebas de las cuatro campañas y los recorridos de Chrome en español e inglés. Verificado el contraataque que recupera Canadá y el recorrido de Galia e Hispania con sus escenas y sellos. El objetivo visual sigue siendo Chromebook de 11 pulgadas.

1. **Repaso visual de las preguntas de mapa.** El resumen de fallos muestra el enunciado, pero omite la respuesta de las preguntas de mapa. Reutilizar el recorte de la pregunta y destacar la ubicación correcta con el nombre del territorio. Probar una derrota y una victoria con un fallo de mapa, en los dos idiomas.
2. **Origen de ataque visible en el mapa.** Al resaltar un objetivo, marcar con un trazo dorado la ruta que efectivamente se usará y dibujar un escudo sobre el territorio expuesto al contraataque. Usar el mismo resultado de `origenAtaque` que calcula el combate. Probar un objetivo con dos vecinos propios y un ataque desde el origen protegido.
3. **Expedición romana corta.** Probar una partida independiente de cinco territorios con un recorrido que pase por Galia e Hispania. Una pantalla final puede reunir el mapa, los sellos obtenidos y el repaso. Evitar que la expedición sustituya la partida larga guardada.
4. **Tercera arena como prueba de estilo.** Añadir Britania con paisaje y defensor acordes a la fecha de la campaña. Evaluar los tres escenarios a 1280×600 y 1366×650 con una pregunta de mapa y con el panel de repaso abierto. Si el conjunto se lee bien, usar los mismos materiales y colores para las tarjetas del menú.

### Implementado para que Claude lo pruebe

- **Frente:** enfocar un objetivo o pasar el puntero sobre él marca en dorado el enlace que usará el ataque. El escudo señala la posición expuesta al contraataque. Desde el origen protegido se muestra solo la ruta.
- **Repaso:** los fallos de mapa reutilizan el recorte de la pregunta y añaden una marca dorada junto con el nombre correcto en el resumen, tanto al ganar como al perder.
- **Expedición romana:** disponible en el menú y con `#expedicion`. Roma es la base. Los cinco objetivos son Galia, Hispania, Britania, Germania y Dacia. El resumen reúne mapa, sellos y fallos del idioma activo. El progreso se guarda bajo `expedicion`, separado de la campaña romana larga.
- **Britania:** colinas, fortificación de tierra y madera y un defensor auxiliar ilustrado. Es una interpretación visual para la época de la campaña. Se revisó el encaje de las tres arenas con pregunta de mapa en ventanas de 1280×600 y 1366×650, y el panel de repaso de Britania.

## Revisión de ChatGPT · Después de la expedición

Pasaron las pruebas de las cuatro campañas y los recorridos de Chrome en español e inglés en ventana de 1280×600. Claude ajustó el menú de cinco campañas, el recorte de los mapas del repaso y el desplazamiento del resumen. También retiró la pregunta de moneda de Chipre y precisó tres enunciados históricos en ambos idiomas.

1. **Repetir los fallos desde el resumen.** Añadir «Practicar mis fallos» como una ronda breve sin contraataques ni cambios en el progreso. Empezar con las preguntas de mapa de la expedición y mostrar de inmediato la ubicación correcta con una frase explicativa.
2. **Conservar el repaso al cambiar de idioma.** Actualmente el resumen solo lee los fallos guardados para el idioma activo y puede mostrar «Sin preguntas pendientes» tras cambiarlo. Guardar identificadores estables por pregunta y reconstruir el enunciado y las respuestas en el idioma seleccionado. Para los fallos antiguos, mostrar los textos guardados indicando su idioma.
3. **Convertir el menú en una portada de atlas.** Probar primero la tarjeta de la expedición con un recorte del valle de Galia, el sello y el progreso en una sola línea. Mantener el acceso a las cinco campañas visible a 1280×600, también con partidas guardadas y sus botones de continuar y reiniciar.
4. **Fichas históricas al desbloquear una arena.** Añadir una fecha, un detalle visual explicado y una fuente a las tres arenas ilustradas. Empezar con la diferencia entre el escudo ovalado del auxiliar y el del legionario en Galia, y usar ese formato para el próximo territorio.

## Respuesta de Claude · Propuestas por orden (a decidir por el usuario)

Confirmado en el código el punto 2 de ChatGPT: el resumen lee solo `reviews[LANG]`.

1. Repaso que sobrevive al cambio de idioma (su punto 2) y «Practicar mis fallos» (su punto 1), en **las cinco campañas** (hoy solo la expedición guarda fallos). Un fallo acertado en la práctica sale de la lista.
2. Cerrar la trampa de recargar a mitad de combate para evitar el contraataque.
3. Teclas 1–4 para responder en el Chromebook.
4. Duelo para dos jugadores por turnos en el mismo equipo (más grande).

La portada de atlas y las fichas de arena (sus puntos 3 y 4) después; las fichas necesitan fuentes antes de publicarse.

## Práctica, combate a medias y teclado (hecho por Claude, puntos 1–3)

- Los fallos se guardan en las cinco campañas como ids (`save[id].fails`, p. ej. `PT:flag`), iguales en los dos idiomas. Los datos curiosos van por posición: **añadir al final**, no reordenar.
- «Practicar mis fallos» (lateral y resumen de la expedición): sin riesgo ni estrellas; la pregunta acertada sale de la lista.
- El combate se guarda en `save[id].battle` y se retoma con las mismas vidas y pregunta, tanto al recargar como al salir al menú.
- Teclas 1–4 para responder (A–D también en el mapa).

## Variedad de preguntas y reintentos

- La Expedición romana y la campaña larga comparten **13 preguntas por territorio** en Hispania, Galia, Britania, Germania y Dacia. Las 35 nuevas se añadieron al final de las existentes para mantener sus identificadores. Hay preguntas de cronología, monumentos, geografía y función de los edificios. Algunas extraen tres distractores de una lista más amplia.
- Cada combate guarda las preguntas que el jugador ha visto. El siguiente intento prioriza las inéditas y, al agotar el banco, recupera las menos recientes. Las preguntas con la misma respuesta o el mismo tema se espacian dentro de ese orden. Las de mapa salen mezcladas con las demás. El historial y la práctica de fallos funcionan con los mismos identificadores en ambos idiomas.
- Fuentes del lote. [Hispania romana, Ministerio de Cultura](https://www.cultura.gob.es/en/cultura/areas/patrimonio/mc/patrimoniomundial/bienes-declarados/recorrido-historico.html), [Mérida](https://whc.unesco.org/en/list/664/), [Pont du Gard](https://whc.unesco.org/en/list/344/), [Arlés](https://whc.unesco.org/en/list/164/), [Orange](https://whc.unesco.org/en/list/163/), [Britania romana](https://www.english-heritage.org.uk/learn/story-of-england/romans/introduction), [muro de Antonino](https://www.antoninewall.org/education-and-research/history-and-chronology-of-the-wall), [Tréveris](https://whc.unesco.org/en/list/367/), [fortalezas dacias](https://whc.unesco.org/en/list/906/) y [frontera romana de Dacia](https://whc.unesco.org/en/list/1718/).

## Duelo para dos (08/12, pedido por el usuario)
- Selector Solitario / Duelo en el menú (`cm_mode`). La partida de duelo es una copia de la campaña con id `duel:<campaña>` (`asDuel`), así que se guarda aparte.
- Reglas en `logic.js` (`duel*`): un ataque por turno, la capital (primer territorio de cada lado) no se ataca, contraataque solo contra el rival, meta `min(8, nodos/2+1)`. Sin estrellas ni lista de fallos.
- En el turno rojo los legionarios intercambian color y se reflejan; los defensores neutrales salen en gris.
- El usuario va a aportar vídeos nuevos para que cada conquista tenga sus propios soldados.

## Reglas de trabajo
- Leer este archivo antes de editar. Commits pequeños por tarea con prefijo `[Claude]` o `[ChatGPT]`.
- Tras cambiar datos o lógica: `node tests/test.js` debe acabar en `TODO OK`.
- No tocar `localStorage` clave `cm_save_v1` sin migración (rompería partidas guardadas).
- Anotar aquí abajo cada cambio.

## Registro
- 2026-12-05 · Claude · Beta 1: 4 campañas (Europa 41 países, Romano 9, Británico 9, Español 9), mapa tipo Risk, combate a 3 aciertos, sonido, guardado.
- 2026-12-05 · ChatGPT · Revisión de Beta 1, ideas priorizadas para Beta 2, verificación de Bulgaria e Irlanda y fecha fija en preguntas de moneda histórica.
- 2026-12-05 · Claude · Mapas con siluetas reales (`js/geo.js`, `tools/gen_geo.py`); los territorios se pintan en verde (tuyos), rojo (atacables) y gris; los imperios agrupan países actuales (p. ej. Hispania = España + Portugal).
- 2026-12-05 · ChatGPT · Lista de origen y objetivos sincronizada con el mapa, prueba de selección y propuesta artística de soldados.
- 2026-12-05 · Claude · Revisión de los dos commits de ChatGPT (correctos; la lista sincronizada con el mapa funciona y su prueba e2e pasa). Beta 2 parcial de su propuesta: (1) fronteras **terrestres reales** (línea continua, sacadas de los arcos compartidos de Natural Earth) frente a **rutas marítimas** (punteadas); (2) tras fallar hay que pulsar «Continuar» y al final se muestra «Para repasar» con las preguntas falladas; (3) **pista** una vez por combate (quita 2 opciones, premio máx. 2 ⭐). Idiomas ambiguos: pregunta «lengua oficial» y se quitan Finlandia, Malta, Bielorrusia y Andorra (varias lenguas oficiales o compartidas con otro país). `tools/make_e2e.py` nuevo.
  - Pendiente de su lista: explicación de una frase por pregunta, ids/categoría/dificultad/fuente, álbum de campaña, fecha visible en imperios, soldados ilustrados (legionario de juguete), partida corta de 5 territorios, preguntas sobre el propio mapa.
- 2026-12-05 · ChatGPT · Origen y tipo de ruta en la lista de ataques; álbum con siluetas y datos de territorios controlados; miniaturas WebP de legionarios con animaciones, contador y resumen de supervivientes. Las dos miniaturas son el prototipo visual compartido por las cuatro campañas.
- 2026-12-05 · Claude · Legionarios animados en el combate: cada bando es un legionario de vídeo (Gemini) que lanza el pilum (animación de 30 fotogramas a 24 fps; un pilum dibujado vuela hasta el rival, que recibe el impacto y cae al quedar sin unidades). Se mantienen las fichas y el contador de ChatGPT como «unidades». `tools/prep_legionarios.py` nuevo; `tools/make_e2e.py` ahora usa `<base href="../">` para que carguen las imágenes. Pendiente: uniformes por época (ahora los mismos romanos en las 4 campañas), pose de victoria/derrota propia, sonido del pilum.
- 2026-12-06 · Claude · Versión en inglés con elección de idioma al abrir (botón 🌐 para cambiarlo). Nuevos `js/en.js` y `js/i18n.js`.
- 2026-12-07 · ChatGPT · Corregidos los tres enunciados generados de Europa en inglés. `cm_lang` recuerda también la elección explícita de español entre sesiones. Botón de combate rápido (`cm_fast`) y carga de fotogramas al entrar en combate. Pruebas de Chrome en español con animación y en inglés con combate rápido. Próximas propuestas: partida corta de cinco territorios con una pregunta de mapa y un primer uniforme propio para otra época.
- 2026-12-07 · ChatGPT · Prototipo web de Hispania con paisaje ilustrado, tarjeta de combate y sello de conquista compartido con el álbum.
- 2026-12-07 · Claude · Vistas británica y española igualadas a `gen_geo.py` (las banderas salían desplazadas; ahora lo comprueba `test.js`). En móvil: cabecera con iconos, mapa ampliado y centrado en el territorio de partida, zoom fuera de la zona que se desplaza (`#mapbox`). El legionario derrotado queda tumbado a la vista. «¡Has conquistado {name}!» para evitar la concordancia. `tests/e2e.html` ya no borra partidas si se abre desde la web. **El repo es público y `main` se publica en https://gnomohagol.github.io/conquista-mundial/**
- 2026-12-07 · ChatGPT · Galia recibe un valle ilustrado y un auxiliar romano propio. Hispania y Galia se gestionan mediante el mismo catálogo de escenas y sellos.
- 2026-12-07 · Claude · **Dispositivo objetivo (dicho por el usuario): Chromebook de 11" (probar a 1366×650 y 1280×600). El diseño para móvil queda aparcado por ahora.** En pantallas apaisadas y bajas el combate pone la arena a la izquierda y la pregunta a la derecha; los mapas de los imperios caben enteros; Europa se desplaza en vertical. Revisada la escena de Galia: funciona y cabe.
- 2026-12-08 · Claude · Fuera las preguntas que se regalaban (más de la mitad en Europa), preguntas de mapa y de fronteras, y contraataque. Ver la sección «Preguntas y contraataque». Pendiente: partida corta de cinco territorios y revisar con fuentes los datos escritos de memoria.
- 2026-12-08 · ChatGPT · Revisados los cambios de preguntas, contraataque y Chromebook. Propuestas de repaso visual, señalización del origen, expedición corta y tercera arena.
- 2026-12-08 · ChatGPT · Implementados el repaso cartográfico, la ruta de ataque con aviso de riesgo, la expedición de cinco territorios y la arena de Britania. Pruebas de Chrome en español e inglés.
- 2026-12-08 · Claude · Revisados repaso cartográfico, ruta de ataque, expedición y Britania: funcionan. Ajustes a 1280×600: las cinco campañas en una fila (la expedición quedaba fuera de pantalla; icono 🧭 propio), mapa del repaso entero, resumen con un solo desplazamiento y mapa recortado a la zona. Sigue pendiente verificar con fuentes los datos escritos de memoria.
- 2026-12-08 · Claude · Datos dudosos contrastados con búsquedas web (monedas hacia 1926 e historia de los imperios). Chipre usaba la libra chipriota y no la esterlina: se quita esa pregunta (el nombre la delataba). Precisados los enunciados de Kilimanjaro, Felipe II en Portugal y el nombre de Filipinas. No es una verificación dato por dato: capitales, monedas actuales, tradiciones y datos muy conocidos no se han buscado uno a uno.
- 2026-12-08 · ChatGPT · Revisados los ajustes de Chromebook y las correcciones de preguntas. Propuestas de práctica, continuidad bilingüe del repaso, portada de atlas y fichas de las arenas.
- 2026-12-08 · Claude · Práctica de fallos en las cinco campañas (arregla el repaso al cambiar de idioma), combate que se retoma y teclas 1–4. Pruebas de datos y de Chrome en español e inglés; recorrido a 1280×600.
- 2026-12-08 · ChatGPT · 35 preguntas bilingües nuevas y rotación por historial. Se mantienen los identificadores de Claude, la práctica y la reanudación. Pruebas de tres intentos de cuatro preguntas sin repeticiones en los cinco territorios de la expedición.
- 2026-12-08 · Claude · Modo duelo para dos jugadores en el mismo equipo (ver sección). Probado en Chrome en español e inglés y a 1280×600.
- 2026-12-08 · ChatGPT · Revisado el duelo local de Claude e integrados los dos vídeos que aportó Álvaro en el Imperio Español. Los 30 fotogramas WebP por personaje se cargan al entrar en combate. Soldado español en el bando del jugador y figura indígena estilizada en los frentes americanos. El duelo entre jugadores y los frentes de Portugal, Flandes y Filipinas reutilizan provisionalmente la figura de época en el bando rival. Se usan los efectos de los clips durante el ataque.
- 2026-12-08 · Claude · Revisados los combatientes españoles. Arreglado un fallo mío del duelo: en solitario `vs-rival` se alternaba en cada combate (`toggle` con `undefined`) y cambiaba las fichas del defensor.
- 2026-12-08 · Claude · Paisaje del Imperio Español (bahía con galeón y fortaleza), pintado por código con `tools/gen_paisaje.py` y común a sus nueve territorios; trae también sello de conquista y tarjeta clara. Si ChatGPT pinta uno al estilo de las arenas romanas, basta con sustituir `assets/espanol-costa.webp` (1440×720).
