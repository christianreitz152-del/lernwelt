import { load, save } from './storage.js';
import { themen, faecher, klassen, themenFuerKlasse } from '../content/themen.js';
import { pickTasks } from './auswahl.js';
import { STUFEN } from '../content/helpers.js';
import { runRound } from './exercises/multipleChoice.js';
import { speak, stopSpeaking, setVoice, setRate, setPitch, germanVoices, onVoicesChanged } from './speech.js';
import { squishies, seltenheit, tueten } from '../content/squishies.js';
const WUNDERTUETE_PREIS = tueten[0].preis;
import { squishySvg } from './squishyArt.js';

const state = load();
const app = document.getElementById('app');
const homeBtn = document.getElementById('homeBtn');
const title = document.getElementById('title');

function applySettings() {
  setVoice(state.settings.voice);
  setRate(state.settings.rate);
  setPitch(state.settings.pitch);
  document.documentElement.style.setProperty('--font-scale', state.settings.fontScale);
  document.body.classList.toggle('calm', state.settings.calm);
  document.getElementById('starCount').textContent = state.stars;
}

const esc = t => t.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Beim ersten Start: Name abfragen. Er wird nur auf diesem Tablet gespeichert.
function askName() {
  homeBtn.hidden = true;
  title.textContent = 'Willkommen!';
  app.innerHTML = `<div class="card">
    <p style="font-size:1.4rem">Wie heißt du?</p>
    <input id="nameInput" class="name-input" maxlength="20" autocomplete="off">
    <br><button class="big-btn" id="nameOk">Los geht's!</button></div>`;
  speak('Hallo! Wie heißt du?', state.settings.readAloud);
  const ok = () => {
    const v = app.querySelector('#nameInput').value.trim();
    if (!v) return;
    state.name = esc(v); save(state); home();
  };
  app.querySelector('#nameOk').onclick = ok;
  app.querySelector('#nameInput').onkeydown = e => e.key === 'Enter' && ok();
}

let levelOffen = false; // Auswahl für Klasse und Stufe aufgeklappt?
function home() {
  homeBtn.hidden = true;
  title.textContent = state.name ? `Hallo ${state.name}!` : 'Hallo!';
  const tile = t => {
    const p = state.topics[t.id];
    return `<button class="tile" data-id="${t.id}">
      <span class="emoji">${t.emoji}</span><strong>${t.title}</strong>
      <span class="sub">${t.sub}${p ? ` · ${p.played}× geübt` : ''}</span></button>`;
  };
  const k = state.settings.klasse, stufe = state.settings.stufe;
  const eigene = themenFuerKlasse(k);
  // Für Klassen ohne eigene Inhalte vorerst die Übungen der 3. Klasse zeigen
  const liste = (eigene || themenFuerKlasse(3)).concat(state.settings.showEasy ? themen.filter(t => t.leicht) : []);
  // Klasse und Stufe lassen sich direkt oben auf der Startseite umstellen
  const wahl = (art, wert, text, an) => `<button class="level-btn ${an ? 'on' : ''}" data-${art}="${wert}" aria-pressed="${an}">${text}</button>`;
  const chip = `<button class="level-chip" id="levelChip" aria-expanded="${levelOffen}">🎓 Klasse ${k} · ${STUFEN[stufe]} ${levelOffen ? '▴' : '▾'}</button>
    <div class="level-panel" ${levelOffen ? '' : 'hidden'}>
      <div class="level-row">${Object.keys(klassen).map(x => wahl('klasse', x, `${x}. Klasse`, +x === k)).join('')}</div>
      <div class="level-row">${Object.entries(STUFEN).map(([v, n]) => wahl('stufe', v, n, +v === stufe)).join('')}</div>
    </div>`;
  const hinweis = eigene ? '' : `<p class="hinweis">Für Klasse ${k} gibt es noch keine eigenen Übungen. Bis dahin siehst du die Übungen der 3. Klasse.</p>`;
  app.innerHTML = chip + hinweis + faecher.filter(f => liste.some(t => t.fach === f.id)).map(f => `<h2 class="fach">${f.title}</h2>
    <div class="grid">${liste.filter(t => t.fach === f.id).map(tile).join('')}</div>`).join('');
  app.querySelector('#levelChip').onclick = () => { levelOffen = !levelOffen; home(); };
  app.querySelectorAll('.level-btn').forEach(b => b.onclick = () => {
    if (b.dataset.klasse) state.settings.klasse = +b.dataset.klasse; else state.settings.stufe = +b.dataset.stufe;
    save(state); home();
  });
  app.querySelectorAll('.tile').forEach(b => b.onclick = () => go('play', b.dataset.id));
}

function play(thema) {
  homeBtn.hidden = false;
  title.textContent = `${thema.emoji} ${thema.title}`;
  const tasks = pickTasks({ thema, n: state.settings.questionsPerRound, stufe: state.settings.stufe, history: state.history });
  save(state);
  runRound({
    root: app, tasks, settings: state.settings,
    silben: thema.silben !== false && (state.settings.silben === 'alle' || (state.settings.silben === 'deutsch' && ['lesen', 'sprache'].includes(thema.fach))),
    onFinish: ({ correct, total }) => {
      const earned = correct + 2; // 1 Stern pro richtiger Antwort + 2 Bonus fürs Durchhalten
      state.stars += earned;
      const p = state.topics[thema.id] ||= { played: 0, correct: 0 };
      p.played++; p.correct += correct;
      save(state); applySettings();
      const msg = correct === total ? 'Alles richtig! Wahnsinn!' : `Du hast ${correct} von ${total} beim ersten Versuch geschafft!`;
      app.innerHTML = `<div class="card">
        <div class="question pop">+${earned} ⭐</div>
        <p style="font-size:1.4rem">${msg}</p>
        <button class="big-btn" id="again">Nochmal</button>
        <button class="big-btn" id="back">Andere Übung</button>
        ${state.stars >= WUNDERTUETE_PREIS ? '<br><button class="big-btn gift" id="toCol">🎁 Wundertüte öffnen!</button>' : `<p class="sub">Noch ${WUNDERTUETE_PREIS - state.stars} ⭐ bis zur nächsten Wundertüte</p>`}</div>`;
      speak(msg, state.settings.readAloud);
      app.querySelector('#again').onclick = () => go('play', thema.id, true);
      app.querySelector('#back').onclick = goHome;
      app.querySelector('#toCol')?.addEventListener('click', () => go('collection', null, true));
    },
  });
}

function settings() {
  homeBtn.hidden = false;
  title.textContent = '⚙️ Einstellungen';
  const s = state.settings;
  app.innerHTML = `<div class="card settings">
    <label>Klasse
      <select id="klasse" class="name-input small">
        ${Array.from({ length: 10 }, (_, i) => i + 1).map(k => `<option value="${k}" ${k === s.klasse ? 'selected' : ''}>${k}. Klasse${themenFuerKlasse(k) ? '' : ' (kommt noch)'}</option>`).join('')}
      </select></label>
    <label>Stufe
      <select id="stufe" class="name-input small">
        ${Object.entries(STUFEN).map(([v, n]) => `<option value="${v}" ${Number(v) === s.stufe ? 'selected' : ''}>${n}</option>`).join('')}
      </select></label>
    <label>Name <input id="nm" class="name-input small" maxlength="20" value="${state.name || ''}"></label>
    <label>Schriftgröße <input type="range" id="fs" min="0.8" max="1.6" step="0.1" value="${s.fontScale}"></label>
    <label>Stimme <span class="voice-row">
      <select id="voice" class="name-input small"></select>
      <button class="speak-btn" id="voiceTest" type="button">▶️ Probe</button></span></label>
    <label>Stimm-Typ
      <select id="pitch" class="name-input small">
        ${[['1.7', '🐭 Mäuschen (sehr hell)'], ['1.35', '🧚 Hell'], ['1', '🙂 Normal'], ['0.7', '🐻 Tief'], ['0.45', '🦁 Sehr tief']]
          .map(([v, n]) => `<option value="${v}" ${Number(v) === Number(s.pitch) ? 'selected' : ''}>${n}</option>`).join('')}
      </select></label>
    <label>Vorlese-Tempo <input type="range" id="rate" min="0.6" max="1.2" step="0.05" value="${s.rate}"></label>
    <label>Aufgaben automatisch vorlesen (sonst nur mit der Taste 🔊) <input type="checkbox" id="ra" ${s.readAloud ? 'checked' : ''}></label>
    <label>Silbenschrift (Silben blau und rot)
      <select id="syl" class="name-input small">
        <option value="deutsch" ${s.silben === 'deutsch' ? 'selected' : ''}>nur Deutsch</option>
        <option value="alle" ${s.silben === 'alle' ? 'selected' : ''}>alle Fächer</option>
        <option value="aus" ${s.silben === 'aus' ? 'selected' : ''}>aus</option>
      </select></label>
    <label>Leichte Aufwärm-Übungen zeigen (Klasse 1–2) <input type="checkbox" id="easy" ${s.showEasy ? 'checked' : ''}></label>
    <label>Ruhiger Modus (keine Animationen, sanfte Farben) <input type="checkbox" id="calm" ${s.calm ? 'checked' : ''}></label>
    <label>Aufgaben pro Runde <input type="range" id="qpr" min="4" max="15" step="1" value="${s.questionsPerRound}"> <span id="qprv">${s.questionsPerRound}</span></label>
    <p class="sub" style="margin-top:20px">Einstellungen werden nur auf diesem Tablet gespeichert.</p>
    <div class="reset">
      <button class="big-btn danger" id="reset">Sterne und Squishies zurücksetzen</button>
      <div id="resetAsk" hidden>
        <p><b>Wirklich?</b> Alle Sterne, Squishies und der Übungsfortschritt werden gelöscht. Name und Einstellungen bleiben.</p>
        <button class="big-btn danger" id="resetYes">Ja, alles auf 0</button>
        <button class="big-btn" id="resetNo">Abbrechen</button>
      </div>
    </div>
  </div>`;
  const bind = (id, key, conv) => app.querySelector('#' + id).oninput = e => {
    s[key] = conv(e.target); save(state); applySettings();
    if (id === 'qpr') app.querySelector('#qprv').textContent = s[key];
  };
  app.querySelector('#nm').onchange = e => { state.name = esc(e.target.value.trim()); save(state); };
  bind('fs', 'fontScale', el => +el.value);
  bind('ra', 'readAloud', el => el.checked);
  bind('calm', 'calm', el => el.checked);
  bind('easy', 'showEasy', el => el.checked);
  bind('syl', 'silben', el => el.value);
  bind('klasse', 'klasse', el => +el.value);
  bind('stufe', 'stufe', el => +el.value);
  // Stimmen dieses Geräts anbieten
  const voiceSel = app.querySelector('#voice');
  const fillVoices = () => {
    const vs = germanVoices();
    voiceSel.innerHTML = `<option value="">Standard</option>` + vs.map(v =>
      `<option value="${esc(v.name)}" ${v.name === s.voice ? 'selected' : ''}>${esc(v.name)}${v.localService ? '' : ' (online)'}</option>`).join('');
  };
  fillVoices(); onVoicesChanged(() => voiceSel.isConnected && fillVoices());
  voiceSel.onchange = () => { s.voice = voiceSel.value; save(state); applySettings(); speak('Hallo! So klinge ich.'); };
  bind('rate', 'rate', el => +el.value);
  app.querySelector('#pitch').onchange = e => { s.pitch = +e.target.value; save(state); applySettings(); speak('Hallo! So klinge ich jetzt.'); };
  app.querySelector('#rate').onchange = () => speak('So schnell lese ich vor.');
  app.querySelector('#voiceTest').onclick = e => { e.preventDefault(); speak('Hallo! Ich lese dir die Aufgaben vor.'); };
  // Zurücksetzen mit Nachfrage auf der Seite (kein Browser-Dialog)
  const ask = app.querySelector('#resetAsk'), resetBtn = app.querySelector('#reset');
  resetBtn.onclick = () => { ask.hidden = false; resetBtn.hidden = true; };
  app.querySelector('#resetNo').onclick = () => { ask.hidden = true; resetBtn.hidden = false; };
  app.querySelector('#resetYes').onclick = () => {
    state.stars = 0; state.owned = []; state.topics = {}; state.history = {};
    save(state); applySettings();
    ask.innerHTML = '<p>✅ Alles ist wieder auf 0.</p>';
  };
  bind('qpr', 'questionsPerRound', el => +el.value);
}

// ---------- Squishy-Sammlung ----------
function collection() {
  homeBtn.hidden = false;
  title.textContent = '🧸 Meine Squishies';
  const missing = squishies.filter(q => !state.owned.includes(q.id));
  const bagHtml = t => {
    const can = state.stars >= t.preis && poolFor(t).length;
    return `<div class="bag">
      <div class="gift-bag ${can ? 'wiggle' : 'dim'}">${t.emoji}</div>
      <button class="big-btn" data-bag="${t.id}" ${can ? '' : 'disabled'}>${t.name}<br><small>${t.preis} ⭐</small></button>
      ${can || !poolFor(t).length ? '' : `<p class="sub">Noch ${t.preis - state.stars} ⭐</p>`}</div>`;
  };
  app.innerHTML = `
    <div class="card">
      <p>${state.owned.length} von ${squishies.length} gesammelt</p>
      ${missing.length ? `<div class="bags">${tueten.map(bagHtml).join('')}</div>` : '<p><b>Du hast alle Squishies! 🏆</b></p>'}
    </div>
    ${Object.entries(seltenheit).map(([rid, r]) => `
      <h2 class="fach" style="color:${r.color}">${r.name}</h2>
      <div class="shelf">${squishies.filter(q => q.rar === rid).map(q => {
        const have = state.owned.includes(q.id);
        return `<button class="slot ${have ? '' : 'locked'}" data-id="${q.id}" ${have ? '' : 'disabled'}>
          ${squishySvg(q, 110)}<span>${have ? q.name : '???'}</span></button>`;
      }).join('')}</div>`).join('')}`;
  app.querySelectorAll('[data-bag]').forEach(b => b.onclick = () => openGift(tueten.find(t => t.id === b.dataset.bag)));
  app.querySelectorAll('.slot:not(.locked)').forEach(b => b.onclick = () => {
    b.classList.remove('squish'); void b.offsetWidth; b.classList.add('squish');
    speak(squishies.find(q => q.id === b.dataset.id).name, state.settings.readAloud);
  });
}

// Squishies, die in einer Tüte noch stecken können (nur fehlende, nur erlaubte Seltenheiten)
function poolFor(tuete) {
  return squishies.filter(q => !state.owned.includes(q.id) && tuete.weights[q.rar] > 0);
}

function drawSquishy(tuete) {
  const pool = poolFor(tuete).map(q => ({ q, w: tuete.weights[q.rar] }));
  let r = Math.random() * pool.reduce((a, p) => a + p.w, 0);
  for (const p of pool) { if ((r -= p.w) <= 0) return p.q; }
  return pool[pool.length - 1].q;
}

function openGift(tuete) {
  const q = drawSquishy(tuete);
  state.stars -= tuete.preis;
  state.owned.push(q.id);
  save(state); applySettings();
  app.innerHTML = `<div class="card reveal">
    <div class="gift-bag shake-open">${tuete.emoji}</div>
    <div class="new-squishy" hidden>
      <p class="rar big" style="background:${seltenheit[q.rar].color}">${seltenheit[q.rar].name}</p>
      <div class="pop">${squishySvg(q, 220)}</div>
      <h2>${q.name}</h2>
      <button class="big-btn" id="toShelf">In die Vitrine stellen</button>
    </div></div>`;
  setTimeout(() => {
    if (!app.querySelector('.reveal')) return;
    app.querySelector('.gift-bag').hidden = true;
    app.querySelector('.new-squishy').hidden = false;
    const wow = q.rar === 'legendaer' ? 'Wahnsinn, ein legendäres Squishy! ' : q.rar === 'super' ? 'Wow, super selten! ' : 'Juhu! ';
    speak(`${wow}Du hast ${q.name} bekommen!`, state.settings.readAloud);
  }, state.settings.calm ? 200 : 1300);
  app.querySelector('#toShelf').onclick = collection;
}

// ---------- Navigation ----------
// Jede Seite bekommt einen Eintrag im Browser-Verlauf. So springt die Zurück-Taste
// des Tablets immer eine Seite zurück statt die App zu verlassen.
// Die Startseite ist immer der unterste Eintrag (depth 0).
const views = {
  home: () => home(),
  play: id => play(themen.find(t => t.id === id)),
  settings: () => settings(),
  collection: () => collection(),
};
function render(st) {
  stopSpeaking();
  (views[st?.view] || views.home)(st?.arg);
  window.scrollTo(0, 0);
}
function go(view, arg = null, replace = false) {
  const depth = (history.state?.depth || 0) + (replace ? 0 : 1);
  const st = { view, arg, depth };
  replace ? history.replaceState(st, '') : history.pushState(st, '');
  render(st);
}
function goHome() {
  const d = history.state?.depth || 0;
  d > 0 ? history.go(-d) : render({ view: 'home' });
}
window.addEventListener('popstate', e => render(e.state));
const goOrStay = view => go(view, null, history.state?.view === view);

homeBtn.onclick = goHome;
document.getElementById('collectionBtn').onclick = () => goOrStay('collection');
document.getElementById('settingsBtn').onclick = () => goOrStay('settings');
applySettings();
history.replaceState({ view: 'home', depth: 0 }, '');
state.name ? home() : askName();

if ('serviceWorker' in navigator) {
  // Neue Version gefunden: einmal neu laden, damit sie sofort angezeigt wird.
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController && !reloaded) { reloaded = true; location.reload(); }
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {});
}
