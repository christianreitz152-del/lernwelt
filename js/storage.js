// Speichert Fortschritt und Einstellungen lokal auf dem Tablet.
const KEY = 'lernwelt-v1';
const defaults = {
  stars: 0,
  topics: {},            // { themaId: { played: n, correct: n } }
  name: '',             // Name des Kindes, nur lokal gespeichert
  owned: [],            // IDs der gesammelten Squishies
  history: {},           // zuletzt gesehene Aufgaben je Thema (gegen Wiederholungen)
  settings: { klasse: 3, stufe: 2, fontScale: 1, readAloud: false, calm: false, showEasy: false, silben: 'deutsch', sounds: true, questionsPerRound: 10, voice: '', rate: 0.9, pitch: 1 },
};

export function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    return { ...defaults, ...raw, settings: { ...defaults.settings, ...(raw?.settings || {}) } };
  } catch { return structuredClone(defaults); }
}
export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* privater Modus */ }
}
