// Estampilla de un recorrido completado (estilo sello de pasaporte).
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Circle, Path, Polygon, Ellipse } from 'react-native-svg';
import { C } from '../theme';

const ICONS = {
  pagoda:
    'M24 3 L24 9 M12 16 Q24 8 36 16 M16 16 L16 22 M32 16 L32 22 M10 28 Q24 19 38 28 M14 28 L14 34 M34 28 L34 34 M8 40 Q24 31 40 40 M12 40 L12 45 M36 40 L36 45 M8 45 L40 45',
  lantern: 'M18 7 L30 7 M24 3 L24 7 M14 18 L34 18 M13 24 L35 24 M14 30 L34 30 M18 41 L30 41 M24 41 L24 45',
  palace: 'M4 20 Q24 6 44 20 M8 20 L40 20 M12 20 L12 40 M24 20 L24 40 M36 20 L36 40 M6 40 L42 40 M4 44 L44 44',
  gate: 'M4 10 Q24 4 44 10 M8 16 L40 16 M14 10 L14 44 M34 10 L34 44',
  mountain: 'M4 40 L18 14 L26 26 L32 18 L44 40 Z',
  bamboo:
    'M17 45 L17 4 M14 13 L20 13 M14 24 L20 24 M14 35 L20 35 M31 45 L31 9 M28 19 L34 19 M28 30 L34 30 M17 19 Q9 16 5 9 M17 30 Q10 29 6 24 M31 14 Q38 10 43 4 M31 25 Q39 23 43 18',
  pavilion:
    'M24 3 L24 7 M13 12 Q24 6 35 12 M16 12 L16 19 M32 12 L32 19 M24 12 L24 19 M10 22 Q24 15 38 22 M13 22 L13 31 M35 22 L35 31 M24 22 L24 31 M7 34 Q24 26 41 34 M10 34 L10 44 M38 34 L38 44 M24 34 L24 44 M5 44 L43 44',
  // Barco de vela (La Serena 1680)
  star: 'M24 7 L28.5 19 L41 19.5 L31 27.5 L34.5 40 L24 32.5 L13.5 40 L17 27.5 L7 19.5 L19.5 19 Z',
  sun: 'M24 16 A8 8 0 1 0 24.1 16 Z M24 4 L24 10 M24 38 L24 44 M4 24 L10 24 M38 24 L44 24 M10 10 L14 14 M34 34 L38 38 M38 10 L34 14 M10 38 L14 34',
  shell: 'M24 42 L8 22 Q10 8 24 6 Q38 8 40 22 Z M24 42 L16 10 M24 42 L24 6 M24 42 L32 10 M24 42 L10 18 M24 42 L38 18 M20 42 L28 42 L26 46 L22 46 Z',
  whale: 'M6 28 Q8 16 22 16 Q36 16 38 26 L44 20 L42 30 L46 36 L38 32 Q32 40 18 38 Q8 36 6 28 Z M14 24 A1.5 1.5 0 1 0 14.1 24 M20 16 Q18 10 14 8 M20 16 Q22 10 26 8 M10 32 Q18 34 26 32',
  bridge: 'M2 34 L46 34 M10 34 L10 10 M38 34 L38 10 M10 12 Q24 34 38 12 M2 22 Q6 28 10 12 M38 12 Q42 28 46 22 M17 34 L17 22 M24 34 L24 26 M31 34 L31 22 M4 40 Q12 36 20 40 Q28 44 36 40 Q42 37 46 40',
  wave: 'M4 30 Q10 22 16 30 Q22 38 28 30 Q34 22 40 30 L44 30 M4 40 Q10 32 16 40 Q22 48 28 40 Q34 32 40 40 L44 40 M30 20 A6 6 0 1 0 30.1 20 M30 6 L30 9 M40 14 L38 16 M20 14 L22 16',
  drum: 'M10 12 Q24 6 38 12 Q24 18 10 12 Z M10 12 L12 38 Q24 44 36 38 L38 12 M14 15 L20 38 L26 16 L32 38 L36 14 M6 4 L18 14 M42 4 L30 14',
  ball: 'M24 6 A18 18 0 1 0 24.1 6 Z M24 16 L31 21 L28 29 L20 29 L17 21 Z M24 16 L24 6 M31 21 L41 18 M28 29 L33 38 M20 29 L15 38 M17 21 L7 18',
  ship: 'M8 32 L40 32 L35 40 L13 40 Z M24 32 L24 8 M24 10 L36 28 L24 28 M24 12 L14 28 L24 28',
  // Ciervo de Nara: cabeza y astas
  deer: 'M18 22 L24 40 L30 22 Z M18 22 L12 20 M30 22 L36 20 M20 22 L16 12 M16 12 L11 7 M16 12 L18 5 M28 22 L32 12 M32 12 L37 7 M32 12 L30 5 M22 38 L26 38',
  // Roma: arco de triunfo, fuente, cúpula y puñal
  arch: 'M6 44 L6 12 L42 12 L42 44 M4 12 L44 12 M4 7 L44 7 M14 44 L14 30 Q24 16 34 30 L34 44 M6 22 L14 22 M34 22 L42 22',
  fountain: 'M6 44 L42 44 M10 44 Q24 34 38 44 M24 36 L24 14 M17 22 Q24 10 31 22 M24 14 Q15 20 12 32 M24 14 Q33 20 36 32 M21 6 L27 6',
  dome: 'M6 42 L42 42 M9 42 L9 32 L39 32 L39 42 M11 32 Q24 6 37 32 M24 12 L24 4 M21 6 L27 6 M16 42 L16 36 M24 42 L24 36 M32 42 L32 36',
  dagger: 'M24 4 L28 10 L26.5 30 L21.5 30 L20 10 Z M14 30 L34 30 M24 30 L24 39 M20 42 Q24 46 28 42 Q24 38 20 42',
  flame: 'M24 44 Q10 40 12 28 Q14 20 20 14 Q19 22 24 24 Q22 14 28 4 Q30 14 36 22 Q40 30 36 38 Q32 44 24 44 Z M24 40 Q18 38 19 32 Q21 28 24 26 Q26 30 29 32 Q31 38 24 40 Z',
  helmet: 'M10 32 Q10 12 24 10 Q38 12 38 32 L38 40 L30 40 L30 30 Q24 28 18 30 L18 40 L10 40 Z M24 10 L24 4 M16 4 Q24 0 32 4 M18 22 L30 22',
  moon: 'M30 6 Q14 8 12 24 Q12 40 30 42 Q20 36 20 24 Q20 12 30 6 Z M36 14 L36 18 M34 16 L38 16 M38 28 L38 31 M36.5 29.5 L39.5 29.5',
  keyhole: 'M24 6 A9 9 0 1 0 24 24 A9 9 0 1 0 24 6 Z M20 22 L16 42 L32 42 L28 22',
  crown: 'M8 38 L6 14 L16 24 L24 8 L32 24 L42 14 L40 38 Z M8 44 L40 44 M24 30 L24 34',
  frame: 'M6 8 L42 8 L42 40 L6 40 Z M11 13 L37 13 L37 35 L11 35 Z M14 32 L21 22 L26 28 L30 24 L34 32 M29 18 A2 2 0 1 0 29.1 18',
  quill: 'M40 6 Q22 10 14 30 L10 42 L16 34 Q34 26 40 6 Z M14 30 L22 24 M10 42 L8 44',
  cannon: 'M6 26 L32 18 L36 26 L10 34 Z M14 36 A6 6 0 1 0 14.1 36 M36 22 L42 20 M38 32 A2 2 0 1 0 38.1 32 M42 36 A2 2 0 1 0 42.1 36',
  tower: 'M18 44 L18 12 L30 12 L30 44 M16 44 L32 44 M20 12 L20 6 L28 6 L28 12 M24 6 L24 2 M21 18 L27 18 M21 24 L27 24 M21 30 L27 30 M21 36 L27 36',
  building: 'M10 44 L10 14 L26 14 L26 44 M26 22 L38 22 L38 44 M6 44 L42 44 M15 20 L15 22 M21 20 L21 22 M15 28 L15 30 M21 28 L21 30 M15 36 L15 38 M21 36 L21 38 M32 30 L32 32',
};

function Icon({ name, color, size }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      {name === 'lantern' && <Ellipse cx="24" cy="24" rx="11" ry="16" stroke={color} strokeWidth="3" fill="none" />}
      <Path
        d={ICONS[name] || ICONS.building}
        stroke={color}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function Outline({ shape, w, h, color, dashed }) {
  const sw = 3.5;
  const dash = dashed ? '7 6' : undefined;
  const common = { stroke: color, strokeWidth: sw, fill: '#FFFFFF', strokeDasharray: dash };
  return (
    <Svg width={w} height={h} style={StyleSheet.absoluteFill}>
      {shape === 'pill' && <Rect x={sw} y={sw} width={w - sw * 2} height={h - sw * 2} rx={(h - sw * 2) / 2} {...common} />}
      {shape === 'square' && <Rect x={sw} y={sw} width={w - sw * 2} height={h - sw * 2} rx={14} {...common} />}
      {shape === 'circle' && <Circle cx={w / 2} cy={h / 2} r={Math.min(w, h) / 2 - sw} {...common} />}
      {shape === 'hex' && (
        <Polygon
          points={`${w * 0.25},${sw} ${w * 0.75},${sw} ${w - sw},${h / 2} ${w * 0.75},${h - sw} ${w * 0.25},${h - sw} ${sw},${h / 2}`}
          {...common}
        />
      )}
    </Svg>
  );
}

const ROT = { pill: '-2deg', square: '3deg', circle: '-4deg', hex: '2deg' };

export default function Stamp({ stamp, title, cc, locked = false, size = 150 }) {
  const shape = stamp.shape || 'square';
  const color = locked ? C.faint : stamp.color;
  const w = shape === 'pill' ? size * 1.45 : size;
  const h = size;
  const pad = shape === 'circle' ? size * 0.2 : size * 0.12;
  return (
    <View style={{ width: w, height: h, transform: [{ rotate: locked ? '0deg' : ROT[shape] }] }}>
      <Outline shape={shape} w={w} h={h} color={color} dashed={locked} />
      <View style={[st.inner, { padding: pad }]}>
        <Text numberOfLines={1} style={[st.title, { color, fontSize: size * 0.15 }]}>
          {title}
        </Text>
        <View style={{ opacity: locked ? 0.5 : 1 }}>
          {locked ? (
            <Text style={[st.q, { color, fontSize: size * 0.3 }]}>?</Text>
          ) : (
            <Icon name={stamp.icon} color={color} size={size * 0.36} />
          )}
        </View>
        <View style={st.foot}>
          <Text style={[st.cc, { color, fontSize: size * 0.1 }]}>{cc}</Text>
          <Text style={[st.mark, { color, fontSize: size * 0.1 }]}>R</Text>
        </View>
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  inner: { flex: 1, alignItems: 'center', justifyContent: 'space-between' },
  title: { fontWeight: '800', letterSpacing: 0.3 },
  q: { fontWeight: '800' },
  foot: { flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'stretch', paddingHorizontal: '8%' },
  cc: { fontWeight: '800' },
  mark: { fontWeight: '900' },
});
