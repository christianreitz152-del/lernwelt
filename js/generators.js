// Aufgaben-Generatoren: erzeugen unendlich viele Aufgaben nach Regeln.
const rnd = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function distractors(answer, count, spread = 3, min = 0) {
  const set = new Set([answer]);
  let guard = 0;
  while (set.size < count + 1 && guard++ < 100) {
    const d = answer + rnd(-spread, spread);
    if (d >= min) set.add(d);
  }
  return [...set];
}

const clockSvg = (h, m) => {
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  const hand = (a, len, w) => `<line x1="50" y1="50" x2="${50 + len * Math.sin(a * Math.PI / 180)}" y2="${50 - len * Math.cos(a * Math.PI / 180)}" stroke="#2d2a32" stroke-width="${w}" stroke-linecap="round"/>`;
  const nums = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * 30 * Math.PI / 180; return `<text x="${50 + 38 * Math.sin(a)}" y="${54 + 38 * -Math.cos(a)}" font-size="9" text-anchor="middle">${i + 1}</text>`; }).join('');
  return `<svg viewBox="0 0 100 100" width="200" height="200"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#6c5ce7" stroke-width="4"/>${nums}${hand(ha, 24, 4)}${hand(ma, 36, 2.5)}<circle cx="50" cy="50" r="3"/></svg>`;
};

export const generators = {
  plus({ max = 20 }) {
    const a = rnd(0, max), b = rnd(0, max - a);
    return { prompt: `${a} + ${b} = ?`, say: `${a} plus ${b}`, answer: a + b, options: distractors(a + b, 3) };
  },
  minus({ max = 20 }) {
    const a = rnd(0, max), b = rnd(0, a);
    return { prompt: `${a} − ${b} = ?`, say: `${a} minus ${b}`, answer: a - b, options: distractors(a - b, 3) };
  },
  // Zehnerzahl + Einer bzw. Zehner (z. B. 40 + 7, 30 + 20) – ohne Zehnerübergang
  plusZehner({ max = 100 }) {
    const a = rnd(1, max / 10 - 1) * 10;
    const b = Math.random() < 0.5 ? rnd(1, 9) : rnd(1, (max - a) / 10) * 10;
    return { prompt: `${a} + ${b} = ?`, say: `${a} plus ${b}`, answer: a + b, options: distractors(a + b, 3, b < 10 ? 3 : 10) };
  },
  mal({ tables = [2, 5, 10] }) {
    const a = tables[rnd(0, tables.length - 1)], b = rnd(1, 10);
    return { prompt: `${b} · ${a} = ?`, say: `${b} mal ${a}`, answer: a * b, options: distractors(a * b, 3, a, 0) };
  },
  uhr() {
    const fmt = (h, m) => `${h}:${m === 0 ? '00' : '30'} Uhr`;
    const h = rnd(1, 12), m = Math.random() < 0.5 ? 0 : 30;
    const set = new Set([fmt(h, m)]);
    while (set.size < 3) set.add(fmt(rnd(1, 12), Math.random() < 0.5 ? 0 : 30));
    return { prompt: clockSvg(h, m), say: 'Wie spät ist es?', answer: fmt(h, m), options: [...set] };
  },
};
