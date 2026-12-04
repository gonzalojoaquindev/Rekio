// Recorridos y experiencias de La Serena, Coquimbo y el Valle del Elqui. Mismo formato que TOURS en tours.js.
const intro = (lugar, cuando, fuentes) =>
  `Bienvenido a ${lugar}. Esta es una historia real en cuatro capítulos, y cada uno empieza al llegar a su lugar. Los hechos vienen de ${fuentes}; donde no coinciden, te lo diré. Las escenas y los sonidos son recreaciones. Ponte los audífonos y viajemos a ${cuando}.`;
const outro = (titulo, resumen) =>
  `Así termina ${titulo}. ${resumen} Cada lugar tiene una historia. El pasado te habla. Gracias por caminar conmigo.`;

export const TOURS_LASERENA = [
  {
    id: 'laserena-centro',
    city: 'laserena',
    category: 'Historia',
    badge: 'Popular',
    description: 'La Recova, el Museo Arqueológico, San Francisco, la Catedral, la Plaza de Armas, la casa de González Videla y el jardín japonés.',
    cover: 'sr_catedral',
    stamp: { shape: 'circle', color: '#B5651D', icon: 'dome' },
    name: 'Centro histórico de La Serena',
    intro:
      'Bienvenido al centro de La Serena, la segunda ciudad más antigua de Chile y la ciudad de los campanarios. Vamos del mercado a la plaza, por sus iglesias de piedra y sus museos, y terminamos en un jardín japonés. Son unos dos kilómetros y medio. Te voy guiando.',
    outro:
      'Aquí termina el recorrido por el centro de La Serena. Si te quedan ganas, sigue por la Avenida Francisco de Aguirre hasta el faro y el mar. Gracias por caminar conmigo.',
    stops: [
      { id: 'sr_recova', optional: true, guide: 'Primera parada: La Recova, el mercado, en la esquina de Cienfuegos y Cantournet. Si no estás ahí, toca Cómo llegar.' },
      { id: 'sr_arqueologico', optional: false, guide: 'Baja por Cienfuegos hacia el sur, una cuadra y media, hasta la esquina con Cordovez: el Museo Arqueológico.' },
      { id: 'sr_sanfrancisco', optional: false, guide: 'Camina unas tres cuadras hacia el suroeste, hasta la iglesia de piedra de San Francisco, en la esquina de Balmaceda y Eduardo de la Barra.' },
      { id: 'sr_catedral', optional: false, guide: 'Sigue unas dos cuadras hacia el noroeste, hasta la Catedral, en la esquina de Los Carrera y Cordovez.' },
      { id: 'sr_plaza', optional: false, guide: 'Cruza a la Plaza de Armas, junto a la catedral.' },
      { id: 'sr_casagv', optional: true, guide: 'Al otro lado de la plaza, en la calle Matta, busca la casona del Museo González Videla.' },
      { id: 'sr_japones', optional: true, guide: 'Para terminar, camina unos quince minutos hacia el suroeste, hasta el Parque Japonés, junto al Parque Pedro de Valdivia.' },
    ],
  },
  {
    id: 'laserena-avmar',
    city: 'laserena',
    category: 'Playas',
    badge: 'Popular',
    description: 'La alameda de esculturas del Plan Serena, el Faro Monumental y la costanera de la Avenida del Mar hasta Cuatro Esquinas.',
    cover: 'sr_faro',
    stamp: { shape: 'hex', color: '#C0392B', icon: 'tower' },
    name: 'Avenida del Mar y el Faro',
    intro:
      'Bienvenido. Vamos del centro al mar por la gran avenida de esculturas, hasta el faro, y luego por la costanera hacia el sur. Son unos cuatro kilómetros: puedes hacerlos caminando, en bicicleta o en auto. Te voy guiando.',
    outro:
      'Aquí termina el recorrido por la Avenida del Mar. Quédate a ver el atardecer sobre el Pacífico, y mira encenderse la cruz de Coquimbo al otro lado de la bahía. Gracias por viajar conmigo.',
    stops: [
      { id: 'sr_aguirre', optional: false, guide: 'Primera parada: la Avenida Francisco de Aguirre, bajando desde el centro hacia el mar. Si no estás ahí, toca Cómo llegar.' },
      { id: 'sr_faro', optional: false, guide: 'Sigue la avenida hasta el final, frente a la playa: el Faro Monumental.' },
      { id: 'sr_avmar', optional: false, guide: 'Toma la Avenida del Mar hacia el sur, junto a la playa.' },
      { id: 'sr_cuatroesquinas', optional: false, guide: 'Sigue por la costanera, unos dos kilómetros, hasta el sector de Cuatro Esquinas.' },
    ],
  },
  {
    id: 'coquimbo-puerto',
    city: 'coquimbo',
    category: 'Historia',
    badge: 'Nuevo',
    description: 'El Fuerte Lambert, la caleta de pescadores, el Barrio Inglés, la mezquita marroquí y la Cruz del Tercer Milenio.',
    cover: 'cq_cruz',
    stamp: { shape: 'square', color: '#1F6F8B', icon: 'ship' },
    name: 'Coquimbo: puerto, barrio inglés y la cruz',
    intro:
      'Bienvenido a Coquimbo, el puerto vecino de La Serena. Vamos de un fuerte frente al mar a la caleta de los pescadores, el barrio de los comerciantes ingleses, una mezquita y una cruz gigante en lo alto del cerro. La primera parada está apartada: llega en auto o taxi, y el resto se puede caminar, con subidas. Te voy guiando.',
    outro:
      'Aquí termina el recorrido por Coquimbo. De noche, vuelve al Barrio Inglés: es el más animado del puerto. Gracias por viajar conmigo.',
    stops: [
      { id: 'cq_lambert', optional: true, guide: 'Primera parada: el Fuerte Lambert, en la punta norte de la península, junto al mar. Si no estás ahí, toca Cómo llegar.' },
      { id: 'cq_caleta', optional: false, guide: 'Ve hasta la caleta de pescadores, junto al puerto, unos dos kilómetros al sur.' },
      { id: 'cq_barrioingles', optional: false, guide: 'Sube unas cuadras hasta las calles empedradas y las casas de madera del Barrio Inglés.' },
      { id: 'cq_mezquita', optional: false, guide: 'Sube hacia el cerro, hacia el oeste, hasta el minarete blanco de la mezquita.' },
      { id: 'cq_cruz', optional: false, guide: 'Para terminar, camina unos pasos más hasta la gran cruz, en lo alto del cerro El Vigía.' },
    ],
  },
  {
    id: 'laserena-elqui',
    city: 'laserena',
    category: 'Naturaleza',
    badge: 'Nuevo',
    description: 'En auto. El embalse Puclaro, una pisquera, Vicuña y Gabriela Mistral, Montegrande y Pisco Elqui bajo las estrellas.',
    cover: 'el_piscoelqui',
    stamp: { shape: 'hex', color: '#5B3A8C', icon: 'star' },
    name: 'Valle del Elqui',
    intro:
      'Bienvenido al Valle del Elqui. Vamos a subir por el valle, desde un lago entre cerros hasta los pueblos de Gabriela Mistral y del pisco, donde el cielo es de los más limpios del mundo. Son unos cien kilómetros desde La Serena: se hace en auto, en todo un día. Te voy guiando.',
    outro:
      'Aquí termina el recorrido por el Valle del Elqui. Si puedes, quédate a dormir y sube a un observatorio: las estrellas de este valle no se olvidan. Gracias por viajar conmigo.',
    stops: [
      { id: 'el_puclaro', optional: true, guide: 'Primera parada: el mirador del embalse Puclaro, en la ruta 41, unos cuarenta kilómetros al este de La Serena. Si no estás ahí, toca Cómo llegar.' },
      { id: 'el_pisquera', optional: true, guide: 'Sigue por la ruta hasta la entrada de Vicuña, donde está la pisquera.' },
      { id: 'el_vicuna', optional: false, guide: 'Entra a Vicuña, hasta su plaza.' },
      { id: 'el_montegrande', optional: false, guide: 'Sigue valle arriba, unos treinta kilómetros, pasando Paihuano, hasta el pueblito de Montegrande.' },
      { id: 'el_piscoelqui', optional: false, guide: 'Para terminar, sigue unos pocos kilómetros hasta Pisco Elqui.' },
    ],
  },

  // ── Historias inmersivas ──
  {
    id: 'laserena-1549',
    city: 'laserena',
    category: 'Historias inmersivas',
    badge: 'Historia',
    unit: 'capitulo',
    description: 'El valle de los diaguitas, la primera Villanueva de La Serena de Juan Bohón, la noche en que ardió, y su refundación por Francisco de Aguirre.',
    cover: 'sr_fu_incendio',
    stamp: { shape: 'circle', color: '#8B3A1A', icon: 'flame' },
    name: 'La Serena: fundación y destrucción, 1544-1549',
    intro: intro('La Serena', 'el año mil quinientos cuarenta', 'las crónicas de la conquista y los historiadores de La Serena'),
    outro: outro('Fundación y destrucción', 'Caminaste del valle de los diaguitas a la plaza donde La Serena nació por segunda vez.'),
    stops: [
      { id: 'sr_fu_diaguitas', optional: false, guide: 'Capítulo uno: el Museo Arqueológico, en la esquina de Cordovez y Cienfuegos, cinco cuadras al este de la plaza. Si no estás ahí, toca Cómo llegar.' },
      { id: 'sr_fu_villanueva', optional: false, guide: 'Capítulo dos. Villanueva de La Serena. Sube por Cienfuegos hacia el norte, una cuadra y media, hasta La Recova.' },
      { id: 'sr_fu_incendio', optional: false, guide: 'Capítulo tres. La noche de enero. Vuelve a Cordovez y camínala hacia el oeste, unas seis cuadras, pasando la plaza, hasta la iglesia de Santo Domingo.' },
      { id: 'sr_fu_aguirre', optional: false, guide: 'Capítulo cuatro. Para terminar, vuelve una cuadra hacia el este, hasta la Plaza de Armas.' },
    ],
  },
  {
    id: 'laserena-1851',
    city: 'laserena',
    category: 'Historias inmersivas',
    badge: 'Historia',
    unit: 'capitulo',
    description: 'La Revolución de 1851: la toma del cuartel, las nueve trincheras alrededor de la plaza, la torre derribada y casi dos meses de sitio.',
    cover: 'sr_si_trinchera',
    stamp: { shape: 'circle', color: '#4E5B31', icon: 'cannon' },
    name: 'La Serena: el sitio de 1851',
    intro: intro('La Serena', 'mil ochocientos cincuenta y uno', 'los documentos de la época, el relato de Benjamín Vicuña Mackenna y los historiadores de la revolución'),
    outro: outro(
      'El sitio de La Serena',
      'Caminaste por las esquinas donde se levantaron las trincheras de la última ciudad rebelde de Chile. ' +
        'Pero esta historia no termina aquí. Ocho años después, el espíritu revolucionario volvería a despertar en el norte de Chile. Esta vez, desde Copiapó, un empresario minero llamado Pedro León Gallo desafiaría de nuevo al poder de Santiago, y La Serena volvería a ser escenario de una guerra civil. Cuando pases por Copiapó, escucha La rebelión del desierto: es la continuación de esta historia.'
    ),
    // Historia conectada: se muestra al terminar y en la ficha
    continua: [{ tour: 'copiapo-1859', label: 'La historia continúa en Copiapó, 1859' }],
    stops: [
      { id: 'sr_si_cuartel', optional: false, guide: 'Capítulo uno: la Plaza de Armas de La Serena. Si no estás ahí, toca Cómo llegar.' },
      { id: 'sr_si_trinchera', optional: false, guide: 'Capítulo dos. Las trincheras. Camina por Cordovez una cuadra y media hacia el oeste, pasando la iglesia de Santo Domingo, hasta la esquina con Pedro Pablo Muñoz.' },
      { id: 'sr_si_torre', optional: false, guide: 'Capítulo tres. Vuelve hacia el este por Cordovez, pasando la plaza, hasta la iglesia de San Francisco, en la calle Balmaceda.' },
      { id: 'sr_si_final', optional: false, guide: 'Capítulo cuatro. Para terminar, regresa hacia la plaza, hasta la Catedral.' },
    ],
  },
  {
    id: 'laserena-plan',
    city: 'laserena',
    category: 'Historias inmersivas',
    badge: 'Historia',
    unit: 'capitulo',
    description: 'Gabriel González Videla y el Plan Serena: cómo un presidente rehízo su ciudad natal en estilo colonial, de la plaza al faro.',
    cover: 'sr_ps_faro',
    stamp: { shape: 'circle', color: '#A93226', icon: 'tower' },
    name: 'La Serena: el Plan Serena, 1948',
    intro: intro('La Serena', 'mil novecientos cuarenta y seis', 'los archivos del Plan Serena y los historiadores de la arquitectura chilena'),
    outro: outro('El Plan Serena', 'Caminaste de la casa del presidente al faro que se convirtió en el símbolo de su ciudad.'),
    stops: [
      { id: 'sr_ps_casa', optional: false, guide: 'Capítulo uno: la casa de González Videla, frente a la Plaza de Armas. Si no estás ahí, toca Cómo llegar.' },
      { id: 'sr_ps_plaza', optional: false, guide: 'Capítulo dos. Camina hasta el centro de la plaza.' },
      { id: 'sr_ps_avenida', optional: false, guide: 'Capítulo tres. Camina hacia el oeste, unas cuadras, hasta la Avenida Francisco de Aguirre.' },
      { id: 'sr_ps_faro', optional: false, guide: 'Capítulo cuatro. Para terminar, sigue la avenida hasta el mar, unos veinte minutos, hasta el faro.' },
    ],
  },
  {
    id: 'coquimbo-cobre',
    city: 'coquimbo',
    category: 'Historias inmersivas',
    badge: 'Historia',
    unit: 'capitulo',
    description: 'En auto. La bahía de Drake, la fundición de Guayacán y su iglesia de hierro, los ingleses del puerto y los cañones del Fuerte Lambert.',
    cover: 'cq_co_guayacan',
    stamp: { shape: 'circle', color: '#B87333', icon: 'ship' },
    name: 'Coquimbo: piratas, ingleses y cobre',
    intro: intro('Coquimbo', 'mil quinientos setenta y ocho', 'las crónicas de los corsarios, los historiadores de la minería chilena y la tradición del puerto'),
    outro: outro('Piratas, ingleses y cobre', 'Recorriste la bahía de los corsarios, la fundición, el barrio de los ingleses y el fuerte que defendía la riqueza del cobre.'),
    stops: [
      { id: 'cq_co_herradura', optional: false, guide: 'Capítulo uno: la playa de La Herradura, al sur de Coquimbo. Si no estás ahí, toca Cómo llegar.' },
      { id: 'cq_co_guayacan', optional: false, guide: 'Capítulo dos. Ve hacia el extremo norte de la bahía, a Guayacán, hasta la pequeña iglesia de hierro.' },
      { id: 'cq_co_barrio', optional: false, guide: 'Capítulo tres. Cruza la península hacia el puerto, unos tres kilómetros, hasta el Barrio Inglés.' },
      { id: 'cq_co_fuerte', optional: false, guide: 'Capítulo cuatro. Para terminar, sigue hacia el norte junto al mar, unos dos kilómetros, hasta el Fuerte Lambert.' },
    ],
  },
];
