// Englisch Klasse 4: baut auf den Themen der 3. Klasse auf (die bleiben zum Wiederholen dabei).
// Wortliste [Bild, Deutsch, Englisch]
import { q } from '../helpers.js';
import englisch3, { en } from '../k3/englisch.js';

// Deutsch steht immer dabei, wenn ein Bild nicht reicht
const nurWort = { noPic: true };

// Was passt? Kurze Sätze mit Lücke und kleine Antworten: [Deutsch als Hilfe, Satz mit Lücke, richtig, [falsch], Stufe]
const saetze = [
  ['Ich mag Äpfel.', 'I ___ apples.', 'like', ['am', 'blue'], 1], ['Ich bin zehn Jahre alt.', 'I ___ ten years old.', 'am', ['like', 'can'], 1], ['Ich kann schwimmen.', 'I ___ swim.', 'can', ['am', 'is'], 1], ['Das ist mein Hund.', 'This is my ___.', 'dog', ['cat', 'fish'], 1], ['Ich habe eine Katze.', 'I have got a ___.', 'cat', ['dog', 'bird'], 1], ['Der Ball ist rot.', 'The ball is ___.', 'red', ['blue', 'green'], 1], ['Ich habe zwei Brüder.', 'I have got ___ brothers.', 'two', ['three', 'five'], 1], ['Heute ist Montag.', 'Today is ___.', 'Monday', ['Friday', 'Sunday'], 1], ['Ich heiße Ben.', 'My ___ is Ben.', 'name', ['dog', 'book'], 1], ['Es ist sonnig.', 'It is ___.', 'sunny', ['rainy', 'cold'], 1],
  ['Ich mag keinen Käse.', "I ___ like cheese.", "don't", ['am', 'is'], 2], ['Magst du Pizza?', '___ you like pizza?', 'Do', ['Are', 'Is'], 2], ['Kannst du reiten?', '___ you ride a horse?', 'Can', ['Are', 'Is'], 2], ['Wo ist mein Buch?', '___ is my book?', 'Where', ['Who', 'How'], 2], ['Sie ist meine Schwester.', '___ is my sister.', 'She', ['He', 'It'], 2], ['Er ist mein Freund.', '___ is my friend.', 'He', ['She', 'We'], 2], ['Wir sind in der Schule.', 'We ___ at school.', 'are', ['is', 'am'], 2], ['Der Hund ist unter dem Tisch.', 'The dog is ___ the table.', 'under', ['on', 'in'], 2], ['Das Buch ist auf dem Stuhl.', 'The book is ___ the chair.', 'on', ['under', 'in'], 2], ['Ich hätte gern Wasser.', 'I would ___ some water.', 'like', ['are', 'am'], 2],
  ['Wie spät ist es?', 'What ___ is it?', 'time', ['day', 'name'], 3], ['Wie viel kostet das?', 'How ___ is it?', 'much', ['old', 'many'], 3], ['Sie hat braune Haare.', 'She ___ got brown hair.', 'has', ['have', 'is'], 3], ['Er spielt Fußball.', 'He ___ football.', 'plays', ['play', 'playing'], 3], ['Was ist dein Lieblingstier?', "What's your ___ animal?", 'favourite', ['friend', 'big'], 3], ['Es gibt drei Betten.', 'There ___ three beds.', 'are', ['is', 'am'], 3], ['Ich stehe um sieben Uhr auf.', 'I ___ up at seven o’clock.', 'get', ['go', 'am'], 3], ['Mein Geburtstag ist im Mai.', 'My birthday is ___ May.', 'in', ['on', 'at'], 3], ['Meine Schuhe sind schwarz.', 'My shoes ___ black.', 'are', ['is', 'am'], 3], ['Wessen Tasche ist das?', '___ bag is this?', 'Whose', ['Where', 'When'], 3],
].map(([de, satz, r, f, stufe]) => q(`${de}<br><b>${satz}</b><br>Welches Wort fehlt?`, r, [r, ...f], `${de} Welches englische Wort fehlt?`, undefined, { stufe }));

const NEU = [
  en('k4-tage', '📅', 'Days', 'Wochentage', [
    ['📅', 'Montag', 'Monday'], ['📅', 'Dienstag', 'Tuesday'], ['📅', 'Mittwoch', 'Wednesday'], ['📅', 'Donnerstag', 'Thursday'], ['📅', 'Freitag', 'Friday'], ['📅', 'Samstag', 'Saturday'], ['📅', 'Sonntag', 'Sunday'],
    ['📅', 'heute', 'today'], ['📅', 'morgen', 'tomorrow'], ['📅', 'gestern', 'yesterday'], ['📅', 'die Woche', 'week'], ['📅', 'der Tag', 'day'],
  ], nurWort),
  en('k4-monate', '🗓️', 'Months & seasons', 'Monate und Jahreszeiten', [
    ['🗓️', 'Januar', 'January'], ['🗓️', 'Februar', 'February'], ['🗓️', 'März', 'March'], ['🗓️', 'April', 'April'], ['🗓️', 'Mai', 'May'], ['🗓️', 'Juni', 'June'], ['🗓️', 'Juli', 'July'], ['🗓️', 'August', 'August'],
    ['🗓️', 'September', 'September'], ['🗓️', 'Oktober', 'October'], ['🗓️', 'November', 'November'], ['🗓️', 'Dezember', 'December'], ['🌷', 'Frühling', 'spring'], ['☀️', 'Sommer', 'summer'], ['🍂', 'Herbst', 'autumn'], ['❄️', 'Winter', 'winter'],
  ], nurWort),
  en('k4-zahlen-en', '💯', 'Big numbers', 'Zahlen bis 100', [
    ['13', 'dreizehn', 'thirteen'], ['14', 'vierzehn', 'fourteen'], ['15', 'fünfzehn', 'fifteen'], ['16', 'sechzehn', 'sixteen'], ['17', 'siebzehn', 'seventeen'], ['18', 'achtzehn', 'eighteen'], ['19', 'neunzehn', 'nineteen'], ['20', 'zwanzig', 'twenty'],
    ['30', 'dreißig', 'thirty'], ['40', 'vierzig', 'forty'], ['50', 'fünfzig', 'fifty'], ['60', 'sechzig', 'sixty'], ['70', 'siebzig', 'seventy'], ['80', 'achtzig', 'eighty'], ['90', 'neunzig', 'ninety'], ['100', 'hundert', 'one hundred'],
  ]),
  en('k4-wetter-en', '⛅', 'Weather', 'Wetter', [
    ['☀️', 'sonnig', 'sunny'], ['🌧️', 'regnerisch', 'rainy'], ['☁️', 'bewölkt', 'cloudy'], ['🌬️', 'windig', 'windy'], ['🌨️', 'verschneit', 'snowy'], ['🥶', 'kalt', 'cold'], ['🥵', 'heiß', 'hot'],
    ['🌫️', 'neblig', 'foggy'], ['🌈', 'Regenbogen', 'rainbow'], ['⛈️', 'Gewitter', 'thunderstorm'],
  ], nurWort),
  en('k4-haus-en', '🏠', 'My house', 'Haus und Zimmer', [
    ['🏠', 'Haus', 'house'], ['🍳', 'Küche', 'kitchen'], ['🛁', 'Badezimmer', 'bathroom'], ['🛏️', 'Schlafzimmer', 'bedroom'], ['🛋️', 'Wohnzimmer', 'living room'], ['🌳', 'Garten', 'garden'], ['🚪', 'Tür', 'door'], ['🪟', 'Fenster', 'window'],
    ['🛏️', 'Bett', 'bed'], ['💡', 'Lampe', 'lamp'], ['🪑', 'Stuhl', 'chair'], ['🚽', 'Toilette', 'toilet'],
  ], nurWort),
  en('k4-hobbys-en', '⚽', 'Hobbies', 'Hobbys', [
    ['⚽', 'Fußball spielen', 'play football'], ['🏊', 'schwimmen', 'swim'], ['🏇', 'reiten', 'ride a horse'], ['💃', 'tanzen', 'dance'], ['🎤', 'singen', 'sing'], ['📖', 'lesen', 'read'], ['🎨', 'malen', 'paint'], ['🚴', 'Rad fahren', 'ride a bike'],
    ['🎸', 'Gitarre spielen', 'play the guitar'], ['🏃', 'laufen', 'run'], ['👩‍🍳', 'kochen', 'cook'], ['📺', 'fernsehen', 'watch TV'],
  ], nurWort),
  en('k4-stadt-en', '🏙️', 'In town', 'In der Stadt', [
    ['🚌', 'Bus', 'bus'], ['🚆', 'Zug', 'train'], ['🚲', 'Fahrrad', 'bike'], ['🚗', 'Auto', 'car'], ['✈️', 'Flugzeug', 'plane'], ['🚢', 'Schiff', 'ship'], ['🏫', 'Schule', 'school'], ['🏥', 'Krankenhaus', 'hospital'], ['⛪', 'Kirche', 'church'],
    ['🛒', 'Supermarkt', 'supermarket'], ['🌳', 'Park', 'park'], ['🚦', 'Ampel', 'traffic light'],
  ], nurWort),
  { id: 'k4-saetze-en', fach: 'englisch', silben: false, optionLang: 'en', emoji: '💬', title: 'Kurze Sätze', sub: 'Welches Wort fehlt?', tasks: saetze },
];

const tipp = 'Lass dir die Antworten vorlesen. Welches Wort kennst du schon?';
export default [...NEU.map(t => ({ ...t, tipp })), ...englisch3];
