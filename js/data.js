// Datos de las campañas. Cada territorio tiene campos (cap, cur, ...) y "facts": [pregunta, correcta, [3 falsas]]
const F = (c) => String.fromCodePoint(...[...c].map(x => 0x1F1E6 + x.charCodeAt(0) - 65));

// ---------- EUROPA ACTUAL ----------
// [code, nombre, lat, lon, capital, moneda hoy, moneda 1926, tradición, idioma]
const EU = [
 ['ES','España',40,-3.7,'Madrid','Euro','Peseta','Flamenco','Español'],
 ['FR','Francia',46.6,2.4,'París','Euro','Franco francés','Fiesta nacional del 14 de julio','Francés'],
 ['PT','Portugal',39.5,-8,'Lisboa','Euro','Escudo','Fado','Portugués'],
 ['IT','Italia',42.8,12.5,'Roma','Euro','Lira','Pizza napolitana','Italiano'],
 ['DE','Alemania',51,10,'Berlín','Euro','Reichsmark','Oktoberfest','Alemán'],
 ['GB','Reino Unido',54,-2,'Londres','Libra esterlina',null,'El té de las cinco','Inglés'],
 ['IE','Irlanda',53.3,-8,'Dublín','Euro','Libra esterlina','Día de San Patricio',null],
 ['NL','Países Bajos',52.2,5.5,'Ámsterdam','Euro','Florín','Zuecos de madera y tulipanes','Neerlandés'],
 ['BE','Bélgica',50.6,4.7,'Bruselas','Euro','Franco belga','Gofres y chocolate',null],
 ['LU','Luxemburgo',49.8,6.1,'Luxemburgo','Euro','Franco luxemburgués','Procesión danzante de Echternach',null],
 ['CH','Suiza',46.8,8.2,'Berna','Franco suizo',null,'Fondue de queso',null],
 ['AT','Austria',47.5,14.5,'Viena','Euro','Chelín austriaco','El vals de Viena','Alemán'],
 ['PL','Polonia',52,19,'Varsovia','Esloti',null,'Pierogi (empanadillas)','Polaco'],
 ['CZ','Chequia',49.8,15.5,'Praga','Corona checa','Corona checoslovaca','Cerveza pilsner','Checo'],
 ['SK','Eslovaquia',48.7,19.5,'Bratislava','Euro','Corona checoslovaca','Bryndzové halušky (ñoquis con queso de oveja)','Eslovaco'],
 ['HU','Hungría',47.2,19.5,'Budapest','Forinto','Corona húngara','Gulash','Húngaro'],
 ['RO','Rumanía',45.9,25,'Bucarest','Leu rumano',null,'Mărțișor (cordón de primavera)','Rumano'],
 ['BG','Bulgaria',42.7,25.4,'Sofía','Euro','Lev búlgaro','Yogur búlgaro','Búlgaro'],
 ['GR','Grecia',39,22,'Atenas','Euro','Dracma','Moussaka y romper platos','Griego'],
 ['DK','Dinamarca',56,9.5,'Copenhague','Corona danesa',null,'Hygge','Danés'],
 ['SE','Suecia',62,15,'Estocolmo','Corona sueca',null,'Fiesta de Santa Lucía','Sueco'],
 ['NO','Noruega',61,9,'Oslo','Corona noruega',null,'Celebración del 17 de mayo','Noruego'],
 ['FI','Finlandia',64,26,'Helsinki','Euro','Marco finlandés','Sauna',null],
 ['IS','Islandia',64.9,-18.5,'Reikiavik','Corona islandesa',null,'Las sagas vikingas','Islandés'],
 ['EE','Estonia',58.7,25.5,'Tallin','Euro','Marca estonia','Festival de la canción','Estonio'],
 ['LV','Letonia',56.9,24.6,'Riga','Euro','Lats','Fiesta de Jāņi (solsticio de verano)','Letón'],
 ['LT','Lituania',55.3,23.9,'Vilna','Euro','Litas','Cepelinai (dumplings de patata)','Lituano'],
 ['HR','Croacia',45.1,15.5,'Zagreb','Euro','Dinar yugoslavo','La corbata','Croata'],
 ['SI','Eslovenia',46.1,14.8,'Liubliana','Euro','Dinar yugoslavo','Colmenas pintadas','Esloveno'],
 ['RS','Serbia',44,20.8,'Belgrado','Dinar serbio','Dinar yugoslavo','El kolo (danza en corro)','Serbio'],
 ['BA','Bosnia y Herzegovina',44,17.8,'Sarajevo','Marco convertible','Dinar yugoslavo','Café bosnio en jezva',null],
 ['ME','Montenegro',42.8,19.3,'Podgorica','Euro','Dinar yugoslavo','Njeguški pršut (jamón ahumado)','Montenegrino'],
 ['MK','Macedonia del Norte',41.6,21.7,'Skopie','Denar macedonio','Dinar yugoslavo','Tavče gravče (judías al horno)','Macedonio'],
 ['AL','Albania',41.1,20,'Tirana','Lek',null,'La besa (palabra de honor)','Albanés'],
 ['UA','Ucrania',49,31,'Kiev','Grivna','Rublo soviético','Borsch y huevos pysanky','Ucraniano'],
 ['BY','Bielorrusia',53.7,27.9,'Minsk','Rublo bielorruso','Rublo soviético','Draniki (tortitas de patata)',null],
 ['MD','Moldavia',47.2,28.5,'Chisináu','Leu moldavo',null,'Fiesta nacional del vino','Rumano'],
 ['RU','Rusia',55.7,37.6,'Moscú','Rublo ruso','Rublo soviético','Matrioskas','Ruso'],
 ['MT','Malta',35.9,14.4,'La Valeta','Euro','Libra esterlina','El luzzu (barca de colores)',null],
 ['CY','Chipre',35,33,'Nicosia','Euro',null,'Queso halloumi','Griego'],
 ['AD','Andorra',42.5,1.55,'Andorra la Vella','Euro',null,'El contrapàs (danza)',null],
].map(([code,name,lat,lon,cap,cur,cur100,trad,lang]) =>
  ({id:code, code, name, lat, lon, icon:F(code), cap, cur, cur100, trad, lang, facts:[]}));

// ---------- IMPERIO ROMANO (hacia el año 117) ----------
// preguntas sueltas para países que se quedarían cortos
EU.find(t => t.id === 'IS').facts = [['¿Cómo se llaman los chorros de agua caliente que brotan del suelo en Islandia?','Géiseres',['Fiordos','Atolones','Oasis']]];
const RM = [
 ['ES','Hispania',40,-4,'España','Tarraco',[
   ['¿Qué emperador, nacido en Itálica (Hispania), llevó el Imperio a su mayor extensión?','Trajano',['Nerón','Calígula','Augusto']],
   ['En las minas de Las Médulas (Hispania) los romanos extraían…','Oro',['Sal','Seda','Carbón'],'medulas'],
   ['¿Qué otro emperador de origen hispano sucedió a Trajano?','Adriano',['Nerón','Constantino','Vespasiano']]]],
 ['FR','Galia',46.5,2.5,'Francia','Lugdunum (Lyon)',[
   ['¿Quién conquistó la Galia entre el 58 y el 50 a.C.?','Julio César',['Escipión','Pompeyo','Aníbal']],
   ['¿Qué jefe galo resistió a César en Alesia?','Vercingétorix',['Boudica','Arminio','Viriato']],
   ['¿Qué famoso cómic cuenta la resistencia de una aldea gala a Roma?','Astérix',['Tintín','Lucky Luke','Mortadelo']]]],
 ['GB','Britania',52,-1,'Reino Unido','Londinium (Londres)',[
   ['¿Qué emperador mandó levantar un muro que cruzaba Britania?','Adriano',['Claudio','Nerón','Marco Aurelio'],'walls'],
   ['¿Qué reina de los icenos lideró una gran revuelta contra Roma en el 60 d.C.?','Boudica',['Cleopatra','Zenobia','Dido']],
   ['¿Qué emperador inició la conquista de Britania en el año 43?','Claudio',['Adriano','Trajano','Nerón'],'invasion']]],
 ['DE','Germania',51,7,'Alemania','Colonia Agrippina (Colonia)',[
   ['¿Qué batalla del año 9 d.C. aniquiló tres legiones romanas?','Teutoburgo',['Cannas','Accio','Zama']],
   ['¿Qué jefe germano lideró esa victoria?','Arminio',['Atila','Vercingétorix','Alarico']],
   ['¿Qué río era la frontera natural del Imperio en Germania?','El Rin',['El Tíber','El Nilo','El Ebro']]]],
 ['RO','Dacia',45.8,24,'Rumanía','Sarmizegetusa',[
   ['¿Qué emperador conquistó Dacia (años 101-106)?','Trajano',['Tiberio','Nerón','Augusto'],'conquest'],
   ['¿Qué monumento de Roma narra en espiral la conquista de Dacia?','La Columna de Trajano',['El Coliseo','El Panteón','El Arco de Tito']],
   ['¿Qué lengua actual desciende del latín hablado en Dacia?','Rumano',['Húngaro','Polaco','Búlgaro']]]],
 ['GR','Acaya (Grecia)',38,22.5,'Grecia','Corinto',[
   ['¿Cómo llamaban los romanos a Zeus?','Júpiter',['Marte','Neptuno','Vulcano']],
   ['¿Qué ciudad griega fue arrasada por Roma en el 146 a.C.?','Corinto',['Atenas','Esparta','Delfos']],
   ['¿Qué emperador admirador de Grecia terminó el templo de Zeus Olímpico en Atenas?','Adriano',['Julio César','Tiberio','Vespasiano']]]],
 ['EG','Egipto',30,31,'Egipto','Alejandría',[
   ['¿Qué reina de Egipto se alió con Marco Antonio?','Cleopatra',['Boudica','Zenobia','Dido']],
   ['¿Qué río hacía de Egipto el granero de Roma?','El Nilo',['El Danubio','El Rin','El Tíber']],
   ['¿Cuál de las siete maravillas del mundo antiguo estaba en Alejandría?','El faro',['El coloso','El mausoleo','Los jardines colgantes']]]],
 ['SY','Siria',35.5,38,'Siria','Antioquía',[
   ['¿Qué reina de Palmira desafió a Roma en el siglo III?','Zenobia',['Cleopatra','Boudica','Dido']],
   ['¿Qué ciudad caravanera siria es famosa por sus columnas?','Palmira',['Petra','Éfeso','Pompeya']],
   ['Según la tradición, Pablo se convirtió en el camino a…','Damasco',['Jerusalén','Roma','Atenas']]]],
 ['TN','África',36.8,10,'Túnez','Cartago',[
   ['¿Qué general cartaginés cruzó los Alpes con elefantes?','Aníbal',['Escipión','Viriato','Arminio']],
   ['¿Qué guerras enfrentaron a Roma y Cartago?','Las Guerras Púnicas',['Las Guerras Médicas','Las Guerras Galas','Las Guerras Dácicas']],
   ['¿Quién destruyó Cartago en el 146 a.C.?','Escipión Emiliano',['Aníbal','Pompeyo','Julio César']]]],
].map(([code,name,lat,lon,mod,city,facts]) => ({id:name, name, lat, lon, icon:F(code), mod, city, facts}));

// Preguntas de la expedición, añadidas al final para mantener los ids guardados.
RM.find(t => t.id === "Hispania").facts.push(
  ["¿En qué ciudad se conserva el acueducto romano de dos pisos de arcos?", "Segovia", ["Mérida", "Tarragona", "Cádiz", "Barcelona"], "segovia"],
  ["¿Qué nombre romano recibió la actual Mérida?", "Augusta Emerita", ["Tarraco", "Gades", "Caesaraugusta"], "merida-name"],
  ["¿Con qué emperador se fundó la colonia de veteranos de Mérida?", "Augusto", ["Claudio", "Trajano", "Adriano"], "merida-founder"],
  ["¿Qué ciudad actual está en el extremo sur del recorrido de la Vía Augusta?", "Cádiz", ["Tarragona", "Girona", "Barcelona"], "road"],
  ["¿Qué recinto de la Mérida romana se destinaba a las carreras de carros?", "El circo", ["El teatro", "El foro", "Las termas"], "chariots"],
  ["¿Qué recurso usaron los romanos para deshacer el terreno en Las Médulas?", "Agua conducida por canales", ["Fuego de hornos", "Arena húmeda", "Aceite calentado"], "medulas"],
  ["¿Qué escritor y filósofo destaca el Ministerio de Cultura entre los autores de la Hispania romana?", "Séneca", ["Cicerón", "Plinio el Joven", "Tácito"], "literature"],
);
RM.find(t => t.id === "Galia").facts.push(
  ["¿A qué ciudad llevaba agua el acueducto del Pont du Gard?", "Nimes", ["Arlés", "Orange", "Lyon", "Narbona"], "gard-city"],
  ["¿Para qué se construyó el Pont du Gard?", "Para transportar agua", ["Para embarcar mercancías", "Para defender una muralla", "Para celebrar carreras"], "gard-function"],
  ["¿Qué río cruza el Pont du Gard?", "El Gardon", ["El Ródano", "El Saona", "El Loira"], "gard-river"],
  ["¿Qué ciudad de la Provenza conserva un teatro romano célebre por su muro de escena?", "Orange", ["Vienne", "Lyon", "Narbona"], "orange-theatre"],
  ["¿Sobre qué río se sitúa Arlés?", "El Ródano", ["El Saona", "El Garona", "El Loira"], "arles-river"],
  ["¿Qué monumento romano de Orange se convirtió en una fortificación medieval?", "El arco triunfal", ["El anfiteatro", "El acueducto", "El circo"], "orange-arch"],
  ["¿Qué recinto de Arlés se construyó en la ladera para que el público viera las representaciones?", "El teatro", ["El circo", "El foro", "Las termas"], "arles-theatre"],
);
RM.find(t => t.id === "Britania").facts.push(
  ["¿Qué canal separaba el sur de Britania de las provincias romanas de la Galia?", "Canal de la Mancha", ["Canal de Bristol", "Canal del Norte", "Canal de San Jorge"], "channel"],
  ["¿Qué ocurrió primero?", "La invasión de Claudio", ["La revuelta de Boudica", "La construcción del muro de Adriano", "La construcción del muro de Antonino"], "invasion"],
  ["¿Qué muro romano queda más al norte?", "El muro de Antonino", ["El muro de Adriano", "La muralla de Londinium", "La muralla de Verulamium"], "walls"],
  ["¿En qué año ordenó Adriano construir su muro en Britania?", "122 d. C.", ["43 d. C.", "60 d. C.", "208 d. C."], "walls"],
  ["¿Qué gobernante dirigió una campaña al norte del muro de Antonino a partir del 208 d. C.?", "Septimio Severo", ["Claudio", "Nerón", "Trajano", "Constantino"], "severus"],
  ["¿Qué nombre recibe la antigua línea de fuertes entre Corbridge y Carlisle que precedió al muro de Adriano?", "Stanegate", ["Vía Augusta", "Vía Apia", "Vía Egnatia"], "stanegate"],
  ["¿Qué fuerte romano se conoce hoy como Chesterholm?", "Vindolanda", ["Banna", "Segedunum", "Cilurnum"], "vindolanda"],
);
RM.find(t => t.id === "Germania").facts.push(
  ["¿Cuál de estos ríos pasa por la antigua colonia romana de Tréveris?", "El Mosela", ["El Meno", "El Neckar", "El Weser", "El Rin"], "trier-river"],
  ["¿Qué puerta romana de Tréveris destaca por sus dos torres semicirculares?", "Porta Nigra", ["Porta Maggiore", "Puerta de Marte", "Puerta de Augusto"], "trier-gate"],
  ["¿En qué siglo nació Tréveris como colonia romana?", "Siglo I d. C.", ["Siglo III d. C.", "Siglo IV d. C.", "Siglo V d. C."], "trier-founding"],
  ["¿Qué emperador da nombre al periodo en que se levantaron las Termas Imperiales y el Aula Palatina de Tréveris?", "Constantino", ["Claudio", "Nerón", "Adriano"], "trier-constantine"],
  ["¿Cuál era la función original del Aula Palatina de Tréveris?", "Sala de audiencias imperiales", ["Mercado cubierto", "Anfiteatro", "Muelle"], "trier-aula"],
  ["¿Qué construcción de Tréveris permitía cruzar el Mosela?", "Un puente", ["Un anfiteatro", "Una basílica", "Unas termas"], "trier-crossing"],
  ["¿Qué función comercial cumplía la colonia de Tréveris para las fortalezas del Rin?", "Las abastecía", ["Fabricaba vidrio para Egipto", "Organizaba sus elecciones", "Acuñaba su propia moneda para Britania"], "trier-trade"],
);
RM.find(t => t.id === "Dacia").facts.push(
  ["¿Cómo se llama el conjunto montañoso donde están las seis fortalezas dacias inscritas por la UNESCO?", "Montes de Orăștie", ["Montes Ródope", "Montes Pindo", "Montes Tatras"], "fortresses"],
  ["¿Cuál de estos yacimientos fue la capital del reino dacio?", "Sarmizegetusa Regia", ["Ulpia Traiana Sarmizegetusa", "Palmira", "Lugdunum"], "capital"],
  ["¿Cuántas fortificaciones forman el conjunto dacio inscrito en los montes de Orăștie?", "Seis", ["Cuatro", "Ocho", "Diez"], "fortresses"],
  ["¿Qué rey dacio gobernaba en el siglo I a. C., antes de la conquista romana?", "Burebista", ["Decebalo", "Arminio", "Vercingétorix", "Aníbal"], "burebista"],
  ["¿En qué siglo se estableció la frontera de la provincia romana de Dacia?", "Siglo II d. C.", ["Siglo I a. C.", "Siglo I d. C.", "Siglo III d. C."], "conquest"],
  ["¿Qué elementos naturales aprovechaban los romanos al trazar la frontera de Dacia?", "Montañas y ríos", ["Desiertos y oasis", "Dunas y acantilados marinos", "Fiordos e islas oceánicas"], "frontier-terrain"],
  ["¿Hasta qué siglo sobrevivió la frontera de la provincia romana de Dacia?", "Siglo III d. C.", ["Siglo I d. C.", "Siglo V d. C.", "Siglo VII d. C."], "frontier-end"],
);

// ---------- IMPERIO BRITÁNICO (hacia 1920) ----------
const BR = [
 ['IN','India',28.6,77.2,'Nueva Delhi','Rupia india',[
   ['¿Con qué título fue proclamada la reina Victoria sobre la India en 1876?','Emperatriz',['Duquesa','Virreina','Princesa']],
   ['¿Quién lideró la independencia india con la no violencia?','Gandhi',['Churchill','Mandela','Bolívar']],
   ['¿En qué ciudad india está el Taj Mahal?','Agra',['Bombay','Calcuta','Madrás']]]],
 ['CA','Canadá',45.4,-75.7,'Ottawa','Dólar canadiense',[
   ['¿Qué hoja aparece en su bandera?','Hoja de arce',['Trébol','Roble','Olivo']],
   ['¿Cuáles son sus dos idiomas oficiales?','Inglés y francés',['Inglés y español','Inglés y alemán','Francés y holandés']],
   ['¿Qué cataratas comparte con Estados Unidos?','Niágara',['Victoria','Iguazú','Salto Ángel']]]],
 ['AU','Australia',-35.3,149.1,'Canberra','Dólar australiano',[
   ['¿Qué dos animales aparecen en su escudo?','Canguro y emú',['Koala y dingo','Canguro y koala','Emú y ornitorrinco']],
   ['¿Cómo se llama la gran roca sagrada aborigen del desierto?','Uluru',['Gibraltar','Machu Picchu','Kilimanjaro']],
   ['¿Qué ciudad australiana tiene un famoso teatro de ópera con forma de velas?','Sídney',['Melbourne','Brisbane','Perth']]]],
 ['ZA','Sudáfrica',-25.7,28.2,'Pretoria','Rand',[
   ['¿Quién fue el primer presidente negro tras el apartheid?','Nelson Mandela',['Gandhi','Nkrumah','Kenyatta']],
   ['Johannesburgo nació de la fiebre del…','Oro',['Plata','Petróleo','Cobre']],
   ['¿Qué montaña de cima plana domina Ciudad del Cabo?','Montaña de la Mesa',['Kilimanjaro','Uluru','Everest']]]],
 ['NZ','Nueva Zelanda',-41.3,174.8,'Wellington','Dólar neozelandés',[
   ['¿Cómo se llama la danza guerrera del pueblo maorí?','Haka',['Tango','Hula','Flamenco']],
   ['¿Cómo se llama el pueblo indígena de Nueva Zelanda?','Maorí',['Aborigen','Inuit','Masái']],
   ['¿Qué ave que no vuela es su símbolo nacional?','El kiwi',['El emú','El pingüino','El dodo']]]],
 ['JM','Jamaica',18,-76.8,'Kingston','Dólar jamaiquino',[
   ['¿Qué ritmo nació en Jamaica?','Reggae',['Salsa','Tango','Samba']],
   ['¿Quién fue la gran leyenda del reggae?','Bob Marley',['Elvis Presley','Louis Armstrong','Carlos Gardel']],
   ['¿Qué velocista jamaicano fue el hombre más rápido del mundo?','Usain Bolt',['Carl Lewis','Jesse Owens','Mo Farah']]]],
 ['HK','Hong Kong',22.3,114.2,null,'Dólar de Hong Kong',[
   ['¿En qué año volvió Hong Kong a China?','1997',['1949','1984','2008']],
   ['¿Qué tratado cedió la isla de Hong Kong a Gran Bretaña en 1842?','Tratado de Nankín',['Tratado de Tordesillas','Tratado de Versalles','Tratado de Utrecht']],
   ['¿Cómo se llama su famosa bahía de rascacielos?','Puerto de Victoria',['Puerto de Sídney','Bahía de Tokio','Puerto Pearl']],
   ['¿Con qué eslogan se conoce a Hong Kong, «un país, …»?','Dos sistemas',['Tres mares','Un pueblo','Mil islas']]]],
 ['KE','Kenia',-1.3,36.8,'Nairobi','Chelín keniano',[
   ['¿Cómo se llama el pueblo pastor famoso por sus túnicas rojas?','Masái',['Maorí','Inuit','Tuareg']],
   ['¿Qué animales protagonizan la gran migración del Masái Mara?','Ñus',['Jirafas','Elefantes','Leones']],
   ['¿Qué montaña nevada de Tanzania, la más alta de África, se ve desde el sur de Kenia?','Kilimanjaro',['Everest','Mont Blanc','Aconcagua']]]],
 ['GI','Gibraltar',36.1,-5.35,null,'Libra de Gibraltar',[
   ['¿Qué tratado cedió Gibraltar a Gran Bretaña en 1713?','Tratado de Utrecht',['Tratado de Versalles','Tratado de Tordesillas','Paz de Westfalia']],
   ['¿Qué animales viven sueltos en el Peñón?','Macacos de Berbería',['Lémures','Gorilas','Alpacas']],
   ['¿Qué mar se une con el Atlántico en el estrecho que vigila el Peñón?','El Mediterráneo',['El mar Rojo','El mar Negro','El mar Báltico']],
   ['¿Con qué continente comparte el Peñón el estrecho?','África',['Asia','América','Oceanía']]]],
].map(([code,name,lat,lon,cap,cur,facts]) => ({id:name, name, lat, lon, icon:F(code), cap, cur, facts}));

// ---------- IMPERIO ESPAÑOL (siglos XVI-XVII) ----------
const SP = [
 ['MX','México',19.4,-99.1,'Ciudad de México','Peso mexicano',[
   ['¿Qué pueblo construyó la ciudad de Chichén Itzá?','Los mayas',['Los incas','Los mapuches','Los guaraníes']],
   ['¿Quién conquistó el Imperio azteca?','Hernán Cortés',['Pizarro','Colón','Magallanes']],
   ['¿Cómo se llamaba la capital azteca?','Tenochtitlan',['Cuzco','Tikal','Cartagena']],
   ['¿Cuál de estos alimentos llegó de México a Europa?','El tomate',['La naranja','El arroz','El trigo']]]],
 ['PE','Perú',-12,-77,'Lima','Sol',[
   ['¿Quién conquistó el Imperio inca?','Francisco Pizarro',['Cortés','Balboa','Valdivia']],
   ['¿Cómo se llamaba la capital inca?','Cuzco',['Tenochtitlan','Tikal','Cartagena']],
   ['¿Qué tubérculo andino llegó a Europa y cambió su alimentación?','La patata',['La remolacha','El nabo','La zanahoria']]]],
 ['CO','Colombia',4.7,-74,'Bogotá','Peso colombiano',[
   ['¿Qué leyenda empujó a muchos conquistadores a buscar un hombre cubierto de oro?','El Dorado',['La Atlántida','Shangri-La','La Fuente de la Juventud']],
   ['¿Qué ciudad costera fortificada fue puerto clave del Caribe español?','Cartagena de Indias',['Sevilla','Cádiz','Lisboa']],
   ['¿Cómo se llamó el virreinato creado en 1717 con capital en Santa Fe de Bogotá?','Nueva Granada',['Nueva España','Perú','Río de la Plata']]]],
 ['CL','Chile',-33.4,-70.6,'Santiago','Peso chileno',[
   ['¿Quién fundó Santiago de Chile en 1541?','Pedro de Valdivia',['Pizarro','Cortés','Balboa']],
   ['¿Qué pueblo indígena resistió a los españoles durante siglos?','Los mapuches',['Los aztecas','Los incas','Los taínos']],
   ['¿Qué cordillera recorre Chile de norte a sur?','Los Andes',['Los Alpes','Los Pirineos','Los Urales']]]],
 ['AR','Argentina',-34.6,-58.4,'Buenos Aires','Peso argentino',[
   ['¿Quién fundó Buenos Aires en 1536?','Pedro de Mendoza',['Hernán Cortés','Cristóbal Colón','Pedro de Valdivia']],
   ['¿Cómo se llamó el virreinato creado en 1776 con capital en Buenos Aires?','Virreinato del Río de la Plata',['Nueva España','Perú','Nueva Granada']],
   ['¿Qué baile nació en Buenos Aires?','Tango',['Samba','Flamenco','Salsa']]]],
 ['CU','Cuba',23.1,-82.4,'La Habana','Peso cubano',[
   ['¿En qué año perdió España Cuba?','1898',['1810','1492','1931']],
   ['¿Qué producto enriqueció a la isla?','Azúcar',['Plata','Lana','Té']],
   ['¿Quién llegó a Cuba en 1492?','Cristóbal Colón',['Pizarro','Cortés','Magallanes']]]],
 ['PH','Filipinas',14.6,121,'Manila','Peso filipino',[
   ['¿Qué marino murió en la isla de Mactán en 1521?','Magallanes',['Elcano','Colón','Cortés']],
   ['¿En honor de qué príncipe, luego rey de España, se bautizó el archipiélago?','Felipe II',['Carlos V','Felipe V','Fernando VII']],
   ['¿Con qué puerto de México unía a Filipinas el galeón que cruzaba el Pacífico cada año?','Acapulco',['Veracruz','Cancún','Tampico']]]],
 ['BE','Flandes (Bélgica)',50.8,4.4,'Bruselas','Euro',[
   ['¿Cómo se llamaba la temida infantería española?','Los Tercios',['Las Legiones','Las Falanges','Los Hoplitas']],
   ['¿En qué ciudad flamenca nació el emperador Carlos V?','Gante',['Brujas','Amberes','Lieja']],
   ['¿Cómo se llamó la guerra de 1568 a 1648 contra los Países Bajos rebeldes?','Guerra de los Ochenta Años',['Guerra de los Cien Años','Guerra de las Rosas','Guerra de Sucesión']]]],
 ['PT','Portugal',38.7,-9.1,'Lisboa','Euro',[
   ['¿Qué rey de España pasó a reinar también en Portugal tras la crisis de 1580?','Felipe II',['Carlos I','Fernando el Católico','Alfonso XIII']],
   ['¿En qué año volvió Portugal a ser independiente de la Monarquía hispánica?','1640',['1580','1492','1700']],
   ['¿Qué navegante portugués llegó a la India por mar en 1498?','Vasco da Gama',['Magallanes','Colón','Pizarro']]]],
].map(([code,name,lat,lon,cap,cur,facts]) => ({id:name, name, lat, lon, icon:F(code), cap, cur, facts}));

// ---------- CAMPAÑAS ----------
const DATA = {
 europa: {
   id:'europa', titulo:'Europa actual', icono:'🇪🇺', color:'#2a5d9f',
   desc:'Los 41 países de la Europa de hoy.', home:null, reach:5,
   zoom:1, territorios:EU, flags:true,
   // campos cuya respuesta se adivina por el nombre del país: no se preguntan
   obvias:{'ES':['lang'], 'FR':['cur100','lang'], 'PT':['lang'], 'IT':['lang'], 'DE':['lang'], 'BE':['cur100'], 'LU':['cap','cur100'], 'CH':['cur'], 'AT':['cur100'], 'PL':['lang'], 'CZ':['cur','cur100','lang'], 'SK':['lang'], 'HU':['cur100','lang'], 'RO':['cur','lang'], 'BG':['cur100','trad','lang'], 'SE':['cur','lang'], 'NO':['cur','lang'], 'FI':['cur100'], 'IS':['cur','lang'], 'EE':['cur100','lang'], 'LV':['lang'], 'LT':['cur100','lang'], 'HR':['lang'], 'SI':['lang'], 'RS':['cur','lang'], 'BA':['trad'], 'ME':['lang'], 'MK':['cur','lang'], 'AL':['lang'], 'UA':['lang'], 'BY':['cur'], 'MD':['cur'], 'RU':['cur','lang'], 'AD':['cap']}, vista:{lon:[-26,46], lat:[33,68]}, r:13,
   campos:[
     {k:'cap', t:'¿Cuál es la capital de {name}?'},
     {k:'cur', t:'¿Qué moneda usa hoy {name}?'},
     {k:'cur100', t:'¿Qué moneda se usaba en {name} hacia 1926?'},
     {k:'trad', t:'¿Cuál de estas cosas es típica de {name}?'},
     {k:'lang', t:'¿Cuál es la lengua oficial de {name}?'}],
   extras:{ cur100:['Rublo zarista','Corona austrohúngara','Marco finlandés','Peso','Chelín'], cur:['Dólar','Yen','Peso','Libra egipcia'] }
 },
 roma: {
   id:'roma', titulo:'Imperio Romano', icono:'🏛️', color:'#8a2b2b',
   desc:'Año 117 d.C.: Trajano lleva el Imperio a su máxima extensión.',
   home:{id:'Italia', name:'Italia (Roma)', lat:41.9, lon:12.5, icon:F('IT')}, reach:9,
   obvias:{'Acaya (Grecia)':['mod'], 'Egipto':['mod'], 'Siria':['mod']},
   territorios:RM, vista:{lon:[-12,46], lat:[27,57]}, r:15,
   campos:[
     {k:'mod', t:'¿Qué país actual ocupa en buena parte la antigua {name}?'},
     {k:'city', t:'¿Cuál era una gran ciudad romana de {name}?'}],
   extras:{ city:['Pompeya','Ostia','Tarento','Mediolanum (Milán)'], mod:['Italia','Portugal','Turquía','Marruecos'] }
 },
 britanico: {
   id:'britanico', titulo:'Imperio Británico', icono:'👑', color:'#5a2a7a',
   desc:'Hacia 1920: «el imperio en el que nunca se pone el sol».',
   home:{id:'Reino Unido', name:'Reino Unido (Londres)', lat:51.5, lon:-0.1, icon:F('GB')}, reach:0,
   obvias:{'India':['cur'], 'Canadá':['cur'], 'Australia':['cur'], 'Jamaica':['cur'], 'Hong Kong':['cur'], 'Kenia':['cur'], 'Gibraltar':['cur']},
   territorios:BR, vista:{lon:[-130,180], lat:[-50,75]}, r:14,
   campos:[
     {k:'cap', t:'¿Cuál es la capital de {name}?'},
     {k:'cur', t:'¿Qué moneda usa hoy {name}?'}],
   extras:{ cap:['Sídney','Toronto','Bombay','Johannesburgo'], cur:['Dólar estadounidense','Libra esterlina','Yen','Peso'] },
   t_cap:{'Sudáfrica':'¿Cuál es la capital administrativa de Sudáfrica?'}
 },
 espanol: {
   id:'espanol', titulo:'Imperio Español', icono:'🏰', color:'#a8741a',
   desc:'Siglos XVI y XVII: «donde nunca se pone el sol».',
   home:{id:'España', name:'España (Madrid)', lat:40.4, lon:-3.7, icon:F('ES')}, reach:0,
   obvias:{'México':['cap','cur'], 'Colombia':['cur'], 'Chile':['cur'], 'Argentina':['cur'], 'Cuba':['cur'], 'Filipinas':['cur']},
   territorios:SP, vista:{lon:[-110,130], lat:[-57,57]}, r:13,
   campos:[
     {k:'cap', t:'¿Cuál es la capital actual de {name}?'},
     {k:'cur', t:'¿Qué moneda usa hoy {name}?'}],
   extras:{ cap:['Barcelona','Sevilla','Río de Janeiro','São Paulo'], cur:['Dólar estadounidense','Real','Peso uruguayo','Bolívar'] }
 }
};
if (typeof module !== 'undefined') module.exports = { DATA, F };
