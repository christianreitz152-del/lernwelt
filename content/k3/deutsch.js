// Deutsch Klasse 3 (Lehrplan NRW). Viele Themen nutzen Wortlisten und erzeugen daraus
// immer neue Aufgaben. Stufe: 1 Anfänger, 2 Fortgeschrittener, 3 Profi.
import { q, pick, sample, shuffle } from '../helpers.js';
import * as texte from './lesetexte.js';

// ---------- Texte verstehen ----------
const textTasks = [];
[[texte.anfaenger, 1], [texte.fortgeschritten, 2], [texte.profi, 3]].forEach(([list, stufe]) =>
  list.forEach(([text, fragen], ti) => fragen.forEach(([frage, richtig, falsch]) =>
    textTasks.push({
      prompt: `<div class="text">${text}</div>${frage}`,
      say: `${text} ${frage}`,
      answer: richtig, options: [richtig, ...falsch],
      stufe, gruppe: `text-${stufe}-${ti}`,
    }))));

// ---------- Wortlisten ----------
// [Wort, Stufe]
const nomen = ['Tisch', 'Schule', 'Hund', 'Baum', 'Apfel', 'Auto', 'Blume', 'Lehrerin', 'Fenster', 'Sonne', 'Haus', 'Katze', 'Brot', 'Ball', 'Buch', 'Wolke', 'Freund', 'Garten', 'Stuhl', 'Fahrrad', 'Mütze', 'Regen', 'Tasche', 'Vogel', 'Wald', 'Ferien', 'Geburtstag', 'Zahnbürste', 'Schmetterling', 'Bäckerei'];
const verben = ['laufen', 'springen', 'malen', 'lesen', 'schreiben', 'singen', 'lachen', 'spielen', 'essen', 'trinken', 'schlafen', 'rennen', 'kochen', 'tanzen', 'schwimmen', 'rufen', 'bauen', 'fliegen', 'putzen', 'helfen', 'denken', 'erzählen', 'klettern', 'flüstern', 'basteln', 'wandern'];
const adjektive = ['schön', 'groß', 'klein', 'rot', 'leise', 'laut', 'kalt', 'warm', 'schnell', 'langsam', 'lustig', 'müde', 'nass', 'lecker', 'bunt', 'dunkel', 'hell', 'weich', 'hart', 'stark', 'freundlich', 'mutig', 'traurig', 'fröhlich', 'gefährlich', 'neugierig'];
const wortartName = { n: 'Nomen (Namenwort)', v: 'Verb (Tunwort)', a: 'Adjektiv (Wiewort)' };
const wortartSaetze = [
  ['Der <b>Hund</b> bellt.', 'Hund', 'n'], ['Die <b>Sonne</b> scheint.', 'Sonne', 'n'], ['Das Eis ist <b>lecker</b>.', 'lecker', 'a'],
  ['Mia <b>malt</b> ein Bild.', 'malt', 'v'], ['Der Ball ist <b>rund</b>.', 'rund', 'a'], ['Wir <b>spielen</b> im Garten.', 'spielen', 'v'],
  ['Der <b>Lehrer</b> lacht.', 'Lehrer', 'n'], ['Die Katze ist <b>müde</b>.', 'müde', 'a'], ['Tom <b>schwimmt</b> schnell.', 'schwimmt', 'v'],
  ['Der <b>Regen</b> ist kalt.', 'Regen', 'n'], ['Das Auto fährt <b>langsam</b>.', 'langsam', 'a'], ['Oma <b>backt</b> einen Kuchen.', 'backt', 'v'],
  ['Die <b>Blumen</b> blühen.', 'Blumen', 'n'], ['Der Tee ist <b>heiß</b>.', 'heiß', 'a'], ['Die Kinder <b>singen</b> ein Lied.', 'singen', 'v'],
];
function genWortarten({ stufe }) {
  if (stufe >= 2 && Math.random() < (stufe === 3 ? 0.7 : 0.4)) {
    const [satz, wort, art] = pick(wortartSaetze);
    return q(`<i>${satz}</i><br>Was für ein Wort ist „${wort}“?`, wortartName[art], Object.values(wortartName), `${satz.replace(/<[^>]+>/g, '')} Was für ein Wort ist ${wort}?`);
  }
  const art = pick(['n', 'v', 'a']);
  const lists = { n: nomen, v: verben, a: adjektive };
  const richtig = pick(lists[art]);
  const falsch = Object.keys(lists).filter(k => k !== art).map(k => pick(lists[k]));
  if (stufe === 3) falsch.push(pick(lists[pick(Object.keys(lists).filter(k => k !== art))]));
  return q(`Welches Wort ist ein <b>${wortartName[art]}</b>?`, richtig, [richtig, ...new Set(falsch)], `Welches Wort ist ein ${wortartName[art]}?`);
}

// der/die/das – [Wort, Artikel, Stufe]
const artikelListe = [
  ['Tisch', 'der', 1], ['Ball', 'der', 1], ['Hund', 'der', 1], ['Apfel', 'der', 1], ['Baum', 'der', 1], ['Stuhl', 'der', 1], ['Mond', 'der', 1],
  ['Katze', 'die', 1], ['Sonne', 'die', 1], ['Blume', 'die', 1], ['Tasche', 'die', 1], ['Maus', 'die', 1], ['Tür', 'die', 1], ['Banane', 'die', 1],
  ['Haus', 'das', 1], ['Auto', 'das', 1], ['Buch', 'das', 1], ['Bett', 'das', 1], ['Pferd', 'das', 1], ['Ei', 'das', 1], ['Kind', 'das', 1],
  ['Löffel', 'der', 2], ['Schrank', 'der', 2], ['Schlüssel', 'der', 2], ['Pinsel', 'der', 2], ['Kuchen', 'der', 2], ['Zahn', 'der', 2], ['Regen', 'der', 2],
  ['Gabel', 'die', 2], ['Brille', 'die', 2], ['Uhr', 'die', 2], ['Schere', 'die', 2], ['Lampe', 'die', 2], ['Wolke', 'die', 2], ['Jacke', 'die', 2],
  ['Messer', 'das', 2], ['Fenster', 'das', 2], ['Fahrrad', 'das', 2], ['Glas', 'das', 2], ['Heft', 'das', 2], ['Zimmer', 'das', 2], ['Schwein', 'das', 2],
  ['Käse', 'der', 3], ['Schmetterling', 'der', 3], ['Rucksack', 'der', 3], ['Spiegel', 'der', 3], ['Honig', 'der', 3], ['Kürbis', 'der', 3],
  ['Butter', 'die', 3], ['Gurke', 'die', 3], ['Zwiebel', 'die', 3], ['Ameise', 'die', 3], ['Ecke', 'die', 3], ['Kerze', 'die', 3],
  ['Radiergummi', 'das', 3], ['Kissen', 'das', 3], ['Gewitter', 'das', 3], ['Geschenk', 'das', 3], ['Kaninchen', 'das', 3], ['Mädchen', 'das', 3],
];
function genArtikel({ stufe }) {
  const pool = artikelListe.filter(w => w[2] <= stufe && w[2] >= stufe - 1);
  const [wort, art] = pick(pool);
  return q(`___ ${wort}`, art, ['der', 'die', 'das'], `Welcher Begleiter passt zu ${wort}? der, die oder das?`);
}

// Einzahl – Mehrzahl [Einzahl mit Artikel, Mehrzahl, falsche Formen, Stufe]
const mehrzahlListe = [
  ['ein Haus', 'Häuser', ['Hause', 'Hauses'], 1], ['ein Buch', 'Bücher', ['Buchen', 'Buchs'], 1], ['eine Maus', 'Mäuse', ['Mausen', 'Mauser'], 1],
  ['ein Baum', 'Bäume', ['Baumen', 'Baums'], 1], ['ein Kind', 'Kinder', ['Kinden', 'Kinds'], 1], ['ein Auto', 'Autos', ['Autoen', 'Äuter'], 1],
  ['eine Katze', 'Katzen', ['Katzer', 'Kätze'], 1], ['ein Hund', 'Hunde', ['Hunden', 'Hünder'], 1], ['eine Blume', 'Blumen', ['Blumes', 'Blümer'], 1],
  ['ein Bett', 'Betten', ['Bette', 'Betts'], 1], ['eine Tasse', 'Tassen', ['Tasses', 'Tässer'], 1], ['ein Ei', 'Eier', ['Eis', 'Eien'], 1],
  ['eine Lampe', 'Lampen', ['Lampes', 'Lämpe'], 1], ['ein Tisch', 'Tische', ['Tischen', 'Tischs'], 1], ['ein Hase', 'Hasen', ['Hases', 'Häse'], 1],
  ['ein Ball', 'Bälle', ['Balls', 'Ballen'], 2], ['eine Stadt', 'Städte', ['Stadten', 'Städter'], 2], ['ein Apfel', 'Äpfel', ['Apfels', 'Äpfeln'], 2],
  ['ein Vogel', 'Vögel', ['Vogels', 'Vögeln'], 2], ['eine Hand', 'Hände', ['Handen', 'Hands'], 2], ['ein Glas', 'Gläser', ['Glase', 'Glasen'], 2],
  ['eine Nacht', 'Nächte', ['Nachten', 'Nachts'], 2], ['ein Zahn', 'Zähne', ['Zahnen', 'Zähner'], 2], ['ein Stuhl', 'Stühle', ['Stuhlen', 'Stühler'], 2],
  ['ein Fuß', 'Füße', ['Fußen', 'Füßer'], 3], ['ein Wurm', 'Würmer', ['Wurme', 'Würme'], 3], ['ein Museum', 'Museen', ['Museums', 'Museumen'], 3],
  ['ein Kaktus', 'Kakteen', ['Kaktusse', 'Kaktusen'], 3], ['eine Mutter', 'Mütter', ['Muttern', 'Mutters'], 3], ['ein Wald', 'Wälder', ['Walde', 'Walden'], 3],
  ['ein Bruder', 'Brüder', ['Brudern', 'Bruders'], 3], ['eine Kuh', 'Kühe', ['Kuhen', 'Kühs'], 3],
];
function genMehrzahl({ stufe }) {
  const pool = mehrzahlListe.filter(w => w[3] <= stufe && w[3] >= stufe - 1);
  const [ez, mz, falsch] = pick(pool);
  if (stufe >= 2 && Math.random() < 0.3) {
    const wort = ez.replace(/^eine? /, '');
    return q(`viele ${mz} – ${ez.split(' ')[0]} …`, wort, [wort, mz, ...falsch.slice(0, 1)], `viele ${mz}. Wie heißt die Einzahl?`);
  }
  return q(`${ez} – viele …`, mz, [mz, ...falsch], `${ez}, viele ... Wie heißt die Mehrzahl?`);
}

// Richtig schreiben [richtig, [falsch], Stufe]
const schreibListe = [
  ['Biene', ['Bine', 'Bihne'], 1], ['Sonne', ['Sone', 'Sohne'], 1], ['Hund', ['Hunt', 'hund'], 1], ['Katze', ['Kaze', 'Katse'], 1], ['Ball', ['Bal', 'Bahl'], 1],
  ['Baum', ['Boum', 'Bamm'], 1], ['Mutter', ['Muter', 'Mutta'], 1], ['Fisch', ['Visch', 'Fich'], 1], ['Schule', ['Schuhle', 'Schulle'], 1], ['Wald', ['Walt', 'wald'], 1],
  ['Zucker', ['Zuker', 'Zukker'], 2], ['Straße', ['Strase', 'Strasse'], 2], ['Brief', ['Brif', 'Breif'], 2], ['Fahrrad', ['Farrad', 'Fahrad'], 2], ['Jacke', ['Jake', 'Jakke'], 2],
  ['Spiegel', ['Spigel', 'Spiegl'], 2], ['Schmetterling', ['Schmeterling', 'Schmetterlink'], 2], ['Fuß', ['Fus', 'Fuss'], 2], ['Wiese', ['Wise', 'Wihse'], 2], ['Glück', ['Glük', 'Glükk'], 2],
  ['Fenster', ['Fennster', 'Fenstr'], 2], ['Blätter', ['Bletter', 'Blätta'], 2], ['Zimmer', ['Zimer', 'Zimma'], 2], ['Kälte', ['Kelte', 'Källte'], 2],
  ['Geschwister', ['Geschwisder', 'Gechwister'], 3], ['Fernseher', ['Fehrnseher', 'Fernsehr'], 3], ['Bäckerei', ['Bäkerei', 'Beckerei'], 3], ['Schlüssel', ['Schlüsel', 'Schlusel'], 3],
  ['plötzlich', ['plözlich', 'plötzlig'], 3], ['Geburtstag', ['Geburztag', 'Geburstag'], 3], ['Fahrzeug', ['Farzeug', 'Fahrzeuk'], 3], ['erzählen', ['erzälen', 'erzehlen'], 3],
  ['Verkehr', ['Ferkehr', 'Verker'], 3], ['Vogel', ['Fogel', 'Vohgel'], 3], ['Stiefel', ['Stifel', 'Schtiefel'], 3], ['nämlich', ['nähmlich', 'nemlich'], 3],
];
function genSchreiben({ stufe }) {
  const pool = schreibListe.filter(w => w[2] <= stufe && w[2] >= stufe - 1);
  const [richtig, falsch] = pick(pool);
  if (stufe === 3 && Math.random() < 0.25) {
    const s = pick([['Der Ball ist rund.', ['der ball ist rund.', 'Der ball ist Rund.']], ['Wir gehen in den Wald.', ['wir gehen in den wald.', 'Wir Gehen in den Wald.']], ['Am Morgen scheint die Sonne.', ['Am morgen scheint die sonne.', 'am Morgen Scheint die Sonne.']], ['Lea isst einen Apfel.', ['Lea Isst einen apfel.', 'lea isst einen Apfel.']]]);
    return q('Welcher Satz ist richtig geschrieben?', s[0], [s[0], ...s[1]]);
  }
  return q('Welches Wort ist richtig geschrieben?', richtig, [richtig, ...falsch], `Welches Wort ist richtig geschrieben? Gesucht ist: ${richtig}.`);
}

// Gestern und heute [ich-Form heute, ich-Form gestern, falsche, Stufe]
const zeitListe = [
  ['spiele', 'spielte', ['spielt', 'spielen'], 1], ['lache', 'lachte', ['lacht', 'lach'], 1], ['male', 'malte', ['malt', 'malen'], 1], ['koche', 'kochte', ['kocht', 'kochen'], 1],
  ['tanze', 'tanzte', ['tanzt', 'tanzen'], 1], ['baue', 'baute', ['baut', 'bauen'], 1], ['hüpfe', 'hüpfte', ['hüpft', 'hüpfen'], 1], ['frage', 'fragte', ['fragt', 'fragen'], 1],
  ['kaufe', 'kaufte', ['kauft', 'kaufen'], 1], ['wohne', 'wohnte', ['wohnt', 'wohnen'], 1], ['höre', 'hörte', ['hört', 'hören'], 1], ['turne', 'turnte', ['turnt', 'turnen'], 1],
  ['gehe', 'ging', ['gehte', 'geht'], 2], ['esse', 'aß', ['esste', 'isst'], 2], ['schreibe', 'schrieb', ['schreibte', 'schreibt'], 2], ['fahre', 'fuhr', ['fahrte', 'fährt'], 2],
  ['laufe', 'lief', ['laufte', 'läuft'], 2], ['sehe', 'sah', ['sehte', 'sieht'], 2], ['komme', 'kam', ['kommte', 'kommt'], 2], ['finde', 'fand', ['findete', 'findet'], 2],
  ['trinke', 'trank', ['trinkte', 'trinkt'], 3], ['singe', 'sang', ['singte', 'singt'], 3], ['schwimme', 'schwamm', ['schwimmte', 'schwimmt'], 3], ['bringe', 'brachte', ['bringte', 'bringt'], 3],
  ['denke', 'dachte', ['denkte', 'denkt'], 3], ['ziehe', 'zog', ['ziehte', 'zieht'], 3], ['werfe', 'warf', ['werfte', 'wirft'], 3], ['fliege', 'flog', ['fliegte', 'fliegt'], 3],
];
function genZeit({ stufe }) {
  const pool = zeitListe.filter(w => w[3] <= stufe && w[3] >= stufe - 1);
  const [heute, gestern, falsch] = pick(pool);
  if (stufe >= 2 && Math.random() < 0.25) {
    const satz = pick([[`Ich ${gestern} gestern.`, 'Vergangenheit (früher)'], [`Ich ${heute} jetzt.`, 'Gegenwart (jetzt)']]);
    return q(`<i>${satz[0]}</i><br>Wann passiert das?`, satz[1], ['Vergangenheit (früher)', 'Gegenwart (jetzt)'], `${satz[0]} Wann passiert das?`);
  }
  return q(`Heute <b>${heute}</b> ich.<br>Gestern ___ ich.`, gestern, [gestern, ...falsch], `Heute ${heute} ich. Gestern ... ich.`);
}

// ABC-Ordnung
const abcWoerter = ['Apfel', 'Ampel', 'Banane', 'Ball', 'Blume', 'Brot', 'Bus', 'Dach', 'Ente', 'Esel', 'Fisch', 'Frosch', 'Gabel', 'Hase', 'Haus', 'Hose', 'Igel', 'Insel', 'Jacke', 'Kuh', 'Kiwi', 'Lampe', 'Löwe', 'Maus', 'Mond', 'Nase', 'Nest', 'Ofen', 'Pferd', 'Puppe', 'Rose', 'Sonne', 'Schaf', 'Tasse', 'Tiger', 'Uhr', 'Vogel', 'Wolke', 'Zebra', 'Zug'];
function genAbc({ stufe }) {
  if (stufe === 1 && Math.random() < 0.5) {
    const abc = 'ABCDEFGHIJKLMNOPRSTUVWZ', i = 1 + Math.floor(Math.random() * (abc.length - 2)), nach = Math.random() < 0.5;
    const ans = nach ? abc[i + 1] : abc[i - 1];
    return q(`Welcher Buchstabe kommt ${nach ? 'nach' : 'vor'} <b>${abc[i]}</b>?`, ans, [...new Set([ans, abc[i], nach ? abc[i - 1] : abc[i + 1], abc[(i + 5) % abc.length]])], `Welcher Buchstabe kommt ${nach ? 'nach' : 'vor'} ${abc[i]}?`);
  }
  // Fortgeschritten: verschiedene Anfangsbuchstaben · Profi: gleicher Anfangsbuchstabe, zweiter entscheidet
  let opts;
  if (stufe === 3) {
    const groups = {}; abcWoerter.forEach(w => (groups[w[0]] ||= []).push(w));
    const g = pick(Object.values(groups).filter(x => x.length >= 2));
    opts = sample(g, Math.min(4, g.length));
    if (opts.length < 3) opts = opts.concat(sample(abcWoerter.filter(w => !opts.includes(w)), 3 - opts.length));
  } else {
    const byLetter = {}; shuffle(abcWoerter).forEach(w => { byLetter[w[0]] ||= w; });
    opts = sample(Object.values(byLetter), 4);
  }
  const first = [...opts].sort((a, b) => a.localeCompare(b, 'de'))[0];
  return q('Welches Wort kommt im ABC <b>zuerst</b>?', first, opts, 'Welches Wort kommt im ABC zuerst?');
}

// Gegenteile [Wort, Gegenteil, Stufe]
const gegenteile = [
  ['groß', 'klein', 1], ['heiß', 'kalt', 1], ['laut', 'leise', 1], ['schnell', 'langsam', 1], ['hell', 'dunkel', 1], ['alt', 'jung', 1], ['oben', 'unten', 1], ['lang', 'kurz', 1], ['nass', 'trocken', 1], ['dick', 'dünn', 1],
  ['fröhlich', 'traurig', 2], ['voll', 'leer', 2], ['hart', 'weich', 2], ['schwer', 'leicht', 2], ['früh', 'spät', 2], ['sauber', 'schmutzig', 2], ['richtig', 'falsch', 2], ['offen', 'geschlossen', 2], ['süß', 'sauer', 2], ['stark', 'schwach', 2],
  ['mutig', 'ängstlich', 3], ['fleißig', 'faul', 3], ['ehrlich', 'unehrlich', 3], ['gewinnen', 'verlieren', 3], ['ankommen', 'abfahren', 3], ['erlauben', 'verbieten', 3], ['geizig', 'großzügig', 3], ['Anfang', 'Ende', 3], ['Freund', 'Feind', 3], ['Frage', 'Antwort', 3],
];
function genGegenteil({ stufe }) {
  const pool = gegenteile.filter(w => w[2] <= stufe && w[2] >= stufe - 1);
  const [w, g] = pick(pool);
  const falsch = sample(gegenteile.filter(x => x[1] !== g && x[0] !== w).map(x => x[1]), 3);
  return q(`Was ist das Gegenteil von <b>${w}</b>?`, g, [g, ...falsch], `Was ist das Gegenteil von ${w}?`);
}

// Reime [Wort, Reimwort, falsche]
const reime = [
  ['Haus', 'Maus', ['Hose', 'Hand']], ['Hand', 'Sand', ['Hund', 'Hemd']], ['Bein', 'Stein', ['Ball', 'Bett']], ['Kanne', 'Tanne', ['Kiste', 'Kerze']],
  ['Hose', 'Rose', ['Hase', 'Haus']], ['Tisch', 'Fisch', ['Topf', 'Tasse']], ['Nase', 'Vase', ['Nest', 'Nuss']], ['Bär', 'Meer', ['Ball', 'Baum']],
  ['Maus', 'Laus', ['Mund', 'Mond']], ['Schnecke', 'Decke', ['Schule', 'Schaf']], ['Wal', 'Saal', ['Wolke', 'Wurm']], ['Kuchen', 'suchen', ['Käse', 'Kuh']],
  ['Sonne', 'Tonne', ['Sand', 'Seife']], ['Ring', 'Ding', ['Rad', 'Rose']], ['Katze', 'Tatze', ['Kette', 'Kanne']], ['Zug', 'Krug', ['Zahn', 'Zelt']],
];
function genReim() {
  const [w, r, falsch] = pick(reime);
  return q(`Was reimt sich auf <b>${w}</b>?`, r, [r, ...falsch], `Was reimt sich auf ${w}?`);
}

export default [
  { id: 'lesetexte', fach: 'lesen', emoji: '📚', title: 'Texte verstehen', sub: 'Lesen und Fragen beantworten', tasks: textTasks },
  { id: 'wortarten', fach: 'lesen', emoji: '🏷️', title: 'Wortarten', sub: 'Nomen, Verb, Adjektiv', gen: genWortarten },
  { id: 'artikel', fach: 'lesen', emoji: '🔤', title: 'der, die, das', sub: 'Begleiter', gen: genArtikel },
  { id: 'mehrzahl', fach: 'lesen', emoji: '👯', title: 'Einzahl und Mehrzahl', sub: 'ein Haus – viele …', gen: genMehrzahl },
  { id: 'rechtschreibung', fach: 'lesen', silben: false, emoji: '✏️', title: 'Richtig schreiben', sub: 'ie, ck, tz, ß …', gen: genSchreiben },
  { id: 'zeitformen', fach: 'lesen', emoji: '⏳', title: 'Gestern und heute', sub: 'Zeitformen', gen: genZeit },
  { id: 'gegenteile', fach: 'lesen', emoji: '↔️', title: 'Gegenteile', sub: 'groß – klein', gen: genGegenteil },
  { id: 'abc', fach: 'lesen', emoji: '🔠', title: 'ABC-Ordnung', sub: 'Wörter sortieren', gen: genAbc },
  { id: 'reime', fach: 'lesen', emoji: '🎵', title: 'Reimwörter', sub: 'Haus – Maus', gen: genReim },
];
