// Recorridos y experiencias de Florianópolis. Mismo formato que TOURS en tours.js.
const intro = (cuando, fuentes) =>
  `Bienvenido a Florianópolis. Esta es una historia real en cuatro capítulos, y cada uno empieza al llegar a su lugar. Los hechos vienen de ${fuentes}; donde no coinciden, te lo diré. Las escenas y los sonidos son recreaciones. Ponte los audífonos y viajemos a ${cuando}.`;
const outro = (titulo, resumen) =>
  `Así termina ${titulo}. ${resumen} Cada lugar tiene una historia. El pasado te habla. Gracias por caminar conmigo.`;

export const TOURS_FLORIPA = [
  {
    id: 'floripa-centro',
    city: 'floripa',
    category: 'Historia',
    badge: 'Popular',
    description: 'La Praça XV y su higuera, la Catedral, el Palacio Cruz e Sousa, la Aduana, el Mercado Público y el puente Hercílio Luz.',
    cover: 'fl_ponte',
    stamp: { shape: 'circle', color: '#C1440E', icon: 'bridge' },
    name: 'Centro histórico de Florianópolis',
    intro:
      'Bem-vindo, bienvenido al centro de Florianópolis, la antigua Desterro. Vamos de la plaza donde nació la ciudad hasta el puente que la une al continente, pasando por un palacio, una aduana y el mercado. Es un kilómetro y medio. Te voy guiando.',
    outro:
      'Aquí termina el recorrido por el centro. Si es la hora del atardecer, quédate a ver encenderse las luces del puente. Gracias por caminar conmigo.',
    stops: [
      { id: 'fl_pracaxv', optional: false, guide: 'Primera parada: la higuera gigante de la Praça XV. Si no estás ahí, toca Cómo llegar.' },
      { id: 'fl_catedral', optional: true, guide: 'Sube las escaleras hasta la catedral, en lo alto de la plaza.' },
      { id: 'fl_palacio', optional: false, guide: 'Baja hasta el palacio rosado, en el costado de la plaza.' },
      { id: 'fl_alfandega', optional: false, guide: 'Camina una cuadra hacia el mar, hasta el edificio neoclásico de la antigua aduana.' },
      { id: 'fl_mercado', optional: false, guide: 'Al lado está el Mercado Público. Entra al patio central.' },
      { id: 'fl_ponte', optional: false, guide: 'Para terminar, camina hacia el oeste, unos quince minutos, siguiendo la avenida junto al mar, hasta la cabecera del puente.' },
    ],
  },
  {
    id: 'floripa-lagoa',
    city: 'floripa',
    category: 'Playas',
    badge: 'Popular',
    description: 'El mirador sobre la laguna, el pueblito de la Lagoa, la avenida de las encajeras, las dunas de sandboard y la playa de surf de la Joaquina.',
    cover: 'fl_mirantelagoa',
    stamp: { shape: 'hex', color: '#2A9D8F', icon: 'wave' },
    name: 'Lagoa da Conceição y Joaquina',
    intro:
      'Bienvenido al centro de la isla. Vamos del mirador sobre la laguna al pueblito de la Lagoa, y de ahí a las dunas y al mar abierto de la Joaquina. Las paradas están separadas: muévete en auto, bus o bicicleta. Te voy guiando.',
    outro:
      'Aquí termina el recorrido por la Lagoa y la Joaquina. De noche, vuelve al Centrinho: es el barrio más animado de la isla. Gracias por viajar conmigo.',
    stops: [
      { id: 'fl_mirantelagoa', optional: false, guide: 'Primera parada: el mirador en lo alto del morro de la Lagoa, en la carretera que viene del centro. Si no estás ahí, toca Cómo llegar.' },
      { id: 'fl_lagoa', optional: false, guide: 'Baja hasta el pueblo, a orillas de la laguna: el Centrinho da Lagoa.' },
      { id: 'fl_rendeiras', optional: false, guide: 'Cruza el puentecito y sigue por la avenida junto al agua: la Avenida de las Rendeiras.' },
      { id: 'fl_dunas', optional: false, guide: 'Sigue hacia el sur por la avenida, unos dos kilómetros, hasta las grandes dunas blancas.' },
      { id: 'fl_joaquina', optional: false, guide: 'Para terminar, sigue la carretera hasta el mar: la Playa de la Joaquina.' },
    ],
  },
  {
    id: 'floripa-santoantonio',
    city: 'floripa',
    category: 'Barrios',
    badge: 'Nuevo',
    description: 'El pueblo azoriano de Santo Antônio de Lisboa: su iglesia, sus casitas coloniales, las ostras frente a la bahía y el atardecer en Sambaqui.',
    cover: 'fl_trapiche',
    stamp: { shape: 'square', color: '#E9C46A', icon: 'sun' },
    name: 'Santo Antônio de Lisboa',
    intro:
      'Bienvenido a Santo Antônio de Lisboa, un pueblo fundado por colonos de las islas Azores hace más de doscientos cincuenta años. Vamos a caminar por sus calles, comer ostras frente a la bahía y terminar con el atardecer. Son unos dos kilómetros. Te voy guiando.',
    outro:
      'Aquí termina el recorrido por Santo Antônio de Lisboa y Sambaqui. Quédate hasta que el sol desaparezca detrás de las montañas del continente. Gracias por caminar conmigo.',
    stops: [
      { id: 'fl_necessidades', optional: false, guide: 'Primera parada: la iglesia blanca de Nuestra Señora de las Necesidades. Si no estás ahí, toca Cómo llegar.' },
      { id: 'fl_casario', optional: false, guide: 'Baja hacia la calle de las casitas coloniales, junto al mar.' },
      { id: 'fl_trapiche', optional: false, guide: 'Sigue hasta la orilla, donde están los restaurantes de ostras.' },
      { id: 'fl_sambaqui', optional: false, guide: 'Para terminar, camina hacia el norte por la calle junto al mar, unos veinte minutos, hasta Sambaqui.' },
    ],
  },
  {
    id: 'floripa-norte',
    city: 'floripa',
    category: 'Playas',
    badge: 'Nuevo',
    description: 'En auto o bus: la fortaleza portuguesa de Ponta Grossa, la exclusiva Jurerê Internacional y Canasvieiras, la playa de los argentinos.',
    cover: 'fl_pontagrossa',
    stamp: { shape: 'pill', color: '#264653', icon: 'tower' },
    name: 'Norte: Jurerê y Canasvieiras',
    intro:
      'Bienvenido al norte de la isla, el de las aguas tranquilas y las playas favoritas de argentinos, uruguayos y chilenos. Vamos de una fortaleza del siglo dieciocho a la playa más exclusiva y a la más hispanohablante. Muévete en auto o bus entre las paradas. Te voy guiando.',
    outro:
      'Aquí termina el recorrido por el norte. Desde Canasvieiras salen barcos a las fortalezas de las islas, si quieres más historia. Gracias por viajar conmigo.',
    stops: [
      { id: 'fl_pontagrossa', optional: false, guide: 'Primera parada: la Fortaleza de São José da Ponta Grossa, en la Playa del Fuerte. Si no estás ahí, toca Cómo llegar.' },
      { id: 'fl_jurere', optional: false, guide: 'Sigue hacia el este, unos tres kilómetros, hasta Jurerê Internacional.' },
      { id: 'fl_canasvieiras', optional: false, guide: 'Para terminar, sigue hacia el este, unos cinco kilómetros, hasta Canasvieiras.' },
    ],
  },
  {
    id: 'floripa-1777',
    city: 'floripa',
    category: 'Historias inmersivas',
    badge: 'Historia',
    unit: 'capitulo',
    description: 'En auto. Una armada española de más de cien barcos desembarca en Canasvieiras y conquista la isla sin disparar un tiro. Diecisiete meses españoles.',
    cover: 'fl_es_fortaleza',
    stamp: { shape: 'circle', color: '#AA151B', icon: 'ship' },
    name: 'Florianópolis: la invasión española, 1777',
    intro: intro('el verano de 1777', 'las cartas y crónicas de la época y los historiadores brasileños, portugueses y españoles'),
    outro: outro('La invasión española', 'Seguiste a un ejército desde la playa del desembarco hasta la plaza de la villa conquistada, y viste cómo un tratado en Europa decidió quién se quedaba con esta isla.'),
    stops: [
      { id: 'fl_es_canasvieiras', optional: false, guide: 'Capítulo uno: la playa de Canasvieiras, en el norte de la isla. Esta experiencia se hace en auto o bus. Si no estás ahí, toca Cómo llegar.' },
      { id: 'fl_es_fortaleza', optional: false, guide: 'Capítulo dos. Las defensas. Ve hacia el oeste, unos ocho kilómetros, hasta la Fortaleza de Ponta Grossa.' },
      { id: 'fl_es_santoantonio', optional: false, guide: 'Capítulo tres. La retirada. Ve hacia el sur, unos diez kilómetros, hasta Santo Antônio de Lisboa.' },
      { id: 'fl_es_desterro', optional: false, guide: 'Capítulo cuatro. La villa. Para terminar, ve al centro de la ciudad, a la Praça XV.' },
    ],
  },
  {
    id: 'floripa-1894',
    city: 'floripa',
    category: 'Historias inmersivas',
    badge: 'Historia',
    unit: 'capitulo',
    description: '1893 y 1894: Desterro se convierte en la capital de una rebelión, llegan las represalias, los fusilamientos de Anhatomirim, y la ciudad cambia de nombre.',
    cover: 'fl_fd_palacio',
    stamp: { shape: 'circle', color: '#5E3023', icon: 'cannon' },
    name: 'Florianópolis: de Desterro a Florianópolis, 1894',
    intro: intro('1893', 'los diarios y documentos de la época y los historiadores de la Revolución Federalista'),
    outro: outro('De Desterro a Florianópolis', 'Caminaste de la plaza de la ciudad rebelde al puente que lleva el nombre del gobernador que la rebautizó. Si quieres saber cómo nació el imperio que esta república reemplazó, escucha en Río de Janeiro La corte en el trópico.'),
    continua: [{ tour: 'rio-corte', label: 'Cómo empezó: Río de Janeiro, 1808' }],
    stops: [
      { id: 'fl_fd_praca', optional: false, guide: 'Capítulo uno: la higuera de la Praça XV. Si no estás ahí, toca Cómo llegar.' },
      { id: 'fl_fd_palacio', optional: false, guide: 'Capítulo dos. La rebelión cae. Ve hasta el palacio rosado, en el costado de la plaza.' },
      { id: 'fl_fd_anhatomirim', optional: false, guide: 'Capítulo tres. La isla. Camina una cuadra hacia el mar, hasta la antigua aduana.' },
      { id: 'fl_fd_ponte', optional: false, guide: 'Capítulo cuatro. Un nombre nuevo. Para terminar, camina hacia el oeste, unos quince minutos, hasta el puente Hercílio Luz.' },
    ],
  },
  {
    id: 'floripa-bruxas',
    city: 'floripa',
    category: 'Historias inmersivas',
    badge: 'Historia',
    unit: 'capitulo',
    description: 'En auto. Los colonos de las Azores, la séptima hija, el folclorista Franklin Cascaes y las brujas convertidas en piedra de Itaguaçu.',
    cover: 'fl_az_lagoa',
    stamp: { shape: 'circle', color: '#4A2C6F', icon: 'moon' },
    name: 'Florianópolis: azorianos y brujas de la isla',
    intro: intro('el siglo dieciocho', 'los historiadores de la colonización azoriana y los relatos que recogió el folclorista Franklin Cascaes'),
    outro: outro('Azorianos y brujas de la isla', 'Recorriste los pueblos de los colonos azorianos y las historias que trajeron, las mismas que hoy hacen de Florianópolis la Isla de la Magia.'),
    stops: [
      { id: 'fl_az_llegada', optional: false, guide: 'Capítulo uno: la iglesia de Santo Antônio de Lisboa. Esta experiencia se hace en auto o bus. Si no estás ahí, toca Cómo llegar.' },
      { id: 'fl_az_aldea', optional: false, guide: 'Capítulo dos. Las noches de la aldea. Baja a la calle de las casitas, junto al mar.' },
      { id: 'fl_az_lagoa', optional: false, guide: 'Capítulo tres. El coleccionista de historias. Ve hasta el Centrinho de la Lagoa da Conceição, a unos veinte kilómetros.' },
      { id: 'fl_az_itaguacu', optional: false, guide: 'Capítulo cuatro. La fiesta. Para terminar, cruza al continente por el puente y ve a la playa de Itaguaçu.' },
    ],
  },
];
