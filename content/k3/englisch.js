// Englisch für Anfänger (erstes Lernjahr). Frage auf Deutsch, Antworten auf Englisch
// mit englischer Aussprache. Profi bekommt zusätzlich Fragen von Englisch nach Deutsch.
import { q, pick, sample } from '../helpers.js';

// Wortliste [Bild, Deutsch, Englisch, true = Bild allein ist nicht eindeutig, deutsches Wort immer zeigen]
function en(id, emoji, title, sub, words, { noPic = false } = {}) {
  const gen = ({ stufe }) => {
    const w = pick(words);
    const nOthers = stufe === 1 ? 2 : 3;
    const others = sample(words.filter(x => x !== w), nOthers);
    const r = Math.random();
    if (stufe === 3 && r < 0.35) {
      // Englisch → Deutsch
      return q(`Was heißt <b>${w[2]}</b> auf Deutsch?`, w[1], [w[1], ...others.map(x => x[1])], `Was heißt ${w[2]} auf Deutsch?`, undefined, { optionLang: 'de', key: `${id}-de-${w[2]}` });
    }
    if (!noPic && !w[3] && (stufe === 1 || r < 0.5)) {
      return q(`<span class="pic">${w[0]}</span><br>Wie heißt das auf Englisch?`, w[2], [w[2], ...others.map(x => x[2])], 'Wie heißt das auf Englisch?', undefined, { key: `${id}-pic-${w[2]}` });
    }
    return q(`<span class="pic">${w[0]}</span><br>Was heißt <b>${w[1]}</b> auf Englisch?`, w[2], [w[2], ...others.map(x => x[2])], `Was heißt ${w[1]} auf Englisch?`, undefined, { key: `${id}-en-${w[2]}` });
  };
  return { id, fach: 'englisch', silben: false, optionLang: 'en', emoji, title: sub, sub: title, gen };
}

const hallo = [
  ['👋', 'Hallo', 'Hello'], ['👋', 'Tschüss', 'Goodbye'], ['🙏', 'Danke', 'Thank you'], ['🙂', 'Bitte', 'Please'],
  ['👍', 'Ja', 'Yes'], ['👎', 'Nein', 'No'], ['🌅', 'Guten Morgen', 'Good morning'], ['🌙', 'Gute Nacht', 'Good night'],
  ['❓', 'Wie heißt du?', "What's your name?"], ['🙋', 'Ich heiße Tom.', 'My name is Tom.'], ['😊', 'Mir geht es gut.', "I'm fine."],
  ['🤔', 'Wie geht es dir?', 'How are you?'], ['😔', 'Entschuldigung', 'Sorry'], ['🎂', 'Wie alt bist du?', 'How old are you?'],
];

export default [
  en('farben', '🎨', 'Colours', 'Farben', [
    ['🔴', 'rot', 'red'], ['🔵', 'blau', 'blue'], ['🟢', 'grün', 'green'], ['🟡', 'gelb', 'yellow'], ['⚫', 'schwarz', 'black'],
    ['⚪', 'weiß', 'white'], ['🟠', 'orange', 'orange'], ['🟣', 'lila', 'purple'], ['🩷', 'rosa', 'pink'], ['🟤', 'braun', 'brown'], ['🩶', 'grau', 'grey'],
  ]),
  en('zahlen', '🔢', 'Numbers', 'Zahlen 1–12', [
    ['1️⃣', 'eins', 'one'], ['2️⃣', 'zwei', 'two'], ['3️⃣', 'drei', 'three'], ['4️⃣', 'vier', 'four'], ['5️⃣', 'fünf', 'five'], ['6️⃣', 'sechs', 'six'],
    ['7️⃣', 'sieben', 'seven'], ['8️⃣', 'acht', 'eight'], ['9️⃣', 'neun', 'nine'], ['🔟', 'zehn', 'ten'], ['1️⃣1️⃣', 'elf', 'eleven'], ['1️⃣2️⃣', 'zwölf', 'twelve'],
  ]),
  en('tiere-en', '🐶', 'Animals', 'Tiere', [
    ['🐶', 'Hund', 'dog'], ['🐱', 'Katze', 'cat'], ['🐭', 'Maus', 'mouse'], ['🐦', 'Vogel', 'bird'], ['🐟', 'Fisch', 'fish'], ['🐴', 'Pferd', 'horse'],
    ['🐮', 'Kuh', 'cow'], ['🐰', 'Kaninchen', 'rabbit'], ['🐷', 'Schwein', 'pig'], ['🦆', 'Ente', 'duck'], ['🐑', 'Schaf', 'sheep'], ['🦁', 'Löwe', 'lion'],
    ['🐘', 'Elefant', 'elephant'], ['🐸', 'Frosch', 'frog'], ['🐝', 'Biene', 'bee'], ['🐵', 'Affe', 'monkey'],
  ]),
  en('familie', '👨‍👩‍👧', 'Family', 'Familie', [
    ['👩', 'Mama', 'mum'], ['👨', 'Papa', 'dad'], ['👧', 'Schwester', 'sister'], ['👦', 'Bruder', 'brother'], ['👵', 'Oma', 'grandma'],
    ['👴', 'Opa', 'grandpa'], ['👶', 'Baby', 'baby'], ['🧒', 'Freund', 'friend'], ['👪', 'Familie', 'family'], ['🧑‍🏫', 'Lehrerin', 'teacher'], ['🐕', 'Haustier', 'pet'],
  ], { noPic: true }),
  en('koerper-en', '🖐️', 'Body', 'Körper', [
    ['🗣️', 'Kopf', 'head', true], ['✋', 'Hand', 'hand'], ['🦶', 'Fuß', 'foot'], ['👃', 'Nase', 'nose'], ['👁️', 'Auge', 'eye'],
    ['👂', 'Ohr', 'ear'], ['👄', 'Mund', 'mouth'], ['💪', 'Arm', 'arm'], ['🦵', 'Bein', 'leg'], ['💇', 'Haare', 'hair'],
  ]),
  en('kleidung-en', '👕', 'Clothes', 'Kleidung', [
    ['👕', 'T-Shirt', 'T-shirt'], ['👖', 'Hose', 'trousers'], ['👟', 'Schuhe', 'shoes'], ['🧢', 'Mütze', 'cap'], ['🧦', 'Socken', 'socks'],
    ['🧥', 'Jacke', 'jacket'], ['👗', 'Kleid', 'dress'], ['🧣', 'Schal', 'scarf'], ['🧤', 'Handschuhe', 'gloves'], ['🩳', 'kurze Hose', 'shorts'], ['🥾', 'Stiefel', 'boots', true],
  ]),
  en('essen-en', '🍎', 'Food', 'Essen', [
    ['🍎', 'Apfel', 'apple'], ['🍌', 'Banane', 'banana'], ['🍞', 'Brot', 'bread'], ['🥛', 'Milch', 'milk'], ['💧', 'Wasser', 'water'], ['🎂', 'Kuchen', 'cake'],
    ['🥚', 'Ei', 'egg'], ['🧀', 'Käse', 'cheese'], ['🍕', 'Pizza', 'pizza'], ['🍓', 'Erdbeere', 'strawberry'], ['🥕', 'Karotte', 'carrot'], ['🍦', 'Eis', 'ice cream'], ['🧃', 'Saft', 'juice'],
  ]),
  en('schule-en', '🎒', 'School', 'Schulsachen', [
    ['📕', 'Buch', 'book'], ['✏️', 'Bleistift', 'pencil'], ['🖊️', 'Kuli', 'pen'], ['🎒', 'Schultasche', 'school bag'], ['📏', 'Lineal', 'ruler'],
    ['🪑', 'Stuhl', 'chair'], ['✂️', 'Schere', 'scissors'], ['🖍️', 'Wachsmalstift', 'crayon'], ['🧽', 'Radiergummi', 'rubber', true], ['🏫', 'Schule', 'school'],
  ]),
  en('hallo', '👋', 'Hello!', 'Begrüßen und Sätze', hallo, { noPic: true }),
];

// Auch für andere Klassen nutzbar (content/k4/englisch.js)
export { en };
