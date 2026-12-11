/* =====================================================================
   MUSIC THEORY (public, under Features): a guitar tuner that listens
   through the microphone, scales & modes with what each one feels like,
   and chords across the neck with the CAGED system.
   Everything runs in the browser: the microphone sound never leaves it.
   Sub-pages: #music/tuner, #music/scales, #music/chords
   ===================================================================== */
const MU = { tab: "tuner", root: 9, scale: "minpent", labels: "notes", cRoot: 0, cType: "maj", shape: null };

/* ---------- notes & spelling ---------- */
const MU_SH = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const MU_FL = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const MU_ROOTS = ["C", "C#/Db", "D", "D#/Eb", "E", "F", "F#/Gb", "G", "G#/Ab", "A", "A#/Bb", "B"];
const MU_FLAT_ROOTS = [1, 3, 5, 8, 10];           // Db Eb F Ab Bb read better with flats
const MU_DEG = ["1", "b2", "2", "b3", "3", "4", "b5", "5", "b6", "6", "b7", "7"];
const MU_GUITAR = [40, 45, 50, 55, 59, 64];        // standard tuning, low E to high e (MIDI)

/* pick sharps or flats so a 7-note scale uses each letter once (D minor has Bb, not A#) */
function muSpell(root, ivs) {
  const pcs = ivs.map(i => (root + i) % 12);
  const letters = (names) => new Set(pcs.map(p => names[p][0])).size;
  const flatRoot = MU_FLAT_ROOTS.includes(root);   // keep the key's usual name (Eb, not D#) unless that spells badly
  const s = letters(MU_SH) + (flatRoot ? 0 : 1), f = letters(MU_FL) + (flatRoot ? 1 : 0);
  const names = f > s ? MU_FL : s > f ? MU_SH : MU_FLAT_ROOTS.includes(root) ? MU_FL : MU_SH;
  return pcs.map(p => names[p]);
}
const muDeg = (semi, alt) => (alt && alt[semi]) || MU_DEG[semi];

/* ---------- scales & modes ----------
   iv: semitones from the root. alt: degree names that differ from the default.
   feel: what it sounds like. use: where you hear it. tip: how to try it today. */
const MU_SCALES = [
  { group: "The basics", id: "major", name: "Major scale", aka: "Ionian mode", iv: [0, 2, 4, 5, 7, 9, 11],
    feel: "Bright, happy, settled. Every note sounds like it belongs, and the melody always wants to land back home on the root.",
    use: "Pop, country, folk, anthems, kids' songs, most of the music you grew up on.",
    tip: "Play it over a plain major chord. Do-re-mi-fa-sol-la-ti-do is this scale." },
  { group: "The basics", id: "minor", name: "Natural minor", aka: "Aeolian mode", iv: [0, 2, 3, 5, 7, 8, 10],
    feel: "Sad, serious, a little dark. The flat 3rd gives the sadness and the flat 6th adds weight.",
    use: "Rock ballads, metal, emo, film scores, a lot of grunge and alt-rock.",
    tip: "Jam over Am – F – C – G. It shares every note with the major scale three frets up (A minor = C major)." },
  { group: "The basics", id: "minpent", name: "Minor pentatonic", aka: "5 notes, no 2nd or 6th", iv: [0, 3, 5, 7, 10],
    feel: "Gritty, cool, impossible to sound wrong. With only five notes there are no clashing half steps.",
    use: "The rock and blues solo workhorse: classic rock, grunge, blues, metal leads, riffs everywhere.",
    tip: "Learn box 1 at the 5th fret for A. Bend the b3 up a little and you already sound like a blues player." },
  { group: "The basics", id: "majpent", name: "Major pentatonic", aka: "5 notes, no 4th or 7th", iv: [0, 2, 4, 7, 9],
    feel: "Open, sunny, sweet. It has the major scale's happiness without the tense notes.",
    use: "Country leads, southern rock, folk, soul, and traditional East Asian and Celtic melodies.",
    tip: "It's the minor pentatonic shape moved 3 frets down: A minor pent shape at fret 2 = A major pent." },
  { group: "The basics", id: "blues", name: "Blues scale", aka: "Minor pentatonic + b5", iv: [0, 3, 5, 6, 7, 10],
    feel: "Swagger and tension. The extra b5 'blue note' growls when you pass through it and sounds wrong if you sit on it.",
    use: "Blues, grunge, hard rock, metal riffs, jazz.",
    tip: "Slide or hammer from the 4 through the b5 to the 5. Don't hold the b5 long." },
  { group: "The basics", id: "majblues", name: "Major blues", aka: "Major pentatonic + b3", iv: [0, 2, 3, 4, 7, 9],
    feel: "Happy but bluesy. The b3 slides into the major 3rd for that country-blues smile.",
    use: "Country, southern rock, Chicago blues, rockabilly.",
    tip: "Hammer from the b3 to the 3 right before landing on the root." },

  { group: "The 7 modes (brightest → darkest)", id: "lydian", name: "Lydian", aka: "Major with #4 · mode 4", iv: [0, 2, 4, 6, 7, 9, 11], alt: { 6: "#4" }, bright: 7,
    feel: "Dreamy, floating, magical. The raised 4th makes it feel like it's lifting off the ground.",
    use: "Film and video-game scores (flying, wonder, space), prog rock, Joe Satriani, dream pop.",
    tip: "Hold a major chord and lean on the #4. Over D, that's G#." },
  { group: "The 7 modes (brightest → darkest)", id: "ionian", name: "Ionian", aka: "The major scale · mode 1", iv: [0, 2, 4, 5, 7, 9, 11], bright: 6,
    feel: "Bright, happy and resolved. It's the plain major scale.",
    use: "Pop, country, anthems.",
    tip: "Every other mode is this scale started on a different note." },
  { group: "The 7 modes (brightest → darkest)", id: "mixolydian", name: "Mixolydian", aka: "Major with b7 · mode 5", iv: [0, 2, 4, 5, 7, 9, 10], bright: 5,
    feel: "Major but laid-back and bluesy. The flat 7th takes off the shine and adds swagger.",
    use: "Classic rock riffs, jam bands, funk, Celtic and bagpipe tunes, a lot of AC/DC and Grateful Dead.",
    tip: "Play over a dominant 7 chord or a groove that moves between I and bVII (A to G)." },
  { group: "The 7 modes (brightest → darkest)", id: "dorian", name: "Dorian", aka: "Minor with natural 6 · mode 2", iv: [0, 2, 3, 5, 7, 9, 10], bright: 4,
    feel: "Minor but cool and hopeful, not tragic. The natural 6th gives it a soulful, jazzy lift.",
    use: "Funk, jazz, Santana-style Latin rock, Celtic folk, a lot of 70s rock solos.",
    tip: "Groove between Am7 and D (i to IV). The F# in D is the Dorian sound." },
  { group: "The 7 modes (brightest → darkest)", id: "aeolian", name: "Aeolian", aka: "Natural minor · mode 6", iv: [0, 2, 3, 5, 7, 8, 10], bright: 3,
    feel: "Sad, serious, epic. It's the plain natural minor.",
    use: "Rock ballads, metal, emo, power ballads.",
    tip: "The b6 is the emotional note. Try Am – F – G." },
  { group: "The 7 modes (brightest → darkest)", id: "phrygian", name: "Phrygian", aka: "Minor with b2 · mode 3", iv: [0, 1, 3, 5, 7, 8, 10], bright: 2,
    feel: "Dark, heavy, menacing, with a Spanish tinge. The half step from b2 to the root sounds like a threat.",
    use: "Metal riffing (thrash, death, nu-metal chugs), flamenco, film villains.",
    tip: "Chug the open low E and stab the 1st fret F. That half step is pure Phrygian." },
  { group: "The 7 modes (brightest → darkest)", id: "locrian", name: "Locrian", aka: "b2 and b5 · mode 7", iv: [0, 1, 3, 5, 6, 8, 10], bright: 1,
    feel: "Unstable, uneasy, unresolved. Its root chord is diminished, so it never feels like home.",
    use: "Extreme and progressive metal, horror tension. It's rarely used as the home key.",
    tip: "Riff on the root and the b5 for an evil, off-balance sound." },

  { group: "World & exotic sounds", id: "phrygdom", name: "Phrygian dominant", aka: "Spanish / 'Egyptian' / Freygish · 5th mode of harmonic minor", iv: [0, 1, 4, 5, 7, 8, 10],
    feel: "The 'desert, snake-charmer, ancient Egypt' sound most people mean. The b2 and major 3rd leave a big exotic gap between them.",
    use: "Flamenco, Middle-Eastern and North African pop, klezmer and Jewish music, belly-dance tunes, metal (Megadeth, Dimmu Borgir).",
    tip: "Play E – F – G# – A slowly over an E major chord. Instant pyramid music." },
  { group: "World & exotic sounds", id: "arabic", name: "Double harmonic major", aka: "'Arabic' scale · Byzantine · Hijaz Kar", iv: [0, 1, 4, 5, 7, 8, 11],
    feel: "The most 'Arabian Nights' sounding Western scale. It has two exotic gaps (b2 → 3 and b6 → 7), so it sounds ornate, mystical and dramatic.",
    use: "Arabic and Turkish music, Indian film music, Byzantine chant, Dick Dale's surf rock, 'Misirlou'-style melodies, game soundtracks set in the desert.",
    tip: "Real Arabic maqam music also uses quarter tones a guitar can't fret. Small bends get you closer." },
  { group: "World & exotic sounds", id: "egyptian", name: "Egyptian scale", aka: "Suspended pentatonic", iv: [0, 2, 5, 7, 10],
    feel: "Airy, ancient, open. There's no 3rd, so it's neither happy nor sad. Calm and timeless.",
    use: "Old Egyptian and folk music, ambient, fingerstyle, Celtic and Chinese folk.",
    tip: "Note: this is the scale officially named 'Egyptian'. For the dramatic 'desert movie' sound, use Phrygian dominant or Double harmonic." },
  { group: "World & exotic sounds", id: "harmmin", name: "Harmonic minor", aka: "Minor with natural 7", iv: [0, 2, 3, 5, 7, 8, 11],
    feel: "Dramatic, classical, gothic, slightly Middle-Eastern. The big jump from b6 to 7 is what makes it.",
    use: "Neoclassical metal shred (Yngwie Malmsteen), classical, tango, gypsy jazz, Middle-Eastern flavors.",
    tip: "Over Am – E7, the G# in the E7 chord is the harmonic minor sound." },
  { group: "World & exotic sounds", id: "melmin", name: "Melodic minor", aka: "Jazz minor", iv: [0, 2, 3, 5, 7, 9, 11],
    feel: "Smooth, sophisticated, bittersweet. A minor 3rd with a major scale's top half.",
    use: "Jazz, fusion, film music, Bond-style themes.",
    tip: "Play it over a minor chord with a major 7 (Am(maj7)) for the spy-movie sound." },
  { group: "World & exotic sounds", id: "hungarian", name: "Hungarian minor", aka: "Gypsy minor · Double harmonic minor", iv: [0, 2, 3, 6, 7, 8, 11], alt: { 6: "#4" },
    feel: "Dark, passionate, Eastern European. It has two dramatic gaps, like a villain's theme in a castle.",
    use: "Romani / Hungarian folk, classical (Liszt), symphonic and power metal.",
    tip: "Lean on the #4 and the 7. They pull hard toward the 5 and the root." },
  { group: "World & exotic sounds", id: "hirajoshi", name: "Hirajoshi", aka: "Japanese pentatonic", iv: [0, 2, 3, 7, 8],
    feel: "Calm, mysterious, a little melancholic. It sounds like a koto in a quiet temple garden.",
    use: "Traditional Japanese music, anime and game soundtracks, ambient and metal intros.",
    tip: "Play it slowly with lots of space and let each note ring." },
  { group: "World & exotic sounds", id: "insen", name: "In Sen", aka: "Japanese pentatonic with b2", iv: [0, 1, 5, 7, 10],
    feel: "Haunting, sparse, eerie. The b2 gives it a cold, shadowy edge.",
    use: "Japanese shakuhachi music, samurai and ninja themes, dark ambient.",
    tip: "Try it over a sus4 chord. There's no 3rd to fight with." },
  { group: "World & exotic sounds", id: "wholetone", name: "Whole tone", aka: "Every step is 2 frets", iv: [0, 2, 4, 6, 8, 10], alt: { 6: "#4", 8: "#5" },
    feel: "Dreamy, weightless, unresolved, like a dream sequence or falling into a flashback. No note feels like home.",
    use: "Debussy, cartoons and film dream scenes, jazz over augmented chords.",
    tip: "Move any shape up 2 frets and it's the same scale. There are only two whole-tone scales." },
  { group: "World & exotic sounds", id: "diminished", name: "Diminished (half-whole)", aka: "Octatonic · alternates 1 and 2 frets", iv: [0, 1, 3, 4, 6, 7, 9, 10],
    feel: "Tense, creepy, chaotic, the horror-movie sound. It's built from stacked minor 3rds, so it's symmetrical and keeps climbing.",
    use: "Jazz over 7b9 chords, horror scores, thrash and tech metal runs.",
    tip: "Every shape repeats every 3 frets. Move a lick up 3 frets and it still fits." },
];

/* ---------- chords: formulas and the 5 CAGED shapes ----------
   Shapes are the open chords, strings low E → high e, -1 = don't play.
   `r` is the open chord's root note; moving it up `shift` frets gives any key. */
const MU_CHORDS = {
  maj:  { name: "Major", sym: "", iv: [0, 4, 7], feel: "Bright, stable, happy.",
    shapes: { C: [-1, 3, 2, 0, 1, 0], A: [-1, 0, 2, 2, 2, 0], G: [3, 2, 0, 0, 0, 3], E: [0, 2, 2, 1, 0, 0], D: [-1, -1, 0, 2, 3, 2] } },
  min:  { name: "Minor", sym: "m", iv: [0, 3, 7], feel: "Sad, dark, serious.",
    shapes: { C: [-1, 3, 1, 0, 1, -1], A: [-1, 0, 2, 2, 1, 0], G: [3, 1, 0, 0, 3, 3], E: [0, 2, 2, 0, 0, 0], D: [-1, -1, 0, 2, 3, 1] } },
  dom7: { name: "Dominant 7", sym: "7", iv: [0, 4, 7, 10], feel: "Bluesy, restless. It wants to move to the next chord.",
    shapes: { C: [-1, 3, 2, 3, 1, 0], A: [-1, 0, 2, 0, 2, 0], G: [3, 2, 0, 0, 0, 1], E: [0, 2, 0, 1, 0, 0], D: [-1, -1, 0, 2, 1, 2] } },
  maj7: { name: "Major 7", sym: "maj7", iv: [0, 4, 7, 11], feel: "Soft, jazzy, dreamy, a bit nostalgic.",
    shapes: { C: [-1, 3, 2, 0, 0, 0], A: [-1, 0, 2, 1, 2, 0], G: [3, 2, 0, 0, 0, 2], E: [0, 2, 1, 1, 0, 0], D: [-1, -1, 0, 2, 2, 2] } },
  min7: { name: "Minor 7", sym: "m7", iv: [0, 3, 7, 10], feel: "Mellow, smooth, soulful minor.",
    shapes: { C: [-1, 3, 1, 3, 1, -1], A: [-1, 0, 2, 0, 1, 0], G: [3, 1, 3, 0, 3, 3], E: [0, 2, 0, 0, 0, 0], D: [-1, -1, 0, 2, 1, 1] } },
};
const MU_SHAPE_ROOT = { C: 0, A: 9, G: 7, E: 4, D: 2 };
const MU_SHAPE_COLOR = { C: "#e0643a", A: "#e8b64c", G: "#8fc7a4", E: "#6fa8dc", D: "#c08ad8" };
const MU_SHAPE_NOTE = {
  C: "Root on the A string under your ring finger, with a second root on the B string.",
  A: "Root on the A string (barre). This is the classic 'A-shape barre chord'.",
  G: "Root on the low E and high e strings. A big stretch, often played as a partial chord.",
  E: "Root on the low E string (full barre). The most common barre chord.",
  D: "Root on the D string. Small, high-pitched shape on the top 4 strings.",
};

function muShapes(root, type) {
  const def = MU_CHORDS[type];
  return Object.entries(def.shapes).map(([name, frets]) => {
    const shift = (root - MU_SHAPE_ROOT[name] + 12) % 12;
    const f = frets.map(x => x < 0 ? -1 : x + shift);
    const played = f.filter(x => x >= 0);
    return { name, shift, frets: f, low: Math.min(...played), high: Math.max(...played) };
  }).sort((a, b) => a.low - b.low || a.high - b.high);
}

/* ---------- sound: a plucked-string synth (Karplus-Strong), no files needed ---------- */
let muCtx = null; const muBufs = {};
function muAudio() { muCtx ||= new (window.AudioContext || window.webkitAudioContext)(); if (muCtx.state === "suspended") muCtx.resume(); return muCtx; }
const muFreq = (midi, a4 = 440) => a4 * Math.pow(2, (midi - 69) / 12);
function muPluckBuf(midi, a4 = 440) {
  const key = midi + "@" + a4; if (muBufs[key]) return muBufs[key];
  const ctx = muAudio(), sr = ctx.sampleRate, len = Math.floor(sr * 2.2), buf = ctx.createBuffer(1, len, sr), d = buf.getChannelData(0);
  const N = Math.max(2, Math.round(sr / muFreq(midi, a4)));
  for (let i = 0; i < N; i++) d[i] = Math.random() * 2 - 1;
  const decay = midi > 70 ? .992 : .996;
  d[N] = d[0] * decay;
  for (let i = N + 1; i < len; i++) d[i] = decay * .5 * (d[i - N] + d[i - N - 1]);
  return (muBufs[key] = buf);
}
function muPlay(midi, when = 0, vol = .45, a4 = 440) {
  const ctx = muAudio(), src = ctx.createBufferSource(), g = ctx.createGain();
  src.buffer = muPluckBuf(midi, a4); g.gain.value = vol;
  src.connect(g).connect(ctx.destination); src.start(ctx.currentTime + when);
}

/* ================= TUNER ================= */
const MU_TUNINGS = {
  standard: { name: "Standard (E A D G B E)", notes: [40, 45, 50, 55, 59, 64] },
  dropd:    { name: "Drop D (D A D G B E)", notes: [38, 45, 50, 55, 59, 64] },
  halfdown: { name: "Half step down (Eb Ab Db Gb Bb Eb)", notes: [39, 44, 49, 54, 58, 63] },
  dropc:    { name: "Drop C (C G C F A D)", notes: [36, 43, 48, 53, 57, 62] },
  dadgad:   { name: "DADGAD", notes: [38, 45, 50, 55, 57, 62] },
  openg:    { name: "Open G (D G D G B D)", notes: [38, 43, 50, 55, 59, 62] },
  bass:     { name: "Bass (E A D G)", notes: [28, 33, 38, 43] },
};
const TU = { on: false, stream: null, an: null, buf: null, raf: 0, hist: [], tuning: "standard", a4: 440, last: 0 };
const muNoteName = (midi) => MU_SH[((midi % 12) + 12) % 12] + (Math.floor(midi / 12) - 1);

async function startTuner() {
  const msg = $("#tu-msg");
  if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) { msg.textContent = "Your browser blocks the microphone on this page. Open the site over https (the live site) in Chrome, Edge, Firefox or Safari."; return; }
  try {
    TU.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
  } catch (e) {
    msg.textContent = e.name === "NotAllowedError" ? "Microphone access was blocked. Click the lock/mic icon in the address bar, allow the microphone, then press Start again." : "Couldn't open a microphone (" + e.name + "). Check that one is plugged in.";
    return;
  }
  const ctx = muAudio(), srcNode = ctx.createMediaStreamSource(TU.stream);
  TU.an = ctx.createAnalyser(); TU.an.fftSize = 4096; srcNode.connect(TU.an);
  TU.buf = new Float32Array(TU.an.fftSize); TU.on = true; TU.hist = [];
  msg.textContent = "Listening… play one string at a time and let it ring.";
  renderTunerButton(); tunerLoop();
}
function stopTuner() {
  if (!TU.on && !TU.stream) return;
  TU.on = false; cancelAnimationFrame(TU.raf);
  TU.stream?.getTracks().forEach(t => t.stop()); TU.stream = null; TU.an = null;
  if ($("#tu-msg")) { $("#tu-msg").textContent = "Tuner off. The microphone is closed."; renderTunerButton(); muShowPitch(null); }
}

/* pitch with the YIN method: find the shortest lag where the wave nearly repeats itself */
function muDetectPitch(buf, sr) {
  let rms = 0; for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
  if (Math.sqrt(rms / buf.length) < .008) return -1;              // too quiet
  const maxLag = Math.min(Math.floor(sr / 38), buf.length >> 1), minLag = Math.floor(sr / 1400), W = buf.length - maxLag;
  const d = new Float32Array(maxLag + 2);
  for (let lag = 1; lag <= maxLag + 1; lag++) { let s = 0; for (let i = 0; i < W; i++) { const v = buf[i] - buf[i + lag]; s += v * v; } d[lag] = s; }
  // cumulative mean normalized difference
  const c = new Float32Array(maxLag + 2); c[0] = 1; let run = 0;
  for (let lag = 1; lag <= maxLag + 1; lag++) { run += d[lag]; c[lag] = run ? d[lag] * lag / run : 1; }
  let tau = -1;
  for (let lag = minLag; lag <= maxLag; lag++) if (c[lag] < .15) { while (lag + 1 <= maxLag && c[lag + 1] < c[lag]) lag++; tau = lag; break; }
  if (tau < 0) {                                                   // no clear dip: take the deepest one if it's decent
    let best = minLag; for (let lag = minLag; lag <= maxLag; lag++) if (c[lag] < c[best]) best = lag;
    if (c[best] > .35) return -1; tau = best;
  }
  const x1 = c[tau - 1], x2 = c[tau], x3 = c[tau + 1], den = x1 + x3 - 2 * x2;
  return sr / (den ? tau + (x1 - x3) / (2 * den) : tau);
}
function tunerLoop() {
  if (!TU.on) return;
  TU.raf = requestAnimationFrame(tunerLoop);
  const now = performance.now(); if (now - TU.last < 45) return; TU.last = now;
  TU.an.getFloatTimeDomainData(TU.buf);
  const f = muDetectPitch(TU.buf, muCtx.sampleRate);
  if (f > 0) { TU.hist.push(f); if (TU.hist.length > 5) TU.hist.shift(); TU.miss = 0; }
  else if (++TU.miss > 12) TU.hist = [];
  const sorted = [...TU.hist].sort((x, y) => x - y);
  muShowPitch(sorted.length >= 2 ? sorted[sorted.length >> 1] : null);
}
function muShowPitch(f) {
  const note = $("#tu-note"), info = $("#tu-info"), mark = $("#tu-mark"), hint = $("#tu-hint");
  if (!note) return;
  document.querySelectorAll(".tu-string").forEach(b => b.classList.remove("near"));
  if (!f) { note.textContent = "–"; info.textContent = TU.on ? "Play a note" : ""; mark.style.left = "50%"; mark.className = "tu-mark"; hint.textContent = ""; return; }
  const m = 69 + 12 * Math.log2(f / TU.a4), midi = Math.round(m), cents = Math.round((m - midi) * 100);
  note.innerHTML = `${MU_SH[((midi % 12) + 12) % 12]}<sub>${Math.floor(midi / 12) - 1}</sub>`;
  // nearest string of the chosen tuning
  const strings = MU_TUNINGS[TU.tuning].notes;
  let near = 0; strings.forEach((s, i) => { if (Math.abs(m - s) < Math.abs(m - strings[near])) near = i; });
  const off = Math.round((m - strings[near]) * 100);
  const useString = Math.abs(off) <= 300;
  const shown = useString ? off : cents;
  info.textContent = `${f.toFixed(1)} Hz · ${cents > 0 ? "+" : ""}${cents} cents` + (useString ? ` · string ${strings.length - near} (${muNoteName(strings[near])})` : "");
  if (useString) document.querySelector(`.tu-string[data-i="${near}"]`)?.classList.add("near");
  const clamped = Math.max(-50, Math.min(50, shown));
  mark.style.left = (50 + clamped) + "%";
  const ok = Math.abs(shown) <= 5;
  mark.className = "tu-mark" + (ok ? " ok" : Math.abs(shown) <= 15 ? " close" : "");
  hint.textContent = ok ? "In tune ✓" : shown < 0 ? (useString ? "Too low: tighten (tune up) ↑" : "Flat ↑") : (useString ? "Too high: loosen (tune down) ↓" : "Sharp ↓");
}
function renderTunerButton() { const b = $("#tu-toggle"); if (b) { b.textContent = TU.on ? "Stop tuner" : "Start tuner (uses your microphone)"; b.classList.toggle("primary", !TU.on); } }

function renderTuner() {
  const t = MU_TUNINGS[TU.tuning];
  return `<div class="two-col mu-tuner">
    <div class="panel tu-main">
      <div class="tu-note" id="tu-note">–</div>
      <div class="muted" id="tu-info"></div>
      <div class="tu-meter" aria-hidden="true"><div class="tu-scale">${[-50, -25, 0, 25, 50].map(v => `<span style="left:${50 + v}%">${v > 0 ? "+" + v : v}</span>`).join("")}</div><div class="tu-center"></div><div class="tu-mark" id="tu-mark"></div></div>
      <div class="tu-hint" id="tu-hint"></div>
      <button class="btn primary" id="tu-toggle" style="margin-top:12px">Start tuner (uses your microphone)</button>
      <p class="muted" id="tu-msg" style="margin:10px 0 0;font-size:.9em">Your browser will ask to use the microphone. The sound stays on your device: nothing is recorded or sent anywhere.</p>
    </div>
    <div class="panel">
      <h3>Tuning</h3>
      <select id="tu-tuning" aria-label="Tuning">${Object.entries(MU_TUNINGS).map(([k, v]) => `<option value="${k}"${k === TU.tuning ? " selected" : ""}>${esc(v.name)}</option>`).join("")}</select>
      <div class="side-label">Strings: tap one to hear the target note</div>
      <div class="tu-strings">${t.notes.map((n, i) => `<button class="tu-string" data-i="${i}" data-midi="${n}"><b>${muNoteName(n)}</b><span>${t.notes.length - i}</span></button>`).join("")}</div>
      <details><summary>How to tune</summary><ol class="highlights" style="margin-top:8px">
        <li>Press Start and allow the microphone. A quiet room helps.</li>
        <li>Pluck one open string and let it ring. Don't touch the other strings.</li>
        <li>Marker left of center = too low, so tighten the peg. Right = too high, so loosen it.</li>
        <li>Always finish by tuning <i>up</i> to the note. The string holds its pitch better that way.</li>
        <li>Green (within ±5 cents) means in tune. Check all six again; the neck shifts a little as you go.</li>
      </ol></details>
      <details style="margin-top:8px"${TU.a4 !== 440 ? " open" : ""}><summary>Advanced options</summary>
        <label class="field" style="margin:10px 0 4px"><span>Reference pitch: A = <b id="tu-a4-out">${TU.a4}</b> Hz</span><input type="range" id="tu-a4" min="430" max="450" step="1" value="${TU.a4}"></label>
        <p class="muted" style="margin:0;font-size:.85em">Leave this at 440 (the normal setting). Only change it to match a piano or recording that's slightly off. <button class="btn small" id="tu-a4-reset">Reset to 440</button></p>
      </details>
    </div>
  </div>`;
}

/* ================= FRETBOARD (SVG) =================
   marks: [{s: string 0..5 (0 = low E), f: fret, label, root, color, dim}] */
function muFretboard(marks, frets = 15) {
  const W = 46, H = 26, L = 40, T = 22, w = L + frets * W + 12, h = T + 5 * H + 30;
  const x = (f) => f === 0 ? L - 18 : L + (f - .5) * W, y = (s) => T + (5 - s) * H;   // high e on top, like tab
  let g = `<svg class="mu-fb" viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="Guitar neck">`;
  for (const f of [3, 5, 7, 9, 15].filter(f => f <= frets)) g += `<circle cx="${L + (f - .5) * W}" cy="${T + 2.5 * H}" r="5" class="fb-inlay"/>`;
  if (frets >= 12) g += `<circle cx="${L + 11.5 * W}" cy="${T + 1.5 * H}" r="5" class="fb-inlay"/><circle cx="${L + 11.5 * W}" cy="${T + 3.5 * H}" r="5" class="fb-inlay"/>`;
  for (let f = 0; f <= frets; f++) g += `<line x1="${L + f * W}" y1="${T}" x2="${L + f * W}" y2="${T + 5 * H}" class="${f ? "fb-fret" : "fb-nut"}"/>`;
  for (let s = 0; s < 6; s++) g += `<line x1="${L}" y1="${y(s)}" x2="${L + frets * W}" y2="${y(s)}" class="fb-string" stroke-width="${1 + (5 - s) * .35}"/>`;
  for (let f = 1; f <= frets; f++) g += `<text x="${x(f)}" y="${h - 6}" class="fb-num">${f}</text>`;
  for (const m of marks) {
    if (m.f > frets) continue;
    const fill = m.color || (m.root ? "var(--color-accent)" : "var(--color-surface-2)");
    g += `<g class="fb-dot${m.dim ? " dim" : ""}${m.root ? " root" : ""}"><circle cx="${x(m.f)}" cy="${y(m.s)}" r="11" fill="${fill}"/><text x="${x(m.f)}" y="${y(m.s) + 4}">${esc(m.label)}</text></g>`;
  }
  return g + "</svg>";
}

/* ================= SCALES ================= */
function renderScales() {
  const sc = MU_SCALES.find(s => s.id === MU.scale) || MU_SCALES[0];
  const names = muSpell(MU.root, sc.iv), pcs = sc.iv.map(i => (MU.root + i) % 12);
  const marks = [];
  MU_GUITAR.forEach((open, s) => { for (let f = 0; f <= 15; f++) {
    const k = pcs.indexOf((open + f) % 12); if (k < 0) continue;
    marks.push({ s, f, root: k === 0, label: MU.labels === "notes" ? names[k] : muDeg(sc.iv[k], sc.alt) });
  } });
  const groups = [...new Set(MU_SCALES.map(s => s.group))];
  const modes = MU_SCALES.filter(s => s.bright).sort((a, b) => b.bright - a.bright);
  return `<div class="mu-layout">
    <aside class="mu-side" aria-label="Scales">
      <div class="side-label">Key</div>
      <select id="mu-root" aria-label="Root note">${MU_ROOTS.map((r, i) => `<option value="${i}"${i === MU.root ? " selected" : ""}>${r}</option>`).join("")}</select>
      ${groups.map(gr => `<div class="side-label">${esc(gr)}</div><div class="side-list">${MU_SCALES.filter(s => s.group === gr).map(s =>
        `<button class="side-item${s.id === sc.id ? " active" : ""}" data-scale="${s.id}">${esc(s.name)}</button>`).join("")}</div>`).join("")}
    </aside>
    <div class="content">
      <div class="panel">
        <div class="row" style="justify-content:space-between;align-items:flex-start">
          <div><h2 class="display" style="font-size:1.8rem">${esc(names[0])} ${esc(sc.name)}</h2><div class="muted">${esc(sc.aka)}</div></div>
          <div class="row"><button class="btn primary" id="mu-play-scale">▶ Hear it</button></div>
        </div>
        <div class="mu-notes">${names.map((n, k) => `<div class="${k ? "" : "root"}"><b>${esc(n)}</b><span>${esc(muDeg(sc.iv[k], sc.alt))}</span></div>`).join("")}</div>
        <p class="muted" style="margin:4px 0 0;font-size:.88em">Steps (frets between notes): ${sc.iv.map((v, k) => (sc.iv[k + 1] ?? 12) - v).map(d => d === 1 ? "H" : d === 2 ? "W" : d === 3 ? "W½" : d + "").join(" – ")} &nbsp;·&nbsp; H = 1 fret, W = 2 frets, W½ = 3 frets</p>
      </div>
      <div class="two-col">
        <div class="panel"><h3>What it feels like</h3><p style="margin:0">${esc(sc.feel)}</p></div>
        <div class="panel"><h3>Where you hear it</h3><p style="margin:0 0 8px">${esc(sc.use)}</p><p class="muted" style="margin:0"><b>Try it:</b> ${esc(sc.tip)}</p></div>
      </div>
      <div class="panel">
        <div class="row" style="justify-content:space-between;margin-bottom:8px"><h3 style="margin:0">On the neck (frets 0–15)</h3>
          <div class="chips" style="margin:0"><button class="chip${MU.labels === "notes" ? " active" : ""}" data-labels="notes">Note names</button><button class="chip${MU.labels === "deg" ? " active" : ""}" data-labels="deg">Intervals</button></div></div>
        <div class="mu-scroll">${muFretboard(marks)}</div>
        <p class="muted" style="margin:8px 0 0;font-size:.88em">Orange = root. The top line is the thin high e string, like reading tab.</p>
      </div>
      ${sc.bright ? `<div class="panel"><h3>Mode brightness</h3><div class="mu-bright">${modes.map(m => `<button class="${m.id === sc.id ? "active" : ""}" data-scale="${m.id}" style="--b:${m.bright}">${esc(m.name)}</button>`).join("")}</div>
        <p class="muted" style="margin:8px 0 0;font-size:.88em">All 7 modes use the same notes as one major scale, each starting on a different note. From Lydian down to Locrian, each mode flattens one more note, so each one sounds a step darker.</p></div>` : ""}
    </div>
  </div>`;
}

/* ================= CHORDS (CAGED) ================= */
function muChordBox(shape, root, type) {
  const iv = MU_CHORDS[type].iv, rows = 5, base = shape.low <= 1 ? 1 : shape.low;
  const W = 22, H = 24, L = 26, T = 26, w = L + 5 * W + 20, h = T + rows * H + 10;
  let g = `<svg viewBox="0 0 ${w} ${h}" class="mu-box" role="img" aria-label="${esc(shape.name)} shape">`;
  for (let r = 0; r <= rows; r++) g += `<line x1="${L}" y1="${T + r * H}" x2="${L + 5 * W}" y2="${T + r * H}" class="${r === 0 && base === 1 ? "fb-nut" : "fb-fret"}"/>`;
  for (let s = 0; s < 6; s++) g += `<line x1="${L + s * W}" y1="${T}" x2="${L + s * W}" y2="${T + rows * H}" class="fb-string"/>`;
  if (base > 1) g += `<text x="${L - 8}" y="${T + H / 2 + 4}" class="fb-num" text-anchor="end">${base}fr</text>`;
  shape.frets.forEach((f, s) => {
    const cx = L + s * W;
    if (f < 0) { g += `<text x="${cx}" y="${T - 8}" class="fb-num">✕</text>`; return; }
    const semi = ((MU_GUITAR[s] + f - root) % 12 + 12) % 12, lab = semi === 0 ? "R" : muDeg(semi);
    if (f === 0) { g += `<circle cx="${cx}" cy="${T - 12}" r="6" class="fb-open${semi === 0 ? " root" : ""}"/>`; return; }
    const cy = T + (f - base + .5) * H;
    g += `<g class="fb-dot${semi === 0 ? " root" : ""}"><circle cx="${cx}" cy="${cy}" r="9.5" fill="${semi === 0 ? "var(--color-accent)" : "var(--color-surface-2)"}"/><text x="${cx}" y="${cy + 4}" style="font-size:9px">${lab}</text></g>`;
  });
  return g + "</svg>";
}
function renderChords() {
  const def = MU_CHORDS[MU.cType], root = MU.cRoot, shapes = muShapes(root, MU.cType);
  const names = muSpell(root, def.iv), title = names[0] + def.sym;
  const sel = shapes.find(s => s.name === MU.shape);
  const marks = [];
  for (const sh of sel ? [sel, ...shapes.filter(x => x !== sel)] : shapes) sh.frets.forEach((f, s) => {
    if (f < 0) return;
    const semi = ((MU_GUITAR[s] + f - root) % 12 + 12) % 12;
    if (marks.some(m => m.s === s && m.f === f)) return;              // neighboring shapes share notes
    marks.push({ s, f, root: semi === 0, label: semi === 0 ? "R" : muDeg(semi), color: MU_SHAPE_COLOR[sh.name], dim: sel && sel !== sh });
  });
  if (sel) marks.sort((a, b) => (a.dim ? 0 : 1) - (b.dim ? 0 : 1));
  return `<div class="panel">
      <div class="row" style="justify-content:space-between;align-items:flex-end">
        <div class="row" style="align-items:flex-end">
          <label class="field" style="margin:0;min-width:110px"><span>Root</span><select id="ch-root">${MU_ROOTS.map((r, i) => `<option value="${i}"${i === root ? " selected" : ""}>${r}</option>`).join("")}</select></label>
          <label class="field" style="margin:0;min-width:150px"><span>Chord type</span><select id="ch-type">${Object.entries(MU_CHORDS).map(([k, v]) => `<option value="${k}"${k === MU.cType ? " selected" : ""}>${esc(v.name)}</option>`).join("")}</select></label>
        </div>
        <div><h2 class="display" style="font-size:2rem;text-align:right">${esc(title)}</h2>
          <div class="muted" style="text-align:right">${names.map((n, k) => `${esc(n)} <span style="opacity:.7">(${k ? muDeg(def.iv[k]) : "R"})</span>`).join(" · ")}</div></div>
      </div>
      <p style="margin:12px 0 0"><b>${esc(def.name)}</b> = ${def.iv.map(i => i ? muDeg(i) : "1").join(" – ")}. ${esc(def.feel)}</p>
    </div>
    <div class="panel">
      <h3>The 5 shapes up the neck</h3>
      <div class="mu-shapes">${shapes.map(sh => `<div class="mu-shape${sh === sel ? " active" : ""}" data-shape="${sh.name}" role="button" tabindex="0" aria-pressed="${sh === sel}" style="--sc:${MU_SHAPE_COLOR[sh.name]}">
        <div class="row" style="justify-content:space-between"><b>${sh.name} shape</b><span class="muted" style="font-size:.8em">frets ${sh.low}–${sh.high}</span></div>
        ${muChordBox(sh, root, MU.cType)}
        <button class="btn small mu-strum" data-strum="${sh.name}">▶ Strum</button></div>`).join("")}</div>
      <p class="muted" style="margin:8px 0 0;font-size:.88em">R = root, 3 / b3 = third, 5 = fifth, 7 / b7 = seventh. ✕ = don't play that string, ○ = open string. Tap a shape to light it up on the neck below.</p>
    </div>
    <div class="panel">
      <div class="row" style="justify-content:space-between;margin-bottom:8px"><h3 style="margin:0">Every ${esc(title)} on the neck</h3>${sel ? `<button class="btn small" data-shape="">Show all</button>` : ""}</div>
      <div class="mu-scroll">${muFretboard(marks)}</div>
      <div class="row" style="margin-top:8px">${shapes.map(sh => `<span class="tag" style="border:1px solid ${MU_SHAPE_COLOR[sh.name]};color:${MU_SHAPE_COLOR[sh.name]}">${sh.name} shape</span>`).join("")}</div>
    </div>
    <div class="two-col">
      <div class="panel"><h3>How CAGED works</h3>
        <p style="margin-top:0">Almost every chord on guitar comes from five open chords: <b>C, A, G, E and D</b>. Slide any of those shapes up the neck (your index finger becomes the nut) and it becomes a different chord.</p>
        <p>For any chord, the five shapes always come in the order <b>C → A → G → E → D</b>, then loop back to C an octave higher. Each shape shares notes with the next one, so they connect like puzzle pieces and cover the whole neck.</p>
        <p style="margin-bottom:0">Some shapes are hard to play as full chords (G and C especially). Guitarists often play just the top 3–4 strings of them, or use them as maps for solos.</p></div>
      <div class="panel"><h3>Where the root is in each shape</h3>
        <ul class="highlights">${["C", "A", "G", "E", "D"].map(n => `<li><b style="color:${MU_SHAPE_COLOR[n]}">${n} shape:</b> ${esc(MU_SHAPE_NOTE[n])}</li>`).join("")}</ul>
        <p class="muted" style="margin:8px 0 0">Soloing tip: each shape sits on top of one minor/major pentatonic box. Target the chord tones (R, 3, 5) in the shape you're in and your solo will follow the chords.</p></div>
    </div>`;
}

/* ================= PAGE ================= */
function renderMusic(sub) {
  if (["tuner", "scales", "chords"].includes(sub)) MU.tab = sub;
  if (MU.tab !== "tuner") stopTuner();
  const tabs = [["tuner", "🎚 Tuner"], ["scales", "🎼 Scales & modes"], ["chords", "🎸 Chords (CAGED)"]];
  $("#mu-tabs").innerHTML = tabs.map(([k, l]) => `<a class="chip${k === MU.tab ? " active" : ""}" href="#music/${k}">${l}</a>`).join("");
  const body = $("#mu-body");
  body.innerHTML = MU.tab === "tuner" ? renderTuner() : MU.tab === "scales" ? renderScales() : renderChords();
  if (MU.tab === "tuner") { renderTunerButton(); if (TU.on) $("#tu-msg").textContent = "Listening… play one string at a time and let it ring."; }
}
function muPlayScale() {
  const sc = MU_SCALES.find(s => s.id === MU.scale), base = 48 + MU.root;
  const up = [...sc.iv, 12], seq = [...up, ...up.slice(0, -1).reverse()];
  seq.forEach((iv, i) => muPlay(base + iv, i * .26, .4));
}
function muStrum(name) {
  const sh = muShapes(MU.cRoot, MU.cType).find(s => s.name === name);
  let k = 0; sh.frets.forEach((f, s) => { if (f >= 0) muPlay(MU_GUITAR[s] + f, (k++) * .035, .3); });
}

(function wireMusic() {
  const page = $("#page-music"); if (!page) return;
  page.addEventListener("click", e => {
    const t = e.target;
    if (t.closest("#tu-a4-reset")) { TU.a4 = 440; $("#tu-a4").value = 440; $("#tu-a4-out").textContent = 440; return; }
    if (t.closest("#tu-toggle")) { TU.on ? stopTuner() : startTuner(); return; }
    const str = t.closest(".tu-string"); if (str) { muPlay(+str.dataset.midi, 0, .5, TU.a4); return; }
    const sc = t.closest("[data-scale]"); if (sc) { MU.scale = sc.dataset.scale; renderMusic(); return; }
    const lb = t.closest("[data-labels]"); if (lb) { MU.labels = lb.dataset.labels; renderMusic(); return; }
    if (t.closest("#mu-play-scale")) { muPlayScale(); return; }
    const st = t.closest("[data-strum]"); if (st) { muStrum(st.dataset.strum); return; }
    const sh = t.closest("[data-shape]"); if (sh) { MU.shape = sh.dataset.shape === MU.shape ? null : (sh.dataset.shape || null); renderMusic(); return; }
  });
  page.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches?.(".mu-shape")) { e.preventDefault(); e.target.click(); } });
  page.addEventListener("change", e => {
    const id = e.target.id;
    if (id === "mu-root") { MU.root = +e.target.value; renderMusic(); }
    if (id === "ch-root") { MU.cRoot = +e.target.value; renderMusic(); }
    if (id === "ch-type") { MU.cType = e.target.value; renderMusic(); }
    if (id === "tu-tuning") { TU.tuning = e.target.value; renderMusic(); }
  });
  page.addEventListener("input", e => { if (e.target.id === "tu-a4") { TU.a4 = +e.target.value; $("#tu-a4-out").textContent = TU.a4; } });
  document.addEventListener("visibilitychange", () => { if (document.hidden) stopTuner(); });
  // app.js may route before this file loads: draw now if we landed straight on #music
  const [p, sub] = location.hash.slice(1).split("/");
  if (p === "music") renderMusic(sub);
})();
