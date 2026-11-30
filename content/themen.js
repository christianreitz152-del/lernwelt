// ===== HIER WERDEN DIE INHALTE ANGEPASST =====
// Orientierung: Lehrplan NRW Grundschule Klasse 3, angepasst an den
// Förderschwerpunkt Lernen (kleine Schritte, kurze Texte, alles vorlesbar).
// Jedes Thema ist entweder ein Generator (Rechnen) oder eine Liste fester Aufgaben.
// Neue Themen einfach eintragen – die Startseite zeigt sie automatisch an.

export const faecher = [
  { id: 'lesen', title: '📖 Lesen & Schreiben' },
  { id: 'mathe', title: '🔢 Mathe' },
  { id: 'sach',  title: '🌍 Sachunterricht' },
];

const q = (prompt, answer, options, say) => ({ prompt, answer, options, say });

export const themen = [
  // ---------- LESEN & SCHREIBEN (Schwerpunkt) ----------
  {
    id: 'silben', fach: 'lesen', emoji: '👏', title: 'Silben klatschen', sub: 'Wie viele Silben?',
    tasks: [
      q('Wie viele Silben hat <b>Ba-na-ne</b>? 🍌', 3, [1, 2, 3, 4], 'Wie viele Silben hat Banane?'),
      q('Wie viele Silben hat <b>Haus</b>? 🏠', 1, [1, 2, 3, 4], 'Wie viele Silben hat Haus?'),
      q('Wie viele Silben hat <b>Ta-sche</b>? 👜', 2, [1, 2, 3, 4], 'Wie viele Silben hat Tasche?'),
      q('Wie viele Silben hat <b>Schmet-ter-ling</b>? 🦋', 3, [1, 2, 3, 4], 'Wie viele Silben hat Schmetterling?'),
      q('Wie viele Silben hat <b>Ball</b>? ⚽', 1, [1, 2, 3, 4], 'Wie viele Silben hat Ball?'),
      q('Wie viele Silben hat <b>Scho-ko-la-de</b>? 🍫', 4, [1, 2, 3, 4], 'Wie viele Silben hat Schokolade?'),
      q('Wie viele Silben hat <b>Blu-me</b>? 🌷', 2, [1, 2, 3, 4], 'Wie viele Silben hat Blume?'),
      q('Wie viele Silben hat <b>Te-le-fon</b>? 📞', 3, [1, 2, 3, 4], 'Wie viele Silben hat Telefon?'),
    ],
  },
  {
    id: 'wortbild', fach: 'lesen', emoji: '🖼️', title: 'Wort und Bild', sub: 'Lies das Wort',
    // Hier wird bewusst NICHT vorgelesen, welches Wort richtig ist – das Kind soll selbst lesen.
    tasks: [
      q('<span style="font-size:4rem">🐱</span>', 'Katze', ['Katze', 'Kasse', 'Tatze', 'Kette'], 'Welches Wort passt zum Bild?'),
      q('<span style="font-size:4rem">🚗</span>', 'Auto', ['Auto', 'Oma', 'Ast', 'Affe'], 'Welches Wort passt zum Bild?'),
      q('<span style="font-size:4rem">🌳</span>', 'Baum', ['Baum', 'Raum', 'Bein', 'Bus'], 'Welches Wort passt zum Bild?'),
      q('<span style="font-size:4rem">🍎</span>', 'Apfel', ['Apfel', 'Ampel', 'Affe', 'Insel'], 'Welches Wort passt zum Bild?'),
      q('<span style="font-size:4rem">🐟</span>', 'Fisch', ['Fisch', 'Tisch', 'Fuchs', 'Fass'], 'Welches Wort passt zum Bild?'),
      q('<span style="font-size:4rem">🌙</span>', 'Mond', ['Mond', 'Mund', 'Hund', 'Mann'], 'Welches Wort passt zum Bild?'),
      q('<span style="font-size:4rem">🧦</span>', 'Socke', ['Socke', 'Sonne', 'Rose', 'Säge'], 'Welches Wort passt zum Bild?'),
      q('<span style="font-size:4rem">🐭</span>', 'Maus', ['Maus', 'Haus', 'Laus', 'Mais'], 'Welches Wort passt zum Bild?'),
    ],
  },
  {
    id: 'lesesatz', fach: 'lesen', emoji: '📝', title: 'Sätze verstehen', sub: 'Lies und antworte',
    tasks: [
      q('<i>Tim hat einen roten Ball.</i><br>Welche Farbe hat der Ball?', 'rot', ['rot', 'blau', 'grün', 'gelb'], 'Lies den Satz. Welche Farbe hat der Ball?'),
      q('<i>Die Katze schläft auf dem Sofa.</i><br>Wo schläft die Katze?', 'auf dem Sofa', ['auf dem Sofa', 'im Bett', 'im Garten'], 'Lies den Satz. Wo schläft die Katze?'),
      q('<i>Lena isst einen Apfel.</i><br>Was isst Lena?', 'einen Apfel', ['einen Apfel', 'eine Banane', 'ein Brot'], 'Lies den Satz. Was isst Lena?'),
      q('<i>Am Montag geht Ben zum Schwimmen.</i><br>Wann geht Ben schwimmen?', 'am Montag', ['am Montag', 'am Freitag', 'am Sonntag'], 'Lies den Satz. Wann geht Ben schwimmen?'),
      q('<i>Oma backt einen Kuchen.</i><br>Wer backt?', 'Oma', ['Oma', 'Opa', 'Mama'], 'Lies den Satz. Wer backt?'),
      q('<i>Der Hund bellt laut.</i><br>Wer bellt?', 'der Hund', ['der Hund', 'die Katze', 'der Vogel'], 'Lies den Satz. Wer bellt?'),
    ],
  },
  {
    id: 'buchstabe', fach: 'lesen', emoji: '✏️', title: 'Fehlender Buchstabe', sub: 'Rechtschreiben',
    tasks: [
      q('🌷 Bl_me', 'u', ['u', 'o', 'a', 'i'], 'Blume. Welcher Buchstabe fehlt?'),
      q('🐶 H_nd', 'u', ['u', 'a', 'o', 'e'], 'Hund. Welcher Buchstabe fehlt?'),
      q('🦵 B_in', 'e', ['e', 'a', 'i', 'o'], 'Bein. Welcher Buchstabe fehlt?'),
      q('🍞 Br_t', 'o', ['o', 'u', 'a', 'e'], 'Brot. Welcher Buchstabe fehlt?'),
      q('🐝 Bie_e', 'n', ['n', 'm', 'r', 'l'], 'Biene. Welcher Buchstabe fehlt?'),
      q('🪟 Fen_ter', 's', ['s', 'z', 'f', 't'], 'Fenster. Welcher Buchstabe fehlt?'),
      q('🧸 Ted_y', 'd', ['d', 't', 'b', 'p'], 'Teddy. Welcher Buchstabe fehlt?'),
    ],
  },

  // ---------- MATHE ----------
  { id: 'plus20',  fach: 'mathe', emoji: '➕', title: 'Plus bis 20',  sub: 'Aufwärmen', generator: 'plus',  params: { max: 20 } },
  { id: 'minus20', fach: 'mathe', emoji: '➖', title: 'Minus bis 20', sub: 'Aufwärmen', generator: 'minus', params: { max: 20 } },
  { id: 'plus100', fach: 'mathe', emoji: '💯', title: 'Plus bis 100', sub: 'Zehner', generator: 'plusZehner', params: { max: 100 } },
  { id: 'einmaleins', fach: 'mathe', emoji: '✖️', title: 'Einmaleins', sub: '2er, 5er, 10er', generator: 'mal', params: { tables: [2, 5, 10] } },
  { id: 'uhr', fach: 'mathe', emoji: '🕒', title: 'Uhrzeit', sub: 'Volle & halbe Stunde', generator: 'uhr', params: {} },

  // ---------- SACHUNTERRICHT ----------
  {
    id: 'tiere', fach: 'sach', emoji: '🦔', title: 'Tiere', sub: 'Natur und Leben',
    tasks: [
      q('Wo lebt der Fisch? 🐟', 'im Wasser', ['im Wasser', 'im Baum', 'in der Wüste'], 'Wo lebt der Fisch?'),
      q('Was frisst ein Hase gern? 🐰', 'Möhren', ['Möhren', 'Fleisch', 'Schokolade'], 'Was frisst ein Hase gern?'),
      q('Welches Tier hält Winterschlaf? ❄️', 'Igel', ['Igel', 'Hund', 'Pferd'], 'Welches Tier hält Winterschlaf?'),
      q('Wie viele Beine hat eine Spinne? 🕷️', 8, [4, 6, 8, 10], 'Wie viele Beine hat eine Spinne?'),
      q('Wie viele Beine hat ein Käfer? 🐞', 6, [4, 6, 8, 2], 'Wie viele Beine hat ein Käfer?'),
      q('Welches Tier gibt Milch? 🥛', 'Kuh', ['Kuh', 'Huhn', 'Schwein'], 'Welches Tier gibt Milch?'),
      q('Welches Tier legt Eier? 🥚', 'Huhn', ['Huhn', 'Kuh', 'Katze'], 'Welches Tier legt Eier?'),
    ],
  },
  {
    id: 'jahr', fach: 'sach', emoji: '🍂', title: 'Jahreszeiten', sub: 'Zeit und Kalender',
    tasks: [
      q('Wann fallen die Blätter von den Bäumen? 🍂', 'Herbst', ['Herbst', 'Sommer', 'Frühling', 'Winter'], 'Wann fallen die Blätter von den Bäumen?'),
      q('Wann kann man einen Schneemann bauen? ⛄', 'Winter', ['Winter', 'Sommer', 'Herbst', 'Frühling'], 'Wann kann man einen Schneemann bauen?'),
      q('Wann blühen die ersten Blumen? 🌷', 'Frühling', ['Frühling', 'Winter', 'Herbst', 'Sommer'], 'Wann blühen die ersten Blumen?'),
      q('Wann ist es am heißesten? ☀️', 'Sommer', ['Sommer', 'Winter', 'Frühling', 'Herbst'], 'Wann ist es am heißesten?'),
      q('Wie viele Monate hat ein Jahr?', 12, [7, 10, 12, 24], 'Wie viele Monate hat ein Jahr?'),
      q('Welcher Tag kommt nach Montag?', 'Dienstag', ['Dienstag', 'Mittwoch', 'Sonntag'], 'Welcher Tag kommt nach Montag?'),
      q('In welchem Monat ist Weihnachten? 🎄', 'Dezember', ['Dezember', 'Juli', 'März'], 'In welchem Monat ist Weihnachten?'),
    ],
  },
  {
    id: 'verkehr', fach: 'sach', emoji: '🚦', title: 'Im Straßenverkehr', sub: 'Sicher unterwegs',
    tasks: [
      q('Die Ampel ist <b style="color:#d63031">rot</b>. Was machst du?', 'stehen bleiben', ['stehen bleiben', 'schnell laufen', 'über die Straße gehen'], 'Die Ampel ist rot. Was machst du?'),
      q('Die Ampel ist <b style="color:#00b894">grün</b>. Was machst du?', 'gehen', ['gehen', 'warten', 'umdrehen'], 'Die Ampel ist grün. Was machst du?'),
      q('Was trägst du beim Fahrradfahren auf dem Kopf? 🚲', 'Helm', ['Helm', 'Mütze', 'Krone'], 'Was trägst du beim Fahrradfahren auf dem Kopf?'),
      q('Wo gehst du sicher über die Straße?', 'am Zebrastreifen', ['am Zebrastreifen', 'zwischen Autos', 'in der Kurve'], 'Wo gehst du sicher über die Straße?'),
      q('Bevor du über die Straße gehst, schaust du …', 'links, rechts, links', ['links, rechts, links', 'nur nach oben', 'gar nicht'], 'Bevor du über die Straße gehst, schaust du wohin?'),
    ],
  },
  {
    id: 'koerper', fach: 'sach', emoji: '🧍', title: 'Mein Körper', sub: 'Gesundheit',
    tasks: [
      q('Womit siehst du? 👀', 'mit den Augen', ['mit den Augen', 'mit den Ohren', 'mit der Nase'], 'Womit siehst du?'),
      q('Womit hörst du? 👂', 'mit den Ohren', ['mit den Ohren', 'mit den Händen', 'mit den Augen'], 'Womit hörst du?'),
      q('Wie oft am Tag putzt du die Zähne? 🪥', '2-mal', ['2-mal', '1-mal pro Woche', 'nie'], 'Wie oft am Tag putzt du die Zähne?'),
      q('Was ist gesund? 🥦', 'Gemüse', ['Gemüse', 'Gummibärchen', 'Chips'], 'Was ist gesund?'),
      q('Wie viele Finger hast du an beiden Händen? ✋✋', 10, [5, 8, 10, 12], 'Wie viele Finger hast du an beiden Händen?'),
    ],
  },
];
