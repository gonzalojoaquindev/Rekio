// Ciudades agrupadas por país para Explora, y lo que muestra la tarjeta de cada una.
import { TOURS, CITIES } from './data/tours';
import { PLACES } from './data/places';
import { distanceM, placeById } from './geo';

// Orden de los países cuando no sabemos dónde estás (el tuyo va siempre primero)
const COUNTRY_ORDER = ['CL', 'PE', 'BR', 'ES', 'IT', 'JP'];

export const cityTours = (city) => TOURS.filter((t) => t.city === city && t.unit !== 'capitulo');
export const cityStories = (city) => TOURS.filter((t) => t.city === city && t.unit === 'capitulo');

// Foto de la ciudad: la portada de su primer recorrido (o de su primera historia)
export function cityCover(city) {
  const t = cityTours(city)[0] || cityStories(city)[0];
  return t ? placeById(t.cover) : PLACES.find((p) => p.city === city);
}

export function cityMeta(city) {
  const r = cityTours(city).length;
  const h = cityStories(city).length;
  const parts = [];
  if (r) parts.push(`${r} ${r === 1 ? 'recorrido' : 'recorridos'}`);
  if (h) parts.push(`${h} ${h === 1 ? 'historia' : 'historias'}`);
  return parts.join(' · ');
}

// [{ cc, name, cities: [...] }]: tu país primero y, dentro de cada país, la ciudad más cercana primero
export function countriesFor(here) {
  const withContent = CITIES.filter((c) => TOURS.some((t) => t.city === c.id));
  const nearest = here ? [...withContent].sort((a, b) => distanceM(here, a) - distanceM(here, b))[0] : null;
  const ccs = [...new Set(withContent.map((c) => c.cc))].sort((a, b) => {
    if (nearest && a === nearest.cc) return -1;
    if (nearest && b === nearest.cc) return 1;
    const ia = COUNTRY_ORDER.indexOf(a), ib = COUNTRY_ORDER.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
  return ccs.map((cc) => {
    const cities = withContent.filter((c) => c.cc === cc);
    if (here) cities.sort((a, b) => distanceM(here, a) - distanceM(here, b));
    return { cc, name: cities[0].country, cities, here: !!nearest && nearest.cc === cc };
  });
}

// «Escuchado hace poco»: recorridos a medio camino o terminados y lugares escuchados sueltos, el más reciente primero
export function recentItems(store) {
  const items = [];
  const seen = new Set();
  Object.entries(store.progress || {}).forEach(([id, p]) => {
    if (!TOURS.some((t) => t.id === id)) return;
    seen.add(id);
    items.push({ kind: 'tour', id, date: p.date || '', pos: p.pos || 0 });
  });
  [...(store.completed || [])].reverse().forEach((c) => {
    if (seen.has(c.tourId) || !TOURS.some((t) => t.id === c.tourId)) return;
    seen.add(c.tourId);
    items.push({ kind: 'tour', id: c.tourId, date: c.date || '', done: true });
  });
  (store.recentPlaces || []).forEach((r) => {
    if (placeById(r.id)) items.push({ kind: 'place', id: r.id, date: r.date || '' });
  });
  return items.sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 10);
}
