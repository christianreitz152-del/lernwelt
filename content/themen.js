// ===== HIER WERDEN DIE INHALTE ANGEPASST =====
// Orientierung: Lehrplan NRW Grundschule, Klasse 3 (Deutsch, Mathematik, Sachunterricht).
// Themen mit `leicht: true` sind Aufwärm-Übungen (Klasse 1–2). Sie erscheinen nur,
// wenn in den Einstellungen „Leichte Aufwärm-Übungen zeigen“ an ist.
// Jedes Thema ist entweder ein Generator (Rechnen) oder eine Liste fester Aufgaben.

export const faecher = [
  { id: 'lesen', title: '📖 Deutsch' },
  { id: 'mathe', title: '🔢 Mathe' },
  { id: 'sach',  title: '🌍 Sachunterricht' },
  { id: 'englisch', title: '🇬🇧 Englisch' },
  { id: 'warm',  title: '🌱 Aufwärmen (leicht)' },
];

// q(Frage, richtige Antwort, Antwortmöglichkeiten, [Vorlesetext], [Aussprache der Antworten])
const q = (prompt, answer, options, say, optionSay) => ({ prompt, answer, options, say, optionSay });
// Lesetext + Frage: Text und Frage werden zusammen angezeigt und vorgelesen.
const lt = (text, frage, answer, options) => ({ prompt: `<div class="text">${text}</div>${frage}`, say: `${text} ${frage}`, answer, options });


// Englisch-Thema aus Wortliste [Bild, Deutsch, Englisch]: Zu jedem Wort gibt es eine
// Frage „Was heißt … auf Englisch?“ und eine Bildfrage. Falsche Antworten kommen aus derselben Liste.
function en(id, emoji, title, sub, words) {
  const others = (w, n) => words.filter(x => x !== w).sort(() => Math.random() - 0.5).slice(0, n).map(x => x[2]);
  const tasks = words.flatMap(w => [
    q(`<span class="pic">${w[0]}</span><br>Was heißt <b>${w[1]}</b> auf Englisch?`, w[2], [w[2], ...others(w, 2)], `Was heißt ${w[1]} auf Englisch?`),
    q(`<span class="pic">${w[0]}</span><br>Wie heißt das auf Englisch?`, w[2], [w[2], ...others(w, 3)], 'Wie heißt das auf Englisch?'),
  ]);
  return { id, fach: 'englisch', silben: false, optionLang: 'en', emoji, title: sub, sub: title, tasks };
}

const geschichten = {
  hund: 'Lea hat einen kleinen Hund. Er heißt Bello und hat braunes Fell. Jeden Morgen gehen Lea und Bello in den Park. Dort spielt Bello am liebsten mit seinem roten Ball. Danach ist er immer sehr müde.',
  markt: 'Am Samstag geht Tom mit Papa auf den Markt. Sie kaufen Äpfel, Möhren und Käse. Tom darf das Geld bezahlen. Die Marktfrau schenkt ihm eine Birne. Tom freut sich sehr.',
  schnee: 'In der Nacht hat es viel geschneit. Mia zieht ihre dicke Jacke, die Mütze und die Handschuhe an. Mit ihrem Bruder Ali baut sie einen großen Schneemann. Er bekommt eine Möhre als Nase. Am Nachmittag trinken die Kinder heißen Kakao.',
  geburtstag: 'Heute hat Jonas Geburtstag. Er wird neun Jahre alt. Fünf Kinder kommen zu seiner Feier. Es gibt Schokoladenkuchen und Saft. Am meisten freut sich Jonas über ein neues Fahrrad.',
  igel: 'Im Herbst sucht der Igel viel Futter. Er frisst Käfer, Würmer und Schnecken. Dann baut er sich ein Nest aus Blättern. Dort hält er Winterschlaf, bis es im Frühling wieder warm wird.',
  bibliothek: 'Emma geht jeden Dienstag in die Bücherei. Sie leiht sich gern Bücher über Pferde aus. Ein Buch darf sie drei Wochen behalten. Zu Hause liest sie ihrer kleinen Schwester daraus vor.',
};

export const themen = [
  // ================= DEUTSCH =================
  {
    id: 'lesetexte', fach: 'lesen', emoji: '📚', title: 'Texte verstehen', sub: 'Lesen und Fragen beantworten',
    tasks: [
      lt(geschichten.hund, 'Wie heißt der Hund?', 'Bello', ['Bello', 'Lea', 'Bruno', 'Max']),
      lt(geschichten.hund, 'Womit spielt der Hund am liebsten?', 'mit einem roten Ball', ['mit einem roten Ball', 'mit einem Stock', 'mit einer Katze']),
      lt(geschichten.markt, 'Was schenkt die Marktfrau Tom?', 'eine Birne', ['eine Birne', 'einen Apfel', 'Käse', 'eine Möhre']),
      lt(geschichten.markt, 'An welchem Tag gehen sie auf den Markt?', 'am Samstag', ['am Samstag', 'am Sonntag', 'am Montag']),
      lt(geschichten.schnee, 'Was bekommt der Schneemann als Nase?', 'eine Möhre', ['eine Möhre', 'einen Stein', 'eine Kartoffel']),
      lt(geschichten.schnee, 'Wer baut mit Mia den Schneemann?', 'ihr Bruder Ali', ['ihr Bruder Ali', 'ihre Mama', 'ihre Freundin']),
      lt(geschichten.geburtstag, 'Wie alt wird Jonas?', 'neun Jahre', ['neun Jahre', 'acht Jahre', 'fünf Jahre', 'zehn Jahre']),
      lt(geschichten.geburtstag, 'Worüber freut sich Jonas am meisten?', 'über ein Fahrrad', ['über ein Fahrrad', 'über den Kuchen', 'über ein Buch']),
      lt(geschichten.igel, 'Was frisst der Igel?', 'Käfer, Würmer und Schnecken', ['Käfer, Würmer und Schnecken', 'Gras und Heu', 'Nüsse und Kekse']),
      lt(geschichten.igel, 'Woraus baut der Igel sein Nest?', 'aus Blättern', ['aus Blättern', 'aus Steinen', 'aus Sand']),
      lt(geschichten.bibliothek, 'Wie lange darf Emma ein Buch behalten?', 'drei Wochen', ['drei Wochen', 'drei Tage', 'ein Jahr']),
      lt(geschichten.bibliothek, 'Wem liest Emma vor?', 'ihrer kleinen Schwester', ['ihrer kleinen Schwester', 'ihrem Opa', 'ihrem Hund']),
    ],
  },
  {
    id: 'wortarten', fach: 'lesen', emoji: '🏷️', title: 'Wortarten', sub: 'Nomen, Verb, Adjektiv',
    tasks: [
      q('Welches Wort ist ein <b>Nomen</b> (Namenwort)?', 'Tisch', ['Tisch', 'laufen', 'schön', 'groß']),
      q('Welches Wort ist ein <b>Nomen</b> (Namenwort)?', 'Schule', ['Schule', 'lesen', 'leise', 'rot']),
      q('Welches Wort ist ein <b>Verb</b> (Tunwort)?', 'springen', ['springen', 'Ball', 'lustig', 'Baum']),
      q('Welches Wort ist ein <b>Verb</b> (Tunwort)?', 'malen', ['malen', 'Farbe', 'bunt', 'Bild']),
      q('Welches Wort ist ein <b>Adjektiv</b> (Wiewort)?', 'klein', ['klein', 'Maus', 'rennen', 'Käse']),
      q('Welches Wort ist ein <b>Adjektiv</b> (Wiewort)?', 'kalt', ['kalt', 'Winter', 'frieren', 'Schnee']),
      q('<i>Der Hund <b>bellt</b>.</i><br>Was für ein Wort ist „bellt“?', 'Verb', ['Nomen', 'Verb', 'Adjektiv'], 'Der Hund bellt. Was für ein Wort ist bellt?'),
      q('<i>Die <b>Sonne</b> scheint.</i><br>Was für ein Wort ist „Sonne“?', 'Nomen', ['Nomen', 'Verb', 'Adjektiv'], 'Die Sonne scheint. Was für ein Wort ist Sonne?'),
      q('<i>Das Eis ist <b>lecker</b>.</i><br>Was für ein Wort ist „lecker“?', 'Adjektiv', ['Nomen', 'Verb', 'Adjektiv'], 'Das Eis ist lecker. Was für ein Wort ist lecker?'),
      q('Nomen schreibt man …', 'groß', ['groß', 'klein'], 'Nomen schreibt man groß oder klein?'),
    ],
  },
  {
    id: 'artikel', fach: 'lesen', emoji: '🔤', title: 'der, die, das', sub: 'Begleiter',
    tasks: [
      q('___ Fenster', 'das', ['der', 'die', 'das'], 'Welcher Begleiter passt zu Fenster?'),
      q('___ Löffel', 'der', ['der', 'die', 'das'], 'Welcher Begleiter passt zu Löffel?'),
      q('___ Gabel', 'die', ['der', 'die', 'das'], 'Welcher Begleiter passt zu Gabel?'),
      q('___ Messer', 'das', ['der', 'die', 'das'], 'Welcher Begleiter passt zu Messer?'),
      q('___ Schrank', 'der', ['der', 'die', 'das'], 'Welcher Begleiter passt zu Schrank?'),
      q('___ Tasche', 'die', ['der', 'die', 'das'], 'Welcher Begleiter passt zu Tasche?'),
      q('___ Fahrrad', 'das', ['der', 'die', 'das'], 'Welcher Begleiter passt zu Fahrrad?'),
      q('___ Blume', 'die', ['der', 'die', 'das'], 'Welcher Begleiter passt zu Blume?'),
      q('___ Apfel', 'der', ['der', 'die', 'das'], 'Welcher Begleiter passt zu Apfel?'),
      q('___ Pferd', 'das', ['der', 'die', 'das'], 'Welcher Begleiter passt zu Pferd?'),
    ],
  },
  {
    id: 'mehrzahl', fach: 'lesen', emoji: '👯', title: 'Einzahl und Mehrzahl', sub: 'ein Haus – viele …',
    tasks: [
      q('ein Haus – viele …', 'Häuser', ['Häuser', 'Hause', 'Hauses', 'Häusen']),
      q('ein Buch – viele …', 'Bücher', ['Bücher', 'Buchen', 'Buchs', 'Büche']),
      q('eine Maus – viele …', 'Mäuse', ['Mäuse', 'Mausen', 'Mauser', 'Mäusen']),
      q('ein Baum – viele …', 'Bäume', ['Bäume', 'Baumen', 'Bäumer', 'Baums']),
      q('ein Kind – viele …', 'Kinder', ['Kinder', 'Kinden', 'Kinds', 'Kinde']),
      q('eine Stadt – viele …', 'Städte', ['Städte', 'Stadten', 'Städter', 'Stadts']),
      q('viele Äpfel – ein …', 'Apfel', ['Apfel', 'Äpfel', 'Apfeln']),
      q('viele Füße – ein …', 'Fuß', ['Fuß', 'Füße', 'Fußen']),
      q('ein Auto – viele …', 'Autos', ['Autos', 'Autoen', 'Autor', 'Äutos']),
    ],
  },
  {
    id: 'rechtschreibung', fach: 'lesen', silben: false, // Wörter ungefärbt, damit die Schreibweise selbst beurteilt wird
    emoji: '✏️', title: 'Richtig schreiben', sub: 'ie, ck, tz, ß …',
    tasks: [
      q('Welches Wort ist richtig geschrieben?', 'Biene', ['Biene', 'Bine', 'Bihne', 'Beine'], 'Welches Wort ist richtig geschrieben? Gesucht ist: Biene.'),
      q('Welches Wort ist richtig geschrieben?', 'Zucker', ['Zucker', 'Zuker', 'Zukker', 'Tsucker'], 'Welches Wort ist richtig geschrieben? Gesucht ist: Zucker.'),
      q('Welches Wort ist richtig geschrieben?', 'Katze', ['Katze', 'Kaze', 'Kazze', 'Katse'], 'Welches Wort ist richtig geschrieben? Gesucht ist: Katze.'),
      q('Welches Wort ist richtig geschrieben?', 'Straße', ['Straße', 'Strase', 'Strasse', 'Strahse'], 'Welches Wort ist richtig geschrieben? Gesucht ist: Straße.'),
      q('Welches Wort ist richtig geschrieben?', 'Sonne', ['Sonne', 'Sone', 'Sohne', 'Zonne'], 'Welches Wort ist richtig geschrieben? Gesucht ist: Sonne.'),
      q('Welches Wort ist richtig geschrieben?', 'Brief', ['Brief', 'Brif', 'Brihf', 'Breif'], 'Welches Wort ist richtig geschrieben? Gesucht ist: Brief.'),
      q('Welches Wort ist richtig geschrieben?', 'Fahrrad', ['Fahrrad', 'Farrad', 'Fahrad', 'Vahrrad'], 'Welches Wort ist richtig geschrieben? Gesucht ist: Fahrrad.'),
      q('Welches Wort ist richtig geschrieben?', 'Hund', ['Hund', 'Hunt', 'Hundt', 'hund'], 'Welches Wort ist richtig geschrieben? Gesucht ist: Hund.'),
      q('Spie_el: Was fehlt?', 'g', ['g', 'gg', 'k'], 'Spiegel. Was fehlt?', { g: 'g', gg: 'zwei g', k: 'k' }),
      q('Ja_e: Was fehlt?', 'ck', ['ck', 'k', 'kk'], 'Jacke. Was fehlt?', { ck: 'c k', k: 'k', kk: 'zwei k' }),
      q('Sche_e: Was fehlt?', 'ere', ['ere', 'äre', 'ehre'], 'Schere. Was fehlt?', { ere: 'e r e', äre: 'ä r e', ehre: 'e h r e' }),
      q('Welcher Satz ist richtig geschrieben?', 'Der Ball ist rund.', ['Der Ball ist rund.', 'der ball ist rund.', 'Der ball ist Rund.']),
    ],
  },
  {
    id: 'zeitformen', fach: 'lesen', emoji: '⏳', title: 'Gestern und heute', sub: 'Zeitformen',
    tasks: [
      q('Heute <b>spiele</b> ich. Gestern ___ ich.', 'spielte', ['spielte', 'spiele', 'spielt'], 'Heute spiele ich. Gestern ... ich.'),
      q('Heute <b>gehe</b> ich. Gestern ___ ich.', 'ging', ['ging', 'gehte', 'gehe'], 'Heute gehe ich. Gestern ... ich.'),
      q('Heute <b>esse</b> ich. Gestern ___ ich.', 'aß', ['aß', 'esste', 'isst'], 'Heute esse ich. Gestern ... ich.'),
      q('Heute <b>schreibe</b> ich. Gestern ___ ich.', 'schrieb', ['schrieb', 'schreibte', 'schreibe'], 'Heute schreibe ich. Gestern ... ich.'),
      q('Heute <b>lache</b> ich. Gestern ___ ich.', 'lachte', ['lachte', 'lach', 'lachen'], 'Heute lache ich. Gestern ... ich.'),
      q('Heute <b>fahre</b> ich. Gestern ___ ich.', 'fuhr', ['fuhr', 'fahrte', 'fähre'], 'Heute fahre ich. Gestern ... ich.'),
      q('<i>Ich lief nach Hause.</i><br>Wann ist das passiert?', 'früher (Vergangenheit)', ['früher (Vergangenheit)', 'jetzt (Gegenwart)'], 'Ich lief nach Hause. Wann ist das passiert?'),
      q('<i>Ich lese ein Buch.</i><br>Wann passiert das?', 'jetzt (Gegenwart)', ['früher (Vergangenheit)', 'jetzt (Gegenwart)'], 'Ich lese ein Buch. Wann passiert das?'),
    ],
  },
  {
    id: 'abc', fach: 'lesen', emoji: '🔠', title: 'ABC-Ordnung', sub: 'Wörter sortieren',
    tasks: [
      q('Welches Wort kommt im ABC <b>zuerst</b>?', 'Apfel', ['Apfel', 'Hose', 'Mond', 'Zebra'], 'Welches Wort kommt im ABC zuerst?'),
      q('Welches Wort kommt im ABC <b>zuerst</b>?', 'Banane', ['Banane', 'Kiwi', 'Pflaume', 'Traube'], 'Welches Wort kommt im ABC zuerst?'),
      q('Welches Wort kommt im ABC <b>zuerst</b>?', 'Hase', ['Hase', 'Igel', 'Kuh', 'Löwe'], 'Welches Wort kommt im ABC zuerst?'),
      q('Welches Wort kommt im ABC <b>zuerst</b>?', 'Ball', ['Ball', 'Blume', 'Brot', 'Bus'], 'Welches Wort kommt im ABC zuerst?'),
      q('Welcher Buchstabe kommt nach <b>M</b>?', 'N', ['N', 'L', 'O', 'P'], 'Welcher Buchstabe kommt nach M?'),
      q('Welcher Buchstabe kommt vor <b>G</b>?', 'F', ['F', 'H', 'E', 'D'], 'Welcher Buchstabe kommt vor G?'),
    ],
  },

  // ================= MATHE =================
  { id: 'pm100',  fach: 'mathe', emoji: '➕', title: 'Plus & Minus bis 100', sub: 'mit Zehnerübergang', generator: 'plusMinus100' },
  { id: 'bis1000', fach: 'mathe', emoji: '💯', title: 'Rechnen bis 1000', sub: 'Hunderter und Zehner', generator: 'bis1000' },
  { id: 'stellen', fach: 'mathe', emoji: '🧮', title: 'Zahlen bis 1000', sub: 'H, Z, E', generator: 'stellenwert' },
  { id: 'einmaleins', fach: 'mathe', emoji: '✖️', title: 'Einmaleins', sub: 'alle Reihen', generator: 'mal' },
  { id: 'geteilt', fach: 'mathe', emoji: '➗', title: 'Geteilt', sub: 'Umkehraufgaben', generator: 'geteilt' },
  { id: 'uhr', fach: 'mathe', emoji: '🕒', title: 'Uhrzeit', sub: '5-Minuten-Schritte', generator: 'uhr' },
  { id: 'zeitspanne', fach: 'mathe', emoji: '⏱️', title: 'Zeitspannen', sub: 'Wann ist es zu Ende?', generator: 'zeitspanne' },
  { id: 'geld', fach: 'mathe', emoji: '💶', title: 'Geld', sub: 'Euro und Cent', generator: 'geld' },
  { id: 'laengen', fach: 'mathe', emoji: '📏', title: 'Längen', sub: 'm und cm', generator: 'laengen' },
  {
    id: 'sachaufgaben', fach: 'mathe', emoji: '🧩', title: 'Sachaufgaben', sub: 'Rechnen im Alltag',
    tasks: [
      q('In einer Klasse sind 14 Mädchen und 12 Jungen. Wie viele Kinder sind es?', 26, [26, 24, 2, 28]),
      q('Ein Bus hat 45 Plätze. 28 sind besetzt. Wie viele Plätze sind frei?', 17, [17, 23, 73, 13]),
      q('Eine Packung hat 6 Eier. Mama kauft 4 Packungen. Wie viele Eier sind das?', 24, [24, 10, 20, 28]),
      q('24 Bonbons werden an 4 Kinder verteilt. Wie viele bekommt jedes Kind?', 6, [6, 4, 8, 20]),
      q('Ein Heft kostet 2 €. Wie viel kosten 5 Hefte?', '10 €', ['10 €', '7 €', '12 €', '25 €'], undefined, { '10 €': '10 Euro', '7 €': '7 Euro', '12 €': '12 Euro', '25 €': '25 Euro' }),
      q('Ben hat 50 €. Er kauft ein Spiel für 35 €. Wie viel Geld hat er noch?', '15 €', ['15 €', '25 €', '85 €', '5 €'], undefined, { '15 €': '15 Euro', '25 €': '25 Euro', '85 €': '85 Euro', '5 €': '5 Euro' }),
      q('Eine Woche hat 7 Tage. Wie viele Tage haben 3 Wochen?', 21, [21, 10, 14, 28]),
      q('Lina liest jeden Tag 10 Seiten. Wie viele Seiten liest sie in 5 Tagen?', 50, [50, 15, 40, 105]),
    ],
  },

  // ================= SACHUNTERRICHT =================
  {
    id: 'wasser', fach: 'sach', emoji: '💧', title: 'Wasser', sub: 'Natur und Leben',
    tasks: [
      q('Wenn Wasser sehr kalt wird, wird es zu …', 'Eis', ['Eis', 'Dampf', 'Sand'], 'Wenn Wasser sehr kalt wird, wird es zu ...'),
      q('Bei wie viel Grad gefriert Wasser?', '0 Grad', ['0 Grad', '50 Grad', '100 Grad']),
      q('Wenn Wasser kocht, entsteht …', 'Wasserdampf', ['Wasserdampf', 'Eis', 'Schnee'], 'Wenn Wasser kocht, entsteht ...'),
      q('Wie kommt das Wasser aus den Wolken auf die Erde?', 'als Regen', ['als Regen', 'als Wind', 'als Blitz']),
      q('Was hilft beim Wassersparen?', 'Duschen statt Baden', ['Duschen statt Baden', 'Wasser laufen lassen', 'Jeden Tag baden']),
      q('Welcher Gegenstand schwimmt im Wasser?', 'ein Korken', ['ein Korken', 'ein Stein', 'ein Schlüssel']),
    ],
  },
  {
    id: 'pflanzen', fach: 'sach', emoji: '🌻', title: 'Pflanzen', sub: 'Teile und Wachstum',
    tasks: [
      q('Womit nimmt eine Pflanze Wasser aus der Erde auf?', 'mit den Wurzeln', ['mit den Wurzeln', 'mit den Blüten', 'mit den Blättern']),
      q('Was braucht eine Pflanze zum Wachsen?', 'Licht, Wasser und Luft', ['Licht, Wasser und Luft', 'nur Dunkelheit', 'Zucker und Salz']),
      q('Welche Blume ist ein Frühblüher?', 'Schneeglöckchen', ['Schneeglöckchen', 'Sonnenblume', 'Rose']),
      q('Aus einer Blüte wird später oft eine …', 'Frucht', ['Frucht', 'Wurzel', 'Rinde'], 'Aus einer Blüte wird später oft eine ...'),
      q('Welcher Baum hat Nadeln?', 'Tanne', ['Tanne', 'Eiche', 'Buche', 'Apfelbaum']),
      q('Welche Frucht wächst an der Eiche?', 'Eichel', ['Eichel', 'Kastanie', 'Apfel']),
    ],
  },
  {
    id: 'wald', fach: 'sach', emoji: '🦊', title: 'Tiere im Wald', sub: 'Lebensräume',
    tasks: [
      q('Welches Tier hält Winterschlaf?', 'Igel', ['Igel', 'Fuchs', 'Reh']),
      q('Was frisst das Eichhörnchen gern?', 'Nüsse und Zapfen', ['Nüsse und Zapfen', 'Fleisch', 'Fisch']),
      q('Welches Tier ist nachts aktiv?', 'Eule', ['Eule', 'Specht', 'Biene']),
      q('Wie viele Beine hat ein Insekt?', 6, [4, 6, 8, 10]),
      q('Welches Tier ist ein Insekt?', 'Ameise', ['Ameise', 'Spinne', 'Schnecke']),
      q('Ein junges Reh heißt …', 'Kitz', ['Kitz', 'Fohlen', 'Ferkel'], 'Ein junges Reh heißt ...'),
      q('Wie nennt man die Wohnung des Fuchses?', 'Bau', ['Bau', 'Nest', 'Stall']),
    ],
  },
  {
    id: 'koerper', fach: 'sach', emoji: '🫀', title: 'Körper & Ernährung', sub: 'Gesund leben',
    tasks: [
      q('Welches Organ pumpt das Blut durch den Körper?', 'das Herz', ['das Herz', 'die Lunge', 'der Magen']),
      q('Womit atmen wir?', 'mit der Lunge', ['mit der Lunge', 'mit dem Herz', 'mit dem Magen']),
      q('Wie viele Sinne hat der Mensch?', 5, [3, 5, 7, 10]),
      q('Was sollte man am meisten trinken?', 'Wasser', ['Wasser', 'Limonade', 'Cola']),
      q('Wovon sollte man am meisten essen?', 'Obst und Gemüse', ['Obst und Gemüse', 'Süßigkeiten', 'Chips']),
      q('Wie lange sollte man die Zähne putzen?', '2 bis 3 Minuten', ['2 bis 3 Minuten', '10 Sekunden', '1 Stunde']),
      q('Was schützt das Gehirn?', 'der Schädel', ['der Schädel', 'die Haare', 'die Ohren']),
    ],
  },
  {
    id: 'verkehr', fach: 'sach', emoji: '🚲', title: 'Fahrrad & Verkehr', sub: 'Sicher unterwegs',
    tasks: [
      q('Was muss ein verkehrssicheres Fahrrad haben?', 'Klingel, Licht und Bremsen', ['Klingel, Licht und Bremsen', 'einen Korb', 'bunte Aufkleber']),
      q('Welche Farbe hat der Rückstrahler hinten am Fahrrad?', 'rot', ['rot', 'weiß', 'grün']),
      q('Was zeigt dieses Schild? 🛑', 'Anhalten!', ['Anhalten!', 'Vorfahrt', 'Radweg'], 'Was zeigt das rote Stoppschild?'),
      q('Wo fahren Kinder ab 10 Jahren mit dem Fahrrad?', 'auf dem Radweg oder der Straße', ['auf dem Radweg oder der Straße', 'auf dem Gehweg', 'auf der Autobahn']),
      q('Bevor du abbiegst, gibst du …', 'ein Handzeichen', ['ein Handzeichen', 'Gas', 'einen Pfiff'], 'Bevor du abbiegst, gibst du ...'),
      q('Was ist im Dunkeln am besten zu sehen?', 'helle Kleidung mit Reflektoren', ['helle Kleidung mit Reflektoren', 'schwarze Kleidung', 'ein dunkelblauer Pulli']),
    ],
  },
  {
    id: 'orientierung', fach: 'sach', emoji: '🧭', title: 'Wetter & Himmelsrichtungen', sub: 'Raum und Umwelt',
    tasks: [
      q('Wo geht die Sonne auf?', 'im Osten', ['im Osten', 'im Westen', 'im Norden', 'im Süden']),
      q('Wo geht die Sonne unter?', 'im Westen', ['im Westen', 'im Osten', 'im Norden', 'im Süden']),
      q('Auf einer Karte ist Norden meistens …', 'oben', ['oben', 'unten', 'links', 'rechts'], 'Auf einer Karte ist Norden meistens ...'),
      q('Womit misst man die Temperatur?', 'mit dem Thermometer', ['mit dem Thermometer', 'mit dem Lineal', 'mit der Waage']),
      q('Was hilft dir, die Himmelsrichtung zu finden?', 'ein Kompass', ['ein Kompass', 'eine Uhr', 'ein Löffel']),
      q('In welchem Bundesland liegt Köln?', 'Nordrhein-Westfalen', ['Nordrhein-Westfalen', 'Bayern', 'Berlin']),
    ],
  },
  {
    id: 'feuer', fach: 'sach', emoji: '🔥', title: 'Feuer', sub: 'Brandschutz',
    tasks: [
      q('Was braucht ein Feuer zum Brennen?', 'Brennstoff, Luft und Hitze', ['Brennstoff, Luft und Hitze', 'nur Wasser', 'Sand und Steine']),
      q('Welche Nummer rufst du bei einem Feuer an?', '112', ['112', '110', '115'], undefined, { '112': 'eins eins zwei', '110': 'eins eins null', '115': 'eins eins fünf' }),
      q('Womit kann man eine kleine Flamme ersticken?', 'mit einer Decke', ['mit einer Decke', 'mit Papier', 'mit Holz']),
      q('Wenn es brennt, solltest du …', 'den Raum verlassen und Hilfe holen', ['den Raum verlassen und Hilfe holen', 'dich verstecken', 'weiterspielen'], 'Wenn es brennt, solltest du ...'),
      q('Was warnt im Haus vor Rauch?', 'der Rauchmelder', ['der Rauchmelder', 'die Klingel', 'der Wecker']),
    ],
  },


  // ================= ENGLISCH (Anfänger, allererste Stufe) =================
  // Frage auf Deutsch, Antworten auf Englisch. Die Antworten werden mit englischer Stimme vorgelesen.
  en('farben', '🎨', 'Colours', 'Farben', [
    ['🔴', 'rot', 'red'], ['🔵', 'blau', 'blue'], ['🟢', 'grün', 'green'], ['🟡', 'gelb', 'yellow'],
    ['⚫', 'schwarz', 'black'], ['⚪', 'weiß', 'white'], ['🟠', 'orange', 'orange'], ['🟣', 'lila', 'purple'], ['🩷', 'rosa', 'pink'], ['🟤', 'braun', 'brown'],
  ]),
  en('zahlen', '🔢', 'Numbers', 'Zahlen 1–10', [
    ['1️⃣', 'eins', 'one'], ['2️⃣', 'zwei', 'two'], ['3️⃣', 'drei', 'three'], ['4️⃣', 'vier', 'four'], ['5️⃣', 'fünf', 'five'],
    ['6️⃣', 'sechs', 'six'], ['7️⃣', 'sieben', 'seven'], ['8️⃣', 'acht', 'eight'], ['9️⃣', 'neun', 'nine'], ['🔟', 'zehn', 'ten'],
  ]),
  en('tiere-en', '🐶', 'Animals', 'Tiere', [
    ['🐶', 'Hund', 'dog'], ['🐱', 'Katze', 'cat'], ['🐭', 'Maus', 'mouse'], ['🐦', 'Vogel', 'bird'], ['🐟', 'Fisch', 'fish'],
    ['🐴', 'Pferd', 'horse'], ['🐮', 'Kuh', 'cow'], ['🐰', 'Hase', 'rabbit'], ['🐷', 'Schwein', 'pig'], ['🦆', 'Ente', 'duck'],
  ]),
  en('familie', '👨‍👩‍👧', 'Family', 'Familie', [
    ['👩', 'Mama', 'mum'], ['👨', 'Papa', 'dad'], ['👧', 'Schwester', 'sister'], ['👦', 'Bruder', 'brother'],
    ['👵', 'Oma', 'grandma'], ['👴', 'Opa', 'grandpa'], ['👶', 'Baby', 'baby'],
  ]),
  en('essen-en', '🍎', 'Food', 'Essen', [
    ['🍎', 'Apfel', 'apple'], ['🍌', 'Banane', 'banana'], ['🍞', 'Brot', 'bread'], ['🥛', 'Milch', 'milk'], ['💧', 'Wasser', 'water'],
    ['🎂', 'Kuchen', 'cake'], ['🥚', 'Ei', 'egg'], ['🧀', 'Käse', 'cheese'], ['🍕', 'Pizza', 'pizza'],
  ]),
  en('schule-en', '🎒', 'School', 'Schulsachen', [
    ['📕', 'Buch', 'book'], ['✏️', 'Bleistift', 'pencil'], ['🖊️', 'Stift', 'pen'], ['🎒', 'Schultasche', 'school bag'],
    ['📏', 'Lineal', 'ruler'], ['🪑', 'Stuhl', 'chair'], ['✂️', 'Schere', 'scissors'],
  ]),
  {
    id: 'hallo', fach: 'englisch', silben: false, optionLang: 'en', emoji: '👋', title: 'Hello!', sub: 'Begrüßen und Sätze',
    tasks: [
      q('👋 Wie sagt man <b>Hallo</b> auf Englisch?', 'Hello', ['Hello', 'Goodbye', 'Thank you'], 'Wie sagt man Hallo auf Englisch?'),
      q('👋 Wie sagt man <b>Tschüss</b> auf Englisch?', 'Goodbye', ['Goodbye', 'Hello', 'Please'], 'Wie sagt man Tschüss auf Englisch?'),
      q('🙏 Wie sagt man <b>Danke</b> auf Englisch?', 'Thank you', ['Thank you', 'Sorry', 'Yes'], 'Wie sagt man Danke auf Englisch?'),
      q('🙂 Wie sagt man <b>Bitte</b> auf Englisch?', 'Please', ['Please', 'No', 'Hello'], 'Wie sagt man Bitte auf Englisch?'),
      q('👍 Wie sagt man <b>Ja</b> auf Englisch?', 'Yes', ['Yes', 'No', 'Good'], 'Wie sagt man Ja auf Englisch?'),
      q('👎 Wie sagt man <b>Nein</b> auf Englisch?', 'No', ['No', 'Yes', 'Now'], 'Wie sagt man Nein auf Englisch?'),
      q('🌅 Wie sagt man <b>Guten Morgen</b> auf Englisch?', 'Good morning', ['Good morning', 'Good night', 'Goodbye'], 'Wie sagt man Guten Morgen auf Englisch?'),
      q('🌙 Wie sagt man <b>Gute Nacht</b> auf Englisch?', 'Good night', ['Good night', 'Good morning', 'Hello'], 'Wie sagt man Gute Nacht auf Englisch?'),
      q('❓ Wie fragt man <b>Wie heißt du?</b>', "What's your name?", ["What's your name?", 'How are you?', 'How old are you?'], 'Wie fragt man auf Englisch: Wie heißt du?'),
      q('🙋 Wie sagt man <b>Ich heiße Tom.</b>', 'My name is Tom.', ['My name is Tom.', 'I am fine.', 'I like Tom.'], 'Wie sagt man auf Englisch: Ich heiße Tom?'),
      q('😊 Wie sagt man <b>Mir geht es gut.</b>', "I'm fine.", ["I'm fine.", "I'm sad.", "I'm hungry."], 'Wie sagt man auf Englisch: Mir geht es gut?'),
    ],
  },

  // ================= AUFWÄRMEN (leicht, Klasse 1–2) =================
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
