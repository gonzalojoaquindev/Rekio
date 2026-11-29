// Lugares de Búzios (Armação dos Búzios, Brasil): catálogo, paradas de recorridos y capítulos de
// las experiencias inmersivas. Coordenadas estimadas: conviene calibrarlas en terreno.
const BZ = (o) => ({ city: 'buzios', nameLang: 'pt', type: 'historia', radius: 70, ...o });

export const BUZIOS = [
  // ── Centro y Orla Bardot ──
  BZ({
    id: 'bz_santosdumont',
    photo: ['pt:Armação dos Búzios', 'en:Armação dos Búzios'],
    name: 'Praça Santos Dumont',
    jp: 'Praça Santos Dumont',
    lat: -22.7578, lng: -41.8888,
    cat: 'barrios', tags: ['gratis', 'nocturno', 'corto'],
    mins: 15,
    best: 'Al caer la tarde, cuando se encienden las luces del centro',
    short: 'La plaza del centro de Búzios, punto de partida de la Rua das Pedras y de los buses.',
    story:
      'Esta es la Plaza Santos Dumont, el centro de Búzios. Hace sesenta años, aquí no había más que unas casas de pescadores, un camino de tierra y la playa. ' +
      'Búzios era entonces un pueblito de Cabo Frio, sin luz eléctrica ni agua potable. En 1995 se separó y se convirtió en municipio, con el nombre de Armação dos Búzios. ' +
      'Desde aquí sale la Rua das Pedras, la calle de piedras que recorre la orilla. Y si vienes de Chile o de Argentina, no te sorprendas de escuchar tanto español: miles de argentinos viven en Búzios, y muchos de sus restaurantes y posadas los fundaron ellos.',
  }),
  BZ({
    id: 'bz_ruapedras',
    photo: ['pt:Rua das Pedras', 'en:Armação dos Búzios'],
    name: 'Rua das Pedras',
    jp: 'Rua das Pedras',
    lat: -22.7563, lng: -41.8874,
    cat: 'noche', tags: ['gratis', 'nocturno'],
    slot: 'noche',
    mins: 60,
    best: 'De noche, después de las 22:00, cuando se llena de gente',
    short: 'La calle empedrada junto al mar, con tiendas, restaurantes y la vida nocturna de Búzios.',
    story:
      'Esta es la Rua das Pedras, la calle de las piedras, el corazón de Búzios. Corre junto a la playa, con el mar a un lado y tiendas, galerías y restaurantes al otro. ' +
      'En los años sesenta era un camino de pescadores. Después de la visita de Brigitte Bardot, en 1964, empezaron a llegar artistas, hippies y viajeros, y las casas de los pescadores se convirtieron en bares y boutiques. ' +
      'De noche, sobre todo en verano, la calle se llena hasta la madrugada. Camina sin prisa, mira las vitrinas, y busca un bar con vista al agua.',
  }),
  BZ({
    id: 'bz_bardot',
    photo: ['pt:Orla Bardot', 'en:Armação dos Búzios'],
    name: 'Orla Bardot y la estatua de Brigitte Bardot',
    jp: 'Orla Bardot',
    lat: -22.7539, lng: -41.8852,
    cat: 'atracciones', tags: ['gratis', 'foto', 'corto', 'nocturno'],
    mins: 15,
    best: 'Temprano, para la foto sin gente, o al atardecer',
    short: 'El paseo junto al mar dedicado a la actriz francesa que hizo famoso a Búzios, con su estatua de bronce.',
    story:
      'Esta mujer de bronce, sentada mirando el mar, es Brigitte Bardot, la actriz francesa que en los años sesenta era la estrella más famosa del cine europeo. ' +
      'En enero de 1964 llegó a este pueblito de pescadores escondiéndose de los fotógrafos, con su novio brasileño, Bob Zagury. Su estadía puso a Búzios en el mapa del mundo. ' +
      'La estatua es obra de la escultora Christina Motta, y se instaló en 1999, cuando este paseo junto al mar se bautizó Orla Bardot. Siéntate a su lado: es la foto más clásica de Búzios. ' +
      'Bardot murió en diciembre de 2025, a los noventa y un años. Nunca volvió a Búzios.',
  }),
  BZ({
    id: 'bz_pescadores',
    photo: ['pt:Armação dos Búzios', 'en:Armação dos Búzios'],
    name: 'Los Tres Pescadores',
    jp: 'Monumento dos Três Pescadores',
    lat: -22.7506, lng: -41.8839,
    cat: 'atracciones', tags: ['gratis', 'foto', 'corto'],
    mins: 10,
    best: 'Con la marea baja y los barcos de colores fondeados detrás',
    short: 'Un grupo de pescadores de bronce que tiran de una red, homenaje a los primeros habitantes del pueblo.',
    story:
      'Estos tres pescadores de bronce tiran de una red hacia la playa. Son un homenaje a quienes vivieron aquí antes del turismo: las familias de pescadores que durante siglos sacaron su sustento de este mar. ' +
      'Antes de los hoteles y los yates, en la playa de la Armação había canoas de madera, redes secándose al sol y pescado salado. ' +
      'Todavía hoy, a primera hora de la mañana, algunos pescadores salen en sus botes desde esta misma playa.',
  }),
  BZ({
    id: 'bz_armacao',
    photo: ['pt:Praia da Armação', 'en:Armação dos Búzios'],
    name: 'Playa de la Armação',
    jp: 'Praia da Armação',
    lat: -22.7495, lng: -41.8834,
    cat: 'historia', tags: ['gratis', 'foto'],
    mins: 15,
    best: 'Por la mañana, con los barcos de pesca',
    short: 'La playa que dio nombre a Búzios: aquí estaba la armação, la factoría donde se procesaban ballenas.',
    story:
      'Esta playa, llena de barcos, es la que le da su nombre a la ciudad. En portugués, una armação era una factoría ballenera: el lugar donde se descuartizaban las ballenas y se hervía su grasa para sacar aceite. ' +
      'En el siglo dieciocho, aquí funcionó una. Y búzios son los caracoles marinos que se encontraban en estas playas. Así nació el nombre: Armação dos Búzios. ' +
      'Hoy, desde aquí salen los barcos y taxis marítimos que recorren las playas de la península.',
  }),
  BZ({
    id: 'bz_santana',
    photo: ['pt:Igreja de Sant\'Ana (Armação dos Búzios)', 'en:Armação dos Búzios'],
    name: 'Iglesia de Sant\'Ana',
    jp: 'Igreja de Sant\'Ana',
    lat: -22.7476, lng: -41.8827, radius: 50,
    cat: 'templos', tags: ['gratis', 'foto', 'corto'],
    slot: 'tarde',
    mins: 20,
    best: 'Al atardecer, por la vista sobre las dos playas',
    short: 'Una capillita blanca del siglo XVIII en lo alto de un morro, entre la Armação y los Ossos.',
    story:
      'Esta capilla blanca, en lo alto del morro, es la Iglesia de Sant\'Ana, el edificio más antiguo de Búzios. Según la tradición, se levantó hacia 1740, en tiempos de los balleneros. ' +
      'Se cuenta que en su argamasa se usó aceite de ballena para unir las piedras, como en otras construcciones de la época. Detrás hay un pequeño cementerio, donde en el pasado se enterraba a los esclavizados. ' +
      'Santa Ana es la patrona de Búzios, y su fiesta es el 26 de julio. Desde aquí arriba ves a un lado la Playa de la Armação y al otro la de los Ossos.',
  }),
  BZ({
    id: 'bz_ossos',
    photo: ['pt:Praia dos Ossos', 'en:Armação dos Búzios'],
    name: 'Playa de los Ossos',
    jp: 'Praia dos Ossos',
    lat: -22.7459, lng: -41.8816,
    cat: 'historia', tags: ['gratis', 'foto'],
    mins: 30,
    best: 'Al atardecer, desde el muelle',
    short: 'La playa de los huesos de ballena, con casas de pescadores, barcos y la salida de los taxis marítimos.',
    story:
      'Esta es la Playa de los Ossos, la playa de los huesos. Su nombre viene de los tiempos de la caza de ballenas: aquí se dejaban los esqueletos de los animales después de sacarles la grasa, y durante mucho tiempo la arena estuvo llena de huesos. ' +
      'Es uno de los rincones más antiguos de Búzios, con casas de pescadores restauradas, galerías de arte y barcos de colores. ' +
      'Del muelle salen los taxis marítimos a las playas de João Fernandes y Azeda. Y al atardecer, el sol cae justo detrás de la bahía.',
  }),
  BZ({
    id: 'bz_pier',
    photo: ['pt:Armação dos Búzios', 'en:Armação dos Búzios'],
    name: 'Muelle del centro',
    jp: 'Píer do Centro',
    lat: -22.7553, lng: -41.8864,
    cat: 'miradores', tags: ['gratis', 'foto', 'nocturno', 'corto'],
    mins: 15,
    best: 'De noche, con las luces de la bahía',
    short: 'Un muelle frente a la Rua das Pedras, con vista a la bahía y a los barcos iluminados.',
    story:
      'Desde este muelle se ve toda la bahía de Búzios. De día salen de aquí los barcos de paseo, las goletas que recorren las playas de la península. ' +
      'De noche, las luces de la orilla se reflejan en el agua tranquila, y los veleros se mecen anclados. Es el lugar perfecto para una pausa entre bar y bar.',
  }),
  // ── Playas del norte ──
  BZ({
    id: 'bz_azeda',
    photo: ['pt:Praia da Azeda', 'en:Armação dos Búzios'],
    name: 'Azeda y Azedinha',
    jp: 'Praia da Azeda',
    lat: -22.7436, lng: -41.8795,
    cat: 'parques', tags: ['gratis', 'foto'],
    slot: 'manana',
    mins: 90,
    best: 'Temprano por la mañana: son pequeñas y se llenan',
    short: 'Dos calas escondidas de agua verde y transparente, a las que se baja por un sendero y una escalera.',
    story:
      'Estas dos calas escondidas son Azeda y Azedinha, la ácida y la acidita. Se baja por un sendero corto y una escalera, entre rocas y vegetación. ' +
      'El agua es tranquila, verde y transparente, ideal para nadar y hacer snorkel entre los peces. Tienen el sello Bandera Azul, que premia las playas limpias y cuidadas. ' +
      'Son pequeñas: llega temprano, sobre todo en verano. Y lleva agua y algo de comer, porque los servicios son pocos.',
  }),
  BZ({
    id: 'bz_mirantejf',
    photo: ['pt:Praia de João Fernandes', 'en:Armação dos Búzios'],
    name: 'Mirador de João Fernandes',
    jp: 'Mirante de João Fernandes',
    lat: -22.7428, lng: -41.8738, radius: 50,
    cat: 'miradores', tags: ['gratis', 'foto', 'corto'],
    mins: 10,
    best: 'Con sol de mañana, cuando el agua se ve turquesa',
    short: 'El mirador sobre la playa de João Fernandes, una de las postales de Búzios.',
    story:
      'Desde este mirador se ve la playa de João Fernandes, con su agua turquesa y sus barcos fondeados. A la derecha, separada por las rocas, está su hermana pequeña, João Fernandinho, a la que solo se llega por un sendero empinado o en barco. ' +
      'Desde aquí también se entiende la forma de Búzios: una península de ocho kilómetros que entra en el mar, con más de veinte playas, unas mirando a la bahía tranquila y otras al océano abierto.',
  }),
  BZ({
    id: 'bz_joaofernandes',
    photo: ['pt:Praia de João Fernandes', 'en:Armação dos Búzios'],
    name: 'Playa de João Fernandes',
    jp: 'Praia de João Fernandes',
    lat: -22.7420, lng: -41.8752,
    cat: 'parques', tags: ['foto'],
    mins: 120,
    best: 'De lunes a viernes, con menos gente',
    short: 'La playa más popular para nadar y hacer snorkel, de agua calma y cristalina, con restaurantes en la arena.',
    story:
      'Esta es João Fernandes, para muchos la mejor playa de Búzios. El agua es calma y cristalina, perfecta para nadar y hacer snorkel. En la arena hay restaurantes, sillas y quitasoles, y se arriendan kayaks y tablas de remo. ' +
      'Es la favorita de los argentinos, y en verano escucharás más castellano que portugués. ' +
      'Pide algo típico: un peixe frito, pescado frito, o una caipirinha.',
  }),
  BZ({
    id: 'bz_brava',
    photo: ['pt:Praia Brava (Armação dos Búzios)', 'en:Armação dos Búzios'],
    name: 'Playa Brava',
    jp: 'Praia Brava',
    lat: -22.7440, lng: -41.8668,
    cat: 'parques', tags: ['gratis', 'foto'],
    mins: 60,
    best: 'Al mediodía, desde los bares en lo alto',
    short: 'Una playa de mar abierto, con olas y arena gruesa, frente al océano Atlántico.',
    story:
      'Aquí cambia todo. Las playas del lado de la bahía son tranquilas, pero la Brava mira al océano abierto. Por eso su nombre: el mar aquí es bravo, con olas y corrientes. Ten cuidado al bañarte. ' +
      'Es una playa para surfistas y para mirar el mar desde los bares en lo alto de las rocas. ' +
      'Desde su extremo norte sale un sendero corto hasta la Playa del Forno.',
  }),
  BZ({
    id: 'bz_forno',
    photo: ['pt:Praia do Forno (Armação dos Búzios)', 'en:Armação dos Búzios'],
    name: 'Playa del Forno',
    jp: 'Praia do Forno',
    lat: -22.7400, lng: -41.8690,
    cat: 'parques', tags: ['gratis', 'foto'],
    mins: 60,
    best: 'Por la mañana, antes de los barcos de paseo',
    short: 'Una cala escondida de arena rojiza y agua tranquila, a la que se llega por un sendero desde la Brava.',
    story:
      'Llegaste a la Playa del Forno, una cala escondida entre los morros. Su arena tiene un tono rojizo, y el agua, protegida del viento, suele estar muy tranquila. ' +
      'Su nombre, el horno, viene probablemente del calor que se acumula en esta ensenada cerrada. ' +
      'Es uno de los rincones más bonitos de Búzios, y como solo se llega a pie o en barco, conserva un aire salvaje.',
  }),
  // ── Playas del sur ──
  BZ({
    id: 'bz_ferradura',
    photo: ['pt:Praia da Ferradura', 'en:Armação dos Búzios'],
    name: 'Playa de la Ferradura',
    jp: 'Praia da Ferradura',
    lat: -22.7700, lng: -41.8840, radius: 120,
    cat: 'parques', tags: ['gratis', 'foto'],
    mins: 90,
    best: 'Por la mañana; ideal para ir con niños',
    short: 'Una ensenada en forma de herradura, de agua mansa y poco profunda, perfecta para familias.',
    story:
      'Esta playa tiene la forma de una herradura, una ferradura en portugués. Los morros la abrazan por los dos lados, y por eso el agua es mansa, tibia y poco profunda, como una piscina. ' +
      'Es la playa favorita de las familias con niños, y también para remar en kayak o en tabla. ' +
      'Desde lo alto de la calle que baja a la playa hay una vista de toda la ensenada.',
  }),
  BZ({
    id: 'bz_geriba',
    photo: ['pt:Praia de Geribá', 'en:Armação dos Búzios'],
    name: 'Playa de Geribá',
    jp: 'Praia de Geribá',
    lat: -22.7790, lng: -41.9060, radius: 150,
    cat: 'parques', tags: ['gratis', 'foto'],
    slot: 'tarde',
    mins: 120,
    best: 'Por la tarde, con el atardecer desde los kioscos',
    short: 'La playa más larga y animada de Búzios, de olas y surf, con kioscos y música al atardecer.',
    story:
      'Geribá es la playa más animada de Búzios: dos kilómetros de arena blanca, olas para surfear y kioscos con música. Su nombre viene del jerivá, una palmera nativa de la Mata Atlántica. ' +
      'Es la playa de los jóvenes y de los deportes: surf, bodyboard, futevôlei y frescobol, un juego de paletas muy brasileño. ' +
      'Al caer la tarde, los kioscos se llenan y el sol se pone sobre los morros.',
  }),
  BZ({
    id: 'bz_portodabarra',
    photo: ['pt:Manguinhos (Armação dos Búzios)', 'en:Armação dos Búzios'],
    name: 'Porto da Barra y Manguinhos',
    jp: 'Porto da Barra',
    lat: -22.7720, lng: -41.9150, radius: 120,
    cat: 'comida', tags: ['foto', 'nocturno'],
    slot: 'tarde',
    mins: 90,
    best: 'Al atardecer, con el sol cayendo sobre el agua',
    short: 'Un muelle con restaurantes sobre la bahía de Manguinhos, uno de los mejores atardeceres de Búzios.',
    story:
      'Esta es la zona de Manguinhos, del lado de Búzios que mira hacia el continente. Por eso aquí el sol se pone sobre el mar, y los atardeceres son de los más bonitos de la península. ' +
      'Porto da Barra es un conjunto de restaurantes sobre un muelle de madera. Pide una mesa junto al agua y mira cómo el cielo cambia de color. ' +
      'Según las crónicas, fue en Manguinhos donde se alojó Brigitte Bardot durante su primera estadía en Búzios, en 1964.',
  }),

  // ── Experiencia: Bardot, 1964 ──
  BZ({
    id: 'bz_bd_llegada',
    photo: ['pt:Orla Bardot'],
    name: 'Capítulo 1: La fugitiva',
    jp: 'Estátua de Brigitte Bardot',
    lat: -22.7539, lng: -41.8852, radius: 50,
    story:
      'Estás junto a la estatua de Brigitte Bardot, en la orilla de Búzios. Pero en esta historia, ella todavía no ha llegado. ' +
      'Río de Janeiro, 7 de enero de 1964. Brigitte Bardot tiene veintinueve años y es la mujer más fotografiada del mundo. Ha venido a Brasil con su novio, el brasileño Bob Zagury, buscando unas vacaciones tranquilas. ' +
      'No las encuentra. En Río, los fotógrafos la persiguen por todas partes. La esperan día y noche frente a donde se aloja, la siguen en auto adonde vaya. Ella apenas puede salir. ' +
      'Entonces alguien les habla de un lugar escondido, a unos ciento setenta kilómetros al norte. Un pueblito de pescadores en una península, perteneciente a Cabo Frio, donde no llega casi nadie. ' +
      'El viaje es largo: horas por caminos de tierra. Y al final aparece esto: playas desiertas, canoas en la arena, unas trescientas familias de pescadores. No hay luz eléctrica, ni agua potable, ni teléfono. ' +
      'Nadie aquí sabe muy bien quién es ella. Y eso es exactamente lo que buscaba.',
  }),
  BZ({
    id: 'bz_bd_ossos',
    photo: ['pt:Praia dos Ossos'],
    name: 'Capítulo 2: Días salvajes',
    jp: 'Praia dos Ossos',
    lat: -22.7459, lng: -41.8816,
    story:
      'Estás en la Playa de los Ossos, el rincón más antiguo de Búzios, el que conoció Brigitte Bardot en 1964. ' +
      'Imagina esta playa entonces. Casas bajas de pescadores, redes secándose al sol, niños descalzos, el olor a pescado y a leña. De noche, solo la luz de las lámparas de queroseno. ' +
      'Bardot y Zagury se instalan en una casa en Manguinhos, al otro lado de la península. Según la mayoría de las crónicas, se quedan unos cuatro meses. ' +
      'Ella camina descalza por la arena, nada en las playas vacías, conversa con los pescadores en un portugués de pocas palabras. Come el pescado que traen las canoas. Después contaría que en Búzios vivió días salvajes, felices, como nunca antes. ' +
      'Para los pescadores, la francesa es una curiosidad simpática. Para ella, este lugar es la libertad. ' +
      'Pero un secreto así no dura mucho. Los fotógrafos acaban encontrándola. Y las fotos de Brigitte Bardot en las playas desiertas de un pueblito brasileño empiezan a dar la vuelta al mundo.',
  }),
  BZ({
    id: 'bz_bd_fama',
    photo: ['pt:Armação dos Búzios'],
    name: 'Capítulo 3: La fama',
    jp: 'Monumento dos Três Pescadores',
    lat: -22.7506, lng: -41.8839,
    story:
      'Estás frente a los Tres Pescadores, la escultura de bronce que homenajea a los primeros habitantes de Búzios, junto a la Playa de la Armação. ' +
      'Las fotos de Brigitte Bardot en Búzios se publican en revistas de todo el mundo. Y el pueblito que nadie conocía se vuelve famoso. ' +
      'En diciembre de 1964, Bardot vuelve a pasar el fin de año. Pero ya no es lo mismo: los periodistas la esperan. La visita es corta, incómoda. Se va después del año nuevo. Y nunca vuelve. ' +
      'Pero Búzios ya no será el mismo. Primero llegan los artistas y los bohemios de Río. Después, en los años setenta, los hippies, los mochileros, los extranjeros. Muchos son argentinos, que se enamoran del lugar y se quedan. ' +
      'Para los pescadores, todo cambia. Los terrenos frente al mar, que nadie quería, de pronto valen una fortuna. Algunos los venden y se mudan hacia el interior. Otros abren restaurantes o trabajan en el turismo. Algunos siguen pescando, ahora entre veleros y yates. ' +
      'Mira a estos tres hombres que tiran de su red. Ellos estaban aquí antes que la fama.',
  }),
  BZ({
    id: 'bz_bd_legado',
    photo: ['pt:Rua das Pedras'],
    name: 'Capítulo 4: La Saint-Tropez brasileña',
    jp: 'Rua das Pedras',
    lat: -22.7563, lng: -41.8874,
    story:
      'Estás en la Rua das Pedras, la calle de tiendas y bares de Búzios. En 1964, cuando llegó Brigitte Bardot, este era un camino de tierra junto a la playa. ' +
      'Las casas de los pescadores se convierten en posadas, en restaurantes, en boutiques. Llega la luz eléctrica, se empiedran las calles. Y a Búzios empiezan a llamarlo la Saint-Tropez brasileña, como el pueblo de pescadores francés que la misma Bardot había hecho famoso años antes. ' +
      'En 1995, Búzios se separa de Cabo Frio y se convierte en un municipio propio. En 1999 bautiza el paseo junto al mar como Orla Bardot, con una estatua de la actriz mirando el agua. ' +
      'Bardot dejó el cine en 1973 y dedicó el resto de su vida a defender a los animales. Murió en Francia en diciembre de 2025, a los noventa y un años. ' +
      'Estuvo aquí solo unos meses. Pero sin ella, quizá Búzios seguiría siendo un pueblito de pescadores. ' +
      'Mira a tu alrededor: la gente, la música, las luces sobre el agua. Todo esto empezó con una mujer que solo quería que la dejaran en paz.',
  }),

  // ── Experiencia: Los balleneros ──
  BZ({
    id: 'bz_bl_armacao',
    photo: ['pt:Praia da Armação'],
    name: 'Capítulo 1: La armação',
    jp: 'Praia da Armação',
    lat: -22.7495, lng: -41.8834,
    story:
      'Estás en la Playa de la Armação. Hoy hay veleros y barcos de paseo. Hace doscientos cincuenta años, aquí olía a grasa hirviendo. ' +
      'Siglo dieciocho. Cada invierno, entre junio y noviembre, las ballenas francas llegan desde los mares fríos del sur a las aguas tibias de esta costa para tener a sus crías. Nadan lento, cerca de la orilla, y flotan cuando mueren. Por eso, en inglés, se la llamó right whale: la ballena correcta para cazar. ' +
      'La caza de ballenas en Brasil es un monopolio de la corona portuguesa. Quien gana el contrato instala armações, factorías balleneras, a lo largo de la costa. Una de ellas está aquí, en esta playa. ' +
      'Hay galpones, enormes calderos de cobre, hornos, barriles. Y trabajadores: la mayoría son africanos esclavizados. Ellos reman en los botes, arponean, descuartizan y hierven. ' +
      'El producto es el aceite de ballena. Con él se iluminan las calles y las casas de Río de Janeiro, de Salvador, de Lisboa. ' +
      'Este pueblo nació así. Su nombre lo recuerda: Armação dos Búzios.',
  }),
  BZ({
    id: 'bz_bl_santana',
    photo: ['pt:Igreja de Sant\'Ana (Armação dos Búzios)'],
    name: 'Capítulo 2: La capilla de los balleneros',
    jp: 'Igreja de Sant\'Ana',
    lat: -22.7476, lng: -41.8827, radius: 45,
    story:
      'Estás junto a la Iglesia de Sant\'Ana, la capilla blanca en lo alto del morro, entre la Playa de la Armação y la de los Ossos. ' +
      'Según la tradición, se levantó hacia 1740, en los tiempos de la factoría ballenera. Y se cuenta que, para unir sus piedras, en la argamasa se mezcló aceite de ballena, como en otras construcciones de la costa brasileña de esa época. ' +
      'Imagina a los balleneros subiendo aquí antes de salir al mar. La caza es peligrosa. Los botes son pequeños, de madera, y una ballena herida puede volcarlos de un coletazo. Muchos no vuelven. ' +
      'Desde este morro, además, se vigila el mar. Cuando un vigía divisa el chorro de una ballena, da la alarma, y los botes salen a remar. ' +
      'Detrás de la capilla hay un pequeño cementerio. En el pasado, allí se enterraba a los esclavizados. Los hombres que hicieron la riqueza de la armação descansan aquí, sin nombre. ' +
      'Santa Ana sigue siendo la patrona de Búzios. Su fiesta es el 26 de julio, en pleno invierno, cuando las ballenas vuelven a pasar frente a esta costa.',
  }),
  BZ({
    id: 'bz_bl_ossos',
    photo: ['pt:Praia dos Ossos'],
    name: 'Capítulo 3: La playa de los huesos',
    jp: 'Praia dos Ossos',
    lat: -22.7459, lng: -41.8816,
    story:
      'Estás en la Playa de los Ossos, la playa de los huesos. Siglo dieciocho, una mañana de invierno. ' +
      'Desde el morro de la capilla, el vigía grita: ¡baleia! Un chorro de agua en el horizonte. Los botes salen remando con fuerza. ' +
      'Los balleneros conocen una técnica cruel y eficaz. Buscan primero a la cría, el ballenato, y la arponean. La madre no la abandona: se queda junto a ella, la protege, y entonces es fácil de alcanzar. ' +
      'Arponeada, la ballena arrastra los botes durante horas. Cuando por fin muere, la remolcan hasta la orilla. Aquí, en esta playa. ' +
      'En la arena la descuartizan. Cortan la grasa en tiras y la llevan a los calderos de la armação. La carne se reparte, o se pudre al sol. Y los huesos, enormes, se quedan aquí. ' +
      'Año tras año, la playa se llena de esqueletos de ballena: costillas, vértebras, mandíbulas. Por eso se llama así, la Playa de los Ossos. ' +
      'Con los años, cazar a las madres y a sus crías tuvo una consecuencia: cada invierno llegaban menos ballenas.',
  }),
  BZ({
    id: 'bz_bl_pier',
    photo: ['pt:Praia dos Ossos'],
    name: 'Capítulo 4: El regreso de las ballenas',
    jp: 'Píer dos Ossos',
    lat: -22.7465, lng: -41.8806, radius: 50,
    story:
      'Estás en el muelle de la Playa de los Ossos, mirando hacia el mar abierto, por donde pasaban las ballenas que se cazaban en Búzios. ' +
      'A comienzos del siglo diecinueve, el monopolio de la corona termina, y las ballenas ya son pocas. Las armações de la costa cierran una tras otra. La de Búzios también. Llega el queroseno, y después la electricidad, y ya nadie necesita aceite de ballena para alumbrar las calles. ' +
      'Los habitantes de Búzios se quedan con la pesca, durante casi dos siglos. ' +
      'En otras partes de Brasil, la caza de ballenas continuó, con barcos modernos, hasta los años ochenta. En 1987, una ley la prohibió para siempre en todo el país. ' +
      'Y entonces ocurrió algo que parecía imposible. Las ballenas volvieron. ' +
      'Hoy, entre junio y noviembre, las ballenas jorobadas y las francas pasan otra vez frente a esta costa, en su viaje hacia el norte. A veces se las ve saltar desde los barcos, o incluso desde la orilla. ' +
      'Si vienes en invierno, mira el horizonte. Quizá veas un chorro de agua. Y esta vez, nadie va a gritar para salir a cazarla.',
  }),

  // ── Experiencia: Franceses y tamoios ──
  BZ({
    id: 'bz_tm_azeda',
    photo: ['pt:Praia da Azeda'],
    name: 'Capítulo 1: La madera roja',
    jp: 'Praia da Azeda',
    lat: -22.7436, lng: -41.8795,
    story:
      'Estás en la Playa de la Azeda, una cala escondida de agua tranquila, como las que buscaban los barcos franceses hace quinientos años. ' +
      'Siglo dieciséis. Esta península no se llama Búzios. Aquí viven los tupinambás, a quienes los portugueses llaman tamoios. Pescan, cazan, cultivan mandioca, y viajan por la costa en grandes canoas. ' +
      'Un día aparece en el horizonte un barco con velas. No es portugués: es francés, de Normandía o de Bretaña. Viene a buscar una madera muy valiosa: el palo brasil, que tiñe las telas de rojo intenso. Es la madera que le dará su nombre a todo el país. ' +
      'Los franceses no traen soldados, sino mercancías. Hachas de hierro, cuchillos, anzuelos, espejos, telas. Los tamoios cortan los árboles en la selva, cargan los troncos sobre los hombros hasta la playa y los cambian por esos objetos. ' +
      'Algunos franceses se quedan a vivir entre los indígenas. Aprenden su lengua, se casan con mujeres tamoias. Los llaman truchements, intérpretes. ' +
      'Cabo Frio y sus playas se convierten en el gran puerto de los franceses en esta costa. Para Portugal, que dice ser dueña de Brasil, son piratas.',
  }),
  BZ({
    id: 'bz_tm_jf',
    photo: ['pt:Praia de João Fernandes'],
    name: 'Capítulo 2: La alianza',
    jp: 'Praia de João Fernandes',
    lat: -22.7420, lng: -41.8752,
    story:
      'Estás en la Playa de João Fernandes, una de las ensenadas de Búzios donde, en el siglo dieciséis, podían fondear los barcos que venían por el palo brasil. ' +
      'Los portugueses también estuvieron aquí desde muy temprano. En 1503, una expedición en la que viajaba el navegante Américo Vespucio dejó a veinticuatro hombres en una factoría cerca de Cabo Frio, para juntar palo brasil. ' +
      'Pero la relación con los tamoios se rompe. Los portugueses quieren esclavos para sus plantaciones de caña, y capturan indígenas. Los tamoios responden con la guerra. ' +
      'Los franceses, en cambio, comercian y no esclavizan. Hacia 1540, los tamoios se alían con ellos. ' +
      'En 1555, el francés Villegagnon funda una colonia en la bahía de Guanabara, donde hoy está Río de Janeiro: la Francia Antártica. Durante más de diez años, toda esta costa, de Río a Cabo Frio, es de los franceses y de sus aliados tamoios. ' +
      'Las canoas tamoias, con decenas de guerreros, atacan a los portugueses y a sus aliados indígenas. Por el mar de Cabo Frio cruzan hasta la bahía de Guanabara. ' +
      'Portugal está a punto de perder el sur de Brasil.',
  }),
  BZ({
    id: 'bz_tm_mirante',
    photo: ['pt:Praia de João Fernandes'],
    name: 'Capítulo 3: La caída de la Francia Antártica',
    jp: 'Mirante de João Fernandes',
    lat: -22.7428, lng: -41.8738, radius: 45,
    story:
      'Estás en el mirador sobre la playa de João Fernandes. Mira el mar hacia el sur: por ahí, a unos ciento cincuenta kilómetros, está la bahía de Guanabara. ' +
      'Portugal contraataca. En 1560, sus barcos destruyen el fuerte de Villegagnon en la bahía. En 1565, Estácio de Sá funda la ciudad de São Sebastião do Rio de Janeiro, como base para la guerra. ' +
      'Con los portugueses luchan los temiminós, enemigos de los tamoios, guiados por su jefe Arariboia. ' +
      'El 20 de enero de 1567, día de San Sebastián, los portugueses y los temiminós derrotan a los franceses y a los tamoios en Guanabara. Estácio de Sá es herido por una flecha en el rostro, y muere semanas después. Los franceses son expulsados de la bahía. ' +
      'Pero no de Cabo Frio. Los tamoios que sobreviven se refugian en esta región. Aquí, los barcos franceses siguen llegando, siguen comerciando, siguen trayendo armas. ' +
      'Durante ocho años más, esta costa resiste. Los tamoios atacan los ingenios de azúcar cerca de Río. ' +
      'Hasta que, en 1575, Portugal decide terminar con ellos.',
  }),
  BZ({
    id: 'bz_tm_brava',
    photo: ['pt:Praia Brava (Armação dos Búzios)'],
    name: 'Capítulo 4: La guerra de Cabo Frio',
    jp: 'Praia Brava',
    lat: -22.7440, lng: -41.8668,
    story:
      'Estás en la Playa Brava, frente al océano abierto. Este es el final de la historia de los tamoios en esta costa. ' +
      'Año 1575. El gobernador de Río de Janeiro, Antônio Salema, reúne unos cuatrocientos portugueses y unos setecientos guerreros temiminós. Marchan hacia Cabo Frio. ' +
      'Los tamoios esperan la ayuda de sus aliados franceses. Pero muchos franceses desertan, y los dejan solos. ' +
      'Los combates son sangrientos. Los tamoios son derrotados. Según las crónicas, Salema mata a más de dos mil, y esclaviza a más de cuatro mil; algunas fuentes hablan de muchos más. Las familias son separadas, y los prisioneros, repartidos entre Río de Janeiro y São Vicente. ' +
      'A fines de ese siglo, un jesuita portugués escribió que de los tamoios de Cabo Frio ya no quedaba ni noticia. ' +
      'Sin aliados en tierra, los franceses dejan de venir. En 1615, Portugal funda la ciudad de Cabo Frio, para que nunca vuelvan. ' +
      'De los tamoios quedan pocas huellas: restos arqueológicos, algunas palabras, nombres de lugares. Como Geribá, la palmera jerivá, o Tamoios, el nombre de un barrio de Cabo Frio. ' +
      'Y estas playas, que ellos recorrieron en canoa mucho antes de que existiera Búzios.',
  }),

  // ── Experiencia: Tráfico ilegal y Quilombo da Rasa ──
  BZ({
    id: 'bz_ra_rasa',
    photo: ['pt:Praia Rasa (Armação dos Búzios)', 'en:Armação dos Búzios'],
    name: 'Capítulo 1: Desembarco de noche',
    jp: 'Praia Rasa',
    lat: -22.7400, lng: -41.9650, radius: 200,
    story:
      'Estás en la Playa Rasa, del lado de Búzios que mira al continente, lejos del centro turístico. Esta historia ocurrió en estas playas tranquilas, a mediados del siglo diecinueve. ' +
      'En 1831, Brasil prohíbe por ley la llegada de esclavos desde África. Pero la ley no se cumple. Los barcos negreros siguen llegando, ahora en secreto. Ya no desembarcan en el puerto de Río, sino en playas apartadas, de noche. ' +
      'La costa de Cabo Frio es perfecta para eso: playas desiertas, pocas autoridades, haciendas cerca para esconder a los recién llegados. ' +
      'Imagina una noche sin luna. Un barco fondea lejos de la orilla. En botes, en silencio, bajan a cientos de personas. Hombres, mujeres, niños, después de semanas en la bodega. Los llevan rápido tierra adentro, antes del amanecer. Al día siguiente, el barco ya no está. ' +
      'En la memoria de la comunidad de la Rasa, el Arpoador de la Rasa, la punta rocosa de esta playa, fue el primer lugar donde desembarcaron africanos. ' +
      'Entre 1831 y 1850, cientos de miles de africanos entraron así a Brasil, ilegalmente. Y por ley, todos ellos deberían haber sido libres.',
  }),
  BZ({
    id: 'bz_ra_jg',
    photo: ['pt:Praia de José Gonçalves', 'en:Armação dos Búzios'],
    name: 'Capítulo 2: José Gonçalves',
    jp: 'Praia de José Gonçalves',
    lat: -22.8020, lng: -41.9440, radius: 200,
    story:
      'Estás en la Playa de José Gonçalves, al sur de Búzios. Hoy es una playa de surfistas. Pero lleva el nombre de un traficante de esclavos. ' +
      'José Gonçalves da Silva es un comerciante rico, con negocios en Cabo Frio y en Río de Janeiro. Tiene haciendas, un muelle con almacenes en el canal de Cabo Frio, y tierras en esta península. Según los historiadores, es uno de los grandes nombres del tráfico ilegal en esta costa. ' +
      'Pero Inglaterra, que ha prohibido la trata, presiona a Brasil. Sus barcos de guerra patrullan la costa brasileña y atacan a los barcos negreros, incluso dentro de aguas brasileñas. ' +
      'El 23 de junio de 1850, el vapor británico Cormorant entra en Cabo Frio. Cerca del muelle de José Gonçalves encuentra una goleta, la Rival, equipada para el tráfico de esclavos. Los ingleses la atacan y la incendian. ' +
      'Es una humillación para el Imperio de Brasil. En septiembre de ese año, el gobierno aprueba una nueva ley, la ley Eusébio de Queirós, por el nombre del ministro de Justicia. Esta vez, el gobierno está decidido a cumplirla. ' +
      'Y José Gonçalves está en la mira.',
  }),
  BZ({
    id: 'bz_ra_formosa',
    photo: ['pt:Praia Rasa (Armação dos Búzios)', 'en:Armação dos Búzios'],
    name: 'Capítulo 3: La redada',
    jp: 'Baía Formosa',
    lat: -22.7450, lng: -41.9390, radius: 200,
    story:
      'Estás en la Baía Formosa, en el lado norte de Búzios. Aquí tenía una de sus haciendas José Gonçalves da Silva, el comerciante acusado de traficar esclavos en esta costa: ganado, plantaciones y un molino. ' +
      '20 de enero de 1851. Un vapor, el Dom Afonso, llega a Cabo Frio. A bordo viene el jefe de policía de la Corte, Bernardo Azambuja, con soldados y policías, por orden del Ministerio de Justicia. ' +
      'Confiscan los bienes de José Gonçalves: mercancías, equipos y a las personas esclavizadas de sus propiedades. Todo se lleva a Río de Janeiro. ' +
      'José Gonçalves es encarcelado en Cabo Frio. Pero en febrero escapa, según se dice sobornando al carcelero, y huye a Niterói. Allí se entrega, es juzgado y lo absuelven. ' +
      'Indignado, publica un libelo, y después una larga serie de cartas a la Nación Brasileña. Dice que lo han convertido en chivo expiatorio, mientras otros traficantes siguen libres. Culpa al ministro Eusébio de Queirós, y exige que el Estado le pague una fortuna. ' +
      'Sus bienes quedan bloqueados durante años. Pero en Brasil, el tráfico de esclavos desde África, después de más de tres siglos, por fin termina. ' +
      'La esclavitud, en cambio, sigue. Treinta y siete años más.',
  }),
  BZ({
    id: 'bz_ra_quilombo',
    photo: ['pt:Praia Rasa (Armação dos Búzios)', 'en:Armação dos Búzios'],
    name: 'Capítulo 4: El Quilombo da Rasa',
    jp: 'Quilombo da Rasa',
    lat: -22.7480, lng: -41.9560, radius: 250,
    story:
      'Estás en la Rasa, un barrio de Búzios lejos de las postales, donde vive una comunidad quilombola. ' +
      'Los africanos que llegaron a estas playas trabajaron en las haciendas de la región, en la caña, en el ganado, en la pesca. Después de la abolición, en 1888, muchos de sus descendientes se quedaron en estas tierras. Cultivaron, pescaron, criaron a sus hijos. ' +
      'Durante generaciones, las abuelas de la Rasa guardaron la memoria: los desembarcos, el trabajo en las haciendas, los nombres de los que vinieron de África. ' +
      'Cuando llegó el turismo, la tierra junto al mar empezó a valer mucho. Llegaron los condominios, los hoteles, las cercas. Y la comunidad tuvo que luchar para no ser expulsada de su propio lugar. ' +
      'En 2005, la Fundación Cultural Palmares reconoció oficialmente a la Rasa como comunidad remanescente de quilombo. Desde entonces, la comunidad lucha por el título de sus tierras. ' +
      'Una de sus ancianas más recordadas es doña Uia, y su nombre lo lleva hoy el acervo comunitario, que guarda fotos, objetos y relatos de la historia de la Rasa. ' +
      'El Búzios de las playas y los yates también es esto. Una historia que empezó con un desembarco de noche, y que todavía hoy siguen contando, en primera persona, quienes viven aquí.',
  }),
];
