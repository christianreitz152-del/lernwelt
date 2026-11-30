// Silbenschrift: färbt die Silben jedes Wortes abwechselnd blau und rot
// (wie bei der Silbenmethode in der Schule). Jedes Wort beginnt mit Blau.
// Die Silbentrennung macht Hypher mit deutschen Trennmustern, komplett offline.
import Hypher from './vendor/hypher.js';
import de from './vendor/hyphenation-de.js';

const hypher = new Hypher({ ...de, leftmin: 1, rightmin: 2 });
const WORD = /\p{L}+/gu;

export function silbenWort(word) {
  if (word.length < 2) return [word];
  return hypher.hyphenate(word);
}

function wordHtml(word) {
  return silbenWort(word)
    .map((s, i) => `<span class="syl-${i % 2 ? 'b' : 'a'}">${s}</span>`)
    .join('');
}

// Wandelt alle Textstellen innerhalb von el in Silbenschrift um (SVG wird übersprungen).
export function applySilben(el) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode: n => (n.parentElement.closest('svg, .syl-a, .syl-b') || !n.nodeValue.trim())
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const span = document.createElement('span');
    span.innerHTML = n.nodeValue
      .replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))
      .replace(WORD, wordHtml);
    n.replaceWith(...span.childNodes);
  }
}
