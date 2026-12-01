// Aufwärm-Übungen (Klasse 1–2). Nur sichtbar, wenn in den Einstellungen eingeschaltet.
import { q } from './helpers.js';

export default [
  { id: 'plus20', fach: 'warm', leicht: true, emoji: '➕', title: 'Plus bis 20', sub: 'Aufwärmen', generator: 'plus', params: { max: 20 } },
  { id: 'minus20', fach: 'warm', leicht: true, emoji: '➖', title: 'Minus bis 20', sub: 'Aufwärmen', generator: 'minus', params: { max: 20 } },
  {
    id: 'silben', fach: 'warm', leicht: true, emoji: '👏', title: 'Silben klatschen', sub: 'Wie viele Silben?',
    tasks: [
      q('Wie viele Silben hat <b>Ba-na-ne</b>? 🍌', 3, [1, 2, 3, 4], 'Wie viele Silben hat Banane?'),
      q('Wie viele Silben hat <b>Schmet-ter-ling</b>? 🦋', 3, [1, 2, 3, 4], 'Wie viele Silben hat Schmetterling?'),
      q('Wie viele Silben hat <b>Scho-ko-la-de</b>? 🍫', 4, [1, 2, 3, 4], 'Wie viele Silben hat Schokolade?'),
      q('Wie viele Silben hat <b>Ta-sche</b>? 👜', 2, [1, 2, 3, 4], 'Wie viele Silben hat Tasche?'),
      q('Wie viele Silben hat <b>Te-le-fon</b>? 📞', 3, [1, 2, 3, 4], 'Wie viele Silben hat Telefon?'),
      q('Wie viele Silben hat <b>Ball</b>? ⚽', 1, [1, 2, 3, 4], 'Wie viele Silben hat Ball?'),
    ],
  },
  {
    id: 'wortbild', fach: 'warm', leicht: true, emoji: '🖼️', title: 'Wort und Bild', sub: 'Lies das Wort',
    tasks: [
      q('<span style="font-size:4rem">🐱</span>', 'Katze', ['Katze', 'Kasse', 'Tatze', 'Kette'], 'Welches Wort passt zum Bild?'),
      q('<span style="font-size:4rem">🌳</span>', 'Baum', ['Baum', 'Raum', 'Bein', 'Bus'], 'Welches Wort passt zum Bild?'),
      q('<span style="font-size:4rem">🍎</span>', 'Apfel', ['Apfel', 'Ampel', 'Affe', 'Insel'], 'Welches Wort passt zum Bild?'),
      q('<span style="font-size:4rem">🐟</span>', 'Fisch', ['Fisch', 'Tisch', 'Fuchs', 'Fass'], 'Welches Wort passt zum Bild?'),
      q('<span style="font-size:4rem">🌙</span>', 'Mond', ['Mond', 'Mund', 'Hund', 'Mann'], 'Welches Wort passt zum Bild?'),
      q('<span style="font-size:4rem">🐭</span>', 'Maus', ['Maus', 'Haus', 'Laus', 'Mais'], 'Welches Wort passt zum Bild?'),
    ],
  },
];
