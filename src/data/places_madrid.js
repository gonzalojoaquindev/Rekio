// Lugares de Madrid: catálogo «Todo Madrid», paradas de recorridos y capítulos de las experiencias
// inmersivas. Precios y horarios revisados en nov. 2026 (esmadrid.com y webs de cada museo).
// Los capítulos (md_*_N) no tienen categoría: solo se escuchan dentro de su experiencia.
const M = (o) => ({ city: 'madrid', nameLang: 'es', type: 'historia', radius: 50, ...o });

export const MADRID = [
  // ── Madrid de los Austrias ──
  M({
    id: 'md_sol',
    photo: ['es:Puerta del Sol', 'en:Puerta del Sol'],
    name: 'Puerta del Sol',
    jp: 'Puerta del Sol',
    lat: 40.41669, lng: -3.70358, radius: 70,
    cat: 'historia', tags: ['gratis', 'foto', 'nocturno'],
    mins: 20,
    best: 'Cualquier hora; en Nochevieja aquí se comen las doce uvas',
    short: 'El centro de Madrid y de España: el kilómetro cero, el reloj de las uvas y el Oso y el Madroño.',
    story:
      'Estás en la Puerta del Sol, el corazón de Madrid. Aquí hubo una puerta de la muralla medieval, que quizás tenía un sol pintado, porque miraba al este. ' +
      'Frente al edificio de ladrillo rojo con el reloj, busca en el suelo una placa: es el Kilómetro Cero, el punto desde donde se miden las carreteras de España. Ese edificio, la Real Casa de Correos, es del siglo dieciocho y hoy es la sede del gobierno de la Comunidad de Madrid. ' +
      'Su reloj es el más famoso del país: cada 31 de diciembre, millones de españoles comen una uva con cada una de sus doce campanadas, mirándolo por televisión. ' +
      'Y en un costado está la estatua del oso comiendo frutos de un madroño, el símbolo de la ciudad, que aparece en su escudo desde la Edad Media. ' +
      'Esta plaza ha visto de todo. Aquí combatió el pueblo de Madrid contra las tropas de Napoleón el 2 de mayo de 1808, y aquí se proclamó la Segunda República en 1931.',
  }),
  M({
    id: 'md_mayor',
    photo: ['es:Plaza Mayor de Madrid', 'en:Plaza Mayor, Madrid'],
    name: 'Plaza Mayor',
    jp: 'Plaza Mayor',
    lat: 40.41553, lng: -3.70742, radius: 60,
    cat: 'historia', tags: ['gratis', 'foto', 'nocturno'],
    mins: 20,
    best: 'Temprano por la mañana, vacía; en diciembre tiene mercado de Navidad',
    short: 'La gran plaza porticada del siglo XVII, escenario de fiestas, corridas, coronaciones y autos de fe.',
    story:
      'Estás en la Plaza Mayor, el gran salón al aire libre de Madrid. Aquí había una explanada a las afueras de la ciudad medieval, la plaza del Arrabal, donde se hacía el mercado. En 1619, bajo Felipe Tercero, se terminó esta plaza cerrada, con sus casas de cinco pisos y sus soportales. La estatua a caballo del centro es él. ' +
      'Durante siglos fue el gran escenario de la ciudad. Aquí se celebraban corridas de toros, canonizaciones de santos, proclamaciones de reyes y también autos de fe de la Inquisición, en los que se leían las condenas de los acusados ante miles de espectadores. Los vecinos alquilaban sus balcones como palcos. ' +
      'La plaza se quemó tres veces; la forma que ves es de la reconstrucción del arquitecto Juan de Villanueva, después del incendio de 1790. ' +
      'Fíjate en la Casa de la Panadería, la de las pinturas en la fachada. Y si tienes hambre, pide aquí cerca un bocadillo de calamares, el sándwich más madrileño.',
  }),
  M({
    id: 'md_sanmiguel',
    photo: ['es:Mercado de San Miguel', 'en:Mercado de San Miguel'],
    name: 'Mercado de San Miguel',
    jp: 'Mercado de San Miguel',
    lat: 40.41538, lng: -3.70897, radius: 35,
    cat: 'comida', tags: ['gratis', 'lluvia', 'nocturno', 'corto'],
    mins: 40,
    best: 'A media mañana o a la hora del aperitivo; abre hasta tarde',
    short: 'Un mercado de hierro y vidrio de 1916 convertido en el lugar de tapas más famoso de Madrid.',
    story:
      'Este edificio de hierro y vidrio es el Mercado de San Miguel, inaugurado en 1916 en el lugar donde estaba una iglesia dedicada a ese santo. Es uno de los pocos mercados de hierro que quedan en Madrid, al estilo de los de París. ' +
      'Durante casi un siglo fue el mercado del barrio, con sus puestos de carne, pescado y verduras. En 2009 se renovó y se convirtió en un mercado gastronómico: ahora es una sucesión de barras donde se come de pie, picando de un puesto a otro. ' +
      'Prueba algo típico: jamón ibérico, croquetas, aceitunas aliñadas o un vermut. Es caro para el barrio, pero es la forma más rápida de probar muchas cosas de la cocina española en un solo lugar.',
  }),
  M({
    id: 'md_villa',
    photo: ['es:Plaza de la Villa', 'en:Plaza de la Villa'],
    name: 'Plaza de la Villa',
    jp: 'Plaza de la Villa',
    lat: 40.4153, lng: -3.7105, radius: 35,
    cat: 'historia', tags: ['gratis', 'corto'],
    mins: 10,
    best: 'De paso, por la calle Mayor',
    short: 'Una placita escondida con tres edificios de tres épocas, entre ellos la torre donde, se dice, estuvo preso un rey de Francia.',
    story:
      'Esta pequeña plaza fue durante siglos el centro del gobierno de la ciudad. Fíjate en que reúne tres edificios de tres épocas. ' +
      'La Casa de la Villa, con sus torres de pizarra, es del siglo diecisiete y fue el ayuntamiento de Madrid hasta 2007. ' +
      'La Casa de Cisneros es del siglo dieciséis, con fachada de estilo plateresco. ' +
      'Y la Torre de los Lujanes, de ladrillo y piedra, es del siglo quince, una de las construcciones civiles más antiguas de Madrid. La tradición cuenta que ahí estuvo preso el rey Francisco Primero de Francia, capturado por las tropas de Carlos Quinto en la batalla de Pavía, en 1525. Los historiadores lo dudan: probablemente lo alojaron en el Alcázar. ' +
      'La estatua del centro es Álvaro de Bazán, el almirante que nunca perdió una batalla, uno de los héroes de Lepanto.',
  }),
  M({
    id: 'md_muralla',
    photo: ['es:Muralla árabe de Madrid', 'en:Muslim walls of Madrid'],
    name: 'Muralla árabe',
    jp: 'Muralla de Mayrit',
    lat: 40.4147, lng: -3.7154, radius: 40,
    cat: 'historia', tags: ['gratis', 'corto'],
    mins: 10,
    best: 'Bajando por la Cuesta de la Vega, junto a la catedral',
    short: 'El trozo más grande que queda de la muralla del siglo IX: aquí nació Madrid, como una fortaleza musulmana.',
    story:
      'Estos muros de piedra son lo más antiguo que se conserva de Madrid. Son un trozo de la muralla de Mayrit, la fortaleza que fundó en el siglo noveno el emir Mohamed Primero de Córdoba, para vigilar el paso hacia Toledo. ' +
      'El nombre de la ciudad probablemente viene de ahí: Mayrit, que significa lugar de abundantes cauces de agua, o arroyos. ' +
      'En 1085, el rey Alfonso Sexto de Castilla tomó la ciudad. Durante siglos fue un pueblo sin importancia, hasta que en 1561 Felipe Segundo trasladó la corte aquí, y Madrid se convirtió en la capital de un imperio. ' +
      'La fortaleza musulmana creció hasta convertirse en el Alcázar de los reyes, que se quemó en 1734. Sobre sus cenizas está el Palacio Real, aquí al lado.',
  }),
  M({
    id: 'md_almudena',
    photo: ['es:Catedral de Santa María la Real de la Almudena', 'en:Almudena Cathedral'],
    name: 'Catedral de la Almudena',
    jp: 'Catedral de la Almudena',
    lat: 40.41571, lng: -3.71463, radius: 50,
    cat: 'templos', tags: ['gratis', 'lluvia', 'foto'],
    mins: 25,
    best: 'Por la mañana; su fachada mira de frente al Palacio Real',
    short: 'La catedral de Madrid, que tardó más de cien años en terminarse y se consagró en 1993.',
    story:
      'Esta es la catedral de Madrid, y es sorprendentemente nueva. Madrid fue durante siglos la capital de un imperio sin tener catedral: dependía del obispo de Toledo. ' +
      'La primera piedra se puso en 1883, y por falta de dinero, una guerra civil y varios cambios de proyecto, no se terminó hasta 1993, cuando la consagró el papa Juan Pablo Segundo. Por eso mezcla estilos: la fachada es neoclásica, para combinar con el palacio, y el interior es neogótico, con techos de colores modernos. ' +
      'Está dedicada a la Virgen de la Almudena. Cuenta la leyenda que, cuando los cristianos conquistaron la ciudad en 1085, encontraron su imagen escondida en un hueco de la muralla, donde la habían ocultado siglos antes. Almudena viene del árabe y significa la ciudadela.',
  }),
  M({
    id: 'md_palacio',
    photo: ['es:Palacio Real de Madrid', 'en:Royal Palace of Madrid'],
    name: 'Palacio Real',
    jp: 'Palacio Real',
    lat: 40.41795, lng: -3.71431, radius: 80,
    cat: 'historia', tags: ['foto', 'lluvia'],
    mins: 90,
    best: 'Temprano; los latinoamericanos entran gratis en las últimas horas de lunes a jueves',
    short: 'El palacio real más grande de Europa occidental, con más de 3.000 salas. Sigue siendo la residencia oficial del rey.',
    fee: { eur: 18, cash: false, note: 'Aproximado. Gratis para ciudadanos de la Unión Europea e Iberoamérica de lunes a jueves en las dos últimas horas (solo en taquilla). Puede cerrar por actos oficiales.' },
    story:
      'Estás frente al Palacio Real, el palacio real más grande de Europa occidental: tiene más de tres mil salas. Es la residencia oficial del rey de España, aunque la familia real vive en un palacio más pequeño a las afueras, y este se usa para ceremonias. ' +
      'Aquí estuvo el Alcázar, el castillo de los reyes de la dinastía de los Austrias, donde vivió y pintó Velázquez. Se quemó en la Nochebuena de 1734. Felipe Quinto, el primer rey Borbón, mandó construir este palacio de piedra, sin vigas de madera, para que nunca más ardiera. Carlos Tercero se instaló en 1764. ' +
      'Adentro hay frescos de Tiépolo, el salón del trono, una armería con armaduras de Carlos Quinto y una colección única de violines Stradivarius. ' +
      'Un dato práctico: si tienes pasaporte de un país de Iberoamérica, puedes entrar gratis de lunes a jueves en las dos últimas horas del día, en taquilla.',
  }),
  M({
    id: 'md_oriente',
    photo: ['es:Plaza de Oriente', 'en:Plaza de Oriente'],
    name: 'Plaza de Oriente',
    jp: 'Plaza de Oriente',
    lat: 40.4186, lng: -3.712, radius: 60,
    cat: 'parques', tags: ['gratis', 'foto'],
    slot: 'tarde',
    mins: 15,
    best: 'Al atardecer, con el sol sobre la fachada del palacio',
    short: 'Jardines frente al palacio con estatuas de reyes y una estatua ecuestre que fue un desafío de ingeniería para Galileo.',
    story:
      'Esta plaza ajardinada, entre el Palacio Real y el Teatro de la Ópera, la mandó hacer José Bonaparte, el hermano de Napoleón que reinó en España entre 1808 y 1813. Para abrirla demolió varias manzanas de casas, y los madrileños, que no lo querían, lo apodaron el rey Plazuelas. ' +
      'La estatua del centro es Felipe Cuarto a caballo, y es una joya de la ingeniería: fue la primera estatua ecuestre del mundo con el caballo levantado solo sobre las patas traseras. Para que no se cayera, se le pidió consejo a Galileo Galilei, que propuso hacer la parte trasera maciza y la delantera hueca. ' +
      'Las estatuas de reyes alrededor de los jardines se hicieron para la cornisa del palacio. Se cuenta que la reina Isabel de Farnesio soñó que se le caían encima, y las mandó bajar.',
  }),
  M({
    id: 'md_debod',
    photo: ['es:Templo de Debod', 'en:Temple of Debod'],
    name: 'Templo de Debod',
    jp: 'Templo de Debod',
    lat: 40.424, lng: -3.7178, radius: 60,
    cat: 'miradores', tags: ['gratis', 'foto'],
    slot: 'tarde',
    mins: 20,
    best: 'Al atardecer, el mejor de Madrid, con el templo reflejado en el agua',
    short: 'Un templo egipcio de más de 2.000 años regalado por Egipto a España, con el atardecer más famoso de Madrid.',
    story:
      'Este templo egipcio tiene más de dos mil doscientos años. Se construyó junto al río Nilo, en el sur de Egipto, dedicado al dios Amón y a la diosa Isis. ' +
      'En los años sesenta, la construcción de la gran presa de Asuán iba a inundarlo, junto con otros monumentos. España ayudó a salvar los templos de Abu Simbel, y en agradecimiento, Egipto le regaló este. Llegó desmontado en más de cien cajas y se reconstruyó piedra por piedra; se inauguró aquí en 1972. ' +
      'Pero el lugar tiene otra historia. Aquí estaba el Cuartel de la Montaña, donde en julio de 1936 comenzó la Guerra Civil en Madrid. ' +
      'Hoy es el mejor lugar de la ciudad para ver el atardecer, con el sol cayendo detrás de la sierra y el templo reflejado en el agua.',
  }),
  M({
    id: 'md_florida',
    photo: ['es:Ermita de San Antonio de la Florida', 'en:San Antonio de la Florida'],
    name: 'San Antonio de la Florida: la capilla de Goya',
    jp: 'Ermita de San Antonio de la Florida',
    lat: 40.4252, lng: -3.7266, radius: 40,
    cat: 'museos', tags: ['gratis', 'lluvia', 'corto'],
    mins: 30,
    best: 'Por la mañana; cierra los lunes',
    short: 'Una pequeña ermita con frescos de Goya en la cúpula, donde está enterrado el pintor. Gratis.',
    story:
      'Esta pequeña ermita guarda uno de los tesoros menos conocidos de Madrid: toda su cúpula la pintó Francisco de Goya en 1798. ' +
      'Representa un milagro de San Antonio de Padua, pero Goya lo llenó de gente común del Madrid de su época: majas, mendigos, niños asomados a una baranda, como si fuera un balcón del barrio. ' +
      'Y aquí está enterrado Goya. Murió en Burdeos, en Francia, en 1828, y sus restos llegaron a Madrid en 1919. Pero hubo una sorpresa: cuando abrieron su tumba, al esqueleto le faltaba la cabeza. Nadie sabe dónde está su cráneo. ' +
      'Justo detrás hay un pequeño cementerio donde están enterrados los madrileños fusilados por los franceses la noche del 3 de mayo de 1808, la escena que Goya pintó en su cuadro más famoso.',
  }),
  // ── Paseo del Arte y El Retiro ──
  M({
    id: 'md_cibeles',
    photo: ['es:Plaza de Cibeles', 'en:Plaza de Cibeles'],
    name: 'Plaza de Cibeles',
    jp: 'Plaza de Cibeles',
    lat: 40.4193, lng: -3.6931, radius: 70,
    cat: 'historia', tags: ['gratis', 'foto', 'nocturno'],
    mins: 15,
    best: 'De noche, con el palacio iluminado',
    short: 'La fuente de la diosa Cibeles, donde el Real Madrid celebra sus títulos, frente al palacio del Ayuntamiento.',
    story:
      'En el centro de esta gran rotonda está la fuente de Cibeles, la diosa de la tierra y la fertilidad, en un carro tirado por dos leones. La diseñó el arquitecto Ventura Rodríguez en tiempos de Carlos Tercero, a finales del siglo dieciocho, como parte del gran paseo que embellecía la entrada a Madrid. ' +
      'Hoy es también un símbolo deportivo: aquí celebra sus títulos el Real Madrid, con la diosa envuelta en una bufanda del equipo. Los del Atlético de Madrid celebran en otra fuente, la de Neptuno, unos metros más abajo. ' +
      'Durante la Guerra Civil, la fuente se cubrió con sacos de arena para protegerla de las bombas. ' +
      'El palacio blanco que parece una catedral era la oficina central de Correos, de 1919. Hoy es el ayuntamiento, y desde su azotea hay un mirador sobre la ciudad.',
  }),
  M({
    id: 'md_alcala',
    photo: ['es:Puerta de Alcalá', 'en:Puerta de Alcalá'],
    name: 'Puerta de Alcalá',
    jp: 'Puerta de Alcalá',
    lat: 40.41998, lng: -3.68876, radius: 50,
    cat: 'historia', tags: ['gratis', 'foto', 'corto'],
    mins: 10,
    best: 'Al atardecer, desde el lado del Retiro',
    short: 'La puerta de Carlos III, más antigua que el Arco del Triunfo de París, y protagonista de una canción famosa.',
    story:
      'Esta es la Puerta de Alcalá, la entrada a Madrid desde el camino de Alcalá de Henares, la ciudad natal de Cervantes. La mandó levantar Carlos Tercero, y se inauguró en 1778. Es el primer arco de triunfo construido en Europa después de la caída del Imperio romano: más antiguo que el de París y que la Puerta de Brandeburgo de Berlín. ' +
      'Fíjate que sus dos fachadas no son iguales. El arquitecto, Francesco Sabatini, le presentó al rey dos diseños, y Carlos Tercero no pudo decidirse: eligió los dos, uno para cada lado. ' +
      'Y si te suena el nombre por una canción, es por Mírala, mírala, de Ana Belén y Víctor Manuel, de 1986.',
  }),
  M({
    id: 'md_retiro',
    photo: ['es:Parque del Buen Retiro', 'en:Buen Retiro Park'],
    name: 'El Retiro y su estanque',
    jp: 'Parque del Buen Retiro',
    lat: 40.4177, lng: -3.6828, radius: 90,
    cat: 'parques', tags: ['gratis', 'foto'],
    mins: 45,
    best: 'El domingo por la mañana, con músicos, titiriteros y botes en el estanque',
    short: 'El gran parque de Madrid, antiguo jardín de los reyes, con botes de remo en el estanque. Patrimonio de la Humanidad.',
    story:
      'Estás en el Retiro, el gran parque de Madrid. Fue el jardín de un palacio que se construyó Felipe Cuarto hacia 1630, el palacio del Buen Retiro, un lugar de descanso y fiestas para la corte. Del palacio queda muy poco, pero el jardín se abrió al público en el siglo diecinueve. ' +
      'Este gran estanque se usaba para espectáculos de la corte: se representaban batallas navales y hasta obras de teatro sobre barcas. Hoy puedes alquilar un bote de remos. El monumento de columnas es de Alfonso Doce, de 1922. ' +
      'Desde 2021, el Retiro y el Paseo del Prado son Patrimonio de la Humanidad, como un paisaje de arte y ciencia. ' +
      'Busca también, al sur del parque, una curiosidad: la estatua del Ángel Caído, que muestra a Lucifer cayendo del cielo. Es uno de los pocos monumentos públicos del mundo dedicados al diablo.',
  }),
  M({
    id: 'md_cristal',
    photo: ['es:Palacio de Cristal (Madrid)', 'en:Palacio de Cristal'],
    name: 'Palacio de Cristal',
    jp: 'Palacio de Cristal',
    lat: 40.4138, lng: -3.6821, radius: 50,
    cat: 'parques', tags: ['gratis', 'foto'],
    mins: 20,
    best: 'Por la mañana, con la luz entrando por el vidrio',
    short: 'Un palacio de hierro y vidrio de 1887, en medio del Retiro, construido para mostrar plantas de las Filipinas.',
    story:
      'Este palacio de hierro y vidrio se construyó en 1887 para la Exposición General de las Islas Filipinas, que entonces eran colonia española. Era un gran invernadero para mostrar plantas tropicales, y en el lago de enfrente se exhibieron, de forma vergonzosa para hoy, personas traídas de las islas. ' +
      'Su arquitecto, Ricardo Velázquez Bosco, se inspiró en el Crystal Palace de Londres. ' +
      'Hoy es una sala de exposiciones de arte contemporáneo del Museo Reina Sofía, y la entrada es gratis. Con el sol de la mañana, el edificio entero brilla sobre el lago, con sus patos y sus cipreses de los pantanos.',
  }),
  M({
    id: 'md_prado',
    photo: ['es:Museo del Prado', 'en:Museo del Prado'],
    name: 'Museo del Prado',
    jp: 'Museo Nacional del Prado',
    lat: 40.41378, lng: -3.69213, radius: 70,
    cat: 'museos', tags: ['lluvia'],
    mins: 180,
    best: 'Al abrir, a las 10:00, o gratis en las dos últimas horas (con fila)',
    short: 'Uno de los grandes museos del mundo: Velázquez, Goya, El Greco, El Bosco, Tiziano y Rubens.',
    fee: { eur: 15, cash: false, note: 'Gratis de lunes a sábado de 18:00 a 20:00, y domingos y festivos de 17:00 a 19:00. Gratis siempre para menores de 18 y estudiantes de 18 a 25.' },
    story:
      'Estás frente al Museo del Prado, una de las mejores pinacotecas del mundo. El edificio lo diseñó Juan de Villanueva en tiempos de Carlos Tercero para ser un museo de ciencias naturales, pero se inauguró en 1819 como museo de pintura, con la colección de los reyes de España. ' +
      'La estatua de la entrada es Velázquez. Adentro está su obra maestra, Las Meninas: la infanta Margarita con sus damas, y el propio pintor mirándote mientras pinta a los reyes, que aparecen reflejados en un espejo. Es decir, tú estás donde estaban ellos. ' +
      'No te pierdas a Goya: El 3 de mayo de 1808, con los fusilamientos de los madrileños, y sus pinturas negras, que pintó en las paredes de su casa al final de su vida, como Saturno devorando a su hijo. ' +
      'Y El jardín de las delicias, de El Bosco, un tríptico lleno de figuras extrañas que te puede tomar media hora mirar.',
  }),
  M({
    id: 'md_thyssen',
    photo: ['es:Museo Nacional Thyssen-Bornemisza', 'en:Thyssen-Bornemisza Museum'],
    name: 'Museo Thyssen-Bornemisza',
    jp: 'Museo Nacional Thyssen-Bornemisza',
    lat: 40.41608, lng: -3.69485, radius: 50,
    cat: 'museos', tags: ['lluvia'],
    mins: 120,
    best: 'Los lunes de 12:00 a 16:00 la colección es gratis',
    short: 'Ocho siglos de pintura europea en un palacio, de los primitivos italianos a Van Gogh, Hopper y Lichtenstein.',
    fee: { eur: 14, cash: false, note: 'Gratis los lunes de 12:00 a 16:00 (colección permanente, solo en taquilla).' },
    story:
      'Este palacio del siglo dieciocho guarda la colección que reunieron, a lo largo de setenta años, dos generaciones de una familia de industriales, los barones Thyssen-Bornemisza. ' +
      'Era una de las colecciones privadas más importantes del mundo, y en 1993 España la compró, gracias en buena parte a Carmen Cervera, esposa del barón Hans Heinrich. ' +
      'Su gran virtud es que completa al Prado: aquí están los estilos que el Prado casi no tiene, como el impresionismo, las vanguardias y el arte estadounidense. Puedes recorrer en orden toda la historia de la pintura occidental, desde el siglo trece hasta el arte pop. Busca el Retrato de Giovanna Tornabuoni, de Ghirlandaio, y la Habitación de hotel, de Edward Hopper.',
  }),
  M({
    id: 'md_reinasofia',
    photo: ['es:Museo Nacional Centro de Arte Reina Sofía', 'en:Museo Reina Sofía'],
    name: 'Museo Reina Sofía y el Guernica',
    jp: 'Museo Nacional Centro de Arte Reina Sofía',
    lat: 40.40798, lng: -3.69443, radius: 60,
    cat: 'museos', tags: ['lluvia'],
    mins: 120,
    best: 'Gratis desde las 19:00 (cerrado los martes)',
    short: 'El museo del arte moderno español, en un antiguo hospital, con el Guernica de Picasso.',
    fee: { eur: 12, cash: false, note: 'Gratis lunes y de miércoles a sábado de 19:00 a 21:00, y domingos de 12:30 a 14:30 (también hay que sacar entrada). Cerrado los martes.' },
    story:
      'Este edificio enorme fue el Hospital General de Madrid, del siglo dieciocho. Hoy es el Museo Reina Sofía, el museo de arte moderno y contemporáneo de España, con Dalí, Miró y Picasso. ' +
      'Y aquí está el Guernica. Picasso lo pintó en 1937, en París, después de que aviones alemanes de la Legión Cóndor, aliados del bando de Franco, bombardearan la villa vasca de Guernica durante la Guerra Civil. Murieron cientos de civiles. ' +
      'Picasso decidió que el cuadro no entraría en España mientras no hubiera democracia. Pasó más de cuarenta años en el Museo de Arte Moderno de Nueva York, y llegó a Madrid en 1981. ' +
      'Es enorme, casi ocho metros de largo, y solo en blanco, negro y grises. Busca la madre con su hijo muerto, el caballo herido, y la bombilla en forma de ojo. Es la única obra del museo que no se puede fotografiar.',
  }),
  // ── Barrio de las Letras ──
  M({
    id: 'md_santaana',
    photo: ['es:Plaza de Santa Ana (Madrid)', 'en:Plaza de Santa Ana'],
    name: 'Plaza de Santa Ana',
    jp: 'Plaza de Santa Ana',
    lat: 40.4147, lng: -3.7013, radius: 50,
    cat: 'barrios', tags: ['gratis', 'nocturno'],
    slot: 'noche',
    mins: 30,
    best: 'Al anochecer, para tomar una caña en una terraza',
    short: 'La plaza del teatro y las cervecerías, en el corazón del Barrio de las Letras.',
    story:
      'Estás en la plaza de Santa Ana, el corazón del Barrio de las Letras. En el siglo diecisiete, en este barrio vivían los grandes escritores del Siglo de Oro: Cervantes, Lope de Vega, Quevedo, Góngora. Se conocían, se admiraban y se odiaban, y se insultaban en verso. ' +
      'El teatro del fondo es el Teatro Español. En su lugar estaba el Corral del Príncipe, uno de los corrales de comedias de Madrid, donde se estrenaban las obras de Lope y Calderón. Sigue siendo un teatro desde hace más de cuatrocientos años. ' +
      'Las estatuas de la plaza son Calderón de la Barca, el autor de La vida es sueño, y Federico García Lorca, sosteniendo un pájaro. ' +
      'Hoy la plaza es famosa por sus cervecerías y terrazas. Pide una caña, una cerveza chica, y te darán una tapa.',
  }),
  M({
    id: 'md_casa_cervantes',
    photo: ['es:Miguel de Cervantes'],
    name: 'Donde murió Cervantes',
    jp: 'Calle de León con Cervantes',
    lat: 40.4143, lng: -3.6992, radius: 30,
    cat: 'historia', tags: ['gratis', 'corto'],
    mins: 5,
    best: 'De paso; busca la placa en la esquina',
    short: 'Una placa en una esquina marca la casa donde murió el autor del Quijote, en 1616.',
    story:
      'Busca en la esquina una placa de piedra con un retrato. Aquí estaba la casa donde murió Miguel de Cervantes, el 22 de abril de 1616. La casa original se demolió en el siglo diecinueve. ' +
      'Cervantes vivió una vida de novela: fue soldado y quedó con la mano izquierda inútil en la batalla de Lepanto, pasó cinco años cautivo de piratas en Argel, fue recaudador de impuestos y estuvo preso. Y ya mayor y pobre, publicó en 1605 Don Quijote de la Mancha, el libro que cambió la literatura. ' +
      'Hay una ironía en este barrio: Cervantes murió en la calle que hoy se llama de Cervantes, pero la casa de Lope de Vega, su gran rival, está en esa misma calle, y la tumba de Cervantes está en la calle de Lope de Vega.',
  }),
  M({
    id: 'md_lope',
    photo: ['es:Casa Museo de Lope de Vega', 'en:Lope de Vega House Museum'],
    name: 'Casa Museo de Lope de Vega',
    jp: 'Casa Museo Lope de Vega',
    lat: 40.4144, lng: -3.6978, radius: 30,
    cat: 'museos', tags: ['gratis', 'lluvia'],
    mins: 45,
    best: 'Con visita guiada gratuita, reservando antes; cierra los lunes',
    short: 'La casa donde vivió y murió Lope de Vega, el escritor más famoso de su tiempo, tal como era en el siglo XVII.',
    story:
      'En esta casa vivió Lope de Vega desde 1610 hasta su muerte, en 1635. Era el escritor más famoso de España: escribió cientos de obras de teatro, tantas que Cervantes lo llamó monstruo de naturaleza. Se decía que algunas las escribía en un solo día. ' +
      'Su vida fue tan agitada como su teatro: tuvo muchos amores, varios hijos fuera del matrimonio, fue soldado en la Armada Invencible, y al final de su vida se hizo sacerdote, sin dejar del todo los amores. ' +
      'La casa se reconstruyó con muebles de la época, siguiendo el inventario de sus bienes. Se ve su estudio, el oratorio, el dormitorio y un pequeño jardín con un pozo y un naranjo, como el que él cultivaba. ' +
      'La visita es guiada y gratuita, pero conviene reservar.',
  }),
  M({
    id: 'md_trinitarias',
    photo: ['es:Convento de las Trinitarias Descalzas de San Ildefonso', 'en:Convent of the Barefoot Trinitarians'],
    name: 'Convento de las Trinitarias: la tumba de Cervantes',
    jp: 'Convento de las Trinitarias Descalzas',
    lat: 40.4134, lng: -3.6969, radius: 30,
    cat: 'templos', tags: ['gratis', 'corto'],
    mins: 10,
    best: 'De paso; la iglesia abre solo a ciertas horas',
    short: 'Un convento de clausura donde está enterrado Cervantes, cuyos restos se identificaron en 2015.',
    story:
      'Detrás de estos muros de ladrillo vive todavía una comunidad de monjas de clausura, y aquí está enterrado Miguel de Cervantes. ' +
      'Cervantes pidió que lo enterraran aquí, en el convento de la orden de los trinitarios, la misma orden que, siglos antes, pagó su rescate cuando estaba cautivo en Argel. ' +
      'Pero durante casi cuatrocientos años, nadie supo dónde estaban sus huesos: el convento se reconstruyó y los restos se mezclaron con otros. En 2015, un equipo de forenses encontró en la cripta fragmentos que, según los documentos, pertenecen a Cervantes y a su esposa, aunque mezclados con los de otras personas. ' +
      'Otro detalle: en este convento fue monja Marcela, la hija de Lope de Vega, el gran rival de Cervantes.',
  }),
  M({
    id: 'md_congreso',
    photo: ['es:Palacio de las Cortes', 'en:Palacio de las Cortes'],
    name: 'Congreso de los Diputados',
    jp: 'Congreso de los Diputados',
    lat: 40.4163, lng: -3.6969, radius: 40,
    cat: 'historia', tags: ['gratis', 'corto'],
    mins: 10,
    best: 'De paso, por la Carrera de San Jerónimo',
    short: 'El parlamento de España, custodiado por dos leones hechos con el bronce de cañones enemigos.',
    story:
      'Este edificio de columnas es el Congreso de los Diputados, el parlamento de España, inaugurado en 1850. ' +
      'Los dos leones de bronce de la escalinata se fundieron con cañones tomados al enemigo en la guerra de África de 1860. Los madrileños les pusieron nombre: Daoíz y Velarde, como los dos capitanes héroes del 2 de mayo de 1808. ' +
      'Adentro, en el techo del salón de sesiones, todavía se ven los agujeros de las balas del 23 de febrero de 1981, cuando un grupo de guardias civiles armados, al mando del teniente coronel Antonio Tejero, irrumpió en plena sesión para dar un golpe de Estado. El golpe fracasó esa misma noche, y la democracia española salió fortalecida.',
  }),
  M({
    id: 'md_imprenta',
    photo: ['es:Don Quijote de la Mancha'],
    name: 'La imprenta del Quijote',
    jp: 'Calle de Atocha 87',
    lat: 40.4127, lng: -3.6999, radius: 30,
    cat: 'historia', tags: ['gratis', 'corto'],
    mins: 5,
    best: 'De paso, por la calle de Atocha',
    short: 'El edificio donde se imprimió la primera edición del Quijote, en 1604.',
    story:
      'En este edificio de la calle de Atocha estaba la imprenta de Juan de la Cuesta, y aquí, a fines de 1604, se imprimió la primera edición de El ingenioso hidalgo don Quijote de la Mancha. Salió a la venta en enero de 1605. ' +
      'Fue un éxito inmediato: ese mismo año aparecieron otras ediciones, algunas piratas, y el libro llegó a América en los barcos de la flota de Indias. ' +
      'Cervantes, sin embargo, no se hizo rico: había vendido sus derechos al librero. Diez años después, en 1615, salió de esta misma imprenta la segunda parte.',
  }),
  // ── Gran Vía, Malasaña y más ──
  M({
    id: 'md_granvia',
    photo: ['es:Edificio Metrópolis', 'en:Metropolis Building'],
    name: 'Gran Vía y el edificio Metrópolis',
    jp: 'Gran Vía',
    lat: 40.41888, lng: -3.69775, radius: 60,
    cat: 'barrios', tags: ['gratis', 'foto', 'nocturno'],
    mins: 20,
    best: 'Al anochecer, con los letreros encendidos',
    short: 'La avenida de los teatros y las luces, que empieza en la cúpula dorada del Metrópolis.',
    story:
      'Aquí empieza la Gran Vía, la avenida más famosa de Madrid. Se abrió entre 1910 y 1929, derribando más de trescientas casas, para unir este punto con el oeste de la ciudad. Fue el Broadway de Madrid: sus edificios imitaban los rascacielos de Nueva York, y se llenó de cines, teatros, cafés y tiendas. ' +
      'El edificio de la cúpula negra y dorada es el Metrópolis, de 1911, construido para una compañía de seguros. La estatua alada de arriba es una Victoria. ' +
      'Un dato curioso: la zarzuela La Gran Vía, de 1886, se estrenó cuando la avenida todavía era solo un proyecto, y se burlaba de lo que tardaba en hacerse.',
  }),
  M({
    id: 'md_telefonica',
    photo: ['es:Edificio Telefónica', 'en:Telefónica Building'],
    name: 'Edificio Telefónica',
    jp: 'Edificio Telefónica',
    lat: 40.4203, lng: -3.7018, radius: 40,
    cat: 'historia', tags: ['gratis', 'corto'],
    mins: 10,
    best: 'De paso; a veces tiene exposiciones gratis',
    short: 'El primer rascacielos de Europa, de 1929, que fue blanco de los cañones durante la Guerra Civil.',
    story:
      'Este edificio de 89 metros fue, al inaugurarse en 1929, uno de los primeros rascacielos de Europa, construido para la Compañía Telefónica con diseño de un arquitecto estadounidense. ' +
      'Durante la Guerra Civil, cuando Madrid estuvo sitiada, fue el edificio más alto de la ciudad, y se convirtió en un punto de observación y en la central desde donde los periodistas extranjeros enviaban sus crónicas al mundo. Por eso fue blanco de los cañones del ejército de Franco: recibió decenas de impactos, pero siguió en pie. ' +
      'Hoy es sede de la Fundación Telefónica, que suele tener exposiciones gratuitas.',
  }),
  M({
    id: 'md_callao',
    photo: ['es:Plaza del Callao', 'en:Plaza del Callao'],
    name: 'Plaza del Callao',
    jp: 'Plaza del Callao',
    lat: 40.41996, lng: -3.70575, radius: 50,
    cat: 'compras', tags: ['gratis', 'nocturno', 'foto'],
    mins: 15,
    best: 'De noche, con la pantalla y el letrero del Palacio de la Prensa',
    short: 'El Times Square de Madrid: cines, pantallas y el famoso letrero luminoso de Schweppes.',
    story:
      'Esta plaza se llama Callao por el combate naval del Callao, en el Perú, de 1866, entre la escuadra española y las defensas peruanas. Los dos países se declararon vencedores. ' +
      'En los años treinta fue el corazón de los cines de Madrid. El edificio con el letrero de neón de Schweppes, de 1972, se ha convertido en un ícono de la ciudad, y en el Palacio de la Prensa y el Cine Callao se estrenaban las grandes películas. ' +
      'En esta esquina estaba el Hotel Florida, donde durante la Guerra Civil se alojaban los corresponsales extranjeros, entre ellos Ernest Hemingway.',
  }),
  M({
    id: 'md_dosmayo',
    photo: ['es:Plaza del Dos de Mayo', 'en:Plaza del Dos de Mayo'],
    name: 'Malasaña y la Plaza del Dos de Mayo',
    jp: 'Plaza del Dos de Mayo',
    lat: 40.4264, lng: -3.7042, radius: 50,
    cat: 'barrios', tags: ['gratis', 'nocturno'],
    slot: 'noche',
    mins: 40,
    best: 'De noche, para recorrer sus bares',
    short: 'La plaza del barrio de Malasaña, escenario del 2 de mayo de 1808 y de la Movida de los ochenta.',
    story:
      'Estás en la plaza del Dos de Mayo, en el barrio de Malasaña. El arco de ladrillo era la puerta del Parque de Artillería de Monteleón, donde el 2 de mayo de 1808 dos capitanes, Daoíz y Velarde, se unieron al pueblo de Madrid contra las tropas de Napoleón. Sus estatuas están bajo el arco. ' +
      'El barrio se llama así por Manuela Malasaña, una joven costurera que murió ese día. ' +
      'Casi dos siglos después, en los años ochenta, este barrio fue el centro de la Movida madrileña, la explosión cultural que vino tras la dictadura: música, cine, moda y noches sin fin. De aquí salió el cineasta Pedro Almodóvar. ' +
      'Hoy Malasaña sigue siendo el barrio de los bares, las tiendas vintage y la vida nocturna.',
  }),
  M({
    id: 'md_chueca',
    photo: ['es:Chueca', 'en:Chueca'],
    name: 'Barrio de Chueca',
    jp: 'Plaza de Chueca',
    lat: 40.4229, lng: -3.6976, radius: 50,
    cat: 'barrios', tags: ['gratis', 'nocturno'],
    slot: 'noche',
    mins: 30,
    best: 'De noche, o en julio durante las fiestas del Orgullo',
    short: 'El barrio más diverso de Madrid, renacido en los noventa, con mercado, tiendas y bares.',
    story:
      'Esta es la plaza de Chueca, el corazón del barrio del mismo nombre, que se llama así por el compositor Federico Chueca, autor de zarzuelas como La Gran Vía. ' +
      'En los años ochenta era un barrio deteriorado. En los noventa lo transformaron los colectivos LGTB, que abrieron bares y comercios, y hoy es uno de los barrios más animados de Madrid y el centro de las fiestas del Orgullo, entre las más grandes de Europa. ' +
      'Cerca está el Mercado de San Antón, con terraza en la azotea.',
  }),
  M({
    id: 'md_latina',
    photo: ['es:Cava Baja', 'en:La Latina'],
    name: 'La Latina y la Cava Baja',
    jp: 'Cava Baja',
    lat: 40.4123, lng: -3.7085, radius: 60,
    cat: 'comida', tags: ['gratis', 'nocturno'],
    slot: 'noche',
    mins: 60,
    best: 'Domingo al mediodía, después del Rastro, o de noche para ir de tapas',
    short: 'Las calles de las tabernas antiguas: tapas, huevos rotos y vermut, junto al Rastro de los domingos.',
    story:
      'Estás en La Latina, uno de los barrios más antiguos de Madrid. La calle Cava Baja sigue el trazado del foso de la muralla medieval, y en ella había posadas donde paraban los viajeros y los arrieros que traían mercancías a la ciudad. ' +
      'Hoy es la calle de las tabernas. Aquí se sale de tapas, de bar en bar. Prueba unos huevos rotos, huevos fritos sobre patatas; el cocido madrileño, si es invierno; o los callos. Y los domingos, después del Rastro, el gran mercado callejero que se arma cerca de aquí desde hace siglos, todo el barrio se llena para tomar el vermut.',
  }),
  M({
    id: 'md_rastro',
    photo: ['es:El Rastro', 'en:El Rastro'],
    name: 'El Rastro',
    jp: 'El Rastro',
    lat: 40.4093, lng: -3.7073, radius: 70,
    cat: 'compras', tags: ['gratis'],
    mins: 60,
    best: 'Domingos y festivos por la mañana, temprano',
    short: 'El mercadillo al aire libre de los domingos, con más de mil puestos de todo tipo.',
    story:
      'El Rastro es el mercado al aire libre más famoso de España, y se arma cada domingo y festivo por la mañana, como desde hace siglos. ' +
      'Su nombre viene de los mataderos que había aquí en el siglo dieciséis: al arrastrar las reses por la calle, dejaban un rastro de sangre. Los curtidores trabajaban el cuero en esta zona, y por eso la calle principal se llama Ribera de Curtidores. ' +
      'Hoy hay más de mil puestos: ropa, antigüedades, discos, cómics y cosas que no sabías que existían. Cuida tu cartera: hay mucha gente.',
  }),
  M({
    id: 'md_chocolateria',
    photo: ['es:Chocolatería San Ginés', 'en:Chocolatería San Ginés'],
    name: 'Chocolatería San Ginés',
    jp: 'Chocolatería San Ginés',
    lat: 40.4169, lng: -3.7068, radius: 30,
    cat: 'comida', tags: ['nocturno', 'lluvia', 'corto'],
    mins: 30,
    best: 'De madrugada, como los madrileños al salir de fiesta, o con frío',
    short: 'Chocolate con churros desde 1894, en un pasadizo junto a una de las iglesias más antiguas de Madrid.',
    story:
      'Esta chocolatería abrió en 1894 en el pasadizo de San Ginés, junto a la iglesia del mismo nombre, una de las más antiguas de Madrid. ' +
      'Es la tradición más dulce de la ciudad: chocolate espeso con churros o porras, para mojar. Los madrileños vienen a cualquier hora, pero sobre todo de madrugada, al terminar la noche de fiesta, y en Año Nuevo después de las uvas. ' +
      'Aparece en Luces de bohemia, de Valle-Inclán, la obra que retrata el Madrid bohemio de principios del siglo veinte.',
  }),
  M({
    id: 'md_parque_oeste',
    photo: ['es:Parque del Oeste', 'en:Parque del Oeste'],
    name: 'Parque del Oeste y la Rosaleda',
    jp: 'Parque del Oeste',
    lat: 40.4277, lng: -3.7222, radius: 90,
    cat: 'parques', tags: ['gratis', 'foto'],
    mins: 40,
    best: 'En mayo y junio, con la Rosaleda en flor',
    short: 'Un parque de colinas con la Rosaleda y búnkeres de la Guerra Civil escondidos entre los árboles.',
    story:
      'El Parque del Oeste se creó a comienzos del siglo veinte sobre un antiguo basural, en las colinas que bajan hacia el río Manzanares. Su joya es la Rosaleda, con miles de rosales que florecen en mayo y junio, cuando se celebra un concurso internacional de rosas. ' +
      'Pero si caminas entre los árboles, encontrarás algo inesperado: búnkeres de hormigón. Entre 1936 y 1939, por este parque pasaba la primera línea del frente de la Guerra Civil, y todavía quedan restos de esas fortificaciones.',
  }),

  // ── Experiencia: El Dos de Mayo de 1808 ──
  M({
    id: 'md_dm_palacio',
    art: require('../../assets/art/madrid-dosdemayo-1.jpg'),
    photo: ['es:Palacio Real de Madrid'],
    name: 'Capítulo 1: ¡Que se los llevan!',
    jp: 'Plaza de la Armería',
    lat: 40.4172, lng: -3.7138, radius: 60,
    story:
      'Estás frente al Palacio Real. Madrid, mañana del 2 de mayo de 1808. ' +
      'Hace semanas que las calles están llenas de soldados franceses. Napoleón Bonaparte, el amo de Europa, ha entrado en España con la excusa de atravesarla para invadir Portugal. Pero sus tropas se han quedado. Y con engaños se ha llevado a Francia al rey Carlos Cuarto y a su hijo, el nuevo rey Fernando Séptimo. ' +
      'Ahora solo quedan en el palacio los últimos miembros de la familia real. Y esta mañana, frente a esta puerta, esperan unos carruajes. Los franceses se van a llevar también al infante Francisco de Paula, un niño de trece años. ' +
      'Una multitud se ha juntado delante del palacio. Murmullos, miradas. Se dice que el niño llora porque no quiere irse. ' +
      'Entonces un hombre, un cerrajero llamado José Blas Molina, empieza a gritar: ¡traición, que se llevan a toda la familia real! La multitud se lanza contra los carruajes y corta las correas de los caballos. ' +
      'El mariscal Murat, el cuñado de Napoleón que manda las tropas en Madrid, envía un batallón con cañones. Los soldados disparan contra la multitud. Caen los primeros muertos. ' +
      'La noticia corre por la ciudad como un incendio. En cuestión de minutos, Madrid entero sale a la calle, con lo que tiene a mano: navajas, palos, cuchillos de cocina, macetas. ' +
      'Ha comenzado el levantamiento del Dos de Mayo.',
  }),
  M({
    id: 'md_dm_sol',
    art: require('../../assets/art/madrid-dosdemayo-2.jpg'),
    photo: ['es:Puerta del Sol'],
    name: 'Capítulo 2: La carga de los mamelucos',
    jp: 'Puerta del Sol',
    lat: 40.4167, lng: -3.7036, radius: 70,
    story:
      'Estás en la Puerta del Sol. El 2 de mayo de 1808, a media mañana, los madrileños se levantan contra las tropas de Napoleón, que ocupan la ciudad. Desde los barrios llegan cientos de hombres y mujeres armados con navajas y palos. ' +
      'Los franceses mandan aquí a su caballería, y entre ella, a los mamelucos: jinetes de la guardia imperial reclutados en Egipto, con turbantes y sables curvos. Para los madrileños, verlos cargar contra ellos es como ver a los moros de las viejas historias. ' +
      'La lucha es cuerpo a cuerpo. Los vecinos se meten entre los caballos y les cortan los tendones con navajas, arrastran a los jinetes al suelo. Desde los balcones, las mujeres arrojan macetas, muebles y agua hirviendo. ' +
      'Seis años después, Francisco de Goya pintó esta escena en un cuadro que hoy está en el Prado: La carga de los mamelucos. Se ve a un madrileño apuñalando a un jinete caído del caballo, y la furia en todas las caras. ' +
      'Pero es una lucha desigual. Los franceses son más de treinta mil en Madrid y sus alrededores, soldados profesionales, con cañones. Poco a poco despejan las calles. ' +
      'Mientras tanto, en un cuartel del norte de la ciudad, dos capitanes de artillería están a punto de tomar una decisión que les costará la vida.',
  }),
  M({
    id: 'md_dm_monteleon',
    art: require('../../assets/art/madrid-dosdemayo-3.jpg'),
    photo: ['es:Plaza del Dos de Mayo'],
    name: 'Capítulo 3: Daoíz, Velarde y Manuela Malasaña',
    jp: 'Plaza del Dos de Mayo',
    lat: 40.4264, lng: -3.7042, radius: 50,
    story:
      'Mira el arco de ladrillo de la plaza. Era la puerta del Parque de Artillería de Monteleón, un cuartel con cañones. Madrid, 2 de mayo de 1808, mediodía. La ciudad está en armas contra las tropas de Napoleón. ' +
      'El ejército español tiene órdenes de no intervenir. Pero aquí, dos capitanes de artillería, Luis Daoíz y Pedro Velarde, abren las puertas del cuartel y reparten armas a los vecinos que piden luchar. Es una desobediencia que saben que pagarán. ' +
      'Sacan los cañones a la calle y resisten durante horas con un puñado de soldados y cientos de civiles: hombres, mujeres, muchachos. Entre ellos está Clara del Rey, que lucha junto a su marido y sus hijos, y muere alcanzada por un disparo. ' +
      'Los franceses atacan una y otra vez. Al final, con refuerzos, entran en el cuartel. Velarde muere de un disparo. Daoíz, herido en una pierna, sigue peleando apoyado en un cañón, hasta que lo matan a bayonetazos. ' +
      'Y en estas calles muere también una joven costurera de diecisiete años, Manuela Malasaña. La tradición cuenta que los franceses la mataron porque llevaba unas tijeras, y cualquier arma estaba prohibida. Las versiones de su muerte difieren, pero el barrio entero lleva hoy su nombre. ' +
      'Al caer la tarde, el levantamiento ha sido aplastado. Pero lo peor todavía no ha llegado.',
  }),
  M({
    id: 'md_dm_florida',
    art: require('../../assets/art/madrid-dosdemayo-4.jpg'),
    photo: ['es:El tres de mayo de 1808 en Madrid'],
    name: 'Capítulo 4: Los fusilamientos del 3 de mayo',
    jp: 'Cementerio de la Florida',
    lat: 40.4258, lng: -3.7271, radius: 50,
    story:
      'Estás junto a la Ermita de San Antonio de la Florida. Detrás, tras una reja, hay un pequeño cementerio. Aquí cerca estaba la montaña del Príncipe Pío, una colina que hoy ya no existe. Madrid, noche del 2 al 3 de mayo de 1808. El levantamiento del pueblo contra las tropas de Napoleón ha sido aplastado. ' +
      'El mariscal Murat quiere un castigo ejemplar. Sus soldados detienen a cientos de madrileños, a veces solo por llevar una navaja. Sin juicio, los llevan en grupos a las afueras. ' +
      'Esa noche, en la montaña del Príncipe Pío, los fusilan a la luz de los faroles. A unos cuarenta y tres. Sus cuerpos quedan en el suelo hasta el día siguiente. ' +
      'Seis años después, Goya pintó la escena en El 3 de mayo de 1808: un hombre con camisa blanca abre los brazos frente a los fusiles, como en una cruz, iluminado por un farol. Los soldados no tienen rostro. Es uno de los primeros cuadros de la historia que muestran la guerra sin gloria, desde el lado de las víctimas. ' +
      'Los fusilados están enterrados aquí, en el cementerio de la Florida. Y en la ermita, a pocos pasos, descansa el propio Goya. ' +
      'El Dos de Mayo no fue una victoria. Pero la noticia recorrió España, y en pocas semanas el país entero se levantó contra Napoleón. Fue el comienzo de la Guerra de la Independencia, que duró seis años y terminó con la retirada de los franceses. ' +
      'Cada 2 de mayo, Madrid celebra su fiesta. Y en este cementerio, cada año, se recuerda a los que murieron aquí.',
  }),

  // ── Experiencia: El Madrid de Cervantes ──
  M({
    id: 'md_cv_imprenta',
    art: require('../../assets/art/madrid-cervantes-1.jpg'),
    photo: ['es:Don Quijote de la Mancha'],
    name: 'Capítulo 1: Un libro llamado Quijote',
    jp: 'Calle de Atocha 87',
    lat: 40.4127, lng: -3.6999, radius: 35,
    story:
      'Estás en la calle de Atocha. Madrid, otoño de 1604. Aquí, en el número 87, funciona la imprenta de Juan de la Cuesta. Huele a tinta y a papel húmedo, y se oye el golpe rítmico de la prensa. ' +
      'Los operarios componen, letra por letra, las páginas de un libro largo y extraño: la historia de un hidalgo de la Mancha que, de tanto leer novelas de caballerías, se vuelve loco y sale por los caminos a deshacer entuertos, con un escudero gordo y sabio montado en un asno. ' +
      'Su autor ronda los cincuenta y siete años. Se llama Miguel de Cervantes, y su vida ha sido más dura que la de su caballero. ' +
      'De joven fue soldado. En la batalla de Lepanto, en 1571, recibió dos disparos en el pecho y uno en la mano izquierda, que le quedó inútil. Al volver a España, su barco fue capturado por piratas, y pasó cinco años cautivo en Argel. Intentó escapar cuatro veces. ' +
      'Después fue recaudador de impuestos, y por un problema de cuentas terminó en la cárcel de Sevilla. Dicen que fue allí donde imaginó a don Quijote. ' +
      'Ha escrito poemas y obras de teatro sin mucho éxito. Es pobre. Y apuesta todo a este libro. ' +
      'En enero de 1605 sale a la venta El ingenioso hidalgo don Quijote de la Mancha. En pocos meses, todo Madrid habla de él. ' +
      'Pero no todos lo celebran.',
  }),
  M({
    id: 'md_cv_corral',
    art: require('../../assets/art/madrid-cervantes-2.jpg'),
    photo: ['es:Teatro Español'],
    name: 'Capítulo 2: El corral de comedias',
    jp: 'Plaza de Santa Ana',
    lat: 40.4144, lng: -3.7004, radius: 50,
    story:
      'Mira el teatro de la plaza. En su lugar, a comienzos del siglo diecisiete, estaba el Corral del Príncipe, uno de los dos grandes teatros de Madrid en los tiempos del Quijote. ' +
      'Imagina una tarde de función. Es un patio entre casas, a cielo abierto. Al fondo, el escenario. De pie en el patio, los mosqueteros, los hombres del pueblo, que comen, gritan y silban si la obra no les gusta. Arriba, en una galería aparte, la cazuela, donde se sientan las mujeres. Y en los balcones de las casas, la gente rica y los nobles, mirando a través de celosías. ' +
      'El público pide una cosa: obras de Lope de Vega. Lope es el hombre más famoso de España. Ha inventado una forma nueva de hacer teatro, rápida, con amores, honor, enredos y humor, y escribe a una velocidad increíble: más de cuatrocientas obras se conservan. Cervantes lo llamó el monstruo de naturaleza. ' +
      'Cervantes también quiso triunfar aquí. Escribió obras de teatro, pero los empresarios no se las querían representar. El público solo quería a Lope. Años después, Cervantes publicó sus comedias en un libro, con un prólogo amargo: decía que nadie se las había pedido. ' +
      'La rivalidad entre los dos se hizo pública. En una carta, Lope llegó a escribir que ningún poeta era tan malo como Cervantes, ni tan necio como para alabar el Quijote. ' +
      'Los dos vivirían a pocas calles de distancia.',
  }),
  M({
    id: 'md_cv_lope',
    art: require('../../assets/art/madrid-cervantes-3.jpg'),
    photo: ['es:Casa Museo de Lope de Vega'],
    name: 'Capítulo 3: La casa del rival',
    jp: 'Calle de Cervantes 11',
    lat: 40.4144, lng: -3.6978, radius: 30,
    story:
      'Esta casa de la calle de Cervantes era la de Lope de Vega, el gran rival de Cervantes. Lope vivió aquí desde 1610 hasta su muerte, en 1635, mientras Cervantes vivía a pocos metros, en la misma calle. ' +
      'Imagina las dos casas. En esta, el escritor más famoso de España, con criados, visitas de nobles y un jardín con un naranjo. Lope es rico, admirado, escandaloso: ha tenido amores con actrices y mujeres casadas, y hasta como sacerdote sigue enamorándose. ' +
      'En la otra casa, a la vuelta, un hombre viejo, pobre, enfermo, que escribe sin parar porque sabe que se le acaba el tiempo. ' +
      'En 1614 ocurre algo que enfurece a Cervantes: aparece una segunda parte falsa del Quijote, firmada por un tal Alonso Fernández de Avellaneda, un nombre inventado. En el prólogo insulta a Cervantes: se burla de su edad y de su mano herida en Lepanto. Muchos creen que detrás estaba alguien del círculo de Lope. Hasta hoy no se sabe quién fue. ' +
      'Cervantes responde de la mejor forma posible: termina su propia segunda parte, la verdadera, y en ella hace que don Quijote se encuentre con personajes del libro falso y los desmienta. Se publica en 1615. Muchos la consideran mejor que la primera. ' +
      'Y en el prólogo, Cervantes contesta: no se escribe con las canas, sino con el entendimiento. Y su mano la perdió en la más alta ocasión que vieron los siglos.',
  }),
  M({
    id: 'md_cv_trinitarias',
    art: require('../../assets/art/madrid-cervantes-4.jpg'),
    photo: ['es:Convento de las Trinitarias Descalzas de San Ildefonso'],
    name: 'Capítulo 4: El pie en el estribo',
    jp: 'Convento de las Trinitarias',
    lat: 40.4134, lng: -3.6969, radius: 30,
    story:
      'Estás frente al convento de las Trinitarias, donde está enterrado Miguel de Cervantes. Madrid, abril de 1616. Cervantes tiene sesenta y ocho años, y se está muriendo en su casa de la esquina de la calle del León. ' +
      'Está enfermo, con mucha sed y las piernas hinchadas. Pero sigue escribiendo. Quiere terminar su última novela, Los trabajos de Persiles y Sigismunda. ' +
      'El 19 de abril escribe la dedicatoria, y empieza con unos versos antiguos: puesto ya el pie en el estribo, con las ansias de la muerte. Y se despide: adiós, gracias; adiós, donaires; adiós, regocijados amigos; que yo me voy muriendo, y deseando veros presto contentos en la otra vida. ' +
      'Muere tres días después, el 22 de abril de 1616. Lo entierran aquí, en el convento de las monjas trinitarias, como pidió: la orden que, más de treinta años antes, pagó el rescate que lo liberó del cautiverio de Argel. Lo entierran con el hábito de franciscano y la cara descubierta, como era costumbre. ' +
      'Con los siglos, el convento se reconstruyó y nadie supo dónde quedaron sus huesos. En 2015, un equipo de forenses encontró en la cripta restos que, según los documentos, son los de Cervantes, mezclados con los de otras personas. ' +
      'Y hay una última ironía. En este mismo convento fue monja Marcela, la hija de Lope de Vega. Cuando Lope murió, en 1635, su cortejo fúnebre pasó por esta calle para que su hija lo viera desde la ventana. ' +
      'Hoy esta calle se llama de Lope de Vega. Y su vecino, el que murió pobre, es el escritor más leído de la lengua española.',
  }),

  // ── Experiencia: El incendio del Alcázar, 1734 ──
  M({
    id: 'md_al_muralla',
    art: require('../../assets/art/madrid-alcazar-1.jpg'),
    photo: ['es:Muralla árabe de Madrid'],
    name: 'Capítulo 1: La fortaleza de Mayrit',
    jp: 'Muralla árabe',
    lat: 40.4147, lng: -3.7154, radius: 40,
    story:
      'Estás junto a la muralla más antigua de Madrid, del siglo noveno. Aquí, en lo alto de este barranco sobre el río Manzanares, el emir Mohamed Primero de Córdoba levantó una fortaleza, Mayrit, para vigilar el camino hacia Toledo. ' +
      'Esa fortaleza fue creciendo siglo a siglo. Cuando los reyes cristianos conquistaron la ciudad, la convirtieron en el Alcázar, un castillo con torres. Los reyes de Castilla se alojaban en él cuando visitaban Madrid. ' +
      'En 1561, Felipe Segundo decide algo que cambia todo: traslada la corte a Madrid de forma permanente, y el viejo castillo se convierte en la residencia del rey más poderoso del mundo, el señor de un imperio donde no se ponía el sol. ' +
      'Durante casi dos siglos, los reyes de la casa de Austria lo agrandan y lo decoran. Por fuera parece una fortaleza austera, con torres de pizarra. Por dentro es un laberinto de salas, pasillos y patios, lleno de tapices, esculturas y cerca de dos mil pinturas: Tiziano, Rubens, El Bosco, Velázquez.',
  }),
  M({
    id: 'md_al_armeria',
    art: require('../../assets/art/madrid-alcazar-2.jpg'),
    photo: ['es:Real Alcázar de Madrid', 'en:Royal Alcazar of Madrid'],
    name: 'Capítulo 2: Velázquez en el Alcázar',
    jp: 'Plaza de la Armería',
    lat: 40.4172, lng: -3.7142, radius: 60,
    story:
      'Estás en la gran explanada frente al Palacio Real. Hace trescientos años, aquí se alzaba el Alcázar, el castillo de los reyes de la casa de Austria, sobre la fortaleza musulmana del siglo noveno. ' +
      'En 1623 llega a esta corte un joven pintor sevillano, Diego Velázquez. Tiene veinticuatro años. Pinta un retrato del rey Felipe Cuarto, y al rey le gusta tanto que decide que nadie más lo retratará. ' +
      'Velázquez vivirá aquí casi toda su vida. Tiene su taller dentro del Alcázar, en las habitaciones que habían sido del príncipe heredero. El rey lo visita para verlo pintar. ' +
      'En 1656, en ese mismo taller, pinta el cuadro más misterioso de la historia del arte: Las Meninas. La infanta Margarita, una niña rubia vestida de blanco, rodeada de sus damas, una enana, un perro. A la izquierda, el propio Velázquez con el pincel en la mano, mirándonos. Y al fondo, en un espejo, los reyes. ' +
      'La escena ocurre aquí, en una sala del Alcázar. Las ventanas de la derecha, la luz, las puertas del fondo: todo era real. ' +
      'Velázquez murió en 1660. Setenta y cuatro años después, el Alcázar en el que pintó y que pintó, desaparecerá en una sola noche.',
  }),
  M({
    id: 'md_al_fuego',
    art: require('../../assets/art/madrid-alcazar-3.jpg'),
    photo: ['es:Palacio Real de Madrid'],
    name: 'Capítulo 3: Nochebuena de 1734',
    jp: 'Plaza de Oriente',
    lat: 40.4186, lng: -3.7128, radius: 60,
    story:
      'Mira la fachada del Palacio Real desde esta plaza. En su lugar estaba el Alcázar de los reyes de España. Madrid, noche del 24 de diciembre de 1734. Nochebuena. ' +
      'El rey Felipe Quinto, el primer rey de la casa de Borbón, no está aquí: prefiere el palacio del Buen Retiro, al otro lado de la ciudad. El Alcázar está casi vacío, con poca servidumbre. ' +
      'Pasada la medianoche, empieza un fuego. Se cree que en las habitaciones del pintor de la corte, el francés Jean Ranc, quizás por una chimenea o una vela. ' +
      'El fuego se propaga por los techos de madera, los tapices, los cortinajes. Las campanas tocan a rebato, pero muchos vecinos creen que llaman a la misa del gallo y no acuden. ' +
      'Cuando se dan cuenta, ya es tarde. Los monjes de un convento cercano y los criados entran a salvar lo que pueden. Rompen las ventanas y arrojan cuadros a la calle. Arrancan los lienzos de sus marcos, a veces a cuchilladas. Se cuenta que Las Meninas se salvó así, lanzada por una ventana. ' +
      'El Alcázar arde durante cuatro días. ' +
      'Se pierden más de quinientas pinturas. Entre ellas, obras de Tiziano, Rubens, El Greco, y La expulsión de los moriscos, de Velázquez, el cuadro con el que ganó un concurso ante el rey. Nadie volverá a verlo. ' +
      'De la fortaleza de mil años solo quedan muros ennegrecidos.',
  }),
  M({
    id: 'md_al_palacio',
    art: require('../../assets/art/madrid-alcazar-4.jpg'),
    photo: ['es:Jardines de Sabatini', 'en:Sabatini Gardens'],
    name: 'Capítulo 4: El palacio de piedra',
    jp: 'Jardines de Sabatini',
    lat: 40.4205, lng: -3.7144, radius: 60,
    story:
      'Estás en los jardines de Sabatini, a los pies de la fachada norte del Palacio Real. Este palacio nació de las cenizas del Alcázar, que se quemó en la Nochebuena de 1734. ' +
      'Felipe Quinto decide construir en el mismo lugar un palacio nuevo, y pone una condición: que sea todo de piedra y ladrillo, con bóvedas en lugar de vigas, sin madera más que en puertas y ventanas. Que nunca más pueda arder. ' +
      'Encarga el proyecto al gran arquitecto italiano Filippo Juvarra, que imagina un palacio tan enorme que no cabía en la colina. Juvarra muere en 1736, y su discípulo, Giovanni Battista Sacchetti, lo adapta al terreno. Las obras empiezan en 1738. ' +
      'Felipe Quinto nunca lo verá terminado. Tampoco su hijo, Fernando Sexto. El primer rey que lo habita es Carlos Tercero, en 1764, treinta años después del incendio. ' +
      'Las obras que se salvaron del fuego, como Las Meninas, pasaron por este palacio y hoy están en el Museo del Prado. ' +
      'Y bajo el palacio, en sus sótanos y en la Galería de las Colecciones Reales, de al lado, todavía se pueden ver restos de la muralla musulmana y de los cimientos del viejo Alcázar. ' +
      'El castillo que ardió sigue ahí, debajo, sosteniendo el palacio que lo reemplazó.',
  }),

  // ── Experiencia: La defensa de Madrid, 1936 ──
  M({
    id: 'md_gc_montana',
    art: require('../../assets/art/madrid-1936-1.jpg'),
    photo: ['es:Cuartel de la Montaña', 'en:Siege of the Cuartel de la Montaña'],
    name: 'Capítulo 1: El Cuartel de la Montaña',
    jp: 'Templo de Debod',
    lat: 40.4237, lng: -3.7175, radius: 60,
    story:
      'Estás en el parque del Templo de Debod. Antes del templo, en esta colina se levantaba el Cuartel de la Montaña, un enorme edificio militar. Madrid, julio de 1936. ' +
      'España vive bajo la Segunda República, proclamada en 1931. Es un país dividido: reformas y huelgas, enfrentamientos entre izquierdas y derechas, asesinatos políticos de uno y otro lado. ' +
      'El 17 y 18 de julio, una parte del ejército se subleva contra el gobierno de la República, encabezada por varios generales, entre ellos Francisco Franco. El golpe triunfa en algunas regiones y fracasa en otras. En Madrid, todo depende de este cuartel, donde se han encerrado los militares sublevados. ' +
      'El 20 de julio, miles de milicianos de partidos y sindicatos de izquierda, junto con guardias de asalto leales a la República, rodean el cuartel. Lo atacan con fusiles y cañones. Desde las ventanas, los sitiados responden. ' +
      'Al mediodía el cuartel cae. Y entonces ocurre lo que tantas veces ocurriría en esta guerra: muchos de los rendidos, oficiales y soldados, son asesinados en el patio por la multitud. ' +
      'El golpe ha fracasado en Madrid, pero no en otras partes. España queda partida en dos. Ha comenzado la Guerra Civil, que durará casi tres años y costará cientos de miles de vidas en ambos bandos. ' +
      'En noviembre, el ejército de Franco llegará a las puertas de Madrid.',
  }),
  M({
    id: 'md_gc_frente',
    art: require('../../assets/art/madrid-1936-2.jpg'),
    photo: ['es:Parque del Oeste'],
    name: 'Capítulo 2: El frente en el parque',
    jp: 'Parque del Oeste',
    lat: 40.4277, lng: -3.7222, radius: 90,
    story:
      'Estás en el Parque del Oeste. Entre estos árboles todavía quedan búnkeres de hormigón. Madrid, noviembre de 1936. La Guerra Civil lleva cuatro meses. ' +
      'El ejército de Franco, con tropas de África, la Legión, y apoyo de aviones y tanques de Alemania e Italia, avanza hacia Madrid. Todos creen que la ciudad caerá en días. El 6 de noviembre, el gobierno de la República se traslada a Valencia. En Madrid queda una Junta de Defensa, al mando del general José Miaja. ' +
      'Desde los barrios, milicianos, obreros y soldados salen al frente, que está aquí mismo, a la orilla del río Manzanares, en la Casa de Campo y en la Ciudad Universitaria, a un viaje de tranvía del centro. Por las paredes se lee una consigna: no pasarán. ' +
      'El 8 de noviembre desfilan por la Gran Vía los primeros voluntarios de las Brigadas Internacionales, hombres de decenas de países que han venido a luchar por la República. La gente los aplaude creyendo que son rusos. ' +
      'La batalla es feroz, edificio por edificio, en las facultades de la Ciudad Universitaria. En el Hospital Clínico, a pocos metros de aquí, se combate piso por piso. ' +
      'Madrid resiste. El frente se queda aquí, quieto, durante casi tres años. ' +
      'Pero la guerra también tiene su lado oscuro en la retaguardia. En esas mismas semanas, miles de presos sacados de las cárceles de Madrid son asesinados en Paracuellos y otros lugares. Y del otro lado, en las zonas que controla Franco, la represión es igual de implacable.',
  }),
  M({
    id: 'md_gc_telefonica',
    art: require('../../assets/art/madrid-1936-3.jpg'),
    photo: ['es:Edificio Telefónica'],
    name: 'Capítulo 3: La avenida de los obuses',
    jp: 'Edificio Telefónica',
    lat: 40.4203, lng: -3.7018, radius: 40,
    story:
      'Estás frente al edificio Telefónica, en la Gran Vía. Madrid, 1937. La ciudad lleva meses sitiada por el ejército de Franco, y el frente está a solo dos kilómetros de aquí. ' +
      'Este rascacielos es el edificio más alto de Madrid. Desde su azotea se ve el frente, y por eso es un puesto de observación. Pero también es la central de teléfonos desde donde los corresponsales extranjeros envían sus crónicas al mundo. ' +
      'Por eso los cañones del otro lado le apuntan. La Gran Vía recibe tantos proyectiles que los madrileños la llaman la avenida de los obuses. Se aprende a caminar por la acera que queda protegida, según de dónde vienen los disparos. ' +
      'Y sin embargo, la vida sigue. Los cines de la Gran Vía siguen abiertos. La gente hace cola para el pan, va al trabajo en tranvía, y cuando suenan las alarmas, baja a refugiarse en las estaciones del metro. ' +
      'En el hotel Florida, en la plaza del Callao, se alojan los periodistas y escritores extranjeros. Entre ellos, Ernest Hemingway y la reportera Martha Gellhorn. Desde aquí cuentan el sitio de Madrid, y el mundo entero lo sigue. Hemingway escribirá después Por quién doblan las campanas, ambientada en esta guerra. ' +
      'Así resiste Madrid casi tres años, con hambre, frío y miedo.',
  }),
  M({
    id: 'md_gc_sol',
    art: require('../../assets/art/madrid-1936-4.jpg'),
    photo: ['es:Real Casa de Correos', 'en:Royal House of the Post Office'],
    name: 'Capítulo 4: El final y la memoria',
    jp: 'Real Casa de Correos',
    lat: 40.4166, lng: -3.7035, radius: 60,
    story:
      'Estás en la Puerta del Sol, frente al edificio del reloj, la Real Casa de Correos. Madrid, marzo de 1939. La ciudad lleva casi tres años sitiada por el ejército de Franco. ' +
      'La República está perdida: Cataluña ha caído y no quedan esperanzas. En los primeros días de marzo, dentro del propio Madrid, un grupo de militares y políticos republicanos encabezado por el coronel Segismundo Casado se rebela contra el gobierno de Juan Negrín, que quería resistir, con la esperanza de negociar una paz. Durante una semana, los republicanos luchan entre sí en las calles. ' +
      'No hay negociación. El 28 de marzo de 1939, las tropas de Franco entran en Madrid sin combatir. El 1 de abril, Franco declara terminada la guerra. ' +
      'Pero para muchos no llega la paz. Comienza una dictadura que durará casi cuarenta años, hasta la muerte de Franco en 1975. Decenas de miles de republicanos son encarcelados, miles son fusilados, y cientos de miles parten al exilio, muchos a México, Argentina y Chile. ' +
      'Este edificio fue durante la dictadura la Dirección General de Seguridad, donde se interrogó y torturó a opositores. Hoy es la sede del gobierno regional, y cómo recordar ese pasado sigue siendo motivo de debate. ' +
      'Después de la muerte de Franco, España recuperó la democracia en pocos años, por la vía del acuerdo, con la Constitución de 1978. ' +
      'Hoy los españoles todavía debaten cómo recordar aquella guerra entre hermanos. Pero en algo coinciden casi todos: que nunca vuelva a ocurrir.',
  }),
];
