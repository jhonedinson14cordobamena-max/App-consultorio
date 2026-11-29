/**
 * Música ambiental generativa para "Vive la Historia".
 *
 * No son archivos de audio: es un pequeño motor construido con la Web Audio
 * API que sintetiza, en el propio navegador, una textura ambiental distinta
 * según el estado emocional de cada relato (tensión, triunfo, asombro,
 * lamento, paz, valentía, misterio). No requiere descargar nada ni agrega
 * dependencias — son osciladores, un filtro y una envolvente de volumen.
 *
 * MOOD_PROFILES: definición sonora de cada estado de ánimo (acorde base,
 * tipo de onda, brillo del filtro, velocidad de "respiración").
 *
 * EXPERIENCE_MOODS: mapa id de "Vive la Historia" -> uno o varios estados
 * de ánimo (un estado por escena, para los relatos de varias escenas).
 * getMoodSequenceForExperience(id, era) resuelve con reserva por época si
 * un id no está mapeado explícitamente.
 */

const MOOD_PROFILES = {
  peace: { chord: [261.63, 329.63, 392.0], wave: "sine", filterHz: 1400, breathSeconds: 6.5, gain: 0.05 },
  awe: { chord: [261.63, 392.0, 523.25], wave: "triangle", filterHz: 1800, breathSeconds: 8, gain: 0.05 },
  tension: { chord: [220.0, 233.08, 311.13], wave: "sawtooth", filterHz: 650, breathSeconds: 3.2, gain: 0.035 },
  sorrow: { chord: [220.0, 261.63, 329.63], wave: "sine", filterHz: 900, breathSeconds: 7, gain: 0.045 },
  triumph: { chord: [261.63, 329.63, 392.0, 523.25], wave: "triangle", filterHz: 2400, breathSeconds: 2.6, gain: 0.05 },
  courage: { chord: [293.66, 392.0, 440.0], wave: "triangle", filterHz: 1600, breathSeconds: 3.6, gain: 0.05 },
  mystery: { chord: [261.63, 293.66, 369.99, 415.3], wave: "triangle", filterHz: 1100, breathSeconds: 9, gain: 0.04 },
};

const ERA_FALLBACK_MOOD = {
  "Orígenes: Creación y primeros descendientes": "awe",
  "Los Patriarcas y sus familias": "courage",
  "Éxodo y el desierto": "tension",
  "Conquista y Jueces": "triumph",
  "Reino unido: Samuel, Saúl, David y Salomón": "courage",
  "Reinos divididos y sus profetas": "tension",
  "Exilio y regreso": "sorrow",
  "Sabiduría, Salmos y profetas menores": "mystery",
};

const EXPERIENCE_MOODS = {
  // Orígenes
  adam: ["peace"],
  eve: ["tension"],
  noah: ["tension", "tension", "triumph"],
  cain: ["sorrow"],
  enoch: ["awe"],
  // Patriarcas
  "abraham-isaac": ["tension", "tension", "awe"],
  lot: ["tension"],
  sarah: ["awe"],
  hagar: ["courage"],
  "jacob-wrestling": ["mystery"],
  esau: ["sorrow"],
  rebekah: ["tension"],
  judah: ["courage"],
  melchizedek: ["mystery"],
  "joseph-forgiveness": ["triumph"],
  // Éxodo
  "moses-red-sea": ["tension", "triumph", "awe"],
  miriam: ["awe"],
  "aaron-calf": ["sorrow"],
  balaam: ["mystery"],
  caleb: ["courage"],
  jethro: ["peace"],
  korah: ["tension"],
  "zelophehads-daughters": ["courage"],
  // Conquista y Jueces
  "joshua-jericho": ["triumph"],
  deborah: ["courage"],
  samson: ["tension"],
  ruth: ["peace"],
  rahab: ["courage"],
  achan: ["sorrow"],
  gideon: ["courage"],
  jephthah: ["sorrow"],
  naomi: ["sorrow"],
  boaz: ["peace"],
  // Reino unido
  "david-goliath": ["tension", "courage", "triumph"],
  hannah: ["awe"],
  "samuel-call": ["mystery"],
  "saul-disobedience": ["sorrow"],
  jonathan: ["courage"],
  "nathan-confronts": ["tension"],
  "queen-of-sheba": ["awe"],
  "solomon-wisdom": ["mystery"],
  // Reinos divididos
  "elijah-carmel": ["triumph"],
  "elijah-juniper": ["sorrow"],
  "widow-zarephath": ["courage"],
  "elisha-double": ["awe"],
  naaman: ["courage"],
  gehazi: ["sorrow"],
  naboth: ["sorrow"],
  hezekiah: ["courage"],
  josiah: ["awe"],
  jehoshaphat: ["courage"],
  athaliah: ["courage"],
  // Exilio y regreso
  "daniel-lions": ["tension", "tension", "triumph"],
  esther: ["tension", "courage", "triumph"],
  "isaiah-call": ["awe"],
  "jeremiah-call": ["sorrow"],
  "ezekiel-bones": ["awe"],
  "fiery-furnace-three": ["tension", "courage", "triumph"],
  nebuchadnezzar: ["mystery"],
  belshazzar: ["tension"],
  ezra: ["peace"],
  "nehemiah-wall": ["courage"],
  mordecai: ["courage"],
  cyrus: ["triumph"],
  zerubbabel: ["courage"],
  // Sabiduría y profetas menores
  "job-whirlwind": ["awe"],
  jonah: ["tension", "sorrow", "peace"],
  hosea: ["sorrow"],
  amos: ["courage"],
  micah: ["mystery"],
  habakkuk: ["awe"],
  zephaniah: ["tension"],
};

function getMoodSequenceForExperience(id, era) {
  if (EXPERIENCE_MOODS[id]) return EXPERIENCE_MOODS[id];
  const fallback = (era && ERA_FALLBACK_MOOD[era]) || "peace";
  return [fallback];
}

/* ---------- Motor de audio (Web Audio API) ---------- */

const AudioEngine = (() => {
  let ctx = null;
  let masterGain = null;
  let currentLayer = null; // { oscillators, filter, gain, lfo }
  let currentMoodKey = null;
  let muted = false;

  function loadMutedPref() {
    try {
      return localStorage.getItem("triviaMusicMuted") === "1";
    } catch (e) {
      return false;
    }
  }

  function saveMutedPref(value) {
    try {
      localStorage.setItem("triviaMusicMuted", value ? "1" : "0");
    } catch (e) {
      /* ignore */
    }
  }

  function ensureContext() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    masterGain = ctx.createGain();
    masterGain.gain.value = muted ? 0 : 1;
    masterGain.connect(ctx.destination);
    return ctx;
  }

  function teardownLayer(layer, fadeSeconds) {
    if (!layer) return;
    const now = ctx.currentTime;
    layer.gain.gain.cancelScheduledValues(now);
    layer.gain.gain.setValueAtTime(layer.gain.gain.value, now);
    layer.gain.gain.linearRampToValueAtTime(0.0001, now + fadeSeconds);
    layer.oscillators.forEach((osc) => {
      try {
        osc.stop(now + fadeSeconds + 0.05);
      } catch (e) {
        /* already stopped */
      }
    });
    setTimeout(() => {
      try {
        layer.lfo && layer.lfo.stop();
      } catch (e) {
        /* ignore */
      }
    }, (fadeSeconds + 0.1) * 1000);
  }

  function buildLayer(moodKey) {
    const profile = MOOD_PROFILES[moodKey] || MOOD_PROFILES.peace;
    const now = ctx.currentTime;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = profile.filterHz;

    const gain = ctx.createGain();
    gain.gain.value = 0.0001;
    filter.connect(gain);
    gain.connect(masterGain);

    const oscillators = profile.chord.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = profile.wave;
      osc.frequency.value = freq;
      osc.detune.value = idx === 0 ? 0 : (idx % 2 === 0 ? 4 : -4);
      osc.connect(filter);
      osc.start(now);
      return osc;
    });

    // LFO sutil de "respiración" sobre el volumen, para que no suene estático.
    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 1 / profile.breathSeconds;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = profile.gain * 0.4;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    lfo.start(now);

    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(profile.gain, now + 1.6);

    return { oscillators, filter, gain, lfo };
  }

  function setMood(moodKey) {
    if (moodKey === currentMoodKey && currentLayer) return;
    const context = ensureContext();
    if (!context) return;
    if (context.state === "suspended") context.resume();

    const previous = currentLayer;
    currentLayer = buildLayer(moodKey);
    currentMoodKey = moodKey;
    if (previous) teardownLayer(previous, 1.4);
  }

  function stop() {
    currentMoodKey = null;
    if (!ctx || !currentLayer) return;
    teardownLayer(currentLayer, 1.2);
    currentLayer = null;
  }

  function setMuted(value) {
    muted = value;
    saveMutedPref(muted);
    if (masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.linearRampToValueAtTime(muted ? 0 : 1, now + 0.3);
    }
  }

  function isMuted() {
    return muted;
  }

  function toggleMuted() {
    setMuted(!muted);
    return muted;
  }

  muted = loadMutedPref();

  return { setMood, stop, setMuted, isMuted, toggleMuted };
})();
