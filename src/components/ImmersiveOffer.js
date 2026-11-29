// Oferta de historia inmersiva en un lugar: en un recorrido turístico es un complemento opcional
// (no suena sola, porque dura varios minutos); se escucha con música y efectos, como las experiencias.
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { C, R } from '../theme';
import { useTour, tourById } from '../tour';
import { immersivesAt } from '../immersive';

export default function ImmersiveOffer({ placeId, onOpenExperience }) {
  const t = useTour();
  const list = immersivesAt(placeId);
  if (!list.length) return null;
  return (
    <View style={{ gap: 10, marginTop: 12 }}>
      {list.map((im) => {
        const playing = t.speaking === `immersive:${im.id}`;
        const exp = im.experience ? tourById(im.experience) : null;
        return (
          <View key={im.id} style={st.card}>
            <View style={st.row}>
              {im.art ? <Image source={im.art} style={st.art} /> : <Text style={st.icon}>🎭</Text>}
              <View style={{ flex: 1 }}>
                <Text style={st.kicker}>HISTORIA INMERSIVA · {im.mins} MIN</Text>
                <Text style={st.title}>{im.title}</Text>
                {!!im.subtitle && <Text style={st.sub}>{im.subtitle}</Text>}
              </View>
            </View>
            <TouchableOpacity
              style={[st.btn, playing && st.btnOn]}
              onPress={() => (playing ? t.stop() : t.playImmersive(im.id))}
              accessibilityLabel={playing ? 'Pausar la historia inmersiva' : `Escuchar la historia inmersiva ${im.title}`}
            >
              <Text style={st.btnTxt}>{playing ? '⏸ Pausar' : '🎧 Escuchar con música y efectos'}</Text>
            </TouchableOpacity>
            {!!exp && !!onOpenExperience && (
              <TouchableOpacity onPress={() => onOpenExperience(exp.id)}>
                <Text style={st.link}>Es parte de «{exp.name}» · ver la experiencia completa ›</Text>
              </TouchableOpacity>
            )}
          </View>
        );
      })}
    </View>
  );
}

const st = StyleSheet.create({
  card: { backgroundColor: '#1E1A2E', borderRadius: R.md, padding: 14, gap: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  art: { width: 64, height: 64, borderRadius: 10 },
  icon: { fontSize: 36, width: 64, textAlign: 'center' },
  kicker: { color: '#C9B8FF', fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },
  title: { color: '#fff', fontSize: 16, fontWeight: '800', marginTop: 2 },
  sub: { color: '#B9B4CC', fontSize: 13, marginTop: 2 },
  btn: { backgroundColor: C.brand, borderRadius: 999, paddingVertical: 11, alignItems: 'center' },
  btnOn: { backgroundColor: '#4A4560' },
  btnTxt: { color: '#fff', fontWeight: '800', fontSize: 14 },
  link: { color: '#C9B8FF', fontWeight: '700', fontSize: 13 },
});
