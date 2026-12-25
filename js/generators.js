// Aufgaben-Generatoren: erzeugen unendlich viele Aufgaben nach Regeln.
// Jeder Generator bekommt { stufe } (1 Anfänger, 2 Fortgeschrittener, 3 Profi).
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

const timeSay = opts => Object.fromEntries(opts.map(o => { const [hh, mm] = o.replace(' Uhr', '').split(':').map(Number); return [o, sayTime(hh, mm)]; }));
const euroSay = opts => Object.fromEntries(opts.map(c => [euro(c), sayEuro(c)]));
const plusMinus = (a, b, op) => ({ prompt: `${a} ${op} ${b} = ?`, say: `${a} ${op === '+' ? 'plus' : 'minus'} ${b}`, answer: op === '+' ? a + b : a - b });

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

  // Plus und Minus bis 100
  // Anfänger: ohne Zehnerübergang · Fortgeschritten: mit Übergang · Profi: drei Zahlen oder Platzhalter
  plusMinus100({ stufe = 2 }) {
    const plus = Math.random() < 0.5;
    if (stufe === 1) {
      if (plus) { let a, b; do { a = rnd(10, 80); b = rnd(1, 99 - a); } while ((a % 10) + (b % 10) >= 10); const t = plusMinus(a, b, '+'); return { ...t, options: smartDistractors(t.answer, [10, 1]) }; }
      let a, b; do { a = rnd(20, 99); b = rnd(1, a - 1); } while ((a % 10) < (b % 10)); const t = plusMinus(a, b, '−'); return { ...t, options: smartDistractors(t.answer, [10, 1]) };
    }
    if (stufe === 2) {
      if (plus) { let a, b; do { a = rnd(11, 79); b = rnd(11, 99 - a); } while ((a % 10) + (b % 10) < 10); const t = plusMinus(a, b, '+'); return { ...t, options: smartDistractors(t.answer, [10, 1, 2]) }; }
      let a, b; do { a = rnd(30, 99); b = rnd(11, a - 5); } while ((a % 10) >= (b % 10)); const t = plusMinus(a, b, '−'); return { ...t, options: smartDistractors(t.answer, [10, 1, 2]) };
    }
    if (Math.random() < 0.5) {
      const a = rnd(10, 40), b = rnd(10, 30), c = rnd(5, 99 - a - b), ans = a + b + c;
      return { prompt: `${a} + ${b} + ${c} = ?`, say: `${a} plus ${b} plus ${c}`, answer: ans, options: smartDistractors(ans, [10, 1, 2]) };
    }
    const a = rnd(12, 60), ans = rnd(12, 99 - a), sum = a + ans;
    return { prompt: `${a} + ? = ${sum}`, say: `${a} plus wie viel ist ${sum}?`, answer: ans, options: smartDistractors(ans, [10, 1, 2]) };
  },

  // Rechnen bis 1000
  // Anfänger: glatte Hunderter · Fortgeschritten: Hunderter und Zehner · Profi: beliebige Zahlen
  bis1000({ stufe = 2 }) {
    const plus = Math.random() < 0.5;
    let a, b;
    if (stufe === 1) {
      if (plus) { a = rnd(1, 8) * 100; b = rnd(1, 9 - a / 100) * 100; } else { a = rnd(3, 10) * 100; b = rnd(1, a / 100 - 1) * 100; }
    } else if (stufe === 2) {
      if (plus) { a = rnd(10, 90) * 10; b = Math.random() < 0.5 ? rnd(1, 9) * 10 : rnd(1, 5) * 100; if (a + b > 1000) b = 1000 - a; }
      else { a = rnd(20, 99) * 10; b = Math.random() < 0.5 ? rnd(1, 9) * 10 : rnd(1, Math.floor(a / 100)) * 100; if (b >= a) b = 10; }
    } else {
      if (plus) { a = rnd(120, 780); b = rnd(15, 999 - a); } else { a = rnd(250, 999); b = rnd(15, a - 50); }
    }
    const t = plusMinus(a, b, plus ? '+' : '−');
    return { ...t, options: smartDistractors(t.answer, stufe === 3 ? [10, 1, 100] : [100, 10]) };
  },

  // Stellenwerte und Zahlen bis 1000
  stellenwert({ stufe = 2 }) {
    const n = stufe === 1 ? rnd(11, 99) * (Math.random() < 0.5 ? 1 : 10) : rnd(101, 999);
    const h = Math.floor(n / 100), z = Math.floor(n / 10) % 10, e = n % 10;
    const kind = rnd(0, stufe === 3 ? 3 : 2);
    if (kind === 0 && n >= 100) return { prompt: `Wie viele <b>Hunderter</b> hat die Zahl <b>${n}</b>?`, say: `Wie viele Hunderter hat die Zahl ${n}?`, answer: h, options: pad([h, z, e], () => rnd(0, 9)) };
    if (kind === 0 || (kind === 1 && n < 100)) return { prompt: `Wie viele <b>Zehner</b> hat die Zahl <b>${n}</b>?`, say: `Wie viele Zehner hat die Zahl ${n}?`, answer: Math.floor(n / 10) % 10, options: pad([z, e, h].filter(x => x >= 0), () => rnd(0, 9)) };
    if (kind === 1) return { prompt: `${h} Hunderter, ${z} Zehner, ${e} Einer.<br>Welche Zahl ist das?`, say: `${h} Hunderter, ${z} Zehner, ${e} Einer. Welche Zahl ist das?`, answer: n, options: pad([n, h * 100 + e * 10 + z, z * 100 + h * 10 + e, e * 100 + z * 10 + h].filter(x => x >= 100), () => n + pickOne([10, -10, 100, -100, 1])) };
    if (kind === 2) {
      // Erst alle vier Zahlen festlegen, dann die größte bestimmen (nie umgekehrt)
      const zahlen = pad([n, rnd(Math.max(11, n - 300), Math.min(999, n + 300))], () => rnd(11, 999));
      return { prompt: 'Welche Zahl ist am <b>größten</b>?', say: 'Welche Zahl ist am größten?', answer: Math.max(...zahlen), options: zahlen };
    }
    // Profi: Nachbarzahlen / Zahlenstrahl
    const step = pickOne([10, 100]), ans = n + step;
    return { prompt: `Zähle in ${step}er-Schritten weiter:<br><b>${n - step}, ${n}, ?</b>`, say: `Zähle in ${step}er Schritten weiter: ${n - step}, ${n}, und dann?`, answer: ans, options: pad([ans, n + 1, n + (step === 10 ? 100 : 10)], () => ans + pickOne([1, -1, 20, -20])) };
  },

  // Einmaleins
  // Anfänger: 2er, 5er, 10er · Fortgeschritten: 1–6 und 10 · Profi: alle Reihen, auch mit Platzhalter
  mal({ stufe = 2 }) {
    const tables = stufe === 1 ? [2, 5, 10] : stufe === 2 ? [2, 3, 4, 5, 6, 10] : [3, 4, 6, 7, 8, 9];
    const a = pickOne(tables), b = rnd(stufe === 1 ? 1 : 2, 10);
    if (stufe === 3 && Math.random() < 0.4)
      return { prompt: `? · ${a} = ${a * b}`, say: `Wie viel mal ${a} ist ${a * b}?`, answer: b, options: smartDistractors(b, [1, 2, 3], 1) };
    return { prompt: `${b} · ${a} = ?`, say: `${b} mal ${a}`, answer: a * b, options: smartDistractors(a * b, [a, b, 1].filter(x => x > 0)) };
  },
  geteilt({ stufe = 2 }) {
    const tables = stufe === 1 ? [2, 5, 10] : stufe === 2 ? [2, 3, 4, 5, 6, 10] : [3, 4, 6, 7, 8, 9];
    const a = pickOne(tables), b = rnd(2, 10);
    if (stufe === 3 && Math.random() < 0.3) {
      const r = rnd(1, a - 1), total = a * b + r;
      return { prompt: `${total} : ${a} = ?`, say: `${total} geteilt durch ${a}`, answer: `${b} Rest ${r}`, options: [`${b} Rest ${r}`, `${b + 1} Rest ${r}`, `${b} Rest ${r + 1}`, `${b - 1} Rest ${r}`] };
    }
    return { prompt: `${a * b} : ${a} = ?`, say: `${a * b} geteilt durch ${a}`, answer: b, options: smartDistractors(b, [1, 2, 3], 1) };
  },

  // Uhrzeit · Anfänger: volle und halbe Stunde · Fortgeschritten: Viertelstunden · Profi: 5-Minuten-Schritte
  uhr({ stufe = 2 }) {
    const steps = stufe === 1 ? [0, 30] : stufe === 2 ? [0, 15, 30, 45] : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
    const h = rnd(1, 12), m = pickOne(steps);
    const ans = fmtTime(h, m);
    const set = new Set([ans, fmtTime(h % 12 + 1, m), fmtTime(h, pickOne(steps.filter(x => x !== m)))]);
    if (stufe > 1) set.add(fmtTime(m === 0 ? 12 : Math.max(1, Math.round(m / 5)), (h * 5) % 60));
    while (set.size < 4) set.add(fmtTime(rnd(1, 12), pickOne(steps)));
    const opts = [...set].slice(0, 4);
    return { prompt: clockSvg(h, m), say: 'Wie spät ist es?', answer: ans, options: opts, optionSay: timeSay(opts), key: `uhr-${h}-${m}` };
  },

  // Zeitspannen
  zeitspanne({ stufe = 2 }) {
    const d = pickOne(stufe === 1 ? [30, 60, 120] : stufe === 2 ? [15, 20, 30, 45, 60, 90] : [25, 35, 40, 50, 75, 95, 105]);
    const h = rnd(7, 16), m = stufe === 1 ? pickOne([0, 30]) : stufe === 2 ? rnd(0, 5) * 10 : rnd(0, 11) * 5;
    const end = h * 60 + m + d, eh = Math.floor(end / 60), em = end % 60;
    const ans = fmtTime(eh, em);
    const set = new Set([ans, fmtTime(eh, (em + 10) % 60), fmtTime(eh + 1, em), fmtTime(h, (m + d) % 60)]);
    while (set.size < 4) set.add(fmtTime(eh, (em + 5 * set.size) % 60));
    const opts = [...set].slice(0, 4);
    const what = pickOne([['Der Film', 'beginnt'], ['Das Fußballtraining', 'beginnt'], ['Die Busfahrt', 'beginnt'], ['Der Kindergeburtstag', 'beginnt'], ['Die Schwimmstunde', 'beginnt']]);
    return { prompt: `${what[0]} ${what[1]} um <b>${fmtTime(h, m)}</b> und dauert <b>${d} Minuten</b>.<br>Wann ist es zu Ende?`, say: `${what[0]} ${what[1]} um ${sayTime(h, m)} und dauert ${d} Minuten. Wann ist es zu Ende?`, answer: ans, options: opts, optionSay: timeSay(opts) };
  },

  // Geld · Anfänger: ganze Euro · Fortgeschritten: 10-Cent-Schritte · Profi: beliebige Cent
  geld({ stufe = 2 }) {
    const unit = stufe === 1 ? 100 : stufe === 2 ? 10 : 1;
    const things = [['ein Heft', 'ein Stift'], ['ein Eis', 'ein Saft'], ['ein Brötchen', 'ein Kakao'], ['ein Ball', 'eine Pfeife'], ['ein Buch', 'ein Lesezeichen'], ['eine Mütze', 'ein Schal']];
    if (Math.random() < 0.5) {
      const [x, y] = pickOne(things);
      const a = rnd(stufe === 1 ? 1 : 5, stufe === 1 ? 9 : 40) * (stufe === 1 ? 100 : 10) + (stufe === 3 ? rnd(1, 9) : 0);
      const b = rnd(stufe === 1 ? 1 : 5, stufe === 1 ? 9 : 40) * (stufe === 1 ? 100 : 10) + (stufe === 3 ? rnd(1, 9) : 0);
      const ans = a + b, opts = [...new Set([ans, ans + unit, ans - unit, ans + 100 * (stufe === 1 ? 2 : 1)])].filter(v => v > 0);
      return { prompt: `${x[0].toUpperCase() + x.slice(1)} kostet <b>${euro(a)}</b>, ${y} kostet <b>${euro(b)}</b>.<br>Wie viel kostet beides zusammen?`, say: `${x} kostet ${sayEuro(a)}, ${y} kostet ${sayEuro(b)}. Wie viel kostet beides zusammen?`, answer: euro(ans), options: opts.map(euro), optionSay: euroSay(opts) };
    }
    const pay = pickOne(stufe === 1 ? [1000, 2000] : stufe === 2 ? [500, 1000, 2000] : [1000, 2000, 5000]);
    const price = stufe === 1 ? rnd(1, pay / 100 - 1) * 100 : stufe === 2 ? rnd(2, pay / 10 - 1) * 10 : rnd(101, pay - 1);
    const ans = pay - price, opts = pad([ans, ans + unit, ans - unit, ans + 100].filter(v => v > 0), () => ans + unit * rnd(2, 5));
    const what = pickOne(['ein Buch', 'ein Spiel', 'eine Tasche', 'ein Puzzle', 'Malstifte']);
    return { prompt: `Du kaufst ${what} für <b>${euro(price)}</b> und bezahlst mit <b>${euro(pay)}</b>.<br>Wie viel Rückgeld bekommst du?`, say: `Du kaufst ${what} für ${sayEuro(price)} und bezahlst mit ${sayEuro(pay)}. Wie viel Rückgeld bekommst du?`, answer: euro(ans), options: opts.map(euro), optionSay: euroSay(opts) };
  },

  // Längen
  laengen({ stufe = 2 }) {
    const unitSay = o => o.replace('km', 'Kilometer').replace('cm', 'Zentimeter').replace(/ m$/, ' Meter');
    if (stufe === 1 || (stufe === 2 && Math.random() < 0.3)) {
      const items = [['Ein Bleistift', '15 cm', ['15 m', '15 km']], ['Eine Tür', '2 m', ['2 cm', '2 km']], ['Der Weg zur Schule', '1 km', ['1 cm', '1 m']], ['Ein Daumennagel', '1 cm', ['1 m', '1 km']],
        ['Ein Lineal', '30 cm', ['30 m', '30 km']], ['Ein Klassenzimmer', '8 m', ['8 cm', '8 km']], ['Ein Bus', '12 m', ['12 cm', '12 km']], ['Ein Marienkäfer', '1 cm', ['1 m', '10 m']], ['Ein Fußballfeld', '100 m', ['100 cm', '100 km']], ['Eine Autobahnfahrt in die nächste Stadt', '30 km', ['30 cm', '30 m']]];
      const [what, ans, wrong] = pickOne(items), opts = [ans, ...wrong];
      return { prompt: `${what} ist ungefähr …`, say: `${what} ist ungefähr wie lang?`, answer: ans, options: opts, optionSay: Object.fromEntries(opts.map(o => [o, unitSay(o)])) };
    }
    if (stufe === 2) { const m = rnd(1, 9); return { prompt: `${m} m = ? cm`, say: `${m} Meter sind wie viele Zentimeter?`, answer: `${m * 100} cm`, options: [`${m * 100} cm`, `${m * 10} cm`, `${m * 1000} cm`, `${m} cm`] }; }
    if (Math.random() < 0.5) { const m = rnd(1, 9), c = rnd(1, 99); return { prompt: `${m} m ${c} cm = ? cm`, say: `${m} Meter und ${c} Zentimeter sind wie viele Zentimeter?`, answer: `${m * 100 + c} cm`, options: [...new Set([`${m * 100 + c} cm`, `${m * 10 + c} cm`, `${m + c} cm`, `${m * 1000 + c} cm`])] }; }
    const k = rnd(1, 9), half = Math.random() < 0.5;
    return half ? { prompt: `${k} km 500 m = ? m`, say: `${k} Kilometer und 500 Meter sind wie viele Meter?`, answer: `${k * 1000 + 500} m`, options: [`${k * 1000 + 500} m`, `${k * 100 + 500} m`, `${k + 500} m`, `${k * 10000 + 500} m`] }
      : { prompt: `${k} km = ? m`, say: `${k} Kilometer sind wie viele Meter?`, answer: `${k * 1000} m`, options: [`${k * 1000} m`, `${k * 100} m`, `${k * 10} m`, `${k * 10000} m`] };
  },

  // Sachaufgaben aus Vorlagen mit Zufallszahlen
  sachaufgaben({ stufe = 2 }) {
    const names = ['Lena', 'Tom', 'Mia', 'Ben', 'Emma', 'Paul', 'Lina', 'Noah', 'Sofia', 'Elias', 'Hannah', 'Leon'];
    const n = pickOne(names);
    const tpl = [
      // [stufen, Funktion]
      [[1, 2], () => { const a = rnd(5, 20), b = rnd(3, 15); return [`${n} hat ${a} Murmeln. ${n} bekommt ${b} dazu. Wie viele Murmeln hat ${n} jetzt?`, a + b, [10, 1]]; }],
      [[1, 2], () => { const a = rnd(15, 40), b = rnd(3, a - 5); return [`Im Bus sitzen ${a} Kinder. An der Haltestelle steigen ${b} aus. Wie viele Kinder sitzen noch im Bus?`, a - b, [10, 1]]; }],
      [[1, 2], () => { const a = rnd(2, 5), b = pickOne([2, 5, 10]); return [`Eine Packung hat ${b} Stifte. ${n} kauft ${a} Packungen. Wie viele Stifte sind das?`, a * b, [b, 1]]; }],
      [[1, 2, 3], () => { const k = pickOne([2, 3, 4, 5]), e = rnd(2, 8); return [`${k * e} Äpfel werden gerecht an ${k} Kinder verteilt. Wie viele Äpfel bekommt jedes Kind?`, e, [1, 2]]; }],
      [[2, 3], () => { const a = rnd(12, 30), b = rnd(10, 30); return [`In der Klasse sind ${a} Mädchen und ${b} Jungen. Wie viele Kinder sind es zusammen?`, a + b, [10, 1]]; }],
      [[2, 3], () => { const w = rnd(2, 6); return [`Eine Woche hat 7 Tage. Wie viele Tage haben ${w} Wochen?`, w * 7, [7, 1]]; }],
      [[2, 3], () => { const s = pickOne([5, 8, 10, 12]), d = rnd(3, 7); return [`${n} liest jeden Tag ${s} Seiten. Wie viele Seiten liest ${n} in ${d} Tagen?`, s * d, [s, 10]]; }],
      [[2, 3], () => { const p = rnd(30, 60), u = rnd(11, p - 10); return [`Ein Bus hat ${p} Plätze. ${u} Plätze sind besetzt. Wie viele Plätze sind noch frei?`, p - u, [10, 1]]; }],
      [[3], () => { const r = pickOne([4, 5, 6]), s = rnd(5, 9), f = rnd(2, 6); return [`Im Kino gibt es ${r} Reihen mit je ${s} Plätzen. ${f} Plätze sind noch frei. Wie viele Plätze sind besetzt?`, r * s - f, [1, s]]; }],
      [[3], () => { const g = rnd(55, 95), a = rnd(10, 25), b = rnd(10, 25); return [`${n} hat ${g} €. ${n} kauft ein Buch für ${a} € und ein Spiel für ${b} €. Wie viel Geld hat ${n} noch?`, g - a - b, [10, 1]]; }],
      [[3], () => { const k = pickOne([3, 4, 6]), p = pickOne([2, 3, 4]); return [`Ein Eis kostet ${p} €. ${k} Kinder kaufen je 2 Eis. Wie viel bezahlen sie zusammen?`, k * 2 * p, [p, 2]]; }],
      [[3], () => { const t = rnd(3, 6) * 100, h = t / 2 + rnd(1, 9) * 10; return [`Eine Schule hat ${t} Kinder. ${h} davon fahren mit dem Bus. Wie viele kommen nicht mit dem Bus?`, t - h, [10, 100]]; }],
    ].filter(([st]) => st.includes(stufe));
    const [text, ans, steps] = pickOne(tpl)[1]();
    return { prompt: text, answer: ans, options: smartDistractors(ans, steps, 0) };
  },
};
