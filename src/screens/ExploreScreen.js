import React, { useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from '../components/Icon';
import { ScreenTitle, SectionTitle, Chip, TourCard, PlaceCard, HList, useNow } from '../components/ui';
import { useGlossary } from '../components/Glossary';
import { C, R, shadow } from '../theme';
import { TOURS, CITIES } from '../data/tours';
import { PLACES } from '../data/places';
import { distanceM } from '../geo';
import { useTour } from '../tour';
import { useStore, earnedStamps } from '../store';
import { cityPlaces } from '../components/CityCatalog';
import { categoriesFor } from '../data/categories';

const norm = (s) =>
  (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

// Ciudades con catálogo completo: sin búsqueda se muestran solo los lugares de sus recorridos
const CATALOG_CITIES = ['roma', 'madrid', 'rio', 'buzios', 'floripa', 'cusco', 'machupicchu', 'laserena', 'coquimbo'];
// Palabras de cada texto, calculadas una sola vez (antes se recalculaban con cada letra escrita)
const TOK = new Map();
const tokensOf = (text) => {
  let t = TOK.get(text);
  if (!t) TOK.set(text, (t = norm(text).split(/[^a-z0-9ñ]+/)));
  return t;
};
// Palabras que no ayudan a buscar
const STOP = new Set(['de', 'del', 'la', 'las', 'el', 'los', 'en', 'y', 'a', 'do', 'da', 'dos', 'das']);

export default function ExploreScreen({ openTour, openPlace, openCity }) {
  const insets = useSafeAreaInsets();
  const { here: rawHere } = useTour();
  // Posición redondeada a ~100 m: la lista no se recalcula con cada pequeño movimiento
  const hk = rawHere ? `${rawHere.lat.toFixed(3)},${rawHere.lng.toFixed(3)}` : '';
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const here = useMemo(() => rawHere, [hk]);
  const store = useStore();
  const [q, setQ] = useState('');
  // Ciudad elegida desde las sugerencias: se muestra solo esa ciudad
  const [onlyCity, setOnlyCity] = useState(null);
  const changeQ = (t) => {
    setQ(t);
    setOnlyCity(null);
  };
  const pickCity = (c) => {
    setQ(c.name);
    setOnlyCity(c.id);
  };
  const [cat, setCat] = useState('Todo');
  // Las ciudades se van mostrando de a poco al bajar, para que la pestaña abra rápido
  const [shown, setShown] = useState(3);
  const onScroll = ({ nativeEvent: e }) => {
    if (e.layoutMeasurement.height + e.contentOffset.y > e.contentSize.height - 900) setShown((n) => n + 3);
  };
  const done = earnedStamps(store.completed);
  const now = useNow();
  const { openList } = useGlossary();

  const categories = useMemo(() => ['Todo', ...Array.from(new Set(TOURS.map((t) => t.category)))], []);

  // Búsqueda por palabras: «rio janeiro» o «Río de Janeiro» encuentran lo mismo
  const words = norm(q).split(/[^a-z0-9ñ]+/).filter((w) => w.length > 1 && !STOP.has(w));
  const matches = (text) => {
    if (!words.length) return norm(text).includes(norm(q));
    // Cada palabra debe empezar una palabra del texto: «rio» encuentra «Río», no «imperio»
    const tokens = tokensOf(text);
    return words.every((w) => tokens.some((t) => t.startsWith(w)));
  };
  // Ciudades cuyo nombre o país coincide con la búsqueda: se muestran completas
  const cityHit = useMemo(
    () => new Set(CITIES.filter((c) => matches(`${c.name} ${c.country}`)).map((c) => c.id)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q]
  );
  const tours = useMemo(
    () =>
      TOURS.filter(
        (t) =>
          (cat === 'Todo' || t.category === cat) &&
          (!q || (onlyCity ? t.city === onlyCity : cityHit.has(t.city) || matches(`${t.name} ${t.description} ${t.category}`)))
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q, cat, onlyCity, cityHit]
  );
  // Sin búsqueda: los lugares de los recorridos (los del catálogo completo están en «Todo <ciudad>»)
  const stopIds = useMemo(() => new Set(TOURS.flatMap((t) => t.stops.map((s) => s.id))), []);
  const defaultPlace = (p) => !p.id.startsWith('tt_') && (!CATALOG_CITIES.includes(p.city) || stopIds.has(p.id));
  const places = useMemo(
    () =>
      PLACES.filter((p) =>
        !q ? defaultPlace(p) : onlyCity ? p.city === onlyCity && defaultPlace(p) : cityHit.has(p.city) ? defaultPlace(p) : matches(`${p.name} ${p.jp} ${p.short || ''} ${p.story}`)
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q, onlyCity, cityHit]
  );

  const nearby = here
    ? PLACES.map((p) => ({ p, d: distanceM(here, p) }))
        .filter(({ d }) => d < 3000)
        .sort((a, b) => a.d - b.d)
        .slice(0, 8)
    : [];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: C.bg }}
      contentContainerStyle={{ padding: 20, paddingTop: insets.top + 12, paddingBottom: 30 }}
      keyboardShouldPersistTaps="handled"
      onScroll={onScroll}
      scrollEventThrottle={250}
    >
      <View style={st.search}>
        <Icon name="search" size={20} color={C.text} />
        <TextInput
          value={q}
          onChangeText={changeQ}
          placeholder="¿Qué quieres descubrir?"
          placeholderTextColor={C.muted}
          style={st.input}
        />
        {!!q && (
          <TouchableOpacity onPress={() => changeQ('')} hitSlop={12} accessibilityLabel="Borrar búsqueda">
            <Text style={st.clear}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {!!q && !onlyCity && cityHit.size > 0 && (
        <View style={st.suggest}>
          {CITIES.filter((c) => cityHit.has(c.id)).map((c) => (
            <TouchableOpacity key={c.id} style={st.suggestRow} activeOpacity={0.8} onPress={() => pickCity(c)}>
              <Text style={st.suggestPin}>📍</Text>
              <View style={{ flex: 1 }}>
                <Text style={st.suggestName}>{c.name}</Text>
                <Text style={st.suggestSub}>{c.country} · ver solo esta ciudad</Text>
              </View>
              <Text style={st.vocabArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20, marginTop: 14 }}
        contentContainerStyle={{ gap: 8, paddingHorizontal: 20 }}>
        {categories.map((c) => (
          <Chip key={c} label={c} on={cat === c} onPress={() => setCat(c)} />
        ))}
      </ScrollView>

      {!q && (
        <TouchableOpacity style={st.vocab} onPress={openList} activeOpacity={0.85}>
          <Text style={st.vocabIcon}>📖</Text>
          <View style={{ flex: 1 }}>
            <Text style={st.vocabTitle}>Vocabulario</Text>
            <Text style={st.vocabSub}>Daimyō, geiko, shōgun, corsario… lo que necesitas para entender las historias</Text>
          </View>
          <Text style={st.vocabArrow}>›</Text>
        </TouchableOpacity>
      )}

      {!q && nearby.length > 0 && (
        <>
          <SectionTitle sub="Lugares con historia a pocos pasos">Cerca de ti</SectionTitle>
          <HList
            data={nearby}
            keyExtractor={(x) => x.p.id}
            renderItem={({ p, d }) => <PlaceCard place={p} dist={d} heard={store.heard.includes(p.id)} onPress={() => openPlace(p.id)} />}
          />
        </>
      )}

      {(here ? [...CITIES].sort((a, b) => distanceM(here, a) - distanceM(here, b)) : CITIES)
        .filter((city) => (!onlyCity || city.id === onlyCity) && (tours.some((t) => t.city === city.id) || places.some((p) => p.city === city.id)))
        .slice(0, q ? 99 : shown)
        .map((city) => {
        const ct = tours.filter((t) => t.city === city.id);
        const cp = places.filter((p) => p.city === city.id);
        if (!ct.length && !cp.length) return null;
        const all = cityPlaces(city.id);
        const icons = categoriesFor(city.id).filter((c) => all.some((p) => p.cat === c.id)).map((c) => c.icon).join(' ');
        return (
          <View key={city.id}>
            {(!q || onlyCity === city.id || cityHit.has(city.id)) && all.length >= 8 && openCity && (
              <TouchableOpacity style={st.cityAll} activeOpacity={0.85} onPress={() => openCity(city.id)}>
                <View style={{ flex: 1 }}>
                  <Text style={st.cityAllTitle}>Todo {city.name}</Text>
                  <Text style={st.cityAllSub}>{all.length} lugares para elegir, con filtros y mapa</Text>
                  <Text style={st.cityAllIcons}>{icons}</Text>
                </View>
                <Text style={st.vocabArrow}>›</Text>
              </TouchableOpacity>
            )}
            {ct.length > 0 && (
              <>
                <SectionTitle sub={`${city.country} · audioguías a pie con GPS`}>Recorridos en {city.name}</SectionTitle>
                <HList
                  data={ct}
                  renderItem={(t) => <TourCard tour={t} done={!!done[t.id]} myStars={(store.reviews || {})[t.id]?.stars} now={now} onPress={() => openTour(t.id)} />}
                />
              </>
            )}
            {cp.length > 0 && (
              <>
                <SectionTitle sub="Toca un lugar para escuchar su historia">Lugares en {city.name}</SectionTitle>
                <HList
                  data={cp}
                  renderItem={(p) => <PlaceCard place={p} heard={store.heard.includes(p.id)} onPress={() => openPlace(p.id)} />}
                />
              </>
            )}
          </View>
        );
      })}

      {tours.length === 0 && places.length === 0 && (
        <Text style={st.empty}>No encontramos nada con "{q}". Prueba con otra palabra.</Text>
      )}

      <View style={st.soon}>
        <Text style={st.soonTitle}>Pronto, más ciudades</Text>
        <Text style={st.soonText}>
          Rekio ya recorre Roma, Madrid, Kioto, Tokio, Nara, La Serena y Copiapó. Cada nueva ciudad suma recorridos, lugares y estampillas.
        </Text>
      </View>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  cityAll: { flexDirection: 'row', alignItems: 'center', marginTop: 24, padding: 16, borderRadius: 16, backgroundColor: C.text },
  cityAllTitle: { fontSize: 20, fontWeight: '900', color: '#fff' },
  cityAllSub: { fontSize: 14, color: '#E6E6E6', marginTop: 3 },
  cityAllIcons: { fontSize: 18, marginTop: 8, letterSpacing: 2 },
  vocab: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 18, padding: 14, borderRadius: 16, backgroundColor: '#F7F6FF' },
  vocabIcon: { fontSize: 26 },
  vocabTitle: { fontSize: 16, fontWeight: '800', color: C.text },
  vocabSub: { fontSize: 13, color: C.muted, marginTop: 2, lineHeight: 18 },
  vocabArrow: { fontSize: 26, color: C.muted },
  clear: { fontSize: 18, color: C.muted, paddingHorizontal: 4 },
  suggest: { marginTop: 10, backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden', ...shadow, shadowOpacity: 0.1 },
  suggestRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#E6E6E6' },
  suggestPin: { fontSize: 20 },
  suggestName: { fontSize: 16, fontWeight: '800', color: C.text },
  suggestSub: { fontSize: 13, color: C.muted, marginTop: 2 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#fff',
    borderRadius: R.pill,
    paddingHorizontal: 20,
    paddingVertical: 4,
    ...shadow,
    shadowOpacity: 0.14,
  },
  input: { flex: 1, fontSize: 16, color: C.text, paddingVertical: 12 },
  empty: { color: C.muted, fontSize: 15, marginTop: 30, textAlign: 'center' },
  soon: { marginTop: 34, padding: 20, borderRadius: R.lg, backgroundColor: C.surface },
  soonTitle: { fontSize: 17, fontWeight: '800', color: C.text },
  soonText: { fontSize: 14, color: C.muted, marginTop: 6, lineHeight: 20 },
});
