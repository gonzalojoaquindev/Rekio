// Recorridos y experiencias de Madrid. Mismo formato que TOURS en tours.js.
const intro = (cuando, fuentes) =>
  `Bienvenido a Madrid. Esta es una historia real en cuatro capítulos, y cada uno empieza al llegar a su lugar. Los hechos vienen de ${fuentes}; donde no coinciden, te lo diré. Las escenas y los sonidos son recreaciones. Ponte los audífonos y viajemos a ${cuando}.`;

export const TOURS_MADRID = [
  {
    id: 'madrid-austrias',
    city: 'madrid',
    category: 'Historia',
    badge: 'Popular',
    description: 'El Madrid de los reyes: la Puerta del Sol, la Plaza Mayor, el Mercado de San Miguel, la muralla árabe, la catedral y el Palacio Real.',
    cover: 'md_mayor',
    stamp: { shape: 'circle', color: '#B0352B', icon: 'crown' },
    name: 'Madrid de los Austrias',
    intro:
      'Bienvenido a Madrid. Vamos a recorrer el Madrid más antiguo, el de los reyes de la casa de Austria, desde la Puerta del Sol hasta el Palacio Real. Son unos dos kilómetros a pie. Te voy guiando.',
    outro:
      'Aquí termina el recorrido por el Madrid de los Austrias. Caminaste del kilómetro cero de España a la fortaleza donde nació la ciudad. Gracias por caminar conmigo.',
    stops: [
      { id: 'md_sol', optional: false, guide: 'Primera parada: la Puerta del Sol, frente al edificio del reloj. Si no estás ahí, toca Cómo llegar.' },
      { id: 'md_mayor', optional: false, guide: 'Toma la calle Mayor hacia el oeste y entra a la Plaza Mayor por cualquiera de sus arcos, a la izquierda.' },
      { id: 'md_sanmiguel', optional: true, guide: 'Sal por el arco del lado oeste de la plaza. El mercado de hierro y vidrio está justo ahí.' },
      { id: 'md_villa', optional: false, guide: 'Vuelve a la calle Mayor y sigue hacia el oeste unos doscientos metros. La placita a tu izquierda es la Plaza de la Villa.' },
      { id: 'md_muralla', optional: false, guide: 'Sigue la calle Mayor hasta el final y baja por la Cuesta de la Vega, a la izquierda de la catedral. Ahí están los muros de piedra de la muralla.' },
      { id: 'md_almudena', optional: false, guide: 'Vuelve a subir y rodea la catedral hasta su fachada principal, frente al palacio.' },
      { id: 'md_palacio', optional: false, guide: 'Cruza la gran explanada: frente a ti está el Palacio Real.' },
      { id: 'md_oriente', optional: false, guide: 'Para terminar, rodea el palacio por la derecha hasta los jardines con estatuas de reyes: la Plaza de Oriente.' },
    ],
  },
  {
    id: 'madrid-arte',
    city: 'madrid',
    category: 'Museos y parques',
    badge: 'Popular',
    description: 'Cibeles, la Puerta de Alcalá, el Retiro y su Palacio de Cristal, y los tres grandes museos: el Prado, el Thyssen y el Reina Sofía.',
    cover: 'md_retiro',
    stamp: { shape: 'pill', color: '#2E6B4F', icon: 'frame' },
    name: 'Paseo del Arte y El Retiro',
    intro:
      'Bienvenido al Paseo del Arte, el paisaje de la luz, Patrimonio de la Humanidad. Vamos de la fuente de Cibeles al Retiro, el gran parque de Madrid, y bajamos por los tres museos más importantes de la ciudad. Son unos cuatro kilómetros. Te voy guiando.',
    outro:
      'Aquí termina el Paseo del Arte. Del jardín de los reyes al Guernica, recorriste ocho siglos de pintura y la historia de una ciudad. Gracias por caminar conmigo.',
    stops: [
      { id: 'md_cibeles', optional: false, guide: 'Primera parada: la fuente de Cibeles, frente al gran palacio blanco. Si no estás ahí, toca Cómo llegar.' },
      { id: 'md_alcala', optional: false, guide: 'Sube por la calle de Alcalá hacia el este, unos cuatrocientos metros, hasta el gran arco en medio de la plaza.' },
      { id: 'md_retiro', optional: false, guide: 'Entra al Retiro por la puerta junto a la Puerta de Alcalá y camina hacia el gran estanque con el monumento de columnas.' },
      { id: 'md_cristal', optional: false, guide: 'Bordea el estanque por la izquierda y sigue los letreros al Palacio de Cristal, unos cuatrocientos metros al sur.' },
      { id: 'md_prado', optional: false, guide: 'Sal del parque hacia el oeste, por la puerta de Felipe Cuarto, y baja hasta el gran edificio de columnas: el Museo del Prado.' },
      { id: 'md_thyssen', optional: true, guide: 'Si quieres ver el Thyssen, camina hacia el norte por el Paseo del Prado hasta la fuente de Neptuno. El museo está al otro lado.' },
      { id: 'md_reinasofia', optional: false, guide: 'Para terminar, baja por el Paseo del Prado hacia el sur, hasta la estación de Atocha. El Reina Sofía es el edificio con torres de cristal a la derecha.' },
    ],
  },
  {
    id: 'madrid-letras',
    city: 'madrid',
    category: 'Literatura',
    badge: 'Nuevo',
    description: 'El barrio de Cervantes y Lope de Vega: la plaza de los teatros, la imprenta del Quijote, la tumba de Cervantes y los leones del Congreso.',
    cover: 'md_santaana',
    stamp: { shape: 'hex', color: '#7A5B2E', icon: 'quill' },
    name: 'Barrio de las Letras',
    intro:
      'Bienvenido al Barrio de las Letras, donde vivieron Cervantes, Lope de Vega, Quevedo y Góngora. Fíjate en el suelo de sus calles: hay frases de sus obras escritas en bronce. Es un recorrido corto, de poco más de un kilómetro. Te voy guiando.',
    outro:
      'Aquí termina el recorrido por el Barrio de las Letras. Pasaste por las casas, los teatros y la tumba de los escritores que crearon el Siglo de Oro. Gracias por caminar conmigo.',
    stops: [
      { id: 'md_santaana', optional: false, guide: 'Primera parada: la Plaza de Santa Ana, frente al Teatro Español. Si no estás ahí, toca Cómo llegar.' },
      { id: 'md_imprenta', optional: true, guide: 'Baja hacia el sur por la calle del León hasta la calle de Atocha. En el número 87 estaba la imprenta del Quijote.' },
      { id: 'md_casa_cervantes', optional: false, guide: 'Ve por la calle del León hasta la esquina con la calle de Cervantes. Busca la placa con el retrato.' },
      { id: 'md_lope', optional: false, guide: 'Sigue por la calle de Cervantes unos cien metros. La casa de Lope de Vega está a la derecha, en el número 11.' },
      { id: 'md_trinitarias', optional: false, guide: 'Baja hasta la calle de Lope de Vega y dobla a la izquierda. El convento de ladrillo es el de las Trinitarias.' },
      { id: 'md_congreso', optional: false, guide: 'Para terminar, sube por la calle del Duque de Medinaceli hasta la Carrera de San Jerónimo. El edificio de los leones es el Congreso.' },
    ],
  },
  {
    id: 'madrid-noche',
    city: 'madrid',
    category: 'De noche',
    badge: 'Nuevo',
    description: 'La Gran Vía encendida, el primer rascacielos de Europa, la plaza de los cines y los bares de Chueca y Malasaña.',
    cover: 'md_granvia',
    stamp: { shape: 'pill', color: '#23305E', icon: 'moon' },
    name: 'Gran Vía y Malasaña de noche',
    intro:
      'Buenas noches, Madrid. Vamos a recorrer la Gran Vía con sus luces, sus teatros y sus rascacielos de los años veinte, y terminaremos en los barrios de la noche madrileña, Chueca y Malasaña. Son unos dos kilómetros y medio. Te voy guiando.',
    outro:
      'Aquí termina el recorrido. Ahora ya estás en Malasaña, el barrio de la Movida: el resto de la noche es tuyo. Gracias por caminar conmigo.',
    stops: [
      { id: 'md_granvia', optional: false, guide: 'Primera parada: el comienzo de la Gran Vía, frente al edificio de la cúpula dorada. Si no estás ahí, toca Cómo llegar.' },
      { id: 'md_chueca', optional: true, guide: 'Si quieres pasar por Chueca, sube por la calle de Hortaleza o de las Infantas hacia el norte, unos cuatrocientos metros, hasta la plaza.' },
      { id: 'md_telefonica', optional: false, guide: 'Vuelve a la Gran Vía y camina hacia el oeste. El rascacielos de piedra con un reloj es el edificio Telefónica.' },
      { id: 'md_callao', optional: false, guide: 'Sigue por la Gran Vía unos trescientos metros, hasta la plaza de los cines y las pantallas.' },
      { id: 'md_dosmayo', optional: false, guide: 'Para terminar, sube hacia el norte por la calle de Fuencarral, o las callecitas a su izquierda, unos quince minutos, hasta la plaza con un arco de ladrillo en Malasaña.' },
    ],
  },
  {
    id: 'madrid-dosdemayo',
    city: 'madrid',
    category: 'Historias inmersivas',
    badge: 'Historia',
    unit: 'capitulo',
    description: '2 de mayo de 1808: Madrid se levanta contra Napoleón. Del palacio a la Puerta del Sol, el cuartel de Monteleón y los fusilamientos que pintó Goya.',
    cover: 'md_dm_sol',
    stamp: { shape: 'circle', color: '#8B2323', icon: 'cannon' },
    name: 'Madrid: el Dos de Mayo de 1808',
    intro: intro('la primavera de 1808', 'los testigos de la época, los partes militares y los cuadros de Goya'),
    outro:
      'Así termina El Dos de Mayo. Caminaste del palacio donde empezó el levantamiento al cementerio donde descansan sus víctimas, y a pocos pasos, Goya, que lo pintó. Cada lugar tiene una historia. El pasado te habla. Gracias por caminar conmigo.',
    stops: [
      { id: 'md_dm_palacio', optional: false, guide: 'Capítulo uno: la explanada frente al Palacio Real, del lado de la catedral. Si no estás ahí, toca Cómo llegar.' },
      { id: 'md_dm_sol', optional: false, guide: 'Capítulo dos. La rebelión se extiende por la ciudad. Síguela: toma la calle Mayor hacia el este hasta la Puerta del Sol, poco más de un kilómetro.' },
      { id: 'md_dm_monteleon', optional: false, guide: 'Capítulo tres. En el norte de la ciudad, dos capitanes desobedecen. Sube por la calle de Fuencarral hasta Malasaña, unos quince minutos a pie, o toma el metro hasta Tribunal. Busca la plaza con el arco de ladrillo.' },
      { id: 'md_dm_florida', optional: false, guide: 'Capítulo cuatro. La noche de los fusilamientos. Está a unos cuarenta minutos a pie: lo mejor es tomar el metro en Tribunal, línea 10, hasta Príncipe Pío, y caminar diez minutos por el Paseo de la Florida hasta la ermita.' },
    ],
  },
  {
    id: 'madrid-cervantes',
    city: 'madrid',
    category: 'Historias inmersivas',
    badge: 'Historia',
    unit: 'capitulo',
    description: 'Madrid, 1605–1616: el Quijote sale de la imprenta, Lope de Vega reina en los teatros y Cervantes, viejo y pobre, escribe hasta el último día.',
    cover: 'md_cv_corral',
    stamp: { shape: 'circle', color: '#5E4A2B', icon: 'quill' },
    name: 'Madrid: el Madrid de Cervantes',
    intro: intro('el Madrid de 1604', 'las obras y cartas de los propios escritores y los documentos de la época'),
    outro:
      'Así termina El Madrid de Cervantes. En un kilómetro caminaste por la vida de dos genios que se odiaban y vivían a pocos metros. Cada lugar tiene una historia. El pasado te habla. Gracias por caminar conmigo.',
    stops: [
      { id: 'md_cv_imprenta', optional: false, guide: 'Capítulo uno: la calle de Atocha, número 87. Si no estás ahí, toca Cómo llegar.' },
      { id: 'md_cv_corral', optional: false, guide: 'Capítulo dos. Todo Madrid habla del Quijote, pero el rey del teatro es otro. Camina hacia el norte unos cuatrocientos metros, por la calle del León, hasta la Plaza de Santa Ana.' },
      { id: 'md_cv_lope', optional: false, guide: 'Capítulo tres. La rivalidad se vuelve guerra. Camina hacia el este por la calle del Prado, dobla a la derecha en la del León y a la izquierda en la de Cervantes, hasta el número 11.' },
      { id: 'md_cv_trinitarias', optional: false, guide: 'Capítulo cuatro. Abril de 1616. Baja hasta la calle de Lope de Vega y busca el convento de ladrillo.' },
    ],
  },
  {
    id: 'madrid-alcazar',
    city: 'madrid',
    category: 'Historias inmersivas',
    badge: 'Historia',
    unit: 'capitulo',
    description: 'Nochebuena de 1734: arde el Alcázar de los reyes con Las Meninas dentro. Mil años de historia, de la fortaleza musulmana al Palacio Real.',
    cover: 'md_al_armeria',
    stamp: { shape: 'circle', color: '#B4441B', icon: 'flame' },
    name: 'Madrid: el incendio del Alcázar',
    intro: intro('la historia del castillo de los reyes', 'las crónicas de la corte y los inventarios de las pinturas'),
    outro:
      'Así termina El incendio del Alcázar. Del muro musulmán al palacio de piedra, recorriste mil años en un solo lugar. Cada lugar tiene una historia. El pasado te habla. Gracias por caminar conmigo.',
    stops: [
      { id: 'md_al_muralla', optional: false, guide: 'Capítulo uno: la muralla árabe, en la Cuesta de la Vega, junto a la catedral. Si no estás ahí, toca Cómo llegar.' },
      { id: 'md_al_armeria', optional: false, guide: 'Capítulo dos. El castillo de los Austrias. Sube la cuesta hasta la gran explanada entre la catedral y el palacio.' },
      { id: 'md_al_fuego', optional: false, guide: 'Capítulo tres. La noche del fuego. Rodea el palacio por la derecha hasta los jardines de la Plaza de Oriente.' },
      { id: 'md_al_palacio', optional: false, guide: 'Capítulo cuatro. De las cenizas, un palacio. Sigue hacia el norte, por la calle Bailén, hasta los jardines de Sabatini.' },
    ],
  },
  {
    id: 'madrid-1936',
    city: 'madrid',
    category: 'Historias inmersivas',
    badge: 'Historia',
    unit: 'capitulo',
    description: 'Madrid en la Guerra Civil, 1936–1939: el Cuartel de la Montaña, el frente en el Parque del Oeste, la Gran Vía bajo las bombas y el final de la guerra.',
    cover: 'md_gc_telefonica',
    stamp: { shape: 'circle', color: '#4A4F57', icon: 'tower' },
    name: 'Madrid: la defensa de Madrid, 1936',
    intro:
      'Bienvenido a Madrid. Esta es una historia real en cuatro capítulos: la ciudad durante la Guerra Civil española. Fue una guerra entre españoles, con crímenes en los dos bandos, y todavía despierta emociones fuertes. Aquí la contamos desde los hechos, con fuentes de historiadores de distintas miradas. Las escenas y los sonidos son recreaciones. Ponte los audífonos y viajemos al verano de 1936.',
    outro:
      'Así termina La defensa de Madrid. Caminaste por los lugares donde una ciudad resistió casi tres años, y donde se recuerda lo que costó. Cada lugar tiene una historia. El pasado te habla. Gracias por caminar conmigo.',
    stops: [
      { id: 'md_gc_montana', optional: false, guide: 'Capítulo uno: el parque del Templo de Debod, junto a la Plaza de España. Si no estás ahí, toca Cómo llegar.' },
      { id: 'md_gc_frente', optional: false, guide: 'Capítulo dos. En noviembre, la guerra llega a las puertas de la ciudad. Camina hacia el norte, por el Paseo del Pintor Rosales, hasta el Parque del Oeste.' },
      { id: 'md_gc_telefonica', optional: false, guide: 'Capítulo tres. La ciudad sitiada. Baja hasta la Plaza de España y sigue por la Gran Vía hasta el rascacielos de Telefónica, unos veinte minutos a pie.' },
      { id: 'md_gc_sol', optional: false, guide: 'Capítulo cuatro. El final. Baja por la calle de la Montera hasta la Puerta del Sol, frente al edificio del reloj.' },
    ],
  },
];
