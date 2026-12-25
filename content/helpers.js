// Kleine Helfer für Inhalte und Generatoren.
export const rnd = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const sample = (a, n) => shuffle(a).slice(0, n);

// q(Frage, richtige Antwort, Antworten, [Vorlesetext], [Aussprache der Antworten], [Extras wie stufe/gruppe])
export const q = (prompt, answer, options, say, optionSay, extra = {}) => ({ prompt, answer, options, say, optionSay, ...extra });

// Stufe: 1 = Anfänger, 2 = Fortgeschrittener, 3 = Profi
export const STUFEN = { 1: 'Anfänger', 2: 'Fortgeschrittener', 3: 'Profi' };

// Feste Fragen aus einer Liste: [Frage, richtig, [falsch], Stufe, Tipp (optional)]
export const fragen = (rows, tipp) => rows.map(([frage, richtig, falsch, stufe, eigenerTipp]) =>
  q(frage, richtig, [richtig, ...falsch], frage.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, '').replace(/…$/, '...'), undefined,
    { stufe, ...(eigenerTipp || tipp ? { tipp: eigenerTipp || tipp } : {}) }));
