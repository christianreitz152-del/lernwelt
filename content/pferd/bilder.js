// Zeichnungen für die Pferdekunde: Reitbahn mit Hufschlagfiguren, Pferd von der Seite
// (für Körperteile und Fellfarben) und Pferdekopf von vorn (für Abzeichen).
// Alles als SVG, damit die Bilder offline und scharf auf dem Tablet sind.

// ---------- Reitbahn 20 x 40 m (A unten, C oben) ----------
// Koordinaten in Metern: x 0..20 von links, y 0..40 von A aus.
const S = 4, OX = 22, OY = 18;
const px = (x, y) => `${(OX + x * S).toFixed(1)},${(OY + (40 - y) * S).toFixed(1)}`;
const t = 1.2; // Hufschlag etwas innerhalb der Bande

const BUCHSTABEN = {
  A: [10, -2.6], C: [10, 42.6],
  K: [-2.8, 6], E: [-2.8, 20], H: [-2.8, 34],
  F: [22.8, 6], B: [22.8, 20], M: [22.8, 34],
};

// Pfad aus Befehlen in Metern: ['M', x, y], ['L', x, y], ['A', rx, ry, large, sweep, x, y], ['C', x1,y1,x2,y2,x,y]
function pfad(cmds) {
  return cmds.map(c => {
    const [k, ...v] = c;
    if (k === 'M' || k === 'L') return `${k}${px(v[0], v[1])}`;
    if (k === 'C') return `C${px(v[0], v[1])} ${px(v[2], v[3])} ${px(v[4], v[5])}`;
    if (k === 'A') return `A${v[0] * S},${v[1] * S} 0 ${v[2]} ${v[3]} ${px(v[4], v[5])}`;
    if (k === 'Z') return 'Z';
    return '';
  }).join(' ');
}

function bahn({ linien = [], blass = [], fehlt = null, markiere = null, mitte = false } = {}) {
  const b = Object.entries(BUCHSTABEN).map(([k, [x, y]]) => {
    const [X, Y] = px(x, y).split(',');
    const txt = k === fehlt ? '?' : k;
    const col = k === fehlt || k === markiere ? '#e17055' : '#2d3436';
    const ring = k === fehlt || k === markiere ? `<circle cx="${X}" cy="${+Y - 3.2}" r="6.5" fill="#ffeaa7"/>` : '';
    return `${ring}<text x="${X}" y="${Y}" font-size="9" font-weight="bold" text-anchor="middle" fill="${col}">${txt}</text>`;
  }).join('');
  const [xx, xy] = px(10, 20).split(',');
  const x = mitte || fehlt === 'X' || markiere === 'X'
    ? `<circle cx="${xx}" cy="${xy}" r="5.5" fill="#ffeaa7"/><text x="${xx}" y="${+xy + 3}" font-size="8" font-weight="bold" text-anchor="middle" fill="#e17055">${fehlt === 'X' ? '?' : 'X'}</text>`
    : '';
  const marker = `<defs><marker id="pf" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#6c5ce7"/></marker></defs>`;
  const blassP = blass.map(l => `<path d="${pfad(l)}" fill="none" stroke="#b2bec3" stroke-width="1.2" stroke-dasharray="3 2"/>`).join('');
  const linP = linien.map(l => `<path d="${pfad(l)}" fill="none" stroke="#6c5ce7" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#pf)"/>`).join('');
  return `<svg viewBox="0 0 124 196" width="200" height="316" role="img">${marker}
    <rect x="${OX}" y="${OY}" width="${20 * S}" height="${40 * S}" fill="#f5e6c8" stroke="#8d6e63" stroke-width="2.5" rx="1"/>
    ${blassP}${linP}${x}${b}</svg>`;
}

const ganzeBahnPfad = [['M', 10, t], ['L', t, t], ['L', t, 40 - t], ['L', 20 - t, 40 - t], ['L', 20 - t, t], ['L', 13, t]];

export const figuren = {
  'ganze Bahn': bahn({ linien: [ganzeBahnPfad] }),
  'halbe Bahn': bahn({ linien: [[['M', 10, t], ['L', t, t], ['L', t, 20], ['L', 20 - t, 20], ['L', 20 - t, t], ['L', 13, t]]], blass: [[['M', t, 20], ['L', t, 40 - t], ['L', 20 - t, 40 - t], ['L', 20 - t, 20]]] }),
  'durch die ganze Bahn wechseln': bahn({ linien: [[['M', 13, 40 - t], ['L', t, 40 - t], ['L', t, 34], ['L', 20 - t, 6], ['L', 20 - t, t], ['L', 8, t]]] }),
  'durch die halbe Bahn wechseln': bahn({ linien: [[['M', 13, 40 - t], ['L', t, 40 - t], ['L', t, 34], ['L', 20 - t, 20], ['L', 20 - t, t], ['L', 8, t]]] }),
  'durch die Länge der Bahn wechseln': bahn({ linien: [[['M', t, 12], ['L', t, t], ['L', 10, t], ['L', 10, 40 - t], ['L', 17, 40 - t]]], mitte: true }),
  'Zirkel': bahn({ linien: [[['M', 10, t], ['A', 8.8, 8.8, 1, 1, 10, 19], ['A', 8.8, 8.8, 0, 1, 7, 18.5]]], blass: [ganzeBahnPfad] }),
  'durch den Zirkel wechseln': bahn({ linien: [[['M', 10, 19], ['A', 4.4, 4.4, 0, 0, 10, 10.1], ['A', 4.4, 4.4, 0, 1, 10, t]]], blass: [[['M', 10, t], ['A', 8.8, 8.8, 1, 1, 10, 19], ['A', 8.8, 8.8, 1, 1, 10, t]]] }),
  'aus dem Zirkel wechseln': bahn({ linien: [[['M', 10, t], ['A', 8.8, 8.8, 0, 1, 10, 20], ['A', 8.8, 8.8, 0, 0, 10, 40 - t], ['A', 8.8, 8.8, 0, 0, 3, 26]]], blass: [[['M', 10, t], ['A', 8.8, 8.8, 1, 1, 10, 20], ['A', 8.8, 8.8, 1, 1, 10, t]], [['M', 10, 20], ['A', 8.8, 8.8, 1, 1, 10, 40 - t], ['A', 8.8, 8.8, 1, 1, 10, 20]]], mitte: true }),
  'Volte': bahn({ linien: [[['M', t, 6], ['L', t, 20], ['A', 4, 4, 1, 1, t + 8, 20], ['A', 4, 4, 1, 1, t, 20], ['L', t, 32]]], blass: [ganzeBahnPfad] }),
  'Kehrtvolte': bahn({ linien: [[['M', t, 4], ['L', t, 22], ['A', 4, 4, 0, 1, t + 8, 22], ['L', t + 0.3, 13], ['L', t, 4.5]]], blass: [ganzeBahnPfad] }),
  'Schlangenlinie durch die ganze Bahn': bahn({ linien: [[['M', 10, 40 - t], ['L', 5, 40 - t], ['A', 3.8, 6.1, 0, 0, 5, 27.2], ['L', 15, 27.2], ['A', 3.8, 6.2, 0, 1, 15, 14.0], ['L', 5, 14.0], ['A', 3.8, 6.3, 0, 0, 5, t], ['L', 12, t]]] }),
  'einfache Schlangenlinie an der langen Seite': bahn({ linien: [[['M', t, 1.5], ['L', t, 6], ['C', t, 13, 6, 13, 6, 20], ['C', 6, 27, t, 27, t, 34], ['L', t, 38.5]]], blass: [ganzeBahnPfad] }),
  'doppelte Schlangenlinie': bahn({ linien: [[['M', t, 1.5], ['L', t, 6], ['C', t, 9.5, 3.7, 9.5, 3.7, 13], ['C', 3.7, 16.5, t, 16.5, t, 20], ['C', t, 23.5, 3.7, 23.5, 3.7, 27], ['C', 3.7, 30.5, t, 30.5, t, 34], ['L', t, 38.5]]], blass: [ganzeBahnPfad] }),
  'Acht': bahn({ linien: [[['M', 10, 20], ['A', 5, 5, 1, 1, 10, 30], ['A', 5, 5, 1, 1, 10, 20], ['A', 5, 5, 1, 0, 10, 10], ['A', 5, 5, 1, 0, 10.5, 20]]], blass: [ganzeBahnPfad], mitte: true }),
};

export const bahnMitFrage = (fehlt) => bahn({ fehlt, blass: [ganzeBahnPfad] });
export const bahnMarkiert = (markiere) => bahn({ markiere, blass: [ganzeBahnPfad] });

// ---------- Pferd von der Seite ----------
// fell: Körperfarbe, langhaar: Mähne/Schweif, beine: untere Beine, extra: zusätzliche SVG-Teile
const UMRISS = `M40,112 C50,112 58,106 66,100 C72,96 78,90 82,80
  C90,92 102,110 112,124 C118,132 121,140 122,150
  L126,176 L127,196 L123,205 L139,205 L137,196 L135,178 L134,160
  C150,162 175,164 200,162 C215,160 225,156 232,150
  L236,166 L233,182 L232,196 L229,205 L245,205 L243,196 L247,176
  C252,166 258,152 261,138 C264,124 263,112 258,104
  C245,96 228,98 210,104 C195,108 178,108 165,102
  C155,98 146,92 138,88 C122,80 104,64 88,52
  L86,40 L80,50 L76,40 L72,52
  C64,60 52,74 42,86 C36,92 32,98 32,104 C32,109 35,112 40,112 Z`;
const BEINE_HINTEN = `M140,150 L146,178 L147,196 L144,205 L158,205 L156,195 L154,176 L152,158 Z
  M222,150 L220,170 L218,184 L216,196 L213,205 L227,205 L227,195 L230,180 L234,162 Z`;
const LANG = {
  maehne: `M90,52 C104,60 120,74 140,86 C146,90 150,92 153,94 L148,99 C138,94 122,86 108,78 C98,72 90,64 86,56 Z
    M76,52 C80,56 86,60 90,62 L84,66 C80,62 77,58 76,52 Z`,
  schweif: `M258,106 C270,112 276,130 276,150 C276,166 272,180 270,192 C266,180 262,166 262,150 C262,134 262,120 256,110 Z`,
};
const BEIN_UNTEN = `M124,180 L136,180 L137,196 L139,205 L123,205 L127,196 Z
  M231,182 L246,182 L243,196 L245,205 L229,205 L232,196 Z
  M146,180 L155,180 L156,195 L158,205 L144,205 L147,196 Z
  M217,184 L229,184 L227,195 L227,205 L213,205 L216,196 Z`;

export function pferd({ fell = '#a1673a', langhaar = '#3b2314', beine = null, punkt = null, extra = '', hufe = '#4a3b2f', size = 300 } = {}) {
  const beinFarbe = beine || fell;
  const dunkler = shade(fell, -0.18);
  const p = punkt ? `<circle cx="${punkt[0]}" cy="${punkt[1]}" r="9" fill="none" stroke="#e17055" stroke-width="3.5"/><circle cx="${punkt[0]}" cy="${punkt[1]}" r="3" fill="#e17055"/>` : '';
  return `<svg viewBox="20 30 270 185" width="${size}" height="${Math.round(size * 185 / 270)}" role="img">
    <path d="${BEINE_HINTEN}" fill="${dunkler}" stroke="#2d3436" stroke-width="1.2"/>
    <path d="${LANG.schweif}" fill="${langhaar}" stroke="#2d3436" stroke-width="1"/>
    <path d="${UMRISS}" fill="${fell}" stroke="#2d3436" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="${BEIN_UNTEN}" fill="${beinFarbe}" stroke="#2d3436" stroke-width="1"/>
    <path d="M123,205 L139,205 L138,200 L124,200 Z M229,205 L245,205 L244,200 L230,200 Z M144,205 L158,205 L157,200 L145,200 Z M213,205 L227,205 L227,200 L214,200 Z" fill="${hufe}"/>
    ${extra}
    <path d="${LANG.maehne}" fill="${langhaar}" stroke="#2d3436" stroke-width="1"/>
    <circle cx="70" cy="70" r="3.2" fill="#2d3436"/><circle cx="71" cy="69" r="1" fill="#fff"/>
    <ellipse cx="40" cy="102" rx="3" ry="2" fill="#2d3436" opacity=".7"/>
    <line x1="22" y1="206" x2="285" y2="206" stroke="#b2bec3" stroke-width="2"/>
    ${p}</svg>`;
}

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const ch = s => Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * (1 + f))));
  return '#' + [16, 8, 0].map(s => ch(s).toString(16).padStart(2, '0')).join('');
}

// Punkte für Körperteile (x, y im Bild oben)
export const KOERPER = {
  'Ohr': [82, 49], 'Auge': [70, 70], 'Nüstern': [38, 100], 'Maul': [42, 110],
  'Stirn': [62, 64], 'Ganasche': [76, 88], 'Mähne': [118, 72], 'Hals': [104, 92],
  'Widerrist': [146, 94], 'Rücken': [184, 108], 'Kruppe': [240, 102], 'Schweif': [270, 160],
  'Brust': [118, 138], 'Bauch': [185, 156], 'Schulter': [135, 115], 'Flanke': [222, 130],
  'Huf': [131, 202], 'Fesselgelenk': [131, 194], 'Röhrbein': [130, 184], 'Sprunggelenk': [244, 168],
  'Vorderfußwurzelgelenk („Knie“)': [129, 170], 'Sattellage': [168, 110],
};

// Fellfarben
export const FARBEN = {
  'Fuchs': pferd({ fell: '#c0672e', langhaar: '#a9551f' }),
  'Brauner': pferd({ fell: '#7b4a2a', langhaar: '#1e1612', beine: '#1e1612' }),
  'Rappe': pferd({ fell: '#25201e', langhaar: '#111', hufe: '#111' }),
  'Schimmel': pferd({ fell: '#eeeeee', langhaar: '#d6d6d6', hufe: '#7f8c8d' }),
  'Falbe': pferd({ fell: '#d9b77c', langhaar: '#2b2118', beine: '#2b2118', extra: '<path d="M150,97 C180,104 215,102 256,104" stroke="#2b2118" stroke-width="3" fill="none"/>' }),
  'Isabell': pferd({ fell: '#e8c66a', langhaar: '#fbf3dc' }),
  'Windfarbener': pferd({ fell: '#5a4233', langhaar: '#ece3d0', beine: '#4a3528' }),
  'Schecke': pferd({ fell: '#7b4a2a', langhaar: '#f5f5f5', extra: '<path d="M150,150 C160,120 190,112 205,125 C215,135 210,158 195,162 C175,165 155,162 150,150 Z M100,100 C110,95 118,110 112,124 C105,122 98,112 100,100 Z M235,118 C245,108 258,120 255,140 C248,150 236,140 235,118 Z" fill="#f5f5f5"/>' }),
};

// Abzeichen an den Beinen (seitliche Ansicht)
const weissBein = (y0) => `<path d="M124,${y0} L137,${y0} L137,196 L139,205 L123,205 L127,196 Z M144,${y0 + 2} L156,${y0 + 2} L156,195 L158,205 L144,205 L147,196 Z" fill="#fafafa" stroke="#2d3436" stroke-width="1"/>`;
export const BEIN_ABZEICHEN = {
  'Krone': pferd({ fell: '#7b4a2a', langhaar: '#1e1612', extra: weissBein(197.5), size: 300 }),
  'Fessel': pferd({ fell: '#7b4a2a', langhaar: '#1e1612', extra: weissBein(191), size: 300 }),
  'Stiefel': pferd({ fell: '#7b4a2a', langhaar: '#1e1612', extra: weissBein(178), size: 300 }),
};

// ---------- Pferdekopf von vorn (Abzeichen am Kopf) ----------
function kopf(abzeichen) {
  const base = `<path d="M40,40 L32,8 L52,30 Z M120,40 L128,8 L108,30 Z" fill="#7b4a2a" stroke="#2d3436" stroke-width="1.5"/>
    <path d="M38,38 C50,26 110,26 122,38 C130,60 120,100 112,140 C108,170 110,190 100,205 C92,214 68,214 60,205 C50,190 52,170 48,140 C40,100 30,60 38,38 Z" fill="#7b4a2a" stroke="#2d3436" stroke-width="1.6"/>
    <path d="M60,30 C70,40 90,40 100,30 C95,46 65,46 60,30 Z" fill="#1e1612"/>`;
  const weiss = {
    'Stern': '<path d="M80,62 L84,72 L94,74 L86,80 L88,90 L80,84 L72,90 L74,80 L66,74 L76,72 Z" fill="#fafafa"/>',
    'Blesse': '<path d="M70,56 C76,52 84,52 90,56 L88,120 C88,150 94,175 96,200 C90,206 70,206 64,200 C66,175 72,150 72,120 Z" fill="#fafafa"/>',
    'Strichblesse': '<path d="M77,58 L83,58 L82,150 L81,190 L79,190 L78,150 Z" fill="#fafafa"/>',
    'Schnippe': '<ellipse cx="80" cy="186" rx="7" ry="8" fill="#fafafa"/>',
    'Laterne': '<path d="M52,50 C64,42 96,42 108,50 C112,90 104,140 106,195 C96,212 64,212 54,195 C56,140 48,90 52,50 Z" fill="#fafafa"/>',
  }[abzeichen] || '';
  const augen = '<ellipse cx="46" cy="78" rx="5" ry="7" fill="#2d3436"/><ellipse cx="114" cy="78" rx="5" ry="7" fill="#2d3436"/>';
  const nuestern = '<ellipse cx="68" cy="196" rx="5" ry="7" fill="#2d3436"/><ellipse cx="92" cy="196" rx="5" ry="7" fill="#2d3436"/>';
  return `<svg viewBox="20 0 120 220" width="150" height="275" role="img">${base}${weiss}${augen}${nuestern}</svg>`;
}
export const KOPF_ABZEICHEN = Object.fromEntries(['Stern', 'Blesse', 'Strichblesse', 'Schnippe', 'Laterne'].map(k => [k, kopf(k)]));
