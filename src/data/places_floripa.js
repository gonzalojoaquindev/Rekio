// Lugares de Florianópolis (Brasil): catálogo, paradas de recorridos y capítulos de las experiencias
// inmersivas. Coordenadas estimadas: conviene calibrarlas en terreno.
const FL = (o) => ({ city: 'floripa', nameLang: 'pt', type: 'historia', radius: 70, ...o });

export const FLORIPA = [
  // ── Centro histórico ──
  FL({
    id: 'fl_pracaxv',
    photo: ['pt:Praça XV de Novembro (Florianópolis)', 'en:Florianópolis'],
    name: 'Praça XV y la higuera centenaria',
    jp: 'Praça XV de Novembro',
    lat: -27.5963, lng: -48.5490,
    cat: 'historia', tags: ['gratis', 'foto'],
    mins: 20,
    best: 'Por la mañana, a la sombra de la higuera',
    short: 'La plaza fundacional de la antigua Desterro, con una higuera gigante que, según la tradición, da suerte.',
    story:
      'Estás en la Praça XV, el corazón de Florianópolis. Aquí nació la ciudad: hacia 1673, el bandeirante Francisco Dias Velho fundó en esta colina un poblado llamado Nossa Senhora do Desterro. Durante más de doscientos años, la ciudad se llamó Desterro. ' +
      'El árbol enorme del centro es la figueira, una higuera centenaria. Se trasplantó a esta plaza en 1891, y sus ramas son tan largas que hay que sostenerlas con soportes de hierro. ' +
      'La tradición dice que si das vueltas alrededor del árbol, tendrás suerte, o encontrarás pareja. Siete vueltas para casarte, dicen algunos.',
  }),
  FL({
    id: 'fl_catedral',
    photo: ['pt:Catedral Metropolitana de Florianópolis', 'en:Florianópolis Metropolitan Cathedral'],
    name: 'Catedral Metropolitana',
    jp: 'Catedral Metropolitana',
    lat: -27.5956, lng: -48.5495, radius: 50,
    cat: 'templos', tags: ['gratis', 'lluvia', 'corto'],
    mins: 15,
    best: 'Por la mañana',
    short: 'La catedral en lo alto de la plaza, en el lugar de la capilla que levantó el fundador de Desterro.',
    story:
      'Esta catedral se levanta donde el fundador de la ciudad, Francisco Dias Velho, construyó en el siglo diecisiete una pequeña capilla dedicada a Nuestra Señora del Desterro, la Virgen que huye con Jesús a Egipto. De ella tomó la ciudad su primer nombre. ' +
      'El edificio actual es del siglo dieciocho, aunque fue reformado muchas veces. Adentro, busca la escultura de la Huida a Egipto, con la Virgen, el niño y José. ' +
      'Desde las escaleras de la catedral tienes la mejor vista de la plaza y de la higuera.',
  }),
  FL({
    id: 'fl_palacio',
    photo: ['pt:Palácio Cruz e Sousa', 'en:Cruz e Sousa Palace'],
    name: 'Palacio Cruz e Sousa',
    jp: 'Palácio Cruz e Sousa',
    lat: -27.5967, lng: -48.5502, radius: 45,
    cat: 'museos', tags: ['lluvia', 'foto'],
    mins: 45,
    best: 'De martes a domingo, para entrar al Museo Histórico',
    short: 'El antiguo palacio de gobierno, de color rosado, hoy Museo Histórico de Santa Catarina.',
    story:
      'Este palacio rosado fue durante siglos la sede del gobierno de Santa Catarina. Hoy es el Museo Histórico del estado, con salones decorados, muebles de época y una escalera de mármol. ' +
      'Lleva el nombre de João da Cruz e Sousa, uno de los grandes poetas de Brasil, nacido en Desterro en 1861. Era hijo de personas esclavizadas, y se convirtió en el principal poeta simbolista del país. ' +
      'En este edificio se vivieron algunos de los días más oscuros de la ciudad, durante la Revolución Federalista de 1893 y 1894. El museo tiene una exposición sobre ellos.',
  }),
  FL({
    id: 'fl_alfandega',
    photo: ['pt:Casa da Alfândega (Florianópolis)', 'en:Florianópolis'],
    name: 'Casa de la Aduana',
    jp: 'Casa da Alfândega',
    lat: -27.5970, lng: -48.5517, radius: 40,
    cat: 'compras', tags: ['gratis', 'lluvia', 'corto'],
    mins: 20,
    best: 'De lunes a sábado; venden artesanía de la isla',
    short: 'La antigua aduana del puerto, de 1876, hoy tienda de artesanía local y encaje de bolillos.',
    story:
      'Este edificio neoclásico era la Aduana de Desterro, construida en 1876. En esa época el mar llegaba hasta aquí: los barcos atracaban frente a la puerta, y todo lo que entraba o salía de la isla pasaba por este edificio. ' +
      'Con el tiempo, la costa se rellenó y el mar quedó lejos. ' +
      'Hoy es un centro de artesanía. Busca la renda de bilro, el encaje de bolillos que trajeron las mujeres de las islas Azores, y las figuras del boi de mamão, la fiesta popular de la isla.',
  }),
  FL({
    id: 'fl_mercado',
    photo: ['pt:Mercado Público de Florianópolis', 'en:Florianópolis Public Market'],
    name: 'Mercado Público',
    jp: 'Mercado Público',
    lat: -27.5975, lng: -48.5528, radius: 50,
    cat: 'comida', tags: ['lluvia', 'foto'],
    mins: 60,
    best: 'Al mediodía, para comer, o los viernes por la tarde, con música',
    short: 'El mercado de fines del siglo XIX, con pescaderías, bares y el famoso Box 32.',
    story:
      'Este es el Mercado Público, el lugar de encuentro de la ciudad desde fines del siglo diecinueve. Sus dos alas de color ocre rodean un patio central, hoy cubierto, lleno de mesas. ' +
      'Aquí se vende pescado, camarones, mariscos, especias, cachaça y artesanía. Y a la hora de almuerzo, y sobre todo los viernes por la tarde, el patio se llena de gente tomando cerveza y comiendo bolinhos de bacalao. ' +
      'Prueba algo de la isla: ostras, que Florianópolis produce más que ninguna otra ciudad de Brasil, o una sequência de camarão, camarones preparados de muchas formas.',
  }),
  FL({
    id: 'fl_ponte',
    photo: ['pt:Ponte Hercílio Luz', 'en:Hercílio Luz Bridge'],
    name: 'Puente Hercílio Luz',
    jp: 'Ponte Hercílio Luz',
    lat: -27.5938, lng: -48.5625, radius: 80,
    cat: 'miradores', tags: ['gratis', 'foto', 'nocturno'],
    mins: 30,
    best: 'Al atardecer, y quédate cuando se encienden las luces',
    short: 'El puente colgante de 1926, símbolo de la ciudad, cerrado casi tres décadas y reabierto en 2019.',
    story:
      'Este puente colgante es el símbolo de Florianópolis. Se inauguró el 13 de mayo de 1926, y fue la primera conexión por tierra entre la isla y el continente. Mide ochocientos veintiún metros. ' +
      'Lo construyó una empresa estadounidense, y lleva el nombre del gobernador Hercílio Luz, que lo impulsó. Él no llegó a verlo terminado: murió dos años antes de la inauguración. ' +
      'En 1982 se cerró por problemas en su estructura, y estuvo décadas sin uso. Después de una larga restauración, se reabrió el 30 de diciembre de 2019. Puedes cruzarlo a pie o en bicicleta. Al anochecer, sus luces cambian de color.',
  }),
  // ── Lagoa da Conceição y Joaquina ──
  FL({
    id: 'fl_mirantelagoa',
    photo: ['pt:Lagoa da Conceição', 'en:Lagoa da Conceição'],
    name: 'Mirador de la Lagoa',
    jp: 'Mirante da Lagoa',
    lat: -27.5925, lng: -48.4870, radius: 80,
    cat: 'miradores', tags: ['gratis', 'foto', 'corto'],
    mins: 15,
    best: 'Por la mañana, con la laguna brillando al sol',
    short: 'El mirador en lo alto del morro, con la vista de la laguna, las dunas y el mar.',
    story:
      'Desde este mirador ves la Lagoa da Conceição, una laguna de agua salada en el centro de la isla. Al fondo, las dunas de arena blanca, y detrás, el océano Atlántico. ' +
      'La isla de Santa Catarina tiene unos cincuenta kilómetros de largo y más de cuarenta playas. Desde aquí entiendes por qué la llaman la Isla de la Magia. ' +
      'Abajo, a orillas de la laguna, está el pueblo de la Lagoa, que fue una aldea de pescadores azorianos y hoy es el barrio más animado de la isla.',
  }),
  FL({
    id: 'fl_lagoa',
    photo: ['pt:Lagoa da Conceição', 'en:Lagoa da Conceição'],
    name: 'Centrinho da Lagoa',
    jp: 'Centrinho da Lagoa',
    lat: -27.6027, lng: -48.4706, radius: 80,
    cat: 'barrios', tags: ['gratis', 'nocturno'],
    mins: 45,
    best: 'Al atardecer y de noche, con bares y restaurantes',
    short: 'El pueblito a orillas de la laguna, con la iglesia de 1750, bares y restaurantes de mariscos.',
    story:
      'Estás en el Centrinho da Lagoa, el centro del barrio de la Lagoa da Conceição. Aquí se instalaron, a mediados del siglo dieciocho, familias llegadas de las islas Azores, en medio del Atlántico. En lo alto, la iglesia de Nuestra Señora de la Concepción es de 1750. ' +
      'Durante dos siglos fue una aldea de pescadores y de rendeiras, las mujeres que tejían encaje de bolillos. Y es uno de los lugares donde más se contaban historias de brujas. ' +
      'Hoy es el barrio más animado de la isla, con estudiantes, surfistas y viajeros. De noche, los bares a orillas de la laguna se llenan.',
  }),
  FL({
    id: 'fl_rendeiras',
    photo: ['pt:Lagoa da Conceição', 'en:Lagoa da Conceição'],
    name: 'Avenida de las Rendeiras',
    jp: 'Avenida das Rendeiras',
    lat: -27.6085, lng: -48.4650, radius: 80,
    cat: 'comida', tags: ['gratis', 'foto'],
    mins: 45,
    best: 'A la hora de almuerzo, con vista a la laguna',
    short: 'La avenida junto a la laguna, con restaurantes de mariscos y puestos de encaje de bolillos.',
    story:
      'Esta avenida junto a la laguna se llama de las Rendeiras, en honor a las encajeras. Durante generaciones, las mujeres de la Lagoa se sentaban a la puerta de sus casas a tejer renda de bilro, el encaje de bolillos que sus abuelas trajeron de las Azores. ' +
      'Tejían con decenas de palillos de madera que se cruzan a gran velocidad sobre una almohada. Todavía hay algunas, y venden sus manteles y caminos de mesa. ' +
      'Hoy la avenida está llena de restaurantes con mesas frente al agua. Pide una sequência de camarão.',
  }),
  FL({
    id: 'fl_dunas',
    photo: ['pt:Dunas da Joaquina', 'en:Joaquina Beach'],
    name: 'Dunas de la Joaquina',
    jp: 'Dunas da Joaquina',
    lat: -27.6225, lng: -48.4605, radius: 120,
    cat: 'atracciones', tags: ['gratis', 'foto'],
    mins: 60,
    best: 'Por la tarde, con luz suave; arriendan tablas de sandboard',
    short: 'Las grandes dunas de arena blanca entre la laguna y el mar, para bajar en tabla de sandboard.',
    story:
      'Estas dunas gigantes de arena blanca se forman con el viento que sopla desde el mar. Están protegidas como parque natural. ' +
      'Son el lugar del sandboard: se arriendan tablas al pie de las dunas, y la gente sube a pie para bajar deslizándose. Subir cuesta; bajar dura segundos. ' +
      'Desde arriba se ve la laguna de un lado y el océano del otro. Lleva agua y protector: la arena refleja el sol.',
  }),
  FL({
    id: 'fl_joaquina',
    photo: ['pt:Praia da Joaquina', 'en:Joaquina Beach'],
    name: 'Playa de la Joaquina',
    jp: 'Praia da Joaquina',
    lat: -27.6290, lng: -48.4490, radius: 120,
    cat: 'parques', tags: ['gratis', 'foto'],
    slot: 'tarde',
    mins: 90,
    best: 'Por la tarde, para ver a los surfistas',
    short: 'La playa de surf más famosa de la isla, escenario de campeonatos internacionales.',
    story:
      'La Joaquina es la playa de surf más famosa de Florianópolis. Desde los años setenta y ochenta, aquí se han corrido campeonatos de surf nacionales e internacionales. ' +
      'El mar es abierto y frío, con olas fuertes: báñate con cuidado y cerca de los salvavidas. ' +
      'En el extremo sur, unas grandes rocas forman piscinas naturales. Sube a ellas para ver la playa entera.',
  }),
  // ── Santo Antônio de Lisboa ──
  FL({
    id: 'fl_necessidades',
    photo: ['pt:Igreja de Nossa Senhora das Necessidades', 'en:Santo Antônio de Lisboa'],
    name: 'Iglesia de las Necesidades',
    jp: 'Igreja de Nossa Senhora das Necessidades',
    lat: -27.5085, lng: -48.5195, radius: 50,
    cat: 'templos', tags: ['gratis', 'foto', 'corto'],
    mins: 15,
    best: 'Al atardecer, con la luz sobre la bahía',
    short: 'La iglesia azoriana de Santo Antônio de Lisboa, del siglo XVIII, frente a la bahía norte.',
    story:
      'Esta iglesia blanca es el centro de Santo Antônio de Lisboa, uno de los pueblos más antiguos de la isla. La levantaron a mediados del siglo dieciocho los colonos llegados de las islas Azores. ' +
      'Está dedicada a Nuestra Señora de las Necesidades. Su sencilla fachada, de cal blanca, mira a la bahía, como las iglesias de los pueblos de pescadores de Portugal. ' +
      'Desde su atrio se ve la bahía norte, el continente al otro lado y, en días claros, las islas de las fortalezas.',
  }),
  FL({
    id: 'fl_casario',
    photo: ['pt:Santo Antônio de Lisboa (Florianópolis)', 'en:Santo Antônio de Lisboa'],
    name: 'Casario de Santo Antônio de Lisboa',
    jp: 'Rua XV de Novembro',
    lat: -27.5078, lng: -48.5205, radius: 60,
    cat: 'barrios', tags: ['gratis', 'foto'],
    mins: 30,
    best: 'Por la tarde, paseando sin prisa',
    short: 'Una calle de casitas coloniales azorianas, con galerías, cafés y restaurantes.',
    story:
      'Camina por esta calle de casitas bajas, de colores, con ventanas y puertas de madera. Es uno de los conjuntos coloniales mejor conservados de la isla, de los tiempos de los azorianos. ' +
      'Las casas se construían pegadas unas a otras, a orillas del mar, y detrás tenían huertos y, a veces, un engenho de farinha, un molino donde se hacía harina de mandioca. ' +
      'Hoy muchas son galerías de arte, cafés y restaurantes, pero el pueblo conserva su calma.',
  }),
  FL({
    id: 'fl_trapiche',
    photo: ['pt:Santo Antônio de Lisboa (Florianópolis)', 'en:Santo Antônio de Lisboa'],
    name: 'Orilla y ostras de Santo Antônio',
    jp: 'Trapiche de Santo Antônio de Lisboa',
    lat: -27.5068, lng: -48.5212, radius: 60,
    cat: 'comida', tags: ['foto'],
    slot: 'tarde',
    mins: 60,
    best: 'Al atardecer, con una porción de ostras frente al mar',
    short: 'La orilla de la bahía, con restaurantes de ostras de cultivo y uno de los mejores atardeceres de la isla.',
    story:
      'Desde esta orilla, el sol se pone sobre la bahía y sobre las montañas del continente. Es uno de los atardeceres más bonitos de Florianópolis. ' +
      'En el agua tranquila de la bahía norte se cultivan ostras, colgadas en cuerdas bajo esas balsas que ves flotando. Florianópolis es la mayor productora de ostras de Brasil. ' +
      'Pide una porción de ostras frescas, gratinadas o al vapor, y espera a que el cielo se ponga naranja.',
  }),
  FL({
    id: 'fl_sambaqui',
    photo: ['pt:Sambaqui (Florianópolis)', 'en:Santo Antônio de Lisboa'],
    name: 'Sambaqui',
    jp: 'Sambaqui',
    lat: -27.4945, lng: -48.5255, radius: 100,
    cat: 'miradores', tags: ['gratis', 'foto'],
    slot: 'tarde',
    mins: 40,
    best: 'Al atardecer, desde el muelle',
    short: 'Un pueblito de pescadores al norte de Santo Antônio, con un muelle para ver la puesta de sol.',
    story:
      'Este pueblito tranquilo se llama Sambaqui. Su nombre viene de los sambaquis, enormes montículos de conchas que dejaron los pueblos que vivieron en esta costa hace miles de años, mucho antes de los guaraníes y de los portugueses. ' +
      'En la isla de Santa Catarina hay decenas de sambaquis y de piedras con grabados antiguos. ' +
      'Hoy es una aldea de pescadores y de cultivadores de ostras. Desde su muelle, al atardecer, el agua se tiñe de dorado.',
  }),
  // ── Norte ──
  FL({
    id: 'fl_pontagrossa',
    photo: ['pt:Fortaleza de São José da Ponta Grossa', 'en:Fortress of São José da Ponta Grossa'],
    name: 'Fortaleza de São José da Ponta Grossa',
    jp: 'Fortaleza de São José da Ponta Grossa',
    lat: -27.4295, lng: -48.5170, radius: 80,
    cat: 'historia', tags: ['foto'],
    mins: 60,
    best: 'Por la mañana; desde la muralla se ve la bahía norte',
    short: 'Una fortaleza portuguesa de 1740 sobre el mar, restaurada, con vista a la bahía norte.',
    fee: { brl: 10, cash: false, note: 'Aproximado. La administra la Universidad Federal de Santa Catarina; abre todos los días en horario diurno.' },
    story:
      'Esta fortaleza, sobre un promontorio junto al mar, es la de São José da Ponta Grossa. Su construcción empezó en 1740, por orden del brigadier José da Silva Paes, el primer gobernador de Santa Catarina. ' +
      'Era parte del triángulo de fuego: tres fortalezas que cruzaban sus cañones para defender la entrada de la bahía norte. Las otras dos están en islas: Santa Cruz de Anhatomirim y Santo Antônio de Ratones. ' +
      'Se recorren las murallas, el cuartel, la casa del comandante y la capilla. Desde los cañones, la vista de la bahía es enorme. Desde Canasvieiras salen barcos que visitan las fortalezas de las islas.',
  }),
  FL({
    id: 'fl_jurere',
    photo: ['pt:Jurerê Internacional', 'en:Jurerê'],
    name: 'Jurerê Internacional',
    jp: 'Jurerê Internacional',
    lat: -27.4400, lng: -48.4950, radius: 120,
    cat: 'parques', tags: ['foto', 'nocturno'],
    mins: 90,
    best: 'Por la tarde; en verano, los beach clubs se llenan',
    short: 'La playa más exclusiva de la isla, de agua calma, con mansiones y beach clubs.',
    story:
      'Jurerê Internacional es la playa más sofisticada de Florianópolis. Es un barrio planificado, con calles arboladas, mansiones y beach clubs donde en verano suena música electrónica desde la tarde. ' +
      'Del lado de la bahía norte, el mar es tranquilo y tibio, ideal para nadar. ' +
      'Si no te interesa la fiesta, camina por la arena hacia el oeste: llegarás a la Playa del Fuerte y a la Fortaleza de Ponta Grossa.',
  }),
  FL({
    id: 'fl_canasvieiras',
    photo: ['pt:Praia de Canasvieiras', 'en:Canasvieiras'],
    name: 'Canasvieiras',
    jp: 'Praia de Canasvieiras',
    lat: -27.4290, lng: -48.4580, radius: 120,
    cat: 'parques', tags: ['gratis', 'nocturno'],
    mins: 90,
    best: 'En verano, cuando media Argentina está aquí',
    short: 'La playa favorita de argentinos, uruguayos y chilenos, de agua calma, con hoteles y vida nocturna.',
    story:
      'Bienvenido a Canasvieiras, la playa más hispanohablante de Brasil. Cada verano llegan aquí miles de argentinos, uruguayos y chilenos, y en los restaurantes y tiendas casi todos hablan castellano. Hay quien la llama la playa argentina. ' +
      'El mar, del lado de la bahía norte, es calmo y tibio, perfecto para familias. ' +
      'Pero esta playa tranquila tiene una historia inesperada: en 1777, aquí desembarcó un ejército español que conquistó la isla entera.',
  }),
  FL({
    id: 'fl_itaguacu',
    photo: ['pt:Praia de Itaguaçu', 'en:Florianópolis'],
    name: 'Piedras de Itaguaçu',
    jp: 'Pedras de Itaguaçu',
    lat: -27.6100, lng: -48.5905, radius: 80,
    cat: 'atracciones', tags: ['gratis', 'foto'],
    slot: 'tarde',
    mins: 30,
    best: 'Al atardecer, con la isla al frente',
    short: 'Unas rocas en el agua, del lado continental, que según la leyenda son brujas convertidas en piedra.',
    story:
      'Estas rocas que asoman del agua, en la playa de Itaguaçu, del lado continental de Florianópolis, tienen una leyenda. Dicen que son brujas. ' +
      'Cuenta la historia que las brujas de la isla organizaron aquí una gran fiesta, y olvidaron invitar al diablo. Furioso, el diablo apareció en medio del baile y las convirtió en piedra. ' +
      'Una placa de la municipalidad recuerda la leyenda. Y en este barrio nació en 1908 Franklin Cascaes, el hombre que dedicó su vida a recoger las historias de brujas de la isla.',
  }),

  // ── Experiencia: La invasión española, 1777 ──
  FL({
    id: 'fl_es_canasvieiras',
    photo: ['pt:Praia de Canasvieiras'],
    name: 'Capítulo 1: Ciento diecisiete velas',
    jp: 'Praia de Canasvieiras',
    lat: -27.4290, lng: -48.4580, radius: 120,
    story:
      'Estás en la playa de Canasvieiras, frente a la bahía norte de la isla de Santa Catarina. Febrero de 1777. ' +
      'España y Portugal llevan décadas disputándose el sur de América. Del Río de la Plata a esta isla, la frontera es una línea dibujada en un mapa que nadie respeta. ' +
      'El rey de España, Carlos Tercero, ha creado un nuevo virreinato, el del Río de la Plata, con capital en Buenos Aires. Y ha enviado a su primer virrey, don Pedro de Cevallos, con una misión: expulsar a los portugueses del sur. ' +
      'Una mañana de febrero, los pescadores de esta playa ven aparecer en el horizonte un bosque de mástiles. Es la flota española: más de cien barcos, según las crónicas, y más de diez mil hombres. La mayor armada que se había visto en América. ' +
      'Los portugueses tienen en la isla poco más de diez embarcaciones y una guarnición mucho menor. ' +
      'La flota entra en esta ensenada, lejos del alcance de los cañones de las fortalezas. Y hacia el 23 de febrero de 1777, en esta misma arena, los botes empiezan a desembarcar a las tropas españolas. ' +
      'No hay nadie para impedirlo.',
  }),
  FL({
    id: 'fl_es_fortaleza',
    photo: ['pt:Fortaleza de São José da Ponta Grossa'],
    name: 'Capítulo 2: Las fortalezas vacías',
    jp: 'Fortaleza de São José da Ponta Grossa',
    lat: -27.4295, lng: -48.5170, radius: 80,
    story:
      'Estás en la Fortaleza de São José da Ponta Grossa, una de las tres que defendían la bahía norte. Febrero de 1777: el ejército español acaba de desembarcar en Canasvieiras. ' +
      'Treinta años antes, el brigadier Silva Paes diseñó aquí el triángulo de fuego: tres fortalezas cuyos cañones debían cerrar el paso a cualquier barco enemigo. Pero los españoles no entraron por el mar. Desembarcaron en una playa, y vienen por tierra, por detrás. ' +
      'En la isla manda el gobernador militar, Antônio Carlos Furtado de Mendonça. Tiene soldados, cañones y fortalezas. Pero ante la enorme flota, decide que no puede resistir. ' +
      'Ordena abandonar las fortalezas, y sus soldados se retiran. Las fortificaciones que costaron décadas de trabajo caen sin un solo disparo. ' +
      'Cuando los españoles llegan a esta fortaleza, la encuentran vacía. ' +
      'Según los cronistas, España conquistó la isla sin perder un solo hombre.',
  }),
  FL({
    id: 'fl_es_santoantonio',
    photo: ['pt:Igreja de Nossa Senhora das Necessidades'],
    name: 'Capítulo 3: La huida',
    jp: 'Santo Antônio de Lisboa',
    lat: -27.5085, lng: -48.5195, radius: 70,
    story:
      'Estás en Santo Antônio de Lisboa, uno de los pueblos de colonos azorianos de la isla, junto a la bahía norte. Fines de febrero de 1777. ' +
      'Por estos caminos de tierra huyen hacia el sur los soldados portugueses. El gobernador Furtado de Mendonça ha decidido abandonar la isla. Cruza con sus tropas el estrecho hacia el continente, y se retira hacia el interior. ' +
      'Los habitantes de estos pueblos, familias llegadas de las Azores hacía menos de treinta años, se quedan solos. Muchos esconden lo que pueden y huyen al monte. Otros esperan, asustados, sin saber qué harán los españoles. ' +
      'En el continente, los soldados portugueses desertan en masa. Y pocos días después, en Cubatão, en tierra firme, se firma la rendición. Los portugueses la llamarán la vergüenza de 1777. ' +
      'Furtado de Mendonça pasará el resto de su vida defendiéndose de la acusación de cobardía. Escribió largas cartas explicando que la defensa era imposible. ' +
      'Una nota de un editor, publicada después junto a una de sus cartas, lo resume con crueldad: su desgracia se debió a su cobardía, que lo hizo huir de los españoles sin disparar un tiro.',
  }),
  FL({
    id: 'fl_es_desterro',
    photo: ['pt:Praça XV de Novembro (Florianópolis)'],
    name: 'Capítulo 4: Diecisiete meses españoles',
    jp: 'Praça XV de Novembro',
    lat: -27.5963, lng: -48.5490,
    story:
      'Estás en la Praça XV, el centro de la antigua villa de Desterro, hoy Florianópolis. Marzo de 1777. ' +
      'Las tropas españolas entran en la villa sin resistencia. Por unos meses, en esta plaza ondea la bandera de España, y los soldados españoles se pasean por estas calles. ' +
      'Cevallos no se queda mucho. Deja una guarnición y zarpa hacia el sur, hacia la Colonia del Sacramento, la ciudad portuguesa frente a Buenos Aires, en lo que hoy es Uruguay. También la toma. ' +
      'Pero en Europa todo cambia. Muere el rey de Portugal, José Primero, y cae su poderoso ministro, el marqués de Pombal. Los dos reinos firman la paz. En octubre de 1777, el Tratado de San Ildefonso decide el destino de esta isla: España la devuelve a Portugal. A cambio, Portugal renuncia a la Colonia del Sacramento. ' +
      'Los españoles permanecen aquí diecisiete meses, desde febrero de 1777 hasta el 31 de julio de 1778. Ese día, la bandera portuguesa vuelve a esta plaza. ' +
      'Por eso esta isla es hoy brasileña, y la Colonia del Sacramento, uruguaya. Si vienes de Argentina o de Uruguay, esta es también parte de tu historia.',
  }),

  // ── Experiencia: 1894, de Desterro a Florianópolis ──
  FL({
    id: 'fl_fd_praca',
    photo: ['pt:Praça XV de Novembro (Florianópolis)'],
    name: 'Capítulo 1: La capital rebelde',
    jp: 'Praça XV de Novembro',
    lat: -27.5960, lng: -48.5486, radius: 60,
    story:
      'Estás junto a la higuera de la Praça XV, en el centro de la ciudad que hasta 1894 se llamó Desterro. Septiembre de 1893. ' +
      'Brasil es una república desde hace solo cuatro años. Gobierna con mano de hierro el mariscal Floriano Peixoto, al que llaman el Mariscal de Hierro. ' +
      'Dos rebeliones lo desafían a la vez. En el sur, la Revolución Federalista, que empezó en Rio Grande do Sul en febrero de 1893. Y en Río de Janeiro, la Revuelta de la Armada: buena parte de la marina se subleva contra Floriano. ' +
      'En septiembre de 1893, barcos de la marina rebelde llegan a esta isla y ocupan Desterro. Aquí se instala un gobierno provisorio, que se opone al de Floriano. Durante unos meses, esta pequeña ciudad es la capital de la rebelión. ' +
      'Muchos desterrenses apoyan a los rebeldes, o simplemente conviven con ellos. Comerciantes, funcionarios, militares, jueces. Para ellos, la vida sigue. ' +
      'No saben que Floriano Peixoto no perdona. Y que cuando la rebelión caiga, la ciudad entera pagará.',
  }),
  FL({
    id: 'fl_fd_palacio',
    photo: ['pt:Palácio Cruz e Sousa'],
    name: 'Capítulo 2: El interventor',
    jp: 'Palácio Cruz e Sousa',
    lat: -27.5967, lng: -48.5502, radius: 45,
    story:
      'Estás frente al Palacio Cruz e Sousa, el antiguo palacio de gobierno de Santa Catarina. Abril de 1894. ' +
      'La rebelión se derrumba. El 17 de abril, la flota del gobierno de Floriano Peixoto recupera Desterro. Los jefes rebeldes huyen. ' +
      'Para gobernar la ciudad, Floriano envía a un coronel del ejército, Antônio Moreira César. Es un militar duro, temido, al que años después llamarán el Corta-Cabezas. Se instala en este palacio como interventor. ' +
      'Comienzan las detenciones. Moreira César tiene listas con los nombres de quienes colaboraron con los rebeldes. Soldados recorren las casas, sacan a los hombres de noche. Entre los detenidos hay militares, comerciantes, un juez, un desembargador del tribunal. ' +
      'No hay juicios. Las familias no saben adónde se los llevan. ' +
      'Hasta hoy, los historiadores discuten si las órdenes vinieron directamente de Floriano Peixoto, o si fueron decisión del propio Moreira César. ' +
      'Lo que sí se sabe es adónde los llevaron: a una isla en la bahía norte.',
  }),
  FL({
    id: 'fl_fd_anhatomirim',
    photo: ['pt:Casa da Alfândega (Florianópolis)'],
    name: 'Capítulo 3: Anhatomirim',
    jp: 'Casa da Alfândega',
    lat: -27.5970, lng: -48.5517, radius: 40,
    story:
      'Estás frente a la antigua Aduana de Desterro, que en 1894 estaba a orillas del mar. Desde estos muelles salían los barcos hacia la bahía norte. ' +
      'Abril de 1894. Los presos de Moreira César son embarcados aquí, de noche, y llevados por mar a una pequeña isla a unos veinte kilómetros al norte: Anhatomirim. Allí está la Fortaleza de Santa Cruz, construida en el siglo dieciocho para defender la isla de los invasores. ' +
      'Ahora sirve para otra cosa. En la fortaleza, los prisioneros son fusilados contra los muros, sin juicio. ' +
      'Nadie sabe con certeza cuántos murieron. Algunas fuentes hablan de varias decenas; otras, de hasta ciento ochenta y cinco. Entre ellos había militares que habían apoyado a los rebeldes, pero también civiles, e incluso un juez y un desembargador. ' +
      'En la ciudad, las familias esperan noticias que nunca llegan. Se instala el miedo. Durante mucho tiempo, de esto no se habla en voz alta. ' +
      'Hoy la Fortaleza de Anhatomirim es un monumento histórico que se visita en barco. Y sus muros guardan la memoria del episodio más sangriento de la historia de la ciudad.',
  }),
  FL({
    id: 'fl_fd_ponte',
    photo: ['pt:Ponte Hercílio Luz'],
    name: 'Capítulo 4: La ciudad de Floriano',
    jp: 'Ponte Hercílio Luz',
    lat: -27.5938, lng: -48.5625, radius: 80,
    story:
      'Estás frente al puente Hercílio Luz, el símbolo de Florianópolis. Su historia y la del nombre de esta ciudad están unidas. ' +
      'Septiembre de 1894. Moreira César deja el gobierno de Santa Catarina. Asume el gobernador Hercílio Luz, un ingeniero republicano, aliado de Floriano Peixoto. ' +
      'Pocos días después, el 1 de octubre de 1894, se aprueba la ley que cambia el nombre de la capital. Desterro, el nombre que la ciudad llevó durante más de dos siglos, desaparece. Desde ahora se llamará Florianópolis: la ciudad de Floriano. ' +
      'Para los republicanos, era borrar un nombre que sonaba a pasado y a monarquía. Para muchos desterrenses, fue una humillación: la ciudad llevaría para siempre el nombre del presidente que había mandado a su verdugo. ' +
      'Moreira César murió en 1897, en la guerra de Canudos, en el interior de Bahía. Floriano Peixoto había muerto un año después de los fusilamientos. ' +
      'Décadas más tarde, Hercílio Luz, de nuevo gobernador, impulsó este puente, inaugurado en 1926. Hoy es la imagen de la ciudad. ' +
      'Y el nombre de Florianópolis sigue ahí. De vez en cuando alguien propone volver a llamarla Desterro. Los habitantes, sin embargo, la llaman de otra forma: Floripa.',
  }),

  // ── Experiencia: Azorianos y brujas de la isla ──
  FL({
    id: 'fl_az_llegada',
    photo: ['pt:Igreja de Nossa Senhora das Necessidades'],
    name: 'Capítulo 1: Los que vinieron de las Azores',
    jp: 'Igreja de Nossa Senhora das Necessidades',
    lat: -27.5085, lng: -48.5195, radius: 50,
    story:
      'Estás frente a la iglesia de Santo Antônio de Lisboa, uno de los pueblos que fundaron los colonos azorianos en la isla de Santa Catarina. ' +
      'Las Azores son nueve islas volcánicas en medio del Atlántico, a más de ocho mil kilómetros de aquí. A mediados del siglo dieciocho están superpobladas: hay hambre, terremotos, erupciones. ' +
      'Portugal, en cambio, necesita gente en el sur de Brasil, para defender esta frontera frente a España. Y ofrece a las familias azorianas tierras, herramientas, semillas y ganado si se van a Brasil. ' +
      'Entre 1748 y 1756 llegan al litoral de Santa Catarina unos seis mil azorianos, y algunas familias de la isla de Madeira. El viaje dura meses, y muchos mueren en el camino. ' +
      'Desembarcan en una isla casi vacía, cubierta de selva. Fundan pueblos junto al mar, como este, con su iglesia, su plaza y sus casitas blancas. Plantan mandioca, construyen molinos de harina, salen a pescar. ' +
      'Y traen consigo, además de sus santos y sus fiestas, algo invisible: sus historias. Historias de brujas.',
  }),
  FL({
    id: 'fl_az_aldea',
    photo: ['pt:Santo Antônio de Lisboa (Florianópolis)'],
    name: 'Capítulo 2: La séptima hija',
    jp: 'Casario de Santo Antônio de Lisboa',
    lat: -27.5070, lng: -48.5210, radius: 60,
    story:
      'Camina por esta calle de casitas azorianas de Santo Antônio de Lisboa. Imagina el pueblo hace doscientos años, de noche. ' +
      'No hay luz eléctrica. Solo lámparas de aceite de pescado y la luna. Los hombres vuelven del mar. En el molino de harina, las familias trabajan la mandioca hasta tarde. Las mujeres tejen encaje de bolillos a la puerta de las casas. ' +
      'Y se cuentan historias. Historias que vinieron de las Azores, y que en esta isla echaron raíces. ' +
      'La más importante es la de las brujas. Según la creencia, si una familia tiene siete hijas mujeres seguidas, la séptima nacerá bruja. Para evitarlo, la hija mayor debe ser su madrina de bautismo. ' +
      'Las brujas de la isla no siempre son malvadas. Son traviesas. De noche se transforman en mariposas o en polillas y entran por las rendijas de las casas. Montan los caballos hasta dejarlos agotados, y les trenzan las crines con nudos imposibles de deshacer. ' +
      'Y su blanco preferido son los recién nacidos que aún no están bautizados. Por eso, en estos pueblos, los niños se bautizaban cuanto antes, y se dejaban tijeras abiertas o una escoba detrás de la puerta.',
  }),
  FL({
    id: 'fl_az_lagoa',
    photo: ['pt:Lagoa da Conceição'],
    name: 'Capítulo 3: El hombre que escuchaba a las brujas',
    jp: 'Lagoa da Conceição',
    lat: -27.6027, lng: -48.4706, radius: 80,
    story:
      'Estás en la Lagoa da Conceição, una de las antiguas aldeas de pescadores azorianos de la isla, y uno de los lugares donde más se contaban historias de brujas. ' +
      'Durante doscientos años, esas historias pasaron de boca en boca, de abuelas a nietos, sin que nadie las escribiera. ' +
      'Hasta que, a mediados del siglo veinte, un hombre empezó a recorrer estas aldeas con una libreta. Se llamaba Franklin Cascaes. Había nacido en 1908, en un barrio de pescadores, y era profesor de dibujo y escultura. ' +
      'Cascaes se dio cuenta de que la ciudad estaba cambiando muy rápido: llegaban los autos, los edificios, el turismo. Y que con los viejos se iban a morir también sus historias. ' +
      'Durante décadas visitó a pescadores, rendeiras y molineros. Se sentaba con ellos y escuchaba. Anotaba sus palabras tal como las decían. Y luego dibujaba y esculpía en barro lo que le contaban: brujas que vuelan sobre la laguna, que bailan en las playas, que se burlan de los pescadores. ' +
      'Las llamaba historias bruxólicas. Su obra, miles de dibujos, esculturas y relatos, se conserva hoy en la Universidad Federal de Santa Catarina. ' +
      'Gracias a él, a Florianópolis se le llama la Isla de la Magia.',
  }),
  FL({
    id: 'fl_az_itaguacu',
    photo: ['pt:Praia de Itaguaçu'],
    name: 'Capítulo 4: La fiesta de las brujas',
    jp: 'Pedras de Itaguaçu',
    lat: -27.6100, lng: -48.5905, radius: 80,
    story:
      'Estás frente a las piedras de Itaguaçu, del lado continental de Florianópolis. En este barrio nació Franklin Cascaes, el hombre que recogió las historias de brujas de la isla. Y estas rocas tienen la más famosa de todas. ' +
      'Cuenta la leyenda que una noche, las brujas de la isla decidieron hacer una gran fiesta. Eligieron esta playa. Vinieron volando desde todos los rincones, desde la Lagoa, desde Santo Antônio, desde el Ribeirão. Trajeron comida, bebida, música. ' +
      'Bailaron toda la noche sobre la arena. Pero cometieron un error: no invitaron al diablo. ' +
      'El diablo se enteró. Y furioso, apareció en medio de la fiesta. Con un gesto, convirtió a todas las brujas en piedra. Ahí siguen todavía, saliendo del agua, quietas para siempre. ' +
      'Franklin Cascaes murió en 1983. Pero sus brujas siguen vivas en la isla: en los nombres de los bares, en las artesanías, en los cuentos que los abuelos todavía cuentan a sus nietos. ' +
      'Las brujas de la isla, dicen, son juguetonas. Molestan sobre todo a quienes se burlan de ellas. Así que si esta noche encuentras las crines de algún caballo trenzadas, ya sabes quién fue.',
  }),
];
