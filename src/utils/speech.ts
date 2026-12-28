// Natural English TTS utility that avoids macOS novelty/creepy voices
// (e.g., Albert, Bad News, Bahh, Bells, Deranged, Whisper, Zarvox, etc.)

const NOVELTY_VOICE_BLOCKLIST = [
  'albert',
  'bad news',
  'bahh',
  'bells',
  'boing',
  'bubbles',
  'cellos',
  'deranged',
  'eddy',
  'flo',
  'fred',
  'good news',
  'grandma',
  'grandpa',
  'hysterical',
  'jester',
  'junior',
  'kathy',
  'organ',
  'pipe organ',
  'princess',
  'ralph',
  'reed',
  'rocko',
  'sandy',
  'shelley',
  'superstar',
  'trinoids',
  'whisper',
  'wobble',
  'zarvox',
];

const PREFERRED_VOICE_PATTERNS = [
  /^google us english$/i,
  /^samantha(\s|$|\()/i,
  /^ava(\s|$|\()/i,
  /^allison(\s|$|\()/i,
  /^alex(\s|$|\()/i,
  /^zoe(\s|$|\()/i,
  /^nicky(\s|$|\()/i,
  /^aaron(\s|$|\()/i,
  /^evan(\s|$|\()/i,
  /^nathan(\s|$|\()/i,
  /^susan(\s|$|\()/i,
  /^tom(\s|$|\()/i,
  /^victoria(\s|$|\()/i,
  /microsoft (aria|jenny|guy|zira|david|mark)/i,
  /^google uk english (female|male)$/i,
  /^daniel(\s|$|\()/i,
  /^karen(\s|$|\()/i,
  /^moira(\s|$|\()/i,
  /^tessa(\s|$|\()/i,
];

let cachedNaturalVoice: SpeechSynthesisVoice | null = null;
let voicesInitialized = false;

function isBlockedVoice(voice: SpeechSynthesisVoice): boolean {
  const lower = voice.name.toLowerCase();
  return NOVELTY_VOICE_BLOCKLIST.some((bad) => lower.includes(bad));
}

function pickBestEnglishVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const englishVoices = voices.filter(
    (v) => v.lang.toLowerCase().startsWith('en') && !isBlockedVoice(v)
  );
  if (!englishVoices.length) return null;

  // 1. Prefer Enhanced / Premium / Natural / Neural en-US voices from our preferred list
  for (const pattern of PREFERRED_VOICE_PATTERNS) {
    const enhancedMatch = englishVoices.find(
      (v) =>
        pattern.test(v.name) &&
        /enhanced|premium|natural|neural|google/i.test(v.name)
    );
    if (enhancedMatch) return enhancedMatch;

    const match = englishVoices.find((v) => pattern.test(v.name));
    if (match) return match;
  }

  // 2. Any non-blocked en-US voice
  const usVoice = englishVoices.find((v) => v.lang.toLowerCase() === 'en-us');
  if (usVoice) return usVoice;

  // 3. Any non-blocked English voice
  return englishVoices[0];
}

function ensureVoicesLoaded() {
  if (voicesInitialized || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  voicesInitialized = true;
  cachedNaturalVoice = pickBestEnglishVoice();
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    cachedNaturalVoice = pickBestEnglishVoice();
  });
}

export function speakEnglish(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  ensureVoicesLoaded();

  const synth = window.speechSynthesis;
  synth.cancel();

  const clean = text.replace(/\s*\(.*?\)/g, '').trim();
  if (!clean) return;

  const voice = cachedNaturalVoice || pickBestEnglishVoice();
  if (voice) {
    cachedNaturalVoice = voice;
  }

  const utterance = new SpeechSynthesisUtterance(clean);
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  } else {
    utterance.lang = 'en-US';
  }
  utterance.rate = 0.94;
  utterance.pitch = 1.0;

  synth.speak(utterance);
}
