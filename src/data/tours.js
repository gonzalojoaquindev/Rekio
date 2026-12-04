import { SCORES } from './scores';
// Ciudades y recorridos guiados. Para agregar una ciudad nueva: súmala a CITIES,
// agrega sus lugares en places.js y crea sus recorridos aquí.
//   stops[].optional: parada opcional (se muestra con otro ícono y se puede saltar)
//   stamp: estampilla que se gana al completar el recorrido

import { TOURS_TOKYO_NARA } from './tours_tokyo_nara';
import { TOURS_ROMA } from './tours_roma';
import { TOURS_MADRID } from './tours_madrid';
import { TOURS_RIO } from './tours_rio';
import { TOURS_BUZIOS } from './tours_buzios';
import { TOURS_FLORIPA } from './tours_floripa';
import { TOURS_LASERENA } from './tours_laserena';
import { TOURS_CUSCO } from './tours_cusco';

export const CITIES = [
  { id: 'kyoto', name: 'Kioto', country: 'Japón', cc: 'JP', lat: 35.0116, lng: 135.7681, blurb: 'La antigua capital imperial: templos, geishas de Gion, samuráis y mil años de historia.' },
  { id: 'tokyo', name: 'Tokio', country: 'Japón', cc: 'JP', lat: 35.6812, lng: 139.7671, blurb: 'De la Edo de los shōgun a una de las ciudades más grandes del mundo, barrio por barrio.' },
  { id: 'nara', name: 'Nara', country: 'Japón', cc: 'JP', lat: 34.6851, lng: 135.8329, blurb: 'La primera capital permanente de Japón, con su Gran Buda y sus ciervos sagrados.' },
  { id: 'laserena', name: 'La Serena', country: 'Chile', cc: 'CL', lat: -29.9027, lng: -71.252, blurb: 'La segunda ciudad más antigua de Chile: iglesias de piedra, piratas, una revolución y un faro frente al Pacífico.' },
  { id: 'coquimbo', name: 'Coquimbo', country: 'Chile', cc: 'CL', lat: -29.9533, lng: -71.3436, blurb: 'El puerto del cobre: corsarios, comerciantes ingleses, un fuerte frente al mar y una cruz gigante.' },
  { id: 'copiapo', name: 'Copiapó', country: 'Chile', cc: 'CL', lat: -27.3665, lng: -70.332, blurb: 'La ciudad de la plata de Chañarcillo y de la revolución de 1859.' },
  { id: 'roma', name: 'Roma', country: 'Italia', cc: 'IT', lat: 41.8986, lng: 12.4769, blurb: 'Veintisiete siglos de historia: césares, papas, plazas y fuentes.' },
  { id: 'madrid', name: 'Madrid', country: 'España', cc: 'ES', lat: 40.4168, lng: -3.7038, blurb: 'La capital de los Austrias, de Cervantes, del Dos de Mayo y del Prado.' },
  { id: 'rio', name: 'Río de Janeiro', country: 'Brasil', cc: 'BR', lat: -22.9068, lng: -43.1729, blurb: 'Una corte imperial, la herencia africana, la samba, el fútbol y las playas más famosas del mundo.' },
  { id: 'buzios', name: 'Búzios', country: 'Brasil', cc: 'BR', lat: -22.7560, lng: -41.8870, blurb: 'Un pueblo de pescadores que Brigitte Bardot hizo famoso, con más de veinte playas.' },
  { id: 'floripa', name: 'Florianópolis', country: 'Brasil', cc: 'BR', lat: -27.5954, lng: -48.5480, blurb: 'La isla de la magia: fortalezas, colonos de las Azores, brujas y playas.' },
  { id: 'cusco', name: 'Cusco', country: 'Perú', cc: 'PE', lat: -13.5167, lng: -71.9787, blurb: 'El ombligo del mundo: capital de los incas, conquistada y rebelde.' },
  { id: 'machupicchu', name: 'Machu Picchu', country: 'Perú', cc: 'PE', lat: -13.1590, lng: -72.5350, blurb: 'La ciudad de Pachacútec en las nubes, y el viajero que la mostró al mundo.' },
];

export const TOURS = [
  {
    "id": "gion",
    "city": "kyoto",
    "category": "Barrios históricos",
    "description": "El barrio de las geiko, las casas de té y el nacimiento del kabuki, con historias de samuráis del fin de una era.",
    "cover": "tatsumi",
    "badge": "Popular",
    "stamp": {
      "shape": "pill",
      "color": "#D9485F",
      "icon": "lantern"
    },
    "name": "Gion: geishas, samuráis y kabuki",
    "intro": "Bienvenido a Gion, el barrio de las geiko y las casas de té de Kioto. Vamos a caminar desde el río Kamo hasta el parque Maruyama, siguiendo el rastro del kabuki, de las maiko y de los últimos samuráis. Te voy guiando.",
    "outro": "Aquí termina el recorrido por Gion. Caminaste por las calles donde nació el kabuki, donde las geiko siguen trabajando y donde se tramó el fin de los samuráis. Gracias por caminar conmigo.",
    "stops": [
      {
        "id": "ikedaya",
        "optional": true,
        "guide": "Primera parada: el lugar del antiguo Ikedaya, en la calle Sanjō, cerca del río Kamo. Si no estás ahí, toca Cómo llegar."
      },
      {
        "id": "okuni",
        "guide": "Camina hacia el sur por la orilla del río Kamo hasta el puente de Shijō y crúzalo hacia el este. La estatua de la bailarina está al terminar el puente.",
        "optional": false
      },
      {
        "id": "minamiza",
        "optional": true,
        "guide": "Cruza la calle: el gran edificio con aire de castillo, justo enfrente, es el teatro Minamiza."
      },
      {
        "id": "tatsumi",
        "guide": "Ahora camina hacia el noreste unos trescientos metros, hasta el canal Shirakawa y su pequeño puente de piedra rodeado de sauces.",
        "optional": false
      },
      {
        "id": "kanikakuni",
        "optional": true,
        "guide": "Camina por la orilla del canal hacia el oeste, unos cincuenta metros. Busca una piedra grande con un poema grabado."
      },
      {
        "id": "ichiriki",
        "guide": "Vuelve a la avenida Shijō y camina hacia el este hasta una casa de muros rojo oscuro en una esquina. Ahí empieza la calle Hanamikoji.",
        "optional": false
      },
      {
        "id": "kaburenjo",
        "optional": true,
        "guide": "Baja por Hanamikoji hacia el sur, unos trescientos metros. El teatro de las geiko está a la izquierda, detrás de un jardín."
      },
      {
        "id": "kenninji",
        "guide": "Sigue hasta el final de Hanamikoji y entra al recinto del templo Kennin-ji por su puerta norte.",
        "optional": false
      },
      {
        "id": "yasui",
        "optional": true,
        "guide": "Sal de Kennin-ji por el lado este y camina unos doscientos metros hacia el sureste, hasta un pequeño santuario lleno de papeles blancos."
      },
      {
        "id": "yasakato",
        "guide": "Sube hacia el este por las calles de piedra, unos trescientos metros. La pagoda de cinco pisos te va a aparecer entre las casas.",
        "optional": false
      },
      {
        "id": "yasaka",
        "guide": "Desde la pagoda camina hacia el norte por las calles de piedra, unos seiscientos metros, hasta el santuario Yasaka.",
        "optional": false
      },
      {
        "id": "maruyama",
        "guide": "Atraviesa el santuario hacia el este y sal al parque Maruyama. El gran cerezo llorón está en el centro.",
        "optional": false
      }
    ]
  },
  {
    "id": "palacio",
    "city": "kyoto",
    "category": "Palacios y castillos",
    "description": "Durante más de quinientos años los emperadores vivieron detrás de estos muros. Puertas, batallas y el salón de las coronaciones.",
    "cover": "shishinden",
    "stamp": {
      "shape": "square",
      "color": "#6B5BD2",
      "icon": "palace"
    },
    "name": "Palacio Imperial de Kioto",
    "intro": "Bienvenido al recorrido del Palacio Imperial de Kioto. Durante más de quinientos años, los emperadores de Japón vivieron detrás de estos muros. Te voy a ir guiando parada por parada. Cuando llegues a cada punto, te contaré su historia.",
    "stops": [
      {
        "id": "sakaimachi",
        "guide": "Primera parada: la puerta Sakaimachi, la entrada sur del parque Kyoto Gyoen, sobre la calle Marutamachi. Si no estás ahí, toca el botón Cómo llegar y Google Maps te lleva.",
        "optional": false
      },
      {
        "id": "kenreimon",
        "guide": "Ahora camina derecho hacia el norte por el gran camino de gravilla, unos seiscientos metros. Al fondo verás un muro largo color crema, con cinco líneas blancas horizontales: esas líneas indican el rango más alto, el de la casa imperial. La puerta del centro de ese muro es Kenreimon. Ahí te espero.",
        "optional": true
      },
      {
        "id": "hamaguri",
        "guide": "Ahora gira a la izquierda, hacia el oeste. Camina unos doscientos cincuenta metros, dejando atrás la esquina del muro, hasta la puerta del parque que da a la avenida Karasuma. Es una puerta grande de madera oscura, con refuerzos de hierro.",
        "optional": false
      },
      {
        "id": "seishomon",
        "guide": "Vuelve hacia el muro del palacio y camina hacia el norte, siguiéndolo por su lado oeste, unos cuatrocientos metros. Busca la fila de visitantes y el control de seguridad: esa es la puerta Seishomon, la entrada al palacio.",
        "optional": false
      },
      {
        "id": "shishinden",
        "guide": "Entra, pasa el control y sigue la ruta señalizada. Pasarás por el pórtico de carruajes y las salas de espera de los nobles. Avanza hasta ver un gran patio de arena blanca con un salón enorme al fondo y dos árboles frente a su escalera. Ese es el Shishinden.",
        "optional": false
      }
    ],
    "outro": "Aquí termina el recorrido del Palacio Imperial. Desde estos muros se gobernó, al menos en nombre, Japón durante siglos, y aquí se vivieron los últimos días del Japón de los samuráis. Gracias por caminar conmigo. Si te queda energía, el resto del palacio y sus jardines siguen por la ruta señalizada."
  },
  {
    "id": "kiyomizu",
    "city": "kyoto",
    "category": "Templos",
    "description": "El templo del agua pura, su escenario de madera a 13 metros y las calles de piedra de Higashiyama.",
    "cover": "kiyo_hondo",
    "badge": "Imperdible",
    "stamp": {
      "shape": "circle",
      "color": "#2E9E6A",
      "icon": "pagoda"
    },
    "name": "Kiyomizu-dera y Higashiyama",
    "intro": "Bienvenido a Kiyomizu-dera, el templo del agua pura, uno de los lugares más queridos de Japón y Patrimonio de la Humanidad. Vamos a recorrer el templo desde su gran puerta roja y luego bajar por las calles de piedra hasta la pagoda de Yasaka. Te voy guiando.",
    "stops": [
      {
        "id": "kiyo_niomon",
        "guide": "Primera parada: la gran puerta roja de Kiyomizu-dera, al final de la cuesta Kiyomizu-zaka, la calle de tiendas que sube al templo. Si no estás ahí, toca Cómo llegar.",
        "optional": false
      },
      {
        "id": "kiyo_pagoda",
        "guide": "Sube las escaleras de la puerta y sigue hacia la derecha. A pocos pasos verás la pagoda bermellón de tres pisos.",
        "optional": true
      },
      {
        "id": "kiyo_hondo",
        "guide": "Sigue el camino principal hacia el este. Pasarás la boletería: la entrada al salón principal es pagada. Continúa hasta salir a la gran terraza de madera.",
        "optional": false
      },
      {
        "id": "kiyo_okunoin",
        "guide": "Sal del salón principal y sigue el camino que bordea la ladera hacia el sureste. A unos cien metros está el Okunoin. Cuando llegues, date vuelta para ver el escenario.",
        "optional": false
      },
      {
        "id": "kiyo_otowa",
        "guide": "Baja por las escaleras de piedra que salen cerca del Okunoin. Al pie del escenario verás una fila de gente frente a tres chorros de agua: es la cascada Otowa.",
        "optional": false
      },
      {
        "id": "sannenzaka",
        "guide": "Ahora sal del templo de vuelta por la puerta roja y baja por la calle de tiendas. A unos doscientos metros, a mano derecha, verás unas escaleras de piedra que bajan: ese es Sannenzaka. Cuidado con los escalones.",
        "optional": false
      },
      {
        "id": "ninenzaka",
        "guide": "Baja por Sannenzaka hasta el final de la cuesta y sigue por la calle de piedra hacia la izquierda. En unos cien metros entras a Ninenzaka.",
        "optional": true
      },
      {
        "id": "yasakato",
        "guide": "Al final de Ninenzaka sigue las calles de piedra hacia el sur, unos doscientos metros. La pagoda de cinco pisos te va a aparecer de frente, entre las casas.",
        "optional": false
      }
    ],
    "outro": "Aquí termina el recorrido de Kiyomizu. Recorriste un templo fundado hace más de mil doscientos años, bebiste del agua que le dio su nombre y bajaste por calles donde, dicen, no conviene tropezar. Si te quedan energías, desde aquí puedes seguir hacia Gion caminando hacia el norte."
  },
  {
    "id": "arashiyama",
    "city": "kyoto",
    "category": "Naturaleza",
    "badge": "Popular",
    "description": "El puente donde cruza la luna, el templo del dragón celestial y el famoso bosque de bambú que suena como el mar.",
    "cover": "chikurin",
    "stamp": {
      "shape": "hex",
      "color": "#2E7D4F",
      "icon": "bamboo"
    },
    "name": "Arashiyama: el bosque de bambú",
    "intro": "Bienvenido a Arashiyama, el rincón de las montañas y el río al oeste de Kioto, donde los nobles venían a contemplar la luna hace más de mil años. Vamos a cruzar el puente, visitar el templo del dragón y caminar por el bosque de bambú. Te voy guiando.",
    "outro": "Aquí termina el recorrido por Arashiyama. Cruzaste el puente de la luna, conociste la historia de un shōgun arrepentido y escuchaste uno de los sonidos protegidos de Japón. Gracias por caminar conmigo.",
    "stops": [
      {
        "id": "togetsukyo",
        "optional": false,
        "guide": "Primera parada: el puente Togetsukyō, sobre el río. Si llegaste en tren a Arashiyama, está a pocos minutos a pie. Si no estás ahí, toca Cómo llegar."
      },
      {
        "id": "tenryuji",
        "optional": false,
        "guide": "Desde el puente, camina hacia el norte por la calle principal de Arashiyama, unos trescientos metros. La entrada de Tenryū-ji está sobre esa misma calle. El jardín y los salones son pagados."
      },
      {
        "id": "nonomiya",
        "optional": true,
        "guide": "Ahora ve hacia el bosque de bambú. Puedes salir por la puerta norte de Tenryū-ji, que da al sendero, o volver a la calle principal y entrar por el camino de bambú. El santuario del torii oscuro está a la orilla del sendero."
      },
      {
        "id": "chikurin",
        "optional": false,
        "guide": "Sigue el sendero de bambú hacia el oeste. Vas a entrar al tramo más alto y denso del bosque."
      },
      {
        "id": "okochi",
        "optional": true,
        "guide": "Sigue el sendero de bambú hasta el final, donde el camino sube hacia el monte Ogura. Allí está la entrada a la villa Ōkōchi Sansō."
      }
    ]
  },
  {
    "id": "kinkaku",
    "city": "kyoto",
    "category": "Templos",
    "badge": "Imperdible",
    "description": "El pabellón cubierto de oro del shōgun Yoshimitsu, su incendio y renacimiento, y el misterioso jardín de quince piedras de Ryōan-ji.",
    "cover": "kinkaku_view",
    "stamp": {
      "shape": "circle",
      "color": "#C9962C",
      "icon": "pavilion"
    },
    "name": "El Pabellón Dorado y Ryōan-ji",
    "intro": "Bienvenido al Pabellón Dorado, el sueño de oro de un shōgun, y uno de los lugares más famosos de Japón. Recorreremos su jardín y luego caminaremos hasta el jardín de piedras más enigmático del país. Te voy guiando.",
    "outro": "Aquí termina el recorrido. Viste el oro de un shōgun, conociste su incendio y su renacimiento, y te sentaste frente a quince piedras que nunca se dejan ver todas juntas. Gracias por caminar conmigo.",
    "stops": [
      {
        "id": "kinkaku_view",
        "optional": false,
        "guide": "Primera parada: el Pabellón Dorado. Entra al templo, pasa la boletería y sigue el camino: en pocos pasos se abre el estanque con el pabellón al frente."
      },
      {
        "id": "kinkaku_pine",
        "optional": false,
        "guide": "Sigue el sendero a lo largo del estanque, acercándote al pabellón. Junto al edificio del templo verás un pino enorme con forma de barco."
      },
      {
        "id": "anmintaku",
        "optional": true,
        "guide": "Continúa por el camino que sube por detrás del pabellón, entre musgo y árboles. Busca un pequeño estanque con una islita en el centro."
      },
      {
        "id": "sekkatei",
        "optional": true,
        "guide": "Sigue subiendo por el sendero. Arriba encontrarás una casita de té con techo de paja."
      },
      {
        "id": "ryoanji",
        "optional": false,
        "guide": "Sal del templo y toma la calle Kinukake no michi hacia el suroeste, unos veinte minutos a pie. Su nombre significa el camino cubierto de seda: se cuenta que un emperador quiso ver nieve en pleno verano sobre el monte Kinugasa y mandó cubrirlo con seda blanca. Al final de la calle llegarás a Ryōan-ji. La entrada es pagada."
      }
    ]
  }
];

TOURS.push(...TOURS_TOKYO_NARA, ...TOURS_ROMA, ...TOURS_MADRID, ...TOURS_RIO, ...TOURS_BUZIOS, ...TOURS_FLORIPA, ...TOURS_CUSCO, ...TOURS_LASERENA);

// Partituras de intro y cierre de las historias inmersivas
for (const t of TOURS) {
  if (SCORES[`${t.id}:intro`]) t.introScore = SCORES[`${t.id}:intro`];
  if (SCORES[`${t.id}:outro`]) t.outroScore = SCORES[`${t.id}:outro`];
}

// Mejor momento para hacer cada recorrido: temprano | manana | tarde | noche
export const BEST_TIME = {
  gion: { slots: ['noche'], note: 'Al anochecer se encienden los faroles y salen las geiko y maiko rumbo a sus citas: así era la vida nocturna que conocieron los samuráis.' },
  palacio: { slots: ['manana'], note: 'Los jardines abren a las 9:00 y cierran temprano en invierno. Por la mañana hay luz suave y poca gente.' },
  kiyomizu: { slots: ['temprano'], note: 'El templo abre a las 6:00. Antes de las 8:00 tienes el escenario casi para ti; a media mañana se llena.' },
  arashiyama: { slots: ['temprano'], note: 'Ve lo más temprano posible: después de las 9:00 el bosque de bambú se llena de gente.' },
  kinkaku: { slots: ['manana'], note: 'Abre a las 9:00. Llega a esa hora para ver el pabellón con el sol de frente y antes de los grupos.' },
  asakusa: { slots: ['temprano', 'noche'], note: 'Temprano evitas las multitudes. De noche las tiendas cierran, pero el templo se ilumina y queda casi vacío.' },
  meiji: { slots: ['temprano'], note: 'El santuario abre al amanecer. Temprano el bosque está en silencio; la calle Takeshita se anima desde las 11:00.' },
  edo: { slots: ['manana'], note: 'Los Jardines del Este abren a las 9:00 y cierran a las 16:00 en invierno. Cerrados los lunes y viernes.' },
  shibuya: { slots: ['tarde', 'noche'], note: 'Ven al atardecer: ves la estatua y el mural con luz, el cruce encendido de noche, y Nonbei Yokochō abre desde las 18:00.' },
  'copiapo-1859': { slots: ['tarde'], note: 'Por la tarde, cuando baja el calor del desierto. Son unos 2 km: de la Plaza Prat por calle Atacama hasta la Alameda.' },
  'laserena-1680': { slots: ['tarde'], note: 'Al atardecer, con la luz cálida sobre la piedra de las iglesias, es más fácil imaginar la ciudad de 1680. Son unos 1,2 km por el centro histórico.' },
  ueno: { slots: ['manana'], note: 'El santuario abre a las 9:00 y en invierno el recinto interior cierra a las 16:30. Por la mañana el parque está tranquilo.' },
  koishikawa: { slots: ['manana', 'tarde'], note: 'Abre de 9:00 a 17:00 (última entrada 16:30). A fines de noviembre los arces del puente rojo están en su mejor momento.' },
  shinjuku: { slots: ['tarde', 'noche'], note: 'El gato aparece desde las 7:00 hasta pasada la medianoche, pero de noche la pantalla luce mucho más. Omoide Yokochō se anima al anochecer.' },
  'roma-antigua': { slots: ['temprano', 'tarde'], note: 'Temprano evitas el calor y las multitudes del Coliseo; al atardecer, la terraza sobre el Foro es espectacular. Son unos 2 km, todo por fuera y sin entradas.' },
  'roma-centro': { slots: ['temprano', 'noche'], note: 'Antes de las 9:00 la Fontana di Trevi está casi vacía y no se paga para bajar al borde. De noche las plazas se iluminan y se llenan de vida.' },
  'roma-vaticano': { slots: ['manana'], note: 'Empieza temprano: la basílica abre a las 7:00 y la fila crece rápido. Así llegas al Trastévere a la hora de almorzar. Los miércoles en la mañana hay audiencia del papa y la plaza se cierra.' },
  'madrid-austrias': { slots: ['manana'], note: 'Por la mañana, para entrar al Palacio Real temprano. Son unos 2 km.' },
  'madrid-arte': { slots: ['manana', 'tarde'], note: 'Elige un museo para entrar; los tres juntos no caben en un día. El Prado es gratis las dos últimas horas, y el Reina Sofía desde las 19:00 (cierra los martes).' },
  'madrid-letras': { slots: ['tarde'], note: 'A media tarde, para terminar con una caña en la Plaza de Santa Ana. La Casa de Lope de Vega cierra los lunes y se visita con reserva.' },
  'madrid-noche': { slots: ['noche'], note: 'Empieza después de las 21:00, cuando se encienden los letreros; los madrileños cenan tarde, hacia las 22:00.' },
  'madrid-dosdemayo': { slots: ['manana', 'tarde'], note: 'Son unos 4 km; el último tramo conviene hacerlo en metro. La ermita de Goya cierra los lunes.' },
  'madrid-cervantes': { slots: ['tarde'], note: 'Un paseo corto, de 1 km, por el Barrio de las Letras.' },
  'madrid-alcazar': { slots: ['tarde'], note: 'Al atardecer, con la luz sobre el palacio. Es un circuito corto, de 1 km.' },
  'rio-centro': { slots: ['manana'], note: 'Un día de semana por la mañana: el Real Gabinete cierra los domingos y el centro se vacía los fines de semana. Son unos 2,5 km.' },
  'rio-lapa': { slots: ['tarde'], note: 'Por la tarde, para llegar a las ruinas con la luz del atardecer. Hay subidas; puedes volver en el tranvía.' },
  'rio-playas': { slots: ['tarde'], note: 'Empieza unas tres horas antes de la puesta de sol, para llegar al Arpoador a tiempo. Son unos 4 km.' },
  'rio-africa': { slots: ['manana'], note: 'De martes a viernes por la mañana, con el Instituto Pretos Novos abierto. El Museo del Mañana cierra los miércoles.' },
  'rio-corte': { slots: ['manana', 'tarde'], note: 'Un circuito muy corto, de 300 metros, alrededor de la Praça XV.' },
  'rio-africa-1888': { slots: ['manana', 'tarde'], note: 'De día, con calma. Son 1,5 km por la zona portuaria.' },
  'rio-baile': { slots: ['tarde'], note: 'Unos 4 km; el tramo hasta el Campo de Santana conviene hacerlo en el VLT. De jueves a domingo puedes sumar el barco a la Isla Fiscal.' },
  'rio-maracanazo': { slots: ['manana', 'tarde'], note: 'Una vuelta de 1,5 km alrededor del estadio. En días de partido hay mucha gente: mejor otro día, o antes de un partido.' },
  'buzios-centro': { slots: ['manana', 'tarde'], note: 'Por la mañana, con los pescadores en la playa, o al atardecer, para terminar en el muelle de los Ossos. Son unos 2 km.' },
  'buzios-playas': { slots: ['manana'], note: 'Temprano, antes de que Azeda y João Fernandes se llenen. Lleva traje de baño: hay tiempo para nadar en cada playa.' },
  'buzios-noche': { slots: ['noche'], note: 'Después de las 21:00; los fines de semana y en verano la calle se llena hasta la madrugada.' },
  'buzios-sur': { slots: ['tarde'], note: 'Por la tarde, para llegar a Porto da Barra antes de la puesta de sol. Se hace en auto, taxi o bus.' },
  'buzios-bardot': { slots: ['manana', 'tarde'], note: 'Un paseo de 2,5 km por la orilla del centro.' },
  'buzios-ballenas': { slots: ['manana', 'tarde'], note: 'Un circuito corto, de 600 metros. Entre junio y noviembre, mira el mar: es temporada de ballenas.' },
  'buzios-tamoios': { slots: ['manana'], note: 'Unos 3 km con senderos y subidas; puedes bañarte en cada playa.' },
  'buzios-rasa': { slots: ['manana', 'tarde'], note: 'Se hace en auto o taxi: las paradas están a varios kilómetros unas de otras, lejos del centro.' },
  'floripa-centro': { slots: ['tarde'], note: 'Por la tarde, para llegar al puente con el atardecer. El Mercado Público cierra temprano los domingos.' },
  'floripa-lagoa': { slots: ['manana', 'tarde'], note: 'Se hace en auto o bus. Por la tarde las dunas tienen mejor luz; quédate a comer en la Lagoa.' },
  'floripa-santoantonio': { slots: ['tarde'], note: 'Por la tarde, para terminar con el atardecer sobre la bahía. Son unos 2 km.' },
  'floripa-norte': { slots: ['manana', 'tarde'], note: 'Se hace en auto o bus. Por la mañana, la fortaleza; por la tarde, la playa.' },
  'floripa-1777': { slots: ['manana', 'tarde'], note: 'Se hace en auto: son unos 30 km entre Canasvieiras y el centro.' },
  'floripa-1894': { slots: ['manana', 'tarde'], note: 'Un paseo corto por el centro, de 1,5 km. El Museo Histórico del Palacio Cruz e Sousa cierra los lunes.' },
  'floripa-bruxas': { slots: ['tarde'], note: 'Se hace en auto. Termina en Itaguaçu al atardecer, la hora de las brujas.' },
  'cusco-centro': { slots: ['manana'], note: 'Por la mañana: el Qorikancha abre los domingos solo por la tarde. Camina despacio por la altura. Son unos 2 km.' },
  'cusco-sanblas': { slots: ['tarde'], note: 'Por la tarde, para terminar en el mirador de San Cristóbal al atardecer. Hay cuestas empinadas.' },
  'cusco-sacsayhuaman': { slots: ['manana'], note: 'Por la mañana, con menos gente; cierra a las 17:30. Necesitas el Boleto Turístico.' },
  'cusco-valle': { slots: ['manana'], note: 'Un día completo, en auto o tour. Pisac tiene mercado todos los días, más grande los domingos.' },
  'cusco-pachacutec': { slots: ['manana', 'tarde'], note: 'Un paseo de 1,5 km por el centro.' },
  'cusco-1533': { slots: ['manana', 'tarde'], note: 'Un paseo de 1,5 km por el centro.' },
  'cusco-1536': { slots: ['manana'], note: 'Unos 2 km, con la subida a Sacsayhuamán; necesitas el Boleto Turístico para los capítulos 3 y 4.' },
  'cusco-1781': { slots: ['tarde'], note: 'Un paseo de 1,5 km por el centro, con una subida al mirador de Santa Ana.' },
  'machupicchu-ciudadela': { slots: ['manana'], note: 'Entra temprano. El orden de las paradas depende del circuito y la ruta de tu boleto.' },
  'machupicchu-pueblo': { slots: ['tarde'], note: 'La tarde de llegada, o al volver de la ciudadela, para terminar en los baños termales.' },
  'machupicchu-bingham': { slots: ['manana'], note: 'El capítulo uno se escucha en el pueblo; los demás, dentro de la ciudadela.' },
  'machupicchu-1450': { slots: ['manana'], note: 'Dentro de la ciudadela; el orden puede variar según tu circuito.' },
  'laserena-centro': { slots: ['manana', 'tarde'], note: 'De martes a sábado, con los museos abiertos. Son unos 2,5 km; el jardín japonés cobra entrada.' },
  'laserena-avmar': { slots: ['tarde'], note: 'Por la tarde, para terminar con el atardecer en la playa. Son unos 4 km; ideal en bicicleta.' },
  'coquimbo-puerto': { slots: ['tarde', 'noche'], note: 'Por la tarde, para subir a la cruz con luz, y bajar al Barrio Inglés de noche. Hay subidas fuertes.' },
  'laserena-elqui': { slots: ['manana'], note: 'Todo un día en auto: sal temprano de La Serena. Si pruebas pisco, que maneje otro.' },
  'laserena-1549': { slots: ['manana', 'tarde'], note: 'Un paseo de 1,5 km por el centro. El Museo Arqueológico cierra los lunes.' },
  'laserena-1851': { slots: ['tarde'], note: 'Un paseo de 1,2 km alrededor de la Plaza de Armas.' },
  'laserena-plan': { slots: ['tarde'], note: 'Por la tarde, para llegar al faro con el atardecer. Son unos 2,5 km.' },
  'coquimbo-cobre': { slots: ['manana', 'tarde'], note: 'Se hace en auto: unos 10 km entre La Herradura y el Fuerte Lambert.' },
  'madrid-1936': { slots: ['tarde'], note: 'Son unos 3 km, del Templo de Debod a la Puerta del Sol.' },
  'roma-incendio': { slots: ['tarde', 'noche'], note: 'Al atardecer, con el Coliseo iluminado al final, la historia gana fuerza. Son unos 1,5 km, todo por fuera y sin entradas.' },
  'roma-saqueo': { slots: ['temprano', 'tarde'], note: 'Temprano, antes de que se llene la Plaza de San Pedro, o al atardecer. Son unos 1,3 km, todo por fuera. Los miércoles en la mañana hay audiencia del papa y la plaza se cierra.' },
  'roma-circo': { slots: ['temprano', 'tarde'], note: 'Temprano, antes de que se formen las filas, o al atardecer. Es un circuito corto, de unos 800 m, alrededor del Coliseo.' },
  'roma-noche': { slots: ['noche'], note: 'Empieza después de las 21:00: después de las 22:00 la Fontana di Trevi está casi vacía y no se paga para bajar al borde.' },
  'roma-aventino': { slots: ['tarde'], note: 'Empieza a media tarde para ver el atardecer en el Jardín de los Naranjos y terminar comiendo en Testaccio (el mercado cierra temprano; el barrio sigue con trattorias).' },
  'roma-monti': { slots: ['manana'], note: 'Por la mañana: San Pedro Encadenado y San Clemente cierran a mediodía.' },
  'roma-idus': { slots: ['tarde', 'noche'], note: 'Al atardecer, con las ruinas iluminadas, la historia se vive mejor. Son unos 1,2 km, de Campo de Fiori al Capitolio, todo por fuera.' },
  nara: { slots: ['manana'], note: 'El Gran Buda abre a las 8:00 en invierno. Por la mañana los ciervos están más tranquilos y hay menos grupos.' },
};
TOURS.forEach((t) => { if (BEST_TIME[t.id]) t.when = BEST_TIME[t.id]; });
