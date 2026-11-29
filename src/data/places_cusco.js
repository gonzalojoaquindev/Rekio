// Lugares de Cusco, el Valle Sagrado y Machu Picchu (Perú): catálogo, paradas de recorridos y
// capítulos de las experiencias inmersivas. Coordenadas estimadas: conviene calibrarlas en terreno.
const CU = (o) => ({ city: 'cusco', nameLang: 'es', type: 'historia', radius: 50, ...o });
const MP = (o) => ({ city: 'machupicchu', nameLang: 'es', type: 'historia', radius: 45, ...o });
const BTC = { pen: 130, cash: true, note: 'Con el Boleto Turístico del Cusco integral, válido 10 días para 16 sitios; el parcial de cada circuito cuesta S/ 70. Se compra en Cusco o en la entrada de los sitios, no por internet.' };

export const CUSCO = [
  // ── Centro histórico ──
  CU({
    id: 'cu_plaza',
    photo: ['es:Plaza de Armas del Cusco', 'en:Plaza de Armas, Cusco'],
    name: 'Plaza de Armas',
    jp: 'Huacaypata',
    lat: -13.5167, lng: -71.9787, radius: 70,
    cat: 'historia', tags: ['gratis', 'foto', 'nocturno'],
    mins: 30,
    best: 'De noche, con la catedral iluminada, o temprano con sol',
    short: 'La gran plaza del Cusco, sobre la antigua Huacaypata inca, con la Catedral y la Compañía.',
    story:
      'Estás en la Plaza de Armas del Cusco, el ombligo del mundo. Así se traduce Qosqo, el nombre quechua de la ciudad. ' +
      'En tiempos de los incas, esta plaza era mucho más grande. Se llamaba Huacaypata, y aquí se celebraban las grandes fiestas del imperio, con el Inca sentado en su trono y las momias de los reyes anteriores sacadas en procesión. ' +
      'Los españoles la achicaron y la rodearon de iglesias y casonas con balcones de madera. Pero mira las bases de muchos edificios: siguen siendo muros incas. ' +
      'Estás a tres mil cuatrocientos metros de altura. Camina despacio, toma agua, y si te falta el aire, prueba un mate de coca.',
  }),
  CU({
    id: 'cu_catedral',
    photo: ['es:Catedral del Cusco', 'en:Cusco Cathedral'],
    name: 'Catedral del Cusco',
    jp: 'Catedral Basílica de la Virgen de la Asunción',
    lat: -13.5163, lng: -71.9784,
    cat: 'templos', tags: ['lluvia', 'foto'],
    mins: 60,
    best: 'Por la mañana; adentro no se pueden sacar fotos',
    short: 'La catedral construida sobre el palacio del inca Viracocha, con una Última Cena que incluye un cuy.',
    fee: { pen: 40, cash: true, note: 'Aproximado; no está incluida en el Boleto Turístico. Hay un boleto religioso que incluye otras iglesias.' },
    story:
      'Esta catedral se construyó entre 1560 y 1654, sobre el palacio del inca Viracocha. Muchas de sus piedras se sacaron de Sacsayhuamán. ' +
      'Adentro guarda cientos de pinturas de la Escuela Cusqueña, donde artistas indígenas y mestizos mezclaron el arte europeo con el mundo andino. ' +
      'Busca la Última Cena de Marcos Zapata: en el centro de la mesa, Jesús y los apóstoles comen un cuy, el conejillo de indias que se come en los Andes. ' +
      'Junto a ella está la iglesia del Triunfo, la primera iglesia cristiana del Cusco.',
  }),
  CU({
    id: 'cu_compania',
    photo: ['es:Iglesia de la Compañía de Jesús (Cusco)', 'en:Church of the Society of Jesus, Cusco'],
    name: 'Iglesia de la Compañía de Jesús',
    jp: 'Iglesia de la Compañía',
    lat: -13.5174, lng: -71.9782,
    cat: 'templos', tags: ['foto', 'nocturno'],
    mins: 30,
    best: 'De noche, iluminada, desde el centro de la plaza',
    short: 'La iglesia jesuita barroca, levantada sobre el palacio de Huayna Cápac.',
    story:
      'Esta iglesia barroca, que compite en belleza con la catedral, es de los jesuitas. Se levantó sobre el Amarucancha, el palacio del inca Huayna Cápac, el padre de Atahualpa. ' +
      'Su fachada es tan espléndida que el obispo del Cusco se quejó al papa de que hacía sombra a la catedral. Los jesuitas siguieron adelante. ' +
      'Adentro hay un cuadro famoso: el matrimonio de un capitán español, pariente de san Ignacio de Loyola, con una princesa inca, Beatriz, descendiente de Manco Inca. Dos mundos en un mismo lienzo.',
  }),
  CU({
    id: 'cu_loreto',
    photo: ['es:Calle Loreto (Cusco)', 'en:Cusco'],
    name: 'Calle Loreto',
    jp: 'Intikijllu',
    lat: -13.5180, lng: -71.9777,
    cat: 'historia', tags: ['gratis', 'foto', 'corto'],
    mins: 10,
    best: 'Por la mañana, con luz sobre los muros',
    short: 'Un callejón entre muros incas perfectos, el del Acllahuasi y el del palacio de Huayna Cápac.',
    story:
      'Este callejón estrecho es uno de los mejores lugares para ver muros incas. A un lado, el muro del Amarucancha, el palacio de Huayna Cápac. Al otro, el del Acllahuasi, la casa de las acllas, las mujeres escogidas que servían al Sol y al Inca. ' +
      'Las piedras encajan sin argamasa, tan justas que no entra ni una hoja de papel. Los muros se inclinan un poco hacia adentro, para resistir los terremotos. ' +
      'Hoy, donde vivían las acllas, hay un convento de monjas: el de Santa Catalina.',
  }),
  CU({
    id: 'cu_qorikancha',
    photo: ['es:Coricancha', 'en:Coricancha'],
    name: 'Qorikancha y Santo Domingo',
    jp: 'Qorikancha',
    lat: -13.5203, lng: -71.9752, radius: 60,
    cat: 'templos', tags: ['lluvia', 'foto'],
    mins: 60,
    best: 'Por la mañana; desde el jardín se ve la curva del muro inca',
    short: 'El templo del Sol de los incas, cubierto de oro, sobre el que se construyó el convento de Santo Domingo.',
    fee: { pen: 20, cash: true, note: 'Aproximado; no está incluido en el Boleto Turístico.' },
    story:
      'Este fue el templo más importante del imperio inca: el Qorikancha, el cerco de oro. Estaba dedicado al Sol, a la Luna, a las estrellas, al rayo y al arcoíris. ' +
      'Según los cronistas, sus muros estaban cubiertos de planchas de oro, y en su jardín había plantas, llamas y hasta mazorcas de maíz hechas de oro y plata. ' +
      'Los españoles lo fundieron todo. Y sobre el templo levantaron el convento de Santo Domingo. ' +
      'Pero los terremotos de 1650 y 1950 derribaron la iglesia, y dejaron al descubierto los muros incas, que no se movieron. Mira desde afuera el muro curvo, perfecto, sobre el que se apoya el convento.',
  }),
  CU({
    id: 'cu_12angulos',
    photo: ['es:Piedra de los doce ángulos', 'en:Hatun Rumiyoc'],
    name: 'Piedra de los Doce Ángulos',
    jp: 'Hatun Rumiyoc',
    lat: -13.5161, lng: -71.9764, radius: 40,
    cat: 'historia', tags: ['gratis', 'foto', 'corto'],
    mins: 10,
    best: 'Por la mañana, antes de los grupos',
    short: 'Una piedra inca con doce ángulos perfectamente encajados, en el muro del palacio de Inca Roca.',
    story:
      'En este muro de la calle Hatun Rumiyoc, la calle de la piedra grande, está la piedra más famosa del Cusco. Cuéntale las esquinas: tiene doce ángulos, y cada uno encaja perfectamente con las piedras de alrededor. ' +
      'El muro era del palacio del inca Inca Roca. Hoy sostiene el Palacio Arzobispal y el Museo de Arte Religioso. ' +
      'Nadie sabe exactamente cómo los incas tallaban y encajaban así las piedras, sin herramientas de hierro ni rueda. Probablemente las golpeaban con piedras más duras, y las probaban una y otra vez hasta que calzaban.',
  }),
  CU({
    id: 'cu_sanpedro',
    photo: ['es:Mercado Central de San Pedro', 'en:San Pedro Market'],
    name: 'Mercado de San Pedro',
    jp: 'Mercado Central de San Pedro',
    lat: -13.5216, lng: -71.9830, radius: 60,
    cat: 'comida', tags: ['gratis', 'lluvia'],
    mins: 45,
    best: 'Por la mañana, para un jugo de frutas o un desayuno',
    short: 'El mercado central del Cusco, con jugos, papas de mil colores, panes y comida local.',
    story:
      'Este es el Mercado de San Pedro, el mercado de los cusqueños. El edificio de fierro se atribuye a la escuela de Gustave Eiffel. ' +
      'Recorre los pasillos: hay decenas de tipos de papas y de maíz, frutas de la selva, panes enormes de Oropesa, hierbas medicinales, quesos. ' +
      'Siéntate en uno de los puestos de jugos y pide uno mixto. O prueba un caldo o un chicharrón. Cuida tus cosas: siempre hay mucha gente.',
  }),
  CU({
    id: 'cu_regocijo',
    photo: ['es:Plaza Regocijo', 'en:Cusco'],
    name: 'Plaza Regocijo',
    jp: 'Kusipata',
    lat: -13.5175, lng: -71.9802,
    cat: 'historia', tags: ['gratis', 'corto'],
    mins: 10,
    best: 'De día',
    short: 'La plaza vecina de la Plaza de Armas, la antigua Kusipata, con la casa del Inca Garcilaso.',
    story:
      'Esta plaza se llama Regocijo, y en tiempos incas era la Kusipata, la plaza de la alegría, que formaba con la Plaza de Armas un solo espacio enorme, dividido por un río. ' +
      'En una esquina está la casa natal del Inca Garcilaso de la Vega, hijo de un capitán español y de una princesa inca, que escribió en España los Comentarios Reales, una de las grandes historias de los incas. ' +
      'Hoy alberga el Museo Histórico Regional.',
  }),
  CU({
    id: 'cu_sanfrancisco',
    photo: ['es:Iglesia de San Francisco (Cusco)', 'en:Cusco'],
    name: 'Plaza San Francisco',
    jp: 'Plaza San Francisco',
    lat: -13.5187, lng: -71.9823,
    cat: 'templos', tags: ['gratis', 'corto'],
    mins: 15,
    best: 'De día',
    short: 'Una plaza tranquila con la iglesia y el convento de San Francisco, del siglo XVII.',
    story:
      'Esta es la Plaza San Francisco, con la iglesia y el convento franciscano. El convento guarda una gran colección de pintura cusqueña, y una cripta con huesos dispuestos en figuras. ' +
      'Es un rincón tranquilo, a pocos pasos del bullicio de la Plaza de Armas, con cafés y vendedores de artesanía. ' +
      'Desde aquí, la calle Santa Clara baja hacia el Mercado de San Pedro.',
  }),
  CU({
    id: 'cu_santaana',
    photo: ['es:Iglesia de Santa Ana (Cusco)', 'en:Cusco'],
    name: 'Mirador de Santa Ana',
    jp: 'Iglesia de Santa Ana',
    lat: -13.5146, lng: -71.9851,
    cat: 'miradores', tags: ['gratis', 'foto', 'corto'],
    mins: 15,
    best: 'Al atardecer, con la ciudad a tus pies',
    short: 'Una pequeña iglesia en lo alto del barrio de Santa Ana, con vista al centro y a los cerros.',
    story:
      'Desde lo alto de este barrio, junto a la iglesia de Santa Ana, ves el centro del Cusco: los techos de teja, las torres de la catedral y la Compañía, y los cerros que rodean el valle. ' +
      'Por aquí pasaba el camino inca hacia el noroeste, hacia el Chinchaysuyu, uno de los cuatro suyos o regiones del imperio. ' +
      'Los cerros que ves al norte, como el de Picchu, fueron escenario de batallas cuando la ciudad fue sitiada, más de una vez.',
  }),
  // ── San Blas y San Cristóbal ──
  CU({
    id: 'cu_sanblas',
    photo: ['es:Barrio de San Blas (Cusco)', 'en:San Blas, Cusco'],
    name: 'Plazoleta de San Blas',
    jp: 'Plazoleta de San Blas',
    lat: -13.5141, lng: -71.9744,
    cat: 'barrios', tags: ['gratis', 'foto'],
    mins: 30,
    best: 'Por la tarde, paseando por los talleres',
    short: 'El barrio de los artesanos, de calles empinadas, con una iglesia con un púlpito tallado famoso.',
    story:
      'Este es San Blas, el barrio de los artistas del Cusco. Sus calles empinadas, de piedra, están llenas de talleres de imagineros, pintores, ceramistas y tejedores. ' +
      'La pequeña iglesia de San Blas, de 1563, guarda uno de los púlpitos tallados en madera más hermosos de América. La leyenda dice que lo tallaron en un solo tronco de cedro, y que en lo alto está el cráneo de su autor. ' +
      'Entra a los talleres: muchos artesanos trabajan a la vista.',
  }),
  CU({
    id: 'cu_tandapata',
    photo: ['es:Barrio de San Blas (Cusco)', 'en:San Blas, Cusco'],
    name: 'Calle Tandapata y mirador de San Blas',
    jp: 'Tandapata',
    lat: -13.5136, lng: -71.9752,
    cat: 'miradores', tags: ['gratis', 'foto', 'corto'],
    mins: 15,
    best: 'Al atardecer, con los techos rojos',
    short: 'Una calle de piedra con canal de agua inca y vistas a los tejados del Cusco.',
    story:
      'La calle Tandapata es una de las más bonitas del Cusco: una vereda de piedra, un canal de agua que corre desde tiempos incas, y casas blancas con puertas azules. ' +
      'Desde aquí ves los techos de teja roja del centro, las torres de las iglesias y, en días claros, las montañas nevadas a lo lejos. ' +
      'Mira el canal: los incas construyeron canales como este por toda la ciudad, y muchos todavía funcionan.',
  }),
  CU({
    id: 'cu_sanblasmirador',
    photo: ['es:Barrio de San Blas (Cusco)', 'en:San Blas, Cusco'],
    name: 'Cuesta de San Blas',
    jp: 'Cuesta de San Blas',
    lat: -13.5150, lng: -71.9752,
    cat: 'compras', tags: ['gratis', 'foto'],
    mins: 20,
    best: 'Por la tarde',
    short: 'La cuesta que sube al barrio, con tiendas de artesanía, galerías y cafés.',
    story:
      'Esta cuesta empinada sube desde el centro hasta el barrio de San Blas. Tómala con calma: estás a más de tres mil cuatrocientos metros. ' +
      'Está llena de pequeñas tiendas de artesanía, galerías y cafés. Busca los textiles de alpaca, la cerámica y los retablos, pequeñas cajas de madera con escenas de figuritas de colores. ' +
      'Cuando subas, mira atrás: la vista del centro es preciosa.',
  }),
  CU({
    id: 'cu_sancristobal',
    photo: ['es:Iglesia de San Cristóbal (Cusco)', 'en:Cusco'],
    name: 'Mirador de San Cristóbal',
    jp: 'Iglesia de San Cristóbal',
    lat: -13.5127, lng: -71.9811,
    cat: 'miradores', tags: ['gratis', 'foto', 'corto'],
    mins: 20,
    best: 'Al atardecer o de noche, con la ciudad iluminada',
    short: 'La terraza frente a la iglesia de San Cristóbal, con la mejor vista de la Plaza de Armas.',
    story:
      'Desde la terraza de la iglesia de San Cristóbal tienes una de las mejores vistas del Cusco: la Plaza de Armas abajo, la catedral, la Compañía y el valle entero. ' +
      'Junto a la iglesia hay un muro inca con nichos. Era parte del palacio de Manco Cápac, el primer inca según la leyenda, el que fundó la ciudad. ' +
      'Más arriba, por este mismo camino, se llega a Sacsayhuamán.',
  }),
  // ── Sacsayhuamán y alrededores ──
  CU({
    id: 'cu_sacsayhuaman',
    photo: ['es:Sacsayhuamán', 'en:Sacsayhuamán'],
    name: 'Sacsayhuamán',
    jp: 'Saqsaywaman',
    lat: -13.5094, lng: -71.9817, radius: 120,
    cat: 'historia', tags: ['foto'],
    mins: 90,
    best: 'Por la mañana; abre de 7:00 a 17:30',
    short: 'Las murallas en zigzag con piedras de más de cien toneladas, sobre el Cusco.',
    fee: BTC,
    story:
      'Estas murallas en zigzag son Sacsayhuamán. Algunas de sus piedras pesan más de cien toneladas, y encajan perfectamente, sin argamasa. ' +
      'Para los incas, el Cusco tenía la forma de un puma, y Sacsayhuamán era su cabeza. Los españoles la llamaron fortaleza, pero era sobre todo un gran centro ceremonial, con templos, depósitos y torres. ' +
      'Los españoles usaron sus piedras más pequeñas para construir las iglesias del Cusco. Las grandes no pudieron moverlas. ' +
      'Cada 24 de junio, la explanada frente a los muros es el escenario del Inti Raymi, la fiesta del Sol.',
  }),
  CU({
    id: 'cu_cristoblanco',
    photo: ['es:Cristo Blanco (Cusco)', 'en:Cristo Blanco'],
    name: 'Cristo Blanco',
    jp: 'Cristo Blanco',
    lat: -13.5108, lng: -71.9763, radius: 60,
    cat: 'miradores', tags: ['gratis', 'foto', 'nocturno'],
    mins: 20,
    best: 'Al atardecer',
    short: 'Una estatua de Cristo de 1945 con los brazos abiertos sobre la ciudad, regalo de palestinos refugiados.',
    story:
      'Este Cristo blanco, de ocho metros, mira el Cusco con los brazos abiertos. Lo regalaron en 1945 un grupo de palestinos cristianos que se habían refugiado en la ciudad, en agradecimiento por la acogida. ' +
      'Desde aquí, la vista del valle y de la ciudad es enorme. De noche, la estatua se ilumina y se ve desde toda la ciudad. ' +
      'A pocos pasos están los muros de Sacsayhuamán.',
  }),
  CU({
    id: 'cu_qenqo',
    photo: ['es:Qenqo', 'en:Qenko'],
    name: 'Qenqo',
    jp: 'Q\'enqo',
    lat: -13.5105, lng: -71.9682, radius: 80,
    cat: 'historia', tags: ['foto', 'corto'],
    mins: 30,
    best: 'Por la mañana, con menos gente',
    short: 'Una gran roca tallada por los incas, con canales en zigzag y un altar en una cueva.',
    fee: BTC,
    story:
      'Qenqo significa laberinto, o zigzag. Es una gran roca natural que los incas tallaron por dentro y por fuera, con escalones, nichos y un canal en zigzag. ' +
      'Por ese canal, según se cree, corría chicha o sangre durante las ceremonias, y los sacerdotes leían el futuro según el camino que tomaba el líquido. ' +
      'Entra a la cueva bajo la roca: hay un altar tallado en la piedra, donde probablemente se preparaban momias o se hacían ofrendas a la tierra, la Pachamama.',
  }),
  // ── Valle Sagrado ──
  CU({
    id: 'cu_pisac',
    photo: ['es:Pisac (sitio arqueológico)', 'en:Pisac'],
    name: 'Pisac',
    jp: 'Pisaq',
    lat: -13.4218, lng: -71.8460, radius: 150,
    cat: 'historia', tags: ['foto'],
    mins: 120,
    best: 'Por la mañana; termina en el mercado del pueblo',
    short: 'Un complejo inca en la cima de un cerro, con terrazas de cultivo espectaculares sobre el valle.',
    fee: BTC,
    story:
      'Desde aquí arriba se ve el Valle Sagrado de los incas: el río Urubamba serpenteando entre montañas, y las terrazas de cultivo que bajan por los cerros como escaleras gigantes. ' +
      'Pisac fue probablemente una propiedad del inca Pachacútec, con templos, casas, baños rituales y un gran cementerio en los acantilados. ' +
      'Abajo, en el pueblo, hay un mercado de artesanía, muy animado los domingos.',
  }),
  CU({
    id: 'cu_chinchero',
    photo: ['es:Chinchero', 'en:Chinchero'],
    name: 'Chinchero',
    jp: 'Chinchero',
    lat: -13.3926, lng: -72.0490, radius: 120,
    cat: 'barrios', tags: ['foto'],
    mins: 60,
    best: 'Por la mañana, con las tejedoras trabajando',
    short: 'Un pueblo de tejedoras, con una iglesia colonial sobre un palacio inca, a 3.700 metros.',
    fee: BTC,
    story:
      'Chinchero es un pueblo andino a tres mil setecientos metros, con una iglesia colonial construida sobre el palacio del inca Túpac Yupanqui. ' +
      'Es famoso por sus tejedoras. En los centros textiles, las mujeres te muestran cómo lavan la lana de alpaca con una raíz que hace espuma, cómo la tiñen con plantas, insectos y minerales, y cómo tejen en telares de cintura, como sus abuelas. ' +
      'El rojo intenso se saca de la cochinilla, un insecto que vive en los cactus.',
  }),
  CU({
    id: 'cu_moray',
    photo: ['es:Moray', 'en:Moray (Inca ruin)'],
    name: 'Moray',
    jp: 'Moray',
    lat: -13.3290, lng: -72.1970, radius: 150,
    cat: 'historia', tags: ['foto'],
    mins: 60,
    best: 'A media mañana',
    short: 'Terrazas incas circulares en forma de anfiteatro, que pudieron ser un laboratorio agrícola.',
    fee: BTC,
    story:
      'Estos círculos de terrazas, que bajan como un gran anfiteatro, son Moray. Entre la terraza de arriba y la de abajo hay una diferencia de temperatura de varios grados. ' +
      'Por eso muchos investigadores creen que era un laboratorio agrícola: los incas habrían probado aquí cómo crecían el maíz, la papa y otras plantas en distintos climas. ' +
      'Cerca están las Salineras de Maras: miles de pozas de sal en la ladera de un cerro, que se explotan desde antes de los incas.',
  }),
  CU({
    id: 'cu_ollantaytambo',
    photo: ['es:Ollantaytambo', 'en:Ollantaytambo'],
    name: 'Ollantaytambo',
    jp: 'Ollantaytambo',
    lat: -13.2580, lng: -72.2650, radius: 150,
    cat: 'historia', tags: ['foto'],
    mins: 120,
    best: 'Por la tarde, antes del tren a Machu Picchu',
    short: 'Un pueblo inca todavía habitado, con un gran templo en terrazas donde Manco Inca derrotó a los españoles.',
    fee: BTC,
    story:
      'Ollantaytambo es un pueblo inca que sigue vivo: sus calles, sus canales y muchas de sus casas son del siglo quince. ' +
      'Sobre el pueblo se levantan las terrazas y el templo, con seis enormes bloques de piedra rosada que se trajeron desde una cantera al otro lado del río. ' +
      'En 1537, aquí Manco Inca derrotó a los españoles de Hernando Pizarro, una de las pocas victorias incas de la conquista: desvió el río e inundó la llanura bajo los caballos. ' +
      'Desde aquí sale el tren a Machu Picchu.',
  }),

  // ── Experiencia: Pachacútec y los chancas, 1438 ──
  CU({
    id: 'cu_pa_plaza',
    photo: ['es:Plaza de Armas del Cusco'],
    name: 'Capítulo 1: Los chancas',
    jp: 'Huacaypata',
    lat: -13.5168, lng: -71.9790, radius: 60,
    story:
      'Estás en la Plaza de Armas del Cusco, en el lugar de la antigua Huacaypata, la gran plaza de los incas. Hacia el año 1438. ' +
      'El Cusco todavía no es la capital de un imperio. Es la ciudad de un reino pequeño, el de los incas, rodeado de pueblos rivales. Y el más poderoso de todos es el de los chancas, guerreros del oeste, de las tierras de lo que hoy es Apurímac y Ayacucho. ' +
      'Los chancas avanzan hacia el Cusco con un gran ejército. Quieren conquistar la ciudad. ' +
      'El inca que gobierna, Viracocha, ya es anciano. Y ante la amenaza toma una decisión que los cusqueños nunca olvidarán: abandona la ciudad. Se retira a una fortaleza en el valle, con su heredero, el príncipe Urco, y con buena parte de la nobleza. ' +
      'El Cusco queda casi indefenso. Pero uno de los hijos del Inca se niega a huir. Es un joven llamado Cusi Yupanqui. ' +
      'Esta historia nos llega por los cronistas españoles, que la escucharon de los propios incas un siglo después. Por eso, en ella, la leyenda y la historia van juntas.',
  }),
  CU({
    id: 'cu_pa_piedras',
    photo: ['es:Piedra de los doce ángulos'],
    name: 'Capítulo 2: Los pururaucas',
    jp: 'Hatun Rumiyoc',
    lat: -13.5161, lng: -71.9764, radius: 40,
    story:
      'Estás frente a la piedra de los doce ángulos, en un muro inca. Las piedras son importantes en esta historia. ' +
      'Cusi Yupanqui se queda en el Cusco con un puñado de capitanes leales. Manda pedir ayuda a los pueblos vecinos, pero muchos esperan a ver quién gana antes de elegir un bando. ' +
      'Los chancas atacan la ciudad. Los defensores son pocos. ' +
      'Y entonces, según la leyenda que contaron los incas, ocurre un milagro. Cusi Yupanqui reza al dios Viracocha, el creador. Y las piedras del campo se levantan y se convierten en guerreros. Los llaman pururaucas. Pelean junto a los cusqueños, y los chancas, aterrados, retroceden. ' +
      'Después de la batalla, los pururaucas vuelven a ser piedras. Cusi Yupanqui las hace recoger y llevar a los templos del Cusco, donde se las honra como guerreros sagrados. ' +
      'Los historiadores creen que la ayuda vino, más bien, de pueblos aliados que llegaron a último momento. Pero para los incas, las piedras de esta ciudad estaban vivas.',
  }),
  CU({
    id: 'cu_pa_qorikancha',
    photo: ['es:Coricancha'],
    name: 'Capítulo 3: El que transforma el mundo',
    jp: 'Qorikancha',
    lat: -13.5203, lng: -71.9752, radius: 60,
    story:
      'Estás frente al Qorikancha, el templo del Sol. Antes de Cusi Yupanqui, era un templo más modesto. Él lo convertiría en el más espléndido de los Andes. ' +
      'Los chancas son derrotados en una última gran batalla, en un campo que desde entonces se llama Yahuarpampa: la pampa de la sangre. ' +
      'Cusi Yupanqui vuelve al Cusco como un héroe. Su padre, Viracocha, que había huido, quiere que la corona sea para su hijo Urco. Pero el pueblo y la nobleza ya han elegido. ' +
      'El joven se convierte en el nuevo Inca, y toma un nombre nuevo: Pachacútec. Significa el que transforma el mundo, o el que da vuelta la tierra. ' +
      'Y lo cumple. Reconstruye el Cusco entero, con muros de piedra perfecta. Según la tradición, le da a la ciudad la forma de un puma. Agranda este templo y lo cubre de oro. ' +
      'Y organiza el culto al Sol, Inti, del que los incas dicen descender.',
  }),
  CU({
    id: 'cu_pa_imperio',
    photo: ['es:Plaza de Armas del Cusco'],
    name: 'Capítulo 4: Tawantinsuyu',
    jp: 'Pileta de la Plaza de Armas',
    lat: -13.5166, lng: -71.9787, radius: 50,
    story:
      'Estás junto a la fuente de la Plaza de Armas del Cusco. En lo alto, una estatua dorada recuerda a un inca. Para muchos cusqueños, es Pachacútec. ' +
      'Después de vencer a los chancas, Pachacútec no se detiene. Sus ejércitos salen del Cusco hacia los cuatro rumbos. Conquista el lago Titicaca, la costa, el norte. Su hijo Túpac Yupanqui llegará hasta Quito y hasta el centro de Chile, a orillas del río Maule. ' +
      'En menos de cien años, aquel reino pequeño se convierte en el imperio más grande de América: el Tawantinsuyu, las cuatro regiones unidas. Va del sur de Colombia al centro de Chile. Lo recorren caminos de miles de kilómetros, el Qhapaq Ñan, con puentes colgantes y mensajeros que corren por postas, los chasquis. ' +
      'Y en el centro, el Cusco. El ombligo del mundo. ' +
      'Pachacútec también se hace construir residencias en los lugares más bellos de su reino. Una de ellas está en una montaña sobre el río Urubamba, a ochenta kilómetros de aquí. Hoy la conocemos como Machu Picchu.',
  }),

  // ── Experiencia: Llegan los españoles, 1533 ──
  CU({
    id: 'cu_es_plaza',
    photo: ['es:Plaza de Armas del Cusco'],
    name: 'Capítulo 1: La entrada',
    jp: 'Huacaypata',
    lat: -13.5170, lng: -71.9790, radius: 60,
    story:
      'Estás en la Plaza de Armas del Cusco. 15 de noviembre de 1533. ' +
      'Hace un año, en Cajamarca, un grupo de menos de doscientos españoles al mando de Francisco Pizarro capturó al inca Atahualpa. El imperio venía de una guerra civil feroz entre Atahualpa y su hermano Huáscar. ' +
      'Para recuperar su libertad, Atahualpa prometió llenar una habitación de oro, y dos de plata. Llegaron toneladas de metales preciosos desde todo el imperio, muchas de ellas desde el Cusco. Pero en julio de 1533, los españoles lo ejecutaron igual. ' +
      'Ahora Pizarro llega al Cusco. Lo acompaña un joven príncipe inca, Manco, hermano de Huáscar, que ve en los españoles a aliados contra los generales de Atahualpa. ' +
      'Los españoles entran a esta plaza, la Huacaypata. No pueden creer lo que ven: palacios de piedra perfecta, templos cubiertos de oro, una ciudad más ordenada que muchas de España. ' +
      'Uno de ellos escribió que el Cusco era tan grande y tan hermoso que podría estar en España. ' +
      'Los cusqueños reciben a Manco con fiestas. Creen que vuelve el orden. No saben lo que viene.',
  }),
  CU({
    id: 'cu_es_loreto',
    photo: ['es:Calle Loreto (Cusco)'],
    name: 'Capítulo 2: El reparto',
    jp: 'Calle Loreto',
    lat: -13.5180, lng: -71.9777,
    story:
      'Estás en la calle Loreto, entre dos muros incas: el del palacio de Huayna Cápac y el de la casa de las acllas, las mujeres escogidas. ' +
      'Diciembre de 1533. Manco es coronado Inca. Pero el poder real está en manos de los españoles. ' +
      'Los conquistadores se reparten la ciudad. Cada uno elige un palacio, un solar, una casa. Los palacios de los reyes incas, que guardaban sus momias y sus tesoros, pasan a manos de capitanes españoles. Este palacio de Huayna Cápac, el Amarucancha, le toca a Hernando Pizarro. ' +
      'Las acllas, las mujeres consagradas al Sol, son sacadas de su casa. Muchas son repartidas entre los conquistadores. ' +
      'Los españoles registran cada rincón buscando oro. Saquean las tumbas, los depósitos, los templos. Torturan a nobles para que revelen dónde se esconden los tesoros. ' +
      'El 23 de marzo de 1534, Pizarro funda oficialmente la ciudad española del Cusco. Sobre la ciudad inca, nace otra.',
  }),
  CU({
    id: 'cu_es_qorikancha',
    photo: ['es:Coricancha'],
    name: 'Capítulo 3: El oro del Sol',
    jp: 'Qorikancha',
    lat: -13.5203, lng: -71.9752, radius: 60,
    story:
      'Estás frente al Qorikancha, el cerco de oro, el templo más sagrado de los incas. ' +
      'Los primeros españoles que llegaron al Cusco, enviados por Pizarro meses antes para recoger el rescate de Atahualpa, encontraron este templo intacto. ' +
      'Sus muros estaban cubiertos de planchas de oro. Según los cronistas, arrancaron cientos de ellas con barretas de cobre, y las enviaron a Cajamarca. ' +
      'En el jardín del templo, decían, había un campo de maíz hecho de oro y plata, con sus hojas y mazorcas, y figuras de llamas y pastores de tamaño natural. Todo terminó en los hornos de fundición. Obras de arte de siglos convertidas en lingotes, en pocos días. ' +
      'Casi nada sobrevivió. Por eso hoy es tan difícil imaginar cómo era el arte de los orfebres incas. ' +
      'Después, el templo se entregó a los frailes dominicos. Sobre sus muros levantaron el convento de Santo Domingo. ' +
      'Pero los muros del Sol siguen ahí abajo. Cuando los terremotos derribaron la iglesia, ellos resistieron.',
  }),
  CU({
    id: 'cu_es_catedral',
    photo: ['es:Catedral del Cusco'],
    name: 'Capítulo 4: Dos ciudades',
    jp: 'Catedral del Cusco',
    lat: -13.5163, lng: -71.9784,
    story:
      'Estás frente a la Catedral del Cusco, construida sobre el palacio del inca Viracocha. ' +
      'Así se hizo la ciudad española: sobre la ciudad inca. Las iglesias, sobre los templos. Las casonas, sobre los palacios. Los españoles usaron las piedras de Sacsayhuamán y los muros incas como cimientos. ' +
      'Esta catedral tardó casi un siglo en construirse. La levantaron miles de trabajadores indígenas. ' +
      'Y adentro, los pintores indígenas y mestizos de la Escuela Cusqueña dejaron su huella. Pintaron vírgenes con mantos en forma de montaña, como la Pachamama. Pintaron ángeles con arcabuces. Y en la Última Cena, sobre la mesa de Jesús, pusieron un cuy. ' +
      'La conquista fue violenta: saqueo, enfermedades, trabajo forzado. En pocas décadas murió una gran parte de la población andina. ' +
      'Pero el Cusco no desapareció. Siguió siendo una ciudad quechua, con su lengua, sus fiestas y su memoria. Una ciudad con dos almas, que todavía hoy se ven en cada muro.',
  }),

  // ── Experiencia: El cerco del Cusco, 1536 ──
  CU({
    id: 'cu_ce_plaza',
    photo: ['es:Plaza de Armas del Cusco'],
    name: 'Capítulo 1: La huida de Manco',
    jp: 'Huacaypata',
    lat: -13.5168, lng: -71.9784, radius: 60,
    story:
      'Estás en la Plaza de Armas del Cusco. Abril de 1536. ' +
      'Manco Inca lleva más de dos años como rey de los incas. Pero es un rey sin poder. Los hermanos de Pizarro, Juan y Gonzalo, que gobiernan la ciudad, lo humillan una y otra vez. Le exigen oro, le quitan a su esposa. Cuando intenta escapar, lo encadenan. ' +
      'Manco aprende a callar y a fingir. Cuando llega al Cusco otro de los hermanos, Hernando Pizarro, lo libera y lo trata con más respeto. Manco le promete una estatua de oro de tamaño natural, que dice tener escondida en el valle. Solo tiene que ir a buscarla. ' +
      'El 18 de abril de 1536, Hernando lo deja salir, para hacer unas ceremonias en el valle de Yucay. ' +
      'Manco no vuelve. ' +
      'En el valle lo esperan sus generales. Durante meses han preparado en secreto la rebelión. Llegan guerreros de todo el imperio. Las crónicas hablan de cien mil, doscientos mil, incluso cuatrocientos mil. Nadie lo sabe. ' +
      'En el Cusco quedan ciento noventa españoles, unos ochenta de ellos a caballo, y algunos miles de aliados indígenas. ' +
      'A comienzos de mayo, al amanecer, los españoles miran los cerros que rodean la ciudad. Están cubiertos de guerreros.',
  }),
  CU({
    id: 'cu_ce_triunfo',
    photo: ['es:Iglesia del Triunfo (Cusco)', 'es:Catedral del Cusco'],
    name: 'Capítulo 2: La ciudad en llamas',
    jp: 'Iglesia del Triunfo',
    lat: -13.5164, lng: -71.9779, radius: 40,
    story:
      'Estás junto a la iglesia del Triunfo, al lado de la catedral. Aquí estaba el Suntur Wasi, un edificio inca de techo de paja donde los españoles se refugiaron durante el cerco. ' +
      'Mayo de 1536. Las tropas de Manco ocupan Sacsayhuamán, sobre la ciudad. Abren los canales y inundan los campos, para que los caballos no puedan correr. ' +
      'Y entonces lanzan su arma más terrible. Con hondas, arrojan piedras al rojo vivo, envueltas en algodón encendido, sobre los techos de paja de la ciudad. ' +
      'El Cusco arde. El viento propaga las llamas de techo en techo. Durante días, la ciudad entera es un incendio. Los españoles, asfixiados por el humo, se amontonan aquí, en el Suntur Wasi, y en la plaza. ' +
      'Según las crónicas españolas, el techo de este edificio se prendió fuego varias veces, y otras tantas se apagó solo. Los españoles lo atribuyeron a un milagro: dijeron que la Virgen y el apóstol Santiago habían aparecido para protegerlos. ' +
      'Por eso, cuando todo terminó, en este lugar construyeron una capilla, y la llamaron del Triunfo.',
  }),
  CU({
    id: 'cu_ce_sacsay',
    photo: ['es:Sacsayhuamán'],
    name: 'Capítulo 3: El asalto',
    jp: 'Saqsaywaman',
    lat: -13.5094, lng: -71.9817, radius: 120,
    story:
      'Estás frente a los muros de Sacsayhuamán. Mayo de 1536. Desde aquí, las tropas de Manco Inca dominan la ciudad en llamas. ' +
      'Los españoles comprenden que, si no toman Sacsayhuamán, morirán todos. Deciden atacar. ' +
      'Los dirige Juan Pizarro, el hermano menor de Francisco. Suben con sus jinetes y sus aliados indígenas, rodean los muros y atacan por detrás. ' +
      'La lucha dura días. Los defensores arrojan piedras, flechas, lanzas desde lo alto de las murallas. ' +
      'Juan Pizarro, que tiene una herida en la mandíbula de días anteriores y no puede llevar casco, recibe una pedrada en la cabeza. Muere días después. ' +
      'Pero los españoles, con escaleras, logran entrar en las terrazas. Los incas se refugian en las torres de lo alto. ' +
      'Los españoles y sus aliados acaban tomando Sacsayhuamán. Desde ese momento, el cerco empieza a perder fuerza.',
  }),
  CU({
    id: 'cu_ce_torre',
    photo: ['es:Sacsayhuamán'],
    name: 'Capítulo 4: El último defensor',
    jp: 'Muyuqmarca',
    lat: -13.5085, lng: -71.9825, radius: 80,
    story:
      'Estás en lo alto de Sacsayhuamán, donde estaba Muyuqmarca, una gran torre redonda de la que hoy solo quedan los cimientos circulares. ' +
      'Mayo de 1536. Los españoles han tomado las murallas. En la torre resiste un capitán inca. Las crónicas lo recuerdan con distintos nombres; en el Perú se le conoce como Cahuide. ' +
      'Dicen que defendía la torre él solo, con una maza, golpeando a cualquiera de sus hombres que intentara rendirse. Los españoles, admirados, ordenaron que lo tomaran vivo. ' +
      'Cuando vio que todo estaba perdido, Cahuide se cubrió la cabeza con su manto y se lanzó desde lo alto de la torre. Prefirió morir antes que rendirse. ' +
      'El cerco del Cusco duró casi un año. Manco no logró recuperar su capital. En 1537 se retiró a Ollantaytambo, donde aún venció a los españoles, y después a la selva de Vilcabamba. ' +
      'Allí, los incas resistieron casi cuarenta años más. Hasta que en 1572, el último de ellos, Túpac Amaru Primero, fue capturado y ejecutado en la Plaza de Armas del Cusco.',
  }),

  // ── Experiencia: Túpac Amaru II, 1781 ──
  CU({
    id: 'cu_ta_regocijo',
    photo: ['es:Plaza Regocijo'],
    name: 'Capítulo 1: El curaca de Tungasuca',
    jp: 'Plaza Regocijo',
    lat: -13.5175, lng: -71.9802,
    story:
      'Estás en la Plaza Regocijo, en el centro del Cusco. Año 1780. Han pasado casi dos siglos y medio desde la conquista. ' +
      'El Perú es un virreinato español. Los indígenas pagan tributo, y muchos son obligados a trabajar en las minas de Potosí, en la mita, de donde muchos no vuelven. ' +
      'Y sufren otro abuso: el reparto. Los corregidores, autoridades españolas de cada provincia, los obligan a comprar mercancías inútiles a precios altísimos. Mulas, telas, hasta espejos o navajas de afeitar para hombres sin barba. Quien no puede pagar va a la cárcel. ' +
      'En el pueblo de Tungasuca, al sur del Cusco, vive un hombre llamado José Gabriel Condorcanqui. Es un curaca, un jefe indígena, que comercia con recuas de mulas. Es culto: estudió con los jesuitas en el Cusco, y habla quechua y castellano. Y desciende, por su madre, del último inca, Túpac Amaru Primero. ' +
      'Durante años intenta reclamar por la vía legal. Viaja a Lima, presenta escritos, pide justicia. Nadie lo escucha. ' +
      'Entonces adopta el nombre de su antepasado. Desde ahora será Túpac Amaru Segundo.',
  }),
  CU({
    id: 'cu_ta_rebelion',
    photo: ['es:Iglesia de San Francisco (Cusco)'],
    name: 'Capítulo 2: Micaela',
    jp: 'Plaza San Francisco',
    lat: -13.5187, lng: -71.9823,
    story:
      'Estás en la Plaza San Francisco del Cusco. 4 de noviembre de 1780. Lejos de aquí, en Tinta, al sur, estalla la rebelión. ' +
      'Ese día, Túpac Amaru y sus hombres capturan al corregidor de la provincia, Antonio de Arriaga, uno de los más odiados. Seis días después, frente a una multitud, lo ejecutan en la plaza de Tungasuca. ' +
      'La noticia corre por los Andes. Miles de indígenas, mestizos y hasta algunos criollos se suman a la rebelión. Túpac Amaru proclama el fin de la mita, de los repartos y de los corregidores. ' +
      'A su lado está su esposa, Micaela Bastidas. Es ella quien organiza la retaguardia: recluta hombres, consigue armas y víveres, escribe cartas, da órdenes, castiga a los traidores. Muchos dicen que era más decidida que él. ' +
      'El 18 de noviembre, en Sangarará, los rebeldes derrotan a las tropas enviadas desde el Cusco. ' +
      'Micaela insiste: hay que atacar el Cusco cuanto antes, antes de que lleguen refuerzos desde Lima. ' +
      'Pero Túpac Amaru duda. Pierde semanas recorriendo el sur. Y ese tiempo será decisivo.',
  }),
  CU({
    id: 'cu_ta_cerros',
    photo: ['es:Iglesia de Santa Ana (Cusco)'],
    name: 'Capítulo 3: Frente al Cusco',
    jp: 'Mirador de Santa Ana',
    lat: -13.5146, lng: -71.9851,
    story:
      'Estás en el mirador de Santa Ana, frente a los cerros que rodean el Cusco por el norte y el oeste. Enero de 1781. ' +
      'Túpac Amaru llega por fin con su ejército. Decenas de miles de hombres se instalan en estos cerros, sobre todo en el de Picchu, mirando la ciudad. ' +
      'Pero es tarde. Desde Lima han llegado refuerzos. Y muchos indígenas pelean del lado español, dirigidos por curacas rivales, enemigos de Túpac Amaru. ' +
      'Túpac Amaru no quiere destruir la ciudad. Escribe cartas al cabildo pidiendo que se rinda. No ataca con todas sus fuerzas. ' +
      'Durante días hay combates en estas laderas. Los rebeldes no logran entrar. Y el 10 de enero, Túpac Amaru levanta el cerco y se retira hacia el sur. ' +
      'En marzo, un enorme ejército realista sale en su persecución. En abril de 1781, traicionado por algunos de los suyos, Túpac Amaru es capturado junto con Micaela y sus hijos. ' +
      'Los traen al Cusco encadenados.',
  }),
  CU({
    id: 'cu_ta_plaza',
    photo: ['es:Plaza de Armas del Cusco'],
    name: 'Capítulo 4: El 18 de mayo',
    jp: 'Plaza de Armas',
    lat: -13.5168, lng: -71.9786, radius: 60,
    story:
      'Estás en la Plaza de Armas del Cusco. 18 de mayo de 1781. ' +
      'Las autoridades españolas quieren dar un castigo ejemplar, para que nadie vuelva a rebelarse. La plaza está rodeada de soldados. ' +
      'Primero ejecutan a sus capitanes y familiares. Túpac Amaru es obligado a mirar. Ve morir a su hijo Hipólito. Ve morir a Micaela Bastidas. ' +
      'Después le cortan la lengua. Y atan sus brazos y sus piernas a cuatro caballos, para descuartizarlo. Los caballos tiran en cuatro direcciones. Pero su cuerpo resiste. ' +
      'Al final, el visitador José Antonio de Areche ordena que lo decapiten. ' +
      'Sus restos se reparten por los pueblos que lo apoyaron, para escarmiento. Se prohíben los trajes incas, los retratos de los antiguos reyes y hasta el título de inca. ' +
      'Pero no lo consiguen. Con los años, Túpac Amaru Segundo se convierte en un símbolo de la lucha por la libertad en toda América. Su nombre resonó en las guerras de independencia, cuarenta años después. ' +
      'Y en esta plaza, donde quisieron borrarlo, hoy se lo recuerda.',
  }),
];

export const MACHUPICCHU = [
  // ── Aguas Calientes ──
  MP({
    id: 'mp_plaza',
    photo: ['es:Machu Picchu Pueblo', 'en:Aguas Calientes, Peru'],
    name: 'Plaza Manco Cápac',
    jp: 'Machupicchu Pueblo',
    lat: -13.1546, lng: -72.5253, radius: 60,
    cat: 'barrios', tags: ['gratis', 'nocturno'],
    mins: 20,
    best: 'Al llegar en tren o la noche antes de subir',
    short: 'La plaza de Aguas Calientes, el pueblo al pie de Machu Picchu, con la estatua del inca Pachacútec.',
    story:
      'Bienvenido a Aguas Calientes, que oficialmente se llama Machupicchu Pueblo. Es el pueblo al pie de la montaña, en una garganta estrecha del río Urubamba, rodeado de selva y de paredes de granito. ' +
      'No llegan autos: solo el tren, o a pie por los caminos. Nació a comienzos del siglo veinte como campamento de los trabajadores del ferrocarril. ' +
      'La estatua de la plaza es de Pachacútec, el inca que mandó construir Machu Picchu.',
  }),
  MP({
    id: 'mp_mercado',
    photo: ['es:Machu Picchu Pueblo', 'en:Aguas Calientes, Peru'],
    name: 'Mercado artesanal y estación',
    jp: 'Mercado Artesanal',
    lat: -13.1553, lng: -72.5267, radius: 60,
    cat: 'compras', tags: ['gratis', 'lluvia'],
    mins: 30,
    best: 'Antes de tomar el tren de vuelta',
    short: 'El mercado de artesanía junto a la estación de tren, con tejidos, recuerdos y comida.',
    story:
      'Junto a la estación de tren está el mercado artesanal. Por aquí pasan todos los viajeros, al llegar y al irse. ' +
      'Encontrarás tejidos de alpaca, chompas, gorros chullo, cerámica y réplicas de piezas incas. Regatea con amabilidad. ' +
      'Las vías del tren cruzan el pueblo por el medio, entre restaurantes y hoteles. Es una de las imágenes más curiosas de Aguas Calientes.',
  }),
  MP({
    id: 'mp_rio',
    photo: ['es:Río Urubamba', 'en:Urubamba River'],
    name: 'Río Vilcanota',
    jp: 'Río Vilcanota',
    lat: -13.1555, lng: -72.5238, radius: 60,
    cat: 'parques', tags: ['gratis', 'foto', 'corto'],
    mins: 10,
    best: 'Por la mañana, con la niebla en los cerros',
    short: 'El río sagrado que rodea la montaña de Machu Picchu, rugiendo entre las rocas.',
    story:
      'Escucha el río. Es el Vilcanota, que aquí también se llama Urubamba. Para los incas era un río sagrado, el reflejo en la tierra de la Vía Láctea, el gran río del cielo. ' +
      'Nace en las alturas del sur del Cusco, cruza el Valle Sagrado, y aquí, al pie de Machu Picchu, se estrecha y ruge entre enormes rocas de granito. Después baja a la selva amazónica. ' +
      'El río casi rodea la montaña de Machu Picchu. Por eso la ciudadela era tan difícil de encontrar.',
  }),
  MP({
    id: 'mp_buses',
    photo: ['es:Carretera Hiram Bingham', 'en:Machu Picchu'],
    name: 'Paradero de buses a Machu Picchu',
    jp: 'Paradero de buses Consettur',
    lat: -13.1550, lng: -72.5228, radius: 50,
    cat: 'atracciones', tags: ['corto'],
    mins: 10,
    best: 'Temprano: la fila empieza antes del amanecer',
    short: 'De aquí salen los buses que suben por la carretera Hiram Bingham hasta la entrada de la ciudadela.',
    story:
      'De aquí salen los buses que suben a Machu Picchu. El camino, de unos ocho kilómetros, sube en zigzag por la montaña: la carretera Hiram Bingham, que lleva el nombre del explorador estadounidense que dio a conocer la ciudadela al mundo en 1911. ' +
      'El viaje dura unos treinta minutos. También se puede subir a pie, por una escalera inca empinada: alrededor de hora y media. ' +
      'Lleva tu pasaporte y tu boleto con la hora de ingreso: sin ellos no te dejan entrar.',
  }),
  MP({
    id: 'mp_termales',
    photo: ['es:Machu Picchu Pueblo', 'en:Aguas Calientes, Peru'],
    name: 'Baños termales',
    jp: 'Baños Termales',
    lat: -13.1510, lng: -72.5195, radius: 60,
    cat: 'atracciones', tags: ['nocturno'],
    slot: 'tarde',
    mins: 60,
    best: 'Por la tarde, después de bajar de Machu Picchu',
    short: 'Las aguas termales que dieron nombre al pueblo, ideales para descansar después de la visita.',
    story:
      'Estas son las aguas calientes que dieron nombre al pueblo. Brotan de la montaña a unos cuarenta grados, y se recogen en piscinas al aire libre. ' +
      'Son el lugar perfecto para descansar las piernas después de subir y bajar las escaleras de Machu Picchu. ' +
      'Lleva traje de baño y sandalias. Al atardecer, con la selva alrededor, el lugar tiene algo mágico.',
  }),
  MP({
    id: 'mp_museo',
    photo: ['es:Museo de Sitio Manuel Chávez Ballón', 'en:Machu Picchu'],
    name: 'Museo de Sitio Manuel Chávez Ballón',
    jp: 'Museo de Sitio Manuel Chávez Ballón',
    lat: -13.1660, lng: -72.5375, radius: 80,
    cat: 'museos', tags: ['lluvia'],
    mins: 60,
    best: 'Antes o después de la visita, caminando por el río',
    short: 'Un museo junto al río, al pie de la ciudadela, sobre cómo se construyó y vivió Machu Picchu.',
    story:
      'Este pequeño museo, junto al río al pie de la montaña, explica cómo se construyó Machu Picchu, quiénes vivieron allí y cómo se investiga hoy. ' +
      'Lleva el nombre de Manuel Chávez Ballón, un arqueólogo cusqueño que estudió la ciudadela durante décadas. ' +
      'Tiene un pequeño jardín botánico con orquídeas de la zona. Está a unos treinta minutos a pie desde el pueblo, siguiendo el río.',
  }),
  // ── La ciudadela ──
  MP({
    id: 'mp_guardian',
    photo: ['es:Machu Picchu', 'en:Machu Picchu'],
    name: 'Casa del Guardián y la vista clásica',
    jp: 'Casa del Guardián',
    lat: -13.1643, lng: -72.5450, radius: 50,
    cat: 'miradores', tags: ['foto'],
    mins: 20,
    best: 'Temprano, cuando la niebla se levanta',
    short: 'El punto alto desde donde se toma la foto de Machu Picchu con el Huayna Picchu detrás.',
    fee: { pen: 152, cash: false, note: 'Precio general para extranjeros en los circuitos 1, 2 y 3; las rutas con montaña cuestan S/ 200. Desde mayo de 2026 se suma la tasa del SERNANP, de S/ 11. Se compra en tuboleto.cultura.pe, con fecha, hora y circuito; lleva tu pasaporte.' },
    story:
      'Esta es la vista que conoce todo el mundo. Abajo, la ciudadela de Machu Picchu, con sus templos, sus plazas y sus terrazas. Detrás, el pico empinado del Huayna Picchu, la montaña joven. Y alrededor, el río y las montañas cubiertas de selva. ' +
      'La pequeña casa de techo de paja es la del Guardián, desde donde se vigilaba la entrada por el camino inca. ' +
      'Machu Picchu significa montaña vieja. Se construyó hacia mediados del siglo quince, en tiempos del inca Pachacútec, y fue abandonada menos de cien años después. Los españoles nunca llegaron hasta aquí.',
  }),
  MP({
    id: 'mp_terrazas',
    photo: ['es:Machu Picchu', 'en:Machu Picchu'],
    name: 'Terrazas agrícolas',
    jp: 'Andenes',
    lat: -13.1647, lng: -72.5440, radius: 50,
    cat: 'historia', tags: ['foto'],
    mins: 15,
    best: 'Con la luz de la mañana',
    short: 'Los andenes que sostienen la montaña y donde se cultivaba maíz y papa.',
    story:
      'Estas terrazas, los andenes, son la obra más impresionante de Machu Picchu, aunque nadie las mire. Debajo de cada una hay capas de piedras, grava y arena que drenan el agua de la lluvia. ' +
      'Aquí llueve mucho. Sin ese sistema, la montaña se habría deslizado hace siglos. Los arqueólogos calculan que más de la mitad del trabajo de construcción de Machu Picchu está bajo tierra. ' +
      'En las terrazas se cultivaba maíz, papa y coca. Y por toda la ciudad corre un canal de agua, desde un manantial de la montaña, que alimenta dieciséis fuentes.',
  }),
  MP({
    id: 'mp_templosol',
    photo: ['es:Templo del Sol (Machu Picchu)', 'en:Temple of the Sun, Machu Picchu'],
    name: 'Templo del Sol',
    jp: 'Torreón',
    lat: -13.1632, lng: -72.5452, radius: 35,
    cat: 'templos', tags: ['foto'],
    mins: 15,
    best: 'Por la mañana',
    short: 'Una torre curva de piedra perfecta, alineada con el sol del solsticio de invierno.',
    story:
      'Esta torre curva, construida sobre una gran roca, es el Templo del Sol, también llamado Torreón. Es uno de los muros más perfectos de Machu Picchu. ' +
      'Una de sus ventanas está alineada con la salida del sol en el solsticio de junio, el día más corto del año en el hemisferio sur. Esa mañana, un rayo de luz entra por la ventana y cae sobre la roca del centro. ' +
      'Debajo de la roca hay una cueva tallada, que Bingham llamó la Tumba Real. Probablemente fue un lugar de ofrendas, o de culto a los antepasados.',
  }),
  MP({
    id: 'mp_tresventanas',
    photo: ['es:Templo de las Tres Ventanas', 'en:Temple of the Three Windows'],
    name: 'Plaza Sagrada y Templo de las Tres Ventanas',
    jp: 'Templo de las Tres Ventanas',
    lat: -13.1629, lng: -72.5460, radius: 35,
    cat: 'templos', tags: ['foto'],
    mins: 15,
    best: 'Con sol de mañana entrando por las ventanas',
    short: 'La plaza ceremonial, con el Templo Principal y el templo de las tres ventanas que miran al este.',
    story:
      'Esta es la Plaza Sagrada, el corazón religioso de Machu Picchu. A un lado, el Templo Principal, con enormes bloques de piedra. Al otro, el Templo de las Tres Ventanas, que miran hacia el este, hacia la salida del sol. ' +
      'Para los incas, el origen de su pueblo estaba ligado a tres ventanas o cuevas, en un cerro llamado Tamputoco, de donde salieron los primeros incas según la leyenda. ' +
      'Los grandes bloques del Templo Principal se han hundido un poco con los siglos: la tierra de debajo ha cedido.',
  }),
  MP({
    id: 'mp_intihuatana',
    photo: ['es:Intihuatana (Machu Picchu)', 'en:Intihuatana, Machu Picchu'],
    name: 'Intihuatana',
    jp: 'Intiwatana',
    lat: -13.1624, lng: -72.5467, radius: 35,
    cat: 'templos', tags: ['foto'],
    mins: 10,
    best: 'A media mañana',
    short: 'Una roca tallada en lo alto de una pirámide de terrazas, que pudo servir para observar el sol.',
    story:
      'En lo alto de esta colina hay una roca tallada con un pilar en el centro: el Intihuatana, que en quechua significa el lugar donde se amarra el sol. ' +
      'Probablemente servía para observar el movimiento del sol a lo largo del año, y marcar las fechas de siembra y de las fiestas. Sus ángulos apuntan a montañas sagradas del horizonte. ' +
      'Los españoles destruyeron casi todos los intihuatanas que encontraron, porque los consideraban idolatría. Este se salvó porque nunca lo encontraron. No lo toques: está protegido.',
  }),
  MP({
    id: 'mp_rocasagrada',
    photo: ['es:Roca Sagrada (Machu Picchu)', 'en:Machu Picchu'],
    name: 'Roca Sagrada',
    jp: 'Roca Sagrada',
    lat: -13.1614, lng: -72.5455, radius: 35,
    cat: 'templos', tags: ['foto'],
    mins: 10,
    best: 'Al final del recorrido',
    short: 'Una gran roca plana tallada que imita la forma de la montaña que tiene detrás.',
    story:
      'Esta gran roca plana, en el extremo norte de la ciudadela, es la Roca Sagrada. Fíjate en su forma: imita el perfil de la montaña que tiene detrás. ' +
      'Los incas creían que las montañas, los apus, eran seres vivos y protectores. Tallaban rocas para reflejarlos y les hacían ofrendas. ' +
      'Desde aquí sale el sendero hacia el Huayna Picchu, la montaña empinada que domina la ciudadela.',
  }),
  MP({
    id: 'mp_condor',
    photo: ['es:Templo del Cóndor', 'en:Temple of the Condor'],
    name: 'Templo del Cóndor',
    jp: 'Templo del Cóndor',
    lat: -13.1639, lng: -72.5443, radius: 35,
    cat: 'templos', tags: ['foto'],
    mins: 15,
    best: 'Al final del recorrido',
    short: 'Rocas naturales que forman las alas de un cóndor, con su cabeza tallada en el suelo.',
    story:
      'Mira el suelo: una piedra tallada forma la cabeza y el cuello blanco de un cóndor. Y detrás, dos grandes rocas naturales se abren como sus alas. ' +
      'El cóndor era para los incas el mensajero entre el mundo de los vivos y el de arriba, el Hanan Pacha. ' +
      'Debajo de las rocas hay cuevas y nichos. Algunos creyeron que era una prisión. Lo más probable es que fuera un lugar de culto.',
  }),

  // ── Experiencia: Bingham, 1911 ──
  MP({
    id: 'mp_bi_rio',
    photo: ['es:Río Urubamba'],
    name: 'Capítulo 1: El hombre de Yale',
    jp: 'Río Vilcanota',
    lat: -13.1555, lng: -72.5238, radius: 60,
    story:
      'Estás junto al río Vilcanota, en Aguas Calientes. Julio de 1911. Aquí no hay pueblo, ni tren, ni hoteles. Solo selva, el río y unos pocos campesinos. ' +
      'Por el camino del valle llega una expedición de la Universidad de Yale. La dirige Hiram Bingham, un profesor estadounidense de treinta y cinco años. No es arqueólogo: es historiador, aventurero, ambicioso. ' +
      'Busca Vilcabamba, la última capital de los incas rebeldes, donde Manco Inca y sus hijos resistieron a los españoles. ' +
      'El 23 de julio, la expedición acampa en una pampa junto al río, Mandor. Allí vive un campesino, Melchor Arteaga, que arrienda esas tierras. ' +
      'Bingham le pregunta por ruinas. Arteaga le dice que sí, que hay ruinas muy buenas en la montaña de enfrente. La llaman Machu Picchu. ' +
      'Bingham le ofrece un sol de plata si lo lleva. ' +
      'A la mañana siguiente llueve. Sus compañeros prefieren quedarse en el campamento. Bingham sale con Arteaga y con un sargento de la policía peruana, Carrasco, que hace de intérprete.',
  }),
  MP({
    id: 'mp_bi_terrazas',
    photo: ['es:Machu Picchu'],
    name: 'Capítulo 2: Los que ya estaban',
    jp: 'Andenes',
    lat: -13.1647, lng: -72.5440, radius: 50,
    story:
      'Estás sobre las terrazas de Machu Picchu. 24 de julio de 1911, a mediodía. ' +
      'Bingham, Arteaga y el sargento Carrasco cruzan el río por un puente precario de troncos. Bingham dirá después que lo cruzó a gatas. Suben por una ladera empinada, entre la maleza, bajo la llovizna. ' +
      'Arriba no encuentran una ciudad perdida. Encuentran una choza, y dos familias de campesinos, los Richarte y los Álvarez. Viven aquí. Cultivan estas terrazas incas, limpian algunas, siembran maíz y papas. Beben agua de los canales incas, que siguen funcionando. ' +
      'Les ofrecen agua fresca y papas cocidas. ' +
      'Arteaga se queda conversando con ellos. Y un niño de unos once años, Pablito Richarte, es quien guía a Bingham por las ruinas. ' +
      'Machu Picchu nunca estuvo perdida. Los campesinos de la zona la conocían. Lo que nadie había hecho era contárselo al mundo.',
  }),
  MP({
    id: 'mp_bi_ventanas',
    photo: ['es:Templo de las Tres Ventanas'],
    name: 'Capítulo 3: Lizárraga, 1902',
    jp: 'Templo de las Tres Ventanas',
    lat: -13.1629, lng: -72.5460, radius: 35,
    story:
      'Estás en la Plaza Sagrada, frente al Templo de las Tres Ventanas. 24 de julio de 1911. ' +
      'Pablito lleva a Bingham entre muros cubiertos de musgo y de árboles. Y Bingham, a medida que avanza, se va quedando sin palabras. Templos de piedra perfecta, escaleras, fuentes, plazas. Escribe en su libreta que es increíble. ' +
      'Pero en una pared de este templo encuentra algo que no esperaba. Una inscripción, escrita con carbón: un nombre, Lizárraga, y una fecha, 1902. ' +
      'Agustín Lizárraga era un campesino cusqueño que arrendaba tierras en la zona. Había llegado aquí nueve años antes, el 14 de julio de 1902, con otros tres cusqueños. Y dejó su firma en el muro, como en un libro de visitas. ' +
      'Bingham lo anota en su diario. Pero en los libros que publicará después, Lizárraga quedará relegado a una nota. ' +
      'Y años más tarde, la inscripción desaparecerá del muro. ' +
      'Antes que Lizárraga, otros también llegaron, como un empresario alemán, Augusto Berns, hacia 1870. Pero ninguno lo contó al mundo como lo haría Bingham.',
  }),
  MP({
    id: 'mp_bi_salida',
    photo: ['es:Machu Picchu'],
    name: 'Capítulo 4: La ciudad del mundo',
    jp: 'Casa del Guardián',
    lat: -13.1643, lng: -72.5450, radius: 50,
    story:
      'Estás junto a la Casa del Guardián, frente a la vista más famosa de Machu Picchu. Esta foto, en blanco y negro, la tomó por primera vez Hiram Bingham. ' +
      'Bingham vuelve en 1912 y en 1915 con expediciones de Yale y de la National Geographic Society. Sus hombres cortan la selva, limpian los muros, excavan tumbas. ' +
      'En abril de 1913, la revista National Geographic dedica un número entero a Machu Picchu, con sus fotografías. El mundo entero descubre la ciudad de los incas. ' +
      'Pero las expediciones también se llevan miles de objetos: cerámicas, huesos, metales. Se embarcan a Estados Unidos, con un permiso del gobierno peruano para estudiarlos y devolverlos. ' +
      'No vuelven. Durante casi un siglo, Perú los reclamó. Recién en 2011, cien años después, Yale aceptó devolverlos. Hoy están en el Cusco. ' +
      'Bingham creyó hasta su muerte que Machu Picchu era Vilcabamba. Se equivocaba: la verdadera capital rebelde estaba en Espíritu Pampa, en la selva, y él mismo la había visitado sin reconocerla. Pero le dio al mundo esta imagen. ' +
      'Y los Richarte, los Álvarez, Arteaga y Lizárraga, que ya conocían el camino, hoy también tienen su lugar en esta historia.',
  }),

  // ── Experiencia: un día en 1450 ──
  MP({
    id: 'mp_di_llegada',
    photo: ['es:Machu Picchu'],
    name: 'Capítulo 1: La llegada del Inca',
    jp: 'Casa del Guardián',
    lat: -13.1645, lng: -72.5448, radius: 50,
    story:
      'Estás en lo alto de Machu Picchu, junto a la Casa del Guardián, donde llegaba el camino inca. Imagina esta ciudad hacia el año 1450. ' +
      'Machu Picchu no es una ciudad como el Cusco. Es una llaqta, una residencia real del inca Pachacútec, el que transformó el mundo. Un palacio de descanso y de culto, en uno de los lugares más sagrados de su reino, entre montañas que los incas veneran como dioses. ' +
      'Hoy llega el Inca. Desde el Cusco ha viajado varios días por el Qhapaq Ñan, el camino real, en una litera llevada por hombres de un pueblo escogido, con su corte, sus esposas, sus sacerdotes. ' +
      'En la puerta del sol, en lo alto del paso, la comitiva se detiene. Abajo aparece la ciudad: muros recién construidos, techos de paja nuevos, terrazas verdes de maíz. ' +
      'Aquí, el guardián vigila el camino. Nadie entra sin permiso. ' +
      'Suenan las caracolas, los pututus. La ciudad entera sale a recibir a su señor.',
  }),
  MP({
    id: 'mp_di_vida',
    photo: ['es:Machu Picchu'],
    name: 'Capítulo 2: Los que hacían vivir la ciudad',
    jp: 'Andenes',
    lat: -13.1647, lng: -72.5440, radius: 50,
    story:
      'Estás sobre las terrazas de Machu Picchu. Mira hacia la ciudad, y piensa en quién vivía aquí. ' +
      'Cuando el Inca no está, Machu Picchu no queda vacía. Viven aquí, según los investigadores, unas setecientas cincuenta personas. Pocos son nobles. La mayoría son servidores, los yanaconas, traídos de distintas regiones del imperio. ' +
      'Los arqueólogos lo saben por sus huesos. El análisis de los esqueletos enterrados en las cuevas alrededor de la ciudad muestra que venían de lugares muy distintos: de la costa, del altiplano, de la selva, de lejos. ' +
      'Cultivan estas terrazas, tejen la ropa fina del Inca, preparan la chicha, cuidan los templos, cargan piedras. ' +
      'Los canteros tallan el granito de la propia montaña. Por toda la ciudad corre un canal que trae agua desde un manantial, y la reparte en dieciséis fuentes, una tras otra, ladera abajo. La primera fuente, la más pura, está junto a la residencia del Inca. ' +
      'Hoy hay fiesta. Llegó el Inca.',
  }),
  MP({
    id: 'mp_di_sol',
    photo: ['es:Templo del Sol (Machu Picchu)'],
    name: 'Capítulo 3: El sol del solsticio',
    jp: 'Torreón',
    lat: -13.1632, lng: -72.5452, radius: 35,
    story:
      'Estás frente al Templo del Sol, la torre curva de Machu Picchu. Junio, el mes del Inti Raymi, la gran fiesta del Sol. ' +
      'Es la madrugada del solsticio de invierno, el día más corto del año. El sol está en su punto más lejano, y los sacerdotes temen que no vuelva. Hay que ayudarlo, hacerle ofrendas. ' +
      'Dentro de esta torre, los sacerdotes esperan en silencio, mirando una ventana orientada hacia el noreste. ' +
      'Y entonces, sobre las montañas, aparece el primer rayo de sol. Entra por la ventana y cae exactamente sobre la roca tallada del centro del templo. ' +
      'El Sol ha regresado. Comienza un nuevo ciclo. ' +
      'Suenan los tambores y las flautas. El Inca, hijo del Sol, ofrece chicha en vasos de oro. Se queman ofrendas de hojas de coca y de maíz. ' +
      'Así funcionaba Machu Picchu: como un gran calendario de piedra, donde cada templo, cada ventana y cada roca seguían el movimiento del cielo.',
  }),
  MP({
    id: 'mp_di_fin',
    photo: ['es:Intihuatana (Machu Picchu)'],
    name: 'Capítulo 4: El silencio',
    jp: 'Intihuatana',
    lat: -13.1624, lng: -72.5467, radius: 35,
    story:
      'Estás junto al Intihuatana, la roca donde se amarra el sol, en lo alto de Machu Picchu. ' +
      'Pachacútec muere hacia 1471. Sus descendientes, su panaca, siguen cuidando la ciudad en su nombre. Pero Machu Picchu nunca vuelve a ser tan importante. ' +
      'Menos de cien años después de construida, la ciudad se vacía. ' +
      'Nadie sabe exactamente por qué. Quizá por la guerra civil entre Atahualpa y Huáscar. Quizá por la llegada de los españoles al Cusco, en 1533, que deshizo la organización del imperio que mantenía viva esta ciudad. Quizá por las epidemias de viruela, que llegaron antes que los propios españoles. ' +
      'Los servidores vuelven a sus pueblos. Los techos de paja se pudren. La selva avanza sobre las terrazas. ' +
      'Los españoles nunca llegan hasta aquí. Por eso, a diferencia del Cusco, aquí no hay iglesias sobre los templos. Y por eso esta roca sigue intacta. ' +
      'Durante casi cuatro siglos, Machu Picchu duerme bajo los árboles, conocida solo por algunos campesinos del valle. ' +
      'Cierra los ojos un momento. Escucha el viento entre las piedras. Es el mismo que escuchó Pachacútec.',
  }),
];
