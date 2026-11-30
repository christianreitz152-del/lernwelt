// Vorlesen über die eingebaute Sprachausgabe des Tablets (funktioniert offline).
export function speak(text, enabled = true) {
  if (!enabled || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'de-DE';
  u.rate = 0.9;
  speechSynthesis.speak(u);
}
