// Lugares de Río de Janeiro: catálogo «Todo Río», paradas de recorridos y capítulos de las
// experiencias inmersivas. Precios y horarios revisados en nov. 2026 (sitios oficiales y guías locales).
// Los capítulos (rj_*_N) no tienen categoría: solo se escuchan dentro de su experiencia.
const RJ = (o) => ({ city: 'rio', nameLang: 'pt', type: 'historia', radius: 50, ...o });

export const RIO = [
  // ── Centro histórico ──
  RJ({
    id: 'rj_pracaxv',
    photo: ['pt:Praça Quinze de Novembro (Rio de Janeiro)', 'en:Praça XV'],
    name: 'Praça XV',
    jp: 'Praça Quinze de Novembro',
    lat: -22.90306, lng: -43.17389, radius: 70,
    cat: 'historia', tags: ['gratis', 'foto'],
    mins: 20,
    best: 'Por la mañana, antes del calor; los sábados hay feria de antigüedades',
    short: 'La plaza donde desembarcó la corte portuguesa en 1808, con el palacio de los reyes y la vista a la bahía.',
    story:
      'Estás en la Praça XV, la plaza más histórica de Río. Durante siglos fue el muelle principal de la ciudad: aquí llegaban los barcos, y aquí estaba el palacio de los gobernadores. ' +
      'En 1808, por este muelle desembarcó la familia real portuguesa, que huía de Napoleón. Río se convirtió en la capital de un imperio, el único caso en la historia en que una colonia pasó a ser la sede de su metrópoli. ' +
      'La fuente de piedra junto al agua es del maestro Valentim, de 1789, y daba de beber a los barcos y a la ciudad. Fíjate que hoy está lejos del mar: la costa se fue rellenando con los siglos. ' +
      'La plaza se llama 15 de Noviembre por el día de 1889 en que cayó la monarquía y nació la república de Brasil.',
  }),
  RJ({
    id: 'rj_paco',
    photo: ['pt:Paço Imperial', 'en:Paço Imperial'],
    name: 'Paço Imperial',
    jp: 'Paço Imperial',
    lat: -22.90333, lng: -43.17472, radius: 40,
    cat: 'historia', tags: ['gratis', 'lluvia'],
    mins: 30,
    best: 'Cualquier día; adentro hay exposiciones gratuitas y un café',
    short: 'El palacio de los reyes de Portugal y de los emperadores de Brasil, donde se firmó la abolición de la esclavitud.',
    story:
      'Este edificio blanco y sobrio fue el centro del poder en Brasil durante más de un siglo. Se construyó en 1743 como casa de los gobernadores, y en 1808 se convirtió en el palacio del príncipe regente de Portugal, el futuro rey Juan Sexto. ' +
      'Aquí ocurrieron algunos de los momentos más importantes de la historia del país. En 1822, desde una de sus ventanas, el príncipe Pedro anunció que se quedaba en Brasil, desafiando a Portugal: el Día del Fico. Meses después, Brasil fue independiente. ' +
      'Y el 13 de mayo de 1888, en este palacio, la princesa Isabel firmó la Ley Áurea, que abolió la esclavitud. Brasil fue el último país de América en hacerlo. ' +
      'Hoy es un centro cultural con exposiciones gratuitas.',
  }),
  RJ({
    id: 'rj_teles',
    photo: ['pt:Arco do Teles', 'en:Arco do Teles'],
    name: 'Arco do Teles',
    jp: 'Arco do Teles',
    lat: -22.9025, lng: -43.175, radius: 30,
    cat: 'barrios', tags: ['gratis', 'nocturno', 'corto'],
    mins: 20,
    best: 'Al caer la tarde del viernes, cuando se llena de gente que sale del trabajo',
    short: 'Un arco colonial que da paso a callecitas del siglo XVIII llenas de bares, a un lado de la Praça XV.',
    story:
      'Este arco es lo que queda de un gran edificio colonial que se quemó en 1790, la casa de la familia Teles de Menezes. Por debajo pasa la travesía del Comercio, una de las calles más antiguas de Río. ' +
      'Del otro lado, las callecitas estrechas conservan el trazado y las casas de la ciudad colonial, cuando Río era un puerto de comerciantes, marineros y esclavizados. ' +
      'Hoy es una de las zonas de bares más animadas del centro. Los viernes por la tarde, la gente que sale de las oficinas llena las calles con cerveza helada y samba.',
  }),
  RJ({
    id: 'rj_carmo',
    photo: ['pt:Igreja de Nossa Senhora do Carmo da Antiga Sé', 'en:Old Cathedral of Rio de Janeiro'],
    name: 'Antigua Catedral (Igreja do Carmo)',
    jp: 'Igreja do Carmo da Antiga Sé',
    lat: -22.90389, lng: -43.17556, radius: 30,
    cat: 'templos', tags: ['lluvia', 'corto'],
    mins: 20,
    best: 'Por la mañana',
    short: 'La capilla real donde se coronaron los dos emperadores de Brasil, Pedro I y Pedro II.',
    story:
      'Esta iglesia fue la capilla real de los reyes de Portugal cuando vivieron en Río, y luego la catedral de la ciudad. ' +
      'Aquí se coronaron los dos emperadores de Brasil: Pedro Primero, en 1822, después de la independencia, y su hijo Pedro Segundo, en 1841, cuando tenía solo quince años. ' +
      'El interior es una explosión de oro barroco. Y en una cripta, según la tradición, descansan los restos de Pedro Álvares Cabral, el navegante portugués que llegó a Brasil en el año 1500, aunque Portugal dice tenerlos también.',
  }),
  RJ({
    id: 'rj_candelaria',
    photo: ['pt:Igreja de Nossa Senhora da Candelária', 'en:Candelária Church'],
    name: 'Iglesia de la Candelaria',
    jp: 'Igreja da Candelária',
    lat: -22.90083, lng: -43.1775, radius: 50,
    cat: 'templos', tags: ['gratis', 'lluvia', 'foto'],
    mins: 20,
    best: 'Por la mañana; cierra al mediodía los fines de semana',
    short: 'Una de las iglesias más grandes de Río, fundada, según la leyenda, por unos náufragos agradecidos.',
    story:
      'La Candelaria es una de las iglesias más imponentes de Río. Según la leyenda, en el siglo diecisiete un matrimonio que viajaba en un barco llamado Candelaria sobrevivió a una tormenta, y en agradecimiento levantó aquí una pequeña capilla. ' +
      'La iglesia actual tardó más de un siglo en construirse, desde 1775, y tiene una cúpula con mármoles traídos de Portugal. ' +
      'Su nombre también recuerda una tragedia: en 1993, frente a esta iglesia, un grupo de policías mató a ocho niños y jóvenes que dormían en la calle. La masacre de la Candelaria conmovió al mundo, y hay un memorial en la plaza.',
  }),
  RJ({
    id: 'rj_colombo',
    photo: ['pt:Confeitaria Colombo', 'en:Confeitaria Colombo'],
    name: 'Confitería Colombo',
    jp: 'Confeitaria Colombo',
    lat: -22.905, lng: -43.17806, radius: 30,
    cat: 'comida', tags: ['lluvia', 'corto', 'foto'],
    mins: 40,
    best: 'A media tarde, para un café; los fines de semana hay fila',
    short: 'Un salón de té de 1894 con espejos belgas y vitrales, donde merendaban presidentes y poetas.',
    story:
      'La Confitería Colombo abrió en 1894, y es uno de los cafés más hermosos del mundo. Sus enormes espejos se trajeron de Bélgica, y los muebles de jacarandá se hicieron a mano. ' +
      'A comienzos del siglo veinte, cuando Río era la capital de Brasil, aquí se reunían escritores, políticos y artistas. La frecuentaban el poeta Olavo Bilac y presidentes de la república. ' +
      'Pide un café con algo dulce: un pastel de nata o un quindim, un postre de yema y coco.',
  }),
  RJ({
    id: 'rj_gabinete',
    photo: ['pt:Real Gabinete Português de Leitura', 'en:Real Gabinete Português de Leitura'],
    name: 'Real Gabinete Portugués de Lectura',
    jp: 'Real Gabinete Português de Leitura',
    lat: -22.90528, lng: -43.18194, radius: 30,
    cat: 'museos', tags: ['gratis', 'lluvia', 'foto', 'corto'],
    mins: 20,
    best: 'Por la mañana, de lunes a viernes',
    short: 'Una biblioteca neogótica de 1887 con 350.000 libros, considerada una de las más bellas del mundo. Gratis.',
    story:
      'Detrás de esta fachada gótica de piedra está una de las bibliotecas más bellas del mundo. La fundó en 1837 un grupo de inmigrantes portugueses, y el edificio actual se inauguró en 1887. ' +
      'Adentro, tres pisos de estanterías de madera tallada suben hasta un techo de vidrio de colores, con una gran lámpara de hierro. Guarda unos trescientos cincuenta mil libros, la mayor colección de literatura portuguesa fuera de Portugal, incluida una primera edición de Los Lusíadas, de Camões, de 1572. ' +
      'La entrada es gratis. Habla bajo: sigue siendo una biblioteca.',
  }),
  RJ({
    id: 'rj_municipal',
    photo: ['pt:Theatro Municipal do Rio de Janeiro', 'en:Theatro Municipal (Rio de Janeiro)'],
    name: 'Theatro Municipal',
    jp: 'Theatro Municipal',
    lat: -22.90889, lng: -43.17639, radius: 50,
    cat: 'historia', tags: ['foto', 'nocturno'],
    mins: 20,
    best: 'De noche, con la fachada iluminada, o en una visita guiada',
    short: 'El gran teatro de la ópera de 1909, inspirado en la Ópera de París, frente a la plaza Cinelândia.',
    story:
      'El Theatro Municipal se inauguró en 1909, cuando Río era la capital de Brasil y quería parecerse a París. Su fachada se inspira en la Ópera de París, con columnas de mármol, mosaicos y una cúpula de bronce. ' +
      'Por su escenario pasaron Caruso, Nijinsky y Anna Pávlova. Adentro, el salón asirio del subsuelo, decorado con cerámicas como un palacio de Babilonia, es una de sus joyas. ' +
      'Alrededor, en la plaza Cinelândia, estaban los grandes cines de los años treinta, y la Biblioteca Nacional, la mayor de América Latina.',
  }),
  RJ({
    id: 'rj_saobento',
    photo: ['pt:Mosteiro de São Bento (Rio de Janeiro)', 'en:Monastery of São Bento (Rio de Janeiro)'],
    name: 'Monasterio de San Benito',
    jp: 'Mosteiro de São Bento',
    lat: -22.89694, lng: -43.17861, radius: 40,
    cat: 'templos', tags: ['gratis', 'lluvia'],
    mins: 30,
    best: 'El domingo a las 10:00, para la misa con canto gregoriano',
    short: 'Un monasterio benedictino del siglo XVII con una iglesia completamente cubierta de oro.',
    story:
      'Desde fuera, el Monasterio de San Benito parece sencillo. Pero al entrar en su iglesia, todo es oro: columnas, techos y altares tallados en madera y cubiertos de pan de oro, en un barroco portugués de los siglos diecisiete y dieciocho. ' +
      'Los monjes benedictinos viven aquí desde 1590, y todavía hoy cantan misa en canto gregoriano los domingos por la mañana. ' +
      'Está en una colina junto al puerto, y desde su atrio se ve la bahía de Guanabara.',
  }),
  RJ({
    id: 'rj_campo',
    photo: ['pt:Campo de Santana', 'en:Campo de Santana'],
    name: 'Campo de Santana',
    jp: 'Praça da República',
    lat: -22.905, lng: -43.19, radius: 80,
    cat: 'parques', tags: ['gratis'],
    mins: 25,
    best: 'De día; está lleno de agutíes, unos roedores sueltos por el parque',
    short: 'Un parque con agutíes y lagos donde cayó la monarquía en 1889 y se proclamó la República.',
    story:
      'Este parque, el Campo de Santana, es uno de los lugares clave de la historia de Brasil. Aquí se aclamó a Pedro Primero como emperador en 1822. Y frente a él estaba el cuartel general del ejército, donde el 15 de noviembre de 1889 un golpe militar derribó la monarquía y nació la República. ' +
      'Por eso su nombre oficial es Plaza de la República. ' +
      'El jardín actual, con lagos y grutas, es de 1880, del paisajista francés Auguste Glaziou. Y está lleno de cutías, o agutíes, unos roedores que se pasean entre la gente.',
  }),
  RJ({
    id: 'rj_ilhafiscal',
    photo: ['pt:Ilha Fiscal', 'en:Ilha Fiscal'],
    name: 'Isla Fiscal',
    jp: 'Ilha Fiscal',
    lat: -22.8975, lng: -43.1735, radius: 60,
    cat: 'historia', tags: ['foto'],
    mins: 120,
    best: 'De jueves a domingo; los barcos salen a las 12:45, 14:15 y 15:30',
    short: 'Un castillito neogótico en la bahía, escenario del último baile del Imperio. Se visita en barco desde el muelle de la Marina.',
    fee: { brl: 60, cash: false, note: 'Aproximado. Se compra en ingressocomdesconto.com.br o en la boletería del Espacio Cultural de la Marina, de donde sale el barco. Incluye la visita al Espacio Cultural.' },
    story:
      'Ese pequeño castillo verde en medio de la bahía es la Isla Fiscal. Se inauguró en 1889 como puesto de aduana, y parece salido de un cuento: torres, vitrales y un estilo gótico que encantó al emperador Pedro Segundo. ' +
      'Es famosa por una fiesta. El 9 de noviembre de 1889, el Imperio dio aquí un gran baile en honor de los oficiales de un barco de guerra chileno, el acorazado Almirante Cochrane. Seis días después, la monarquía cayó. Por eso se le llama el último baile del Imperio. ' +
      'Hoy pertenece a la Marina de Brasil, y se visita en barco desde el Espacio Cultural de la Marina, en este muelle, de jueves a domingo.',
  }),
  RJ({
    id: 'rj_amanha',
    photo: ['pt:Museu do Amanhã', 'en:Museum of Tomorrow'],
    name: 'Museo del Mañana',
    jp: 'Museu do Amanhã',
    lat: -22.89417, lng: -43.17944, radius: 60,
    cat: 'museos', tags: ['lluvia', 'foto'],
    mins: 90,
    best: 'Temprano; cierra los miércoles',
    short: 'Un museo de ciencia futurista de Santiago Calatrava, sobre el futuro del planeta, en el muelle de Praça Mauá.',
    fee: { brl: 50, cash: false, note: 'Aproximado; media entrada R$ 25. Ha tenido entrada gratuita en feriados nacionales. Cierra los miércoles.' },
    story:
      'Este edificio blanco que parece el esqueleto de un animal marino es el Museo del Mañana, del arquitecto español Santiago Calatrava, inaugurado en 2015. Sus alas de acero se mueven con el sol, y usa el agua fría de la bahía para refrigerarse. ' +
      'No es un museo de objetos, sino de preguntas: de dónde venimos, quiénes somos, qué futuro queremos. Recorre la historia del universo y de la vida, y el impacto de los humanos sobre el planeta. ' +
      'Se construyó como parte de la renovación de la zona portuaria para los Juegos Olímpicos de 2016, que transformó un barrio abandonado en un paseo junto al mar.',
  }),
  RJ({
    id: 'rj_maua',
    photo: ['pt:Praça Mauá', 'en:Praça Mauá'],
    name: 'Praça Mauá y el Boulevard Olímpico',
    jp: 'Praça Mauá',
    lat: -22.89611, lng: -43.18028, radius: 60,
    cat: 'barrios', tags: ['gratis', 'foto'],
    mins: 30,
    best: 'Al atardecer, caminando junto al agua',
    short: 'La plaza del puerto renovado, con el Museo de Arte de Río y un paseo peatonal junto a la bahía.',
    story:
      'La Praça Mauá es la puerta de la zona portuaria de Río. Durante décadas, una autopista elevada cubrió esta zona, y el barrio del puerto se volvió oscuro y abandonado. ' +
      'Para los Juegos Olímpicos de 2016 se demolió la autopista, se construyó un túnel, y nació el Boulevard Olímpico, un paseo peatonal de varios kilómetros junto a la bahía, con un tranvía moderno. ' +
      'En la plaza está el Museo de Arte de Río, el MAR, con una terraza desde donde se ve el puerto. Y en el muelle atracan los cruceros que llegan a la ciudad.',
  }),
  RJ({
    id: 'rj_etnias',
    photo: ['pt:Etnias (mural)', 'en:Etnias'],
    name: 'Mural Etnias, de Kobra',
    jp: 'Mural Etnias',
    lat: -22.8955, lng: -43.1835, radius: 50,
    cat: 'atracciones', tags: ['gratis', 'foto', 'corto'],
    mins: 10,
    best: 'Con luz de mañana',
    short: 'Un mural gigante de 2016 con rostros de pueblos de los cinco continentes, uno de los más grandes del mundo.',
    story:
      'Este mural enorme, de unos tres mil metros cuadrados, se llama Etnias. Lo pintó el artista brasileño Eduardo Kobra para los Juegos Olímpicos de 2016, y llegó a figurar en el libro Guinness como el mural más grande del mundo hecho con pintura en aerosol. ' +
      'Representa a cinco pueblos de los cinco continentes, como los cinco anillos olímpicos: un huli de Papúa Nueva Guinea, una mujer mursi de Etiopía, un kayin de Tailandia, un supi de Europa y un tapajó de la Amazonia brasileña. ' +
      'Kobra es conocido por sus retratos multicolores, que pintó en ciudades de todo el mundo.',
  }),
  RJ({
    id: 'rj_valongo',
    photo: ['pt:Cais do Valongo', 'en:Valongo Wharf'],
    name: 'Muelle del Valongo',
    jp: 'Cais do Valongo',
    lat: -22.89694, lng: -43.18667, radius: 40,
    cat: 'historia', tags: ['gratis', 'corto'],
    mins: 20,
    best: 'De día, con calma; es un lugar de memoria',
    short: 'El mayor puerto de llegada de africanos esclavizados en América. Patrimonio de la Humanidad.',
    story:
      'Estas piedras son el Muelle del Valongo, el principal puerto de llegada de africanos esclavizados en América. Entre 1811 y 1831, por aquí desembarcaron, según las estimaciones, entre quinientas mil y un millón de personas. ' +
      'En 1843 se cubrió con un muelle más elegante para recibir a la emperatriz Teresa Cristina, y después quedó enterrado bajo la ciudad. Lo redescubrieron en 2011, durante las obras del puerto. ' +
      'En 2017, la Unesco lo declaró Patrimonio de la Humanidad, como el vestigio físico más importante de la llegada de africanos esclavizados al continente. Es un lugar de memoria: el comienzo de la historia de millones de brasileños.',
  }),
  RJ({
    id: 'rj_pedradosal',
    photo: ['pt:Pedra do Sal', 'en:Pedra do Sal'],
    name: 'Pedra do Sal',
    jp: 'Pedra do Sal',
    lat: -22.8975, lng: -43.18556, radius: 40,
    cat: 'barrios', tags: ['gratis', 'nocturno'],
    slot: 'noche',
    mins: 60,
    best: 'Lunes y viernes por la noche, con la roda de samba',
    short: 'Una roca con escalones tallados, cuna del samba, donde se arma una roda de samba al aire libre.',
    story:
      'Esta gran roca con escalones tallados a mano es la Pedra do Sal, la Piedra de la Sal. Se llama así porque por aquí se descargaba la sal que llegaba al puerto. ' +
      'Después de la abolición de la esclavitud, en esta zona se instalaron muchas familias afrobrasileñas, varias venidas de Bahía. En sus casas y en sus fiestas nació el samba carioca, a comienzos del siglo veinte. Por eso a este barrio se le llama la Pequeña África. ' +
      'Hoy, los lunes y los viernes por la noche, aquí se arma una roda de samba al aire libre: músicos en círculo, la gente cantando alrededor, y cerveza fría. Es una de las experiencias más auténticas de Río.',
  }),
  RJ({
    id: 'rj_pretosnovos',
    photo: ['pt:Instituto de Pesquisa e Memória Pretos Novos', 'en:Cemitério dos Pretos Novos'],
    name: 'Instituto Pretos Novos',
    jp: 'Instituto Pretos Novos',
    lat: -22.89611, lng: -43.19, radius: 30,
    cat: 'museos', tags: ['lluvia', 'corto'],
    mins: 30,
    best: 'De martes a viernes, en horario de oficina',
    short: 'Un cementerio de africanos recién llegados, descubierto bajo una casa en 1996, hoy un lugar de memoria.',
    story:
      'Bajo esta casa hay un cementerio. En 1996, una familia que hacía obras en su casa encontró huesos humanos. Eran del Cementerio de los Pretos Novos, donde se enterraba a los africanos que morían al llegar al puerto, después del viaje en los barcos negreros, antes de ser vendidos. ' +
      'Se calcula que aquí se enterraron decenas de miles de personas, sin ceremonia, en fosas comunes. ' +
      'La familia convirtió su casa en un centro de investigación y memoria, que se puede visitar. A través de un vidrio en el suelo se ven los restos.',
  }),
  RJ({
    id: 'rj_lapa',
    photo: ['pt:Arcos da Lapa', 'en:Carioca Aqueduct'],
    name: 'Arcos de Lapa',
    jp: 'Arcos da Lapa',
    lat: -22.91306, lng: -43.18, radius: 60,
    cat: 'historia', tags: ['gratis', 'foto', 'nocturno'],
    mins: 20,
    best: 'De noche, cuando Lapa se llena de música',
    short: 'Un acueducto colonial de 1750 con 42 arcos, por el que hoy pasa el tranvía de Santa Teresa.',
    story:
      'Estos arcos blancos son el Acueducto de la Carioca, terminado en 1750 para traer agua desde los morros de Santa Teresa hasta el centro de la ciudad. Tiene cuarenta y dos arcos de dos pisos. ' +
      'A fines del siglo diecinueve dejó de llevar agua, y en 1896 se convirtió en el puente del bondinho, el tranvía amarillo que sube al barrio de Santa Teresa, y que todavía pasa por encima. ' +
      'Alrededor está Lapa, el barrio bohemio de Río. De noche, sus calles se llenan de bares, samba, choro y gente bailando en la calle.',
  }),
  RJ({
    id: 'rj_selaron',
    photo: ['pt:Escadaria Selarón', 'en:Selarón Steps'],
    name: 'Escalera Selarón',
    jp: 'Escadaria Selarón',
    lat: -22.91528, lng: -43.17917, radius: 40,
    cat: 'atracciones', tags: ['gratis', 'foto', 'corto'],
    mins: 20,
    best: 'Temprano por la mañana, antes de los grupos',
    short: 'Una escalera de 215 peldaños cubierta de más de 2.000 azulejos de todo el mundo, obra de un artista chileno.',
    story:
      'Esta escalera de colores es obra de un artista chileno, Jorge Selarón, nacido en Limache. Llegó a Río en 1983 y vivía en una casa junto a esta escalera. ' +
      'En 1990 empezó a cubrir los escalones, que estaban rotos, con trozos de azulejos que encontraba en la calle, en verde, amarillo y azul, los colores de Brasil. Después, viajeros de todo el mundo empezaron a mandarle azulejos de sus países. Hoy hay más de dos mil, de más de sesenta países. Busca los de Chile. ' +
      'Selarón decía que la obra nunca estaría terminada. Siguió trabajando en ella hasta su muerte, en 2013, en estos mismos escalones.',
  }),
  RJ({
    id: 'rj_ruinas',
    photo: ['pt:Parque das Ruínas', 'en:Parque das Ruínas'],
    name: 'Parque das Ruínas',
    jp: 'Parque das Ruínas',
    lat: -22.91694, lng: -43.18028, radius: 40,
    cat: 'miradores', tags: ['gratis', 'foto'],
    slot: 'tarde',
    mins: 30,
    best: 'Al atardecer, con vista a la bahía y el Pan de Azúcar',
    short: 'Las ruinas de la mansión de una mecenas de la Belle Époque, convertidas en mirador gratuito en Santa Teresa.',
    story:
      'Estas ruinas de ladrillo eran la mansión de Laurinda Santos Lobo, una millonaria a la que llamaban la mariscala de la elegancia. En las primeras décadas del siglo veinte, su casa era el gran salón cultural de Río: por aquí pasaron artistas, músicos y escritores, de Heitor Villa-Lobos a Isadora Duncan. ' +
      'Tras su muerte, en 1946, la casa quedó abandonada. Décadas después se transformó en un centro cultural que conserva las ruinas, con pasarelas de metal. ' +
      'Sube a la terraza: desde aquí se ve la bahía, el centro de Río y el Pan de Azúcar.',
  }),
  RJ({
    id: 'rj_santateresa',
    photo: ['pt:Santa Teresa (Rio de Janeiro)', 'en:Santa Teresa, Rio de Janeiro'],
    name: 'Santa Teresa y el bondinho',
    jp: 'Largo dos Guimarães',
    lat: -22.92139, lng: -43.18778, radius: 60,
    cat: 'barrios', tags: ['gratis', 'foto'],
    mins: 45,
    best: 'De día, subiendo en el tranvía amarillo',
    short: 'El barrio bohemio de las colinas, con casonas antiguas, artistas y el último tranvía de Río.',
    story:
      'Santa Teresa es el barrio bohemio de las colinas de Río. A fines del siglo diecinueve, las familias ricas construyeron aquí sus casonas, huyendo del calor y de las epidemias de fiebre amarilla del centro. Con el tiempo, las casonas envejecieron y llegaron artistas, músicos y escritores. ' +
      'El bondinho, el tranvía amarillo de 1896, sube por sus calles empinadas desde el centro, cruzando los Arcos de Lapa. Es el último tranvía histórico de la ciudad. ' +
      'Esta plaza, el Largo de los Guimarães, es el corazón del barrio, con bares, talleres de artistas y restaurantes. Prueba una feijoada, el plato nacional de Brasil.',
  }),
  RJ({
    id: 'rj_catedral',
    photo: ['pt:Catedral Metropolitana de São Sebastião do Rio de Janeiro', 'en:Rio de Janeiro Cathedral'],
    name: 'Catedral Metropolitana',
    jp: 'Catedral Metropolitana',
    lat: -22.91083, lng: -43.18083, radius: 60,
    cat: 'templos', tags: ['gratis', 'lluvia', 'foto'],
    mins: 20,
    best: 'A mediodía, con el sol entrando por los vitrales',
    short: 'Una catedral moderna en forma de cono, con cuatro vitrales de 64 metros de alto.',
    story:
      'Esta catedral con forma de cono, o de pirámide maya, se construyó entre 1964 y 1979. Mide setenta y cinco metros de alto y caben veinte mil personas de pie. ' +
      'Desde fuera parece de concreto gris, pero entra: cuatro vitrales gigantes, de sesenta y cuatro metros, suben del suelo al techo en verde, rojo, azul y amarillo, y se unen arriba en una cruz de vidrio. ' +
      'Está dedicada a San Sebastián, el patrono de Río, cuya fiesta es el 20 de enero, feriado en la ciudad.',
  }),
  // ── Íconos ──
  RJ({
    id: 'rj_cristo',
    photo: ['pt:Cristo Redentor', 'en:Christ the Redeemer (statue)'],
    name: 'Cristo Redentor',
    jp: 'Cristo Redentor',
    lat: -22.95194, lng: -43.21056, radius: 80,
    cat: 'miradores', tags: ['foto'],
    mins: 150,
    best: 'Temprano por la mañana o a primera hora de la tarde, con el cielo despejado; mira las cámaras antes de subir',
    short: 'La estatua de 30 metros en la cima del Corcovado, a 700 metros sobre la ciudad. Una de las nuevas maravillas del mundo.',
    fee: { brl: 87, cash: false, note: 'Con la van oficial desde el Centro de Visitantes Paineiras. El tren del Corcovado y las vans desde Copacabana cuestan más. No hay entrada sin transporte.' },
    story:
      'Estás a los pies del Cristo Redentor, en la cima del Corcovado, a setecientos metros sobre Río. La estatua mide treinta metros, más ocho de pedestal, y sus brazos abiertos se extienden veintiocho metros. ' +
      'Se inauguró en 1931. La diseñó el ingeniero brasileño Heitor da Silva Costa, y la cabeza y las manos las esculpió en Francia el escultor Paul Landowski, con ayuda del rumano Gheorghe Leonida. ' +
      'Por fuera está cubierta de miles de pequeños triángulos de piedra jabón, pegados a mano por mujeres voluntarias. Algunas escribían en el reverso nombres y deseos, que quedaron para siempre dentro de la estatua. ' +
      'Recibe varios rayos al año: tiene pararrayos, y aun así, de vez en cuando hay que reparar un dedo. En 2007 fue elegida una de las siete nuevas maravillas del mundo.',
  }),
  RJ({
    id: 'rj_paodeacucar',
    photo: ['pt:Pão de Açúcar', 'en:Sugarloaf Mountain'],
    name: 'Pan de Azúcar',
    jp: 'Pão de Açúcar',
    lat: -22.95556, lng: -43.16583, radius: 80,
    cat: 'miradores', tags: ['foto'],
    slot: 'tarde',
    mins: 150,
    best: 'Al atardecer: sube una hora antes de la puesta de sol',
    short: 'El teleférico de 1912 que sube a dos morros sobre la bahía, con la mejor vista de Río al atardecer.',
    fee: { brl: 199, cash: false, note: 'Precio oficial del Bilhete Bondinho, ida y vuelta a los dos morros. Abre todos los días de 8:00 a 22:00; último embarque a las 20:30.' },
    story:
      'El Pan de Azúcar es el morro de granito que custodia la entrada de la bahía de Guanabara, a trescientos noventa y seis metros sobre el mar. Su nombre viene probablemente de los bloques de azúcar que se exportaban en tiempos coloniales, que tenían esta misma forma de cono. ' +
      'El teleférico, el bondinho, se inauguró en 1912, y fue uno de los primeros del mundo. Sube en dos tramos: primero al morro da Urca, y luego a la cima. ' +
      'Desde arriba ves Copacabana, el Cristo, el centro y la bahía entera. En 1979 se filmó aquí una famosa escena de James Bond, con una pelea sobre el techo de la cabina.',
  }),
  RJ({
    id: 'rj_maracana',
    photo: ['pt:Estádio do Maracanã', 'en:Maracanã Stadium'],
    name: 'Estadio Maracaná',
    jp: 'Maracanã',
    lat: -22.91222, lng: -43.23028, radius: 150,
    cat: 'atracciones', tags: ['lluvia'],
    mins: 90,
    best: 'Con un partido, o en el tour, de 9:00 a 17:00 (en días de partido cierra antes)',
    short: 'El templo del fútbol, construido para el Mundial de 1950, escenario del Maracanazo y dos finales del mundo.',
    fee: { brl: 75, cash: false, note: 'Aproximado, tour del estadio. Todos los días de 9:00 a 17:00, última entrada 16:30; en días de partido cierra horas antes.' },
    story:
      'El Maracaná se construyó para el Mundial de 1950, y fue durante años el estadio más grande del mundo. En la final de ese torneo, entre Brasil y Uruguay, había casi doscientas mil personas: el récord de público de la historia del fútbol. ' +
      'Ese día ocurrió el Maracanazo: Uruguay ganó 2 a 1, y Brasil entero lloró. Aquí también marcó Pelé su gol número mil, en 1969, y se jugó la final del Mundial de 2014. ' +
      'Se remodeló varias veces, y hoy tiene capacidad para unas setenta y ocho mil personas. Es la casa del Flamengo y del Fluminense. Si puedes, ve a un partido: el ambiente es inolvidable.',
  }),
  RJ({
    id: 'rj_botanico',
    photo: ['pt:Jardim Botânico do Rio de Janeiro', 'en:Rio de Janeiro Botanical Garden'],
    name: 'Jardín Botánico',
    jp: 'Jardim Botânico',
    lat: -22.9675, lng: -43.22472, radius: 100,
    cat: 'parques', tags: ['foto'],
    mins: 90,
    best: 'Por la mañana, con menos calor',
    short: 'El jardín que fundó el rey de Portugal en 1808, con su célebre avenida de palmeras imperiales.',
    story:
      'Este jardín lo fundó en 1808 el príncipe regente Juan de Portugal, pocos meses después de llegar a Río huyendo de Napoleón. Al principio era un huerto para aclimatar especias traídas de Oriente, como la nuez moscada, la canela y el té. ' +
      'Su imagen más famosa es la avenida de palmeras imperiales, de más de treinta metros de alto. Todas descienden de una sola palmera, que plantó el propio rey: la palma madre. Durante años, los esclavizados del jardín tenían orden de quemar las semillas para que nadie más las tuviera, pero las robaban y las vendían. Por eso hoy hay palmeras imperiales por todo Brasil. ' +
      'Busca también las orquídeas, las victorias regias del lago y los monos titíes en los árboles.',
  }),
  // ── Copacabana e Ipanema ──
  RJ({
    id: 'rj_copacabana',
    photo: ['pt:Copacabana Palace', 'en:Copacabana Palace'],
    name: 'Copacabana y el Copacabana Palace',
    jp: 'Praia de Copacabana',
    lat: -22.96694, lng: -43.17861, radius: 80,
    cat: 'barrios', tags: ['gratis', 'foto'],
    mins: 30,
    best: 'Por la mañana, caminando por el paseo de ondas',
    short: 'La playa más famosa del mundo, con su paseo de ondas blancas y negras y el hotel de 1923.',
    story:
      'Esta es la playa de Copacabana, cuatro kilómetros de arena. Hasta fines del siglo diecinueve era un lugar casi deshabitado, al otro lado de los cerros. Todo cambió en 1892, cuando se abrió un túnel. ' +
      'El edificio blanco es el Copacabana Palace, de 1923, el hotel más famoso de Sudamérica. Han dormido aquí reyes, estrellas de Hollywood y los Rolling Stones. ' +
      'Y mira el suelo: el paseo de ondas blancas y negras es de piedra portuguesa, colocada a mano, imitando el diseño de una plaza de Lisboa. El paisajista Roberto Burle Marx lo amplió en 1970. ' +
      'Aquí se celebra el año nuevo más grande del mundo, con millones de personas vestidas de blanco.',
  }),
  RJ({
    id: 'rj_forte',
    photo: ['pt:Forte de Copacabana', 'en:Fort Copacabana'],
    name: 'Fuerte de Copacabana',
    jp: 'Forte de Copacabana',
    lat: -22.98639, lng: -43.18722, radius: 60,
    cat: 'historia', tags: ['foto'],
    mins: 45,
    best: 'Por la mañana, para desayunar con vista a la playa',
    short: 'Un fuerte de 1914 en la punta de Copacabana, con cañones gigantes, un museo y un café con la mejor vista de la playa.',
    story:
      'Este fuerte, en la punta sur de Copacabana, se inauguró en 1914 para defender la entrada de la bahía. Sus muros de concreto tienen hasta doce metros de grosor, y sus cañones alemanes podían disparar a más de veinte kilómetros. ' +
      'En 1922 fue escenario de una rebelión: un grupo de jóvenes tenientes se sublevó contra el gobierno, y dieciocho de ellos salieron a pie por la playa a enfrentarse a las tropas. Casi todos murieron. Se les conoce como los Dieciocho del Fuerte. ' +
      'Hoy es un museo del ejército, y adentro hay un café con una de las mejores vistas de toda la playa.',
  }),
  RJ({
    id: 'rj_arpoador',
    photo: ['pt:Pedra do Arpoador', 'en:Arpoador'],
    name: 'Atardecer en el Arpoador',
    jp: 'Pedra do Arpoador',
    lat: -22.98861, lng: -43.19194, radius: 60,
    cat: 'miradores', tags: ['gratis', 'foto'],
    slot: 'tarde',
    mins: 40,
    best: 'Al atardecer: la gente aplaude cuando el sol se esconde',
    short: 'Una roca entre Copacabana e Ipanema donde cientos de personas aplauden la puesta de sol cada día.',
    story:
      'Esta roca entre Copacabana e Ipanema es el Arpoador. Su nombre viene de los pescadores que desde aquí arponeaban ballenas, que antiguamente entraban a la bahía. ' +
      'Hoy es el mejor lugar de Río para ver el atardecer. Cada tarde, cientos de personas se sientan en la roca a mirar cómo el sol se esconde detrás del morro Dos Hermanos. Y cuando desaparece, todos aplauden. ' +
      'Es también uno de los lugares donde nació el surf en Brasil, a mediados del siglo veinte.',
  }),
  RJ({
    id: 'rj_ipanema',
    photo: ['pt:Garota de Ipanema (bar)', 'en:Ipanema'],
    name: 'Ipanema y la Garota de Ipanema',
    jp: 'Praia de Ipanema',
    lat: -22.98389, lng: -43.20306, radius: 70,
    cat: 'barrios', tags: ['gratis', 'nocturno'],
    mins: 45,
    best: 'Al caer la tarde, después del Arpoador',
    short: 'La playa de la canción más famosa de Brasil, y el bar donde Tom Jobim y Vinicius de Moraes la escribieron.',
    story:
      'Estás en Ipanema, el barrio de la canción. En 1962, en un bar de esta esquina, que entonces se llamaba Veloso, el compositor Tom Jobim y el poeta Vinicius de Moraes veían pasar cada día a una muchacha de diecisiete años, Heloísa, camino de la playa. ' +
      'De esa imagen nació Garota de Ipanema, la chica de Ipanema, la canción de bossa nova que se volvió una de las más grabadas de la historia. ' +
      'El bar hoy se llama Garota de Ipanema, y la calle lleva el nombre de Vinicius de Moraes. Las playas de Ipanema se dividen en puestos, los postos, y el Posto 9 es el más famoso.',
  }),

  // ── Experiencia: La corte en el trópico, 1808 ──
  RJ({
    id: 'rj_ct_cais',
    photo: ['pt:Praça Quinze de Novembro (Rio de Janeiro)'],
    name: 'Capítulo 1: Llega un rey',
    jp: 'Cais da Praça XV',
    lat: -22.9031, lng: -43.1737, radius: 40,
    story:
      'Estás junto a la fuente del maestro Valentim, en la Praça XV. Aquí, en 1808, estaba el muelle principal de Río de Janeiro, a la orilla del mar. ' +
      'Lisboa, noviembre de 1807. Las tropas de Napoleón están a punto de entrar en Portugal. El príncipe regente, Juan, toma una decisión sin precedentes: en lugar de rendirse, embarca a toda la corte rumbo a Brasil. ' +
      'Huyen con prisa. Unos quince mil nobles, funcionarios y sirvientes se amontonan en una flota escoltada por barcos ingleses, con la biblioteca real, el tesoro y los archivos del reino. Entre ellos va la madre de Juan, la reina María, a la que llaman la Loca. ' +
      'El viaje, con una escala en Bahía, dura más de tres meses. Hay tormentas, hambre, piojos. A algunas damas hay que raparles la cabeza. ' +
      'El 7 de marzo de 1808, la flota entra en la bahía de Guanabara. Al día siguiente, la familia real desembarca aquí, en este muelle. Suenan las campanas de todas las iglesias, hay salvas de cañón, y una multitud se agolpa para ver algo que nunca había visto: un rey europeo en América. ' +
      'Río es entonces una ciudad colonial de unos sesenta mil habitantes, la mitad esclavizados, con calles de tierra y casas bajas. De la noche a la mañana, se convierte en la capital de un imperio que va de Brasil a África y Asia. ' +
      'Es la primera y única vez en la historia que una colonia se convierte en la sede de su propia metrópoli.',
  }),
  RJ({
    id: 'rj_ct_teles',
    photo: ['pt:Arco do Teles'],
    name: 'Capítulo 2: Ponha-se na rua',
    jp: 'Arco do Teles',
    lat: -22.9025, lng: -43.175, radius: 30,
    story:
      'Pasa bajo el Arco do Teles y mira estas callecitas: son de la ciudad colonial que recibió a la corte portuguesa en 1808. ' +
      'El problema inmediato era dónde meter a quince mil personas en una ciudad pequeña. La solución fue drástica: los funcionarios del rey marcaron en la puerta de las mejores casas dos letras, P R, de Príncipe Regente. Significaba que la casa quedaba requisada para la corte, y sus dueños tenían que irse. ' +
      'Los cariocas, con humor amargo, leyeron esas letras de otra manera: ponha-se na rua. Póngase en la calle. ' +
      'Pero la llegada del rey también transformó la ciudad. Juan abre los puertos de Brasil al comercio de todas las naciones amigas, algo prohibido durante tres siglos. Funda el Banco do Brasil, la primera imprenta, la Biblioteca Real, una escuela de medicina, el Jardín Botánico. Llegan comerciantes ingleses, artistas franceses, científicos. ' +
      'En estas calles se mezclan duques con pelucas empolvadas, marineros, comerciantes y miles de esclavizados que cargan agua, barriles y personas en literas. Y es que la corte no trae la libertad: Río sigue siendo uno de los mayores mercados de esclavos del mundo. ' +
      'En 1815, Juan eleva a Brasil a reino, con el mismo rango que Portugal. Ya no es una colonia.',
  }),
  RJ({
    id: 'rj_ct_paco',
    photo: ['pt:Paço Imperial'],
    name: 'Capítulo 3: El Día del Fico',
    jp: 'Paço Imperial',
    lat: -22.90333, lng: -43.17472, radius: 35,
    story:
      'Este edificio blanco es el Paço, el palacio donde vivió y gobernó la familia real portuguesa en Río desde 1808. ' +
      'En 1816 muere la reina María, y su hijo se convierte en el rey Juan Sexto, aclamado aquí, en Río. Es el único rey europeo que subió al trono en América. ' +
      'Pero en Portugal crece el descontento. Los portugueses se sienten abandonados, gobernados desde una antigua colonia. En 1820 estalla una revolución en Oporto que exige el regreso del rey. ' +
      'En 1821, Juan Sexto vuelve a Lisboa, de mala gana. Antes de partir, se dice que le aconsejó a su hijo Pedro: si Brasil se separa, que sea contigo, que me respetarás, y no con algún aventurero. ' +
      'Pedro queda en Río como príncipe regente. Pero las cortes de Lisboa le ordenan que vuelva también a Portugal, y quieren devolver a Brasil a su condición de colonia. ' +
      'El 9 de enero de 1822, en este palacio, Pedro recibe una petición firmada por miles de brasileños que le ruegan quedarse. Y responde con una frase que todos los niños de Brasil aprenden en la escuela: si es para el bien de todos y la felicidad general de la nación, estoy listo: digan al pueblo que me quedo. En portugués, fico. ' +
      'Es el Día del Fico. Ocho meses después, el 7 de septiembre, a orillas del arroyo Ipiranga, en São Paulo, Pedro proclama la independencia de Brasil.',
  }),
  RJ({
    id: 'rj_ct_se',
    photo: ['pt:Igreja de Nossa Senhora do Carmo da Antiga Sé'],
    name: 'Capítulo 4: Un emperador en América',
    jp: 'Antiga Sé',
    lat: -22.90389, lng: -43.17556, radius: 30,
    story:
      'Esta iglesia, junto a la Praça XV, fue la capilla real de los reyes de Portugal en Río, y aquí, el 1 de diciembre de 1822, se coronó al primer emperador de Brasil. ' +
      'Pedro tiene veinticuatro años. Hace menos de tres meses proclamó la independencia, separando a Brasil de Portugal, el reino de su padre. Ahora entra en esta iglesia con un manto verde, cubierto con una esclavina de plumas de tucán, como homenaje a los pueblos indígenas. ' +
      'Brasil elige ser un imperio, no una república como sus vecinos hispanoamericanos. Y eso tiene una consecuencia: mientras la América española se fragmenta en muchos países tras sus guerras de independencia, Brasil se mantiene unido, enorme, bajo una sola corona. ' +
      'Pero también mantiene la esclavitud, durante sesenta y seis años más. ' +
      'Pedro Primero gobernará solo nueve años. En 1831 abdica en favor de su hijo de cinco años y vuelve a Portugal, donde ya había sido brevemente rey, como Pedro Cuarto, y donde luchará en una guerra civil para poner en el trono a su hija. ' +
      'Su hijo, Pedro Segundo, será coronado en esta misma iglesia en 1841, con quince años. Y gobernará casi cincuenta años, hasta que una noche de noviembre de 1889, el imperio que nació aquí desaparezca.',
  }),

  // ── Experiencia: Pequeña África y la abolición ──
  RJ({
    id: 'rj_pa_valongo',
    photo: ['pt:Cais do Valongo'],
    name: 'Capítulo 1: El muelle',
    jp: 'Cais do Valongo',
    lat: -22.89694, lng: -43.18667, radius: 40,
    story:
      'Mira estas piedras irregulares, en el fondo de la excavación. Son el Muelle del Valongo, el principal puerto de llegada de africanos esclavizados en todo el continente americano. ' +
      'Durante más de tres siglos, Brasil recibió entre cuatro y cinco millones de africanos esclavizados, cerca de cuatro de cada diez de todos los que cruzaron el Atlántico. Ningún otro país del mundo recibió tantos. ' +
      'Imagina un barco que llega a esta bahía, en 1820. Viene de Angola, del Congo o de Mozambique. Ha cruzado el océano en un viaje de uno o dos meses, con cientos de personas encadenadas en las bodegas, sin aire, con poca agua. Muchos murieron en el camino. ' +
      'Aquí, en este muelle, desembarcan. Hombres, mujeres, niños. Muchos no hablan portugués, ni siquiera la misma lengua entre ellos. Los llevan a los almacenes de la calle del Valongo, a pocos metros, donde los engordan, los lavan y los exhiben para venderlos. ' +
      'Entre 1811 y 1831, por este muelle pasaron, según las estimaciones, entre quinientas mil y un millón de personas. ' +
      'Después, en 1843, se construyó encima un muelle más elegante, para recibir a la emperatriz Teresa Cristina. Y con los años todo quedó enterrado bajo la ciudad. ' +
      'Lo encontraron en 2011, durante las obras del puerto. En 2017, la Unesco lo declaró Patrimonio de la Humanidad, como un lugar de memoria. Algunos lo comparan con Auschwitz o con Hiroshima: lugares que existen para no olvidar.',
  }),
  RJ({
    id: 'rj_pa_pretos',
    photo: ['pt:Instituto de Pesquisa e Memória Pretos Novos'],
    name: 'Capítulo 2: Los pretos novos',
    jp: 'Instituto Pretos Novos',
    lat: -22.89611, lng: -43.19, radius: 30,
    story:
      'Estás frente al Instituto Pretos Novos, en la zona del antiguo puerto de esclavos de Río. Bajo esta casa hay un cementerio. ' +
      'A los africanos recién desembarcados se les llamaba pretos novos, negros nuevos. Llegaban enfermos, desnutridos, agotados por el viaje. Muchos morían a los pocos días, antes de ser vendidos. ' +
      'Entre fines del siglo dieciocho y 1830, se los enterraba aquí, en el Cementerio de los Pretos Novos. Sin nombre, sin ceremonia. Los viajeros de la época contaban que los cuerpos quedaban a veces a medio cubrir, y que se los quemaba para hacer lugar a otros. Se calcula que aquí se enterró a decenas de miles de personas. ' +
      'Con los años, el cementerio se olvidó, y sobre él se construyeron casas. ' +
      'En 1996, una familia, la de Merced Guimarães, hacía obras en su casa, en este lugar, y empezó a encontrar huesos. Muchos huesos. Eran del cementerio perdido. ' +
      'En lugar de taparlos, la familia decidió dedicar su casa a la memoria de esas personas. Hoy es un centro de investigación, y a través de un vidrio en el suelo se ven los restos. Los arqueólogos estudiaron los dientes y huesos, y pudieron saber de qué regiones de África venían, qué comían, cuán jóvenes eran. La mayoría eran adolescentes y jóvenes. ' +
      'En 1831, una ley prohibió la llegada de esclavos a Brasil. Pero no se cumplió: los barcos siguieron desembarcando en secreto en playas lejanas durante veinte años más.',
  }),
  RJ({
    id: 'rj_pa_prainha',
    photo: ['pt:Largo de São Francisco da Prainha'],
    name: 'Capítulo 3: El 13 de mayo',
    jp: 'Largo da Prainha',
    lat: -22.8971, lng: -43.1847, radius: 35,
    story:
      'Estás en el Largo de la Prainha, una pequeña plaza junto al antiguo puerto de esclavos de Río. Domingo 13 de mayo de 1888. ' +
      'Brasil es el último país de América que mantiene la esclavitud. En los años anteriores, el movimiento abolicionista ha crecido: periodistas como José do Patrocínio, hijo de una mujer esclavizada, escritores como Joaquim Nabuco, y miles de esclavizados que huyen de las haciendas y forman quilombos, comunidades libres en los montes. ' +
      'El emperador Pedro Segundo está de viaje en Europa, enfermo. Gobierna como regente su hija, la princesa Isabel. ' +
      'Esa tarde, en el palacio de la Praça XV, Isabel firma una ley de solo dos artículos. El primero dice: queda declarada extinta, desde la fecha de esta ley, la esclavitud en Brasil. El segundo: revóquense las disposiciones en contrario. La llamarán la Ley Áurea, la ley de oro. ' +
      'La noticia corre por la ciudad. La gente sale a las calles. Hay música, bailes, fuegos artificiales. Las fiestas duran días. Cerca de setecientas mil personas son libres. ' +
      'Pero la libertad llega sin nada más. Ni tierras, ni trabajo, ni escuelas, ni indemnización. Los ex esclavizados quedan librados a su suerte. Muchos se quedan en las haciendas a trabajar casi en las mismas condiciones. Otros vienen a las ciudades, y se instalan en barrios pobres, como estos alrededor del puerto, o en los morros. ' +
      'Un año y medio después, el Imperio caerá. Muchos dirán que los grandes hacendados, furiosos por la abolición, le retiraron su apoyo a la monarquía.',
  }),
  RJ({
    id: 'rj_pa_pedra',
    photo: ['pt:Pedra do Sal'],
    name: 'Capítulo 4: Donde nació el samba',
    jp: 'Pedra do Sal',
    lat: -22.8975, lng: -43.18556, radius: 40,
    story:
      'Estás frente a la Pedra do Sal, la gran roca con escalones tallados, en el barrio de la Saúde, junto al antiguo puerto de esclavos. Después de la abolición, en 1888, aquí comienza otra historia. ' +
      'A estas calles llegan familias afrobrasileñas de todo el país, sobre todo de Bahía. Trabajan como estibadores en el puerto, como lavanderas, como vendedoras de dulces. Y traen sus tradiciones: los ritmos, las religiones de origen africano, como el candomblé, y las fiestas. ' +
      'El periodista y artista Heitor dos Prazeres llamó a esta zona la Pequeña África. ' +
      'Las mujeres bahianas mayores, las tías, son el centro de esa comunidad. La más famosa es Tia Ciata, una cocinera y sacerdotisa del candomblé. En su casa, en el centro de Río, se reúnen los músicos, en fiestas que duran días. La policía persigue esas reuniones, porque el samba y las religiones africanas se consideran cosa de vagos. ' +
      'En esas fiestas nace un ritmo nuevo. En 1916, de ese círculo sale Pelo Telefone, la primera canción registrada oficialmente como samba. ' +
      'El ritmo que la policía perseguía se convierte, en pocas décadas, en el símbolo de Brasil. ' +
      'Hoy, cada lunes y cada viernes por la noche, en esta misma piedra se arma una roda de samba. Los músicos se sientan en círculo, y la gente canta alrededor, como hace más de cien años. ' +
      'Y en 2005, la comunidad de este lugar fue reconocida oficialmente como un quilombo: el Quilombo de la Pedra do Sal.',
  }),

  // ── Experiencia: El último baile del Imperio, 1889 ──
  RJ({
    id: 'rj_bi_baile',
    photo: ['pt:Ilha Fiscal'],
    name: 'Capítulo 1: El baile de la Isla Fiscal',
    jp: 'Espaço Cultural da Marinha',
    lat: -22.8977, lng: -43.1737, radius: 50,
    story:
      'Mira hacia la bahía: ese castillito verde, con torres, es la Isla Fiscal. Río de Janeiro, noche del 9 de noviembre de 1889. ' +
      'Esta noche el Imperio de Brasil da la fiesta más grande de su historia. Es en honor de los oficiales de un barco de guerra chileno, el acorazado Almirante Cochrane, que está de visita. Pero también es una demostración de fuerza del gobierno, que pasa por un momento difícil. ' +
      'Los botes cruzan la bahía iluminada con faroles. Llegan miles de invitados, se dice que más de tres mil, en uniforme de gala y vestidos de seda. La isla brilla iluminada como nunca. Hay orquestas, salones de baile y un banquete enorme: las crónicas hablan de miles de botellas de vino y champán, y de toneladas de comida. ' +
      'El emperador Pedro Segundo llega con la emperatriz Teresa Cristina. Tiene sesenta y tres años, una larga barba blanca, y está cansado y enfermo. Al entrar, tropieza. Y con humor dice una frase que se volverá famosa: el monarca resbaló, pero la monarquía no se cayó. ' +
      'Esa misma noche, en otro lugar de la ciudad, en el Club Militar, un grupo de oficiales republicanos se reúne en secreto. Han decidido terminar con la monarquía. ' +
      'Mientras en la isla se baila hasta el amanecer, la conspiración avanza. ' +
      'Seis días después, el Imperio dejará de existir.',
  }),
  RJ({
    id: 'rj_bi_campo',
    photo: ['pt:Campo de Santana'],
    name: 'Capítulo 2: El 15 de noviembre',
    jp: 'Campo de Santana',
    lat: -22.9045, lng: -43.1905, radius: 70,
    story:
      'Estás en el Campo de Santana. Frente a este parque estaba el cuartel general del ejército de Brasil. Mañana del 15 de noviembre de 1889. ' +
      'Brasil lleva más de seis décadas como imperio. Pero muchos ya no lo quieren: los militares se sienten despreciados por el gobierno, los grandes hacendados no perdonan la abolición de la esclavitud del año anterior, y crece un movimiento republicano. Además, el emperador está viejo y enfermo, y su heredera, la princesa Isabel, no es popular entre las élites. ' +
      'Al amanecer, tropas del ejército salen de sus cuarteles y marchan hacia aquí. Las encabeza el mariscal Deodoro da Fonseca, un viejo militar monárquico, amigo del emperador. Está tan enfermo que apenas puede montar a caballo. ' +
      'Dentro del cuartel, el jefe de gobierno, el vizconde de Ouro Preto, está reunido con sus ministros. Ordena a las tropas leales que resistan. Pero los soldados no disparan contra sus compañeros. ' +
      'Deodoro entra al cuartel y destituye al gabinete. Hasta hoy, los historiadores discuten si esa mañana quería derribar al emperador o solo al gobierno. Algunos cuentan que gritó viva el emperador. ' +
      'Pero los republicanos no pierden el tiempo. Esa tarde, en el ayuntamiento, el periodista José do Patrocínio proclama la República. ' +
      'No hay combates. No hay muertos. Una de las monarquías más largas de América cae casi sin que el pueblo lo note. Un testigo escribió que la gente miraba los desfiles de soldados sin entender, creyendo que era una parada militar.',
  }),
  RJ({
    id: 'rj_bi_paco',
    photo: ['pt:Paço Imperial'],
    name: 'Capítulo 3: Veinticuatro horas',
    jp: 'Paço Imperial',
    lat: -22.90333, lng: -43.17472, radius: 35,
    story:
      'Estás frente al Paço Imperial, el palacio de la familia real en el centro de Río. Tarde del 15 de noviembre de 1889. Esa mañana, un golpe militar ha derribado al gobierno. ' +
      'El emperador Pedro Segundo estaba en Petrópolis, su residencia de verano en la sierra. Al enterarse, baja a Río y llega a este palacio. Pide calma. Intenta formar un nuevo gobierno. Todavía cree que puede salvar la situación. ' +
      'Pero ya es tarde. Esa misma noche se proclama la República. ' +
      'Al día siguiente, el 16 de noviembre, llega al palacio un mensaje del nuevo gobierno provisional: la familia imperial tiene veinticuatro horas para abandonar el país. ' +
      'El palacio está rodeado de soldados. Pedro Segundo no se resiste. No quiere una guerra civil. No firma ninguna abdicación, pero acepta partir. Dice que se va con la conciencia tranquila. ' +
      'Pedro Segundo gobernó Brasil casi cincuenta años. Era un hombre culto, que hablaba muchos idiomas, se carteaba con Victor Hugo y Pasteur, y fue de los primeros en usar el teléfono de Graham Bell. Muchos brasileños lo respetaban, incluso los que querían la república. ' +
      'Esa noche, el gobierno teme que su partida a plena luz del día provoque manifestaciones. Así que decide sacarlo en secreto, de madrugada.',
  }),
  RJ({
    id: 'rj_bi_cais',
    photo: ['pt:Praça Quinze de Novembro (Rio de Janeiro)'],
    name: 'Capítulo 4: La partida',
    jp: 'Cais Pharoux',
    lat: -22.9031, lng: -43.1737, radius: 40,
    story:
      'Estás en el antiguo muelle de la Praça XV, junto a la fuente del maestro Valentim. Madrugada del 17 de noviembre de 1889. Hace dos días cayó la monarquía, y el emperador Pedro Segundo debe abandonar Brasil. ' +
      'Son cerca de las tres de la mañana. En la oscuridad, los soldados sacan del palacio a la familia imperial y la traen hasta aquí, al muelle. El emperador, la emperatriz Teresa Cristina, la princesa Isabel, su esposo y sus hijos. ' +
      'No hay multitudes, no hay despedidas. Solo algunos fieles. Un bote los lleva a un barco, y de ahí a otro, el Alagoas, que zarpará rumbo a Europa. ' +
      'Pedro Segundo no volverá a ver Brasil. La emperatriz Teresa Cristina muere a las pocas semanas, en Oporto, de tristeza según dicen. Él muere en París en 1891, en un hotel modesto. ' +
      'Entre sus cosas encuentran una pequeña almohada con tierra de Brasil, que había recogido antes de partir, y pidió que se la pusieran bajo la cabeza en su ataúd. ' +
      'Francia le hace un funeral de jefe de Estado. En Brasil, la República prohíbe durante décadas que la familia imperial vuelva al país. ' +
      'En 1921, los restos de Pedro Segundo y de Teresa Cristina regresan por fin a Brasil. Hoy descansan en la catedral de Petrópolis. ' +
      'Y esta plaza, el muelle desde donde partió el último emperador, se llama hoy Plaza 15 de Noviembre, por el día en que nació la República.',
  }),

  // ── Experiencia: El Maracanazo, 1950 ──
  RJ({
    id: 'rj_mz_bellini',
    photo: ['pt:Estádio do Maracanã'],
    name: 'Capítulo 1: El estadio más grande del mundo',
    jp: 'Estátua do Bellini',
    lat: -22.9134, lng: -43.2292, radius: 50,
    story:
      'Estás junto al Maracaná, frente a la estatua de Bellini, el capitán que levantó la primera Copa del Mundo de Brasil en 1958. Pero esta historia empieza ocho años antes. ' +
      'Río de Janeiro, 1950. Brasil organiza el primer Mundial de fútbol después de la Segunda Guerra Mundial. Europa está en ruinas. Brasil quiere mostrarle al mundo que es un país moderno, y para eso construye el estadio más grande de la historia. ' +
      'Las obras empiezan en 1948. Trabajan miles de obreros, día y noche. Cuando se inaugura, en junio de 1950, el estadio todavía no está terminado: faltan baños, y hay andamios por todas partes. Pero caben casi doscientas mil personas. ' +
      'Brasil arrasa en el torneo. En la ronda final, que se juega como un pequeño campeonato entre cuatro equipos, golea siete a uno a Suecia y seis a uno a España. Juega un fútbol alegre, ofensivo, que maravilla a todos. ' +
      'Queda un solo partido: Brasil contra Uruguay, el 16 de julio. Por el sistema del torneo, a Brasil le basta un empate para ser campeón del mundo. Uruguay está obligado a ganar. ' +
      'Uruguay es un país de dos millones de habitantes. Brasil tiene más de cincuenta. ' +
      'Nadie en Río duda del resultado. Ya se han impreso diarios que proclaman a Brasil campeón. Se ha compuesto una marcha de la victoria. Se han acuñado medallas con los nombres de los jugadores brasileños. ' +
      'Solo falta jugar.',
  }),
  RJ({
    id: 'rj_mz_previa',
    photo: ['pt:Estádio do Maracanã'],
    name: 'Capítulo 2: Los de afuera son de palo',
    jp: 'Maracanã',
    lat: -22.9124, lng: -43.228, radius: 50,
    story:
      'Imagina las rampas del Maracaná la mañana del domingo 16 de julio de 1950, el día de la final del Mundial entre Brasil y Uruguay. Desde temprano, una marea humana sube hacia las tribunas. Banderas, cohetes, papel picado. ' +
      'Según las cifras oficiales, pagan entrada ciento setenta y tres mil personas; con los invitados y los que se colaron, se calcula que hay casi doscientas mil. Es el mayor público de la historia del fútbol. ' +
      'Antes del partido, el alcalde de Río habla por los altavoces. Dice algo así: ustedes, brasileños, a quienes ya saludo como campeones del mundo. ' +
      'En el vestuario de Uruguay, el ambiente es otro. Se cuenta que un dirigente les pidió a los jugadores perder con dignidad, no recibir muchos goles. ' +
      'Pero el capitán uruguayo, Obdulio Varela, un centrocampista duro al que llaman el Negro Jefe, no está de acuerdo. La leyenda cuenta que esa mañana había comprado los diarios que daban a Brasil por campeón, y los había tirado al suelo del baño, invitando a sus compañeros a orinar encima. ' +
      'Y antes de salir a la cancha, les dice una frase que pasará a la historia: los de afuera son de palo. Es decir, que las doscientas mil personas de las tribunas no juegan. Que adentro son once contra once. ' +
      'A las tres de la tarde, los equipos salen al campo. El rugido es ensordecedor.',
  }),
  RJ({
    id: 'rj_mz_gol',
    photo: ['pt:Maracanaço', 'en:Uruguay v Brazil (1950 FIFA World Cup)'],
    name: 'Capítulo 3: El silencio',
    jp: 'Maracanã',
    lat: -22.9108, lng: -43.2296, radius: 50,
    story:
      'Imagina el ruido que salía de este estadio la tarde del 16 de julio de 1950, en la final del Mundial entre Brasil y Uruguay. A Brasil le basta un empate para ser campeón. ' +
      'El primer tiempo termina cero a cero. Brasil ataca, pero el arquero uruguayo, Roque Máspoli, lo detiene todo. ' +
      'A los dos minutos del segundo tiempo, Friaça marca para Brasil. Uno a cero. El estadio explota. Ya está, piensan todos. ' +
      'Pero Obdulio Varela toma la pelota, camina despacio hasta el árbitro y reclama un supuesto fuera de juego. Discute, gana tiempo, enfría el partido. Cuando la pelota vuelve a rodar, Uruguay es otro equipo. ' +
      'Minuto sesenta y seis. Alcides Ghiggia corre por la derecha y centra. Juan Alberto Schiaffino remata. Uno a uno. Todavía es suficiente para Brasil. Pero en las tribunas empieza a crecer el miedo. ' +
      'Minuto setenta y nueve. Otra vez Ghiggia por la derecha. El arquero brasileño, Barbosa, espera el centro, como en el primer gol, y se adelanta un paso. Pero Ghiggia no centra: patea al arco, entre Barbosa y el palo. ' +
      'Gol. Dos a uno para Uruguay. ' +
      'Y entonces, el silencio. Doscientas mil personas callan de golpe. Los periodistas de la época dijeron que se podía oír el sonido de la pelota golpeando los pies de los jugadores. ' +
      'Años después, Ghiggia dijo una frase famosa: solo tres personas hicieron callar al Maracaná: Frank Sinatra, el papa Juan Pablo Segundo y yo. ' +
      'Brasil ataca desesperado en los últimos minutos. Pero el árbitro pita el final. Uruguay es campeón del mundo.',
  }),
  RJ({
    id: 'rj_mz_despues',
    photo: ['pt:Estádio do Maracanã'],
    name: 'Capítulo 4: Después del Maracanazo',
    jp: 'Maracanã',
    lat: -22.9106, lng: -43.2322, radius: 60,
    story:
      'Estás junto al Maracaná, donde el 16 de julio de 1950 Uruguay le ganó a Brasil la final del Mundial, dos a uno. ' +
      'Al terminar el partido, nadie sabe qué hacer. No hay ceremonia preparada para un campeón que no sea Brasil. Jules Rimet, el presidente de la FIFA, baja a la cancha con la copa en la mano y se la entrega casi a escondidas a Obdulio Varela, sin discursos. Los discursos estaban escritos en portugués. ' +
      'Esa noche, Río es una ciudad de luto. Hay gente que llora en las calles. Obdulio sale a recorrer los bares de la ciudad y, según contó, terminó consolando a los brasileños que encontraba. ' +
      'El dramaturgo Nelson Rodrigues escribió que fue la Hiroshima de Brasil. Y el país buscó culpables. El más señalado fue el arquero, Moacir Barbosa, que era negro, como varios de los defensores acusados. Barbosa cargó con esa culpa toda su vida. Poco antes de morir dijo: en Brasil la pena máxima es de treinta años, y yo ya cumplí cincuenta. ' +
      'Brasil cambió hasta su camiseta. Hasta entonces era blanca, y se consideró de mala suerte. En 1953, un concurso eligió una nueva, verde y amarilla, la famosa canarinha. ' +
      'Y Brasil aprendió de la derrota. Ocho años después ganó su primer Mundial, en Suecia, con un muchacho de diecisiete años llamado Pelé. Después ganaría cuatro más. Es el país con más títulos de la historia. ' +
      'En Uruguay, la palabra Maracanazo es sinónimo de hazaña imposible. En Brasil, de tragedia. Es el mismo partido, contado desde dos lados.',
  }),
];
