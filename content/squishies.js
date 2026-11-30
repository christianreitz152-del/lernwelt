// ===== SQUISHY-SAMMLUNG =====
// Das Kind verdient mit Übungen Sterne und öffnet damit Tüten. In jeder Tüte steckt
// ein Squishy, das sie noch nicht hat.
//
// Staffelung nach Beliebtheit (Recherche Nov. 2026):
// - Am gefragtesten: Dumplings und „Butter“-Squishies (Galaxus, Faire), danach
//   Kawaii-Mochi-Tiere, v. a. Katzen (Amazon-Bestseller), dann Obst-Squishies.
// - Je beliebter das Motiv, desto seltener und wertvoller ist es hier.
// Alle Figuren sind eigene Entwürfe. Neue Squishies einfach unten eintragen.

export const tueten = [
  { id: 'wunder', name: 'Wundertüte',  emoji: '🎁', preis: 15, weights: { normal: 70, selten: 25, super: 5,  legendaer: 0 } },
  { id: 'glitzer', name: 'Glitzertüte', emoji: '💝', preis: 40, weights: { normal: 0,  selten: 55, super: 35, legendaer: 10 } },
];

export const seltenheit = {
  normal:    { name: 'Normal',       color: '#74b9ff' },
  selten:    { name: 'Selten',       color: '#a29bfe' },
  super:     { name: 'Super selten', color: '#e84393' },
  legendaer: { name: 'Legendär',     color: '#f9a825' },
};

export const squishies = [
  // --- Normal: klassische Tiere & Essen ---
  { id: 'brummel',  name: 'Brummel',        shape: 'baer',    color: '#d6a77a', accent: '#b07d4f', rar: 'normal' },
  { id: 'hoppel',   name: 'Hoppel',         shape: 'hase',    color: '#f5f0ff', accent: '#ffb8d1', rar: 'normal' },
  { id: 'pingu',    name: 'Pinguinchen',    shape: 'pinguin', color: '#4b5d7a', accent: '#ffffff', rar: 'normal' },
  { id: 'froschi',  name: 'Froschi',        shape: 'frosch',  color: '#9be38a', accent: '#6cc46c', rar: 'normal' },
  { id: 'kueken',   name: 'Piep',           shape: 'blob',    color: '#ffe680', accent: '#ffb347', rar: 'normal' },
  { id: 'toast',    name: 'Toasti',         shape: 'toast',   color: '#ffe0a3', accent: '#d9a35f', rar: 'normal' },
  { id: 'muffin',   name: 'Muffi',          shape: 'muffin',  color: '#ffcad4', accent: '#a0522d', rar: 'normal' },
  { id: 'pfirsich', name: 'Pfirsi',         shape: 'blob',    color: '#ffc3a0', accent: '#ff9a76', rar: 'normal' },
  { id: 'donut',    name: 'Donni Donut',    shape: 'donut',   color: '#f3c58b', accent: '#ff7eb3', rar: 'normal' },
  { id: 'wolke',    name: 'Kuschelwolke',   shape: 'wolke',   color: '#ffffff', accent: '#dfe6e9', rar: 'normal' },

  // --- Selten: Obst & Kawaii-Mochi-Tiere (Bestseller) ---
  { id: 'erdbeere', name: 'Erdbeerchen',    shape: 'erdbeere',color: '#ff6b81', accent: '#55c26b', rar: 'selten' },
  { id: 'mieze',    name: 'Mieze Mochi',    shape: 'katze',   color: '#ffb8d1', accent: '#ff7eb3', rar: 'selten' },
  { id: 'mochi-weiss', name: 'Reisbällchen Momo', shape: 'mochi', color: '#ffffff', accent: '#ffc8dd', rar: 'selten' },
  { id: 'mochi-matcha', name: 'Matcha-Momo',shape: 'mochi',   color: '#c5e1a5', accent: '#8bc34a', rar: 'selten' },
  { id: 'eisbaer',  name: 'Eisbärchen',     shape: 'baer',    color: '#ffffff', accent: '#cfe8ff', rar: 'selten' },
  { id: 'schokodonut', name: 'Schoko-Donni',shape: 'donut',   color: '#f3c58b', accent: '#7b4b2a', rar: 'selten' },

  // --- Super selten: die aktuellen Hype-Motive ---
  { id: 'dumpling', name: 'Dumpli',         shape: 'dumpling',color: '#fff4e0', accent: '#f0d9b5', rar: 'super' },
  { id: 'dumpling-rosa', name: 'Rosa Dumpli', shape: 'dumpling', color: '#ffd6e7', accent: '#f7a8c8', rar: 'super' },
  { id: 'butter',   name: 'Butterli',       shape: 'butter',  color: '#fff3a3', accent: '#f5d547', rar: 'super' },
  { id: 'nachtkatz',name: 'Mochi-Katze Luna', shape: 'katze', color: '#6c5ce7', accent: '#a29bfe', rar: 'super' },
  { id: 'einhorn',  name: 'Glitzerhorn',    shape: 'einhorn', color: '#fff0fb', accent: '#ff9ff3', rar: 'super' },

  // --- Legendär: nur in der Glitzertüte ---
  { id: 'regenbogen-dumpling', name: 'Regenbogen-Dumpli', shape: 'dumpling', color: 'url(#rb)', accent: '#e0c3fc', rar: 'legendaer' },
  { id: 'gold-butter', name: 'Goldbutter',  shape: 'butter',  color: '#ffd54f', accent: '#ffb300', rar: 'legendaer' },
  { id: 'sternchen',name: 'Sternchen',      shape: 'stern',   color: '#ffe066', accent: '#ffc107', rar: 'legendaer' },
];
