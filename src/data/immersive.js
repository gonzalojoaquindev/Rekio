// Historias inmersivas: piezas propias, ligadas a un lugar. Un recorrido turístico las ofrece como
// complemento al llegar a ese lugar, y una experiencia histórica las encadena como capítulos.
// Cada historia se entiende sola: el hilo entre capítulos va en las indicaciones de la experiencia.
// - placeId: el lugar donde se ofrece
// - story: el texto; o chapterOf: el capítulo de una experiencia cuyo texto (y partitura e ilustración) reutiliza
// - experience: la experiencia a la que pertenece (para ofrecer «escuchar la historia completa»)
// - palette: la paleta musical (tools/moods/<paleta>) para grabarla
// - score: momentos sonoros por frase (ver data/scores.js)
export const IMMERSIVE = [
  {
    id: 'im_ichiriki_ronin',
    placeId: 'ichiriki',
    title: 'Los 47 rōnin',
    subtitle: 'Kioto y Edo, 1701–1703',
    palette: 'japon',
    sources: 'Muro Kyūsō, «Akō gijinroku» (1703); Kanadehon Chūshingura (1748); Henry D. Smith II, «The Trouble with Terasaka» (2004)',
    story:
      'Esta es la historia de venganza más famosa de Japón. Ocurrió de verdad, aunque con los siglos se llenó de leyendas, y te diré cuáles son cuáles. ' +
      'Castillo de Edo, la actual Tokio, primavera de 1701. En un pasillo del palacio del shōgun, un joven señor feudal, Asano Naganori, señor de Akō, desenvaina su espada y hiere a un alto funcionario, Kira Yoshinaka. Nadie sabe con certeza por qué. Se dice que Kira lo había humillado una y otra vez. ' +
      'Desenvainar un arma dentro del castillo está prohibido. Ese mismo día, a Asano se le ordena hacerse el seppuku, el suicidio ritual. Su feudo es confiscado. Kira, en cambio, no recibe castigo. ' +
      'De un día para otro, unos trescientos samuráis de Asano se quedan sin señor. Se convierten en rōnin, samuráis errantes, sin amo y sin honor. ' +
      'Su líder es el consejero principal de Akō, Ōishi Kuranosuke. Ōishi se instala en Yamashina, a las afueras de Kioto, y empieza a frecuentar las casas de té de Gion. ' +
      'Ahora imagina esta calle una noche de invierno. Desde la casa de té llegan risas y el sonido del shamisen. Adentro, un hombre de cuarenta y tantos años pide más sake, canta, juega con las geiko y pierde el conocimiento de tanto beber. Es Ōishi Kuranosuke. ' +
      'Afuera, en la oscuridad, lo vigilan espías. Kira teme una venganza, y sus hombres siguen a Ōishi a todas partes. Lo que ven los tranquiliza: el gran samurái de Akō se ha convertido en un borracho. ' +
      'La leyenda cuenta que un día un samurái de Satsuma lo encontró tirado en la calle, ebrio, y lo escupió en la cara por traicionar la memoria de su señor. Ōishi no respondió. ' +
      'Lo que nadie sabe es que todo es una actuación. Mientras finge, Ōishi reúne en secreto a los hombres que siguen fieles. Algunos abandonan. Al final quedan cuarenta y siete. ' +
      'Edo, una madrugada de enero de 1703, el día catorce del último mes del año según el calendario japonés. Es casi el amanecer y la nieve cubre la ciudad. Los cuarenta y siete rōnin, vestidos como bomberos, rodean la mansión de Kira. Al toque de un tambor, atacan por dos puertas a la vez. ' +
      'Después de horas de combate, encuentran a Kira escondido en un cobertizo para el carbón. Ōishi lo reconoce por una cicatriz: la herida que le hizo su señor en el castillo. Le ofrece morir con honor, haciéndose el seppuku. Kira no responde. Ōishi le corta la cabeza. ' +
      'Al amanecer, los rōnin cruzan Edo en silencio, con la cabeza de Kira, hasta el templo Sengaku-ji, donde está enterrado su señor. La lavan en un pozo y la depositan ante su tumba. Su venganza está cumplida. Luego se entregan a las autoridades. ' +
      'Japón entero se divide. Para muchos son héroes, el ejemplo perfecto de lealtad. Pero han desafiado la ley del shōgun. ' +
      'Después de semanas de debate, el gobierno decide: se les concede morir como samuráis. El 20 de marzo de 1703, cuarenta y seis de ellos se hacen el seppuku. El que falta, Terasaka Kichiemon, el de menor rango, se había separado del grupo después del ataque, y vivió hasta los ochenta y tantos años. Nadie sabe bien por qué. ' +
      'Los rōnin fueron enterrados junto a su señor en Sengaku-ji, en Tokio. Todavía hoy, cada día, la gente les lleva incienso. ' +
      'Su historia se convirtió en la obra de teatro más famosa de Japón, el Chūshingura. Uno de sus actos ocurre aquí, en la Ichiriki, donde Ōishi finge su vida de borracheras. Y cada 20 de marzo, el aniversario de su muerte, la casa de té todavía recuerda a su cliente más famoso.',
    score: [
      { at: 0, mood: 'calma', amb: 'viento', sfx: ['templo'] },
      { at: 2, mood: 'tension', sfx: ['subida:2'] },
      { at: 3, sfx: ['golpe'] },
      { at: 7, mood: 'melancolia' },
      { at: 12, mood: 'misterio' },
      { at: 14, mood: 'calma', amb: 'grillos', sfx: ['shamisen:14'] },
      { at: 18, mood: 'misterio' },
      { at: 21, mood: 'melancolia' },
      { at: 23, mood: 'tension' },
      { at: 27, mood: 'epico', amb: 'viento', sfx: ['redoble:3'] },
      { at: 30, sfx: ['batalla:8'] },
      { at: 31, mood: 'tension' },
      { at: 35, sfx: ['golpe'] },
      { at: 36, mood: 'melancolia', sfx: ['templo'] },
      { at: 40, mood: 'misterio' },
      { at: 43, mood: 'melancolia' },
      { at: 47, mood: 'calma' },
      { at: 49, sfx: ['shamisen:10'] },
    ],
  },
  // Capítulos de las experiencias de Madrid que también se ofrecen sueltos en los recorridos y fichas
  { id: 'im_dm_sol', placeId: 'md_sol', title: 'El Dos de Mayo: la carga de los mamelucos', subtitle: 'Madrid, 2 de mayo de 1808', chapterOf: 'md_dm_sol', experience: 'madrid-dosdemayo' },
  { id: 'im_dm_monteleon', placeId: 'md_dosmayo', title: 'El Dos de Mayo: Daoíz, Velarde y Manuela Malasaña', subtitle: 'Madrid, 2 de mayo de 1808', chapterOf: 'md_dm_monteleon', experience: 'madrid-dosdemayo' },
  { id: 'im_dm_florida', placeId: 'md_florida', title: 'El Dos de Mayo: los fusilamientos del 3 de mayo', subtitle: 'Madrid, mayo de 1808', chapterOf: 'md_dm_florida', experience: 'madrid-dosdemayo' },
  { id: 'im_al_fuego', placeId: 'md_palacio', title: 'El incendio del Alcázar: Nochebuena de 1734', subtitle: 'Madrid, 1734', chapterOf: 'md_al_fuego', experience: 'madrid-alcazar' },
  { id: 'im_al_muralla', placeId: 'md_muralla', title: 'El incendio del Alcázar: la fortaleza de Mayrit', subtitle: 'Madrid, siglos IX al XVII', chapterOf: 'md_al_muralla', experience: 'madrid-alcazar' },
  { id: 'im_cv_corral', placeId: 'md_santaana', title: 'El Madrid de Cervantes: el corral de comedias', subtitle: 'Madrid, 1605', chapterOf: 'md_cv_corral', experience: 'madrid-cervantes' },
  { id: 'im_cv_lope', placeId: 'md_lope', title: 'El Madrid de Cervantes: la casa del rival', subtitle: 'Madrid, 1614', chapterOf: 'md_cv_lope', experience: 'madrid-cervantes' },
  { id: 'im_cv_trinitarias', placeId: 'md_trinitarias', title: 'El Madrid de Cervantes: el pie en el estribo', subtitle: 'Madrid, abril de 1616', chapterOf: 'md_cv_trinitarias', experience: 'madrid-cervantes' },
  { id: 'im_cv_imprenta', placeId: 'md_imprenta', title: 'El Madrid de Cervantes: un libro llamado Quijote', subtitle: 'Madrid, 1604', chapterOf: 'md_cv_imprenta', experience: 'madrid-cervantes' },
  { id: 'im_gc_telefonica', placeId: 'md_telefonica', title: 'La defensa de Madrid: la avenida de los obuses', subtitle: 'Madrid, 1937', chapterOf: 'md_gc_telefonica', experience: 'madrid-1936' },
  { id: 'im_gc_montana', placeId: 'md_debod', title: 'La defensa de Madrid: el Cuartel de la Montaña', subtitle: 'Madrid, julio de 1936', chapterOf: 'md_gc_montana', experience: 'madrid-1936' },
  // Capítulos de las experiencias de Cusco y Machu Picchu que también se ofrecen sueltos en los recorridos y fichas
  { id: 'im_pa_piedras', placeId: 'cu_12angulos', title: 'Pachacútec: los pururaucas', subtitle: 'Cusco, hacia 1438', chapterOf: 'cu_pa_piedras', experience: 'cusco-pachacutec' },
  { id: 'im_es_qorikancha', placeId: 'cu_qorikancha', title: 'Llegan los españoles: el oro del Sol', subtitle: 'Cusco, 1533', chapterOf: 'cu_es_qorikancha', experience: 'cusco-1533' },
  { id: 'im_es_catedral', placeId: 'cu_catedral', title: 'Llegan los españoles: dos ciudades', subtitle: 'Cusco, desde 1534', chapterOf: 'cu_es_catedral', experience: 'cusco-1533' },
  { id: 'im_es_loreto', placeId: 'cu_loreto', title: 'Llegan los españoles: el reparto', subtitle: 'Cusco, 1533', chapterOf: 'cu_es_loreto', experience: 'cusco-1533' },
  { id: 'im_ta_plaza', placeId: 'cu_plaza', title: 'Túpac Amaru II: el 18 de mayo', subtitle: 'Cusco, 1781', chapterOf: 'cu_ta_plaza', experience: 'cusco-1781' },
  { id: 'im_ce_sacsay', placeId: 'cu_sacsayhuaman', title: 'El cerco del Cusco: el asalto', subtitle: 'Cusco, mayo de 1536', chapterOf: 'cu_ce_sacsay', experience: 'cusco-1536' },
  { id: 'im_bi_ventanas', placeId: 'mp_tresventanas', title: 'Bingham, 1911: Lizárraga, 1902', subtitle: 'Machu Picchu, julio de 1911', chapterOf: 'mp_bi_ventanas', experience: 'machupicchu-bingham' },
  { id: 'im_di_sol', placeId: 'mp_templosol', title: 'Un día en 1450: el sol del solsticio', subtitle: 'Machu Picchu, hacia 1450', chapterOf: 'mp_di_sol', experience: 'machupicchu-1450' },
  { id: 'im_di_fin', placeId: 'mp_intihuatana', title: 'Un día en 1450: el silencio', subtitle: 'Machu Picchu, siglo XVI', chapterOf: 'mp_di_fin', experience: 'machupicchu-1450' },
  { id: 'im_bi_terrazas', placeId: 'mp_terrazas', title: 'Bingham, 1911: los que ya estaban', subtitle: 'Machu Picchu, julio de 1911', chapterOf: 'mp_bi_terrazas', experience: 'machupicchu-bingham' },
  // Capítulos de las experiencias de Florianópolis que también se ofrecen sueltos en los recorridos y fichas
  { id: 'im_es_canasvieiras', placeId: 'fl_canasvieiras', title: 'La invasión española: ciento diecisiete velas', subtitle: 'Isla de Santa Catarina, febrero de 1777', chapterOf: 'fl_es_canasvieiras', experience: 'floripa-1777' },
  { id: 'im_es_fortaleza', placeId: 'fl_pontagrossa', title: 'La invasión española: las fortalezas vacías', subtitle: 'Isla de Santa Catarina, 1777', chapterOf: 'fl_es_fortaleza', experience: 'floripa-1777' },
  { id: 'im_fd_praca', placeId: 'fl_pracaxv', title: '1894: la capital rebelde', subtitle: 'Desterro, septiembre de 1893', chapterOf: 'fl_fd_praca', experience: 'floripa-1894' },
  { id: 'im_fd_palacio', placeId: 'fl_palacio', title: '1894: el interventor', subtitle: 'Desterro, abril de 1894', chapterOf: 'fl_fd_palacio', experience: 'floripa-1894' },
  { id: 'im_fd_ponte', placeId: 'fl_ponte', title: '1894: la ciudad de Floriano', subtitle: 'Desterro, octubre de 1894', chapterOf: 'fl_fd_ponte', experience: 'floripa-1894' },
  { id: 'im_az_llegada', placeId: 'fl_necessidades', title: 'Azorianos: los que vinieron de las Azores', subtitle: 'Santa Catarina, 1748', chapterOf: 'fl_az_llegada', experience: 'floripa-bruxas' },
  { id: 'im_az_lagoa', placeId: 'fl_lagoa', title: 'Brujas de la isla: el hombre que las escuchaba', subtitle: 'Florianópolis, siglo XX', chapterOf: 'fl_az_lagoa', experience: 'floripa-bruxas' },
  // Capítulos de las experiencias de Búzios que también se ofrecen sueltos en los recorridos y fichas
  { id: 'im_bd_llegada', placeId: 'bz_bardot', title: 'Bardot, 1964: la fugitiva', subtitle: 'Búzios, enero de 1964', chapterOf: 'bz_bd_llegada', experience: 'buzios-bardot' },
  { id: 'im_bd_legado', placeId: 'bz_ruapedras', title: 'Bardot, 1964: la Saint-Tropez brasileña', subtitle: 'Búzios, de 1964 a hoy', chapterOf: 'bz_bd_legado', experience: 'buzios-bardot' },
  { id: 'im_bl_armacao', placeId: 'bz_armacao', title: 'Los balleneros: la armação', subtitle: 'Búzios, siglo XVIII', chapterOf: 'bz_bl_armacao', experience: 'buzios-ballenas' },
  { id: 'im_bl_santana', placeId: 'bz_santana', title: 'Los balleneros: la capilla', subtitle: 'Búzios, hacia 1740', chapterOf: 'bz_bl_santana', experience: 'buzios-ballenas' },
  { id: 'im_bl_ossos', placeId: 'bz_ossos', title: 'Los balleneros: la playa de los huesos', subtitle: 'Búzios, siglo XVIII', chapterOf: 'bz_bl_ossos', experience: 'buzios-ballenas' },
  { id: 'im_tm_azeda', placeId: 'bz_azeda', title: 'Franceses y tamoios: la madera roja', subtitle: 'Cabo Frio, siglo XVI', chapterOf: 'bz_tm_azeda', experience: 'buzios-tamoios' },
  { id: 'im_tm_brava', placeId: 'bz_brava', title: 'Franceses y tamoios: la guerra de Cabo Frio', subtitle: 'Cabo Frio, 1575', chapterOf: 'bz_tm_brava', experience: 'buzios-tamoios' },
  // Capítulos de las experiencias de Río que también se ofrecen sueltos en los recorridos y fichas
  { id: 'im_ct_cais', placeId: 'rj_pracaxv', title: 'La corte en el trópico: llega un rey', subtitle: 'Río de Janeiro, marzo de 1808', chapterOf: 'rj_ct_cais', experience: 'rio-corte' },
  { id: 'im_ct_paco', placeId: 'rj_paco', title: 'La corte en el trópico: el Día del Fico', subtitle: 'Río de Janeiro, enero de 1822', chapterOf: 'rj_ct_paco', experience: 'rio-corte' },
  { id: 'im_ct_teles', placeId: 'rj_teles', title: 'La corte en el trópico: póngase en la calle', subtitle: 'Río de Janeiro, 1808', chapterOf: 'rj_ct_teles', experience: 'rio-corte' },
  { id: 'im_ct_se', placeId: 'rj_carmo', title: 'La corte en el trópico: un emperador en América', subtitle: 'Río de Janeiro, diciembre de 1822', chapterOf: 'rj_ct_se', experience: 'rio-corte' },
  { id: 'im_pa_valongo', placeId: 'rj_valongo', title: 'Pequeña África: el muelle', subtitle: 'Río de Janeiro, 1820', chapterOf: 'rj_pa_valongo', experience: 'rio-africa-1888' },
  { id: 'im_pa_pretos', placeId: 'rj_pretosnovos', title: 'Pequeña África: los pretos novos', subtitle: 'Río de Janeiro, 1996', chapterOf: 'rj_pa_pretos', experience: 'rio-africa-1888' },
  { id: 'im_pa_pedra', placeId: 'rj_pedradosal', title: 'Pequeña África: donde nació el samba', subtitle: 'Río de Janeiro, 1916', chapterOf: 'rj_pa_pedra', experience: 'rio-africa-1888' },
  { id: 'im_bi_baile', placeId: 'rj_ilhafiscal', title: 'El último baile del Imperio', subtitle: 'Río de Janeiro, 9 de noviembre de 1889', chapterOf: 'rj_bi_baile', experience: 'rio-baile' },
  { id: 'im_bi_campo', placeId: 'rj_campo', title: 'El último baile: el 15 de noviembre', subtitle: 'Río de Janeiro, 1889', chapterOf: 'rj_bi_campo', experience: 'rio-baile' },
  { id: 'im_mz_gol', placeId: 'rj_maracana', title: 'El Maracanazo: el silencio', subtitle: 'Río de Janeiro, 16 de julio de 1950', chapterOf: 'rj_mz_gol', experience: 'rio-maracanazo' },
  // Capítulos de las experiencias de Roma que también se ofrecen sueltos en los recorridos y fichas
  { id: 'im_pan_tarde', placeId: 'ro_colosseo', title: 'Pan y circo: Vero y Prisco', subtitle: 'El Coliseo, año 80', chapterOf: 'ro_pan_tarde', experience: 'roma-circo' },
  { id: 'im_inc_circo', placeId: 'ro_circo', title: 'El gran incendio: la chispa', subtitle: 'Roma, julio del año 64', chapterOf: 'ro_inc_circo', experience: 'roma-incendio' },
  { id: 'im_saq_sanpedro', placeId: 'ro_sanpietro_plaza', title: 'El saqueo de 1527: la Guardia Suiza', subtitle: 'Roma, 6 de mayo de 1527', chapterOf: 'ro_saq_sanpedro', experience: 'roma-saqueo' },
  { id: 'im_saq_passetto', placeId: 'ro_passetto', title: 'El saqueo de 1527: la huida del papa', subtitle: 'Roma, 6 de mayo de 1527', chapterOf: 'ro_saq_passetto', experience: 'roma-saqueo' },
  { id: 'im_saq_castillo', placeId: 'ro_santangelo', title: 'El saqueo de 1527: el papa prisionero', subtitle: 'Roma, mayo de 1527', chapterOf: 'ro_saq_castillo', experience: 'roma-saqueo' },
  {
    id: 'im_idus_curia',
    placeId: 'ro_argentina',
    title: 'Los idus de marzo: el asesinato de César',
    subtitle: 'Roma, 15 de marzo del 44 a. C.',
    chapterOf: 'ro_idus_curia',
    experience: 'roma-idus',
  },
  {
    id: 'im_idus_capitolio',
    placeId: 'ro_campidoglio',
    title: 'Los idus de marzo: la huida al Capitolio',
    subtitle: 'Roma, 15 de marzo del 44 a. C.',
    chapterOf: 'ro_idus_capitolio',
    experience: 'roma-idus',
  },
  {
    id: 'im_idus_foro',
    placeId: 'ro_belvedere_foro',
    title: 'Los idus de marzo: el funeral de César',
    subtitle: 'Roma, marzo del 44 a. C.',
    chapterOf: 'ro_idus_foro',
    experience: 'roma-idus',
  },
  { id: 'im_fu_diaguitas', placeId: 'sr_arqueologico', title: 'Fundación y destrucción: el valle de los diaguitas', subtitle: 'Valle del Elqui, hacia 1540', chapterOf: 'sr_fu_diaguitas', experience: 'laserena-1549' },
  { id: 'im_fu_villanueva', placeId: 'sr_recova', title: 'Fundación y destrucción: Villanueva de La Serena', subtitle: 'La Serena, 1544', chapterOf: 'sr_fu_villanueva', experience: 'laserena-1549' },
  { id: 'im_fu_aguirre', placeId: 'sr_plaza', title: 'Fundación y destrucción: la ciudad que nació dos veces', subtitle: 'La Serena, agosto de 1549', chapterOf: 'sr_fu_aguirre', experience: 'laserena-1549' },
  { id: 'im_si_torre', placeId: 'sr_sanfrancisco', title: 'El sitio de 1851: la torre de San Francisco', subtitle: 'La Serena, diciembre de 1851', chapterOf: 'sr_si_torre', experience: 'laserena-1851' },
  { id: 'im_si_final', placeId: 'sr_catedral', title: 'El sitio de 1851: la ciudad que no se rindió', subtitle: 'La Serena, diciembre de 1851', chapterOf: 'sr_si_final', experience: 'laserena-1851' },
  { id: 'im_ps_casa', placeId: 'sr_casagv', title: 'El Plan Serena: el presidente de La Serena', subtitle: 'La Serena, 1946', chapterOf: 'sr_ps_casa', experience: 'laserena-plan' },
  { id: 'im_ps_avenida', placeId: 'sr_aguirre', title: 'El Plan Serena: una avenida hacia el mar', subtitle: 'La Serena, 1950', chapterOf: 'sr_ps_avenida', experience: 'laserena-plan' },
  { id: 'im_ps_faro', placeId: 'sr_faro', title: 'El Plan Serena: el faro que no alumbraba', subtitle: 'La Serena, 1952', chapterOf: 'sr_ps_faro', experience: 'laserena-plan' },
  { id: 'im_co_barrio', placeId: 'cq_barrioingles', title: 'Piratas, ingleses y cobre: los ingleses del puerto', subtitle: 'Coquimbo, siglo XIX', chapterOf: 'cq_co_barrio', experience: 'coquimbo-cobre' },
  { id: 'im_co_fuerte', placeId: 'cq_lambert', title: 'Piratas, ingleses y cobre: los cañones del cobre', subtitle: 'Coquimbo, 1865', chapterOf: 'cq_co_fuerte', experience: 'coquimbo-cobre' },
];
