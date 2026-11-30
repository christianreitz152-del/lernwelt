// Zeichnet die Squishies als SVG (eigene, originale Figuren).
const face = (cx, cy, s = 1, dark = '#2d2a32') => `
  <g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="-18" cy="0" rx="6" ry="7" fill="${dark}"/><ellipse cx="18" cy="0" rx="6" ry="7" fill="${dark}"/>
    <circle cx="-16" cy="-3" r="2.2" fill="#fff"/><circle cx="20" cy="-3" r="2.2" fill="#fff"/>
    <ellipse cx="-30" cy="12" rx="8" ry="5" fill="#ff7b9c" opacity=".45"/><ellipse cx="30" cy="12" rx="8" ry="5" fill="#ff7b9c" opacity=".45"/>
    <path d="M-7 10 Q-3.5 15 0 10 Q3.5 15 7 10" stroke="${dark}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  </g>`;

const blob = c => `<path d="M30 120 Q30 55 100 55 Q170 55 170 120 Q170 172 100 172 Q30 172 30 120Z" fill="${c}"/>`;
const shine = `<ellipse cx="68" cy="82" rx="14" ry="8" fill="#fff" opacity=".5" transform="rotate(-30 68 82)"/>`;

const shapes = {
  dumpling: s => `<path d="M22 140 Q22 70 100 62 Q178 70 178 140 Q178 168 100 168 Q22 168 22 140Z" fill="${s.color}" stroke="${s.accent}" stroke-width="3"/>
      ${[45,65,85,105,125,145].map(x => `<path d="M${x} ${78 + Math.abs(x-95)*0.25} q10 -14 20 0" stroke="${s.accent}" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}
      <ellipse cx="62" cy="100" rx="14" ry="7" fill="#fff" opacity=".6" transform="rotate(-25 62 100)"/>` + face(100, 130),
  butter: s => `<path d="M30 100 L70 70 L178 80 L178 150 L138 175 L30 165Z" fill="${s.accent}"/>
      <path d="M30 100 L138 110 L138 175 L30 165Z" fill="${s.color}"/>
      <path d="M30 100 L70 70 L178 80 L138 110Z" fill="#fffbe0"/>
      <path d="M70 92 q12 -8 24 0" stroke="${s.accent}" stroke-width="3" fill="none"/>` + face(84, 138, 0.8),
  mochi: s => `<path d="M20 150 Q20 85 100 82 Q180 85 180 150 Q180 172 100 172 Q20 172 20 150Z" fill="${s.color}" stroke="#0001" stroke-width="2"/>
      <ellipse cx="100" cy="92" rx="30" ry="8" fill="${s.accent}" opacity=".7"/>
      <ellipse cx="60" cy="110" rx="12" ry="6" fill="#fff" opacity=".6" transform="rotate(-20 60 110)"/>` + face(100, 136),
  blob: s => blob(s.color) + `<path d="M100 56 q6 -16 18 -18" stroke="${s.accent}" stroke-width="5" fill="none" stroke-linecap="round"/>` + shine + face(100, 118),
  katze: s => `<path d="M42 82 L52 30 L85 62Z M158 82 L148 30 L115 62Z" fill="${s.color}"/>
      <path d="M53 70 L57 44 L74 62Z M147 70 L143 44 L126 62Z" fill="${s.accent}"/>` + blob(s.color) + shine + face(100, 118)
      + `<path d="M40 122 h-22 M40 130 h-20 M160 122 h22 M160 130 h20" stroke="#0004" stroke-width="2"/>`,
  baer: s => `<circle cx="55" cy="62" r="22" fill="${s.color}"/><circle cx="145" cy="62" r="22" fill="${s.color}"/>
      <circle cx="55" cy="62" r="11" fill="${s.accent}"/><circle cx="145" cy="62" r="11" fill="${s.accent}"/>` + blob(s.color)
      + `<ellipse cx="100" cy="134" rx="24" ry="16" fill="${s.accent}" opacity=".6"/>` + shine + face(100, 118),
  hase: s => `<ellipse cx="74" cy="40" rx="15" ry="38" fill="${s.color}" stroke="#0001" stroke-width="2"/><ellipse cx="126" cy="40" rx="15" ry="38" fill="${s.color}" stroke="#0001" stroke-width="2"/>
      <ellipse cx="74" cy="42" rx="7" ry="26" fill="${s.accent}"/><ellipse cx="126" cy="42" rx="7" ry="26" fill="${s.accent}"/>`
      + `<path d="M30 120 Q30 55 100 55 Q170 55 170 120 Q170 172 100 172 Q30 172 30 120Z" fill="${s.color}" stroke="#0001" stroke-width="2"/>` + shine + face(100, 118),
  pinguin: s => `<path d="M40 125 Q40 45 100 45 Q160 45 160 125 Q160 175 100 175 Q40 175 40 125Z" fill="${s.color}"/>
      <path d="M58 130 Q58 80 100 80 Q142 80 142 130 Q142 168 100 168 Q58 168 58 130Z" fill="${s.accent}"/>
      <path d="M92 122 L108 122 L100 132Z" fill="#ffa94d"/>` + face(100, 108, 0.9),
  frosch: s => `<circle cx="65" cy="65" r="22" fill="${s.color}"/><circle cx="135" cy="65" r="22" fill="${s.color}"/>
      <circle cx="65" cy="65" r="12" fill="#fff"/><circle cx="135" cy="65" r="12" fill="#fff"/>
      <circle cx="65" cy="67" r="7" fill="#2d2a32"/><circle cx="135" cy="67" r="7" fill="#2d2a32"/>
      <path d="M25 130 Q25 75 100 75 Q175 75 175 130 Q175 172 100 172 Q25 172 25 130Z" fill="${s.color}"/>
      <ellipse cx="100" cy="148" rx="45" ry="18" fill="${s.accent}" opacity=".5"/>
      <path d="M78 118 Q100 136 122 118" stroke="#2d2a32" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="58" cy="118" rx="9" ry="5" fill="#ff7b9c" opacity=".45"/><ellipse cx="142" cy="118" rx="9" ry="5" fill="#ff7b9c" opacity=".45"/>`,
  einhorn: s => `<path d="M92 58 L100 8 L108 58Z" fill="#ffe066" stroke="#f5b700" stroke-width="2"/>
      <path d="M50 70 L58 38 L80 60Z M150 70 L142 38 L120 60Z" fill="${s.color}" stroke="#0001"/>`
      + `<path d="M30 120 Q30 55 100 55 Q170 55 170 120 Q170 172 100 172 Q30 172 30 120Z" fill="${s.color}" stroke="#0001" stroke-width="2"/>`
      + `<path d="M120 58 Q160 60 168 100 Q150 80 130 78Z" fill="#a29bfe"/><path d="M128 66 Q165 75 166 118 Q148 92 134 88Z" fill="${s.accent}"/>` + shine + face(96, 120),
  donut: s => `<circle cx="100" cy="112" r="68" fill="${s.color}"/>
      <path d="M38 105 Q40 50 100 46 Q160 50 162 105 Q150 125 135 112 Q120 135 100 120 Q80 138 66 116 Q50 128 38 105Z" fill="${s.accent}"/>
      <circle cx="100" cy="112" r="16" fill="#fdf8f0"/>
      ${[[60,80,'#fff'],[80,62,'#74b9ff'],[130,70,'#ffe066'],[145,95,'#55efc4'],[70,100,'#ffe066'],[120,58,'#fff']].map(([x,y,c],i)=>`<rect x="${x}" y="${y}" width="10" height="4" rx="2" fill="${c}" transform="rotate(${i*40} ${x} ${y})"/>`).join('')}`
      + face(100, 150, 0.8),
  toast: s => `<path d="M40 175 L40 95 Q20 90 25 65 Q35 30 100 30 Q165 30 175 65 Q180 90 160 95 L160 175Z" fill="${s.accent}"/>
      <path d="M50 165 L50 92 Q34 86 38 68 Q46 42 100 42 Q154 42 162 68 Q166 86 150 92 L150 165Z" fill="${s.color}"/>` + face(100, 112),
  erdbeere: s => `<path d="M100 178 Q40 150 38 95 Q40 60 100 62 Q160 60 162 95 Q160 150 100 178Z" fill="${s.color}"/>
      <path d="M70 66 L100 45 L130 66 L115 74 L100 60 L85 74Z" fill="${s.accent}"/><rect x="96" y="30" width="8" height="20" rx="4" fill="${s.accent}"/>
      ${[[65,140],[135,140],[80,158],[120,158],[58,100],[142,100]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.5" ry="4" fill="#ffe8a3"/>`).join('')}` + shine + face(100, 112),
  muffin: s => `<path d="M48 120 L60 178 L140 178 L152 120Z" fill="${s.accent}"/>
      ${[70,85,100,115,130].map(x=>`<line x1="${x}" y1="122" x2="${x+ (x-100)*0.15}" y2="176" stroke="#0002" stroke-width="3"/>`).join('')}
      <path d="M36 122 Q30 70 100 52 Q170 70 164 122 Q150 132 135 122 Q118 134 100 124 Q82 134 65 122 Q50 132 36 122Z" fill="${s.color}"/>
      <circle cx="100" cy="46" r="10" fill="#ff4d6d"/>` + face(100, 96, 0.85),
  wolke: s => `<path d="M45 150 Q15 150 20 120 Q22 95 50 95 Q50 55 90 58 Q110 35 140 55 Q175 55 172 95 Q190 110 178 135 Q170 152 145 150Z" fill="${s.color}" stroke="${s.accent}" stroke-width="4"/>` + face(100, 112),
  stern: s => `<path d="M100 22 L124 78 L184 82 L138 120 L154 178 L100 146 L46 178 L62 120 L16 82 L76 78Z" fill="${s.color}" stroke="${s.accent}" stroke-width="5" stroke-linejoin="round"/>` + face(100, 110, 0.85),
};

const defs = `<defs><linearGradient id="rb" x1="0" x2="0" y1="0" y2="1">
  <stop offset="0" stop-color="#ff9aa2"/><stop offset=".25" stop-color="#ffdac1"/><stop offset=".5" stop-color="#e2f0cb"/>
  <stop offset=".75" stop-color="#b5ead7"/><stop offset="1" stop-color="#c7ceea"/></linearGradient></defs>`;

export function squishySvg(s, size = 140) {
  return `<svg viewBox="0 0 200 200" width="${size}" height="${size}" class="squishy-svg">${defs}
    <ellipse cx="100" cy="186" rx="55" ry="7" fill="#0001"/>${shapes[s.shape](s)}</svg>`;
}
