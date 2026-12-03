// Vocabulario estilo wiki: se reutiliza en todas las historias, recorridos y lugares.
//   id:      identificador
//   term:    cómo se muestra
//   jp:      escritura japonesa (opcional)
//   aliases: otras formas que se detectan en los textos (sin importar tildes ni mayúsculas; los plurales en -s/-es se detectan solos)
//   short:   definición para la tarjeta (1-2 frases)
//   long:    explicación más larga (opcional)
//   related: ids de términos relacionados
export const GLOSSARY = [
  // ── Poder y sociedad en Japón ──
  {
    id: 'shogun', term: 'Shōgun', jp: '将軍', aliases: ['shogun', 'shōgun', 'shogunes'],
    short: 'El jefe militar supremo de Japón. En teoría servía al emperador; en la práctica, gobernaba el país.',
    long: 'Su título completo era sei-i taishōgun, «gran general que somete a los bárbaros». Hubo tres grandes dinastías de shōgun: Kamakura (1185-1333), Ashikaga (1336-1573) y Tokugawa (1603-1868). Mientras tanto, el emperador seguía en Kioto con un papel sobre todo ceremonial.',
    related: ['shogunato', 'tokugawa', 'emperador', 'daimyo'],
  },
  {
    id: 'shogunato', term: 'Shogunato', jp: '幕府 (bakufu)', aliases: ['shogunato', 'bakufu'],
    short: 'El gobierno militar encabezado por el shōgun.',
    long: 'En japonés se llama bakufu, «gobierno de la tienda de campaña», porque nació como el cuartel de un general en guerra. El último, el de los Tokugawa, gobernó desde Edo (Tokio) entre 1603 y 1868.',
    related: ['shogun', 'tokugawa', 'restauracion-meiji'],
  },
  {
    id: 'tokugawa', term: 'Tokugawa', jp: '徳川', aliases: ['tokugawa', 'clan tokugawa', 'tokugawa ieyasu', 'ieyasu'],
    short: 'La familia de shōgun que gobernó Japón entre 1603 y 1868, desde Edo.',
    long: 'Tokugawa Ieyasu ganó la batalla de Sekigahara en 1600 y fue nombrado shōgun en 1603. Sus descendientes gobernaron más de 260 años de paz casi ininterrumpida, el período Edo, en los que Japón limitó al mínimo el contacto con el extranjero.',
    related: ['shogun', 'periodo-edo', 'edo', 'daimyo'],
  },
  {
    id: 'daimyo', term: 'Daimyō', jp: '大名', aliases: ['daimyo', 'daimyō', 'daimio', 'daimios', 'señor feudal', 'señores feudales'],
    short: 'Un gran señor feudal: gobernaba un territorio propio y tenía su propio ejército de samuráis.',
    long: 'En el período Edo, un daimyō era un señor con tierras que producían al menos 10.000 koku de arroz al año. Juraban lealtad al shōgun y estaban obligados a vivir un año sí y otro no en Edo, dejando allí a su familia como garantía: el sistema sankin-kōtai.',
    related: ['shogun', 'samurai', 'koku', 'sankin-kotai'],
  },
  {
    id: 'samurai', term: 'Samurái', jp: '侍', aliases: ['samurai', 'samurái', 'samuráis', 'samurais'],
    short: 'Miembro de la clase guerrera de Japón, al servicio de un señor.',
    long: 'Durante siglos fueron guerreros. En la larga paz del período Edo, la mayoría se convirtió en funcionarios y administradores que conservaban sus dos espadas como símbolo. La era Meiji abolió sus privilegios: en 1876 se les prohibió portar espadas en público.',
    related: ['daimyo', 'ronin', 'restauracion-meiji'],
  },
  {
    id: 'ronin', term: 'Rōnin', jp: '浪人', aliases: ['ronin', 'rōnin'],
    short: 'Un samurái sin señor, ya sea porque su amo murió o porque cayó en desgracia.',
    related: ['samurai', 'daimyo'],
  },
  {
    id: 'ninja', term: 'Ninja', jp: '忍者', aliases: ['ninja', 'shinobi'],
    short: 'Agentes especializados en espionaje, infiltración y sabotaje. Los más famosos venían de las regiones montañosas de Iga y Kōga.',
    long: 'La imagen del ninja vestido de negro viene del teatro y del cine. Los históricos eran sobre todo espías y exploradores. En el período Edo, descendientes de las familias de Iga y Kōga trabajaron como guardias en el castillo del shōgun.',
    related: ['samurai', 'tokugawa'],
  },
  {
    id: 'emperador', term: 'Emperador de Japón', jp: '天皇 (tennō)', aliases: ['emperador', 'tenno', 'tennō'],
    short: 'El soberano de Japón. Según la tradición, su familia reina desde hace más de 2.600 años.',
    long: 'Durante casi siete siglos, el poder real lo tuvieron los shōgun, y el emperador vivía en Kioto con un papel sobre todo religioso y ceremonial. Con la Restauración Meiji de 1868 volvió al centro del gobierno y se trasladó a Tokio. Hoy es el símbolo del Estado, sin poder político.',
    related: ['shogun', 'restauracion-meiji', 'kioto-capital'],
  },
  {
    id: 'restauracion-meiji', term: 'Restauración Meiji', aliases: ['restauracion meiji', 'restauración meiji', 'era meiji', 'gobierno meiji'],
    short: 'El cambio de 1868 que terminó con el gobierno de los shōgun y devolvió el poder al emperador.',
    long: 'Llevó el nombre del emperador Meiji. En pocas décadas, Japón abolió los feudos y la clase samurái, adoptó una constitución, construyó ferrocarriles y fábricas y se convirtió en una potencia moderna. La capital pasó de Kioto a Edo, que se renombró Tokio.',
    related: ['emperador', 'shogunato', 'samurai', 'edo'],
  },
  {
    id: 'koku', term: 'Koku', jp: '石', aliases: ['koku'],
    short: 'Medida de arroz, cerca de 150 kilos: lo que comía una persona en un año. Se usaba para medir la riqueza de un feudo.',
    related: ['daimyo'],
  },
  {
    id: 'sankin-kotai', term: 'Sankin-kōtai', jp: '参勤交代', aliases: ['sankin kotai', 'sankin-kotai', 'sankin-kōtai'],
    short: 'La regla que obligaba a cada daimyō a vivir un año sí y otro no en Edo, junto al shōgun.',
    long: 'Las familias de los señores se quedaban en Edo de forma permanente. Los viajes con cientos de acompañantes eran carísimos, y así el shōgun mantenía a los daimyō ocupados, vigilados y sin dinero para rebelarse.',
    related: ['daimyo', 'tokugawa', 'edo'],
  },
  {
    id: 'fujiwara', term: 'Clan Fujiwara', jp: '藤原', aliases: ['fujiwara'],
    short: 'La familia noble más poderosa de la corte japonesa entre los siglos IX y XII.',
    long: 'No gobernaban como emperadores, sino casando a sus hijas con ellos y ocupando el cargo de regente. Fundaron el templo Kōfuku-ji y el santuario Kasuga Taisha en Nara.',
    related: ['emperador', 'periodo-heian', 'periodo-nara'],
  },
  {
    id: 'yakuza', term: 'Yakuza', jp: 'ヤクザ', aliases: ['yakuza'],
    short: 'El crimen organizado japonés, con una larga historia en barrios de entretenimiento.',
  },

  // ── Épocas y lugares ──
  {
    id: 'periodo-nara', term: 'Período Nara', aliases: ['periodo nara', 'período nara'],
    short: 'La época (710-794) en que Nara fue la capital de Japón y el budismo se volvió religión de Estado.',
    related: ['fujiwara', 'budismo', 'periodo-heian'],
  },
  {
    id: 'periodo-heian', term: 'Período Heian', aliases: ['periodo heian', 'período heian', 'heian', 'heian-kyo', 'heian-kyō'],
    short: 'La época (794-1185) en que la corte imperial vivió en Heian-kyō, la actual Kioto. Fue una edad de oro de la poesía y la vida cortesana.',
    related: ['kioto-capital', 'fujiwara', 'emperador'],
  },
  {
    id: 'kioto-capital', term: 'Kioto, la capital', aliases: ['antigua capital'],
    short: 'Kioto fue la capital imperial de Japón durante más de mil años, del 794 a 1868.',
    related: ['periodo-heian', 'restauracion-meiji'],
  },
  {
    id: 'periodo-edo', term: 'Período Edo', aliases: ['periodo edo', 'período edo', 'epoca edo', 'época edo'],
    short: 'La época (1603-1868) de los shōgun Tokugawa: más de 260 años de paz y de aislamiento casi total del exterior.',
    related: ['tokugawa', 'edo', 'shogunato'],
  },
  {
    id: 'edo', term: 'Edo', jp: '江戸', aliases: ['edo'],
    short: 'El antiguo nombre de Tokio. En 1868 pasó a llamarse Tokio, «capital del este».',
    long: 'Era la sede del shōgun y, hacia el siglo XVIII, una de las ciudades más grandes del mundo, con cerca de un millón de habitantes.',
    related: ['periodo-edo', 'tokugawa', 'restauracion-meiji'],
  },

  // ── Geiko y Gion ──
  {
    id: 'geiko', term: 'Geiko / Geisha', jp: '芸妓 · 芸者', aliases: ['geiko', 'geisha', 'geishas', 'geikos'],
    short: 'Artistas profesionales de la danza, la música y la conversación, que entretienen en banquetes. En Kioto se las llama geiko.',
    long: 'Su nombre significa «persona de las artes». Se forman durante años en danza tradicional, shamisen y ceremonia del té. No son prostitutas: esa confusión viene en parte de la posguerra.',
    related: ['maiko', 'ochaya', 'okiya', 'hanamachi'],
  },
  {
    id: 'maiko', term: 'Maiko', jp: '舞妓', aliases: ['maiko', 'maikos'],
    short: 'Aprendiz de geiko. Se reconoce por su kimono muy colorido, de mangas largas, y por los adornos de su peinado.',
    long: 'Suelen empezar entre los 15 y los 20 años y se forman durante unos cinco años antes de convertirse en geiko. Llevan peinados hechos con su propio pelo; las geiko, en cambio, usan pelucas.',
    related: ['geiko', 'okiya', 'hanamachi'],
  },
  {
    id: 'ochaya', term: 'Ochaya', jp: 'お茶屋', aliases: ['ochaya', 'casa de te', 'casa de té', 'casas de te', 'casas de té'],
    short: 'Casa de té donde las geiko y maiko entretienen a los clientes. Normalmente solo se entra por recomendación de un cliente conocido.',
    related: ['geiko', 'maiko', 'hanamachi'],
  },
  {
    id: 'okiya', term: 'Okiya', jp: '置屋', aliases: ['okiya'],
    short: 'La casa donde viven y se forman las maiko, a cargo de una «madre» que las mantiene durante su aprendizaje.',
    related: ['maiko', 'geiko'],
  },
  {
    id: 'hanamachi', term: 'Hanamachi', jp: '花街', aliases: ['hanamachi', 'barrio de geishas'],
    short: '«Ciudad de las flores»: los barrios de geiko, con sus casas de té. Gion Kōbu es el más famoso de Kioto.',
    related: ['geiko', 'ochaya'],
  },
  {
    id: 'kabuki', term: 'Kabuki', jp: '歌舞伎', aliases: ['kabuki'],
    short: 'Teatro tradicional japonés de vestuarios espectaculares y maquillaje intenso. Nació en Kioto a comienzos del siglo XVII.',
    long: 'Lo inició hacia 1603 una mujer, Izumo no Okuni, con danzas a orillas del río Kamo. Más tarde se prohibió que actuaran mujeres, y desde entonces todos los papeles los hacen hombres.',
    related: ['periodo-edo'],
  },
  {
    id: 'kimono', term: 'Kimono', jp: '着物', aliases: ['kimono', 'kimonos', 'yukata'],
    short: 'La vestimenta tradicional japonesa, cruzada al frente y atada con un cinturón ancho llamado obi.',
  },

  // ── Religión: sintoísmo ──
  {
    id: 'sintoismo', term: 'Sintoísmo', jp: '神道', aliases: ['sintoismo', 'sintoísmo', 'sintoista', 'sintoísta', 'sintoistas', 'shinto'],
    short: 'La religión original de Japón: venera a los kami, los espíritus presentes en la naturaleza, los antepasados y algunas personas.',
    long: 'Durante más de mil años convivió mezclado con el budismo. En 1868, el gobierno Meiji los separó por ley. Hoy muchos japoneses visitan santuarios y templos sin sentir contradicción.',
    related: ['kami', 'santuario', 'torii', 'budismo'],
  },
  {
    id: 'kami', term: 'Kami', jp: '神', aliases: ['kami'],
    short: 'En el sintoísmo, los espíritus o divinidades: pueden habitar una montaña, un árbol, un río, o ser antepasados y personas veneradas.',
    related: ['sintoismo', 'santuario'],
  },
  {
    id: 'santuario', term: 'Santuario y templo', aliases: ['santuario', 'santuario sintoista', 'santuario sintoísta', 'jinja', 'templo', 'templo budista'],
    short: 'En Japón, el santuario es sintoísta y el templo es budista. El santuario tiene una puerta torii; el templo suele tener una gran puerta de madera y a veces una pagoda.',
    long: 'Pistas en el nombre: los santuarios terminan en -jinja, -gū o -taisha (Meiji Jingū, Kasuga Taisha); los templos en -ji o -dera (Kinkaku-ji, Kiyomizu-dera). En el santuario se reza con dos reverencias, dos aplausos y una reverencia; en el templo, en silencio y sin aplaudir.',
    related: ['torii', 'sintoismo', 'budismo', 'pagoda'],
  },
  {
    id: 'torii', term: 'Torii', jp: '鳥居', aliases: ['torii'],
    short: 'La puerta de los santuarios sintoístas. Marca el paso del mundo cotidiano al espacio sagrado.',
    long: 'Se acostumbra hacer una pequeña reverencia antes de cruzarlo y caminar por un costado, porque el centro está reservado para los kami.',
    related: ['santuario', 'kami'],
  },
  {
    id: 'temizuya', term: 'Temizuya', jp: '手水舎', aliases: ['temizuya', 'fuente para lavarte las manos'],
    short: 'La fuente para purificarse a la entrada de santuarios y templos.',
    long: 'Con el cucharón: lava la mano izquierda, luego la derecha, vierte un poco de agua en la mano y enjuágate la boca (sin tocar el cucharón con los labios), y al final deja correr el agua por el mango.',
    related: ['santuario'],
  },
  {
    id: 'shimenawa', term: 'Shimenawa', jp: '注連縄', aliases: ['shimenawa', 'cuerda sagrada'],
    short: 'Cuerda de paja de arroz que marca algo sagrado: un árbol, una roca o la entrada de un santuario.',
    related: ['kami', 'santuario'],
  },
  {
    id: 'ema', term: 'Ema', jp: '絵馬', aliases: ['ema'],
    short: 'Tablillas de madera donde se escriben deseos y se dejan colgadas en santuarios y templos.',
    related: ['omikuji', 'santuario'],
  },
  {
    id: 'omikuji', term: 'Omikuji', jp: 'おみくじ', aliases: ['omikuji'],
    short: 'Papelitos de la suerte que se sacan al azar en santuarios y templos. Si te toca mala suerte, se ata en el lugar para dejarla ahí.',
    related: ['ema'],
  },
  {
    id: 'matsuri', term: 'Matsuri', jp: '祭り', aliases: ['matsuri', 'festival'],
    short: 'Festival tradicional, casi siempre ligado a un santuario, con desfiles, música y comida callejera.',
    related: ['mikoshi', 'santuario'],
  },
  {
    id: 'mikoshi', term: 'Mikoshi', jp: '神輿', aliases: ['mikoshi', 'santuario portatil', 'santuario portátil', 'santuarios portatiles', 'santuarios portátiles'],
    short: 'Santuario portátil que los vecinos cargan en hombros durante los festivales, llevando al kami a recorrer el barrio.',
    related: ['matsuri', 'kami'],
  },
  {
    id: 'hatsumode', term: 'Hatsumōde', jp: '初詣', aliases: ['hatsumode', 'hatsumōde'],
    short: 'La primera visita del año a un santuario o templo, en los primeros días de enero.',
    related: ['santuario'],
  },

  // ── Religión: budismo ──
  {
    id: 'budismo', term: 'Budismo', aliases: ['budismo', 'budista', 'budistas'],
    short: 'Religión nacida en la India que llegó a Japón en el siglo VI, desde Corea y China.',
    long: 'En Japón se desarrollaron muchas escuelas, como el zen o la Tierra Pura. Durante siglos los templos budistas fueron centros de poder, de estudio y de arte.',
    related: ['buda', 'zen', 'santuario', 'sintoismo'],
  },
  {
    id: 'buda', term: 'Buda', aliases: ['buda', 'gran buda', 'daibutsu', 'vairocana'],
    short: '«El despierto»: quien alcanzó la iluminación. El budismo japonés venera a varios budas, como Vairocana, el gran Buda de Nara.',
    related: ['budismo', 'kannon', 'bodhisattva'],
  },
  {
    id: 'bodhisattva', term: 'Bodhisattva', aliases: ['bodhisattva', 'bodhisattvas'],
    short: 'Un ser que podría alcanzar la iluminación, pero se queda para ayudar a los demás a lograrla.',
    related: ['kannon', 'buda'],
  },
  {
    id: 'kannon', term: 'Kannon', jp: '観音', aliases: ['kannon'],
    short: 'La bodhisattva de la compasión, que escucha los ruegos del mundo. Es una de las figuras más veneradas de Japón.',
    related: ['bodhisattva', 'budismo'],
  },
  {
    id: 'hibutsu', term: 'Hibutsu', jp: '秘仏', aliases: ['hibutsu', 'imagen secreta'],
    short: 'Una imagen sagrada secreta, que se guarda oculta y no se muestra al público, o solo en ocasiones muy especiales.',
    related: ['budismo', 'kannon'],
  },
  {
    id: 'nio', term: 'Niō', jp: '仁王', aliases: ['nio', 'niō'],
    short: 'Los dos guardianes musculosos de las puertas de los templos. Uno tiene la boca abierta («a») y el otro cerrada («un»): el principio y el fin de todo.',
    related: ['budismo'],
  },
  {
    id: 'pagoda', term: 'Pagoda', jp: '塔', aliases: ['pagoda', 'pagodas'],
    short: 'Torre de varios pisos de los templos budistas. Originalmente servía para guardar reliquias de Buda.',
    long: 'Viene de la estupa india. Muchas pagodas japonesas han resistido siglos de terremotos gracias a un pilar central de madera que se balancea y amortigua el movimiento.',
    related: ['budismo', 'buda'],
  },
  {
    id: 'zen', term: 'Zen', jp: '禅', aliases: ['zen'],
    short: 'Escuela budista centrada en la meditación. Influyó en la ceremonia del té, la caligrafía y los jardines japoneses.',
    related: ['karesansui', 'budismo'],
  },
  {
    id: 'karesansui', term: 'Jardín seco (karesansui)', jp: '枯山水', aliases: ['karesansui', 'jardin seco', 'jardín seco', 'jardin de rocas', 'jardín de rocas'],
    short: 'Jardín zen hecho de rocas y grava rastrillada, sin agua: la grava representa el agua y las rocas, montañas o islas.',
    related: ['zen'],
  },

  // ── Ciudad moderna ──
  {
    id: 'yokocho', term: 'Yokochō', jp: '横丁', aliases: ['yokocho', 'yokochō'],
    short: 'Callejón angosto lleno de bares y restaurantes diminutos. Muchos nacieron de los mercados de la posguerra.',
    related: ['yami-ichi'],
  },
  {
    id: 'yami-ichi', term: 'Mercado negro de posguerra', jp: '闇市 (yami-ichi)', aliases: ['mercado negro', 'yami-ichi'],
    short: 'Los mercados informales que surgieron en Japón tras 1945, cuando faltaba comida y casi todo estaba racionado.',
    related: ['yokocho'],
  },

  // ── La Serena 1680 y la Colonia ──
  {
    id: 'pirata', term: 'Pirata', aliases: ['pirata', 'piratas'],
    short: 'Quien roba y ataca en el mar o en la costa por cuenta propia, sin permiso de ningún gobierno.',
    related: ['corsario', 'bucanero', 'filibustero'],
  },
  {
    id: 'corsario', term: 'Corsario', aliases: ['corsario', 'corsarios', 'patente de corso'],
    short: 'Un pirata «con permiso»: atacaba barcos y ciudades enemigas con una autorización de su gobierno, la patente de corso.',
    long: 'Para el país que lo autorizaba era casi un militar; para sus víctimas, un pirata. En la práctica la línea era muy difusa, y hombres como Sharp a veces actuaban sin permiso válido.',
    related: ['pirata', 'bucanero', 'filibustero'],
  },
  {
    id: 'bucanero', term: 'Bucanero', aliases: ['bucanero', 'bucaneros'],
    short: 'Pirata del Caribe del siglo XVII. El nombre viene de los cazadores de la isla La Española, que ahumaban carne en un «boucan».',
    related: ['pirata', 'filibustero', 'corsario'],
  },
  {
    id: 'filibustero', term: 'Filibustero', aliases: ['filibustero', 'filibusteros'],
    short: 'Otro nombre para los piratas del Caribe del siglo XVII. Viene del holandés vrijbuiter, «el que hace botín libre».',
    related: ['bucanero', 'pirata', 'corsario'],
  },
  {
    id: 'cabildo', term: 'Cabildo', aliases: ['cabildo'],
    short: 'El concejo que gobernaba una ciudad en la época colonial, formado por vecinos principales: algo así como el municipio de hoy.',
    related: ['corregidor'],
  },
  {
    id: 'corregidor', term: 'Corregidor', aliases: ['corregidor'],
    short: 'La autoridad nombrada por el gobierno colonial para administrar justicia y gobierno en una ciudad y su territorio.',
    related: ['cabildo'],
  },
  {
    id: 'acequia', term: 'Acequia', aliases: ['acequia', 'acequias', 'canales de riego'],
    short: 'Canal que lleva agua de un río para regar huertos y campos. En La Serena, muchas venían de canales que ya usaban los diaguitas.',
    related: ['diaguitas'],
  },
  {
    id: 'diaguitas', term: 'Diaguitas', aliases: ['diaguita', 'diaguitas'],
    short: 'Pueblo indígena de los valles del norte chico, como el Elqui. Eran agricultores con canales de riego y famosos por su cerámica decorada.',
    related: ['acequia', 'changos'],
  },
  {
    id: 'changos', term: 'Changos', aliases: ['chango', 'changos'],
    short: 'Pueblo pescador de la costa norte de Chile. Navegaban en balsas hechas con cueros de lobo marino inflados.',
    related: ['diaguitas'],
  },
  {
    id: 'calendario', term: 'Calendario juliano y gregoriano', aliases: ['calendario juliano', 'calendario gregoriano'],
    short: 'En 1582 el papa reformó el calendario, que iba atrasado. España lo adoptó de inmediato, pero Inglaterra recién en 1752. Por eso en 1680 las fechas inglesas iban 10 días atrás.',
  },
  {
    id: 'charqui', term: 'Charqui', aliases: ['charqui'],
    short: 'Carne salada y secada al sol, alimento clave para viajes largos. La palabra viene del quechua ch’arki.',
  },
  {
    id: 'ordenes', term: 'Órdenes religiosas', aliases: ['franciscanos', 'mercedarios', 'jesuitas', 'agustinos'],
    short: 'Comunidades de religiosos católicos con sus propias reglas, como franciscanos, mercedarios o jesuitas. En las ciudades coloniales cada una tenía su iglesia y convento.',
  },
  // ── Chile: Copiapó y la Revolución Constituyente ──
  {
    id: 'revolucion-constituyente', term: 'Revolución Constituyente', aliases: ['revolucion constituyente', 'guerra civil de 1859', 'revolucion de 1859', 'ejercito constituyente'],
    short: 'El levantamiento de Copiapó contra el gobierno de Manuel Montt (enero-abril de 1859), encabezado por Pedro León Gallo.',
    long: 'Pedía una asamblea que cambiara la Constitución de 1833 y menos centralismo. Ganó en Los Loros (14 de marzo) y fue derrotado en Cerro Grande (29 de abril de 1859). Algunos historiadores, como Joaquín Fernández Abara, prefieren llamarla guerra civil.',
    related: ['constitucion-1833', 'intendente', 'peso-constituyente', 'partido-radical'],
  },
  {
    id: 'constitucion-1833', term: 'Constitución de 1833', aliases: ['constitucion de 1833'],
    short: 'La Constitución que rigió Chile casi un siglo, hasta 1925. Daba enorme poder al presidente y al gobierno central.',
    related: ['revolucion-constituyente', 'centralismo'],
  },
  {
    id: 'centralismo', term: 'Centralismo', aliases: ['centralismo', 'centralista'],
    short: 'Forma de gobierno en que las decisiones se concentran en la capital y las provincias tienen poca autonomía.',
    related: ['constitucion-1833', 'intendente'],
  },
  {
    id: 'intendente', term: 'Intendente', aliases: ['intendente', 'intendentes'],
    short: 'La autoridad que gobernaba cada provincia de Chile, nombrada por el presidente desde Santiago.',
    related: ['centralismo'],
  },
  {
    id: 'chanarcillo', term: 'Chañarcillo', aliases: ['chanarcillo', 'chañarcillo'],
    short: 'Mineral de plata al sur de Copiapó, descubierto por Juan Godoy en 1832. Fue uno de los más ricos de América y financió el auge de Atacama.',
    related: ['peso-constituyente'],
  },
  {
    id: 'peso-constituyente', term: 'Peso Constituyente', aliases: ['peso constituyente'],
    short: 'La moneda de plata que acuñaron los rebeldes de Copiapó en 1859, con plata donada en parte por Pedro León Gallo y su madre.',
    related: ['revolucion-constituyente', 'chanarcillo'],
  },
  {
    id: 'maestranza', term: 'Maestranza', aliases: ['maestranza', 'maestranzas'],
    short: 'Taller grande para fabricar y reparar máquinas, sobre todo de ferrocarriles y minería.',
  },
  {
    id: 'partido-radical', term: 'Partido Radical', aliases: ['partido radical'],
    short: 'Partido político chileno nacido en la década de 1860 de las ideas liberales de 1859; entre sus fundadores estuvieron Pedro León Gallo y los hermanos Matta.',
    related: ['revolucion-constituyente'],
  },
  // ── España ──
  {
    id: 'austrias', term: 'Casa de Austria', jp: 'Los Austrias', aliases: ['Austrias', 'casa de Austria'],
    short: 'La dinastía de los Habsburgo, que reinó en España de 1516 a 1700, de Carlos Quinto a Carlos Segundo.',
    long: 'Con ellos, España tuvo un imperio en Europa y América, y Madrid se convirtió en capital en 1561. El Madrid de los Austrias es el barrio más antiguo, alrededor de la Plaza Mayor.',
  },
  {
    id: 'siglo-de-oro', term: 'Siglo de Oro', jp: 'Siglo de Oro', aliases: ['Siglo de Oro'],
    short: 'La gran época de la literatura y el arte españoles, aproximadamente entre 1500 y 1680.',
    long: 'Es el tiempo de Cervantes, Lope de Vega, Quevedo, Góngora y Calderón en las letras, y de Velázquez, El Greco y Murillo en la pintura.',
  },
  {
    id: 'corral', term: 'Corral de comedias', jp: 'Corral de comedias', aliases: ['corral de comedias', 'corrales de comedias'],
    short: 'Los teatros del Siglo de Oro: patios a cielo abierto entre casas, con el escenario al fondo.',
    long: 'El público popular veía las obras de pie en el patio; las mujeres, en una galería aparte llamada cazuela; y los ricos, desde los balcones de las casas.',
    related: ['siglo-de-oro'],
  },
  {
    id: 'mamelucos', term: 'Mamelucos', jp: 'Mamelucos', aliases: ['mamelucos', 'mameluco'],
    short: 'Jinetes de la guardia de Napoleón reclutados en Egipto, con turbantes y sables curvos.',
    long: 'Cargaron contra los madrileños en la Puerta del Sol el 2 de mayo de 1808, una escena que pintó Goya.',
  },
  {
    id: 'brigadas', term: 'Brigadas Internacionales', jp: 'Brigadas Internacionales', aliases: ['Brigadas Internacionales'],
    short: 'Voluntarios de unos cincuenta países que lucharon por la República durante la Guerra Civil española.',
    long: 'Fueron unos treinta y cinco mil a lo largo de la guerra. Los primeros llegaron a Madrid en noviembre de 1936. Muchos murieron en España.',
  },
  // ── Roma antigua ──
  {
    id: 'gladiador', term: 'Gladiador', jp: 'Gladiator', aliases: ['gladiador', 'gladiadores'],
    short: 'Luchador profesional de los juegos romanos. Su nombre viene de gladius, la espada corta romana.',
    long: 'La mayoría eran esclavos, prisioneros o condenados, aunque también había hombres libres. Se entrenaban en escuelas como el Ludus Magnus, y un buen gladiador podía hacerse famoso y ganar la libertad.',
    related: ['emperador-romano'],
  },
  {
    id: 'lansquenete', term: 'Lansquenetes', jp: 'Landsknechte', aliases: ['lansquenetes', 'lansquenete'],
    short: 'Soldados mercenarios alemanes de los siglos XV y XVI, famosos por sus picas largas y sus ropas de colores.',
    long: 'En 1527 formaban buena parte del ejército de Carlos Quinto que saqueó Roma. Muchos eran luteranos y veían al papa como su enemigo.',
  },
  {
    id: 'emperador-romano', term: 'Emperador', jp: 'Imperator', aliases: ['emperador', 'emperadores'],
    short: 'El gobernante supremo del Imperio romano, desde Augusto (27 a. C.) en adelante.',
    long: 'Formalmente Roma seguía siendo una república, con Senado y magistrados, pero el emperador concentraba el mando del ejército y la última palabra en todo. Muchos fueron declarados dioses al morir.',
    related: ['dictador', 'triunfo'],
  },
  {
    id: 'idus', term: 'Idus', jp: 'Idus Martiae', aliases: ['idus', 'idus de marzo'],
    short: 'En el calendario romano, el día de mitad de mes: el 15 en marzo, mayo, julio y octubre, y el 13 en los demás meses.',
    long: 'Los idus de marzo, el 15 de marzo, eran un día de fiestas religiosas y de pago de deudas. Desde el asesinato de Julio César en el año 44 a. C., la expresión quedó como sinónimo de un peligro anunciado.',
    related: ['curia', 'dictador'],
  },
  {
    id: 'curia', term: 'Curia', jp: 'Curia', aliases: ['curia'],
    short: 'El edificio donde se reunía el Senado romano.',
    long: 'La Curia del Foro Romano se incendió en el año 52 a. C., y mientras se construía la nueva, el Senado se reunía en otros lugares, como la sala del pórtico de Pompeyo, donde murió César.',
    related: ['idus'],
  },
  {
    id: 'dictador', term: 'Dictador', jp: 'Dictator', aliases: ['dictador', 'dictador perpetuo'],
    short: 'En la República romana, un magistrado con poder absoluto, nombrado en emergencias y por un máximo de seis meses.',
    long: 'Julio César se hizo nombrar dictador varias veces, y a comienzos del año 44 a. C., dictador perpetuo, es decir, de por vida. Para muchos senadores, eso era convertirse en rey, y fue uno de los motivos de su asesinato.',
    related: ['idus'],
  },
  {
    id: 'triunfo', term: 'Triunfo', jp: 'Triumphus', aliases: ['triunfo', 'triunfos'],
    short: 'El gran desfile con que Roma celebraba a un general victorioso: atravesaba la ciudad por la Vía Sacra hasta el templo de Júpiter en el Capitolio.',
    long: 'El general iba en un carro, con la cara pintada de rojo, seguido de su ejército, el botín y los prisioneros encadenados. La tradición dice que un esclavo le susurraba al oído que recordara que era mortal.',
  },
  {
    id: 'vestales', term: 'Vestales', jp: 'Virgines Vestales', aliases: ['vestales', 'vírgenes vestales'],
    short: 'Las sacerdotisas de Vesta, la diosa del hogar. Cuidaban el fuego sagrado de Roma, que nunca debía apagarse.',
    long: 'Eran seis, elegidas de niñas entre familias nobles, y servían treinta años. Tenían privilegios únicos para una mujer romana, pero si rompían su voto de castidad las enterraban vivas.',
  },
  {
    id: 'toga', term: 'Toga', jp: 'Toga', aliases: ['toga'],
    short: 'La prenda de lana blanca, enrollada al cuerpo, que solo podían usar los ciudadanos romanos.',
    long: 'Los senadores la llevaban con una franja púrpura. Era pesada e incómoda, y se usaba sobre todo en actos públicos, como las sesiones del Senado.',
  },
  {
    id: 'tawantinsuyu', term: 'Tawantinsuyu', jp: 'Tawantinsuyu', aliases: ['tawantinsuyu'],
    short: 'El nombre del imperio inca: las cuatro regiones unidas, con el Cusco en el centro.',
    long: 'Sus cuatro suyos eran el Chinchaysuyu, al norte; el Collasuyu, al sur; el Antisuyu, hacia la selva; y el Contisuyu, hacia la costa. En su apogeo iba del sur de Colombia al centro de Chile.',
    related: ['qhapaq-nan'],
  },
  {
    id: 'qhapaq-nan', term: 'Qhapaq Ñan', jp: 'Qhapaq Ñan', aliases: ['qhapaq ñan'],
    short: 'La red de caminos incas, de unos treinta mil kilómetros, que unía todo el imperio.',
    long: 'Tenía puentes colgantes, escaleras y tambos, posadas con depósitos. Los chasquis, mensajeros, corrían por postas llevando noticias. Es Patrimonio de la Humanidad desde 2014.',
    related: ['tawantinsuyu'],
  },
  {
    id: 'curaca', term: 'Curaca', jp: 'Kuraka', aliases: ['curaca', 'curacas'],
    short: 'Un jefe indígena local, que gobernaba un ayllu o un pueblo.',
    long: 'En tiempos incas, los curacas eran el lazo entre el Inca y las comunidades. Los españoles los mantuvieron como intermediarios para cobrar tributos y organizar la mita.',
    related: ['mita'],
  },
  {
    id: 'mita', term: 'Mita', jp: 'Mit\'a', aliases: ['mita'],
    short: 'Un trabajo por turnos. Los españoles la usaron para obligar a los indígenas a trabajar en las minas.',
    long: 'Para los incas era un servicio rotativo para el Estado. En la colonia, la mita de Potosí obligaba a miles de hombres a trabajar en las minas de plata, en condiciones durísimas.',
    related: ['curaca'],
  },
  {
    id: 'apu', term: 'Apu', jp: 'Apu', aliases: ['apu', 'apus'],
    short: 'Una montaña sagrada, considerada un ser vivo y protector en el mundo andino.',
    long: 'Cada pueblo tiene sus apus, a los que se hacen ofrendas. Alrededor de Machu Picchu, el Salkantay, el Huayna Picchu y el Putucusi son apus.',
    related: [],
  },
  {
    id: 'renda-de-bilro', term: 'Renda de bilro', jp: 'Renda de bilro', aliases: ['renda de bilro', 'encaje de bolillos'],
    short: 'Un encaje tejido a mano con decenas de palillos de madera, los bilros, sobre una almohada.',
    long: 'Lo trajeron a Santa Catarina las mujeres de las islas Azores en el siglo XVIII. A las tejedoras se las llama rendeiras, y la tradición sigue viva en la Lagoa da Conceição.',
    related: [],
  },
  {
    id: 'revolucion-federalista', term: 'Revolución Federalista', jp: 'Revolução Federalista', aliases: ['revolución federalista'],
    short: 'Una guerra civil en el sur de Brasil, entre 1893 y 1895, contra el gobierno republicano de Floriano Peixoto.',
    long: 'Empezó en Rio Grande do Sul y se extendió a Santa Catarina y Paraná. Fue muy violenta: se hizo famosa por la degollación de prisioneros por ambos bandos.',
    related: [],
  },
  {
    id: 'tamoios', term: 'Tamoios', jp: 'Tamoios', aliases: ['tamoios', 'tamoio'],
    short: 'El nombre que los portugueses daban a los tupinambás de la costa entre Río de Janeiro y Cabo Frio.',
    long: 'En el siglo XVI se aliaron con los franceses contra Portugal, en la llamada Confederación de los Tamoios. Fueron derrotados en Guanabara en 1567 y en Cabo Frio en 1575.',
    related: ['palo-brasil'],
  },
  {
    id: 'palo-brasil', term: 'Palo brasil', jp: 'Pau-brasil', aliases: ['palo brasil', 'pau-brasil'],
    short: 'Un árbol de la Mata Atlántica cuya madera da un tinte rojo intenso. Le dio su nombre a Brasil.',
    long: 'En el siglo XVI fue el gran negocio de la costa: portugueses y franceses lo cambiaban a los indígenas por herramientas y telas. Hoy es una especie en peligro de extinción, y su madera se usa para fabricar arcos de violín.',
    related: ['tamoios'],
  },
  {
    id: 'quilombo', term: 'Quilombo', jp: 'Quilombo', aliases: ['quilombo', 'quilombos'],
    short: 'Una comunidad libre fundada por africanos y afrobrasileños que escapaban de la esclavitud.',
    long: 'El más famoso fue Palmares, en el noreste de Brasil, que resistió casi un siglo. Hoy Brasil reconoce como quilombos a miles de comunidades descendientes de esas poblaciones, con derechos sobre sus tierras.',
    related: ['ley-aurea'],
  },
  {
    id: 'ley-aurea', term: 'Ley Áurea', jp: 'Lei Áurea', aliases: ['ley áurea'],
    short: 'La ley de 1888 que abolió la esclavitud en Brasil, firmada por la princesa Isabel.',
    long: 'Tenía solo dos artículos. Brasil fue el último país de América en abolir la esclavitud, y la ley no incluyó ninguna ayuda para las personas liberadas.',
    related: ['quilombo'],
  },
  {
    id: 'candomble', term: 'Candomblé', jp: 'Candomblé', aliases: ['candomblé'],
    short: 'Una religión afrobrasileña que rinde culto a los orixás, divinidades de origen africano.',
    long: 'Nació en Bahía, entre africanos esclavizados de origen yoruba y otros pueblos. Fue perseguida durante mucho tiempo, y hoy es parte central de la cultura afrobrasileña.',
    related: ['samba'],
  },
  {
    id: 'samba', term: 'Samba', jp: 'Samba', aliases: ['samba', 'roda de samba'],
    short: 'El ritmo y la danza nacional de Brasil, nacido en las comunidades afrobrasileñas de Río a comienzos del siglo XX.',
    long: 'En una roda de samba, los músicos tocan sentados en círculo alrededor de una mesa, y la gente canta y baila alrededor. Las escuelas de samba desfilan cada año en el Carnaval.',
    related: ['candomble'],
  },
  {
    id: 'bossa-nova', term: 'Bossa nova', jp: 'Bossa nova', aliases: ['bossa nova'],
    short: 'Un estilo musical nacido en Río a fines de los años cincuenta, que mezcla el samba con el jazz.',
    long: 'Sus grandes nombres son Tom Jobim, Vinicius de Moraes y João Gilberto. Garota de Ipanema es su canción más famosa.',
    related: ['samba'],
  },
  {
    id: 'carioca', term: 'Carioca', jp: 'Carioca', aliases: ['carioca', 'cariocas'],
    short: 'Lo que es de la ciudad de Río de Janeiro, y la gente que nace en ella.',
    long: 'La palabra viene probablemente del tupí, la lengua indígena de la costa, y se usaba para un río de la zona. Quien es del estado de Río, y no de la ciudad, es fluminense.',
    related: [],
  },
  // ── La Serena y Coquimbo ──
  {
    id: 'encomienda', term: 'Encomienda', aliases: ['encomienda', 'encomiendas'],
    short: 'Sistema colonial que entregaba a un español un grupo de indígenas, obligados a trabajar o pagarle tributo a cambio, en teoría, de protección y evangelización.',
    related: ['diaguitas'],
  },
  {
    id: 'plan-serena', term: 'Plan Serena', aliases: ['plan serena'],
    short: 'Plan de obras de 1948 a 1952, impulsado por el presidente González Videla, que rehízo La Serena en estilo neocolonial y la abrió al turismo.',
  },
  {
    id: 'pisco', term: 'Pisco', aliases: ['pisco', 'piscos', 'pisquera', 'pisqueras'],
    short: 'Aguardiente de uva destilado, producido en Chile y en Perú, que se disputan su origen y su nombre. En Chile, su tierra es el Valle del Elqui.',
  },
];

export const termById = (id) => GLOSSARY.find((g) => g.id === id);

// País de cada término: así «emperador» de Japón no aparece en una historia de Roma
const CL = ['pirata', 'corsario', 'bucanero', 'filibustero', 'cabildo', 'corregidor', 'acequia', 'diaguitas', 'changos', 'calendario', 'charqui', 'ordenes', 'revolucion-constituyente', 'constitucion-1833', 'centralismo', 'intendente', 'chanarcillo', 'peso-constituyente', 'maestranza', 'partido-radical', 'encomienda', 'plan-serena', 'pisco'];
const ES = ['austrias', 'siglo-de-oro', 'corral', 'mamelucos', 'brigadas'];
const PE = ['tawantinsuyu', 'qhapaq-nan', 'curaca', 'mita', 'apu'];
const BR = ['renda-de-bilro', 'revolucion-federalista', 'tamoios', 'palo-brasil', 'quilombo', 'ley-aurea', 'candomble', 'samba', 'bossa-nova', 'carioca'];
const IT = ['gladiador', 'lansquenete', 'emperador-romano', 'idus', 'curia', 'dictador', 'triunfo', 'vestales', 'toga'];
GLOSSARY.forEach((g) => (g.region = CL.includes(g.id) ? 'CL' : IT.includes(g.id) ? 'IT' : ES.includes(g.id) ? 'ES' : BR.includes(g.id) ? 'BR' : PE.includes(g.id) ? 'PE' : 'JP'));
