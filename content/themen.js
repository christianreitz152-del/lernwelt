// ===== ÜBERSICHT ALLER INHALTE =====
// Pro Klasse eine Liste von Themen. Bisher gibt es Inhalte für Klasse 3 und 4 (Lehrplan NRW).
// Weitere Klassen: Ordner content/k<Klasse>/ anlegen und hier in `klassen` eintragen.
import deutsch3 from './k3/deutsch.js';
import mathe3 from './k3/mathe.js';
import sach3 from './k3/sach.js';
import englisch3 from './k3/englisch.js';
import deutsch4 from './k4/deutsch.js';
import mathe4 from './k4/mathe.js';
import sach4 from './k4/sach.js';
import englisch4 from './k4/englisch.js';
import pferd from './pferd/pferd.js';
import warm from './warm.js';

export const faecher = [
  { id: 'lesen', title: '📖 Deutsch' },
  { id: 'sprache', title: '💬 Deutsch: Wörter & Sätze' },
  { id: 'mathe', title: '🔢 Mathe' },
  { id: 'sach', title: '🌍 Sachunterricht' },
  { id: 'pferd', title: '🐴 Sachunterricht: Reiten & Pferdekunde' },
  { id: 'englisch', title: '🇬🇧 Englisch' },
  { id: 'warm', title: '🌱 Aufwärmen (leicht)' },
];

export const klassen = {
  3: [...deutsch3, ...mathe3, ...sach3, ...pferd, ...englisch3],
  4: [...deutsch4, ...mathe4, ...sach4, ...pferd, ...englisch4],
};

// Alle Themen (für die Suche nach ID), Aufwärm-Übungen gelten für jede Klasse
export const themen = [...Object.values(klassen).flat(), ...warm.map(t => ({ ...t, leicht: true }))];

export function themenFuerKlasse(k) {
  return klassen[k] || null;
}
