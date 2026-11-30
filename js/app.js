import { load, save } from './storage.js';
import { themen, faecher } from '../content/themen.js';
import { generators } from './generators.js';
import { runRound } from './exercises/multipleChoice.js';
import { speak } from './speech.js';
import { squishies, seltenheit, tueten } from '../content/squishies.js';
const WUNDERTUETE_PREIS = tueten[0].preis;
import { squishySvg } from './squishyArt.js';

const state = load();
const app = document.getElementById('app');
const homeBtn = document.getElementById('homeBtn');
const title = document.getElementById('title');

function applySettings() {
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

function home() {
  homeBtn.hidden = true;
  title.textContent = state.name ? `Hallo ${state.name}!` : 'Hallo!';
  const tile = t => {
    const p = state.topics[t.id];
    return `<button class="tile" data-id="${t.id}">
      <span class="emoji">${t.emoji}</span><strong>${t.title}</strong>
      <span class="sub">${t.sub}${p ? ` · ${p.played}× geübt` : ''}</span></button>`;
  };
  app.innerHTML = faecher.map(f => `<h2 class="fach">${f.title}</h2>
    <div class="grid">${themen.filter(t => t.fach === f.id).map(tile).join('')}</div>`).join('');
  if (!state.settings.showEasy) app.innerHTML = faecher.filter(f => themen.some(t => t.fach === f.id && !t.leicht)).map(f => `<h2 class="fach">${f.title}</h2>
    <div class="grid">${themen.filter(t => t.fach === f.id && !t.leicht).map(tile).join('')}</div>`).join('');
  app.querySelectorAll('.tile').forEach(b => b.onclick = () => play(themen.find(t => t.id === b.dataset.id)));
}

function buildTasks(thema, n) {
  if (thema.generator) return Array.from({ length: n }, () => generators[thema.generator](thema.params || {}));
  const pool = [...thema.tasks].sort(() => Math.random() - 0.5);
  return pool.slice(0, Math.min(n, pool.length));
}

function play(thema) {
  homeBtn.hidden = false;
  title.textContent = `${thema.emoji} ${thema.title}`;
  const tasks = buildTasks(thema, state.settings.questionsPerRound);
  runRound({
    root: app, tasks, settings: state.settings,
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
      app.querySelector('#again').onclick = () => play(thema);
      app.querySelector('#back').onclick = home;
      app.querySelector('#toCol')?.addEventListener('click', collection);
    },
  });
}

function settings() {
  homeBtn.hidden = false;
  title.textContent = '⚙️ Einstellungen';
  const s = state.settings;
  app.innerHTML = `<div class="card settings">
    <label>Name <input id="nm" class="name-input small" maxlength="20" value="${state.name || ''}"></label>
    <label>Schriftgröße <input type="range" id="fs" min="0.8" max="1.6" step="0.1" value="${s.fontScale}"></label>
    <label>Aufgaben automatisch vorlesen (sonst nur mit der Taste 🔊) <input type="checkbox" id="ra" ${s.readAloud ? 'checked' : ''}></label>
    <label>Leichte Aufwärm-Übungen zeigen (Klasse 1–2) <input type="checkbox" id="easy" ${s.showEasy ? 'checked' : ''}></label>
    <label>Ruhiger Modus (keine Animationen, sanfte Farben) <input type="checkbox" id="calm" ${s.calm ? 'checked' : ''}></label>
    <label>Aufgaben pro Runde <input type="range" id="qpr" min="4" max="15" step="1" value="${s.questionsPerRound}"> <span id="qprv">${s.questionsPerRound}</span></label>
    <p class="sub" style="margin-top:20px">Einstellungen werden nur auf diesem Tablet gespeichert.</p>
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
    app.querySelector('.gift-bag').hidden = true;
    app.querySelector('.new-squishy').hidden = false;
    const wow = q.rar === 'legendaer' ? 'Wahnsinn, ein legendäres Squishy! ' : q.rar === 'super' ? 'Wow, super selten! ' : 'Juhu! ';
    speak(`${wow}Du hast ${q.name} bekommen!`, state.settings.readAloud);
  }, state.settings.calm ? 200 : 1300);
  app.querySelector('#toShelf').onclick = collection;
}

homeBtn.onclick = home;
document.getElementById('collectionBtn').onclick = collection;
document.getElementById('settingsBtn').onclick = settings;
applySettings();
state.name ? home() : askName();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
