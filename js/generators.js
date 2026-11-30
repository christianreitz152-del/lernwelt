// Aufgaben-Generatoren: erzeugen unendlich viele Aufgaben nach Regeln.
const rnd = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pickOne = a => a[rnd(0, a.length - 1)];

function distractors(answer, count, spread = 3, min = 0) {
  const set = new Set([answer]);
  let guard = 0;
  while (set.size < count + 1 && guard++ < 200) {
    const d = answer + rnd(-spread, spread);
    if (d >= min) set.add(d);
  }
  return [...set];
}
// Typische Rechenfehler als falsche Antworten (z. B. um 10 oder 100 daneben)
function smartDistractors(answer, steps = [1, 10], min = 0) {
  const set = new Set([answer]);
  const cand = steps.flatMap(s => [answer + s, answer - s]).filter(x => x >= min);
  while (set.size < 4 && cand.length) set.add(cand.splice(rnd(0, cand.length - 1), 1)[0]);
  while (set.size < 4) set.add(answer + rnd(2, 9));
  return [...set];
}

// Füllt Antwortmöglichkeiten auf 4 verschiedene auf
function pad(list, make) {
  const set = new Set(list);
  let guard = 0;
  while (set.size < 4 && guard++ < 100) set.add(make());
  return [...set].slice(0, 4);
}

const clockSvg = (h, m) => {
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  const hand = (a, len, w) => `<line x1="50" y1="50" x2="${50 + len * Math.sin(a * Math.PI / 180)}" y2="${50 - len * Math.cos(a * Math.PI / 180)}" stroke="#2d2a32" stroke-width="${w}" stroke-linecap="round"/>`;
  const ticks = Array.from({ length: 60 }, (_, i) => { const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 44 : 41; return `<line x1="${50 + r1 * Math.sin(a)}" y1="${50 - r1 * Math.cos(a)}" x2="${50 + 46 * Math.sin(a)}" y2="${50 - 46 * Math.cos(a)}" stroke="#999" stroke-width="${i % 5 ? .6 : 1.4}"/>`; }).join('');
  const nums = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * 30 * Math.PI / 180; return `<text x="${50 + 34 * Math.sin(a)}" y="${53.5 + 34 * -Math.cos(a)}" font-size="9" text-anchor="middle">${i + 1}</text>`; }).join('');
  return `<svg viewBox="0 0 100 100" width="220" height="220"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#6c5ce7" stroke-width="3"/>${ticks}${nums}${hand(ha, 22, 4)}${hand(ma, 36, 2.5)}<circle cx="50" cy="50" r="3"/></svg>`;
};
const fmtTime = (h, m) => `${h}:${String(m).padStart(2, '0')} Uhr`;
const sayTime = (h, m) => m === 0 ? `${h} Uhr` : `${h} Uhr ${m}`;

const euro = c => (c % 100 === 0 ? `${c / 100} €` : `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')} €`);
const sayEuro = c => c < 100 ? `${c} Cent` : `${Math.floor(c / 100)} Euro${c % 100 ? ' ' + (c % 100) : ''}`;

export const generators = {
  // --- Aufwärmen ---
  plus({ max = 20 }) {
    const a = rnd(0, max), b = rnd(0, max - a);
    return { prompt: `${a} + ${b} = ?`, say: `${a} plus ${b}`, answer: a + b, options: distractors(a + b, 3) };
  },
  minus({ max = 20 }) {
    const a = rnd(0, max), b = rnd(0, a);
    return { prompt: `${a} − ${b} = ?`, say: `${a} minus ${b}`, answer: a - b, options: distractors(a - b, 3) };
  },

  // --- Klasse 3 ---
  // Plus und Minus bis 100 MIT Zehnerübergang (z. B. 47 + 26, 83 − 38)
  plusMinus100() {
    if (Math.random() < 0.5) {
      let a, b; do { a = rnd(11, 79); b = rnd(11, 99 - a); } while ((a % 10) + (b % 10) < 10);
      return { prompt: `${a} + ${b} = ?`, say: `${a} plus ${b}`, answer: a + b, options: smartDistractors(a + b, [10, 1, 2]) };
    }
    let a, b; do { a = rnd(30, 99); b = rnd(11, a - 5); } while ((a % 10) >= (b % 10));
    return { prompt: `${a} − ${b} = ?`, say: `${a} minus ${b}`, answer: a - b, options: smartDistractors(a - b, [10, 1, 2]) };
  },
  // Rechnen bis 1000 mit glatten Hundertern/Zehnern (z. B. 450 + 300, 720 − 60)
  bis1000() {
    const kind = rnd(0, 3);
    let a, b, op;
    if (kind === 0) { a = rnd(1, 8) * 100; b = rnd(1, 9 - a / 100) * 100; op = '+'; }
    else if (kind === 1) { a = rnd(10, 90) * 10; b = rnd(1, 9) * 10; op = '+'; if (a + b > 1000) b = 1000 - a; }
    else if (kind === 2) { a = rnd(3, 10) * 100; b = rnd(1, a / 100 - 1) * 100; op = '−'; }
    else { a = rnd(20, 99) * 10; b = rnd(1, 9) * 10; op = '−'; }
    const ans = op === '+' ? a + b : a - b;
    return { prompt: `${a} ${op} ${b} = ?`, say: `${a} ${op === '+' ? 'plus' : 'minus'} ${b}`, answer: ans, options: smartDistractors(ans, [100, 10]) };
  },
  // Stellenwerte und Zahlen bis 1000
  stellenwert() {
    const n = rnd(101, 999), h = Math.floor(n / 100), z = Math.floor(n / 10) % 10, e = n % 10;
    const kind = rnd(0, 2);
    if (kind === 0) return { prompt: `Wie viele <b>Hunderter</b> hat die Zahl <b>${n}</b>?`, say: `Wie viele Hunderter hat die Zahl ${n}?`, answer: h, options: pad([h, z, e], () => rnd(0, 9)) };
    if (kind === 1) return { prompt: `${h} Hunderter, ${z} Zehner, ${e} Einer.<br>Welche Zahl ist das?`, say: `${h} Hunderter, ${z} Zehner, ${e} Einer. Welche Zahl ist das?`, answer: n, options: pad([n, h * 100 + e * 10 + z, z * 100 + h * 10 + e, e * 100 + z * 10 + h].filter(x => x >= 100), () => n + pickOne([10, -10, 100, -100, 1])) };
    const m = rnd(101, 999), o = rnd(101, 999), big = Math.max(n, m, o);
    return { prompt: 'Welche Zahl ist am <b>größten</b>?', say: 'Welche Zahl ist am größten?', answer: big, options: pad([n, m, o], () => rnd(101, 999)) };
  },
  // Das ganze Einmaleins
  mal({ tables = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }) {
    const a = pickOne(tables), b = rnd(2, 10);
    return { prompt: `${b} · ${a} = ?`, say: `${b} mal ${a}`, answer: a * b, options: smartDistractors(a * b, [a, b, 1].filter(x => x > 0)) };
  },
  geteilt({ tables = [2, 3, 4, 5, 6, 7, 8, 9, 10] }) {
    const a = pickOne(tables), b = rnd(2, 10);
    return { prompt: `${a * b} : ${a} = ?`, say: `${a * b} geteilt durch ${a}`, answer: b, options: smartDistractors(b, [1, 2, 3], 1) };
  },
  // Uhr in 5-Minuten-Schritten
  uhr() {
    const h = rnd(1, 12), m = rnd(0, 11) * 5;
    const ans = fmtTime(h, m);
    const set = new Set([ans, fmtTime(m === 0 ? 12 : Math.max(1, Math.round(m / 5)), (h * 5) % 60), fmtTime(h, (m + 30) % 60), fmtTime(h % 12 + 1, m)]);
    while (set.size < 4) set.add(fmtTime(rnd(1, 12), rnd(0, 11) * 5));
    const opts = [...set].slice(0, 4);
    const optionSay = Object.fromEntries(opts.map(o => { const [hh, mm] = o.replace(' Uhr', '').split(':').map(Number); return [o, sayTime(hh, mm)]; }));
    return { prompt: clockSvg(h, m), say: 'Wie spät ist es?', answer: ans, options: opts, optionSay };
  },
  // Zeitspannen
  zeitspanne() {
    const h = rnd(7, 16), m = rnd(0, 5) * 10, d = pickOne([15, 20, 30, 45, 60, 90]);
    const end = h * 60 + m + d, eh = Math.floor(end / 60), em = end % 60;
    const ans = fmtTime(eh, em);
    const opts = [...new Set([ans, fmtTime(eh, (em + 10) % 60), fmtTime(eh + 1, em), fmtTime(h, (m + d) % 60)])];
    while (opts.length < 4) opts.push(fmtTime(eh, (em + 5 * opts.length) % 60));
    const optionSay = Object.fromEntries(opts.map(o => { const [hh, mm] = o.replace(' Uhr', '').split(':').map(Number); return [o, sayTime(hh, mm)]; }));
    return { prompt: `Der Film beginnt um <b>${fmtTime(h, m)}</b> und dauert <b>${d} Minuten</b>.<br>Wann ist er zu Ende?`, say: `Der Film beginnt um ${sayTime(h, m)} und dauert ${d} Minuten. Wann ist er zu Ende?`, answer: ans, options: opts.slice(0, 4), optionSay };
  },
  // Geld: Preise addieren und Rückgeld
  geld() {
    if (Math.random() < 0.5) {
      const a = rnd(2, 30) * 10, b = rnd(2, 30) * 10, ans = a + b;
      const opts = [...new Set([ans, ans + 10, ans - 10, ans + 100])].filter(x => x > 0);
      return { prompt: `Ein Heft kostet <b>${euro(a)}</b>, ein Stift kostet <b>${euro(b)}</b>.<br>Wie viel kostet beides zusammen?`, say: `Ein Heft kostet ${sayEuro(a)}, ein Stift kostet ${sayEuro(b)}. Wie viel kostet beides zusammen?`, answer: euro(ans), options: opts.map(euro), optionSay: Object.fromEntries(opts.map(o => [euro(o), sayEuro(o)])) };
    }
    const pay = pickOne([500, 1000, 2000]), price = rnd(2, pay / 10 - 1) * 10, ans = pay - price;
    const opts = [...new Set([ans, ans + 10, ans - 10, ans + 100])].filter(x => x > 0);
    return { prompt: `Du kaufst ein Buch für <b>${euro(price)}</b> und bezahlst mit <b>${euro(pay)}</b>.<br>Wie viel Rückgeld bekommst du?`, say: `Du kaufst ein Buch für ${sayEuro(price)} und bezahlst mit ${sayEuro(pay)}. Wie viel Rückgeld bekommst du?`, answer: euro(ans), options: opts.map(euro), optionSay: Object.fromEntries(opts.map(o => [euro(o), sayEuro(o)])) };
  },
  // Längen: m und cm
  laengen() {
    const kind = rnd(0, 2);
    if (kind === 0) { const m = rnd(1, 9); return { prompt: `${m} m = ? cm`, say: `${m} Meter sind wie viele Zentimeter?`, answer: `${m * 100} cm`, options: [`${m * 100} cm`, `${m * 10} cm`, `${m * 1000} cm`, `${m} cm`] }; }
    if (kind === 1) { const m = rnd(1, 4), c = rnd(1, 9) * 10; return { prompt: `${m} m ${c} cm = ? cm`, say: `${m} Meter und ${c} Zentimeter sind wie viele Zentimeter?`, answer: `${m * 100 + c} cm`, options: [`${m * 100 + c} cm`, `${m * 10 + c} cm`, `${m + c} cm`, `${m * 100 + c * 10} cm`] }; }
    const items = [['Ein Bleistift', '15 cm', ['15 m', '15 km', '1 cm']], ['Eine Tür', '2 m', ['2 cm', '20 m', '2 km']], ['Der Weg zur Schule', '1 km', ['1 cm', '1 m', '10 cm']], ['Ein Daumennagel', '1 cm', ['1 m', '1 km', '10 m']]];
    const [what, ans, wrong] = pickOne(items);
    return { prompt: `${what} ist ungefähr …`, say: `${what} ist ungefähr wie lang?`, answer: ans, options: [ans, ...wrong], optionSay: Object.fromEntries([ans, ...wrong].map(o => [o, o.replace('cm', 'Zentimeter').replace('km', 'Kilometer').replace(/ m$/, ' Meter')])) };
  },
};
