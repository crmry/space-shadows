'use strict';
const SpaceGame = (() => {
  const STORAGE_KEY = 'space-shadows-v1';
  // Rejection sampling avoids modulo bias. No Math.random fallback.
  function randomInt(n, rng = globalThis.crypto) {
    if (!Number.isInteger(n) || n < 1 || n > 0x100000000) throw new RangeError('Invalid range');
    const v = new Uint32Array(1), limit = 0x100000000 - (0x100000000 % n);
    do { rng.getRandomValues(v); } while (v[0] >= limit);
    return v[0] % n;
  }
  function shuffle(list, rng) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) { const j = randomInt(i + 1, rng); [copy[i], copy[j]] = [copy[j], copy[i]]; }
    return copy;
  }
  function remaining(objects, seen, rng) { const used = new Set(seen); return shuffle(objects.filter(o => !used.has(o.id)), rng); }
  const visual = o => ({round:'round',ringed:'round',rock:'rock',star:'star',cluster:'cluster',constellation:'constellation',spiral:'galaxy',galaxy:'galaxy',nebula:'nebula',probe:'hardware',hubble:'hardware',telescope:'hardware',station:'hardware',dish:'hardware',webb:'hardware',sputnik:'hardware',lander:'lander',capsule:'capsule',person:'person',rocket:'rocket',rover:'rover',helicopter:'helicopter',comet:'comet'})[o.family] || o.family;
  function choices(objects, correct, count, rng, excluded = []) {
    const used = new Set([correct.id, ...excluded]);
    let candidates = objects.filter(o => !used.has(o.id) && visual(o) !== visual(correct) && o.category !== correct.category);
    const result = [correct];
    while (result.length < count && candidates.length) { const o = candidates[randomInt(candidates.length, rng)]; result.push(o); candidates = candidates.filter(c => visual(c) !== visual(o) && c.category !== o.category); }
    if (result.length !== count) throw Error('Not enough distinct choices');
    return shuffle(result, rng);
  }
  function cleanState(raw, objects) {
    const valid = new Set(objects.map(o => o.id));
    const seen = [...new Set(Array.isArray(raw?.seen) ? raw.seen.filter(id => valid.has(id)) : [])];
    return {seen, stars: Math.min(seen.length, Math.max(0, Number.isInteger(raw?.stars) ? raw.stars : 0)), count: raw?.count === 3 ? 3 : 2};
  }
  function markShown(state, obj) { if (state.seen.includes(obj.id)) throw Error('Object already shown'); state.seen.push(obj.id); }
  function init(objects, doc = document) {
    const $ = id => doc.getElementById(id);
    let state; let storageAvailable = true;
    try { state = cleanState(JSON.parse(localStorage.getItem(STORAGE_KEY)), objects); } catch { state = cleanState(null, objects); storageAvailable = false; }
    const persist = () => { if (storageAvailable) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { storageAvailable = false; } } $('storage-note').hidden = storageAvailable; };
    let queue = remaining(objects, state.seen), current = null, revealed = false, wrong = new Set(), options = [];
    const updateScore = () => { $('stars').textContent = state.stars; $('progress-text').textContent = `${state.seen.length} of ${objects.length}`; $('progress').value = state.seen.length; $('progress').max = objects.length; };
    function complete() { current = null; $('play').hidden = true; $('complete').hidden = false; $('final-stars').textContent = `Stars earned: ${state.stars}`; updateScore(); $('complete-title').focus(); }
    function renderChoices() {
      const host = $('answers'); host.replaceChildren();
      for (const option of options) {
        const b = doc.createElement('button'); b.type = 'button'; b.className = 'answer'; b.textContent = option.name;
        if (wrong.has(option.id)) { b.disabled = true; b.classList.add('wrong'); }
        if (revealed) { b.disabled = true; if (option.id === current.id) b.classList.add('correct'); }
        b.addEventListener('click', () => guess(option,b)); host.append(b);
      }
    }
    function next() {
      if (!queue.length) { complete(); return; }
      current = queue.shift(); markShown(state,current); persist(); // Save when presented, not when answered.
      revealed = false; wrong = new Set(); options = choices(objects,current,state.count);
      $('play').hidden = false; $('complete').hidden = true; $('object-image').src = current.image; $('object-image').classList.add('shadow'); $('object-image').alt = 'A mystery space illustration';
      $('question').textContent = 'What is this space shadow?'; $('message').textContent = "Choose an answer when you're ready.";
      $('fact').hidden = true; $('fact').textContent = ''; $('clue').hidden = true; $('clue').textContent = '';
      $('clue-button').disabled = false; $('show-button').disabled = false; $('next').disabled = true;
      renderChoices(); updateScore();
    }
    function guess(option, button) {
      if (revealed || wrong.has(option.id)) return;
      if (option.id === current.id) { reveal(true); return; }
      wrong.add(option.id); button.disabled = true; button.classList.add('wrong'); $('message').textContent = 'Not this one. Try another.';
      // A wrong answer changes only that option and the feedback message.
    }
    function reveal(correct) {
      if (revealed || !current) return;
      revealed = true; if (correct) state.stars++; persist(); updateScore();
      $('object-image').classList.remove('shadow'); $('object-image').alt = `Illustration of ${current.name}`;
      const name = ['Sun','Moon','International Space Station'].includes(current.name) ? `the ${current.name}` : current.name;
      $('message').textContent = correct ? `Yes! It is ${name}.` : `It is ${name}.`;
      $('clue').hidden = true; $('fact').textContent = current.fact; $('fact').hidden = false;
      $('clue-button').disabled = true; $('show-button').disabled = true; $('next').disabled = false; renderChoices();
    }
    $('clue-button').addEventListener('click', () => { if (current && !revealed) { $('clue').textContent = current.clue; $('clue').hidden = false; $('clue-button').disabled = true; } });
    $('show-button').addEventListener('click', () => reveal(false));
    $('next').addEventListener('click', () => { if (revealed) next(); });
    $('again').addEventListener('click', () => { state = {seen:[],stars:0,count:state.count}; persist(); queue = remaining(objects, state.seen); next(); });
    for (const radio of doc.querySelectorAll('input[name="choices"]')) {
      radio.checked = Number(radio.value) === state.count;
      radio.addEventListener('change', () => {
        if (!radio.checked) return;
        state.count = Number(radio.value); persist();
        if (current && !revealed) { options = choices(objects,current,state.count,undefined,[...wrong]); renderChoices(); }
      });
    }
    persist(); next();
  }
  return {randomInt, shuffle, remaining, choices, cleanState, markShown, init, visual};
})();
if (typeof module !== 'undefined') module.exports = SpaceGame;
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => SpaceGame.init(SPACE_OBJECTS));
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('./sw.js').catch(() => {});
}
