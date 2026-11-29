// Horarios de referencia (verificados en nov. 2026) y días de cierre de los lugares que cierran.
// Los lugares que no aparecen aquí se pueden visitar a cualquier hora (calles, puentes, exteriores).
//
//   area:           nombre del recinto que cierra, para los avisos
//   seasons:        [{ from: 'MM-DD', to: 'MM-DD', open, close, last }]  (last = última entrada)
//   closedWeekdays: 0 = domingo … 6 = sábado
//   holidayOpens:   si el día de cierre semanal es feriado, abre igual
//   shiftAfter:     días de la semana cuyo cierre pasa al día siguiente cuando son feriado
//   exceptHolidays: feriados en que NO se aplica holidayOpens ('MM-DD')
//   closedRanges:   [['MM-DD', 'MM-DD']] cierres anuales (pueden cruzar el año)
//   closedDates:    ['MM-DD'] cierres puntuales cada año
//   closedPeriods:  [['AAAA-MM-DD', 'AAAA-MM-DD']] cierres con fecha (renovaciones)
//   closedOnHolidays: cierra los feriados
//   soft:           solo cierra el interior; el lugar se puede ver desde fuera
//   plural:         el nombre del recinto va en plural (para la redacción de los avisos)

const ALL_YEAR = (open, close, last) => [{ from: '01-01', to: '12-31', open, close, last }];

const KYOTO_GOSHO = {
  area: 'el Palacio Imperial de Kioto',
  seasons: [
    { from: '04-01', to: '08-31', open: '09:00', close: '17:00', last: '16:20' },
    { from: '09-01', to: '09-30', open: '09:00', close: '16:30', last: '15:50' },
    { from: '03-01', to: '03-31', open: '09:00', close: '16:30', last: '15:50' },
    { from: '10-01', to: '02-29', open: '09:00', close: '16:00', last: '15:20' },
  ],
  closedWeekdays: [1],
  holidayOpens: true,
  shiftAfter: [1],
  closedRanges: [['12-28', '01-04']],
};

const KIYOMIZU = {
  area: 'el templo Kiyomizu-dera',
  seasons: [
    { from: '07-01', to: '08-31', open: '06:00', close: '18:30' },
    { from: '11-21', to: '11-30', open: '06:00', close: '21:30', last: '21:00' }, // iluminación de otoño 2026
    { from: '01-01', to: '12-31', open: '06:00', close: '18:00' },
  ],
};

const KINKAKU = { area: 'el templo Kinkaku-ji', seasons: ALL_YEAR('09:00', '17:00') };

const EAST_GARDENS = {
  area: 'los Jardines del Este',
  plural: true,
  seasons: [
    { from: '03-01', to: '04-14', open: '09:00', close: '17:00', last: '16:30' },
    { from: '04-15', to: '08-31', open: '09:00', close: '18:00', last: '17:30' },
    { from: '09-01', to: '09-30', open: '09:00', close: '17:00', last: '16:30' },
    { from: '10-01', to: '10-31', open: '09:00', close: '16:30', last: '16:00' },
    { from: '11-01', to: '02-29', open: '09:00', close: '16:00', last: '15:30' },
  ],
  closedWeekdays: [1, 5],
  holidayOpens: true,
  shiftAfter: [1],
  exceptHolidays: ['02-23'],
  closedRanges: [['12-28', '01-03']],
};

// Meiji Jingu abre al amanecer y cierra al atardecer (tabla oficial por mes)
const MEIJI_MONTHS = [
  ['06:40', '16:20'], ['06:20', '16:50'], ['05:40', '17:20'], ['05:10', '17:50'], ['05:00', '18:10'], ['05:00', '18:30'],
  ['05:00', '18:20'], ['05:00', '18:00'], ['05:20', '17:20'], ['05:40', '16:40'], ['06:10', '16:10'], ['06:40', '16:00'],
];
const MEIJI = {
  area: 'el santuario Meiji Jingu',
  seasons: MEIJI_MONTHS.map(([open, close], i) => {
    const mm = String(i + 1).padStart(2, '0');
    return { from: `${mm}-01`, to: `${mm}-31`, open, close };
  }),
};

const KORAKUEN = {
  area: 'el jardín Koishikawa Kōrakuen',
  seasons: ALL_YEAR('09:00', '17:00', '16:30'),
  closedRanges: [['12-29', '01-01']],
};


// ── Roma (hora de Italia) ──
const COLOSSEO_SEASONS = (open) => [
  { from: '01-01', to: '02-29', open, close: '16:30', last: '15:30' },
  { from: '03-01', to: '03-28', open, close: '17:30', last: '16:30' },
  { from: '03-29', to: '09-30', open, close: '19:15', last: '18:15' },
  { from: '10-01', to: '10-24', open, close: '18:30', last: '17:30' },
  { from: '10-25', to: '12-31', open, close: '16:30', last: '15:30' },
];
const COLOSSEO = {
  area: 'el Coliseo', soft: true, softClosed: ' · el exterior se ve a cualquier hora', softChip: 'Interior cerrado · exterior abierto',
  seasons: COLOSSEO_SEASONS('08:30'), closedDates: ['12-25', '01-01'], closedDatesReason: 'feriado',
};
const FORO = {
  area: 'el Foro Romano y el Palatino', plural: false,
  seasons: COLOSSEO_SEASONS('09:00'), closedDates: ['12-25', '01-01'], closedDatesReason: 'feriado',
};
const CUSCO_HOURS = {
  cu_catedral: { area: 'la Catedral', seasons: ALL_YEAR('10:00', '18:00', '17:30') },
  cu_qorikancha: { area: 'el Qorikancha', seasons: ALL_YEAR('08:30', '17:30', '17:00'), sundayHours: { open: '14:00', close: '17:00', last: '16:30' } },
  cu_sacsayhuaman: { area: 'Sacsayhuamán', seasons: ALL_YEAR('07:00', '17:30', '17:00') },
  cu_qenqo: { area: 'Qenqo', seasons: ALL_YEAR('07:00', '17:30', '17:00') },
  cu_pisac: { area: 'el parque arqueológico de Pisac', seasons: ALL_YEAR('07:00', '17:30', '17:00') },
  cu_ollantaytambo: { area: 'el sitio arqueológico de Ollantaytambo', seasons: ALL_YEAR('07:00', '17:30', '17:00') },
  cu_moray: { area: 'Moray', seasons: ALL_YEAR('07:00', '17:30', '17:00') },
  mp_guardian: { area: 'la ciudadela de Machu Picchu', seasons: ALL_YEAR('06:00', '17:30', '15:00') },
};

const RIO_HOURS = {
  rj_paodeacucar: { area: 'el teleférico del Pan de Azúcar', seasons: ALL_YEAR('08:00', '22:00', '20:30') },
  rj_cristo: { area: 'el Cristo Redentor', seasons: ALL_YEAR('08:00', '19:00', '18:00') },
  rj_maracana: { area: 'el tour del Maracaná', seasons: ALL_YEAR('09:00', '17:00', '16:30') },
  rj_amanha: { area: 'el Museo del Mañana', seasons: ALL_YEAR('10:00', '18:00', '17:00'), closedWeekdays: [3] },
  rj_ilhafiscal: { area: 'la visita a la Isla Fiscal', seasons: ALL_YEAR('12:45', '17:00', '15:30'), closedWeekdays: [1, 2, 3] },
  rj_gabinete: { area: 'el Real Gabinete', seasons: ALL_YEAR('10:00', '17:00'), closedWeekdays: [0] },
  rj_botanico: { area: 'el Jardín Botánico', seasons: ALL_YEAR('08:00', '17:00', '16:30') },
};

const MADRID_HOURS = {
  md_prado: {
    area: 'el Museo del Prado',
    seasons: ALL_YEAR('10:00', '20:00', '19:30'),
    sundayHours: { open: '10:00', close: '19:00', last: '18:30' },
    closedDates: ['01-01', '05-01', '12-25'], closedDatesReason: 'feriado',
  },
  md_palacio: {
    area: 'el Palacio Real', soft: true, softClosed: ' · la fachada y la explanada se ven desde fuera', softChip: 'Interior cerrado · exterior abierto',
    seasons: [
      { from: '04-01', to: '09-30', open: '10:00', close: '19:00', last: '18:00' },
      { from: '10-01', to: '03-31', open: '10:00', close: '18:00', last: '17:00' },
    ],
    sundayHours: { open: '10:00', close: '16:00', last: '15:00' },
    closedDates: ['01-01', '01-06', '05-01', '10-12', '12-24', '12-25'], closedDatesReason: 'feriado o acto oficial',
  },
  md_reinasofia: {
    area: 'el Museo Reina Sofía',
    seasons: ALL_YEAR('10:00', '21:00', '20:30'),
    sundayHours: { open: '10:00', close: '14:30', last: '14:00' },
    closedWeekdays: [2],
    closedDates: ['01-01', '01-06', '05-01', '05-15', '11-09', '12-24', '12-25', '12-31'], closedDatesReason: 'feriado',
  },
  md_thyssen: {
    area: 'el Museo Thyssen',
    seasons: ALL_YEAR('10:00', '19:00', '18:00'),
    mondayHours: { open: '12:00', close: '16:00', last: '15:30' },
    closedDates: ['01-01', '05-01', '12-25'], closedDatesReason: 'feriado',
  },
  md_florida: {
    area: 'la ermita',
    seasons: ALL_YEAR('09:30', '20:00', '19:30'),
    closedWeekdays: [1],
  },
};
const ROMA_HOURS = {
  ro_colosseo: COLOSSEO,
  ro_foro: FORO,
  ro_palatino: FORO,
  ro_pantheon: {
    area: 'el Panteón', soft: true, softClosed: ' · el pórtico y la plaza se ven desde fuera', softChip: 'Interior cerrado · plaza abierta',
    seasons: ALL_YEAR('09:00', '19:00', '18:30'), closedDates: ['12-25'], closedDatesReason: 'Navidad',
  },
  ro_vaticani: {
    area: 'los Museos Vaticanos', plural: true,
    seasons: ALL_YEAR('08:00', '20:00', '18:00'),
    closedWeekdays: [0],
    lastSunday: { open: '09:00', close: '14:00', last: '12:30' },
    closedDates: ['01-01', '01-06', '02-11', '03-19', '06-29', '08-14', '08-15', '11-01', '12-08', '12-25', '12-26'],
    closedDatesReason: 'feriado del Vaticano',
    closedPeriods: [['2027-03-28', '2027-03-29'], ['2028-04-16', '2028-04-17']],
    closedPeriodsReason: 'Pascua',
  },
  ro_sanpietro: {
    area: 'la Basílica de San Pedro',
    seasons: [
      { from: '03-29', to: '10-24', open: '07:00', close: '18:00' },
      { from: '10-25', to: '03-28', open: '07:00', close: '17:00' },
    ],
  },
  ro_santangelo: {
    area: 'el Castillo de Sant’Angelo', soft: true, softClosed: ' · el exterior y el puente se ven a cualquier hora', softChip: 'Museo cerrado · exterior abierto',
    seasons: ALL_YEAR('09:00', '19:30', '18:30'), closedWeekdays: [1], closedDates: ['12-25', '01-01'], closedDatesReason: 'feriado',
  },
  ro_borghese: {
    area: 'la Galería Borghese',
    seasons: ALL_YEAR('09:00', '19:00', '17:45'), closedWeekdays: [1], closedDates: ['12-25', '01-01'], closedDatesReason: 'feriado',
  },
  ro_capitolini: {
    area: 'los Museos Capitolinos', plural: true,
    seasons: ALL_YEAR('09:30', '19:30', '18:30'), closedDates: ['05-01', '12-25'], closedDatesReason: 'feriado',
  },
  ro_caracalla: {
    area: 'las Termas de Caracalla', plural: true,
    seasons: [
      { from: '11-01', to: '02-29', open: '09:00', close: '16:30', last: '15:30' },
      { from: '03-01', to: '03-31', open: '09:00', close: '17:30', last: '16:30' },
      { from: '04-01', to: '09-30', open: '09:00', close: '19:15', last: '18:15' },
      { from: '10-01', to: '10-31', open: '09:00', close: '18:00', last: '17:00' },
    ],
    closedWeekdays: [1], closedDates: ['12-25', '01-01'], closedDatesReason: 'feriado',
  },
};

export const HOURS = {
  ...ROMA_HOURS,
  ...MADRID_HOURS,
  ...RIO_HOURS,
  ...CUSCO_HOURS,
  // Kioto
  seishomon: KYOTO_GOSHO,
  shishinden: KYOTO_GOSHO,
  kiyo_hondo: KIYOMIZU,
  kiyo_okunoin: KIYOMIZU,
  kiyo_otowa: KIYOMIZU,
  tenryuji: { area: 'el jardín de Tenryū-ji', seasons: ALL_YEAR('08:30', '17:00', '16:50') },
  okochi: { area: 'la villa Ōkōchi Sansō', seasons: ALL_YEAR('09:00', '17:00') },
  kinkaku_view: KINKAKU,
  kinkaku_pine: KINKAKU,
  anmintaku: KINKAKU,
  sekkatei: KINKAKU,
  ryoanji: {
    area: 'el templo Ryōan-ji',
    seasons: [
      { from: '03-01', to: '11-30', open: '08:00', close: '17:00' },
      { from: '12-01', to: '02-29', open: '08:30', close: '16:30' },
    ],
  },
  kenninji: {
    area: 'el templo Kennin-ji',
    seasons: [
      { from: '03-01', to: '10-31', open: '10:00', close: '17:00', last: '16:30' },
      { from: '11-01', to: '02-29', open: '10:00', close: '16:30', last: '16:00' },
    ],
    closedDates: ['04-20', '06-04', '06-05'],
    closedRanges: [['12-28', '12-31']],
  },
  // Tokio
  tk_sensoji: {
    area: 'el salón principal de Sensō-ji',
    soft: true,
    seasons: [
      { from: '04-01', to: '09-30', open: '06:00', close: '17:00' },
      { from: '10-01', to: '03-31', open: '06:30', close: '17:00' },
    ],
  },
  tk_meiji_torii: MEIJI,
  tk_sakadaru: MEIJI,
  tk_meiji_honden: MEIJI,
  tk_kiyomasa: {
    area: 'el Jardín interior de Meiji Jingu',
    seasons: [
      { from: '03-01', to: '10-31', open: '09:00', close: '16:30', last: '16:00' },
      { from: '11-01', to: '02-29', open: '09:00', close: '16:00', last: '15:30' },
    ],
  },
  ue_toshogu: {
    area: 'el recinto interior de Tōshōgū',
    soft: true,
    softChip: 'Recinto interior cerrado',
    seasons: [
      { from: '03-01', to: '09-30', open: '09:00', close: '17:30', last: '17:00' },
      { from: '10-01', to: '02-29', open: '09:00', close: '16:30', last: '16:00' },
    ],
  },
  kk_seimon: KORAKUEN,
  kk_osensui: KORAKUEN,
  kk_engetsukyo: KORAKUEN,
  kk_tsutenkyo: KORAKUEN,
  sj_neko: { area: 'la pantalla del gato 3D', seasons: ALL_YEAR('07:00', '23:59') },
  tk_nonbei: {
    area: 'los bares de Nonbei Yokochō',
    plural: true,
    soft: true,
    softChip: 'Bares desde las 18:00',
    seasons: ALL_YEAR('18:00', '23:59'),
  },
  tk_miyashita: { area: 'el parque de la azotea de Miyashita Park', seasons: ALL_YEAR('08:00', '23:00') },
  tk_shibuyasky: { area: 'Shibuya Sky', seasons: ALL_YEAR('10:00', '22:30', '21:20') },
  tk_hyakunin: EAST_GARDENS,
  tk_tenshudai: EAST_GARDENS,
  // Tokio · catálogo completo
  tt_tower: { area: 'el mirador de la Torre de Tokio', seasons: ALL_YEAR('09:00', '23:00', '22:30') },
  tt_skytree: {
    area: 'los miradores del Skytree',
    plural: true,
    seasons: ALL_YEAR('10:00', '22:00', '21:00'),
  },
  tt_tocho: { area: 'el mirador del Gobierno Metropolitano', seasons: ALL_YEAR('09:30', '22:00', '21:30'), closedRanges: [['12-29', '01-03']] },
  tt_cityview: { area: 'Tokyo City View', seasons: ALL_YEAR('10:00', '22:00', '21:30') },
  tt_gotokuji: { area: 'el templo Gōtoku-ji', seasons: ALL_YEAR('06:00', '17:00') },
  tt_nezu: { area: 'el santuario Nezu', seasons: ALL_YEAR('06:00', '17:00') },
  tt_tnm: {
    area: 'el Museo Nacional de Tokio',
    seasons: ALL_YEAR('09:30', '17:00', '16:30'),
    closedWeekdays: [1],
    holidayOpens: true,
    shiftAfter: [1],
    closedRanges: [['12-26', '12-31']],
  },
  tt_ghibli: {
    area: 'el Museo Ghibli',
    seasons: ALL_YEAR('10:00', '18:00', '16:00'),
    closedWeekdays: [2],
    closedRanges: [['12-30', '01-03']],
  },
  tt_edohaku: {
    area: 'el Museo Edo-Tokio',
    seasons: ALL_YEAR('09:30', '17:30', '17:00'),
    closedWeekdays: [1],
    holidayOpens: true,
    shiftAfter: [1],
    closedRanges: [['12-28', '01-01']],
  },
  tt_hokusai: {
    area: 'el Museo Hokusai',
    seasons: ALL_YEAR('09:30', '17:30', '17:00'),
    closedWeekdays: [1],
    holidayOpens: true,
    shiftAfter: [1],
    closedRanges: [['12-27', '01-01']],
  },
  tt_nezumuseum: {
    area: 'el Museo Nezu',
    seasons: ALL_YEAR('10:00', '17:00', '16:30'),
    closedWeekdays: [1],
    holidayOpens: true,
    shiftAfter: [1],
  },
  tt_miraikan: {
    area: 'el Miraikan',
    seasons: ALL_YEAR('10:00', '17:00', '16:30'),
    closedWeekdays: [2],
    holidayOpens: true,
    shiftAfter: [2],
    closedRanges: [['12-28', '01-01']],
    closedPeriods: [['2026-10-01', '2027-04-22']],
    closedPeriodsReason: 'renovación hasta el 22 de abril de 2027',
  },
  tt_gyoen: {
    area: 'el jardín Shinjuku Gyoen',
    seasons: [
      { from: '10-01', to: '03-14', open: '09:00', close: '16:30', last: '16:00' },
      { from: '03-15', to: '06-30', open: '09:00', close: '18:00', last: '17:30' },
      { from: '07-01', to: '08-20', open: '09:00', close: '19:00', last: '18:30' },
      { from: '08-21', to: '09-30', open: '09:00', close: '18:00', last: '17:30' },
    ],
    closedWeekdays: [1],
    holidayOpens: true,
    shiftAfter: [1],
    closedRanges: [['12-29', '01-03']],
  },
  tt_hamarikyu: { area: 'los jardines Hama-rikyū', plural: true, seasons: ALL_YEAR('09:00', '17:00', '16:30'), closedRanges: [['12-29', '01-01']] },
  tt_rikugien: { area: 'el jardín Rikugien', seasons: ALL_YEAR('09:00', '17:00', '16:30'), closedRanges: [['12-29', '01-01']] },
  tt_planets: { area: 'teamLab Planets', seasons: ALL_YEAR('09:00', '22:00', '21:00') },
  tt_borderless: { area: 'teamLab Borderless', seasons: ALL_YEAR('09:00', '21:00', '20:00') },
  tt_kabukiza: {
    area: 'las funciones de kabuki',
    plural: true,
    soft: true,
    softChip: 'Funciones de 11:00 a 21:00',
    seasons: ALL_YEAR('10:30', '21:00', '19:00'),
  },
  tt_ameyoko: { area: 'las tiendas de Ameyoko', plural: true, soft: true, softChip: 'Tiendas de 10:00 a 20:00', seasons: ALL_YEAR('10:00', '20:00') },
  tt_kappabashi: {
    area: 'las tiendas de Kappabashi',
    plural: true,
    soft: true,
    softChip: 'Muchas tiendas cierran domingo',
    seasons: ALL_YEAR('09:30', '17:00'),
    closedWeekdays: [0],
  },
  tt_nakano: { area: 'las tiendas de Nakano Broadway', plural: true, soft: true, softChip: 'Tiendas desde las 12:00', seasons: ALL_YEAR('12:00', '20:00') },
  tt_charstreet: { area: 'Tokyo Character Street', seasons: ALL_YEAR('10:00', '20:30') },
  tt_tsukiji: {
    area: 'el mercado de Tsukiji',
    soft: true,
    softChip: 'Mercado cerrado',
    softClosed: ' · la mayoría de los puestos no abre',
    seasons: ALL_YEAR('08:00', '14:00'),
    closedWeekdays: [0],
    closedOnHolidays: true,
    closedRanges: [['12-31', '01-04']],
  },
  tt_monja: { area: 'los restaurantes de monjayaki', plural: true, soft: true, softChip: 'Mejor para cenar', seasons: ALL_YEAR('11:30', '22:00') },
  tt_isetan: { area: 'Isetan Shinjuku', seasons: ALL_YEAR('10:00', '20:00') },
  tt_goldengai: { area: 'los bares de Golden Gai', plural: true, soft: true, softChip: 'Bares desde las 19:00', seasons: ALL_YEAR('19:00', '23:59') },
  tt_ebisuyokocho: { area: 'los bares de Ebisu Yokochō', plural: true, soft: true, softChip: 'Abre a las 17:00', seasons: ALL_YEAR('17:00', '23:59') },
  // Nara
  nara_daibutsuden: {
    area: 'el Salón del Gran Buda',
    seasons: [
      { from: '04-01', to: '10-31', open: '07:30', close: '17:30' },
      { from: '11-01', to: '03-31', open: '08:00', close: '17:00' },
    ],
  },
  nara_kasuga: {
    area: 'el santuario Kasuga Taisha',
    seasons: [
      { from: '03-01', to: '10-31', open: '06:30', close: '17:30' },
      { from: '11-01', to: '02-29', open: '07:00', close: '17:00' },
    ],
  },
};

// Feriados de España y de Madrid (Comunidad: 2 de mayo; ciudad: San Isidro y la Almudena)
const ES_FIXED = ['01-01', '01-06', '05-01', '05-02', '05-15', '08-15', '10-12', '11-01', '11-09', '12-06', '12-08', '12-25'];
const SEMANA_SANTA = ['2026-04-02', '2026-04-03', '2027-03-25', '2027-03-26', '2028-04-13', '2028-04-14'];
export const ES_HOLIDAYS = new Set([...[2026, 2027, 2028].flatMap((y) => ES_FIXED.map((d) => `${y}-${d}`)), ...SEMANA_SANTA]);

// Feriados de Brasil (con San Sebastián y San Jorge, feriados de la ciudad de Río, y el Carnaval)
const BR_FIXED = ['01-01', '01-20', '04-21', '04-23', '05-01', '09-07', '10-12', '11-02', '11-15', '11-20', '12-25'];
const BR_MOVIL = ['2026-02-16', '2026-02-17', '2026-04-03', '2027-02-08', '2027-02-09', '2027-03-26', '2028-02-28', '2028-02-29', '2028-04-14'];
export const BR_HOLIDAYS = new Set([...[2026, 2027, 2028].flatMap((y) => BR_FIXED.map((d) => `${y}-${d}`)), ...BR_MOVIL]);

// Feriados de Perú (con el Inti Raymi, feriado regional del Cusco)
const PE_FIXED = ['01-01', '05-01', '06-07', '06-24', '06-29', '07-23', '07-28', '07-29', '08-06', '08-30', '10-08', '11-01', '12-08', '12-09', '12-25'];
const PE_MOVIL = ['2026-04-02', '2026-04-03', '2027-03-25', '2027-03-26', '2028-04-13', '2028-04-14'];
export const PE_HOLIDAYS = new Set([...[2026, 2027, 2028].flatMap((y) => PE_FIXED.map((d) => `${y}-${d}`)), ...PE_MOVIL]);

// Feriados de Italia (con el 29 de junio, San Pedro y San Pablo, patrón de Roma)
const IT_FIXED = ['01-01', '01-06', '04-25', '05-01', '06-02', '06-29', '08-15', '11-01', '12-08', '12-25', '12-26'];
const PASQUETTA = ['2026-04-06', '2027-03-29', '2028-04-17'];
export const IT_HOLIDAYS = new Set([...[2026, 2027, 2028].flatMap((y) => IT_FIXED.map((d) => `${y}-${d}`)), ...PASQUETTA]);

// Feriados nacionales de Japón (incluye feriados de reemplazo)
export const JP_HOLIDAYS = new Set([
  // 2026
  '2026-01-01', '2026-01-12', '2026-02-11', '2026-02-23', '2026-03-20', '2026-04-29', '2026-05-03', '2026-05-04',
  '2026-05-05', '2026-05-06', '2026-07-20', '2026-08-11', '2026-09-21', '2026-09-22', '2026-09-23', '2026-10-12',
  '2026-11-03', '2026-11-23',
  // 2027
  '2027-01-01', '2027-01-11', '2027-02-11', '2027-02-23', '2027-03-21', '2027-03-22', '2027-04-29', '2027-05-03',
  '2027-05-04', '2027-05-05', '2027-07-19', '2027-08-11', '2027-09-20', '2027-09-23', '2027-10-11', '2027-11-03',
  '2027-11-23',
]);
