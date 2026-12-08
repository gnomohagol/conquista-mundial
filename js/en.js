// Traducción al inglés de los datos. Formato: "texto en español|English text" (una línea por cadena).
// Las cadenas que son iguales en ambos idiomas van en EN_SAME. tests/test.js comprueba que no falte ninguna.
const EN_PAIRS = `
Europa actual|Present-day Europe
Los 41 países de la Europa de hoy.|The 41 countries of Europe today.
¿Cuál es la capital de {name}?|What is the capital of {name}?
¿Qué moneda usa hoy {name}?|Which currency does {name} use today?
¿Qué moneda se usaba en {name} hacia 1926?|Which currency was used in {name} around 1926?
¿Cuál de estas cosas es típica de {name}?|Which of these is typical of {name}?
¿Cuál es la lengua oficial de {name}?|What is the official language of {name}?
Rublo zarista|Tsarist rouble
Corona austrohúngara|Austro-Hungarian krone
Marco finlandés|Finnish markka
Chelín|Shilling
Dólar|Dollar
Libra egipcia|Egyptian pound
España|Spain
Peseta|Peseta
Español|Spanish
Francia|France
París|Paris
Franco francés|French franc
Fiesta nacional del 14 de julio|Bastille Day (14 July)
Francés|French
Lisboa|Lisbon
Portugués|Portuguese
Italia|Italy
Roma|Rome
Pizza napolitana|Neapolitan pizza
Italiano|Italian
Alemania|Germany
Berlín|Berlin
Alemán|German
Reino Unido|United Kingdom
Londres|London
Libra esterlina|Pound sterling
El té de las cinco|Afternoon tea
Inglés|English
Irlanda|Ireland
Dublín|Dublin
Día de San Patricio|St Patrick's Day
Países Bajos|Netherlands
Ámsterdam|Amsterdam
Florín|Guilder
Zuecos de madera y tulipanes|Wooden clogs and tulips
Neerlandés|Dutch
Bélgica|Belgium
Bruselas|Brussels
Franco belga|Belgian franc
Gofres y chocolate|Waffles and chocolate
Luxemburgo|Luxembourg
Franco luxemburgués|Luxembourg franc
Procesión danzante de Echternach|Echternach dancing procession
Suiza|Switzerland
Berna|Bern
Franco suizo|Swiss franc
Fondue de queso|Cheese fondue
Viena|Vienna
Chelín austriaco|Austrian schilling
El vals de Viena|The Viennese waltz
Polonia|Poland
Varsovia|Warsaw
Esloti|Złoty
Pierogi (empanadillas)|Pierogi (filled dumplings)
Polaco|Polish
Chequia|Czechia
Praga|Prague
Corona checa|Czech koruna
Corona checoslovaca|Czechoslovak koruna
Cerveza pilsner|Pilsner beer
Checo|Czech
Eslovaquia|Slovakia
Bryndzové halušky (ñoquis con queso de oveja)|Bryndzové halušky (dumplings with sheep cheese)
Eslovaco|Slovak
Hungría|Hungary
Forinto|Forint
Corona húngara|Hungarian korona
Gulash|Goulash
Húngaro|Hungarian
Rumanía|Romania
Bucarest|Bucharest
Leu rumano|Romanian leu
Mărțișor (cordón de primavera)|Mărțișor (spring cord)
Rumano|Romanian
Sofía|Sofia
Lev búlgaro|Bulgarian lev
Yogur búlgaro|Bulgarian yoghurt
Búlgaro|Bulgarian
Grecia|Greece
Atenas|Athens
Dracma|Drachma
Moussaka y romper platos|Moussaka and plate smashing
Griego|Greek
Dinamarca|Denmark
Copenhague|Copenhagen
Corona danesa|Danish krone
Danés|Danish
Suecia|Sweden
Estocolmo|Stockholm
Corona sueca|Swedish krona
Fiesta de Santa Lucía|Saint Lucy's Day
Sueco|Swedish
Noruega|Norway
Corona noruega|Norwegian krone
Celebración del 17 de mayo|17 May celebrations
Noruego|Norwegian
Finlandia|Finland
Islandia|Iceland
Reikiavik|Reykjavik
Corona islandesa|Icelandic króna
Las sagas vikingas|The Viking sagas
Islandés|Icelandic
Marca estonia|Estonian mark
Festival de la canción|Song festival
Estonio|Estonian
Letonia|Latvia
Fiesta de Jāņi (solsticio de verano)|Jāņi (midsummer festival)
Letón|Latvian
Lituania|Lithuania
Vilna|Vilnius
Cepelinai (dumplings de patata)|Cepelinai (potato dumplings)
Lituano|Lithuanian
Croacia|Croatia
Dinar yugoslavo|Yugoslav dinar
La corbata|The necktie
Croata|Croatian
Eslovenia|Slovenia
Liubliana|Ljubljana
Colmenas pintadas|Painted beehives
Esloveno|Slovene
Belgrado|Belgrade
Dinar serbio|Serbian dinar
El kolo (danza en corro)|The kolo (circle dance)
Serbio|Serbian
Bosnia y Herzegovina|Bosnia and Herzegovina
Marco convertible|Convertible mark
Café bosnio en jezva|Bosnian coffee in a džezva
Njeguški pršut (jamón ahumado)|Njeguški pršut (smoked ham)
Montenegrino|Montenegrin
Macedonia del Norte|North Macedonia
Skopie|Skopje
Denar macedonio|Macedonian denar
Tavče gravče (judías al horno)|Tavče gravče (baked beans)
Macedonio|Macedonian
La besa (palabra de honor)|Besa (word of honour)
Albanés|Albanian
Ucrania|Ukraine
Kiev|Kyiv
Grivna|Hryvnia
Rublo soviético|Soviet rouble
Borsch y huevos pysanky|Borscht and pysanky eggs
Ucraniano|Ukrainian
Bielorrusia|Belarus
Rublo bielorruso|Belarusian rouble
Draniki (tortitas de patata)|Draniki (potato pancakes)
Moldavia|Moldova
Chisináu|Chișinău
Leu moldavo|Moldovan leu
Fiesta nacional del vino|National Wine Day
Rusia|Russia
Moscú|Moscow
Rublo ruso|Russian rouble
Matrioskas|Matryoshka dolls
Ruso|Russian
La Valeta|Valletta
El luzzu (barca de colores)|The luzzu (colourful boat)
Chipre|Cyprus
Queso halloumi|Halloumi cheese
El contrapàs (danza)|The contrapàs (dance)
Imperio Romano|Roman Empire
Año 117 d.C.: Trajano lleva el Imperio a su máxima extensión.|AD 117: Trajan takes the Empire to its greatest extent.
Italia (Roma)|Italy (Rome)
¿Qué país actual ocupa en buena parte la antigua {name}?|Which modern country covers much of ancient {name}?
¿Cuál era una gran ciudad romana de {name}?|Which was a great Roman city in {name}?
Pompeya|Pompeii
Tarento|Tarentum
Mediolanum (Milán)|Mediolanum (Milan)
Turquía|Turkey
Marruecos|Morocco
¿Qué emperador, nacido en Itálica (Hispania), llevó el Imperio a su mayor extensión?|Which emperor, born in Italica (Hispania), took the Empire to its greatest extent?
Trajano|Trajan
Nerón|Nero
Calígula|Caligula
Augusto|Augustus
En las minas de Las Médulas (Hispania) los romanos extraían…|At the Las Médulas mines (Hispania) the Romans extracted…
Oro|Gold
Sal|Salt
Seda|Silk
Carbón|Coal
¿Qué otro emperador de origen hispano sucedió a Trajano?|Which other emperor with Hispanic roots succeeded Trajan?
Adriano|Hadrian
Constantino|Constantine
Vespasiano|Vespasian
Galia|Gaul
¿Quién conquistó la Galia entre el 58 y el 50 a.C.?|Who conquered Gaul between 58 and 50 BC?
Julio César|Julius Caesar
Escipión|Scipio
Pompeyo|Pompey
Aníbal|Hannibal
¿Qué jefe galo resistió a César en Alesia?|Which Gallic chief resisted Caesar at Alesia?
Vercingétorix|Vercingetorix
Arminio|Arminius
Viriato|Viriathus
¿Qué famoso cómic cuenta la resistencia de una aldea gala a Roma?|Which famous comic tells of a Gaulish village resisting Rome?
Astérix|Asterix
Tintín|Tintin
Mortadelo|Mortadelo
Britania|Britannia
Londinium (Londres)|Londinium (London)
¿Qué emperador mandó levantar un muro que cruzaba Britania?|Which emperor ordered a wall built across Britannia?
Claudio|Claudius
Marco Aurelio|Marcus Aurelius
¿Qué reina de los icenos lideró una gran revuelta contra Roma en el 60 d.C.?|Which queen of the Iceni led a great revolt against Rome in AD 60?
¿Qué emperador inició la conquista de Britania en el año 43?|Which emperor began the conquest of Britannia in AD 43?
Germania|Germania
Colonia Agrippina (Colonia)|Colonia Agrippina (Cologne)
¿Qué batalla del año 9 d.C. aniquiló tres legiones romanas?|Which battle in AD 9 wiped out three Roman legions?
Teutoburgo|Teutoburg Forest
Cannas|Cannae
Accio|Actium
¿Qué jefe germano lideró esa victoria?|Which Germanic chief led that victory?
Atila|Attila
Alarico|Alaric
¿Qué río era la frontera natural del Imperio en Germania?|Which river was the Empire's natural frontier in Germania?
El Rin|The Rhine
El Tíber|The Tiber
El Nilo|The Nile
El Ebro|The Ebro
¿Qué emperador conquistó Dacia (años 101-106)?|Which emperor conquered Dacia (AD 101–106)?
Tiberio|Tiberius
¿Qué monumento de Roma narra en espiral la conquista de Dacia?|Which monument in Rome tells the conquest of Dacia in a spiral?
La Columna de Trajano|Trajan's Column
El Coliseo|The Colosseum
El Panteón|The Pantheon
El Arco de Tito|The Arch of Titus
¿Qué lengua actual desciende del latín hablado en Dacia?|Which modern language descends from the Latin spoken in Dacia?
Acaya (Grecia)|Achaea (Greece)
Corinto|Corinth
¿Cómo llamaban los romanos a Zeus?|What did the Romans call Zeus?
Júpiter|Jupiter
Marte|Mars
Neptuno|Neptune
Vulcano|Vulcan
¿Qué ciudad griega fue arrasada por Roma en el 146 a.C.?|Which Greek city did Rome raze in 146 BC?
Esparta|Sparta
Delfos|Delphi
¿Qué emperador admirador de Grecia terminó el templo de Zeus Olímpico en Atenas?|Which Greece-loving emperor finished the Temple of Olympian Zeus in Athens?
Egipto|Egypt
Alejandría|Alexandria
¿Qué reina de Egipto se alió con Marco Antonio?|Which queen of Egypt allied with Mark Antony?
¿Qué río hacía de Egipto el granero de Roma?|Which river made Egypt the breadbasket of Rome?
El Danubio|The Danube
¿Cuál de las siete maravillas del mundo antiguo estaba en Alejandría?|Which of the seven wonders of the ancient world stood at Alexandria?
El faro|The lighthouse
El coloso|The colossus
El mausoleo|The mausoleum
Los jardines colgantes|The hanging gardens
¿Qué ciudad australiana tiene un famoso teatro de ópera con forma de velas?|Which Australian city has a famous sail-shaped opera house?
Sídney|Sydney
¿Qué mar se une con el Atlántico en el estrecho que vigila el Peñón?|Which sea meets the Atlantic in the strait the Rock overlooks?
El Mediterráneo|The Mediterranean
El mar Rojo|The Red Sea
El mar Negro|The Black Sea
El mar Báltico|The Baltic Sea
¿Con qué puerto de México unía a Filipinas el galeón que cruzaba el Pacífico cada año?|Which Mexican port did the yearly Pacific galleon link with the Philippines?
¿Qué pueblo construyó la ciudad de Chichén Itzá?|Which people built the city of Chichén Itzá?
Los mayas|The Maya
Los guaraníes|The Guaraní
¿Cómo se llaman los chorros de agua caliente que brotan del suelo en Islandia?|What are the jets of hot water that burst from the ground in Iceland called?
Géiseres|Geysers
Fiordos|Fjords
Atolones|Atolls
Oasis|Oases
¿Con qué título fue proclamada la reina Victoria sobre la India en 1876?|What title over India was Queen Victoria given in 1876?
Emperatriz|Empress
Duquesa|Duchess
Virreina|Vicereine
Princesa|Princess
¿Qué gran faro se alzaba en Alejandría?|Which great lighthouse stood at Alexandria?
El Faro de Alejandría|The Lighthouse of Alexandria
El Coloso de Rodas|The Colossus of Rhodes
El Mausoleo de Halicarnaso|The Mausoleum at Halicarnassus
Los Jardines Colgantes|The Hanging Gardens
Siria|Syria
Antioquía|Antioch
¿Qué reina de Palmira desafió a Roma en el siglo III?|Which queen of Palmyra defied Rome in the 3rd century?
¿Qué ciudad caravanera siria es famosa por sus columnas?|Which Syrian caravan city is famous for its columns?
Palmira|Palmyra
Éfeso|Ephesus
Según la tradición, Pablo se convirtió en el camino a…|According to tradition, Paul was converted on the road to…
Damasco|Damascus
Jerusalén|Jerusalem
África|Africa
Túnez|Tunisia
Cartago|Carthage
¿Qué general cartaginés cruzó los Alpes con elefantes?|Which Carthaginian general crossed the Alps with elephants?
¿Qué guerras enfrentaron a Roma y Cartago?|Which wars were fought between Rome and Carthage?
Las Guerras Púnicas|The Punic Wars
Las Guerras Médicas|The Greco-Persian Wars
Las Guerras Galas|The Gallic Wars
Las Guerras Dácicas|The Dacian Wars
¿Quién destruyó Cartago en el 146 a.C.?|Who destroyed Carthage in 146 BC?
Escipión Emiliano|Scipio Aemilianus
Imperio Británico|British Empire
Hacia 1920: «el imperio en el que nunca se pone el sol».|Around 1920: “the empire on which the sun never sets”.
Reino Unido (Londres)|United Kingdom (London)
Sídney|Sydney
Johannesburgo|Johannesburg
Dólar estadounidense|US dollar
Sudáfrica|South Africa
¿Cuál es la capital administrativa de Sudáfrica?|What is the administrative capital of South Africa?
Nueva Delhi|New Delhi
Rupia india|Indian rupee
La reina Victoria fue proclamada en 1876…|In 1876 Queen Victoria was proclaimed…
Emperatriz de la India|Empress of India
Reina de África|Queen of Africa
Duquesa de Delhi|Duchess of Delhi
Virreina de Bengala|Vicereine of Bengal
¿Quién lideró la independencia india con la no violencia?|Who led India's independence through non-violence?
Bolívar|Bolívar
¿En qué ciudad india está el Taj Mahal?|In which Indian city is the Taj Mahal?
Calcuta|Calcutta
Madrás|Madras
Canadá|Canada
Dólar canadiense|Canadian dollar
¿Qué hoja aparece en su bandera?|Which leaf appears on its flag?
Hoja de arce|Maple leaf
Trébol|Clover
Roble|Oak
Olivo|Olive
¿Cuáles son sus dos idiomas oficiales?|What are its two official languages?
Inglés y francés|English and French
Inglés y español|English and Spanish
Inglés y alemán|English and German
Francés y holandés|French and Dutch
¿Qué cataratas comparte con Estados Unidos?|Which waterfalls does it share with the United States?
Niágara|Niagara
Iguazú|Iguazú
Salto Ángel|Angel Falls
Dólar australiano|Australian dollar
¿Qué dos animales aparecen en su escudo?|Which two animals appear on its coat of arms?
Canguro y emú|Kangaroo and emu
Koala y dingo|Koala and dingo
Canguro y koala|Kangaroo and koala
Emú y ornitorrinco|Emu and platypus
¿Cómo se llama la gran roca sagrada aborigen del desierto?|What is the great sacred Aboriginal rock in the desert called?
¿Qué edificio con forma de velas hay en Sídney?|Which sail-shaped building stands in Sydney?
La Ópera de Sídney|Sydney Opera House
El Big Ben|Big Ben
La Ópera Garnier|Palais Garnier
¿Quién fue el primer presidente negro tras el apartheid?|Who was the first Black president after apartheid?
Johannesburgo nació de la fiebre del…|Johannesburg was born from a rush for…
Plata|Silver
Petróleo|Oil
Cobre|Copper
¿Qué montaña de cima plana domina Ciudad del Cabo?|Which flat-topped mountain overlooks Cape Town?
Montaña de la Mesa|Table Mountain
Nueva Zelanda|New Zealand
Dólar neozelandés|New Zealand dollar
¿Cómo se llama la danza guerrera del pueblo maorí?|What is the Māori war dance called?
¿Cómo se llama el pueblo indígena de Nueva Zelanda?|What are the Indigenous people of New Zealand called?
Maorí|Māori
Aborigen|Aboriginal
Masái|Maasai
¿Qué ave que no vuela es su símbolo nacional?|Which flightless bird is its national symbol?
El kiwi|The kiwi
El emú|The emu
El pingüino|The penguin
El dodo|The dodo
Dólar jamaiquino|Jamaican dollar
¿Qué ritmo nació en Jamaica?|Which music was born in Jamaica?
¿Quién fue la gran leyenda del reggae?|Who was the great legend of reggae?
¿Qué velocista jamaicano fue el hombre más rápido del mundo?|Which Jamaican sprinter was the fastest man in the world?
Dólar de Hong Kong|Hong Kong dollar
¿En qué año volvió Hong Kong a China?|In which year did Hong Kong return to China?
¿Qué tratado cedió la isla de Hong Kong a Gran Bretaña en 1842?|Which treaty ceded Hong Kong Island to Britain in 1842?
Tratado de Nankín|Treaty of Nanking
Tratado de Tordesillas|Treaty of Tordesillas
Tratado de Versalles|Treaty of Versailles
Tratado de Utrecht|Treaty of Utrecht
¿Cómo se llama su famosa bahía de rascacielos?|What is its famous skyscraper-lined harbour called?
Puerto de Victoria|Victoria Harbour
Puerto de Sídney|Sydney Harbour
Bahía de Tokio|Tokyo Bay
Puerto Pearl|Pearl Harbor
¿Con qué eslogan se conoce a Hong Kong, «un país, …»?|Which slogan applies to Hong Kong: “one country, …”?
Dos sistemas|Two systems
Tres mares|Three seas
Un pueblo|One people
Mil islas|A thousand islands
Kenia|Kenya
Chelín keniano|Kenyan shilling
¿Cómo se llama el pueblo pastor famoso por sus túnicas rojas?|Which herding people are famous for their red robes?
¿Qué animales protagonizan la gran migración del Masái Mara?|Which animals star in the Great Migration of the Maasai Mara?
Ñus|Wildebeest
Jirafas|Giraffes
Elefantes|Elephants
Leones|Lions
¿Qué montaña nevada de Tanzania, la más alta de África, se ve desde el sur de Kenia?|Which snow-capped mountain in Tanzania, the highest in Africa, can be seen from southern Kenya?
Libra de Gibraltar|Gibraltar pound
¿Qué tratado cedió Gibraltar a Gran Bretaña en 1713?|Which treaty ceded Gibraltar to Britain in 1713?
Paz de Westfalia|Peace of Westphalia
¿Qué animales viven sueltos en el Peñón?|Which animals roam free on the Rock?
Macacos de Berbería|Barbary macaques
Lémures|Lemurs
Gorilas|Gorillas
¿Qué estrecho vigila el Peñón?|Which strait does the Rock overlook?
El estrecho de Gibraltar|The Strait of Gibraltar
El Bósforo|The Bosphorus
El estrecho de Ormuz|The Strait of Hormuz
Los Dardanelos|The Dardanelles
¿Con qué continente comparte el Peñón el estrecho?|Which continent lies across the strait from the Rock?
América|America
Oceanía|Oceania
Imperio Español|Spanish Empire
Siglos XVI y XVII: «donde nunca se pone el sol».|16th and 17th centuries: “where the sun never sets”.
España (Madrid)|Spain (Madrid)
¿Cuál es la capital actual de {name}?|What is the capital of {name} today?
Sevilla|Seville
Río de Janeiro|Rio de Janeiro
Real|Brazilian real
Peso uruguayo|Uruguayan peso
México|Mexico
Ciudad de México|Mexico City
Peso mexicano|Mexican peso
¿Quién conquistó el Imperio azteca?|Who conquered the Aztec Empire?
Colón|Columbus
Magallanes|Magellan
¿Cómo se llamaba la capital azteca?|What was the Aztec capital called?
Cuzco|Cusco
¿Cuál de estos alimentos llegó de México a Europa?|Which of these foods reached Europe from Mexico?
El tomate|The tomato
La naranja|The orange
El arroz|Rice
El trigo|Wheat
Perú|Peru
¿Quién conquistó el Imperio inca?|Who conquered the Inca Empire?
¿Cómo se llamaba la capital inca?|What was the Inca capital called?
¿Qué tubérculo andino llegó a Europa y cambió su alimentación?|Which Andean tuber reached Europe and changed its diet?
La patata|The potato
La remolacha|The beetroot
El nabo|The turnip
La zanahoria|The carrot
Peso colombiano|Colombian peso
¿Qué leyenda empujó a muchos conquistadores a buscar un hombre cubierto de oro?|Which legend drove many conquistadors to seek a man covered in gold?
La Atlántida|Atlantis
La Fuente de la Juventud|The Fountain of Youth
¿Qué ciudad costera fortificada fue puerto clave del Caribe español?|Which fortified coastal city was a key port of the Spanish Caribbean?
Cádiz|Cadiz
¿Cómo se llamó el virreinato creado en 1717 con capital en Santa Fe de Bogotá?|What was the viceroyalty created in 1717 with its capital at Santa Fe de Bogotá called?
Nueva Granada|New Granada
Nueva España|New Spain
Peso chileno|Chilean peso
¿Quién fundó Santiago de Chile en 1541?|Who founded Santiago de Chile in 1541?
¿Qué pueblo indígena resistió a los españoles durante siglos?|Which Indigenous people resisted the Spanish for centuries?
Los mapuches|The Mapuche
Los aztecas|The Aztecs
Los incas|The Incas
Los taínos|The Taíno
¿Qué cordillera recorre Chile de norte a sur?|Which mountain range runs the length of Chile?
Los Andes|The Andes
Los Alpes|The Alps
Los Pirineos|The Pyrenees
Los Urales|The Urals
Peso argentino|Argentine peso
¿Quién fundó Buenos Aires en 1536?|Who founded Buenos Aires in 1536?
Cristóbal Colón|Christopher Columbus
¿Cómo se llamó el virreinato creado en 1776 con capital en Buenos Aires?|What was the viceroyalty created in 1776 with its capital at Buenos Aires called?
Virreinato del Río de la Plata|Viceroyalty of the Río de la Plata
Río de la Plata|Río de la Plata
¿Qué baile nació en Buenos Aires?|Which dance was born in Buenos Aires?
La Habana|Havana
Peso cubano|Cuban peso
¿En qué año perdió España Cuba?|In which year did Spain lose Cuba?
¿Qué producto enriqueció a la isla?|Which product made the island rich?
Azúcar|Sugar
Lana|Wool
Té|Tea
¿Quién llegó a Cuba en 1492?|Who reached Cuba in 1492?
Filipinas|Philippines
Peso filipino|Philippine peso
¿Qué marino murió en la isla de Mactán en 1521?|Which navigator died on Mactan Island in 1521?
¿En honor de qué príncipe, luego rey de España, se bautizó el archipiélago?|The archipelago was named in honour of which prince, later king of Spain?
Felipe II|Philip II
Carlos V|Charles V
Felipe V|Philip V
Fernando VII|Ferdinand VII
¿Cómo se llamaba el galeón anual que cruzaba el Pacífico?|What was the yearly galleon that crossed the Pacific called?
Galeón de Manila|Manila galleon
Armada Invencible|Invincible Armada
Nao Victoria|The Victoria (ship)
Santa María|Santa María
Flandes (Bélgica)|Flanders (Belgium)
¿Cómo se llamaba la temida infantería española?|What was the feared Spanish infantry called?
Los Tercios|The Tercios
Las Legiones|The Legions
Las Falanges|The Phalanxes
Los Hoplitas|The Hoplites
¿En qué ciudad flamenca nació el emperador Carlos V?|In which Flemish city was Emperor Charles V born?
Gante|Ghent
Brujas|Bruges
Amberes|Antwerp
Lieja|Liège
¿Cómo se llamó la guerra de 1568 a 1648 contra los Países Bajos rebeldes?|What was the 1568–1648 war against the rebel Netherlands called?
Guerra de los Ochenta Años|Eighty Years' War
Guerra de los Cien Años|Hundred Years' War
Guerra de las Rosas|Wars of the Roses
Guerra de Sucesión|War of Succession
¿Qué rey de España pasó a reinar también en Portugal tras la crisis de 1580?|Which king of Spain also became ruler of Portugal after the crisis of 1580?
Carlos I|Charles I
Fernando el Católico|Ferdinand the Catholic
Alfonso XIII|Alfonso XIII
¿En qué año volvió Portugal a ser independiente de la Monarquía hispánica?|In which year did Portugal regain independence from the Spanish Monarchy?
¿Qué navegante portugués llegó a la India por mar en 1498?|Which Portuguese navigator reached India by sea in 1498?
¿En qué ciudad se conserva el acueducto romano de dos pisos de arcos?|Which city is home to the Roman aqueduct with two tiers of arches?
Segovia|Segovia
Mérida|Mérida
Tarragona|Tarragona
Cádiz|Cádiz
¿Qué nombre romano recibió la actual Mérida?|What was the Roman name of modern Mérida?
Augusta Emerita|Augusta Emerita
Tarraco|Tarraco
Gades|Gades
Caesaraugusta|Caesaraugusta
¿Con qué emperador se fundó la colonia de veteranos de Mérida?|Under which emperor was the veterans' colony at Mérida founded?
Augusto|Augustus
Claudio|Claudius
Trajano|Trajan
Adriano|Hadrian
¿Qué ciudad actual está en el extremo sur del recorrido de la Vía Augusta?|Which present-day city lies at the southern end of the Via Augusta?
Girona|Girona
Barcelona|Barcelona
¿Qué recinto de la Mérida romana se destinaba a las carreras de carros?|Which venue in Roman Mérida was used for chariot racing?
El circo|The circus
El teatro|The theatre
El foro|The forum
Las termas|The baths
¿Qué recurso usaron los romanos para deshacer el terreno en Las Médulas?|What did the Romans use to break up the terrain at Las Médulas?
Agua conducida por canales|Water channelled through canals
Fuego de hornos|Fire from kilns
Arena húmeda|Wet sand
Aceite calentado|Heated oil
¿Qué escritor y filósofo destaca el Ministerio de Cultura entre los autores de la Hispania romana?|Which philosopher and writer does Spain's culture ministry highlight among the authors of Roman Hispania?
Séneca|Seneca
Cicerón|Cicero
Plinio el Joven|Pliny the Younger
Tácito|Tacitus
¿A qué ciudad llevaba agua el acueducto del Pont du Gard?|Which city did the Pont du Gard aqueduct supply with water?
Nimes|Nîmes
Arlés|Arles
Orange|Orange
Lyon|Lyon
¿Para qué se construyó el Pont du Gard?|Why was the Pont du Gard built?
Para transportar agua|To carry water
Para embarcar mercancías|To load cargo
Para defender una muralla|To defend a wall
Para celebrar carreras|To hold races
¿Qué río cruza el Pont du Gard?|Which river does the Pont du Gard cross?
El Gardon|The Gardon
El Ródano|The Rhône
El Saona|The Saône
El Loira|The Loire
¿Qué ciudad de la Provenza conserva un teatro romano célebre por su muro de escena?|Which town in Provence has a Roman theatre famous for its stage wall?
Vienne|Vienne
Narbona|Narbonne
¿Sobre qué río se sitúa Arlés?|On which river does Arles stand?
El Garona|The Garonne
¿Qué monumento romano de Orange se convirtió en una fortificación medieval?|Which Roman monument in Orange was turned into a medieval fortification?
El arco triunfal|The triumphal arch
El anfiteatro|The amphitheatre
El acueducto|The aqueduct
¿Qué recinto de Arlés se construyó en la ladera para que el público viera las representaciones?|Which venue in Arles was built against a slope for audiences to watch plays?
¿Qué canal separaba el sur de Britania de las provincias romanas de la Galia?|Which channel separated southern Britannia from the Roman provinces in Gaul?
Canal de la Mancha|English Channel
Canal de Bristol|Bristol Channel
Canal del Norte|North Channel
Canal de San Jorge|St George's Channel
¿Qué ocurrió primero?|Which happened first?
La invasión de Claudio|Claudius's invasion
La revuelta de Boudica|Boudica's revolt
La construcción del muro de Adriano|The building of Hadrian's Wall
La construcción del muro de Antonino|The building of the Antonine Wall
¿Qué muro romano queda más al norte?|Which Roman wall lies farther north?
El muro de Antonino|The Antonine Wall
El muro de Adriano|Hadrian's Wall
La muralla de Londinium|The wall of Londinium
La muralla de Verulamium|The wall of Verulamium
¿En qué año ordenó Adriano construir su muro en Britania?|In what year did Hadrian order the wall in Britannia to be built?
122 d. C.|AD 122
43 d. C.|AD 43
60 d. C.|AD 60
208 d. C.|AD 208
¿Qué gobernante dirigió una campaña al norte del muro de Antonino a partir del 208 d. C.?|Which ruler led a campaign north of the Antonine Wall from AD 208?
Septimio Severo|Septimius Severus
Nerón|Nero
¿Qué nombre recibe la antigua línea de fuertes entre Corbridge y Carlisle que precedió al muro de Adriano?|What is the name of the early line of forts between Corbridge and Carlisle that preceded Hadrian's Wall?
Stanegate|Stanegate
Vía Augusta|Via Augusta
Vía Apia|Appian Way
Vía Egnatia|Via Egnatia
¿Qué fuerte romano se conoce hoy como Chesterholm?|Which Roman fort is now known as Chesterholm?
Vindolanda|Vindolanda
Banna|Banna
Segedunum|Segedunum
Cilurnum|Cilurnum
¿Cuál de estos ríos pasa por la antigua colonia romana de Tréveris?|Which of these rivers flows through the Roman colony of Trier?
El Mosela|The Moselle
El Meno|The Main
El Neckar|The Neckar
El Weser|The Weser
¿Qué puerta romana de Tréveris destaca por sus dos torres semicirculares?|Which Roman gate in Trier is known for its two semicircular towers?
Porta Nigra|Porta Nigra
Porta Maggiore|Porta Maggiore
Puerta de Marte|Porte de Mars
Puerta de Augusto|Gate of Augustus
¿En qué siglo nació Tréveris como colonia romana?|In which century was Trier established as a Roman colony?
Siglo I d. C.|1st century AD
Siglo III d. C.|3rd century AD
Siglo IV d. C.|4th century AD
Siglo V d. C.|5th century AD
¿Qué emperador da nombre al periodo en que se levantaron las Termas Imperiales y el Aula Palatina de Tréveris?|Which emperor gives his name to the period when the Imperial Baths and Aula Palatina at Trier were built?
Constantino|Constantine
¿Cuál era la función original del Aula Palatina de Tréveris?|What was the original purpose of the Aula Palatina in Trier?
Sala de audiencias imperiales|Imperial audience hall
Mercado cubierto|Indoor market
Anfiteatro|Amphitheatre
Muelle|Wharf
¿Qué construcción de Tréveris permitía cruzar el Mosela?|Which structure in Trier made it possible to cross the Moselle?
Un puente|A bridge
Un anfiteatro|An amphitheatre
Una basílica|A basilica
Unas termas|Baths
¿Qué función comercial cumplía la colonia de Tréveris para las fortalezas del Rin?|What commercial role did Trier play for the forts on the Rhine?
Las abastecía|It supplied them
Fabricaba vidrio para Egipto|It made glass for Egypt
Organizaba sus elecciones|It organised their elections
Acuñaba su propia moneda para Britania|It minted its own currency for Britain
¿Cómo se llama el conjunto montañoso donde están las seis fortalezas dacias inscritas por la UNESCO?|Which mountains contain the six Dacian fortresses listed by UNESCO?
Montes de Orăștie|Orăștie Mountains
Montes Ródope|Rhodope Mountains
Montes Pindo|Pindus Mountains
Montes Tatras|Tatra Mountains
¿Cuál de estos yacimientos fue la capital del reino dacio?|Which of these sites was the capital of the Dacian kingdom?
Sarmizegetusa Regia|Sarmizegetusa Regia
Ulpia Traiana Sarmizegetusa|Ulpia Traiana Sarmizegetusa
Palmira|Palmyra
Lugdunum|Lugdunum
¿Cuántas fortificaciones forman el conjunto dacio inscrito en los montes de Orăștie?|How many forts make up the listed Dacian site in the Orăștie Mountains?
Seis|Six
Cuatro|Four
Ocho|Eight
Diez|Ten
¿Qué rey dacio gobernaba en el siglo I a. C., antes de la conquista romana?|Which Dacian king reigned in the 1st century BC, before the Roman conquest?
Burebista|Burebista
Decebalo|Decebalus
Arminio|Arminius
Vercingétorix|Vercingetorix
¿En qué siglo se estableció la frontera de la provincia romana de Dacia?|In which century was the frontier of Roman Dacia established?
Siglo II d. C.|2nd century AD
Siglo I a. C.|1st century BC
¿Qué elementos naturales aprovechaban los romanos al trazar la frontera de Dacia?|Which natural features did the Romans use for the frontier of Dacia?
Montañas y ríos|Mountains and rivers
Desiertos y oasis|Deserts and oases
Dunas y acantilados marinos|Dunes and sea cliffs
Fiordos e islas oceánicas|Fjords and oceanic islands
¿Hasta qué siglo sobrevivió la frontera de la provincia romana de Dacia?|Until which century did the frontier of Roman Dacia survive?
Siglo VII d. C.|7th century AD
`;
// Iguales en los dos idiomas
const EN_SAME = `Peso|Yen|Madrid|Euro|Flamenco|Portugal|Escudo|Fado|Lira|Reichsmark|Oktoberfest|Austria|Bratislava|Budapest|Bulgaria|Hygge|Oslo|Helsinki|Sauna|Estonia|Tallin|Riga|Lats|Litas|Zagreb|Serbia|Sarajevo|Montenegro|Podgorica|Albania|Tirana|Lek|Minsk|Malta|Nicosia|Andorra|Andorra la Vella|Ostia|Hispania|Tarraco|Lugdunum (Lyon)|Lucky Luke|Boudica|Cleopatra|Zenobia|Dido|Zama|Dacia|Sarmizegetusa|Petra|Toronto|Bombay|India|Gandhi|Churchill|Mandela|Agra|Ottawa|Victoria|Australia|Canberra|Uluru|Gibraltar|Machu Picchu|Kilimanjaro|Pretoria|Rand|Nelson Mandela|Nkrumah|Kenyatta|Everest|Wellington|Haka|Tango|Hula|Inuit|Jamaica|Kingston|Reggae|Salsa|Samba|Bob Marley|Elvis Presley|Louis Armstrong|Carlos Gardel|Usain Bolt|Carl Lewis|Jesse Owens|Mo Farah|Hong Kong|1997|1949|1984|2008|Nairobi|Tuareg|Mont Blanc|Aconcagua|Alpacas|Asia|Barcelona|São Paulo|Hernán Cortés|Pizarro|Tenochtitlan|Tikal|Cartagena|Lima|Sol|Francisco Pizarro|Cortés|Balboa|Valdivia|Colombia|Bogotá|El Dorado|Shangri-La|Cartagena de Indias|Chile|Santiago|Pedro de Valdivia|Argentina|Buenos Aires|Pedro de Mendoza|Cuba|1898|1810|1492|1931|Manila|Elcano|1640|1580|1700|Vasco da Gama|Melbourne|Brisbane|Perth|Acapulco|Veracruz|Cancún|Tampico`;

const EN_MAP = new Map();
EN_SAME.split('|').forEach(s => EN_MAP.set(s, s));
EN_PAIRS.trim().split('\n').forEach(line => { const i = line.indexOf('|'); EN_MAP.set(line.slice(0, i), line.slice(i + 1)); });

// Devuelve una copia de las campañas en inglés. Los id no cambian: mapas y partidas guardadas sirven igual.
function traducirDatos(data, missing) {
  const tr = (s) => { if (s == null) return s; if (EN_MAP.has(s)) return EN_MAP.get(s); if (missing) missing.add(s); return s; };
  const terr = (t) => {
    const o = { ...t };
    for (const k of ['name', 'cap', 'cur', 'cur100', 'trad', 'lang', 'mod', 'city']) if (o[k] != null) o[k] = tr(o[k]);
    if (o.facts) o.facts = o.facts.map(([q, a, w, topic]) => [tr(q), tr(a), w.map(tr), topic]);
    return o;
  };
  const out = {};
  for (const [id, c] of Object.entries(data)) {
    out[id] = { ...c, language: 'en', titulo: tr(c.titulo), desc: tr(c.desc), home: c.home && terr(c.home),
      territorios: c.territorios.map(terr), campos: c.campos.map(f => ({ k: f.k, t: tr(f.t) })),
      extras: Object.fromEntries(Object.entries(c.extras || {}).map(([k, v]) => [k, v.map(tr)])) };
    if (c.t_cap) out[id].t_cap = Object.fromEntries(Object.entries(c.t_cap).map(([k, v]) => [tr(k), tr(v)]));
  }
  return out;
}
if (typeof module !== 'undefined') module.exports = { EN_MAP, traducirDatos };
