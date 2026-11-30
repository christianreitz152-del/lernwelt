// Vorlesen über die eingebaute Sprachausgabe des Tablets (funktioniert offline).
// Stimme und Tempo kommen aus den Einstellungen (setVoice / setRate).
let voiceName = '';
let rate = 0.9;

export function setVoice(name) { voiceName = name || ''; }
export function setRate(r) { rate = r || 0.9; }

// Deutsche Stimmen, die auf diesem Gerät installiert sind
export function germanVoices() {
  if (!('speechSynthesis' in window)) return [];
  return speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('de'));
}
// Liste wird auf manchen Geräten erst später geladen
export function onVoicesChanged(fn) {
  if ('speechSynthesis' in window) speechSynthesis.addEventListener?.('voiceschanged', fn);
}

function utter(text, onstart) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'de-DE';
  u.rate = rate;
  const v = voiceName && germanVoices().find(x => x.name === voiceName);
  if (v) try { u.voice = v; } catch { /* Stimme nicht verfügbar */ }
  if (onstart) u.onstart = onstart;
  return u;
}

export function speak(text, enabled = true) {
  if (!enabled || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  speechSynthesis.speak(utter(text));
}

// Liest mehrere Teile nacheinander vor. parts: [{ text, onstart? }]
export function speakAll(parts, onend) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  parts.forEach((p, i) => {
    const u = utter(p.text, p.onstart);
    if (i === parts.length - 1 && onend) { u.onend = onend; u.onerror = onend; }
    speechSynthesis.speak(u);
  });
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}
