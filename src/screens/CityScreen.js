// Página de una ciudad: foto, historias inmersivas, recorridos y todos sus lugares por categoría (con ❤️ para guardarlos en un viaje).
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CityCatalog, { cityPlaces } from '../components/CityCatalog';
import { C, shadow } from '../theme';
import { cityById } from '../geo';
import PointPhoto from '../components/PointPhoto';
import { SectionTitle, TourCard, PlaceCard, HList, useNow } from '../components/ui';
import { cityTours, cityStories, cityCover, cityMeta } from '../cities';
import { PLACES } from '../data/places';
import { earnedStamps } from '../store';
import { useStore } from '../store';
import { isSaved, toggleSaved } from '../trips';

const todayYmd = () => new Date().toISOString().slice(0, 10);

// El viaje donde se guardan los ❤️ de esta ciudad: el próximo (o en curso) que la incluye
export function tripForCity(trips, city) {
  const today = todayYmd();
  const list = (trips || []).filter((t) => (t.cities || []).includes(city) && t.end >= today);
  list.sort((a, b) => (a.start < b.start ? -1 : 1));
  return list[0] || null;
}

export default function CityScreen({ city, onBack, openPlace, openTour, goTrips }) {
  const insets = useSafeAreaInsets();
  const store = useStore();
  const c = cityById(city);
  const trip = tripForCity(store.trips, city);
  const n = cityPlaces(city).length;
  const now = useNow();
  const done = earnedStamps(store.completed);
  const stories = cityStories(city);
  const tours = cityTours(city);
  const cover = cityCover(city);
  // Ciudades sin catálogo completo: las paradas de sus recorridos
  const stopIds = new Set(tours.flatMap((t) => t.stops.map((x) => x.id)));
  const loose = n ? [] : PLACES.filter((p) => stopIds.has(p.id));
  const tourCard = (t) => (
    <TourCard tour={t} width={240} done={!!done[t.id]} myStars={(store.reviews || {})[t.id]?.stars} now={now} onPress={() => openTour(t.id)} />
  );

  const heart = (p) => {
    const on = !!trip && isSaved(trip, 'place', p.id);
    const press = () => {
      if (!trip) {
        Alert.alert(
          `Guarda lugares en un viaje`,
          `Crea un viaje a ${c.name} en la pestaña Viajes y podrás marcar con ❤️ lo que quieres ver.`,
          [
            { text: 'Ahora no', style: 'cancel' },
            { text: 'Ir a Viajes', onPress: goTrips },
          ]
        );
        return;
      }
      store.updateTrip(trip.id, (t) => toggleSaved(t, 'place', p.id));
    };
    return (
      <TouchableOpacity onPress={press} hitSlop={12} style={{ paddingLeft: 6 }} accessibilityLabel={on ? 'Quitar del viaje' : 'Guardar en el viaje'}>
        <Text style={{ fontSize: 22 }}>{on ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        <View>
          {cover ? <PointPhoto point={cover} height={260 + insets.top} radius={0} credit={false} /> : <View style={{ height: 200 + insets.top, backgroundColor: C.surface }} />}
          <TouchableOpacity onPress={onBack} style={[st.backBtn, { top: insets.top + 10 }]} accessibilityLabel="Volver a Explora">
            <Text style={st.backTxt}>‹</Text>
          </TouchableOpacity>
          <View style={st.nameBox}>
            <Text style={st.title}>{c.name}</Text>
            <Text style={st.meta}>{[c.country, cityMeta(city), n ? `${n} lugares` : ''].filter(Boolean).join(' · ')}</Text>
          </View>
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          {!!c.blurb && <Text style={st.sub}>{c.blurb}</Text>}

          {stories.length > 0 && (
            <>
              <SectionTitle sub="Capítulos con música, en los lugares donde pasó">Historias inmersivas</SectionTitle>
              <HList data={stories} renderItem={tourCard} />
            </>
          )}
          {tours.length > 0 && (
            <>
              <SectionTitle sub="Audioguías con GPS, parada por parada">Recorridos</SectionTitle>
              <HList data={tours} renderItem={tourCard} />
            </>
          )}
          {loose.length > 0 && (
            <>
              <SectionTitle sub="Toca un lugar para escuchar su historia">Lugares</SectionTitle>
              <HList data={loose} renderItem={(p) => <PlaceCard place={p} heard={store.heard.includes(p.id)} onPress={() => openPlace(p.id)} />} />
            </>
          )}
          {n > 0 && (
            <>
              <SectionTitle sub={`${n} lugares con su historia, precio y horario`}>Todos los lugares</SectionTitle>
              <Text style={st.tripNote}>
                {trip ? `❤️ se guarda en tu viaje «${trip.name}»` : '❤️ Crea un viaje en Viajes para guardar lugares'}
              </Text>
              <CityCatalog city={city} openPlace={openPlace} renderRight={heart} />
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const st = StyleSheet.create({
  backBtn: { position: 'absolute', left: 16, width: 44, height: 44, borderRadius: 22, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', ...shadow },
  backTxt: { fontSize: 30, fontWeight: '700', color: C.text, marginTop: -4 },
  nameBox: { position: 'absolute', left: 16, right: 16, bottom: 16, alignSelf: 'flex-start', backgroundColor: '#fff', borderRadius: 16, paddingVertical: 10, paddingHorizontal: 14 },
  title: { fontSize: 26, fontWeight: '900', color: C.text },
  meta: { fontSize: 13, color: C.muted, marginTop: 2 },
  sub: { fontSize: 15, color: '#444', marginTop: 16, lineHeight: 21 },
  tripNote: { fontSize: 13, color: C.text, fontWeight: '700', marginTop: -4, marginBottom: 12 },
});
