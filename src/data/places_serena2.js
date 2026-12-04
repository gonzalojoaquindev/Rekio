// La Serena, Coquimbo y el Valle del Elqui: catálogo, paradas de recorridos y capítulos de las experiencias
// de 1549, 1851, el Plan Serena y el Coquimbo del cobre. Coordenadas estimadas: conviene calibrarlas en terreno.
// Fuentes: Memoria Chilena (Biblioteca Nacional), Sernatur Región de Coquimbo, B. Vicuña Mackenna (1862),
// H. Torrent, «Patrimonio territorial y arquitectónico: el Plan Serena» (2004), Revista de Marina (2011).
const SR = (o) => ({ city: 'laserena', nameLang: 'es', type: 'historia', radius: 50, ...o });
const CQ = (o) => ({ city: 'coquimbo', nameLang: 'es', type: 'historia', radius: 60, ...o });

export const SERENA2 = [
  // ── Centro de La Serena ──
  SR({
    id: 'sr_plaza',
    photo: ['es:Plaza de Armas de La Serena'],
    name: 'Plaza de Armas de La Serena',
    jp: 'Plaza de Armas',
    lat: -29.90255, lng: -71.25205, radius: 60,
    cat: 'historia', tags: ['gratis', 'foto', 'nocturno'],
    mins: 20,
    best: 'Al atardecer, cuando la piedra de las iglesias se pone dorada',
    short: 'La plaza fundacional de la segunda ciudad más antigua de Chile, rodeada de edificios de estilo colonial.',
    story:
      'Estás en la Plaza de Armas de La Serena, la segunda ciudad más antigua de Chile, después de Santiago. Aquí la refundó Francisco de Aguirre en 1549. ' +
      'Mira los edificios que la rodean: los Tribunales, la Intendencia, con sus arcos, tejas y balcones de estilo colonial. Parecen antiguos, pero casi todos son de mediados del siglo veinte, del llamado Plan Serena, que quiso devolverle a la ciudad su aire colonial. ' +
      'En el centro está la fuente, con esculturas de piedra. Y en una esquina, la Catedral. A La Serena se la llama la ciudad de los campanarios: en pocas cuadras hay más de una docena de iglesias.',
  }),
  SR({
    id: 'sr_catedral',
    photo: ['es:Catedral de La Serena'],
    name: 'Catedral de La Serena',
    jp: 'Catedral de San Bartolomé',
    lat: -29.90300, lng: -71.25098,
    cat: 'templos', tags: ['gratis', 'lluvia', 'corto'],
    mins: 20,
    best: 'Por la mañana',
    short: 'La catedral de piedra caliza del siglo XIX, obra de un arquitecto francés, Monumento Nacional.',
    story:
      'Esta es la Catedral de La Serena, dedicada a San Bartolomé, el patrono de la ciudad. La actual se construyó en el siglo diecinueve, con la piedra caliza blanca que caracteriza a La Serena, y la dirigió un arquitecto francés, Juan Herbage. Su torre es más reciente. ' +
      'Antes hubo otras iglesias en este mismo lugar. Una fue incendiada por los piratas de Bartolomé Sharp en 1680. ' +
      'Es Monumento Nacional desde 1981. Adentro, busca las tumbas de los obispos y el museo de arte religioso.',
  }),
  SR({
    id: 'sr_casagv',
    photo: ['es:Museo Histórico Gabriel González Videla'],
    name: 'Museo Histórico Gabriel González Videla',
    jp: 'Casa Gabriel González Videla',
    lat: -29.90300, lng: -71.25286, radius: 40,
    cat: 'museos', tags: ['lluvia', 'corto'],
    mins: 45,
    best: 'De martes a sábado',
    short: 'La casa del presidente nacido en La Serena, hoy museo de la historia regional.',
    story:
      'Esta casona frente a la plaza fue la casa de Gabriel González Videla, el presidente de Chile entre 1946 y 1952, nacido en La Serena en 1898. ' +
      'Hoy es un museo de historia regional: muebles y objetos de la familia, documentos de su gobierno, y salas sobre la historia de La Serena, como la Revolución de 1851. ' +
      'González Videla es una figura que despierta opiniones opuestas. Fue el impulsor del Plan Serena, que transformó la ciudad. Y también el presidente que en 1948 proscribió al Partido Comunista. El museo cuenta ambas cosas.',
  }),
  SR({
    id: 'sr_sanfrancisco',
    photo: ['es:Iglesia de San Francisco (La Serena)'],
    name: 'Iglesia de San Francisco',
    jp: 'Iglesia de San Francisco',
    lat: -29.90453, lng: -71.24976, radius: 40,
    cat: 'templos', tags: ['gratis', 'foto', 'corto'],
    mins: 20,
    best: 'Por la mañana, con luz sobre la fachada tallada',
    short: 'La iglesia de piedra más antigua de La Serena, del siglo XVII, con muros de un metro de espesor.',
    story:
      'Esta es la Iglesia de San Francisco, uno de los testimonios más importantes de la colonia en Chile. Su construcción empezó a fines del siglo dieciséis, y sus muros de piedra tienen cerca de un metro de grosor. ' +
      'Sobrevivió a terremotos, al ataque de los piratas en 1680 y a un sitio de casi dos meses en 1851. Fíjate en la fachada: está tallada con motivos vegetales, de estilo barroco mestizo. ' +
      'Al lado funciona el museo de arte religioso de los franciscanos.',
  }),
  SR({
    id: 'sr_recova',
    photo: ['es:La Recova (La Serena)'],
    name: 'La Recova',
    jp: 'Mercado La Recova',
    lat: -29.90165, lng: -71.24715, radius: 60,
    cat: 'comida', tags: ['lluvia', 'foto'],
    mins: 45,
    best: 'A media mañana; prueba los dulces de papaya',
    short: 'El mercado de artesanía y productos del valle: papayas, pisco, piedra lapislázuli y dulces.',
    story:
      'La Recova es el mercado tradicional de La Serena. Su edificio de estilo colonial, con patios interiores, está lleno de puestos de artesanía y productos del valle del Elqui. ' +
      'Busca los dulces y jugos de papaya, una papaya pequeña y aromática que crece en esta región. También hay pisco, aceitunas, queso de cabra, y joyas de lapislázuli, una piedra azul que se extrae en el norte de Chile. ' +
      'En el segundo piso hay restaurantes de comida casera.',
  }),
  SR({
    id: 'sr_arqueologico',
    photo: ['es:Museo Arqueológico de La Serena'],
    name: 'Museo Arqueológico de La Serena',
    jp: 'Museo Arqueológico',
    lat: -29.90325, lng: -71.24705, radius: 45,
    cat: 'museos', tags: ['gratis', 'lluvia'],
    mins: 60,
    best: 'De martes a domingo',
    short: 'Cerámica diaguita, la cultura El Molle y un moái de Rapa Nui. Entrada gratuita.',
    story:
      'Este museo guarda una de las mejores colecciones de la cultura diaguita, el pueblo que vivía en estos valles antes de los incas y de los españoles. ' +
      'Mira su cerámica: platos y jarros pintados de rojo, blanco y negro, con diseños geométricos, y los jarros pato, con forma de ave. ' +
      'Y en el patio hay una sorpresa: un moái auténtico, traído desde Rapa Nui, la Isla de Pascua, en los años cincuenta. La entrada es gratuita.',
  }),
  SR({
    id: 'sr_japones',
    photo: ['es:Jardín del Corazón', 'en:La Serena, Chile'],
    name: 'Parque Japonés Kokoro no Niwa',
    jp: 'Kokoro no Niwa',
    lat: -29.90680, lng: -71.25750, radius: 80,
    cat: 'parques', tags: ['foto'],
    mins: 45,
    best: 'Por la mañana, con calma',
    short: 'El jardín japonés más grande de Sudamérica, «el jardín del corazón», inaugurado en 1994.',
    story:
      'Kokoro no Niwa significa el jardín del corazón. Es el jardín japonés más grande de Sudamérica, y se inauguró en 1994, para los cuatrocientos cincuenta años de la ciudad. ' +
      'Tiene un lago con carpas koi, puentes de madera, cascadas, un jardín de piedras y una casa de té, diseñados según las reglas del paisajismo japonés. ' +
      'Camina despacio y en silencio. Un jardín japonés está hecho para contemplar.',
  }),
  // ── Avenida del Mar ──
  SR({
    id: 'sr_aguirre',
    photo: ['es:Avenida Francisco de Aguirre'],
    name: 'Avenida Francisco de Aguirre',
    jp: 'Avenida Francisco de Aguirre',
    lat: -29.90700, lng: -71.26450, radius: 80,
    cat: 'historia', tags: ['gratis', 'foto'],
    mins: 20,
    best: 'Por la tarde, caminando hacia el mar',
    short: 'La gran alameda del Plan Serena, con un paseo de esculturas de mármol, que baja del centro al faro.',
    story:
      'Esta avenida ancha, con un bandejón central de árboles y esculturas, es la Avenida Francisco de Aguirre, nombrada por el fundador de la ciudad. Une el centro con el mar y el faro. ' +
      'Se trazó con el Plan Serena, a mediados del siglo veinte. Por su bandejón central hay un paseo de esculturas de mármol, réplicas de estatuas clásicas. ' +
      'Sigue hacia el oeste y verás aparecer, al final, la torre blanca y roja del faro.',
  }),
  SR({
    id: 'sr_faro',
    photo: ['es:Faro Monumental de La Serena', 'en:La Serena Lighthouse'],
    name: 'Faro Monumental',
    jp: 'Faro Monumental',
    lat: -29.90680, lng: -71.27400, radius: 70,
    cat: 'miradores', tags: ['gratis', 'foto', 'nocturno'],
    slot: 'tarde',
    mins: 30,
    best: 'Al atardecer, con el sol cayendo en el mar',
    short: 'La torre blanca y roja de 1950, símbolo de La Serena, donde empieza la Avenida del Mar.',
    story:
      'Este es el Faro Monumental, el símbolo de La Serena. Se levantó a comienzos de los años cincuenta, con el Plan Serena, con forma de torre de castillo, en blanco y rojo. ' +
      'Lo curioso es que nunca fue un faro importante para la navegación: su función fue sobre todo decorativa. En 2010 fue declarado Monumento Nacional. ' +
      'Desde aquí empieza la Avenida del Mar, que corre kilómetros junto a la playa hasta Coquimbo.',
  }),
  SR({
    id: 'sr_avmar',
    photo: ['es:Avenida del Mar (La Serena)'],
    name: 'Avenida del Mar',
    jp: 'Avenida del Mar',
    lat: -29.91600, lng: -71.27550, radius: 100,
    cat: 'parques', tags: ['gratis', 'foto'],
    mins: 45,
    best: 'Por la tarde, en bicicleta o caminando',
    short: 'La costanera de seis kilómetros junto a la playa, entre el faro y Peñuelas.',
    story:
      'Esta es la Avenida del Mar, una costanera de varios kilómetros entre el Faro y Peñuelas, el límite con Coquimbo. Tiene ciclovía, restaurantes, hoteles y playas de arena amplia. ' +
      'El agua aquí es fría: es la corriente de Humboldt, que viene del sur. Por eso la costa es tan rica en peces y mariscos. ' +
      'Las playas tienen nombres propios: El Faro, Mansa, Cuatro Esquinas, Canto del Agua. En verano se llenan.',
  }),
  SR({
    id: 'sr_cuatroesquinas',
    photo: ['es:Avenida del Mar (La Serena)'],
    name: 'Cuatro Esquinas',
    jp: 'Playa Cuatro Esquinas',
    lat: -29.92900, lng: -71.27700, radius: 100,
    cat: 'parques', tags: ['gratis', 'nocturno'],
    slot: 'tarde',
    mins: 60,
    best: 'Al atardecer, con algo para comer frente al mar',
    short: 'El tramo más animado de la Avenida del Mar, con restaurantes y la mejor vista de la bahía y la cruz de Coquimbo.',
    story:
      'Cuatro Esquinas es uno de los tramos más animados de la Avenida del Mar, con restaurantes frente a la playa. ' +
      'Mira hacia el sur: al otro lado de la bahía está Coquimbo, y en lo alto del cerro, la enorme Cruz del Tercer Milenio. De noche se ve iluminada. ' +
      'Pide algo de la zona: un ceviche, unos ostiones o machas a la parmesana.',
  }),

  // ── Valle del Elqui ──
  SR({
    id: 'el_puclaro',
    photo: ['es:Embalse Puclaro'],
    name: 'Mirador del Embalse Puclaro',
    jp: 'Embalse Puclaro',
    lat: -30.0050, lng: -70.8460, radius: 150,
    cat: 'miradores', tags: ['gratis', 'foto'],
    mins: 20,
    best: 'Por la mañana, camino al valle',
    short: 'El lago artificial que cubrió un pueblo, con la entrada al Valle del Elqui.',
    story:
      'Este lago turquesa entre cerros secos es el embalse Puclaro, que guarda el agua del río Elqui para regar el valle. ' +
      'Cuando se construyó, a fines de los años noventa, el agua cubrió el antiguo pueblo de Gualliguaica. Sus habitantes se trasladaron a un pueblo nuevo, más arriba, y también reconstruyeron allí su iglesia. ' +
      'Desde aquí comienza el Valle del Elqui: viñas de uva pisquera, cerros desnudos y uno de los cielos más limpios del mundo.',
  }),
  SR({
    id: 'el_vicuna',
    photo: ['es:Vicuña (Chile)'],
    name: 'Vicuña y Gabriela Mistral',
    jp: 'Plaza de Vicuña',
    lat: -30.0318, lng: -70.7083, radius: 120,
    cat: 'historia', tags: ['foto'],
    mins: 90,
    best: 'A media mañana; el museo cierra los lunes',
    short: 'El pueblo natal de Gabriela Mistral, la primera persona latinoamericana en ganar el Nobel de Literatura.',
    story:
      'Estás en Vicuña, el pueblo principal del Valle del Elqui. Aquí nació en 1889 Lucila Godoy Alcayaga, que el mundo conoció como Gabriela Mistral. ' +
      'Fue maestra rural, poeta y diplomática. En 1945 ganó el Premio Nobel de Literatura, la primera persona de América Latina en recibirlo. ' +
      'A pocas cuadras de la plaza está el Museo Gabriela Mistral, con su casa natal, sus cartas y objetos personales. Y en la plaza verás la torre Bauer, una curiosa torre de madera roja traída de Alemania.',
  }),
  SR({
    id: 'el_pisquera',
    photo: ['es:Pisco Capel', 'es:Vicuña (Chile)'],
    name: 'Pisquera de Vicuña',
    jp: 'Planta Pisquera Capel',
    lat: -30.0270, lng: -70.7155, radius: 120,
    cat: 'comida', tags: ['lluvia'],
    mins: 60,
    best: 'Con una visita guiada; no conduzcas si pruebas',
    short: 'Una de las grandes destilerías de pisco del valle, con visitas guiadas y degustación.',
    story:
      'El Valle del Elqui es la tierra del pisco chileno. Aquí el sol fuerte y las noches frías dan uvas muy dulces y aromáticas, como el moscatel, que se fermentan y se destilan en alambiques de cobre. ' +
      'Esta es una de las grandes pisqueras del valle, una cooperativa de productores fundada en 1938. En la visita guiada verás cómo se hace el pisco, y al final podrás probarlo. ' +
      'El pisco es motivo de una antigua disputa entre Chile y Perú, que se pelean su origen y su nombre. Más arriba en el valle verás un pueblo que hasta se cambió el nombre por eso.',
  }),
  SR({
    id: 'el_montegrande',
    photo: ['es:Montegrande', 'es:Gabriela Mistral'],
    name: 'Montegrande',
    jp: 'Montegrande',
    lat: -30.0937, lng: -70.4927, radius: 120,
    cat: 'historia', tags: ['gratis', 'foto'],
    mins: 30,
    best: 'De paso hacia Pisco Elqui',
    short: 'El pueblito donde Gabriela Mistral pasó su infancia y donde está enterrada.',
    story:
      'En este pequeño pueblo del valle, Montegrande, Gabriela Mistral pasó su infancia. Su hermana mayor, Emelina, era la maestra de la escuela, y la familia vivía en la misma escuela rural, que hoy se puede visitar. ' +
      'Gabriela escribió una vez que quería descansar en este valle. Murió en Nueva York en 1957, y en 1960 sus restos fueron traídos hasta aquí. Su tumba está en una pequeña colina del pueblo. ' +
      'Desde aquí se entiende mejor su poesía: los cerros, el río, la luz del valle.',
  }),
  SR({
    id: 'el_piscoelqui',
    photo: ['es:Pisco Elqui'],
    name: 'Pisco Elqui',
    jp: 'Pisco Elqui',
    lat: -30.1250, lng: -70.4945, radius: 150,
    cat: 'barrios', tags: ['foto', 'nocturno'],
    slot: 'tarde',
    mins: 90,
    best: 'Por la tarde, y quédate a ver las estrellas',
    short: 'El pueblo que cambió su nombre en 1936 para defender la denominación «pisco», con destilerías y cielos limpios.',
    story:
      'Este pueblo se llamaba La Unión. Pero en 1936, en plena disputa con Perú por el nombre del pisco, el gobierno chileno le cambió el nombre a Pisco Elqui, para reforzar que el pisco también era de aquí. La iniciativa la impulsó Gabriel González Videla, entonces diputado. ' +
      'Hoy es un pueblo tranquilo, con una plaza con iglesia de colores, destilerías artesanales, y muchos viajeros que vienen buscando calma. ' +
      'Y de noche, mira hacia arriba. El Valle del Elqui tiene algunos de los cielos más oscuros y limpios del planeta. Por eso aquí hay observatorios turísticos, y por eso fue declarado santuario de cielo oscuro.',
  }),

  // ── Experiencia: Fundación y destrucción, 1544-1549 ──
  SR({
    id: 'sr_fu_diaguitas',
    art: require('../../assets/art/laserena-1549-1.jpg'),
    photo: ['es:Museo Arqueológico de La Serena'],
    name: 'Capítulo 1: El valle de los diaguitas',
    jp: 'Museo Arqueológico',
    lat: -29.90325, lng: -71.24705, radius: 45,
    story:
      'Estás frente al Museo Arqueológico de La Serena, que guarda la cerámica de los pueblos que vivían en este valle antes de los españoles. ' +
      'Imagina este lugar hacia el año 1540. No hay ciudad. Hay un valle verde junto al río Elqui, rodeado de cerros secos, y el mar a pocos kilómetros. ' +
      'Aquí viven los diaguitas. Cultivan maíz, porotos y zapallos en terrazas regadas por canales. Pescan y recogen mariscos en la costa. Sus alfareros hacen una cerámica fina, pintada de rojo, blanco y negro. ' +
      'Desde hace algunas décadas, este valle forma parte del imperio de los incas, que llegaron desde el Cusco. Los diaguitas pagan tributo, trabajan en las minas para el Inca, y algunos han adoptado sus costumbres. ' +
      'Pero el imperio inca se derrumbó. Hace pocos años, unos hombres barbudos, con armaduras de hierro y caballos, conquistaron el Cusco. ' +
      'Y ahora, esos hombres vienen hacia el sur. En 1540, Pedro de Valdivia pasa por este valle con su expedición, camino de lo que será Santiago. ' +
      'Los diaguitas los ven pasar. Saben lo que significan.',
  }),
  SR({
    id: 'sr_fu_villanueva',
    art: require('../../assets/art/laserena-1549-2.jpg'),
    photo: ['es:La Recova (La Serena)'],
    name: 'Capítulo 2: Villanueva de La Serena',
    jp: 'La Recova',
    lat: -29.90165, lng: -71.24715, radius: 60,
    story:
      'Estás junto a La Recova, en el borde norte del centro de La Serena. Mira hacia el norte: allá abajo corre el río Elqui. Cerca de su desembocadura nació esta ciudad. ' +
      'Año 1544. Pedro de Valdivia, desde Santiago, necesita un punto de apoyo en el camino hacia el Perú. Un lugar donde puedan descansar los viajeros y los mensajeros, y un puerto para los barcos. ' +
      'Envía a un capitán, Juan Bohón, con un puñado de españoles. Bohón funda un pequeño poblado junto al río, y lo bautiza Villanueva de La Serena, en honor al pueblo de Extremadura, en España, donde nació Valdivia. ' +
      'Los historiadores no se ponen de acuerdo en la fecha exacta: algunos dicen fines de 1543, otros septiembre de 1544. ' +
      'Es un poblado pobre: unas pocas casas de barro y paja, un corral, una capilla. Los españoles reparten las tierras y a los indígenas del valle en encomiendas: los obligan a trabajar para ellos, a sembrar, a buscar oro. ' +
      'Los diaguitas obedecen. Por ahora.',
  }),
  SR({
    id: 'sr_fu_incendio',
    art: require('../../assets/art/laserena-1549-3.jpg'),
    photo: ['es:Iglesia de Santo Domingo (La Serena)'],
    name: 'Capítulo 3: La noche de enero',
    jp: 'Iglesia de Santo Domingo',
    lat: -29.90320, lng: -71.25375, radius: 45,
    story:
      'Estás junto a la iglesia de Santo Domingo, en la calle Cordovez, cerca de la plaza. Enero de 1549. ' +
      'En el norte de Chile, la rebelión se extiende. En Copiapó, los indígenas han atacado a los españoles. Y los diaguitas del valle del Elqui, cansados del trabajo forzado y de los abusos, se preparan en secreto. ' +
      'En la noche del 11 de enero de 1549, los diaguitas atacan Villanueva de La Serena. ' +
      'Prenden fuego a los techos de paja. Las llamas saltan de casa en casa. Los españoles, sorprendidos en la oscuridad, intentan defenderse, pero son muy pocos. ' +
      'Al amanecer, no queda nada. El poblado está quemado por completo. Casi todos los españoles han muerto, entre ellos el capitán Juan Bohón. ' +
      'Según las crónicas, muy pocos lograron escapar y llevar la noticia a Santiago. ' +
      'Para los españoles, es un desastre. Para los diaguitas, es la defensa de su tierra.',
  }),
  SR({
    id: 'sr_fu_aguirre',
    art: require('../../assets/art/laserena-1549-4.jpg'),
    photo: ['es:Plaza de Armas de La Serena'],
    name: 'Capítulo 4: San Bartolomé de La Serena',
    jp: 'Plaza de Armas',
    lat: -29.90255, lng: -71.25205, radius: 60,
    story:
      'Estás en la Plaza de Armas de La Serena. Este es el lugar exacto donde la ciudad volvió a nacer. ' +
      'Pedro de Valdivia no puede perder el camino al Perú. Envía a uno de sus capitanes más duros, Francisco de Aguirre, con soldados y orden de castigar la rebelión. ' +
      'La represión es violenta. Aguirre recorre los valles con sus hombres, y muchos diaguitas mueren o son capturados. ' +
      'Después, el 26 de agosto de 1549, Aguirre refunda la ciudad. Pero no junto al río, sino aquí, sobre una terraza más alta, más fácil de defender. La llama San Bartolomé de La Serena, porque el 24 de agosto es el día de San Bartolomé, que desde entonces es el patrono de la ciudad. ' +
      'Traza una plaza, reparte solares, nombra un cabildo. Alrededor de esta plaza crecerá la ciudad. ' +
      'Los diaguitas no desaparecen. Se mezclan, trabajan, resisten, y su sangre sigue en muchos serenenses de hoy. Su cerámica, que viste en el museo, sigue siendo uno de los símbolos de esta región. ' +
      'Y La Serena, nacida dos veces, se convertirá en la segunda ciudad más antigua de Chile.',
  }),

  // ── Experiencia: El sitio de La Serena, 1851 ──
  SR({
    id: 'sr_si_cuartel',
    art: require('../../assets/art/laserena-1851-1.jpg'),
    photo: ['es:Plaza de Armas de La Serena'],
    name: 'Capítulo 1: El 7 de septiembre',
    jp: 'Plaza de Armas',
    lat: -29.90260, lng: -71.25180, radius: 60,
    story:
      'Estás en la Plaza de Armas de La Serena. Septiembre de 1851. ' +
      'Chile está dividido. En Santiago gobierna un grupo conservador, y acaba de ser elegido presidente Manuel Montt, en unas elecciones que sus opositores consideran fraudulentas. ' +
      'En las provincias crece el descontento contra el centralismo de Santiago. Y en La Serena, una ciudad próspera gracias a las minas de cobre y plata, los empresarios mineros y los jóvenes liberales sueñan con una república más justa. ' +
      'Uno de ellos es Pedro Pablo Muñoz. Hay otro nombre que llega con fuerza: José Miguel Carrera Fontecilla, hijo del héroe de la independencia. ' +
      'El 7 de septiembre de 1851, los revolucionarios toman el cuartel militar de La Serena, sin disparar un tiro. Destituyen a las autoridades. Carrera es nombrado intendente. ' +
      'Seis días después, Concepción también se levanta. Ha comenzado la Revolución de 1851. ' +
      'En las calles se forma un ejército de voluntarios, de mineros, artesanos y jóvenes. Se hacen llamar los restauradores del norte.',
  }),
  SR({
    id: 'sr_si_trinchera',
    art: require('../../assets/art/laserena-1851-2.jpg'),
    photo: ['es:Iglesia de Santo Domingo (La Serena)'],
    name: 'Capítulo 2: Las trincheras',
    jp: 'Esquina de Cordovez y Pedro Pablo Muñoz',
    lat: -29.90340, lng: -71.25420, radius: 45,
    story:
      'Estás en la esquina de Cordovez y Pedro Pablo Muñoz, a una cuadra y media de la plaza. En 1851, por estas calles pasaba la línea de trincheras. ' +
      'Octubre de 1851. El gobierno envía tropas para aplastar la revolución. Llegan por el norte y por el mar, y toman el puerto de Coquimbo. ' +
      'Los revolucionarios se encierran en el centro de La Serena. Rodean la Plaza de Armas con nueve trincheras, levantadas con adobes, sacos y muebles, en las esquinas de las calles. Tienen tres pequeños fuertes y diez cañones. ' +
      'El 5 de noviembre comienza el bombardeo. Los obuses caen sobre las casas y las iglesias. Pero en lugar de asustarse, los serenenses se enfurecen. Cuando les ofrecen una tregua, la rechazan. ' +
      'El 25 de noviembre llega el ataque más fuerte del sitio, contra las trincheras siete y ocho. Los defensores lanzan granadas de mano desde los techos. Los atacantes retroceden, con muchas bajas. ' +
      'Se cuenta que, en uno de esos ataques, la alarma la dieron unas mujeres del barrio, las hermanas Montero, que vieron acercarse a los soldados.',
  }),
  SR({
    id: 'sr_si_torre',
    art: require('../../assets/art/laserena-1851-3.jpg'),
    photo: ['es:Iglesia de San Francisco (La Serena)'],
    name: 'Capítulo 3: La torre de San Francisco',
    jp: 'Iglesia de San Francisco',
    lat: -29.90453, lng: -71.24976, radius: 40,
    story:
      'Estás frente a la Iglesia de San Francisco, la más antigua de piedra de La Serena. Diciembre de 1851. La ciudad lleva un mes sitiada. ' +
      'Faltan comida, agua y pólvora. Algunas casas han sido destruidas por las balas de cañón. Las familias viven escondidas entre los muros gruesos de las casas coloniales. ' +
      'Afuera, las noticias son malas. El 8 de diciembre, en Loncomilla, en el sur, el ejército del gobierno derrota a los revolucionarios de Concepción. Desde ese día, La Serena es el último foco de la revolución en todo Chile. ' +
      'Se dice que, desde la torre de esta iglesia, los tiradores del gobierno disparan sobre los defensores. Están en el punto más alto de la zona, y nadie puede cruzar una calle sin arriesgarse. ' +
      'El 11 de diciembre, los defensores toman una decisión dolorosa: derriban la torre de la iglesia de San Francisco. ' +
      'Prefieren destruir un pedazo de su propia ciudad antes que dejarlo al enemigo. La torre que ves hoy se levantó después.',
  }),
  SR({
    id: 'sr_si_final',
    art: require('../../assets/art/laserena-1851-4.jpg'),
    photo: ['es:Catedral de La Serena'],
    name: 'Capítulo 4: La ciudad que no se rindió',
    jp: 'Catedral de La Serena',
    lat: -29.90300, lng: -71.25098,
    story:
      'Estás junto a la Catedral de La Serena. Fines de diciembre de 1851. ' +
      'La ciudad lleva casi dos meses sitiada. El 25 de diciembre, día de Navidad, ambos bandos acuerdan suspender los ataques. ' +
      'Al día siguiente llega una noticia inesperada: en Copiapó ha estallado otra revolución. Muchas de las tropas del gobierno abandonan el sitio para marchar al norte. ' +
      'El 28 de diciembre, los jefes de la revolución deciden que ya no tiene sentido seguir. Abandonan la ciudad. Algunos huyen a Argentina, otros al Perú. ' +
      'Según algunos relatos, La Serena nunca se rindió formalmente. Simplemente, el sitio se acabó. ' +
      'Murieron unos cien defensores y unos doscientos soldados del gobierno. ' +
      'Ocho años después, en 1859, La Serena se levantaría de nuevo, esta vez junto a Copiapó y Pedro León Gallo. Esa historia la puedes escuchar en Copiapó. ' +
      'Las revoluciones de 1851 y 1859 fueron derrotadas. Pero muchas de sus ideas, como más poder para las provincias y más libertades, terminaron entrando en la política chilena años después.',
  }),

  // ── Experiencia: El Plan Serena, 1948 ──
  SR({
    id: 'sr_ps_casa',
    art: require('../../assets/art/laserena-plan-1.jpg'),
    photo: ['es:Museo Histórico Gabriel González Videla'],
    name: 'Capítulo 1: El presidente de La Serena',
    jp: 'Casa Gabriel González Videla',
    lat: -29.90300, lng: -71.25286, radius: 40,
    story:
      'Estás frente a la casa de Gabriel González Videla, hoy museo. Año 1946. ' +
      'Un serenense acaba de ser elegido presidente de Chile. Gabriel González Videla, abogado radical, nacido en esta ciudad en 1898. Llegó al poder con el apoyo de una amplia alianza, que incluía a los comunistas. ' +
      'La Serena es entonces una ciudad venida a menos. Pequeña, polvorienta, con calles de tierra, casas antiguas que se caen, y pocos empleos. La minería ya no es lo que era. ' +
      'González Videla quiere cambiar eso. Sueña con convertir su ciudad natal en un modelo para Chile: una ciudad moderna, pero que conserve su pasado colonial. Una ciudad para el turismo. ' +
      'En 1948 lanza el Plan Serena. ' +
      'Ese mismo año, su gobierno da un giro: rompe con los comunistas y aprueba la Ley de Defensa Permanente de la Democracia, que los proscribe. Muchos de sus militantes son perseguidos, y algunos enviados al campo de prisioneros de Pisagua. ' +
      'Por eso, el hombre que transformó La Serena es también una de las figuras más discutidas de la historia de Chile.',
  }),
  SR({
    id: 'sr_ps_plaza',
    art: require('../../assets/art/laserena-plan-2.jpg'),
    photo: ['es:Plaza de Armas de La Serena'],
    name: 'Capítulo 2: Una ciudad colonial nueva',
    jp: 'Plaza de Armas',
    lat: -29.90255, lng: -71.25205, radius: 60,
    story:
      'Estás en la Plaza de Armas de La Serena. Mira los edificios que la rodean: los Tribunales, la Intendencia, el Correo, con sus arcos, tejas, balcones de madera y portales. ' +
      'Parecen coloniales. Pero casi todos se construyeron entre 1948 y 1952. ' +
      'El Plan Serena decidió que toda la ciudad tendría un mismo estilo: el colonial español, o neocolonial. Los arquitectos del Estado diseñaron edificios públicos, escuelas, liceos, viviendas, un hotel, un aeropuerto, un estadio. ' +
      'También se restauraron las viejas iglesias de piedra, y se exigió que las fachadas nuevas del centro siguieran ese estilo. ' +
      'No todos estuvieron de acuerdo. Algunos arquitectos modernos criticaron que se imitara el pasado en lugar de construir con el lenguaje de su tiempo. Otros dicen que el plan borró casas antiguas auténticas para levantar copias. ' +
      'Pero el resultado es lo que ves: una ciudad con una imagen única en Chile, armónica, de piedra blanca y teja roja. Hoy, el centro de La Serena es zona típica protegida.',
  }),
  SR({
    id: 'sr_ps_avenida',
    art: require('../../assets/art/laserena-plan-3.jpg'),
    photo: ['es:Avenida Francisco de Aguirre'],
    name: 'Capítulo 3: Una avenida hacia el mar',
    jp: 'Avenida Francisco de Aguirre',
    lat: -29.90700, lng: -71.26450, radius: 80,
    story:
      'Estás en la Avenida Francisco de Aguirre, la gran alameda que une el centro de La Serena con el mar. ' +
      'Antes del Plan Serena, la ciudad le daba la espalda al mar. Entre el centro y la playa había terrenos baldíos, vegas y caminos de tierra. ' +
      'El plan trazó esta avenida ancha, con un bandejón central de árboles y un paseo de esculturas de mármol, réplicas de estatuas clásicas europeas. La idea era que el serenense y el turista caminaran desde la plaza hasta el océano. ' +
      'Al final de la avenida, junto a la playa, debía levantarse un símbolo. Algo que se viera desde lejos y que identificara a la ciudad. ' +
      'Camina hacia el oeste. Ya lo estás viendo.',
  }),
  SR({
    id: 'sr_ps_faro',
    art: require('../../assets/art/laserena-plan-4.jpg'),
    photo: ['es:Faro Monumental de La Serena'],
    name: 'Capítulo 4: El faro que no alumbraba',
    jp: 'Faro Monumental',
    lat: -29.90680, lng: -71.27400, radius: 70,
    story:
      'Estás frente al Faro Monumental de La Serena. Octubre de 1952: el presidente González Videla inaugura las obras del Plan Serena, con autoridades, embajadores y una multitud. ' +
      'El faro es la joya del plan: una torre de castillo, blanca y roja, frente al mar. ' +
      'Pero tiene una ironía: casi no sirvió como faro. Nunca fue importante para guiar barcos: se pensó, sobre todo, como monumento. Más que guiar barcos, su misión era guiar miradas. Y lo logró: es la imagen de La Serena en las postales, en los recuerdos, en las fotos de los turistas. ' +
      'Ese mismo año, González Videla deja la presidencia. Murió en 1980. ' +
      'El Plan Serena convirtió una ciudad olvidada en uno de los grandes destinos turísticos de Chile. Hoy, la Avenida del Mar, que empieza aquí, está llena de edificios, hoteles y gente en la playa. ' +
      'Setenta años después, la ciudad sigue viviendo del sueño de un presidente. Para bien y para mal, La Serena es hija del Plan Serena.',
  }),
];

export const COQUIMBO = [
  CQ({
    id: 'cq_barrioingles',
    photo: ['es:Barrio Inglés (Coquimbo)', 'en:Coquimbo'],
    name: 'Barrio Inglés',
    jp: 'Barrio Inglés',
    lat: -29.95300, lng: -71.34000, radius: 80,
    cat: 'barrios', tags: ['gratis', 'foto', 'nocturno'],
    mins: 45,
    best: 'De noche, con los bares y restaurantes abiertos',
    short: 'El barrio del siglo XIX donde vivieron comerciantes británicos y europeos, hoy centro bohemio de Coquimbo.',
    story:
      'Estás en el Barrio Inglés de Coquimbo, un conjunto de calles empedradas y casas de madera del siglo diecinueve, frente a la bahía. ' +
      'En la época del auge del cobre llegaron a este puerto comerciantes, ingenieros y marinos de Inglaterra y de otros países de Europa. El inglés era la lengua común, y por eso el barrio tomó ese nombre. ' +
      'Busca la Casa del Torreón, hoy Casa de las Artes. De día hay cafés y tiendas de artesanía; de noche, bares, música y vida bohemia.',
  }),
  CQ({
    id: 'cq_caleta',
    photo: ['es:Coquimbo'],
    name: 'Caleta y mercado de pescadores',
    jp: 'Caleta de Pescadores de Coquimbo',
    lat: -29.95150, lng: -71.33700, radius: 80,
    cat: 'comida', tags: ['gratis', 'foto'],
    mins: 45,
    best: 'Por la mañana, cuando llegan los botes; mira los pelícanos y lobos marinos',
    short: 'Los botes de colores, los pelícanos, los lobos marinos y el pescado del día.',
    story:
      'Esta es la caleta de pescadores de Coquimbo. Por la mañana llegan los botes de colores con la pesca del día, y en el mercado se vende pescado fresco y mariscos. ' +
      'Mira alrededor: pelícanos esperando su parte, y a veces lobos marinos que se acercan a los botes. ' +
      'Desde aquí salen paseos en lancha por la bahía, y en los restaurantes del segundo piso puedes comer pescado frito o una paila marina.',
  }),
  CQ({
    id: 'cq_lambert',
    photo: ['es:Fuerte Lambert', 'en:Fort Lambert'],
    name: 'Fuerte Lambert',
    jp: 'Fuerte Coquimbo',
    lat: -29.93389, lng: -71.33583, radius: 70,
    cat: 'historia', tags: ['gratis', 'foto'],
    mins: 30,
    best: 'Al atardecer, con vista a la bahía y La Serena',
    short: 'Un fuerte del siglo XIX sobre las rocas, en la punta de la península, con vista a toda la bahía.',
    story:
      'Este fuerte, sobre las rocas de la punta de la península de Coquimbo, protegía la entrada del puerto. En 1865, ante una posible guerra con España, se instalaron aquí los primeros cañones. ' +
      'Más tarde, un empresario de la familia Lambert, una dinastía de mineros del cobre de origen francés, impulsó su construcción, para defender el puerto durante la Guerra del Pacífico. ' +
      'Hoy está restaurado, con sus cañones apuntando al mar. Desde aquí se ve toda la bahía, la Avenida del Mar y el Faro de La Serena.',
  }),
  CQ({
    id: 'cq_mezquita',
    photo: ['es:Centro Mohammed VI para el Diálogo de las Civilizaciones', 'en:Coquimbo'],
    name: 'Centro Mohammed VI',
    jp: 'Mezquita de Coquimbo',
    lat: -29.95080, lng: -71.34870, radius: 70,
    cat: 'templos', tags: ['foto'],
    mins: 30,
    best: 'De día; tiene un mirador en el minarete',
    short: 'Una mezquita de estilo marroquí, regalo del rey de Marruecos, la única de la región.',
    story:
      'Este edificio de estilo marroquí, con su minarete, es el Centro Mohammed VI para el Diálogo de las Civilizaciones. Fue un regalo del rey de Marruecos, e incluye una mezquita, la única de la región. ' +
      'Es una réplica en pequeño de la mezquita Kutubía de Marrakech. Adentro hay mosaicos, arcos y una sala de oración. ' +
      'Sube al minarete: desde arriba se ve la bahía y la Cruz del Tercer Milenio, a pocos pasos.',
  }),
  CQ({
    id: 'cq_cruz',
    photo: ['es:Cruz del Tercer Milenio', 'en:Cruz del Tercer Milenio'],
    name: 'Cruz del Tercer Milenio',
    jp: 'Cruz del Tercer Milenio',
    lat: -29.95222, lng: -71.34750, radius: 80,
    cat: 'miradores', tags: ['foto'],
    mins: 60,
    best: 'Por la tarde, con buena visibilidad',
    short: 'Una cruz de concreto de más de 80 metros en el cerro El Vigía, con ascensor y mirador sobre la bahía.',
    story:
      'Esta enorme cruz de concreto, en lo alto del cerro El Vigía, es la Cruz del Tercer Milenio. Se levantó para el jubileo del año 2000, los dos mil años del nacimiento de Cristo. Mide más de ochenta metros, y se ve desde toda la bahía. ' +
      'Adentro hay una capilla, un museo y un ascensor que sube hasta los brazos de la cruz. Desde allí, la vista es enorme: Coquimbo, La Serena, la bahía y los cerros. ' +
      'Es uno de los lugares de peregrinación más visitados del norte de Chile.',
  }),

  // ── Experiencia: Coquimbo inglés y el cobre ──
  CQ({
    id: 'cq_co_herradura',
    art: require('../../assets/art/coquimbo-cobre-1.jpg'),
    photo: ['es:Bahía La Herradura', 'es:Guayacán (Chile)'],
    name: 'Capítulo 1: La bahía de los piratas',
    jp: 'Bahía La Herradura',
    lat: -29.97600, lng: -71.35800, radius: 150,
    story:
      'Estás frente a la bahía de La Herradura, al sur de la península de Coquimbo. Mira su forma: una curva perfecta, como una herradura. Año 1578. ' +
      'Por esta costa navega un barco inglés, el Golden Hind. Lo comanda Francis Drake, el corsario favorito de la reina Isabel de Inglaterra, que está dando la vuelta al mundo y atacando los puertos españoles del Pacífico. ' +
      'Según la tradición, fue Drake, o alguno de sus hombres, quien registró esta bahía y le dio su nombre, por su forma. Cerca de La Serena, los vecinos a caballo salieron a enfrentarlo, y lo obligaron a volver al mar. ' +
      'Un siglo después, otros piratas buscaron refugio en estas mismas aguas tranquilas, como Bartolomé Sharp, que en 1680 saqueó La Serena. ' +
      'Y nació la leyenda: en algún lugar de esta bahía, o en las cuevas de la península, los piratas habrían escondido un tesoro. Muchos lo han buscado. Nadie lo ha encontrado. ' +
      'Pero el verdadero tesoro de Coquimbo no estaba enterrado en la playa. Estaba en los cerros. Era de color rojizo. Era cobre.',
  }),
  CQ({
    id: 'cq_co_guayacan',
    art: require('../../assets/art/coquimbo-cobre-2.jpg'),
    photo: ['es:Iglesia de Guayacán', 'es:Guayacán (Chile)'],
    name: 'Capítulo 2: La iglesia de hierro',
    jp: 'Iglesia de Guayacán',
    lat: -29.96750, lng: -71.35450, radius: 80,
    story:
      'Estás en Guayacán, junto a la bahía de La Herradura, frente a una pequeña iglesia de hierro. Para entenderla, hay que volver a mediados del siglo diecinueve. ' +
      'Chile vive la fiebre del cobre. En los cerros del norte chico se descubren minas riquísimas, como la de Tamaya, cerca de Ovalle. Su dueño, José Tomás Urmeneta, se convierte en uno de los hombres más ricos del país. ' +
      'Para procesar el mineral, Urmeneta y su socio, Maximiano Errázuriz, construyen en Guayacán, a partir de 1846, una gran fundición de cobre, con chimeneas, hornos y un muelle. Llegan obreros de todo Chile, e ingenieros y técnicos de Europa. ' +
      'Gracias a fundiciones como esta, hacia mediados del siglo diecinueve Chile llega a ser el primer productor de cobre del mundo. ' +
      'En 1889, la familia Errázuriz encarga para el pueblo esta iglesia, fabricada en Europa por piezas de hierro, y armada aquí. Una empresa belga la construyó, y la tradición dice que la diseñó Gustave Eiffel, el de la torre de París. ' +
      'Es uno de los pocos ejemplos que quedan en el mundo de iglesias prefabricadas de metal de aquella época.',
  }),
  CQ({
    id: 'cq_co_barrio',
    art: require('../../assets/art/coquimbo-cobre-3.jpg'),
    photo: ['es:Barrio Inglés (Coquimbo)'],
    name: 'Capítulo 3: Los ingleses del puerto',
    jp: 'Barrio Inglés',
    lat: -29.95300, lng: -71.34000, radius: 80,
    story:
      'Estás en el Barrio Inglés de Coquimbo, junto al puerto. Segunda mitad del siglo diecinueve. ' +
      'El cobre del norte chico sale al mundo por este puerto. Llegan barcos de vela y de vapor desde Liverpool, Swansea y Hamburgo. Se llevan barras de cobre y traen carbón, maquinaria, telas, té y whisky. ' +
      'Con los barcos llegan también los hombres: comerciantes, agentes de compañías navieras, ingenieros de las fundiciones, banqueros, cónsules. Muchos son británicos, otros alemanes, franceses, italianos. Todos se entienden en inglés. ' +
      'Construyen sus casas aquí, junto al puerto, en madera, con balcones y techos inclinados, a la manera de su tierra. Fundan clubes, una iglesia anglicana, un cementerio propio. Juegan al cricket y toman té a las cinco. ' +
      'Los coquimbanos llaman a este sector el Barrio Inglés. ' +
      'Pero el auge no dura para siempre. A fines del siglo diecinueve, las minas de cobre se agotan, y llega el salitre del norte grande. Las fundiciones cierran. Muchos extranjeros se marchan. ' +
      'Sus casas quedaron. Hoy, restauradas, son bares, restaurantes y centros culturales.',
  }),
  CQ({
    id: 'cq_co_fuerte',
    art: require('../../assets/art/coquimbo-cobre-4.jpg'),
    photo: ['es:Fuerte Lambert'],
    name: 'Capítulo 4: Los cañones del cobre',
    jp: 'Fuerte Lambert',
    lat: -29.93389, lng: -71.33583, radius: 70,
    story:
      'Estás en el Fuerte Lambert, en la punta de la península de Coquimbo, frente a la bahía. ' +
      'Un puerto tan rico había que defenderlo. En 1865, Chile entra en guerra con España, cuya escuadra bloquea los puertos chilenos. En esta punta se instalan los primeros cañones. ' +
      'El nombre del fuerte viene de los Lambert, una familia de origen francés que hizo fortuna con el cobre de Coquimbo. Su fundador, Carlos Lambert, llegó a Chile tras la independencia y trajo nuevas técnicas para fundir el mineral, que revolucionaron la minería chilena. ' +
      'Años después, durante la Guerra del Pacífico, un empresario de la familia impulsó la construcción del fuerte, para proteger el puerto de posibles ataques de barcos peruanos. ' +
      'Que se sepa, sus cañones nunca tuvieron que disparar contra un barco enemigo. ' +
      'Mira la bahía. Por aquí pasaron Drake y Sharp, los barcos del cobre, los ingleses del puerto. Hoy llegan cruceros y lanchas de turistas. ' +
      'El cobre sigue siendo la gran riqueza de Chile. Pero su historia empezó, en buena parte, aquí, en los cerros y en las fundiciones de Coquimbo.',
  }),
];
