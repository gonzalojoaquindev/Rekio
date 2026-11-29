// Historias inmersivas listas para usar: texto, partitura, ilustración y duración, resueltos desde
// data/immersive.js (las que reutilizan un capítulo toman todo de ese capítulo).
import { IMMERSIVE } from './data/immersive';
import { PLACES } from './data/places';
import { SCORES } from './data/scores';

const place = (id) => PLACES.find((p) => p.id === id);

export const IMMERSIVES = IMMERSIVE.map((im) => {
  const ch = im.chapterOf ? place(im.chapterOf) : null;
  const story = (im.story || (ch && ch.story) || '').trim();
  return {
    ...im,
    story,
    art: im.art || (ch && ch.art) || null,
    score: im.score || SCORES[im.chapterOf || im.id] || [],
    // La voz épica lee unos 12 caracteres por segundo
    mins: Math.max(1, Math.round(story.length / 12 / 60)),
  };
});

export const immersiveById = (id) => IMMERSIVES.find((x) => x.id === id);
export const immersivesAt = (placeId) => IMMERSIVES.filter((x) => x.placeId === placeId);
// Historias que se ofrecen en las paradas de un recorrido (para grabarlas y descargarlas con él)
export const immersivesOfTour = (tour) => tour.stops.flatMap((s) => immersivesAt(s.id));
