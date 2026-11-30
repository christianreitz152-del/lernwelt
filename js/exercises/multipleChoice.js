// Übungstyp: Frage + mehrere Antwortknöpfe. Jede Aufgabe hat
// { prompt, say?, answer, options } – options enthält die richtige Antwort.
import { speak } from '../speech.js';

export function runRound({ root, tasks, settings, onFinish }) {
  let i = 0, correct = 0;

  function show() {
    const t = tasks[i];
    const options = shuffle([...t.options]);
    root.innerHTML = `
      <div class="progress"><div style="width:${(i / tasks.length) * 100}%"></div></div>
      <div class="card">
        <button class="speak" aria-label="Vorlesen">🔊</button>
        <div class="question">${t.prompt}</div>
        <div class="answers">
          ${options.map(o => `<button class="answer">${o}</button>`).join('')}
        </div>
        <div class="feedback" aria-live="polite"></div>
      </div>`;
    const sayText = t.say || stripTags(t.prompt);
    root.querySelector('.speak').onclick = () => speak(sayText, true);
    speak(sayText, settings.readAloud);

    let firstTry = true;
    root.querySelectorAll('.answer').forEach(btn => {
      btn.onclick = () => {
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
const stripTags = s => s.replace(/<[^>]*>/g, '');
