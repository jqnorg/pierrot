const FU={
daecpu:["DAECPU · Ganadores históricos de murgas","https://www.daecpu.org.uy/ganadores/murgas.html"],
fallos26:["El Observador · Fallos del Carnaval 2026","https://www.elobservador.com.uy/cultura-y-espectaculos/fallos-carnaval-2026-estos-son-todos-los-campeones-los-concursos-murgas-parodistas-humoristas-y-comparsas-n6036259/amp"],
menc26:["El Observador · Menciones del jurado 2026","https://www.elobservador.com.uy/cultura-y-espectaculos/la-lista-que-elaboro-el-jurado-carnaval-menciones-especiales-y-quien-eligio-como-figura-oro-n6036323"],
menc25:["Intendencia de Montevideo · Menciones 2025","https://montevideo.gub.uy/noticias/entrega-de-menciones-carnaval-2025"],
punt25:["Montevideo Portal · Menciones y puntajes 2025","https://www.montevideo.com.uy/Tiempo-libre/Carnaval-menciones-especiales-puntajes-finales-y-los-rubros-decisivos-en-murgas-uc917260"],
clas27:["Montevideo Portal · Clasificados al Carnaval 2027","https://www.montevideo.com.uy/Tiempo-libre/Clasificados-para-el-Carnaval-una-sorpresa-del-interior-y-una-historica-murga-eliminada-uc982490"],
mp27:["Medios Públicos · Clasificados 2027","https://mediospublicos.uy/se-conocieron-los-clasificados-al-carnaval-2027/"],
reg26:["El Observador · Cinco regresos del Carnaval 2026","https://www.elobservador.com.uy/cultura-y-espectaculos/cinco-regresos-del-carnaval-las-murgas-que-prometieron-volver-y-este-ano-suben-al-teatro-verano-n6031332"],
desf26:["Montevideo Portal · Desfile inaugural 2026","https://www.montevideo.com.uy/Tiempo-libre/El-desfile-por-18-de-Julio-dio-el-puntapie-inicial-al-nuevo-carnaval-uc950699"],
guia26:["Montevideo Portal · Guía del concurso 2026","https://www.montevideo.com.uy/Tiempo-libre/Empieza-el-concurso-de-carnaval-una-guia-para-saber-que-se-va-a-ver-en-este-certamen-uc950939"],
patos:["Montevideo Portal · Remate del título de Patos Cabreros","https://www.montevideo.com.uy/Noticias/Rematan-el-50-del-titulo-de-la-murga-Patos-Cabreros-en-una-subasta-judicial-historica-uc854386"],
lucia:["Montevideo Portal · Lucía Rodríguez, cupletera de Patos","https://www.montevideo.com.uy/Tiempo-libre/Lucia-Rodriguez-su-infancia-en-Rivera-un-carnaval-dificil-y-como-es-ser-cupletera-uc954564"],
jardin:["Montevideo Portal · Jardín del Pueblo llega a la Liguilla","https://www.montevideo.com.uy/Archivo/Jardin-del-Pueblo-la-murga-de-Paysandu-que-alcanzo-la-Liguilla-en-el-templo-de-Momo-uc916609"],
jardin2:["El Telégrafo · Tres menciones para Jardín del Pueblo","https://www.eltelegrafo.com/2025/03/murga-jardin-del-pueblo-obtuvo-tres-menciones-en-el-carnaval-de-montevideo/"],
farola:["La Semana · Concurso Nacional de Murgas de San José 2026","https://lasemana.com.uy/cultura/entre-carolinos-y-mercedarios-quedo-el-concurso-nacional-de-murgas-y-humoristas-de-san-jose/"],
falta:["Montevideo Portal · Vuelve La Falta con «Amor de murga»","https://www.montevideo.com.uy/Tiempo-libre/Vuelve-La-Falta-despues-de-siete-anos-con-Amor-de-murga--uc950175"],
reina:["El Observador · La Reina de la Teja anuncia su vuelta","https://www.elobservador.com.uy/cultura-y-espectaculos/la-reina-la-teja-ficho-una-historica-figura-del-carnaval-su-vuelta-los-escenarios-2026-n6005424"]
};
/* t: títulos (c = compartido) · r26/r25: resultado · llega: cómo entra al 2027 */
const FICHAS={
"Agarrate Catalina":{ori:"Nació en la Murga Joven en 2001 · en el carnaval mayor desde 2003",t:["2005","2006","2008","2011","2020"],r26:"No compitió",r25:"No compitió",llega:"Ganó la Prueba de Admisión 2027 (1ª)",
hist:["La armaron los hermanos Tabaré, Yamandú y Martín Cardozo, y en pocos años se volvió la murga más popular de su generación.","Su último concurso fue 2022, con «La involución de las especies», que terminó segunda. En 2026 festejó 25 años con un show en el Antel Arena (10 de setiembre) y un Tiny Desk junto a Milo J, y volvió a presentarse a la Prueba de Admisión, donde salió primera."],
gente:[["Tabaré Cardozo","fundador"],["Yamandú Cardozo","fundador"],["Martín Cardozo","fundador"]],menc:[],src:["daecpu","mp27","clas27"]},

"Araca la Cana":{ori:"Fundada hacia 1935 en Paso Molino (otras fuentes dicen 1934 o Villa Española)",t:["1948","1969","1997"],r26:"No pasó la Prueba de Admisión 2026 (40 puntos)",r25:"—",llega:"Empató en la Prueba de Admisión 2027 y el desempate la dejó afuera; su lugar quedó en discusión",
hist:["Murga histórica del oeste montevideano, recordada por su postura durante la dictadura.","José «Catusa» Silva debutó en ella en 1961, fue su letrista desde 1969 y su director hasta 1993; su nombre quedó pegado al de la murga. Lilian Silva fue directora responsable.","En los últimos años le costó volver al concurso: quedó afuera en las admisiones de 2020 y 2026."],
gente:[["José «Catusa» Silva","letrista y director histórico (fallecido)"],["Lilian Silva","directora responsable"]],menc:[],src:["daecpu","clas27","mp27"]},

"Asaltantes con Patente":{ori:"1928 · Aguada (Bar de Nieto)",t:["1935c","1937c","1938","1940","1943","1945","1947","1958","1962c","1964","1973","2007","2013","2022","2023"],r26:"No compitió",r25:"2ª · 2660 puntos",llega:"Prueba de Admisión 2027",
hist:["Nació en la Aguada. El nombre lo propuso Antonio «Cachela» Casaravilla, inspirado en el asalto al cambio Messina.","Es la segunda murga más ganadora de la historia, con 15 primeros premios, y la rival clásica de Patos Cabreros. Fue bicampeona en 2022 y 2023; en 2023 Alejandra Díaz fue la primera mujer en su coro.","En 2026 no salió: buena parte de su elenco de 2025 se pasó a Patos Cabreros."],
gente:[["Daniel Pascale","director responsable"],["Maxi Pérez","director artístico, coautor y cupletero (8 títulos)"],["Pablo Riquero","director escénico y arreglos corales"],["Alejandra Díaz","primera mujer en el coro"]],
menc:["2025 · Mejor coro de murga","2025 · Luis Ortiz, nominado a Figura de murgas"],src:["daecpu","menc25","punt25","desf26"]},

"Cayó la Cabra":{ori:"Murga Joven 2007/08 · carnaval mayor desde 2015 · ensaya en San Martín y Fomento",t:[],r26:"5ª · 2641 · «La República de la vereda»",r25:"8ª · 2453",llega:"Por estar en la Liguilla 2026",
hist:["Salió de la Murga Joven, donde compitió entre 2009 y 2014, y debutó en el concurso mayor en 2015. Tiene fama de murga de texto: se llevó varias menciones a mejor letra.","En su debut tuvo una polémica por una cuarteta sobre Tenfield y Paco Casal. En 2026 dos de sus cuplés, «Las Maestras» y «Transporte», quedaron nominados a mejor cuplé."],
gente:[["Camilo Routin","director"],["Lucas Pintos","director fundador"],["Camilo Fernández","comisión creativa"],["Martín Mazzella","comisión creativa"],["Pablo Castro","integrante"],["Mayra Sepúlveda","destacada por su interpretación vocal en 2026"]],
menc:["2026 · nominados a mejor cuplé: «Las Maestras» y «Transporte»","2026 · nominada a mejor batería"],src:["menc26","fallos26"]},

"Doña Bastarda":{ori:"Primera temporada en 2018",t:["2025","2026"],r26:"1ª · 2757 · «Patria o tumba»",r25:"1ª · 2721",llega:"Por estar en la Liguilla 2026 · vigente bicampeona",
hist:["En pocos años pasó de debutante a bicampeona, con un humor político muy filoso y una dupla de letristas que arrasa con las menciones.","El título 2026 lo ganó de luto: su fundador Agustín «Carita» Ríos murió el 22 de febrero de 2026, en plena competencia. Ese mismo año el INAU calificó primero su libreto como no apto para todo público y después revirtió la decisión."],
gente:[["Camilo Abellá","director responsable y letrista"],["Imanol Sibes","letrista y cupletero; Figura Máxima 2025 y 2026"],["Emiliano Tuala","letrista"],["Agustín «Carita» Ríos","fundador (†2026)"]],
menc:["2026 · Mejor espectáculo y Figura Máxima (Sibes)","2026 · nominada mejor retirada y mejor cuplé («Artigas»)","2025 · Mejor espectáculo, mejor libreto y mejor retirada; siete menciones en total"],src:["daecpu","fallos26","menc26","menc25"]},

"Falta y Resto":{ori:"Junio de 1980 · Asociación Cristiana de Jóvenes",t:["1988","1989c"],r26:"4ª · 2643 · «Amor de murga»",r25:"No compitió",llega:"Por estar en la Liguilla 2026",
hist:["La fundaron Raúl «Tinta Brava» Castro (el Flaco) y Hugo Brocos en plena dictadura, y fue una de las murgas que cambió el género en los ochenta: bicampeona en 1988 y 1989.","Estuvo afuera de 2019 a 2025 y volvió en 2026 con «Amor de murga», con nombres históricos del conjunto. Antes había festejado sus 45 años con «Murgotán». Ensaya en el Club Las Acacias."],
gente:[["Raúl «Tinta Brava» Castro","fundador y director; Figura de Oro 2026"],["Freddy «Zurdo» Bessio","integrante"],["Edu «Pitufo» Lombardo","integrante"],["Pablo «Pinocho» Routin","integrante"],["Alejandro Balbis","integrante"],["Federica Pereyra","solista destacada 2026"],["Lucila Scariato","solista destacada 2026"]],
menc:["2026 · Figura de Oro (Raúl Castro)","2026 · nominada a mejor coro, mejor saludo y mejor retirada"],src:["daecpu","falta","reg26","menc26"]},

"Jardín del Pueblo":{ori:"12 de octubre de 1984 · Barrio Jardín, Paysandú",t:[],r26:"19ª · 1309 (no pasó a la Liguilla)",r25:"9ª · 2433",llega:"Prueba de Admisión 2027",
hist:["Es una murga sanducera: ganó 13 veces el carnaval de Paysandú, seis de ellas seguidas, y viaja por la ruta 3 para concursar y salir en los tablados de Montevideo.","Debutó en el Teatro de Verano en 2019. En 2025, el año de sus 40 años, entró por primera vez a la Liguilla y se llevó menciones a mejor libreto y mejor cuplé («Abuela»)."],
gente:[["Darío Martínez","director"],["Sebastián Mederos","letrista; mejor libreto 2025"],["Farala Estrugo","Figura de murgas 2025"],["Lucas Bueno","director escénico, nominado en 2025"]],
menc:["2025 · Mejor libreto (compartido con Doña Bastarda)","2025 · Mejor cuplé: «Abuela»","2025 · Figura de murgas: Farala Estrugo"],src:["jardin","jardin2","menc25"]},

"La Farola de Treinta y Tres":{ori:"Treinta y Tres",t:[],r26:"No compitió",r25:"No compitió",llega:"Prueba de Admisión 2027 · debutante",
hist:["Murga olimareña. Va a ser la primera murga de Treinta y Tres en el Concurso Oficial de Montevideo: es la sorpresa del interior de la admisión 2027.","En febrero de 2026 salió segunda en el Concurso Nacional de Murgas de San José, con 622 puntos.","Casi no hay información publicada sobre su historia ni su plantel."],
gente:[],menc:[],src:["mp27","clas27","farola"]},

"La Gran Muñeca":{ori:"Una de las murgas más antiguas del carnaval",t:["1931","1992","1996","2016"],r26:"2ª · 2646",r25:"3ª · 2601",llega:"Por estar en la Liguilla 2026",
hist:["Murga histórica que volvió en 2008 después de diez años afuera. Ganó en 1931, ganó dos veces en los noventa, y en 2016 festejó su último título en Malvín.","Hoy está otra vez entre las de arriba: tercera en 2025, con cinco menciones, y segunda en 2026."],
gente:[["José Mega","director responsable histórico"],["Agustín Amuedo","director escénico"],["Andrés Toro","director artístico (2017)"]],
menc:["2026 · Agustín Amuedo, nominado a mejor director escénico","2025 · cinco menciones"],src:["daecpu","fallos26","menc26","punt25"]},

"La Justa":{ori:"1984 · murga cooperativa",t:[],r26:"No compitió",r25:"No compitió",llega:"Prueba de Admisión 2027 · vuelve después de 38 años",
hist:["Nació en 1984 como cooperativa y concursó hasta 1989. Por ahí pasaron Pinocho Routin, Pablo Barrios y Néstor Techera; la dirigió Daniel Radío.","Vuelve en 2027 con un plantel de nombres conocidos."],
gente:[["Martín Angiolini","director escénico 2027"],["Julio Pérez","anunciado para 2027"],["Marquitos Gómez","anunciado para 2027"],["Christian Font","anunciado para 2027"],["Abril Pereira","anunciada para 2027"],["Evitta Luna","anunciada para 2027"]],
menc:[],src:["clas27","mp27"]},

"La Margarita":{ori:"Fundada por Felipe Gardiol",t:[],r26:"12ª · 1504 (no pasó a la Liguilla)",r25:"Fuera de la Liguilla",llega:"Prueba de Admisión 2027",
hist:["Murga muy querida en los tablados y llevada adelante por la familia Gardiol. Su figura central es Majo Gardiol, hija del fundador: coro, cupletera, coautora y coordinadora.","En 2025 hizo humor con su propia racha: lleva más de catorce años sin entrar a la Liguilla."],
gente:[["María José «Majo» Gardiol","coro, cupletera, coautora y coordinadora"],["Felipe Gardiol","fundador"],["Agustín Fuentes","solista, nominado en 2026"]],
menc:["2026 · Agustín Fuentes, nominado a mejor solista"],src:["fallos26","menc26"]},

"La Mojigata":{ori:"1999 en la Murga Joven · concurso oficial desde 2001",t:[],r26:"15ª · 1432 (no pasó a la Liguilla)",r25:"6ª · 2478",llega:"Prueba de Admisión 2027",
hist:["Murga cooperativa: integrantes suyos participaron en la fundación de SUCCAU, el sindicato de carnavaleros. Ensayaba en el Club Capurro.","Tiene varios discos («Ya no llega», «Dosmildos», «Ya no sale», «Una especie en extinción») y ganó el Desfile Inaugural 2025."],
gente:[["Ignacio «Nacho» Alonzo","director responsable"],["Guadalupe Calzada","solista destacada 2026"],["Ramiro Duarte","director escénico, nominado en 2025"]],
menc:["2026 · Guadalupe Calzada, mención a solista","2025 · ganó el Desfile Inaugural"],src:["menc26","punt25"]},

"La Nueva Milonga":{ori:"Fundada por Rómulo Ángel Pirri, «Tito Pastrana»",t:["1985c"],r26:"3ª · 2644",r25:"7ª · 2464",llega:"Por estar en la Liguilla 2026",
hist:["Tito Pastrana (murió en 1999) quería llamarla «La Milonga Nacional» y no pudo registrar el nombre. Rubén Rada cantó en ella de joven.","Su único título es el compartido de 1985. Desde 2023 la dirige Álvaro Santos, y en 2026 quedó tercera, con «Canción a los olores» entre los cuplés más comentados."],
gente:[["Álvaro Santos","director desde 2023"],["Rafael Antognazza","director escénico; nominado en 2026"],["Tito Pastrana","fundador (†1999)"]],
menc:["2026 · nominada a mejor coro, mejor batería y mejor saludo"],src:["daecpu","fallos26","menc26"]},

"La Reina de la Teja":{ori:"Hacia 1979 · La Teja · familia Morgade",t:["1994c"],r26:"No pasó la Prueba de Admisión 2026 (54 puntos)",r25:"No compitió",llega:"Prueba de Admisión 2027",
hist:["La murga de los Morgade, con su estampa de barrio y una línea política que la familia nunca escondió. Su canción de los barrios es un clásico.","Su último concurso había sido 2015. Intentó volver para 2026, con Carlos «Bananita» González, pero quedó afuera en la admisión; para 2027 sí clasificó. Ensaya en el Club Artigas."],
gente:[["José «Gato» Morgade","director"],["Pepe Morgade","integrante histórico"],["Carlos «Bananita» González","incorporación 2026"]],
menc:[],src:["daecpu","reina","clas27"]},

"La Trasnochada":{ori:"Murga Joven (2004 o 2007/08, según la fuente) · concurso oficial desde 2009",t:["2012","2019"],r26:"8ª · 2545 · «Los falsificadores de siempre»",r25:"5ª · 2518",llega:"Por estar en la Liguilla 2026",
hist:["Una de las murgas salidas de la Murga Joven que se hicieron grandes rápido: campeona en 2012, apenas tres años después de debutar, y otra vez en 2019.","Ensaya en el Club de Pesca Independiente. Maxi Orta, uno de sus directores, es hijo de «Tucho» Orta, de Los Gaby's."],
gente:[["Martín Souza","director responsable, letrista y director escénico"],["Joaquín Freire","director responsable"],["Maxi Orta","director responsable y letrista"],["Diego Techera","integrante 2026"],["Lucía Fernández","integrante 2026"]],
menc:["2026 · nominada a mejor saludo"],src:["daecpu","fallos26","menc26"]},

"Los Diablos Verdes":{ori:"1939 · La Teja",t:["1942c","1959","1961","1965","1981c","1999","2001","2003"],r26:"10ª · 2443",r25:"No compitió",llega:"Por estar en la Liguilla 2026",
hist:["La «murga de pibes de La Teja». Tuvo una racha enorme con tres títulos entre 1999 y 2003.","En 2024 festejó sus 85 años con «El edificio de los Diablos». Para 2026 volvió con gente de su historia, como Jorge Velando, que la dirigió a principios de los noventa, y Eduardo Díaz."],
gente:[["Jorge Velando","director a principios de los noventa; volvió en 2026"],["Eduardo Díaz","histórico; volvió en 2026"],["Ricardo Ribeiro","director responsable (2024)"],["Lucas Bueno","director escénico (2024)"],["Alexander Silva","solista, nominado en 2026"]],
menc:["2026 · Alexander Silva, nominado a mejor solista"],src:["daecpu","guia26","desf26","fallos26"]},

"Patos Cabreros":{ori:"Fundada en 1910 según Montevideo Portal; otras crónicas la sitúan en los años veinte con José Ministeri, «Pepino» · la Aguada",t:["1927c","1928","1929","1930","1933","1934c","1935c","1937c","1938","1944c","1946","1953","1954","1956","1971","2015"],r26:"6ª · 2621",r25:"No compitió",llega:"Por estar en la Liguilla 2026",
hist:["La murga más ganadora de la historia, con 16 primeros premios. La identifican con Pepino, el director de frac y galera, y con «Uruguayos campeones». Su último título fue en 2015, con Rafael Antognazza como director escénico.","En 2023 la mitad de su título se remató en una subasta judicial. Volvió en 2026, tras siete años afuera, con un elenco que en su mayoría venía de Asaltantes. Fue primera en la admisión, ganó el Desfile Inaugural con la mejor batería y terminó sexta.","Lucía Rodríguez, cupletera en 2026, fue la primera mujer en salir en la murga."],
gente:[["José Ministeri, «Pepino»","director histórico"],["Lucía Rodríguez","cupletera; primera mujer en la murga"],["Agustín Pitaluga","solista, nominado en 2026"]],
menc:["2026 · ganó el Desfile Inaugural y la mejor batería del desfile","2026 · nominada a mejor coro, batería, saludo y retirada"],src:["daecpu","patos","lucia","desf26","menc26"]},

"Queso Magro":{ori:"Asociación Cultural Israelita Jaime Zhitlovsky · Murga Joven 1999 · carnaval mayor desde 2005",t:[],r26:"9ª · 2454",r25:"4ª · 2520",llega:"Por estar en la Liguilla 2026",
hist:["Nació de un grupo de amigos del Zhitlovsky. Ya en 2006, su segundo año en el concurso mayor, entró a la Liguilla.","Es una murga de libretos con apuesta conceptual, como «2074» en 2024. Jimena Márquez fue su letrista y llegó a ser Figura Máxima del carnaval."],
gente:[["Jimena Márquez","letrista; fue Figura Máxima"],["Pablo Vidal","director escénico (2024)"],["Nicolás Hugo","nominado a Figura de murgas 2025"]],
menc:["2025 · nominada a mejor retirada"],src:["punt25","fallos26"]},

"Sorda de un Oído":{ori:"Murga Joven 2023",t:[],r26:"No pasó la Prueba de Admisión 2026 (49 puntos)",r25:"Compitió (no llegó a la Liguilla)",llega:"Prueba de Admisión 2027",
hist:["Murga joven: pasó por la Murga Joven en 2023 y saltó enseguida al concurso mayor en 2025. En 2026 quedó afuera en la admisión y para 2027 volvió a clasificar.","Hay muy poca información publicada sobre su plantel."],
gente:[],menc:[],src:["clas27","mp27"]},

"Un Título Viejo":{ori:"2020 · cooperativa",t:[],r26:"7ª · 2583",r25:"No llegó a la Liguilla · «Esto es carnaval»",llega:"Por estar en la Liguilla 2026",
hist:["Cooperativa fundada por Speranza, que antes escribía para La Gran Muñeca, y Maxi Tuala. Tiene una comisión de género propia.","En 2026 dio el salto a la Liguilla y terminó séptima. Su cuplé «Dios y Jesús» quedó nominado a mejor cuplé."],
gente:[["Speranza","cofundador y letrista"],["Maxi Tuala","cofundador"]],
menc:["2026 · nominado a mejor cuplé: «Dios y Jesús»"],src:["fallos26","menc26"]}
};
