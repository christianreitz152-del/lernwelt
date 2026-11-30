// Vorlesen über die eingebaute Sprachausgabe des Tablets (funktioniert offline).
function utter(text, onstart) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'de-DE';
  u.rate = 0.9;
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
