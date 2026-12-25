// Sachunterricht Klasse 3 (Lehrplan NRW).
// Format je Frage: [Frage, richtige Antwort, [falsche Antworten], Stufe (optional: 1, 2, 3)]
import { q } from '../helpers.js';

const make = rows => rows.map(([frage, richtig, falsch, stufe]) =>
  q(frage, richtig, [richtig, ...falsch], frage.replace(/…$/, '...'), undefined, stufe ? { stufe } : {}));

const wasser = make([
  ['Wenn Wasser sehr kalt wird, wird es zu …', 'Eis', ['Dampf', 'Sand'], 1],
  ['Wenn Wasser kocht, entsteht …', 'Wasserdampf', ['Eis', 'Schnee'], 1],
  ['Wie kommt das Wasser aus den Wolken auf die Erde?', 'als Regen', ['als Wind', 'als Blitz'], 1],
  ['Welcher Gegenstand schwimmt im Wasser?', 'ein Korken', ['ein Stein', 'ein Schlüssel'], 1],
  ['Was hilft beim Wassersparen?', 'Duschen statt Baden', ['Wasser laufen lassen', 'jeden Tag baden'], 1],
  ['Wofür brauchen wir Wasser nicht?', 'zum Lesen', ['zum Trinken', 'zum Waschen'], 1],
  ['Bei wie viel Grad gefriert Wasser?', '0 Grad', ['50 Grad', '100 Grad'], 2],
  ['Bei wie viel Grad kocht Wasser?', '100 Grad', ['0 Grad', '30 Grad'], 2],
  ['Wie nennt man Wasser in fester Form?', 'Eis', ['Dampf', 'Regen'], 2],
  ['Was passiert mit einer Pfütze, wenn die Sonne scheint?', 'Sie verdunstet.', ['Sie gefriert.', 'Sie wird größer.'], 2],
  ['Woraus entstehen Wolken?', 'aus Wasserdampf', ['aus Rauch', 'aus Staub'], 2],
  ['Welcher Gegenstand geht im Wasser unter?', 'eine Münze', ['ein Blatt', 'ein Holzstück'], 2],
  ['Wie nennt man den Weg des Wassers vom Meer in die Wolken und zurück?', 'Wasserkreislauf', ['Wasserfall', 'Wasserhahn'], 3],
  ['Was löst sich in Wasser auf?', 'Zucker', ['Sand', 'Kieselsteine'], 3],
  ['Woher kommt unser Leitungswasser meistens?', 'aus dem Grundwasser', ['aus dem Meer', 'aus dem Regenfass'], 3],
  ['Was macht eine Kläranlage?', 'Sie reinigt schmutziges Wasser.', ['Sie macht Regen.', 'Sie füllt Flaschen ab.'], 3],
  ['Warum schwimmt ein großes Schiff aus Metall?', 'Wegen seiner Form verdrängt es viel Wasser.', ['Metall ist leichter als Wasser.', 'Es hat einen Motor.'], 3],
]);

const pflanzen = make([
  ['Womit nimmt eine Pflanze Wasser aus der Erde auf?', 'mit den Wurzeln', ['mit den Blüten', 'mit den Blättern'], 1],
  ['Was braucht eine Pflanze zum Wachsen?', 'Licht, Wasser und Luft', ['nur Dunkelheit', 'Zucker und Salz'], 1],
  ['Welcher Baum hat Nadeln?', 'Tanne', ['Eiche', 'Apfelbaum'], 1],
  ['Was wächst an einem Apfelbaum?', 'Äpfel', ['Bananen', 'Kartoffeln'], 1],
  ['Welche Farbe haben die meisten Blätter im Sommer?', 'grün', ['blau', 'schwarz'], 1],
  ['Wann färben sich die Blätter bunt?', 'im Herbst', ['im Frühling', 'im Sommer'], 1],
  ['Welche Blume ist ein Frühblüher?', 'Schneeglöckchen', ['Sonnenblume', 'Rose'], 2],
  ['Aus einer Blüte wird später oft eine …', 'Frucht', ['Wurzel', 'Rinde'], 2],
  ['Welche Frucht wächst an der Eiche?', 'Eichel', ['Kastanie', 'Apfel'], 2],
  ['Wie heißt der dicke Teil eines Baumes?', 'Stamm', ['Blüte', 'Zweig'], 2],
  ['Welche Teile hat eine Blume?', 'Wurzel, Stängel, Blätter, Blüte', ['Kopf, Arme, Beine', 'Räder und Motor'], 2],
  ['Wer trägt den Blütenstaub von Blüte zu Blüte?', 'Bienen', ['Regenwürmer', 'Fische'], 2],
  ['Welcher Baum verliert im Winter seine Blätter nicht?', 'Fichte', ['Buche', 'Birke'], 2],
  ['Woran erkennt man das Alter eines gefällten Baumes?', 'an den Jahresringen', ['an der Farbe der Blätter', 'an der Höhe'], 3],
  ['Wie nennt man Pflanzen, die im Frühling aus einer Zwiebel wachsen?', 'Zwiebelpflanzen wie Tulpen', ['Kakteen', 'Moose'], 3],
  ['Was macht eine Pflanze mit Sonnenlicht?', 'Sie stellt daraus Nahrung her.', ['Sie speichert es in der Wurzel.', 'Sie wirft es zurück.'], 3],
  ['Welcher Teil der Kartoffelpflanze wird gegessen?', 'die Knolle', ['die Blüte', 'die Blätter'], 3],
]);

const wald = make([
  ['Welches Tier hält Winterschlaf?', 'Igel', ['Fuchs', 'Reh'], 1],
  ['Was frisst das Eichhörnchen gern?', 'Nüsse und Zapfen', ['Fleisch', 'Fisch'], 1],
  ['Welches Tier ist nachts aktiv?', 'Eule', ['Specht', 'Biene'], 1],
  ['Welches Tier klopft mit dem Schnabel an Bäume?', 'Specht', ['Eule', 'Amsel'], 1],
  ['Welches Tier hat ein Geweih?', 'Hirsch', ['Fuchs', 'Hase'], 1],
  ['Welche Farbe hat ein Fuchs meistens?', 'rotbraun', ['grün', 'blau'], 1],
  ['Wie viele Beine hat ein Insekt?', '6', ['4', '8'], 2],
  ['Welches Tier ist ein Insekt?', 'Ameise', ['Spinne', 'Schnecke'], 2],
  ['Ein junges Reh heißt …', 'Kitz', ['Fohlen', 'Ferkel'], 2],
  ['Wie nennt man die Wohnung des Fuchses?', 'Bau', ['Nest', 'Stall'], 2],
  ['Wie viele Beine hat eine Spinne?', '8', ['6', '4'], 2],
  ['Wie nennt man das Nest des Eichhörnchens?', 'Kobel', ['Bau', 'Höhle'], 2],
  ['Welches Waldtier ist ein Allesfresser?', 'Wildschwein', ['Reh', 'Hase'], 2],
  ['Ein junges Wildschwein heißt …', 'Frischling', ['Kitz', 'Welpe'], 3],
  ['Warum sammelt das Eichhörnchen im Herbst Nüsse?', 'als Vorrat für den Winter', ['zum Spielen', 'für seine Freunde'], 3],
  ['Was ist eine Nahrungskette?', 'Wer frisst wen in der Natur', ['eine Kette aus Nüssen', 'ein Schmuckstück'], 3],
  ['Welches Tier frisst Mäuse?', 'Eule', ['Reh', 'Eichhörnchen'], 3],
]);

const koerper = make([
  ['Womit siehst du?', 'mit den Augen', ['mit den Ohren', 'mit der Nase'], 1],
  ['Womit hörst du?', 'mit den Ohren', ['mit den Händen', 'mit den Augen'], 1],
  ['Was sollte man am meisten trinken?', 'Wasser', ['Limonade', 'Cola'], 1],
  ['Wovon sollte man am meisten essen?', 'Obst und Gemüse', ['Süßigkeiten', 'Chips'], 1],
  ['Wie oft am Tag putzt du die Zähne?', 'mindestens zweimal', ['einmal pro Woche', 'nie'], 1],
  ['Wie viele Finger hast du an beiden Händen?', '10', ['8', '12'], 1],
  ['Welches Organ pumpt das Blut durch den Körper?', 'das Herz', ['die Lunge', 'der Magen'], 2],
  ['Womit atmen wir?', 'mit der Lunge', ['mit dem Herz', 'mit dem Magen'], 2],
  ['Wie viele Sinne hat der Mensch?', '5', ['3', '7'], 2],
  ['Wie lange sollte man die Zähne putzen?', '2 bis 3 Minuten', ['10 Sekunden', '1 Stunde'], 2],
  ['Was schützt das Gehirn?', 'der Schädel', ['die Haare', 'die Ohren'], 2],
  ['Womit schmeckst du?', 'mit der Zunge', ['mit den Fingern', 'mit den Ohren'], 2],
  ['Wie viele Milchzähne hat ein Kind?', '20', ['10', '32'], 3],
  ['Wo wird das Essen verdaut?', 'im Magen und Darm', ['in der Lunge', 'im Herz'], 3],
  ['Was hält den Körper aufrecht?', 'das Skelett', ['die Haut', 'die Haare'], 3],
  ['Warum soll man sich vor dem Essen die Hände waschen?', 'damit keine Keime in den Mund kommen', ['damit die Hände warm werden', 'weil es Spaß macht'], 3],
  ['Welches Lebensmittel enthält viel Zucker?', 'Limonade', ['Gurke', 'Wasser'], 3],
]);

const verkehr = make([
  ['Die Ampel ist rot. Was machst du?', 'stehen bleiben', ['schnell laufen', 'über die Straße gehen'], 1],
  ['Die Ampel ist grün. Was machst du?', 'gehen', ['warten', 'umdrehen'], 1],
  ['Was trägst du beim Fahrradfahren auf dem Kopf?', 'einen Helm', ['eine Mütze', 'eine Krone'], 1],
  ['Wo gehst du sicher über die Straße?', 'am Zebrastreifen', ['zwischen parkenden Autos', 'in der Kurve'], 1],
  ['Bevor du über die Straße gehst, schaust du …', 'links, rechts, links', ['nur nach oben', 'gar nicht'], 1],
  ['Was muss ein verkehrssicheres Fahrrad haben?', 'Klingel, Licht und Bremsen', ['einen Korb', 'bunte Aufkleber'], 2],
  ['Welche Farbe hat der Rückstrahler hinten am Fahrrad?', 'rot', ['weiß', 'grün'], 2],
  ['Welche Farbe hat das Licht vorne am Fahrrad?', 'weiß', ['rot', 'blau'], 2],
  ['Was zeigt das rote achteckige Schild mit STOP?', 'Anhalten!', ['Vorfahrt', 'Radweg'], 2],
  ['Bevor du abbiegst, gibst du …', 'ein Handzeichen', ['Gas', 'einen Pfiff'], 2],
  ['Was ist im Dunkeln am besten zu sehen?', 'helle Kleidung mit Reflektoren', ['schwarze Kleidung', 'ein dunkelblauer Pulli'], 2],
  ['Bis zu welchem Alter müssen Kinder auf dem Gehweg Rad fahren?', 'bis 8 Jahre', ['bis 3 Jahre', 'bis 16 Jahre'], 3],
  ['Was bedeutet ein blaues rundes Schild mit Fahrrad?', 'Radweg', ['Fahrräder verboten', 'Fahrradladen'], 3],
  ['Was bedeutet ein dreieckiges Schild mit rotem Rand und der Spitze nach oben?', 'Achtung, Gefahr!', ['Parkplatz', 'Spielplatz'], 3],
  ['Wer hat an einer Kreuzung ohne Schilder Vorfahrt?', 'wer von rechts kommt', ['wer von links kommt', 'wer schneller ist'], 3],
  ['Was ist der tote Winkel?', 'ein Bereich, den der Fahrer nicht sieht', ['eine Kurve', 'ein kaputtes Schild'], 3],
]);

const orientierung = make([
  ['Wo geht die Sonne auf?', 'im Osten', ['im Westen', 'im Norden'], 1],
  ['Wo geht die Sonne unter?', 'im Westen', ['im Osten', 'im Süden'], 1],
  ['Womit misst man die Temperatur?', 'mit dem Thermometer', ['mit dem Lineal', 'mit der Waage'], 1],
  ['Was hilft dir, die Himmelsrichtung zu finden?', 'ein Kompass', ['eine Uhr', 'ein Löffel'], 1],
  ['Was brauchst du bei Regen?', 'einen Regenschirm', ['eine Sonnenbrille', 'einen Schlitten'], 1],
  ['Wie viele Jahreszeiten gibt es?', '4', ['2', '12'], 1],
  ['Auf einer Karte ist Norden meistens …', 'oben', ['unten', 'links'], 2],
  ['In welchem Bundesland liegt Köln?', 'Nordrhein-Westfalen', ['Bayern', 'Hamburg'], 2],
  ['Was zeigt eine Wetterkarte?', 'wie das Wetter wird', ['wo Straßen sind', 'wie alt Häuser sind'], 2],
  ['Wie heißen die vier Himmelsrichtungen?', 'Norden, Osten, Süden, Westen', ['oben, unten, links, rechts', 'vorne, hinten, innen, außen'], 2],
  ['Welcher Fluss fließt durch Köln und Düsseldorf?', 'der Rhein', ['die Elbe', 'die Donau'], 2],
  ['Was ist die Hauptstadt von Nordrhein-Westfalen?', 'Düsseldorf', ['Köln', 'Berlin'], 3],
  ['Was ist die Hauptstadt von Deutschland?', 'Berlin', ['München', 'Hamburg'], 3],
  ['Was bedeutet die Legende auf einer Karte?', 'Sie erklärt die Zeichen.', ['Sie ist eine Sage.', 'Sie zeigt das Wetter.'], 3],
  ['Wo steht die Sonne am Mittag?', 'im Süden', ['im Norden', 'im Osten'], 3],
  ['Was entsteht, wenn warme und kalte Luft aufeinandertreffen?', 'Wind und Wetter', ['Erdbeben', 'Sternschnuppen'], 3],
]);

const feuer = make([
  ['Welche Nummer rufst du bei einem Feuer an?', '112', ['110', '115'], 1],
  ['Was warnt im Haus vor Rauch?', 'der Rauchmelder', ['die Klingel', 'der Wecker'], 1],
  ['Wenn es brennt, solltest du …', 'den Raum verlassen und Hilfe holen', ['dich verstecken', 'weiterspielen'], 1],
  ['Wer kommt, wenn es brennt?', 'die Feuerwehr', ['der Postbote', 'die Müllabfuhr'], 1],
  ['Darfst du allein mit Streichhölzern spielen?', 'Nein', ['Ja', 'nur draußen'], 1],
  ['Was braucht ein Feuer zum Brennen?', 'Brennstoff, Luft und Hitze', ['nur Wasser', 'Sand und Steine'], 2],
  ['Womit kann man eine kleine Flamme ersticken?', 'mit einer Decke', ['mit Papier', 'mit Holz'], 2],
  ['Welche Nummer hat die Polizei?', '110', ['112', '911'], 2],
  ['Warum soll man bei Rauch auf dem Boden kriechen?', 'Unten ist weniger Rauch.', ['Es ist bequemer.', 'Dann wird man schneller müde.'], 2],
  ['Was sagst du am Notruftelefon zuerst?', 'wo es passiert ist', ['wie spät es ist', 'was es zu essen gibt'], 2],
  ['Warum darf man brennendes Fett nicht mit Wasser löschen?', 'Es gibt eine Stichflamme.', ['Das Wasser wird zu kalt.', 'Das Fett wird nass.'], 3],
  ['Was sind die W-Fragen beim Notruf?', 'Wo? Was? Wie viele? Welche Verletzungen? Warten!', ['Wer? Wann? Warum?', 'Wie? Wohin? Wie lange?'], 3],
  ['Wo hängt ein Rauchmelder am besten?', 'an der Zimmerdecke', ['auf dem Boden', 'im Kühlschrank'], 3],
  ['Was ist ein Feuerlöscher?', 'ein Gerät zum Löschen kleiner Brände', ['eine Taschenlampe', 'ein Feuerwehrauto'], 3],
  ['Warum soll man bei einem Brand nicht den Aufzug nehmen?', 'Er kann stecken bleiben.', ['Er ist zu langsam.', 'Er ist zu voll.'], 3],
]);

// Notruf-Nummern deutlich vorlesen
feuer.forEach(t => { if (t.options.includes('112') || t.options.includes('110')) t.optionSay = { '112': 'eins eins zwei', '110': 'eins eins null', '115': 'eins eins fünf', '911': 'neun eins eins' }; });

export default [
  { id: 'wasser', fach: 'sach', emoji: '💧', title: 'Wasser', sub: 'Natur und Leben', tasks: wasser },
  { id: 'pflanzen', fach: 'sach', emoji: '🌻', title: 'Pflanzen', sub: 'Teile und Wachstum', tasks: pflanzen },
  { id: 'wald', fach: 'sach', emoji: '🦊', title: 'Tiere im Wald', sub: 'Lebensräume', tasks: wald },
  { id: 'koerper', fach: 'sach', emoji: '🫀', title: 'Körper & Ernährung', sub: 'Gesund leben', tasks: koerper },
  { id: 'verkehr', fach: 'sach', emoji: '🚲', title: 'Fahrrad & Verkehr', sub: 'Sicher unterwegs', tasks: verkehr },
  { id: 'orientierung', fach: 'sach', emoji: '🧭', title: 'Wetter & Himmelsrichtungen', sub: 'Raum und Umwelt', tasks: orientierung },
  { id: 'feuer', fach: 'sach', emoji: '🔥', title: 'Feuer & Notruf', sub: 'Brandschutz', tasks: feuer },
];
