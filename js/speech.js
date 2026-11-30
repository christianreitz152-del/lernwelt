// Vorlesen über die eingebaute Sprachausgabe des Tablets (funktioniert offline).
// Stimme und Tempo kommen aus den Einstellungen (setVoice / setRate).
let voiceName = '';
let rate = 0.9;
let pitch = 1;

export function setVoice(name) { voiceName = name || ''; }
export function setRate(r) { rate = r || 0.9; }
export function setPitch(p) { pitch = p || 1; }

// Deutsche Stimmen, die auf diesem Gerät installiert sind
export function germanVoices() {
  if (!('speechSynthesis' in window)) return [];
  return speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('de'));
}
// Liste wird auf manchen Geräten erst später geladen
export function onVoicesChanged(fn) {
  if ('speechSynthesis' in window) speechSynthesis.addEventListener?.('voiceschanged', fn);
}

// Englische Stimme (bevorzugt britisch, wie in der Schule)
function englishVoice() {
  if (!('speechSynthesis' in window)) return null;
  const vs = speechSynthesis.getVoices();
  return vs.find(v => /^en[-_]GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
}

function utter(text, onstart, lang = 'de') {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === 'en' ? 'en-GB' : 'de-DE';
  u.rate = rate;
  u.pitch = pitch;
  const v = lang === 'en' ? englishVoice() : voiceName && germanVoices().find(x => x.name === voiceName);
  if (v) try { u.voice = v; } catch { /* Stimme nicht verfügbar */ }
  if (onstart) u.onstart = onstart;
  return u;
}

export function speak(text, enabled = true) {
  if (!enabled || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  speechSynthesis.speak(utter(text));
}

// Liest mehrere Teile nacheinander vor. parts: [{ text, onstart?, lang? ('de' | 'en') }]
export function speakAll(parts, onend) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  parts.forEach((p, i) => {
    const u = utter(p.text, p.onstart, p.lang);
    if (i === parts.length - 1 && onend) { u.onend = onend; u.onerror = onend; }
    speechSynthesis.speak(u);
  });
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}
