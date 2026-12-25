// Übungstyp: Frage + mehrere Antwortknöpfe. Jede Aufgabe hat
// { prompt, say?, answer, options, optionSay? } – options enthält die richtige Antwort.
// tipp: kurze Hilfe, die nach einer falschen Antwort erscheint (mit eigener Vorlese-Taste).
// optionSay: { Antwort: 'so wird sie vorgelesen' } für Fälle wie Buchstaben oder Zeichen.
import { speak, speakAll, stopSpeaking } from '../speech.js';
import { applySilben } from '../silben.js';

export function runRound({ root, tasks, settings, silben = false, onFinish }) {
  let i = 0, correct = 0;

  function show() {
    const t = tasks[i];
    const options = shuffle([...t.options]);
    root.innerHTML = `
      <div class="progress"><div style="width:${(i / tasks.length) * 100}%"></div></div>
      <div class="card">
        <button class="speak-btn" aria-label="Frage und Antworten vorlesen">🔊 Vorlesen</button>
        <div class="question">${t.prompt}</div>
        <div class="answers ${options.some(o => stripTags(String(o)).length > 16) ? 'wide' : ''}">
          ${options.map((o, k) => `<div class="answer-wrap">
            <button class="answer" data-k="${k}">${o}</button>
            <button class="answer-speak" data-k="${k}" aria-label="Antwort vorlesen">🔊</button></div>`).join('')}
        </div>
        <div class="feedback" aria-live="polite"></div>
        <div class="tipp" hidden></div>
      </div>`;
    if (silben) root.querySelectorAll('.question, .answer').forEach(applySilben);
    const sayText = t.say || stripTags(t.prompt);
    const answerBtns = [...root.querySelectorAll('.answer')];
    const spoken = k => (t.optionSay && t.optionSay[options[k]]) || stripTags(String(options[k]));
    const clearHl = () => answerBtns.forEach(b => b.classList.remove('reading'));
    // Eine Taste liest Frage und alle Antwortmöglichkeiten vor.
    // Die gerade vorgelesene Antwort wird markiert, damit Wort und Klang zusammenpassen.
    const readAll = () => speakAll([
      { text: sayText, onstart: clearHl },
      { text: 'Die Antworten sind:' },
      ...answerBtns.map((b, k) => ({ text: spoken(k), lang: t.optionLang, onstart: () => { clearHl(); b.classList.add('reading'); } })),
    ], clearHl);
    root.querySelector('.speak-btn').onclick = readAll;
    // Kleine Taste neben jeder Antwort: liest nur diese eine Antwort vor.
    root.querySelectorAll('.answer-speak').forEach(sb => sb.onclick = () => {
      const b = answerBtns[+sb.dataset.k];
      speakAll([{ text: spoken(+sb.dataset.k), lang: t.optionLang, onstart: () => { clearHl(); b.classList.add('reading'); } }], clearHl);
    });
    if (settings.readAloud) readAll();

    const showTipp = (box, text) => {
      if (!box.hidden) return;
      box.hidden = false;
      box.innerHTML = '<span>💡 </span><span class="tipp-text"></span><button class="answer-speak" aria-label="Tipp vorlesen">🔊</button>';
      const span = box.querySelector('.tipp-text');
      span.textContent = text;
      if (silben) applySilben(span);
      box.querySelector('button').onclick = () => { clearHl(); speak(tippSay(text)); };
    };

    let firstTry = true;
    root.querySelectorAll('.answer').forEach(btn => {
      btn.onclick = () => {
        stopSpeaking(); clearHl();
        const fb = root.querySelector('.feedback');
        if (String(options[+btn.dataset.k]) === String(t.answer)) {
          btn.classList.add('correct');
          if (firstTry) correct++;
          fb.textContent = pick(['Super! 🎉', 'Richtig! ⭐', 'Klasse! 💪', 'Genau! 🌟']);
          speak(fb.textContent.replace(/[^\p{L}! ]/gu, ''), settings.readAloud);
          root.querySelectorAll('.answer').forEach(b => b.disabled = true);
          setTimeout(() => {
            if (!btn.isConnected) return; // Seite wurde inzwischen verlassen (z. B. Zurück-Taste)
            i++; i < tasks.length ? show() : onFinish({ correct, total: tasks.length });
          }, 1100);
        } else {
          firstTry = false;
          btn.classList.add('wrong');
          btn.disabled = true;
          fb.textContent = 'Fast! Probier es nochmal.';
          if (t.tipp) showTipp(root.querySelector('.tipp'), t.tipp);
        }
      };
    });
  }
  show();
}

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const tippSay = s => s.replace(/(\d)\u202f(?=\d)/g, '$1').replace(/ · /g, ' mal ').replace(/ : /g, ' geteilt durch ').replace(/ − /g, ' minus ').replace(/ \+ /g, ' plus ').replace(/ = /g, ' ist ');
const stripTags = s => s.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]*>/g, '').trim();
