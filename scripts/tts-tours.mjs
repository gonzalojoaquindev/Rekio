// Graba las narraciones de los recorridos con Google Cloud Text-to-Speech (voces Chirp 3 HD).
// Entradas: GOOGLE_TTS_KEY, TOURS="copiapo-1859,laserena-1680", VOICES="Fenrir,Iapetus,Leda,Kore"
// Salida: /tmp/audio/*.mp3 (para la release audio-v1) y /tmp/audio/audio-manifest.json
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const KEY = process.env.GOOGLE_TTS_KEY;
const TOURS = (process.env.TOURS || '').split(',').map((s) => s.trim()).filter(Boolean);
const VOICES = (process.env.VOICES || 'Fenrir').split(',').map((s) => s.trim()).filter(Boolean);
const OUT = '/tmp/audio';
const TMP = '/tmp/rekio-data';
mkdirSync(OUT, { recursive: true });
mkdirSync(TMP, { recursive: true });
if (!KEY) throw new Error('Falta GOOGLE_TTS_KEY');

// Copia los datos de la app a .mjs para poder importarlos en Node (sin imágenes)
const conv = (src, dst) =>
  writeFileSync(dst, readFileSync(src, 'utf8').replace(/from '\.\/([\w-]+)'/g, "from './$1.mjs'").replace(/require\([^)]*\)/g, 'null'));
for (const f of readdirSync('src/data')) if (f.endsWith('.js')) conv(join('src/data', f), join(TMP, f.replace(/\.js$/, '.mjs')));
conv('src/textkey.js', join(TMP, 'textkey.mjs'));
conv('src/narrationTexts.js', join(TMP, 'narrationTexts.mjs'));
const { TOURS: ALL } = await import(join(TMP, 'tours.mjs'));
const { PLACES } = await import(join(TMP, 'places.mjs'));
const { textKey } = await import(join(TMP, 'textkey.mjs'));
const { tourTexts, previewText, navPhrases } = await import(join(TMP, 'narrationTexts.mjs'));
const placeById = (id) => PLACES.find((p) => p.id === id);
const { IMMERSIVE } = await import(join(TMP, 'immersive.mjs'));
const { SCORES } = await import(join(TMP, 'scores.mjs'));
const { CITIES } = await import(join(TMP, 'tours.mjs'));
// Paleta musical por país (tools/moods/<paleta>); sin paleta se usa la general
const paletteFor = (place) => ({ JP: 'japon' })[(CITIES.find((c) => c.id === (place && place.city)) || {}).cc];

// Manifiesto anterior: se conserva lo ya grabado
const prevPath = 'src/data/audio-manifest.json';
const manifest = existsSync(prevPath) ? JSON.parse(readFileSync(prevPath, 'utf8')) : { voices: {}, tours: {} };
manifest.base = 'https://github.com/gonzalojoaquindev/Rekio/releases/download/audio-v1';
manifest.voices = manifest.voices || {};
manifest.tours = manifest.tours || {};

// Google acepta hasta 5000 bytes por pedido: se parte por frases y se unen los MP3
const sentences = (t) => t.match(/[^.!?…]+[.!?…]+[»"”)]*\s*|[^.!?…]+$/g) || [t];
function chunks(text, max = 3500) {
  const out = [];
  let cur = '';
  for (const s of sentences(text)) {
    if (Buffer.byteLength(cur + s) > max && cur) {
      out.push(cur.trim());
      cur = '';
    }
    cur += s;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

// Historias inmersivas: Algenib, más lenta y con tratamiento épico (más grave, cuerpo y sala)
const EPIC = { voice: 'Algenib', rate: 0.9 };
// «Grave suave»: el mismo tratamiento que tools/score.py (VOICE_FX)
const FX = 'asetrate=24000*0.975,aresample=24000,atempo=1.0256,bass=g=2:f=115:w=0.7,aecho=0.8:0.6:45|80:0.08|0.04,loudnorm=I=-18:TP=-1.5';
import { execFileSync } from 'node:child_process';
function epicFx(buf) {
  writeFileSync('/tmp/fx-in.mp3', buf);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', '/tmp/fx-in.mp3', '-af', FX, '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '64k', '/tmp/fx-out.mp3']);
  return readFileSync('/tmp/fx-out.mp3');
}

async function synthWav(text, voice, rate, path) {
  for (let attempt = 1; ; attempt++) {
    const r = await fetch(`https://texttospeech.googleapis.com/v1/text:synthesize?key=${KEY}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ input: { text }, voice: { languageCode: 'es-US', name: `es-US-Chirp3-HD-${voice}` }, audioConfig: { audioEncoding: 'LINEAR16', sampleRateHertz: 24000, ...(rate ? { speakingRate: rate } : {}) } }),
    });
    const d = await r.json();
    if (r.ok) return writeFileSync(path, Buffer.from(d.audioContent, 'base64'));
    if (attempt >= 3) throw new Error(`${r.status} ${JSON.stringify(d.error || d).slice(0, 200)}`);
    await new Promise((res) => setTimeout(res, 3000 * attempt));
  }
}

// Historia inmersiva: graba frase por frase, une con pausas y mezcla la banda sonora de su partitura.
// Devuelve { mixed, voiceOnly } (MP3)
const splitS = (t) => (t.match(/[^.!?…]+[.!?…]+[»"”)]*\s*|[^.!?…]+$/g) || [t]).map((x) => x.trim()).filter(Boolean);
async function scored(text, score, palette) {
  const texts = splitS(text);
  const dir = `/tmp/frases-${textKey(text)}`;
  mkdirSync(dir, { recursive: true });
  const files = [];
  for (let i = 0; i < texts.length; i++) {
    const f = `${dir}/${i}.wav`;
    await synthWav(texts[i], EPIC.voice, EPIC.rate, f);
    files.push(f);
  }
  const job = { sentences: files, texts, voice: `${dir}/voz.wav`, out: `${dir}/mezcla.wav`, cues: score || [], palette };
  writeFileSync(`${dir}/job.json`, JSON.stringify(job));
  execFileSync('python3', ['tools/score.py', `${dir}/job.json`], { stdio: 'inherit' });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${dir}/mezcla.wav`, '-af', 'loudnorm=I=-16:TP=-1.5', '-c:a', 'libmp3lame', '-b:a', '96k', `${dir}/mezcla.mp3`]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${dir}/voz.wav`, '-af', 'loudnorm=I=-18:TP=-1.5', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '64k', `${dir}/voz.mp3`]);
  return { mixed: readFileSync(`${dir}/mezcla.mp3`), voiceOnly: readFileSync(`${dir}/voz.mp3`), timing: JSON.parse(readFileSync(`${dir}/mezcla.wav.frases.json`, 'utf8')) };
}

async function synth(text, voice, rate) {
  const parts = [];
  for (const c of chunks(text)) {
    for (let attempt = 1; ; attempt++) {
      const r = await fetch(`https://texttospeech.googleapis.com/v1/text:synthesize?key=${KEY}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ input: { text: c }, voice: { languageCode: 'es-US', name: `es-US-Chirp3-HD-${voice}` }, audioConfig: { audioEncoding: 'MP3', ...(rate ? { speakingRate: rate } : {}) } }),
      });
      const d = await r.json();
      if (r.ok) {
        parts.push(Buffer.from(d.audioContent, 'base64'));
        break;
      }
      if (attempt >= 3) throw new Error(`${r.status} ${JSON.stringify(d.error || d).slice(0, 200)}`);
      await new Promise((res) => setTimeout(res, 3000 * attempt));
    }
  }
  return Buffer.concat(parts);
}

let chars = 0;
let made = 0;
for (const id of TOURS) {
  const tour = ALL.find((t) => t.id === id);
  if (!tour) {
    console.log(`Recorrido desconocido: ${id}`);
    continue;
  }
  const texts = tourTexts(tour, placeById);
  manifest.tours[id] = manifest.tours[id] || {};
  // Partituras: texto → lista de momentos sonoros (solo historias inmersivas)
  const scores = new Map();
  if (tour.introScore) scores.set(tour.intro.trim(), tour.introScore);
  if (tour.outroScore) scores.set(tour.outro.trim(), tour.outroScore);
  for (const st of tour.stops) {
    const p = placeById(st.id);
    if (p && p.score) scores.set(p.story.trim(), p.score);
  }
  const epic = tour.unit === 'capitulo';
  if (epic) delete manifest.tours[id][`${EPIC.voice}-voz`];
  for (const voice of epic ? [EPIC.voice] : VOICES) {
    const files = [];
    let bytes = 0;
    manifest.voices[voice] = manifest.voices[voice] || {};
    for (const t of texts) {
      const k = textKey(t);
      const name = `${voice}-${k}.mp3`;
      let buf;
      // Mismo texto y misma voz ya grabados (la clave depende del texto): se reutiliza sin volver a grabar
      if (!(epic && scores.has(t)) && (manifest.voices[voice][k] || '').split('/').pop() === name && process.env.REUSE !== '0') {
        files.push(manifest.voices[voice][k]);
        bytes += t.length * (voice === EPIC.voice ? 330 : 150);
        continue;
      }
      if (epic && scores.has(t)) {
        // con banda sonora (voz «Algenib») y solo voz («Algenib-voz», para quien desactive los efectos)
        const r = await scored(t, scores.get(t), paletteFor(placeById(tour.stops[0].id)));
        buf = r.mixed;
        // tiempos de cada frase (para el editor de sonido de la app)
        manifest.timings = manifest.timings || {};
        manifest.timings[k] = r.timing;
        const vname = `${voice}-voz-${k}.mp3`;
        writeFileSync(join(OUT, vname), r.voiceOnly);
        manifest.voices[`${voice}-voz`] = manifest.voices[`${voice}-voz`] || {};
        manifest.voices[`${voice}-voz`][k] = vname;
        (manifest.tours[id][`${voice}-voz`] = manifest.tours[id][`${voice}-voz`] || { files: [], bytes: 0 }).files.push(vname);
        manifest.tours[id][`${voice}-voz`].bytes += r.voiceOnly.length;
      } else buf = epic || voice === EPIC.voice ? epicFx(await synth(t, voice, EPIC.rate)) : await synth(t, voice);
      writeFileSync(join(OUT, name), buf);
      manifest.voices[voice][k] = name;
      files.push(name);
      bytes += buf.length;
      chars += t.length;
      made++;
    }
    manifest.tours[id][voice] = { files, bytes };
    console.log(`${id} · ${voice}: ${files.length} audios, ${(bytes / 1e6).toFixed(1)} MB`);
  }
  // Historias inmersivas que el recorrido ofrece en sus paradas: se graban una vez (voz épica con banda
  // sonora). Si reutilizan un capítulo ya grabado por su experiencia, se usa ese mismo audio.
  const ims = epic ? [] : tour.stops.flatMap((s) => IMMERSIVE.filter((im) => im.placeId === s.id));
  delete manifest.tours[id].extra;
  delete manifest.tours[id]['extra-voz'];
  if (ims.length) {
    const ex = { files: [], bytes: 0 };
    const exv = { files: [], bytes: 0 };
    const V = EPIC.voice;
    const VV = `${V}-voz`;
    for (const im of ims) {
      const ch = im.chapterOf ? placeById(im.chapterOf) : null;
      const text = (im.story || (ch && ch.story) || '').trim();
      const k = textKey(text);
      manifest.voices[V] = manifest.voices[V] || {};
      manifest.voices[VV] = manifest.voices[VV] || {};
      let mixedBytes = text.length * 1000;
      let voiceBytes = text.length * 600;
      if (!(im.chapterOf && manifest.voices[V][k] && manifest.voices[VV][k])) {
        const r = await scored(text, im.score || SCORES[im.chapterOf || im.id] || [], im.palette || paletteFor(placeById(im.placeId)));
        writeFileSync(join(OUT, `${V}-${k}.mp3`), r.mixed);
        writeFileSync(join(OUT, `${VV}-${k}.mp3`), r.voiceOnly);
        manifest.voices[V][k] = `${V}-${k}.mp3`;
        manifest.voices[VV][k] = `${VV}-${k}.mp3`;
        manifest.timings = manifest.timings || {};
        manifest.timings[k] = r.timing;
        mixedBytes = r.mixed.length;
        voiceBytes = r.voiceOnly.length;
        chars += text.length;
        made++;
        console.log(`${id} · historia inmersiva grabada: ${im.title}`);
      } else console.log(`${id} · historia inmersiva reutilizada: ${im.title}`);
      ex.files.push(manifest.voices[V][k]);
      ex.bytes += mixedBytes;
      exv.files.push(manifest.voices[VV][k]);
      exv.bytes += voiceBytes;
    }
    manifest.tours[id].extra = ex;
    manifest.tours[id]['extra-voz'] = exv;
  }
}
// Frase de muestra de cada voz (para elegirla en Perfil)
for (const voice of process.env.PREVIEWS ? process.env.PREVIEWS.split(',') : []) {
  manifest.voices[voice] = manifest.voices[voice] || {};
  for (const t of [previewText(voice), ...(process.env.NAV ? navPhrases() : [])]) {
    const k = textKey(t);
    if (manifest.voices[voice][k]) continue; // ya grabada
    const name = `${voice}-${k}.mp3`;
    writeFileSync(join(OUT, name), voice === EPIC.voice ? epicFx(await synth(t, voice, EPIC.rate)) : await synth(t, voice));
    manifest.voices[voice][k] = name;
    chars += t.length;
  }
}
// Release donde quedan los audios nuevos (GitHub limita a 1000 archivos por release): los de una release
// distinta de audio-v1 se anotan como «release/archivo»
const REL = process.env.AUDIO_RELEASE || 'audio-v1';
if (REL !== 'audio-v1') {
  const fresh = new Set(readdirSync(OUT).filter((f) => f.endsWith('.mp3')));
  const fix = (n) => (typeof n === 'string' && fresh.has(n) ? `${REL}/${n}` : n);
  for (const v of Object.values(manifest.voices)) for (const k of Object.keys(v)) v[k] = fix(v[k]);
  for (const t of Object.values(manifest.tours)) for (const x of Object.values(t)) if (x && x.files) x.files = x.files.map(fix);
}
writeFileSync(join(OUT, 'audio-manifest.json'), JSON.stringify(manifest, null, 1));
console.log(`Listo: ${made} audios, ${chars} caracteres`);
