// Mathe Klasse 4 (Lehrplan NRW, Ende Klasse 4): Zahlenraum bis 1 Million, schriftliches Rechnen,
// Größen, Geometrie, Daten und Zufall. Alle Aufgaben werden aus Zufallszahlen erzeugt.
// Stufe 1 schließt an Klasse 3 an, Stufe 3 entspricht dem Ziel am Ende von Klasse 4.
// Jede Aufgabe hat einen Tipp, der nach einer falschen Antwort erscheint.
import { rnd, pick, sample, shuffle } from '../helpers.js';
import mathe3 from '../k3/mathe.js';

const L = '\u202f'; // schmales Leerzeichen als Tausender-Trenner: 45 000
export const zahl = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, L);
const komma = (n, stellen) => (n / 10 ** stellen).toFixed(stellen).replace(/0+$/, '').replace(/\.$/, '').replace('.', ',');

const EINHEITEN = { kg: 'Kilogramm', g: 'Gramm', t: 'Tonnen', mm: 'Millimeter', cm: 'Zentimeter', km: 'Kilometer', m: 'Meter', ml: 'Milliliter', l: 'Liter', '€': 'Euro', s: 'Sekunden', min: 'Minuten', h: 'Stunden' };
// Macht aus einer Aufgabe einen Text, den die Sprachausgabe richtig vorliest
export const sprich = s => String(s).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]*>/g, '')
  .replace(/(\d)\u202f(?=\d)/g, '$1')
  .replace(/(\d|\?) (kg|g|t|mm|cm²|cm|km|ml|min|m|l|€|s|h)(?![\p{L}²])/gu, (_, z, e) => `${z} ${e === 'cm²' ? 'Quadratzentimeter' : EINHEITEN[e]}`)
  .replace(/ · /g, ' mal ').replace(/ : /g, ' geteilt durch ').replace(/ − /g, ' minus ').replace(/ \+ /g, ' plus ')
  .replace(/ = \?/g, ' ist gleich wie viel?').replace(/ = /g, ' ist gleich ').replace(/\s+/g, ' ').trim();

// Baut eine Aufgabe. falsch: mögliche falsche Zahlen (typische Fehler zuerst), form: Zahl -> Text
function aufgabe(prompt, ans, falsch, { tipp, form = zahl, say, key, min = 0 } = {}) {
  const set = new Set([ans]);
  for (const f of falsch) if (set.size < 4 && Number.isInteger(f) && f >= min) set.add(f);
  for (let i = 1; set.size < 4; i++) set.add(ans + i);
  return texte(prompt, form(ans), [...set].map(form), { tipp, say, key });
}
function texte(prompt, answer, options, { tipp, say, key } = {}) {
  options = [...new Set(options)];
  return { prompt, answer, options, say: say || sprich(prompt), optionSay: Object.fromEntries(options.map(o => [o, sprich(o)])), ...(tipp ? { tipp } : {}), ...(key ? { key } : {}) };
}
const mit = einheit => n => `${zahl(n)} ${einheit}`;

// ---------- Zahlen bis 1 Million ----------
const STELLEN = ['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender', 'Hunderttausender'];
function genZahlen({ stufe }) {
  const n = stufe === 1 ? rnd(1001, 9998) : stufe === 2 ? rnd(10001, 99998) : rnd(100001, 999998);
  const z = String(n).split('').reverse().map(Number);
  const art = rnd(0, 4);
  if (art === 0) {
    const s = rnd(stufe === 1 ? 1 : 2, z.length - 1);
    return aufgabe(`Welche Ziffer steht bei den <b>${STELLEN[s]}n</b>?<br><b>${zahl(n)}</b>`, z[s], [...shuffle(z), ...shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])],
      { tipp: `Zähle die Stellen von rechts: ${STELLEN.slice(0, s + 1).join(', ')}.` });
  }
  if (art === 1) {
    const gross = Math.random() < 0.5, set = new Set([n]);
    const step = 10 ** (z.length - 2);
    while (set.size < 4) { const x = n + pick([1, -1]) * pick([rnd(1, 9), rnd(1, 9) * 10, rnd(1, 9) * step]); if (x > 1000 && x < 1000000) set.add(x); }
    const zahlen = [...set], ans = gross ? Math.max(...zahlen) : Math.min(...zahlen);
    return { ...aufgabe(`Welche Zahl ist am <b>${gross ? 'größten' : 'kleinsten'}</b>?`, ans, zahlen, { tipp: 'Vergleiche die Zahlen von links nach rechts, Stelle für Stelle.' }), key: `verg-${gross}-${ans}` };
  }
  if (art === 2) {
    const nach = Math.random() < 0.5, ans = nach ? n + 1 : n - 1;
    return aufgabe(`Welche Zahl kommt direkt <b>${nach ? 'nach' : 'vor'}</b> ${zahl(n)}?`, ans, shuffle([nach ? n - 1 : n + 1, nach ? n + 10 : n - 10, nach ? n + 100 : n - 100]),
      { tipp: nach ? 'Rechne plus 1.' : 'Rechne minus 1.' });
  }
  if (art === 3) {
    // Zerlegte Zahl zusammensetzen; falsche Antworten: Ziffern vertauscht
    const teile = z.map((d, i) => d * 10 ** i).reverse().filter(Boolean);
    const ziffern = String(n).split('');
    const falsch = shuffle(ziffern.slice(0, -1).map((_, i) => { const c = [...ziffern]; [c[i], c[i + 1]] = [c[i + 1], c[i]]; return c[0] === '0' ? NaN : +c.join(''); }));
    return aufgabe(`${teile.map(zahl).join(' + ')} = ?`, n, [...falsch, n + 10, n + 100, n - 10], { tipp: 'Schreibe die Zahl in eine Stellentafel. Leere Stellen bekommen eine 0.' });
  }
  const step = pick(stufe === 1 ? [10, 100, 1000] : stufe === 2 ? [100, 1000] : [1000, 10000]);
  const start = Math.floor(n / step) * step + (Math.random() < 0.5 ? 0 : step / 2);
  if (start + 3 * step > 1000000) return genZahlen({ stufe });
  const ans = start + 3 * step;
  return aufgabe(`Wie geht es weiter?<br><b>${[0, 1, 2].map(i => zahl(start + i * step)).join(' &nbsp; ')} &nbsp; ?</b>`, ans, shuffle([ans + step, ans + step / 10, ans + step * 10, ans - step / 10]),
    { say: `Wie geht es weiter? ${[0, 1, 2].map(i => start + i * step).join(', ')}, und dann?`, tipp: `Es geht immer ${zahl(step)} weiter.` });
}

// ---------- Runden ----------
const RUND = { 10: 'Zehner', 100: 'Hunderter', 1000: 'Tausender', 10000: 'Zehntausender', 100000: 'Hunderttausender' };
function genRunden({ stufe }) {
  const step = pick(stufe === 1 ? [10, 100] : stufe === 2 ? [100, 1000] : [1000, 10000, 100000]);
  let n; do { n = stufe === 1 ? rnd(111, 989) : stufe === 2 ? rnd(1101, 49899) : rnd(100001, 949999); } while (n % step === 0);
  const ab = Math.floor(n / step) * step, auf = ab + step, ans = n - ab < step / 2 ? ab : auf;
  const stelle = Math.floor(n / (step / 10)) % 10;
  return aufgabe(`Runde <b>${zahl(n)}</b> auf <b>${RUND[step]}</b>.`, ans, [ans === ab ? auf : ab, ...shuffle([ans + step * 2, ans - step * 2, ans + step / 2])],
    { min: 1, tipp: `Schau auf die Ziffer rechts daneben: Es ist die ${stelle}. Bei 0, 1, 2, 3, 4 abrunden. Bei 5, 6, 7, 8, 9 aufrunden.` });
}

// ---------- Plus und Minus mit großen Zahlen ----------
function genGross({ stufe }) {
  const e = stufe === 1 ? pick([100, 1000]) : stufe === 2 ? 1000 : pick([1000, 10000]);
  const max = (stufe === 1 ? 10000 : stufe === 2 ? 100000 : 1000000) / e;
  const wort = e === 100 ? 'Hundertern' : e === 1000 ? 'Tausendern' : 'Zehntausendern';
  if (stufe === 3 && Math.random() < 0.35) {
    const a = rnd(11, 98) * 10000, ans = 1000000 - a;
    return aufgabe(`${zahl(a)} + ? = ${zahl(1000000)}`, ans, shuffle([ans + 100000, ans - 100000, ans + 10000]), { min: 1, say: `${a} plus wie viel ist gleich 1000000?`, tipp: `Rechne in Zehntausendern: ${a / 10000} + ? = 100` });
  }
  const plus = Math.random() < 0.5;
  let a, b;
  if (plus) { a = rnd(2, max - 2); b = rnd(1, Math.min(max - a, stufe === 1 ? 9 : 40)); } else { a = rnd(3, max); b = rnd(1, Math.min(a - 1, stufe === 1 ? 9 : 40)); }
  const ans = (plus ? a + b : a - b) * e;
  return aufgabe(`${zahl(a * e)} ${plus ? '+' : '−'} ${zahl(b * e)} = ?`, ans, shuffle([ans + e, ans - e, ans + 10 * e, ans - 10 * e]), { min: 1, tipp: `Rechne in ${wort}: ${a} ${plus ? '+' : '−'} ${b}. Danach hängst du die Nullen wieder an.` });
}

// ---------- Schriftlich rechnen ----------
const unter = (zeilen, op) => `<div class="rechnung">${zeilen.map((z, i) => `<div>${i === zeilen.length - 1 ? `<span class="op">${op}</span>` : ''}${zahl(z)}</div>`).join('')}<div class="strich">?</div></div>`;
const uebertraege = (a, b) => { let c = 0, k = 0; while (a || b) { c = (a % 10) + (b % 10) + c >= 10 ? 1 : 0; k += c; a = Math.floor(a / 10); b = Math.floor(b / 10); } return k; };
function genSchriftlich({ stufe }) {
  const plus = Math.random() < 0.5;
  const [lo, hi] = stufe === 1 ? [111, 899] : stufe === 2 ? [250, 4999] : [2500, 89999];
  let a, b;
  if (plus) { do { a = rnd(lo, hi); b = rnd(lo, hi); } while (a + b > (stufe === 1 ? 999 : 99999) || (stufe === 1 ? uebertraege(a, b) > 0 : uebertraege(a, b) === 0)); }
  else { do { a = rnd(lo, hi); b = rnd(Math.min(lo, 101), hi); } while (a - b < 20 || (stufe === 1 ? uebertraege(a - b, b) > 0 : uebertraege(a - b, b) === 0)); }
  const ans = plus ? a + b : a - b, op = plus ? '+' : '−';
  return aufgabe(`Rechne schriftlich:${unter([a, b], op)}`, ans, shuffle([ans + 10, ans - 10, ans + 100, ans - 100, ans + 1]),
    { min: 1, key: `schr-${a}${op}${b}`, say: `Rechne schriftlich: ${a} ${plus ? 'plus' : 'minus'} ${b}`, tipp: stufe === 1 ? 'Fang rechts bei den Einern an.' : 'Fang rechts bei den Einern an. Denk an den Übertrag.' });
}
function genSchriftMal({ stufe }) {
  const a = stufe === 1 ? rnd(12, 49) : stufe === 2 ? rnd(112, 489) : rnd(13, 89);
  const b = stufe === 1 ? rnd(2, 5) : stufe === 2 ? rnd(2, 9) : rnd(11, 39);
  const ans = a * b, ze = Math.floor(a / 10) * 10;
  const tipp = stufe === 1 ? `Zerlege: ${ze} · ${b} und ${a - ze} · ${b}. Dann rechnest du plus.`
    : stufe === 2 ? 'Rechne zuerst die Einer, dann die Zehner, dann die Hunderter. Denk an den Übertrag.' : `Zerlege: ${a} · ${Math.floor(b / 10) * 10} und ${a} · ${b % 10}. Dann rechnest du plus.`;
  return aufgabe(`${a} · ${b} = ?`, ans, shuffle([ans + 10, ans - 10, ans + b, ans - b, ans + 100]), { min: 1, tipp });
}

// ---------- Mal und Geteilt mit Nullen ----------
function genMalZehn({ stufe }) {
  const a = rnd(2, 9), b = rnd(2, 9);
  const f = stufe === 1 ? pick([10, 10, 100]) : stufe === 2 ? pick([10, 100, 1000]) : pick([100, 1000, 10000]);
  const tipp = `Rechne zuerst ohne Nullen. Denk an ${a} · ${b} = ${a * b}.`;
  if (Math.random() < 0.55) {
    if (stufe === 3) { const g = pick([10, 100]); const ans = a * b * 10 * g; return aufgabe(`${a * 10} · ${zahl(b * g)} = ?`, ans, shuffle([ans / 10, ans * 10, (a * b + a) * 10 * g]), { tipp }); }
    const ans = a * b * f;
    return aufgabe(`${a} · ${zahl(b * f)} = ?`, ans, shuffle([ans / 10, ans * 10, ans + a * f, ans - a * f]), { min: 1, tipp });
  }
  if (stufe === 3) { const ans = b * f / 10; return aufgabe(`${zahl(a * b * f)} : ${a * 10} = ?`, ans, shuffle([ans * 10, ans / 10, ans + f / 10]), { min: 1, tipp }); }
  const ans = b * f;
  return aufgabe(`${zahl(a * b * f)} : ${a} = ?`, ans, shuffle([ans / 10, ans * 10, ans + f, ans - f]), { min: 1, tipp });
}

// ---------- Teilen ----------
function genTeilen({ stufe }) {
  if (stufe === 1) { const a = rnd(2, 10), b = rnd(2, 10); return aufgabe(`${a * b} : ${a} = ?`, b, shuffle([b + 1, b - 1, b + 2]), { min: 1, tipp: `Überlege: Wie oft passt die ${a} in die ${a * b}?` }); }
  if (stufe === 2) {
    const a = rnd(2, 6), b = rnd(11, 29); const z = 10 * a;
    return aufgabe(`${a * b} : ${a} = ?`, b, shuffle([b + 1, b - 1, b + 10, b - 10]), { min: 1, tipp: `Zerlege: Zuerst ${z} : ${a} = 10. Dann teilst du den Rest, also ${a * b - z}.` });
  }
  const a = rnd(3, 9), b = rnd(4, 25), r = rnd(1, a - 1), n = a * b + r;
  const opt = (x, y) => `${x} Rest ${y}`;
  return texte(`${n} : ${a} = ?`, opt(b, r), [opt(b, r), opt(b + 1, r), opt(b - 1, r), opt(b, r === 1 ? 2 : r - 1)], { tipp: `Gehe die ${a}er-Reihe durch. Welche Zahl liegt knapp unter ${n}? Was dann noch fehlt, ist der Rest.` });
}

// ---------- Größen ----------
// Ungefähre Größen schätzen: [Ding, richtige Größe, falsche Größen]
const schaetzen = (liste, frage, tipp) => () => { const [d, r, f] = pick(liste); return texte(`${d} ${frage} …`, r, [r, ...f], { say: `${d} ${frage} ungefähr wie viel?`.replace('ungefähr ungefähr', 'ungefähr'), tipp }); };
const gewichtSchaetzen = schaetzen([
  ['Ein Apfel', '200 g', ['200 kg', '2 g']], ['Eine Tafel Schokolade', '100 g', ['100 kg', '1 g']], ['Ein Paket Mehl', '1 kg', ['1 g', '1 t']], ['Ein Auto', '1 t', ['1 kg', '1 g']],
  ['Ein Elefant', '5 t', ['5 kg', '5 g']], ['Eine Büroklammer', '1 g', ['1 kg', '100 g']], ['Ein Stück Butter', '250 g', ['250 kg', '25 kg']], ['Ein großer Hund', '35 kg', ['35 g', '35 t']],
  ['Ein Ei', '60 g', ['60 kg', '6 kg']], ['Ein Pony', '200 kg', ['200 g', '2 kg']], ['Eine Schultasche', '4 kg', ['4 g', '4 t']], ['Eine Katze', '4 kg', ['40 g', '400 kg']],
], 'wiegt ungefähr', 'Denk an 1 Kilogramm: So viel wiegt ein Paket Mehl. 1 Gramm wiegt eine Büroklammer.');
const literSchaetzen = schaetzen([
  ['In ein Trinkglas', '200 ml', ['200 l', '2 ml']], ['In eine Badewanne', '150 l', ['150 ml', '1 l']], ['In einen Teelöffel', '5 ml', ['5 l', '500 ml']], ['In eine Milchpackung', '1 l', ['1 ml', '100 l']],
  ['In einen Putzeimer', '10 l', ['10 ml', `1${L}000 l`]], ['In eine Tasse', '150 ml', ['150 l', '1 ml']], ['In eine Gießkanne', '8 l', ['8 ml', '800 l']], ['In ein kleines Trinkpäckchen', '200 ml', ['20 l', '2 l']],
], 'passen ungefähr', 'Denk an 1 Liter: So viel ist in einer Milchpackung.');

// Umrechnen: a (große Einheit) in b (kleine Einheit), f = Umrechnungszahl
function umrechnen(A, B, f, stufe, max = 9) {
  const st = Math.log10(f), g = rnd(1, max), tipp = `1 ${A} = ${zahl(f)} ${B}`;
  const fragen = (links, ans, falsch) => aufgabe(`${links} = ? ${B}`, ans, shuffle(falsch), { min: 1, form: mit(B), say: `${sprich(links)} sind wie viele ${EINHEITEN[B]}?`, tipp });
  if (stufe === 1) return fragen(`${g} ${A}`, g * f, [g * f / 10, g * f * 10, g]);
  if (stufe === 2) {
    if (Math.random() < 0.35) return aufgabe(`${zahl(g * f)} ${B} = ? ${A}`, g, shuffle([g * 10, g * 100, g + 1]), { form: mit(A), say: `${g * f} ${EINHEITEN[B]} sind wie viele ${EINHEITEN[A]}?`, tipp });
    const r = f === 10 ? rnd(1, 9) : f === 100 ? rnd(1, 9) * 5 : rnd(1, 9) * 100, ans = g * f + r;
    return fragen(`${g} ${A} ${r} ${B}`, ans, [g * f * 10 + r, g * f / 10 + r, g + r, ans + f]);
  }
  // Kommazahl, z. B. 2,5 kg oder 3,45 m
  const teil = f === 10 ? rnd(1, 9) : f === 100 ? rnd(1, 99) : pick([100, 200, 250, 300, 400, 500, 600, 700, 750, 800, 900]);
  const ans = g * f + teil;
  return fragen(`${komma(ans, st)} ${A}`, ans, [ans * 10, ans % 10 ? ans + f : ans / 10, g * f * 10 + teil, ans - teil]);
}
function genGewicht({ stufe }) {
  if (Math.random() < [0, 0.5, 0.25, 0][stufe]) return gewichtSchaetzen();
  if (stufe >= 2 && Math.random() < 0.3) return umrechnen('t', 'kg', 1000, stufe);
  if (stufe >= 2 && Math.random() < 0.2) {
    const [w, g] = pick([['ein halbes Kilogramm', 500], ['ein viertel Kilogramm', 250], ['drei viertel Kilogramm', 750], ['anderthalb Kilogramm', 1500]]);
    return aufgabe(`Wie viel Gramm hat <b>${w}</b>?`, g, shuffle([250, 500, 750, 1500, 100].filter(x => x !== g)), { form: mit('g'), tipp: `1 kg = ${zahl(1000)} g. Die Hälfte davon sind 500 g.` });
  }
  return umrechnen('kg', 'g', 1000, stufe);
}
function genLaengen({ stufe }) {
  const [A, B, f] = pick([['cm', 'mm', 10], ['m', 'cm', 100], ['km', 'm', 1000]]);
  return umrechnen(A, B, f, stufe, A === 'cm' ? 20 : 9);
}
function genLiter({ stufe }) {
  if (Math.random() < [0, 0.4, 0.2, 0][stufe]) return literSchaetzen();
  if (Math.random() < 0.4) {
    // Glas und Flasche
    const l = stufe === 1 ? 1000 : pick([1000, 1500, 2000]), glas = pick(stufe === 3 ? [100, 125, 200, 250, 500] : [100, 200, 250, 500].filter(g => l % g === 0));
    if (l % glas === 0) return aufgabe(`In der Kanne sind <b>${komma(l, 3)} l</b> Saft. In jedes Glas kommen <b>${glas} ml</b>. Wie viele Gläser werden voll?`, l / glas, shuffle([l / glas + 1, l / glas - 1, l / glas + 2, l / glas * 2]), { min: 1, tipp: `${komma(l, 3)} l sind ${zahl(l)} ml. Zähle: ${glas} ml, ${2 * glas} ml …` });
  }
  return umrechnen('l', 'ml', 1000, stufe);
}
const dauer = m => `${Math.floor(m / 60) ? `${Math.floor(m / 60)} h` : ''}${m % 60 ? ` ${m % 60} min` : ''}`.trim();
const uhrzeit = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} Uhr`;
const sagUhr = m => `${Math.floor(m / 60)} Uhr${m % 60 ? ' ' + (m % 60) : ''}`;
function genZeit({ stufe }) {
  if (Math.random() < 0.5) {
    const d = stufe === 1 ? pick([30, 60, 90, 120]) : stufe === 2 ? rnd(2, 12) * 10 : rnd(5, 34) * 5;
    const a = rnd(8, 17) * 60 + (stufe === 1 ? pick([0, 30]) : stufe === 2 ? rnd(0, 5) * 10 : rnd(0, 11) * 5);
    const was = pick(['Der Film', 'Das Turnier', 'Der Ausflug', 'Die Bahnfahrt', 'Das Schulfest', 'Die Probe']);
    return aufgabe(`${was} beginnt um <b>${uhrzeit(a)}</b> und endet um <b>${uhrzeit(a + d)}</b>. Wie lange dauert das?`, d, shuffle([d + 10, d + 30, d - 10, d + 60, d - 30]),
      { min: 5, form: dauer, say: `${was} beginnt um ${sagUhr(a)} und endet um ${sagUhr(a + d)}. Wie lange dauert das?`, tipp: 'Gehe zuerst bis zur nächsten vollen Stunde. Dann zählst du weiter.' });
  }
  const [A, B, f] = pick(stufe === 1 ? [['h', 'min', 60], ['min', 's', 60]] : [['h', 'min', 60], ['min', 's', 60], ['Tage', 'h', 24], ['Wochen', 'Tage', 7]]);
  const g = rnd(stufe === 1 && f === 60 ? 1 : 2, stufe === 3 ? 6 : 5), nA = EINHEITEN[A] || A, nB = EINHEITEN[B] || B;
  const eins = { h: '1 Stunde hat 60 Minuten.', min: '1 Minute hat 60 Sekunden.', Tage: '1 Tag hat 24 Stunden.', Wochen: '1 Woche hat 7 Tage.' }[A];
  if (stufe >= 2 && f === 60) {
    const r = stufe === 2 ? rnd(1, 5) * 10 : rnd(1, 11) * 5, n = g * f + r;
    if (stufe === 3 && Math.random() < 0.5) return aufgabe(`${n} ${B} = ?`, n, shuffle([n + 60, n - 60, n + 10]), { min: 1, tipp: eins, form: x => `${Math.floor(x / 60)} ${A} ${x % 60} ${B}`, say: `${n} ${nB} sind wie viele ${nA} und ${nB}?` });
    return aufgabe(`${g} ${A} ${r} ${B} = ? ${B}`, n, shuffle([g * 100 + r, n + 60, n - 10, g + r]), { min: 1, form: mit(B), tipp: eins, say: `${g} ${nA} und ${r} ${nB} sind wie viele ${nB}?` });
  }
  return aufgabe(`${g} ${A} = ? ${B}`, g * f, shuffle([g * 10, g * 100, g * f + f, g * f - f]), { min: 1, form: mit(B), tipp: eins, say: `${g === 1 ? 'Eine ' + (A === 'h' ? 'Stunde hat' : 'Minute hat') : `${g} ${nA} haben`} wie viele ${nB}?` });
}

// ---------- Geometrie ----------
const svg = (innen, w = 200, h = 150) => `<svg viewBox="0 0 ${w} ${h}" width="${w * 1.3}" height="${h * 1.3}" style="max-width:100%">${innen}</svg>`;
const F = 'fill="#cfe5ff" stroke="#2d4a7a" stroke-width="3" stroke-linejoin="round"';
const K = 'fill="none" stroke="#2d4a7a" stroke-width="2" stroke-dasharray="5 4"';
const vieleck = (n, r = 55, dreh = 0) => `<polygon ${F} points="${Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI + dreh; return `${(100 + r * Math.cos(a)).toFixed(1)},${(75 + r * Math.sin(a)).toFixed(1)}`; }).join(' ')}"/>`;
// [Name, Zeichnung, Stufe, nicht als falsche Antwort anbieten (weil es auch stimmen würde)]
const FORMEN = [
  ['Quadrat', `<rect x="50" y="25" width="100" height="100" ${F}/>`, 1, ['Rechteck', 'Parallelogramm']],
  ['Rechteck', `<rect x="25" y="40" width="150" height="70" ${F}/>`, 1, ['Parallelogramm']],
  ['Dreieck', `<polygon points="100,20 165,125 35,125" ${F}/>`, 1, []],
  ['Kreis', `<circle cx="100" cy="75" r="55" ${F}/>`, 1, []],
  ['Fünfeck', vieleck(5, 58, -Math.PI / 2), 2, []],
  ['Sechseck', vieleck(6), 2, []],
  ['Achteck', vieleck(8, 58, Math.PI / 8), 2, []],
  ['Parallelogramm', `<polygon points="60,35 185,35 140,115 15,115" ${F}/>`, 3, []],
];
const KOERPER = [
  ['Würfel', `<rect x="50" y="50" width="75" height="75" ${F}/><polygon points="50,50 80,20 155,20 125,50" ${F}/><polygon points="125,50 155,20 155,95 125,125" ${F}/>`, 1, ['Quader']],
  ['Quader', `<rect x="20" y="60" width="125" height="60" ${F}/><polygon points="20,60 50,30 175,30 145,60" ${F}/><polygon points="145,60 175,30 175,90 145,120" ${F}/>`, 1, []],
  ['Kugel', `<circle cx="100" cy="75" r="55" ${F}/><ellipse cx="100" cy="75" rx="55" ry="16" ${K}/>`, 1, []],
  ['Zylinder', `<path d="M60 35 V115 A40 13 0 0 0 140 115 V35" ${F}/><ellipse cx="100" cy="35" rx="40" ry="13" ${F}/>`, 2, []],
  ['Kegel', `<path d="M100 15 L50 115 A50 15 0 0 0 150 115 Z" ${F}/><path d="M50 115 A50 15 0 0 1 150 115" ${K}/>`, 2, []],
  ['Pyramide', `<polygon points="100,15 30,105 115,130" ${F}/><polygon points="100,15 115,130 170,95" ${F}/><path d="M30 105 L85 80 L170 95 M85 80 L100 15" ${K}/>`, 2, []],
];
const geoFragen = [
  ['Wie viele Ecken hat ein Dreieck?', 3, 1], ['Wie viele Ecken hat ein Rechteck?', 4, 1], ['Wie viele Ecken hat ein Kreis?', 0, 1], ['Wie viele Seiten hat ein Quadrat?', 4, 1], ['Wie viele Seiten hat ein Dreieck?', 3, 1], ['Wie viele Ecken hat ein Quadrat?', 4, 1], ['Wie viele Ecken hat ein Fünfeck?', 5, 1],
  ['Wie viele Ecken hat ein Sechseck?', 6, 2], ['Wie viele Ecken hat ein Achteck?', 8, 2], ['Wie viele Ecken hat ein Würfel?', 8, 2], ['Wie viele Flächen hat ein Würfel?', 6, 2], ['Wie viele Ecken hat eine Kugel?', 0, 2],
  ['Wie viele rechte Winkel hat ein Rechteck?', 4, 2], ['Wie viele Kanten hat ein Würfel?', 12, 3], ['Wie viele Kanten hat ein Quader?', 12, 3], ['Wie viele Flächen hat ein Quader?', 6, 3], ['Wie viele Spiegelachsen hat ein Quadrat?', 4, 3], ['Wie viele Spiegelachsen hat ein Rechteck, das kein Quadrat ist?', 2, 3],
];
function genFormen({ stufe }) {
  if (Math.random() < 0.45) {
    const [f, a] = pick(geoFragen.filter(x => x[2] <= stufe && x[2] >= stufe - 1));
    return aufgabe(f, a, shuffle([a + 1, a + 2, a - 1, a - 2, a * 2]), { tipp: 'Zeichne die Form auf ein Blatt. Dann kannst du zählen.' });
  }
  const liste = Math.random() < 0.5 ? FORMEN : KOERPER, frage = liste === FORMEN ? 'Wie heißt diese Form?' : 'Wie heißt dieser Körper?';
  const erlaubt = liste.filter(x => x[2] <= Math.max(stufe, 1)), [name, bild, , nicht] = pick(erlaubt);
  const rest = sample((erlaubt.length >= 4 + nicht.length ? erlaubt : liste).filter(x => x[0] !== name && !nicht.includes(x[0])).map(x => x[0]), 3);
  return texte(`${svg(bild)}<div>${frage}</div>`, name, [name, ...rest], { key: `form-${name}`, tipp: liste === FORMEN ? 'Zähle die Ecken.' : 'Achte darauf: Ist der Körper rund, eckig oder spitz?' });
}
function genFlaeche({ stufe }) {
  const a = rnd(2, stufe === 1 ? 6 : 9), b = rnd(2, stufe === 1 ? 4 : 6), umfang = stufe > 1 && Math.random() < 0.5;
  const c = 20, w = a * c + 56, h = b * c + 34;
  // Stufe 3: aus dem Rechteck ist rechts oben ein Stück ausgeschnitten (nur Flächeninhalt)
  const l = stufe === 3 && !umfang && a > 3 && b > 2, x = l ? rnd(1, a - 2) : 0, y = l ? rnd(1, b - 1) : 0;
  let felder = '';
  for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) if (!(i >= a - x && j < y)) felder += `<rect x="${10 + i * c}" y="${8 + j * c}" width="${c}" height="${c}" fill="#ffe3b0" stroke="#b07a20" stroke-width="1"/>`;
  const masse = stufe === 1 || l ? '' : `<text x="${10 + a * c / 2}" y="${h - 8}" font-size="13" text-anchor="middle">${a} cm</text><text x="${14 + a * c}" y="${13 + b * c / 2}" font-size="13">${b} cm</text>`;
  const bild = svg(felder + masse, w, h), fl = a * b - x * y, um = 2 * (a + b), key = `fl-${umfang}-${a}-${b}-${x}-${y}`;
  if (umfang) return aufgabe(`${bild}<div>Wie groß ist der <b>Umfang</b>?</div>`, um, shuffle([a * b, a + b, um + 2, um - 2]), { min: 1, form: mit('cm'), key, tipp: `Der Umfang ist der Weg einmal außen herum: ${a} + ${b} + ${a} + ${b}.` });
  if (stufe === 1 || l) return aufgabe(`${bild}<div>Wie viele <b>Kästchen</b> sind das?</div>`, fl, shuffle([um, fl + 1, fl - 1, fl + a]), { min: 1, key, tipp: l ? 'Teile die Figur in zwei Rechtecke. Rechne beide aus und dann plus.' : `Zähle eine Reihe. Es sind ${a} Kästchen. Wie viele Reihen gibt es?` });
  return aufgabe(`${bild}<div>Wie groß ist der <b>Flächeninhalt</b>?</div>`, fl, shuffle([um, a + b, fl + a, fl - b]), { min: 1, form: mit('cm²'), key, tipp: `Der Flächeninhalt ist alles innen drin: ${a} · ${b}.` });
}

// ---------- Diagramme ----------
const DATEN = [
  ['Lieblingstiere der Kinder', ['Hund', 'Katze', 'Pferd', 'Hase'], 'Kinder mögen am liebsten'], ['So kommen die Kinder zur Schule', ['Bus', 'Rad', 'Auto', 'zu Fuß'], 'Kinder wählen'],
  ['Lieblingseis der Kinder', ['Vanille', 'Schoko', 'Erdbeer', 'Zitrone'], 'Kinder mögen am liebsten'], ['Lieblingssport der Kinder', ['Fußball', 'Turnen', 'Reiten', 'Tanzen'], 'Kinder mögen am liebsten'],
  ['Lieblingsfach der Kinder', ['Kunst', 'Sport', 'Musik', 'Mathe'], 'Kinder mögen am liebsten'], ['Lieblingsobst der Kinder', ['Apfel', 'Banane', 'Birne', 'Kiwi'], 'Kinder mögen am liebsten'],
];
const FARBEN = ['#ff9aa2', '#8fd3a5', '#8ec5ff', '#ffd36e'];
function genDiagramm({ stufe }) {
  const [titel, namen, satz] = pick(DATEN), s = stufe === 1 ? 1 : stufe === 2 ? 2 : 10, werte = sample([1, 2, 3, 4, 5, 6, 7, 8], 4).map(v => v * s);
  const px = 14 / s, unten = 130;
  let bild = `<text x="110" y="10" font-size="10" font-weight="700" text-anchor="middle">${titel}</text>`;
  for (let i = 0; i <= 8; i++) bild += `<line x1="28" x2="214" y1="${unten - i * 14}" y2="${unten - i * 14}" stroke="#ccc" stroke-width=".7"/><text x="24" y="${unten - i * 14 + 3}" font-size="8" text-anchor="end">${i * s}</text>`;
  namen.forEach((n, i) => { bild += `<rect x="${38 + i * 45}" y="${unten - werte[i] * px}" width="28" height="${werte[i] * px}" fill="${FARBEN[i]}" stroke="#555"/><text x="${52 + i * 45}" y="${unten + 11}" font-size="9" text-anchor="middle">${n}</text>`; });
  const kopf = svg(bild, 220, 146), basis = `dia-${titel}-${werte}`;
  const i = rnd(0, 3), art = rnd(0, stufe === 1 ? 1 : 3);
  if (art === 0) return aufgabe(`${kopf}<div>Wie viele ${satz} „${namen[i]}“?</div>`, werte[i], shuffle(werte), { key: `${basis}-w${i}`, tipp: 'Gehe vom oberen Rand des Balkens nach links zur Zahl.' });
  if (art === 1) { const meist = Math.random() < 0.5, z = meist ? Math.max(...werte) : Math.min(...werte); return texte(`${kopf}<div>Was wurde am <b>${meist ? 'häufigsten' : 'seltensten'}</b> gewählt?</div>`, namen[werte.indexOf(z)], namen, { key: `${basis}-m${meist}`, tipp: meist ? 'Suche den höchsten Balken.' : 'Suche den niedrigsten Balken.' }); }
  if (art === 2) {
    const [p, q] = sample([0, 1, 2, 3], 2), [g, k] = werte[p] > werte[q] ? [p, q] : [q, p], d = werte[g] - werte[k];
    return aufgabe(`${kopf}<div>Wie viele Kinder <b>mehr</b> haben „${namen[g]}“ gewählt als „${namen[k]}“?</div>`, d, shuffle([d + s, d - s, werte[g], werte[g] + werte[k]]), { key: `${basis}-d${g}${k}`, min: 1, tipp: 'Lies beide Zahlen ab. Dann rechnest du minus.' });
  }
  const sum = werte.reduce((x, y) => x + y);
  return aufgabe(`${kopf}<div>Wie viele Kinder sind es <b>zusammen</b>?</div>`, sum, shuffle([sum + s, sum - s, sum + 2 * s, Math.max(...werte)]), { key: `${basis}-s`, tipp: 'Lies alle vier Zahlen ab. Dann rechnest du plus.' });
}

// ---------- Zufall und Möglichkeiten ----------
const KUGELN = [['rote', '#e74c3c'], ['blaue', '#3498db'], ['grüne', '#2ecc71'], ['gelbe', '#f1c40f']];
const beutel = liste => svg(`<path d="M55 30 Q40 140 60 145 H140 Q160 140 145 30 Z" fill="#f3ead9" stroke="#8a6d3b" stroke-width="3"/>${liste.map(([, f], i) => `<circle cx="${72 + (i % 4) * 19}" cy="${132 - Math.floor(i / 4) * 20}" r="8.5" fill="${f}" stroke="#444"/>`).join('')}`);
const NIE = [['Du würfelst mit einem normalen Würfel eine 7.', 'unmöglich'], ['Du würfelst mit einem normalen Würfel eine 6.', 'möglich'], ['Nach Montag kommt Dienstag.', 'sicher'], ['Morgen regnet es.', 'möglich'], ['Du wirfst eine Münze. Oben liegt die Zahl.', 'möglich'],
  ['Du würfelst mit einem normalen Würfel eine Zahl unter 7.', 'sicher'], ['Ein Hund legt ein Ei.', 'unmöglich'], ['Ein Monat hat 40 Tage.', 'unmöglich'], ['Nach dem Tag kommt die Nacht.', 'sicher'], ['Im Sommer hast du Ferien und es regnet.', 'möglich'], ['Aus einem Stein wächst ein Apfel.', 'unmöglich'], ['Auf den Dezember folgt der Januar.', 'sicher']];
function genZufall({ stufe }) {
  const drei = ['sicher', 'möglich', 'unmöglich'], tipp = 'Sicher heißt: Es passiert immer. Möglich heißt: Es kann passieren. Unmöglich heißt: Es passiert nie.';
  if (stufe < 3 && Math.random() < 0.4) { const [s, a] = pick(NIE); return texte(`<i>${s}</i><br>Ist das sicher, möglich oder unmöglich?`, a, drei, { tipp }); }
  if (stufe > 1 && Math.random() < 0.5) {
    const a = rnd(2, stufe === 2 ? 3 : 5), b = rnd(2, 4), [x, y, v] = pick([['T-Shirts', 'Hosen', 'anziehen'], ['Eissorten', 'Soßen', 'bestellen'], ['Brote', 'Aufstriche', 'essen'], ['Mützen', 'Schals', 'tragen']]);
    return aufgabe(`Es gibt <b>${a} ${x}</b> und <b>${b} ${y}</b>. Du nimmst von beidem eins. Wie viele Möglichkeiten gibt es?`, a * b, shuffle([a + b, a * b + 1, a * b - 1, a * b + a]), { min: 1, tipp: `Jede der ersten ${a} Sachen passt zu allen ${b} anderen: ${a} · ${b}.` });
  }
  const [f1, f2, f3] = sample(KUGELN, 3), kopf = l => beutel(shuffle(l));
  if (stufe === 1 || Math.random() < 0.4) {
    const a = pick(drei), n1 = rnd(3, 5), n2 = rnd(1, 3), kugeln = a === 'sicher' ? Array(n1).fill(f1) : [...Array(n1).fill(a === 'möglich' ? f1 : f3), ...Array(n2).fill(f2)];
    return texte(`${kopf(kugeln)}<div>Du ziehst, ohne hinzusehen. Du ziehst eine <b>${f1[0]}</b> Kugel. Das ist …</div>`, a, drei, { key: `ku-${a}-${f1[0]}-${f2[0]}-${n1}${n2}`, tipp });
  }
  const [n1, n2, n3] = sample([1, 2, 3, 4, 5], 3), m = [[f1, n1], [f2, n2], [f3, n3]].sort((p, q) => q[1] - p[1]);
  const viel = Math.random() < 0.5;
  return texte(`${kopf([...Array(n1).fill(f1), ...Array(n2).fill(f2), ...Array(n3).fill(f3)])}<div>Du ziehst, ohne hinzusehen. Welche Farbe ist am <b>${viel ? 'wahrscheinlichsten' : 'unwahrscheinlichsten'}</b>?</div>`,
    m[viel ? 0 : 2][0][0].replace(/e$/, ''), m.map(x => x[0][0].replace(/e$/, '')), { key: `kf-${viel}-${f1[0]}${n1}${f2[0]}${n2}${f3[0]}${n3}`, tipp: 'Zähle die Kugeln von jeder Farbe.' });
}

// ---------- Sachaufgaben ----------
const NAMEN = ['Lena', 'Tom', 'Mia', 'Ben', 'Emma', 'Paul', 'Lina', 'Noah', 'Sofia', 'Elias', 'Aylin', 'Leon', 'Yusuf', 'Clara'];
const SACH = [
  // [Stufen, () => [Text, Lösung, falsche, Tipp, Einheit]]
  [[1], n => { const a = rnd(12, 40) * 10, b = rnd(5, 30) * 10; return [`${n} sammelt Sticker. Im Album sind ${a} Sticker. ${n} bekommt ${b} Sticker dazu. Wie viele Sticker sind es jetzt?`, a + b, [a + b + 100, a + b - 10, Math.abs(a - b)], `Es werden mehr. Rechne ${a} + ${b}.`]; }],
  [[1], n => { const a = rnd(30, 90) * 10, b = rnd(5, 25) * 10; return [`Ein Buch hat ${a} Seiten. ${n} hat schon ${b} Seiten gelesen. Wie viele Seiten fehlen noch?`, a - b, [a - b + 10, a - b - 10, a + b], `Rechne ${a} − ${b}.`]; }],
  [[1, 2], n => { const p = rnd(2, 6), k = rnd(3, 9); return [`Eine Kinokarte kostet ${p} €. Es gehen ${k} Kinder ins Kino. Wie viel kosten alle Karten zusammen?`, p * k, [p + k, p * k + p, p * k - p], `Jedes Kind braucht eine Karte. Rechne ${k} · ${p}.`, '€']; }],
  [[1, 2], () => { const k = rnd(3, 9), e = rnd(3, 9); return [`${k * e} Kinder bilden Gruppen. In jeder Gruppe sind ${k} Kinder. Wie viele Gruppen gibt es?`, e, [e + 1, e - 1, e + 2], `Rechne ${k * e} : ${k}.`]; }],
  [[2], () => { const a = rnd(12, 60) * 100, b = rnd(10, 60) * 100; return [`Am Samstag kommen ${zahl(a)} Menschen in den Zoo. Am Sonntag kommen ${zahl(b)} Menschen. Wie viele Menschen sind es an beiden Tagen?`, a + b, [a + b + 100, a + b - 1000, a + b + 1000], `Rechne ${zahl(a)} + ${zahl(b)}.`]; }],
  [[2], n => { const h = rnd(3, 6), p = rnd(2, 4), g = h * p < 20 ? pick([20, 50]) : 50; return [`${n} kauft ${h} Hefte. Ein Heft kostet ${p} €. ${n} bezahlt mit einem ${g}-Euro-Schein. Wie viel Geld gibt es zurück?`, g - h * p, [h * p, g - h * p + p, g - p], `Rechne zuerst ${h} · ${p}. Dann ${g} minus das Ergebnis.`, '€']; }],
  [[2, 3], n => { const s = rnd(6, 15), t = rnd(3, 7), r = rnd(5, 30); return [`${n} liest ${t} Tage lang jeden Tag ${s} Seiten. Dann fehlen noch ${r} Seiten. Wie viele Seiten hat das Buch?`, s * t + r, [s * t, s + t + r, s * t + r + 10], `Rechne zuerst ${t} · ${s}. Dann plus ${r}.`]; }],
  [[2, 3], () => { const p = rnd(3, 8), st = pick([6, 8, 10, 12]), v = rnd(5, 15); return [`Ein Bäcker backt ${p} Bleche mit je ${st} Brötchen. Er verkauft ${v} Brötchen. Wie viele Brötchen sind noch da?`, p * st - v, [p * st, p * st + v, p * st - v + 10], `Rechne zuerst ${p} · ${st}. Dann minus ${v}.`]; }],
  [[3], () => { const kg = rnd(2, 6), v = rnd(3, 9) * 100; return [`Ein Sack hat ${kg} kg Futter. Ein Pony frisst davon ${v} g. Wie viel Gramm sind noch im Sack?`, kg * 1000 - v, [kg * 100 + v, kg * 1000 + v, kg * 1000 - v - 100], `${kg} kg sind ${zahl(kg * 1000)} g.`, 'g']; }],
  [[3], () => { const b = rnd(3, 8), pl = rnd(40, 60), f = rnd(5, 25); return [`Eine Schule fährt mit ${b} Bussen. In jeden Bus passen ${pl} Kinder. Insgesamt bleiben ${f} Plätze frei. Wie viele Kinder fahren mit?`, b * pl - f, [b * pl, b * pl + f, pl - f], `Rechne zuerst alle Plätze: ${b} · ${pl}.`]; }],
  [[3], () => { const m = rnd(4, 9), e = rnd(25, 60); return [`Ein Fahrrad kostet ${m * e} €. Es wird in ${m} gleichen Teilen bezahlt, jeden Monat ein Teil. Wie viel kostet es im Monat?`, e, [e + 1, e + 10, e - 2], `Rechne ${m * e} : ${m}.`, '€']; }],
  [[3], () => { const km = rnd(12, 48), t = 5; return [`Der Weg zur Arbeit ist ${km} km lang. Frau Kaya fährt ihn an ${t} Tagen hin und zurück. Wie viele Kilometer fährt sie?`, km * t * 2, [km * t, km * 2, km * t * 2 + 10], `Hin und zurück sind ${km * 2} km an einem Tag.`, 'km']; }],
  [[3], () => { const a = rnd(20, 60) * 1000, b = rnd(5, 19) * 1000; return [`Ins Stadion passen ${zahl(a)} Menschen. Es sind noch ${zahl(b)} Plätze frei. Wie viele Menschen sind im Stadion?`, a - b, [a + b, a - b + 1000, a - b - 10000], `Rechne ${zahl(a)} − ${zahl(b)}.`]; }],
];
function genSach({ stufe }) {
  const [t, ans, falsch, tipp, e] = pick(SACH.filter(([s]) => s.includes(stufe)))[1](pick(NAMEN));
  return aufgabe(t, ans, shuffle(falsch), { min: 1, tipp, form: e ? mit(e) : zahl });
}

const wiederholen = id => mathe3.find(t => t.id === id);
export default [
  { id: 'k4-zahlen', emoji: '🧮', title: 'Zahlen bis 1 Million', sub: 'Stellen, Größe, Nachbarn', gen: genZahlen },
  { id: 'k4-runden', emoji: '🎯', title: 'Runden', sub: 'Zehner, Hunderter, Tausender', gen: genRunden },
  { id: 'k4-gross', emoji: '➕', title: 'Plus & Minus mit großen Zahlen', sub: 'Kopfrechnen', gen: genGross },
  { id: 'k4-schriftlich', emoji: '📝', title: 'Schriftlich Plus & Minus', sub: 'Untereinander rechnen', gen: genSchriftlich },
  wiederholen('einmaleins'),
  { id: 'k4-malzehn', emoji: '✖️', title: 'Mal & Geteilt mit Nullen', sub: '4 · 30 und 120 : 4', gen: genMalZehn },
  { id: 'k4-schriftmal', emoji: '🧾', title: 'Große Malaufgaben', sub: 'Schriftlich oder zerlegen', gen: genSchriftMal },
  { id: 'k4-teilen', emoji: '➗', title: 'Teilen', sub: 'Auch mit Rest', gen: genTeilen },
  { id: 'k4-gewicht', emoji: '⚖️', title: 'Gewichte', sub: 'g, kg und t', gen: genGewicht },
  { id: 'k4-laengen', emoji: '📏', title: 'Längen umrechnen', sub: 'mm, cm, m und km', gen: genLaengen },
  { id: 'k4-liter', emoji: '🥛', title: 'Liter & Milliliter', sub: 'Messen und einschenken', gen: genLiter },
  wiederholen('geld'),
  wiederholen('uhr'),
  { id: 'k4-zeit', emoji: '⏱️', title: 'Zeit umrechnen', sub: 'Dauer, Stunden, Minuten', gen: genZeit },
  { id: 'k4-formen', emoji: '🔷', title: 'Formen & Körper', sub: 'Namen, Ecken, Kanten', gen: genFormen },
  { id: 'k4-flaeche', emoji: '🟧', title: 'Fläche & Umfang', sub: 'Kästchen zählen, messen', gen: genFlaeche },
  { id: 'k4-diagramm', emoji: '📊', title: 'Diagramme lesen', sub: 'Balken und Zahlen', gen: genDiagramm },
  { id: 'k4-zufall', emoji: '🎲', title: 'Zufall & Möglichkeiten', sub: 'sicher, möglich, unmöglich', gen: genZufall },
  { id: 'k4-sachaufgaben', emoji: '🧩', title: 'Sachaufgaben', sub: 'Rechnen im Alltag', gen: genSach },
].map(t => ({ fach: 'mathe', ...t }));
