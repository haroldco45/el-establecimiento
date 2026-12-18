// Locutor: lee la página en voz alta (Web Speech API), resalta lo que lee y muestra subtítulos.
(() => {
  const synth = window.speechSynthesis;
  const box = document.getElementById('locutor');
  if (!synth || !box) { if (box) box.style.display = 'none'; return; }

  const TX = {
    es: { listen: 'Escuchar', pause: 'Pausa', resume: 'Seguir', stop: 'Detener', next: 'Siguiente', hello: 'Hola, soy su locutor. Le voy a leer la página.', bye: 'Eso es todo. Gracias por escuchar. Comparta la app.', news: 'Ahora, las noticias de hoy.', name: 'Locutor', nov: 'Su teléfono no tiene voz en español instalada.' },
    en: { listen: 'Listen', pause: 'Pause', resume: 'Resume', stop: 'Stop', next: 'Next', hello: 'Hi, I am your newsreader. I will read this page to you.', bye: 'That is all. Thanks for listening. Share the app.', news: 'Now, today\'s news.', name: 'Newsreader', nov: 'Your phone has no English voice installed.' }
  };
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'es');
  const tx = () => TX[lang()];

  const $ = s => document.querySelector(s);
  const btnPlay = $('#locPlay'), btnStop = $('#locStop'), btnNext = $('#locNext'), sub = $('#locSub'), face = $('#locFace');
  const ORDER = ['que', 'real', 'miradas', 'hoy'];
  let queue = [], idx = 0, state = 'idle', current = null, voices = [];

  const loadVoices = () => { voices = synth.getVoices(); };
  loadVoices(); if (synth.onvoiceschanged !== undefined) synth.onvoiceschanged = loadVoices;
  function pickVoice() {
    const l = lang();
    const pref = l === 'es' ? ['es-CO', 'es-US', 'es-MX', 'es-419', 'es-ES', 'es'] : ['en-US', 'en-GB', 'en'];
    for (const p of pref) { const v = voices.find(v => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith(p.toLowerCase())); if (v) return v; }
    return null;
  }

  // Texto hablado: limpia símbolos que suenan raro
  function speakable(t) {
    return t.replace(/\s+/g, ' ')
      .replace(/(\d+)\s*\/\s*100/g, lang() === 'es' ? '$1 de 100' : '$1 out of 100')
      .replace(/·|\/\/\//g, ', ')
      .replace(/\$\s?/g, '')
      .replace(/\s=\s/g, lang() === 'es' ? ' es ' : ' is ')
      .trim();
  }
  // Partir en frases cortas (Chrome corta los textos largos)
  function sentences(t) {
    const parts = t.match(/[^.!?;:]+[.!?;:]?/g) || [t];
    const out = []; let cur = '';
    for (const p of parts) { if ((cur + p).length > 180 && cur) { out.push(cur.trim()); cur = p; } else cur += p; }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function collect(section) {
    const items = [];
    const add = (el, text) => { text = speakable(text || el.innerText || ''); if (text.length > 1) sentences(text).forEach(s => items.push({ el, text: s })); };
    if (section === 'hero') {
      const h = document.querySelector('.hero'); add(h.querySelector('.big'), (h.querySelector('.big').innerText + ' ' + h.querySelector('h1').innerText)); add(h.querySelector('p')); return items;
    }
    const sec = document.getElementById(section); if (!sec) return items;
    if (section === 'hoy') {
      items.push({ el: sec.querySelector('h2'), text: tx().news });
      add(sec.querySelector('.hoy'));
      sec.querySelectorAll('.nw').forEach((a, i) => { if (i < 8) { const s = a.querySelector('strong'), f = a.querySelector('small'); add(a, (s ? s.innerText : '') + '. ' + (f ? f.innerText.split('·')[0] : '')); } });
      return items;
    }
    sec.querySelectorAll('h2, h3, p, .step, .card, .it, .q, li, .photo .cap, .chips').forEach(el => {
      if (el.closest('.card') && el !== el.closest('.card') && el.tagName !== 'A') return; // la tarjeta se lee entera
      if (el.closest('.step') && el !== el.closest('.step')) return;
      if (el.closest('.it') && el !== el.closest('.it')) return;
      if (el.classList.contains('src')) return;
      if (el.offsetParent === null) return;
      if (el.classList.contains('card')) {
        const num = el.querySelector('.num'); const h = el.querySelector('h3'); const p = el.querySelector('p');
        add(el, [num && num.dataset.to ? num.dataset.to.replace('.', lang() === 'es' ? ',' : '.') + (num.dataset.suf || '') : '', h ? h.innerText : '', p ? p.innerText : ''].join('. '));
        return;
      }
      if (el.classList.contains('chips')) { add(el, [...el.children].map(c => c.innerText).join(', ')); return; }
      add(el);
    });
    return items;
  }

  function buildQueue(fromTab) {
    queue = []; idx = 0;
    const start = Math.max(0, ORDER.indexOf(fromTab));
    if (start === 0) { queue.push({ el: null, text: tx().hello }); collect('hero').forEach(i => queue.push(i)); }
    ORDER.slice(start).forEach(id => queue.push({ tab: id }));
    queue.push({ el: null, text: tx().bye });
  }

  function activeTab() { const b = document.querySelector('#tabs button.on'); return b ? b.dataset.tab : 'que'; }
  function goTab(id) {
    const b = document.querySelector(`#tabs button[data-tab="${id}"]`);
    if (b && !b.classList.contains('on')) { b.dataset.byLoc = '1'; b.click(); }
  }
  function mark(el) {
    if (current) current.classList.remove('loc-on');
    current = el;
    if (el) { el.classList.add('loc-on'); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  }

  function speakNext() {
    if (state !== 'playing') return;
    if (idx >= queue.length) return stop(true);
    const it = queue[idx++];
    if (it.tab) {
      goTab(it.tab);
      // al cambiar de pestaña se vuelve a armar lo que sigue con lo que se ve
      const rest = collect(it.tab); let j = idx; while (j < queue.length && !queue[j].tab && queue[j].text !== tx().bye) j++;
      queue.splice(idx, j - idx, ...rest);
      return setTimeout(speakNext, 450);
    }
    mark(it.el); sub.textContent = it.text;
    const u = new SpeechSynthesisUtterance(it.text);
    const v = pickVoice(); if (v) u.voice = v; u.lang = v ? v.lang : (lang() === 'es' ? 'es-CO' : 'en-US');
    u.rate = 1.02; u.pitch = 1;
    u.onstart = () => box.classList.add('talking');
    u.onend = () => { box.classList.remove('talking'); if (state === 'playing') setTimeout(speakNext, 120); };
    u.onerror = e => { box.classList.remove('talking'); if (state === 'playing' && e.error !== 'interrupted' && e.error !== 'canceled') setTimeout(speakNext, 120); };
    synth.speak(u);
  }

  function labels() {
    btnPlay.textContent = state === 'playing' ? tx().pause : state === 'paused' ? tx().resume : tx().listen;
    btnStop.textContent = tx().stop; btnNext.textContent = tx().next;
    $('#locName').textContent = tx().name;
    box.classList.toggle('open', state !== 'idle');
  }
  function play() {
    if (state === 'paused') { state = 'playing'; synth.resume(); if (!synth.speaking) speakNext(); labels(); return; }
    synth.cancel(); state = 'playing'; buildQueue(activeTab());
    if (!voices.length) loadVoices();
    labels(); speakNext();
  }
  function pause() { state = 'paused'; synth.pause(); box.classList.remove('talking'); labels(); }
  function stop(done) {
    state = 'idle'; synth.cancel(); box.classList.remove('talking'); mark(null); sub.textContent = ''; labels();
  }
  function next() { if (state === 'idle') return; synth.cancel(); state = 'playing'; labels(); setTimeout(speakNext, 80); }

  btnPlay.onclick = () => (state === 'playing' ? pause() : play());
  face.onclick = () => (state === 'playing' ? pause() : play());
  btnStop.onclick = () => stop();
  btnNext.onclick = next;
  // Si la persona cambia de pestaña a mano o cambia el idioma, el locutor se detiene
  document.getElementById('tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.byLoc) { delete b.dataset.byLoc; return; } if (state !== 'idle') stop(); });
  document.getElementById('btnLang').addEventListener('click', () => { if (state !== 'idle') stop(); setTimeout(labels, 50); });
  // Chrome en Android a veces se queda "pausado": un empujón periódico
  setInterval(() => { if (state === 'playing' && synth.speaking && !synth.paused) { synth.pause(); synth.resume(); } }, 12000);
  window.addEventListener('pagehide', () => synth.cancel());

  // Foto real del locutor (la trae el robot)
  const img = new Image();
  img.onload = () => { face.style.backgroundImage = `url("${img.src}")`; face.classList.add('photo-ok'); };
  img.onerror = () => { const i2 = new Image(); i2.onload = () => { face.style.backgroundImage = `url("${i2.src}")`; face.classList.add('photo-ok'); }; i2.src = './img/locutor.jpg'; };
  img.src = 'https://raw.githubusercontent.com/haroldco45/el-establecimiento/main/img/locutor.jpg';
  labels();
})();
