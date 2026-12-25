// Wählt die Aufgaben einer Runde aus.
// - keine Aufgabe doppelt in einer Runde, keine zwei Fragen zum selben Text (gruppe)
// - zuletzt gesehene Aufgaben kommen erst wieder, wenn alle anderen dran waren
// - passend zur gewählten Stufe (1 Anfänger, 2 Fortgeschrittener, 3 Profi)
import { generators } from './generators.js';

const strip = s => String(s).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
export const taskKey = t => t.key || `${strip(t.prompt)}|${t.answer}`;

const HISTORY_MAX = 400;

function trimOptions(t, stufe) {
  const max = stufe === 1 ? 3 : 4;
  if (t.options.length <= max) return t;
  const others = t.options.filter(o => String(o) !== String(t.answer)).sort(() => Math.random() - 0.5);
  return { ...t, options: [t.answer, ...others.slice(0, max - 1)] };
}

export function pickTasks({ thema, n, stufe, history }) {
  const seen = history[thema.id] || [];
  const lastSeen = new Map(seen.map((k, i) => [k, i]));
  const chosen = [], keys = new Set(), groups = new Set();
  const take = t => {
    const k = taskKey(t);
    if (keys.has(k) || (t.gruppe && groups.has(t.gruppe))) return false;
    keys.add(k); if (t.gruppe) groups.add(t.gruppe);
    chosen.push(t); return true;
  };

  const gen = typeof thema.gen === 'function' ? thema.gen
    : thema.generator ? p => generators[thema.generator](p) : null;

  if (gen) {
    // Generator: so lange erzeugen, bis genug neue, verschiedene Aufgaben da sind
    const recent = new Set(seen.slice(-80));
    for (let tries = 0; chosen.length < n && tries < n * 60; tries++) {
      const t = gen({ ...(thema.params || {}), stufe });
      if (recent.has(taskKey(t)) && tries < n * 40) continue;
      take(t);
    }
  } else {
    // Feste Aufgaben: passende Stufe zuerst, bei Bedarf Nachbarstufen dazu
    const fits = t => !t.stufe || t.stufe === stufe;
    let pool = thema.tasks.filter(fits);
    if (pool.length < n) pool = pool.concat(thema.tasks.filter(t => !fits(t) && Math.abs(t.stufe - stufe) === 1));
    if (pool.length < n) pool = thema.tasks;
    // Nie gesehene zuerst (zufällig), dann die am längsten nicht gesehenen
    const order = pool
      .map(t => ({ t, r: lastSeen.has(taskKey(t)) ? lastSeen.get(taskKey(t)) : -1 - Math.random() * 1e6 }))
      .sort((a, b) => a.r - b.r)
      .map(x => x.t);
    for (const t of order) { if (chosen.length >= n) break; take(t); }
  }

  // Verlauf merken
  const newKeys = chosen.map(taskKey);
  history[thema.id] = seen.filter(k => !newKeys.includes(k)).concat(newKeys).slice(-HISTORY_MAX);
  return chosen.map(t => trimOptions({ optionLang: thema.optionLang, tipp: thema.tipp, ...t }, stufe));
}
