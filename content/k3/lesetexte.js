// Lesetexte Klasse 3, nach Stufe sortiert.
// Jeder Text hat mehrere Fragen. In einer Runde kommt pro Text höchstens eine Frage dran.
// Format: [Text, [[Frage, richtige Antwort, [falsche Antworten]], ...]]

export const anfaenger = [
  ['Tim hat einen roten Ball. Er spielt mit seinem Freund Ole im Garten.', [
    ['Welche Farbe hat der Ball?', 'rot', ['blau', 'grün']],
    ['Wo spielen die Jungen?', 'im Garten', ['in der Schule', 'im Wald']]]],
  ['Die Katze Mimi schläft gern auf dem Sofa. Am liebsten frisst sie Fisch.', [
    ['Wo schläft Mimi gern?', 'auf dem Sofa', ['im Bett', 'im Keller']],
    ['Was frisst Mimi am liebsten?', 'Fisch', ['Käse', 'Möhren']]]],
  ['Lara hat heute Geburtstag. Sie wird neun Jahre alt. Es gibt Erdbeerkuchen.', [
    ['Wie alt wird Lara?', 'neun Jahre', ['acht Jahre', 'zehn Jahre']],
    ['Welchen Kuchen gibt es?', 'Erdbeerkuchen', ['Apfelkuchen', 'Schokokuchen']]]],
  ['Opa hat einen kleinen Garten. Dort wachsen Tomaten und Gurken.', [
    ['Wer hat einen Garten?', 'Opa', ['Oma', 'Papa']],
    ['Was wächst im Garten?', 'Tomaten und Gurken', ['Äpfel und Birnen', 'Rosen und Tulpen']]]],
  ['Es regnet. Mia zieht ihre gelben Gummistiefel an und springt in die Pfützen.', [
    ['Wie ist das Wetter?', 'Es regnet.', ['Die Sonne scheint.', 'Es schneit.']],
    ['Welche Farbe haben die Gummistiefel?', 'gelb', ['rot', 'blau']]]],
  ['Ben fährt mit dem Bus zur Schule. Die Fahrt dauert zehn Minuten.', [
    ['Womit fährt Ben zur Schule?', 'mit dem Bus', ['mit dem Fahrrad', 'mit dem Auto']],
    ['Wie lange dauert die Fahrt?', 'zehn Minuten', ['eine Stunde', 'zwei Minuten']]]],
  ['Im Zoo sieht Emma einen Elefanten. Er hat einen langen Rüssel und große Ohren.', [
    ['Wo ist Emma?', 'im Zoo', ['im Kino', 'auf dem Markt']],
    ['Welches Tier sieht Emma?', 'einen Elefanten', ['einen Löwen', 'eine Giraffe']]]],
  ['Paul hat einen Hamster. Er heißt Krümel und wohnt in einem großen Käfig.', [
    ['Welches Tier hat Paul?', 'einen Hamster', ['einen Hund', 'einen Vogel']],
    ['Wie heißt das Tier?', 'Krümel', ['Paul', 'Flocke']]]],
  ['Am Sonntag backt Mama Waffeln. Die ganze Familie isst sie mit Puderzucker.', [
    ['Was backt Mama?', 'Waffeln', ['Pizza', 'Brot']],
    ['Wann backt Mama?', 'am Sonntag', ['am Montag', 'am Freitag']]]],
  ['Lina malt ein Bild. Darauf sind ein Haus, ein Baum und eine Sonne.', [
    ['Was macht Lina?', 'Sie malt ein Bild.', ['Sie liest ein Buch.', 'Sie spielt Fußball.']],
    ['Was ist nicht auf dem Bild?', 'ein Auto', ['ein Haus', 'eine Sonne']]]],
  ['Im Winter baut Noah einen Schneemann. Er bekommt einen Hut und einen Schal.', [
    ['Was baut Noah?', 'einen Schneemann', ['eine Sandburg', 'ein Baumhaus']],
    ['Was bekommt der Schneemann?', 'einen Hut und einen Schal', ['eine Brille', 'Schuhe']]]],
  ['Sofia geht mit ihrem Hund Bello spazieren. Bello bellt laut, als er eine Katze sieht.', [
    ['Wie heißt der Hund?', 'Bello', ['Sofia', 'Rex']],
    ['Warum bellt Bello?', 'Er sieht eine Katze.', ['Er hat Hunger.', 'Er ist müde.']]]],
  ['Leon trinkt jeden Morgen eine Tasse Kakao. Dazu isst er ein Brötchen mit Honig.', [
    ['Was trinkt Leon morgens?', 'Kakao', ['Tee', 'Saft']],
    ['Was ist auf dem Brötchen?', 'Honig', ['Käse', 'Wurst']]]],
  ['Die Klasse 3b macht einen Ausflug in den Wald. Dort finden die Kinder viele Pilze.', [
    ['Wohin geht die Klasse?', 'in den Wald', ['ins Schwimmbad', 'in den Zoo']],
    ['Was finden die Kinder?', 'Pilze', ['Muscheln', 'Steine']]]],
  ['Hannah hat eine kleine Schwester. Sie heißt Ella und ist zwei Jahre alt.', [
    ['Wie heißt die Schwester?', 'Ella', ['Hannah', 'Mia']],
    ['Wie alt ist Ella?', 'zwei Jahre', ['fünf Jahre', 'neun Jahre']]]],
  ['Am Strand baut Elias eine große Sandburg. Plötzlich kommt eine Welle.', [
    ['Wo ist Elias?', 'am Strand', ['im Garten', 'im Wald']],
    ['Was kommt plötzlich?', 'eine Welle', ['ein Hund', 'ein Schiff']]]],
];

export const fortgeschritten = [
  ['Am Samstag geht Tom mit Papa auf den Markt. Sie kaufen Äpfel, Möhren und Käse. Tom darf das Geld bezahlen. Die Marktfrau schenkt ihm eine Birne.', [
    ['An welchem Tag gehen sie auf den Markt?', 'am Samstag', ['am Sonntag', 'am Mittwoch']],
    ['Was schenkt die Marktfrau Tom?', 'eine Birne', ['einen Apfel', 'eine Möhre']],
    ['Was kaufen sie nicht?', 'Brot', ['Äpfel', 'Käse']]]],
  ['In der Nacht hat es viel geschneit. Mia zieht ihre dicke Jacke, die Mütze und die Handschuhe an. Mit ihrem Bruder Ali baut sie einen großen Schneemann. Er bekommt eine Möhre als Nase.', [
    ['Was ist in der Nacht passiert?', 'Es hat geschneit.', ['Es hat geregnet.', 'Es war ein Gewitter.']],
    ['Wer hilft Mia beim Schneemann?', 'ihr Bruder Ali', ['ihre Mama', 'ihre Freundin']],
    ['Was ist die Nase des Schneemanns?', 'eine Möhre', ['ein Stein', 'ein Knopf']]]],
  ['Im Herbst sucht der Igel viel Futter. Er frisst Käfer, Würmer und Schnecken. Dann baut er sich ein Nest aus Blättern. Dort hält er Winterschlaf, bis es im Frühling wieder warm wird.', [
    ['Was frisst der Igel?', 'Käfer, Würmer und Schnecken', ['Gras und Heu', 'Nüsse und Kekse']],
    ['Woraus baut der Igel sein Nest?', 'aus Blättern', ['aus Steinen', 'aus Sand']],
    ['Wann wacht der Igel wieder auf?', 'im Frühling', ['im Herbst', 'im Winter']]]],
  ['Emma geht jeden Dienstag in die Bücherei. Sie leiht sich gern Bücher über Pferde aus. Ein Buch darf sie drei Wochen behalten. Zu Hause liest sie ihrer kleinen Schwester daraus vor.', [
    ['Wann geht Emma in die Bücherei?', 'jeden Dienstag', ['jeden Freitag', 'jeden Sonntag']],
    ['Wie lange darf sie ein Buch behalten?', 'drei Wochen', ['drei Tage', 'ein Jahr']],
    ['Wem liest Emma vor?', 'ihrer kleinen Schwester', ['ihrem Opa', 'ihrem Hund']]]],
  ['Jonas hat heute Geburtstag und wird neun. Fünf Kinder kommen zu seiner Feier. Sie spielen Topfschlagen und Sackhüpfen. Am meisten freut sich Jonas über ein neues Fahrrad.', [
    ['Wie viele Kinder kommen zur Feier?', 'fünf', ['drei', 'zehn']],
    ['Welches Spiel spielen sie?', 'Sackhüpfen', ['Fußball', 'Verstecken']],
    ['Worüber freut sich Jonas am meisten?', 'über ein Fahrrad', ['über ein Buch', 'über den Kuchen']]]],
  ['Lea und ihr Hund Bruno gehen jeden Morgen in den Park. Bruno hat braunes Fell und eine weiße Pfote. Er spielt am liebsten mit seinem Stock. Nach dem Spaziergang trinkt er eine ganze Schüssel Wasser.', [
    ['Welche Farbe hat Brunos Fell?', 'braun', ['schwarz', 'weiß']],
    ['Womit spielt Bruno am liebsten?', 'mit seinem Stock', ['mit einem Ball', 'mit einer Katze']],
    ['Was macht Bruno nach dem Spaziergang?', 'Er trinkt Wasser.', ['Er schläft sofort.', 'Er frisst Kuchen.']]]],
  ['Die Feuerwehr kommt in die Schule. Die Kinder dürfen in das große rote Auto steigen. Ein Feuerwehrmann zeigt, wie man einen Schlauch hält. Zum Schluss dürfen alle einmal die Sirene anmachen.', [
    ['Wer kommt in die Schule?', 'die Feuerwehr', ['die Polizei', 'der Zahnarzt']],
    ['Was zeigt der Feuerwehrmann?', 'wie man einen Schlauch hält', ['wie man kocht', 'wie man Rad fährt']],
    ['Was dürfen die Kinder zum Schluss machen?', 'die Sirene anmachen', ['das Auto fahren', 'ein Feuer machen']]]],
  ['Paul pflanzt mit Oma Sonnenblumenkerne in einen Topf. Jeden Tag gießt er die Erde. Nach einer Woche sieht er kleine grüne Spitzen. Im Sommer ist die Sonnenblume größer als Paul.', [
    ['Was pflanzt Paul?', 'Sonnenblumenkerne', ['Tomaten', 'Kartoffeln']],
    ['Was macht Paul jeden Tag?', 'Er gießt die Erde.', ['Er schneidet die Blätter.', 'Er düngt den Rasen.']],
    ['Wie groß ist die Blume im Sommer?', 'größer als Paul', ['so klein wie eine Maus', 'so groß wie ein Haus']]]],
  ['Im Schwimmbad will Mila zum ersten Mal vom Dreimeterbrett springen. Sie hat ein bisschen Angst. Ihr Bruder wartet unten im Wasser. Mila zählt bis drei und springt.', [
    ['Wo ist Mila?', 'im Schwimmbad', ['am See', 'im Garten']],
    ['Wie fühlt sich Mila vorher?', 'Sie hat ein bisschen Angst.', ['Sie ist wütend.', 'Sie ist müde.']],
    ['Wer wartet im Wasser?', 'ihr Bruder', ['ihre Mama', 'ihr Lehrer']]]],
  ['Auf dem Bauernhof von Onkel Karl leben Kühe, Schweine und Hühner. Jeden Morgen holt Karl die Eier aus dem Stall. Die Kühe gibt er Heu. Die Schweine wälzen sich gern im Schlamm.', [
    ['Wer hat den Bauernhof?', 'Onkel Karl', ['Tante Ute', 'Opa Hans']],
    ['Was holt Karl jeden Morgen?', 'die Eier', ['die Milch', 'die Post']],
    ['Was machen die Schweine gern?', 'sich im Schlamm wälzen', ['schwimmen', 'Heu fressen']]]],
  ['Sara hat ihren Turnbeutel vergessen. In der Pause ruft sie ihre Mama an. Mama bringt den Beutel zur Schule. So kann Sara doch beim Sport mitmachen.', [
    ['Was hat Sara vergessen?', 'ihren Turnbeutel', ['ihr Pausenbrot', 'ihre Hausaufgaben']],
    ['Wen ruft Sara an?', 'ihre Mama', ['ihren Opa', 'ihre Freundin']],
    ['Warum ist Sara am Ende froh?', 'Sie kann beim Sport mitmachen.', ['Sie hat frei.', 'Sie bekommt ein Eis.']]]],
  ['Am Abend schaut Finn aus dem Fenster. Der Himmel ist dunkel und voller Sterne. Plötzlich sieht er eine Sternschnuppe. Schnell wünscht er sich etwas, aber er verrät es niemandem.', [
    ['Wann schaut Finn aus dem Fenster?', 'am Abend', ['am Morgen', 'am Mittag']],
    ['Was sieht Finn plötzlich?', 'eine Sternschnuppe', ['ein Flugzeug', 'einen Vogel']],
    ['Was macht Finn mit seinem Wunsch?', 'Er verrät ihn niemandem.', ['Er erzählt ihn allen.', 'Er schreibt ihn auf.']]]],
  ['Die Kinder der Klasse 3a sammeln Müll auf dem Schulhof. Sie finden Papier, Flaschen und Bonbonpapier. Alles kommt in die richtige Tonne. Danach sieht der Schulhof viel schöner aus.', [
    ['Was sammeln die Kinder?', 'Müll', ['Blätter', 'Steine']],
    ['Wo sammeln sie?', 'auf dem Schulhof', ['im Wald', 'am Strand']],
    ['Wie sieht der Schulhof danach aus?', 'viel schöner', ['schmutziger', 'genauso']]]],
  ['Nele bekommt einen Brief von ihrer Brieffreundin aus Spanien. Darin liegt ein Foto vom Meer. Die Freundin schreibt, dass es dort sehr warm ist. Nele schreibt sofort zurück.', [
    ['Woher kommt der Brief?', 'aus Spanien', ['aus Italien', 'aus Berlin']],
    ['Was liegt im Brief?', 'ein Foto vom Meer', ['ein Bonbon', 'eine Postkarte vom Berg']],
    ['Was macht Nele danach?', 'Sie schreibt zurück.', ['Sie wirft den Brief weg.', 'Sie fährt nach Spanien.']]]],
  ['Luis übt jeden Tag Gitarre. Zuerst konnte er nur einen Ton spielen. Jetzt kann er schon ein ganzes Lied. Am Freitag spielt er es seiner Klasse vor.', [
    ['Welches Instrument spielt Luis?', 'Gitarre', ['Klavier', 'Flöte']],
    ['Was konnte er zuerst?', 'nur einen Ton', ['schon zehn Lieder', 'gar nichts']],
    ['Wann spielt er der Klasse vor?', 'am Freitag', ['am Montag', 'heute']]]],
];

export const profi = [
  ['Seit Tagen beobachtet Ida ein Vogelnest im Kirschbaum vor ihrem Fenster. Zuerst lagen drei hellblaue Eier darin. Heute Morgen hört sie leises Piepen. Die Vogeleltern fliegen ständig hin und her und bringen Würmer. Ida hält Abstand, damit sie die Vögel nicht stört. Sie malt jeden Tag ein Bild in ihr Tagebuch.', [
    ['Wie viele Eier lagen im Nest?', 'drei', ['zwei', 'fünf']],
    ['Was bedeutet das leise Piepen?', 'Die Küken sind geschlüpft.', ['Die Eier sind kaputt.', 'Eine Katze ist da.']],
    ['Warum hält Ida Abstand?', 'Damit sie die Vögel nicht stört.', ['Weil sie Angst hat.', 'Weil es regnet.']]]],
  ['Am Montag sollte die Klasse eigentlich Mathe schreiben. Doch als die Kinder ankamen, war die Schule dunkel. In der Nacht war der Strom ausgefallen. Frau Berg las mit den Kindern stattdessen im Schulgarten ein Buch vor. Die Mathearbeit wurde auf Donnerstag verschoben. Viele Kinder waren erleichtert.', [
    ['Was war in der Nacht passiert?', 'Der Strom war ausgefallen.', ['Es hatte gebrannt.', 'Es hatte geschneit.']],
    ['Wann wird die Mathearbeit geschrieben?', 'am Donnerstag', ['am Montag', 'nie']],
    ['Warum waren viele Kinder erleichtert?', 'Sie hatten mehr Zeit zum Üben.', ['Sie hatten Ferien.', 'Sie durften nach Hause.']]]],
  ['Malik wollte seiner Mutter zum Muttertag einen Kuchen backen. Er stand früh auf und suchte das Rezept heraus. Leider hatte er den Zucker vergessen. Der Kuchen schmeckte ziemlich komisch. Seine Mutter lachte und sagte, dass das Geschenk trotzdem das schönste war. Am Nachmittag backten sie zusammen einen neuen.', [
    ['Warum schmeckte der Kuchen komisch?', 'Malik hatte den Zucker vergessen.', ['Er war verbrannt.', 'Er hatte zu viel Salz.']],
    ['Wie reagierte die Mutter?', 'Sie lachte und freute sich trotzdem.', ['Sie war sauer.', 'Sie weinte.']],
    ['Was passierte am Nachmittag?', 'Sie backten zusammen einen neuen Kuchen.', ['Sie gingen ins Café.', 'Malik ging schlafen.']]]],
  ['Beim Fußballspiel stand es kurz vor Schluss 2 zu 2. Lotta stand im Tor ihrer Mannschaft. Der Gegner bekam einen Elfmeter. Lotta sprang in die linke Ecke und hielt den Ball. Kurz danach pfiff der Schiedsrichter ab. Ihre Mitspielerinnen trugen sie auf den Schultern.', [
    ['Wie stand das Spiel kurz vor Schluss?', '2 zu 2', ['1 zu 0', '3 zu 1']],
    ['Welche Aufgabe hatte Lotta?', 'Sie war Torwartin.', ['Sie war Schiedsrichterin.', 'Sie war Stürmerin.']],
    ['Wie ging das Spiel aus?', 'unentschieden', ['Lottas Mannschaft gewann 3 zu 2.', 'Lottas Mannschaft verlor.']]]],
  ['In den Ferien fuhr Tarek mit seinen Eltern an die Nordsee. Bei Ebbe liefen sie barfuß durch das Watt. Dort entdeckten sie Krebse, Muscheln und kleine Würmer. Ein Wattführer erklärte, dass das Wasser bald zurückkommt. Deshalb gingen alle rechtzeitig zum Strand zurück. Abends aßen sie Fischbrötchen am Hafen.', [
    ['Wohin fuhr Tarek in den Ferien?', 'an die Nordsee', ['in die Berge', 'nach Spanien']],
    ['Was bedeutet Ebbe?', 'Das Wasser ist weg.', ['Es gibt hohe Wellen.', 'Es regnet stark.']],
    ['Warum gingen alle rechtzeitig zurück?', 'Weil das Wasser bald zurückkam.', ['Weil es dunkel wurde.', 'Weil sie Hunger hatten.']]]],
  ['Clara hatte Angst vor dem ersten Schultag in der neuen Schule. Sie kannte dort niemanden. In der Pause stand sie allein am Zaun. Dann kam ein Mädchen mit roten Zöpfen und fragte, ob sie mitspielen wolle. Sie hieß Jule. Nach einer Woche waren die beiden beste Freundinnen.', [
    ['Warum hatte Clara Angst?', 'Sie kannte niemanden.', ['Sie hatte keine Schultasche.', 'Sie konnte nicht lesen.']],
    ['Wer sprach Clara an?', 'ein Mädchen mit roten Zöpfen', ['die Lehrerin', 'ein Junge mit Brille']],
    ['Wie endet die Geschichte?', 'Clara und Jule werden Freundinnen.', ['Clara wechselt die Schule.', 'Clara bleibt allein.']]]],
  ['Herr Yilmaz ist Bäcker. Sein Wecker klingelt jede Nacht um drei Uhr. Wenn andere noch schlafen, knetet er schon den Teig für Brötchen und Brot. Um sechs Uhr öffnet er seinen Laden. Die ersten Kunden sind meistens Bauarbeiter. Am Mittag geht Herr Yilmaz schlafen.', [
    ['Wann klingelt der Wecker?', 'um drei Uhr nachts', ['um sieben Uhr', 'um Mitternacht']],
    ['Wer sind meistens die ersten Kunden?', 'Bauarbeiter', ['Schulkinder', 'Lehrer']],
    ['Warum geht Herr Yilmaz mittags schlafen?', 'Weil er so früh aufsteht.', ['Weil er krank ist.', 'Weil der Laden zu ist.']]]],
  ['Auf dem Weg nach Hause fand Anton eine Geldbörse auf dem Gehweg. Darin waren zwanzig Euro und ein Ausweis. Anton überlegte kurz, ob er das Geld behalten sollte. Dann brachte er die Geldbörse zur Polizei. Eine Woche später kam ein Brief. Die Besitzerin bedankte sich und schenkte ihm Kinokarten.', [
    ['Was war in der Geldbörse?', 'zwanzig Euro und ein Ausweis', ['nur Fotos', 'ein Schlüssel']],
    ['Was machte Anton mit der Geldbörse?', 'Er brachte sie zur Polizei.', ['Er behielt sie.', 'Er warf sie weg.']],
    ['Was zeigt die Geschichte über Anton?', 'Er ist ehrlich.', ['Er ist faul.', 'Er ist ängstlich.']]]],
  ['Die Klasse plante ein Sommerfest. Jedes Kind sollte etwas mitbringen. Ole brachte Muffins, Aylin Saft und Max seine Musikbox. Kurz vor dem Fest zogen dunkle Wolken auf. Schnell trugen alle Tische in die Turnhalle. Dort tanzten sie bis zum Abend, während draußen der Regen prasselte.', [
    ['Was brachte Max mit?', 'seine Musikbox', ['Muffins', 'Saft']],
    ['Warum wurde das Fest in die Turnhalle verlegt?', 'Weil es regnen würde.', ['Weil es zu heiß war.', 'Weil der Hof zu klein war.']],
    ['Wie war das Fest am Ende?', 'Es war trotzdem schön.', ['Es fiel aus.', 'Alle gingen früh nach Hause.']]]],
  ['Ein Maulwurf lebt fast immer unter der Erde. Er gräbt lange Gänge mit seinen breiten Vorderpfoten. Sehen kann er nur sehr schlecht, aber er riecht und fühlt sehr gut. Er frisst vor allem Regenwürmer und Insekten. Die Erdhaufen auf der Wiese zeigen, wo er gegraben hat. Im Winter gräbt er tiefer, wo es wärmer ist.', [
    ['Womit gräbt der Maulwurf?', 'mit seinen Vorderpfoten', ['mit seiner Nase', 'mit seinen Zähnen']],
    ['Was kann der Maulwurf schlecht?', 'sehen', ['riechen', 'graben']],
    ['Woran erkennt man, dass ein Maulwurf da ist?', 'an Erdhaufen auf der Wiese', ['an Federn', 'an Spuren im Schnee']]]],
  ['Fatima wünschte sich seit Langem ein Haustier. Ihre Eltern sagten, dass ein Tier viel Arbeit macht. Deshalb kümmerte sie sich zwei Wochen lang um den Hund der Nachbarin. Sie ging jeden Tag mit ihm raus, auch bei Regen. Danach waren die Eltern überzeugt. Im Tierheim suchten sie gemeinsam eine kleine Katze aus.', [
    ['Warum kümmerte sich Fatima um den Nachbarhund?', 'Um zu zeigen, dass sie zuverlässig ist.', ['Weil sie Geld wollte.', 'Weil der Hund krank war.']],
    ['Welches Tier bekam Fatima am Ende?', 'eine Katze', ['einen Hund', 'einen Hamster']],
    ['Wo holten sie das Tier?', 'im Tierheim', ['im Zoo', 'beim Bauern']]]],
  ['Im Museum stand ein riesiges Dinosaurierskelett. Es war so lang wie zwei Busse. Der Museumsführer erzählte, dass dieser Dinosaurier nur Pflanzen gefressen hat. Mit seinem langen Hals erreichte er die Blätter hoher Bäume. Die Kinder durften einen echten Zahn anfassen. Er war so groß wie eine Banane.', [
    ['Wie lang war das Skelett?', 'so lang wie zwei Busse', ['so lang wie ein Fahrrad', 'so lang wie ein Haus hoch']],
    ['Was fraß dieser Dinosaurier?', 'Pflanzen', ['Fleisch', 'Fische']],
    ['Wozu brauchte er den langen Hals?', 'um an hohe Blätter zu kommen', ['um schneller zu laufen', 'um zu schwimmen']]]],
];
