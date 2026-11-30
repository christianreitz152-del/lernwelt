// Übungstyp: Frage + mehrere Antwortknöpfe. Jede Aufgabe hat
// { prompt, say?, answer, options } – options enthält die richtige Antwort.
import { speak, speakAll, stopSpeaking } from '../speech.js';

export function runRound({ root, tasks, settings, onFinish }) {
  let i = 0, correct = 0;

  function show() {
    const t = tasks[i];
    const options = shuffle([...t.options]);
    root.innerHTML = `
      <div class="progress"><div style="width:${(i / tasks.length) * 100}%"></div></div>
      <div class="card">
        <button class="speak-btn" aria-label="Frage und Antworten vorlesen">🔊 Vorlesen</button>
        <div class="question">${t.prompt}</div>
        <div class="answers">
          ${options.map(o => `<button class="answer">${o}</button>`).join('')}
        </div>
        <div class="feedback" aria-live="polite"></div>
      </div>`;
    const sayText = t.say || stripTags(t.prompt);
    const answerBtns = [...root.querySelectorAll('.answer')];
    const clearHl = () => answerBtns.forEach(b => b.classList.remove('reading'));
    // Eine Taste liest Frage und alle Antwortmöglichkeiten vor.
    // Die gerade vorgelesene Antwort wird markiert, damit Wort und Klang zusammenpassen.
    const readAll = () => speakAll([
      { text: sayText, onstart: clearHl },
      { text: 'Die Antworten sind:' },
      ...answerBtns.map(b => ({ text: stripTags(b.innerHTML), onstart: () => { clearHl(); b.classList.add('reading'); } })),
    ], clearHl);
    root.querySelector('.speak-btn').onclick = readAll;
    if (settings.readAloud) readAll();

    let firstTry = true;
    root.querySelectorAll('.answer').forEach(btn => {
      btn.onclick = () => {
        stopSpeaking(); clearHl();
        const fb = root.querySelector('.feedback');
        if (String(btn.textContent) === String(t.answer)) {
          btn.classList.add('correct');
          if (firstTry) correct++;
          fb.textContent = pick(['Super! 🎉', 'Richtig! ⭐', 'Klasse! 💪', 'Genau! 🌟']);
          speak(fb.textContent.replace(/[^\p{L}! ]/gu, ''), settings.readAloud);
          root.querySelectorAll('.answer').forEach(b => b.disabled = true);
          setTimeout(() => { i++; i < tasks.length ? show() : onFinish({ correct, total: tasks.length }); }, 1100);
        } else {
          firstTry = false;
          btn.classList.add('wrong');
          btn.disabled = true;
          fb.textContent = 'Fast! Probier es nochmal.';
        }
      };
    });
  }
  show();
}

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const stripTags = s => s.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]*>/g, '').trim();
