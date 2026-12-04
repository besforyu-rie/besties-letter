/* A little world, just for Vis — app logic (vanilla JS, no build step) */
(() => {
  'use strict';
  const C = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const h = (tag, props = {}, text) => {
    const e = document.createElement(tag);
    Object.assign(e, props);
    if (text != null) e.textContent = text;
    return e;
  };

  /* ---------- router ---------- */
  const screens = $$('.screen');
  const backBtn = $('#backBtn'), brand = $('#brand');
  const NO_BACK = ['lock', 'gift', 'room'];
  const inits = {};
  function show(id) {
    screens.forEach(s => s.classList.toggle('on', s.id === id));
    document.body.dataset.screen = id;
    const back = !NO_BACK.includes(id);
    backBtn.hidden = !back;
    brand.hidden = back;
    window.scrollTo(0, 0);
    if (inits[id]) inits[id]();
  }
  backBtn.addEventListener('click', () => show('room'));
  $$('[data-go]').forEach(b => b.addEventListener('click', () => show(b.dataset.go)));

  /* ---------- helpers ---------- */
  function sparkle(container, glyphs, n = 14, o = {}) {
    const sp = o.spread || 1, rise = o.rise || 1;
    const colors = ['#e58fa8', '#ffe79a', '#bfd8a8', '#a4bfd1', '#c99a6b'];
    container.innerHTML = '';
    for (let i = 0; i < n; i++) {
      const b = h('b', {}, glyphs[i % glyphs.length]);
      b.style.left = Math.random() * 100 + '%';
      b.style.top = Math.random() * 100 + '%';
      b.style.color = colors[i % colors.length];
      b.style.setProperty('--dx', (Math.random() * 40 - 20) * sp + 'px');
      b.style.setProperty('--dy', (Math.random() * -50 - 10) * rise + 'px');
      b.style.fontSize = (16 + Math.random() * 14) + 'px';
      b.style.setProperty('--r', (Math.random() * 90 - 45) + 'deg');
      b.style.animationDelay = (Math.random() * .5) + 's';
      container.appendChild(b);
    }
  }
  // Load photos from the project root and keep the existing placeholder if a file fails.
  function loadPhoto(box, src) {
    if (!box) return;
    box.classList.remove('has-img');
    box.querySelector('img')?.remove();
    box.dataset.photoError = '';
    if (!src) return;

    const img = new Image();
    img.alt = '';
    img.decoding = 'async';
    img.onload = () => {
      box.classList.add('has-img');
      box.dataset.photoError = '';
      box.appendChild(img);
    };
    img.onerror = () => {
      box.classList.remove('has-img');
      box.dataset.photoError = 'true';
      console.warn('[photo gagal dimuat]', src, '— periksa nama file dan lokasi assets');
    };
    // Resolve relative to index.html, not to the current nested URL.
    img.src = new URL(src.replace(/^\.\//, ''), document.baseURI).href;
  }
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  /* ---------- lock ---------- */
  const boxes = $$('#codeBoxes i'), cb = $('#codeBoxes');
  const lockTitle = $('#lockTitle'), lockSub = $('#lockSub'), lockHint = $('#lockHint');
  let entry = '', locked = false;
  function paintCode() {
    boxes.forEach((b, i) => { b.classList.toggle('on', i < entry.length); b.textContent = i < entry.length ? '♥' : ''; });
  }
  function resetLock() {
    entry = ''; locked = false; paintCode();
    cb.classList.remove('err', 'ok');
    lockTitle.textContent = 'knock, knock...';
    lockSub.textContent = 'enter your four-digit secret';
    lockHint.textContent = C.hint; lockHint.classList.remove('err');
  }
  function submit() {
    if (locked || entry.length < 4) return;
    locked = true;
    if (entry === C.passcode) {
      cb.classList.add('ok');
      lockTitle.textContent = 'welcome in ♡';
      lockSub.textContent = 'a little something is waiting...';
      setTimeout(() => show('gift'), 900);
    } else {
      cb.classList.add('err');
      lockTitle.textContent = 'hmm, not quite';
      lockHint.textContent = C.hint; lockHint.classList.add('err');
      setTimeout(resetLock, 900);
    }
  }
  function press(k) {
    if (locked) return;
    if (k === 'clear') { entry = ''; paintCode(); }
    else if (k === 'ok') submit();
    else if (entry.length < 4) { entry += k; paintCode(); if (entry.length === 4) setTimeout(submit, 250); }
  }
  $$('#keypad button').forEach(b => b.addEventListener('click', () => press(b.dataset.k || b.textContent)));
  document.addEventListener('keydown', e => {
    if (document.body.dataset.screen !== 'lock') return;
    if (/^\d$/.test(e.key)) press(e.key);
    else if (e.key === 'Backspace') { if (!locked) { entry = entry.slice(0, -1); paintCode(); } }
    else if (e.key === 'Enter') press('ok');
  });
  inits.lock = resetLock;
  loadPhoto($('.lock-polaroid .ph'), $('.lock-polaroid .ph').dataset.src);
  resetLock();

  /* ---------- gift ---------- */
  const giftStage = $('#giftStage'), giftBtn = $('#giftBtn');
  let giftOpen = false, giftOpenedAt = 0, giftTimer = 0;
  function openGift() {
    if (giftOpen) { show('room'); return; }
    giftOpen = true; giftOpenedAt = Date.now();
    giftStage.classList.add('open');
    const G = ['✦', '♡', '✧', '★', '♥'];
    sparkle($('#giftConfetti'), G, 34, { spread: 3.2, rise: 2.8 });
    // a second, softer wave of floating hearts
    giftTimer = setTimeout(() => { if (giftOpen) sparkle($('#giftConfetti'), G, 22, { spread: 2.4, rise: 2.2 }); }, 1500);
    $('#giftTitle').textContent = `Happy Birthday, ${C.toName}! ♡`;
    $('#giftSub').textContent = 'Surprise! Your little world is ready.';
    $('#giftHelp').textContent = 'your gift is open! press the button below ↓';
    $('#giftHelp').classList.add('hl');
    giftBtn.textContent = 'step into your room';
    giftBtn.classList.add('cta');
  }
  giftStage.addEventListener('click', () => {
    if (!giftOpen) openGift();
    else if (Date.now() - giftOpenedAt > 900) show('room');   // tapping the opened gift also walks in
  });
  giftBtn.addEventListener('click', openGift);
  inits.gift = () => {
    clearTimeout(giftTimer);
    giftOpen = false; giftStage.classList.remove('open'); $('#giftConfetti').innerHTML = '';
    $('#giftHelp').classList.remove('hl'); giftBtn.classList.remove('cta');
    $('#giftTitle').textContent = `Happy Birthday, ${C.toName}!`;
    $('#giftSub').textContent = 'A little paper, a little ribbon, a lot of love.';
    $('#giftHelp').textContent = 'click to open your gift';
    giftBtn.textContent = 'open my gift ♡';
  };

  /* ---------- player ---------- */
  const audio = $('#audio'), S = C.songs;
  const seek = $('#seek'), playBtn = $('#playBtn'), vinyl = $('#vinyl'), toggle = $('#musicToggle');
  let idx = 0, playing = false, pos = 0, useAudio = false;
  const dur = () => (useAudio && isFinite(audio.duration) ? audio.duration : S[idx].duration);
  function paintTrack() {
    const s = S[idx];
    $('#npTitle').textContent = s.title;
    $('#npArtist').textContent = s.artist.toUpperCase();
    $('#npLabel').textContent = (playing ? 'NOW PLAYING' : 'PAUSED') + ' · SIDE A';
    playBtn.textContent = playing ? 'pause' : 'play';
    vinyl.classList.toggle('spin', playing);
    $$('#trackList li').forEach((li, i) => li.classList.toggle('on', i === idx));
    toggle.setAttribute('aria-pressed', playing);
    toggle.textContent = playing ? `♫ now playing · ${s.title}` : '♫ music off · quiet little moments';
    paintTime();
  }
  function paintTime() {
    $('#tCur').textContent = fmt(pos); $('#tDur').textContent = fmt(dur());
    seek.value = (pos / dur()) * 100 || 0;
  }
  function load(i) {
    idx = (i + S.length) % S.length; pos = 0; useAudio = false;
    audio.src = S[idx].src;
    if (playing) tryPlay();
    paintTrack();
  }
  function tryPlay() {
    audio.play().then(() => { useAudio = true; }).catch(() => { useAudio = false; });
  }
  function setPlaying(v) {
    playing = v;
    if (v) { if (!audio.src) audio.src = S[idx].src; tryPlay(); } else audio.pause();
    paintTrack();
  }
  audio.addEventListener('ended', () => load(idx + 1));
  setInterval(() => {
    if (!playing) return;
    pos = useAudio ? audio.currentTime : pos + .25;
    if (!useAudio && pos >= dur()) { load(idx + 1); return; }
    paintTime();
  }, 250);
  S.forEach((s, i) => {
    const li = h('li'), b = h('button', {}, `${String(i + 1).padStart(2, '0')} ${s.title}`);
    b.appendChild(h('em', {}, fmt(s.duration)));
    b.addEventListener('click', () => { playing = true; load(i); });
    li.appendChild(b); $('#trackList').appendChild(li);
  });
  playBtn.addEventListener('click', () => setPlaying(!playing));
  $('#prevBtn').addEventListener('click', () => load(idx - 1));
  $('#nextBtn').addEventListener('click', () => load(idx + 1));
  seek.addEventListener('input', () => {
    pos = (seek.value / 100) * dur();
    if (useAudio) audio.currentTime = pos;
    paintTime();
  });
  toggle.addEventListener('click', () => setPlaying(!playing));
  paintTrack();

  /* ---------- memories ---------- */
  function renderAlbum() {
    const album = $('#album'); album.innerHTML = '';
    C.photos.forEach(p => {
      const f = h('figure', { className: 'polaroid', tabIndex: 0 });
      f.append(h('span', { className: 'tape' }));
      const ph = h('div', { className: 'photo ph' }); ph.innerHTML = '<span>your photo<br>belongs here</span>';
      f.append(ph, h('figcaption', {}, p.caption));
      loadPhoto(ph, p.src);
      const open = () => openMemory(p);
      f.addEventListener('click', open);
      f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') open(); });
      album.appendChild(f);
    });
  }
  function openMemory(p) {
    $('#album').hidden = true; $('#memOpen').hidden = false; $('#memHelp').hidden = true;
    loadPhoto($('#memPhoto'), p.src);
    $('#memCap').textContent = p.caption;
    $('#memNote').textContent = p.note;
    $('#memDate').textContent = p.date;
  }
  function closeMemory() { $('#album').hidden = false; $('#memOpen').hidden = true; $('#memHelp').hidden = false; }
  $('#memBack').addEventListener('click', closeMemory);
  inits.memories = () => { renderAlbum(); closeMemory(); };

  /* ---------- letters ---------- */
  let curLetter = null;
  function showLetterList() {
    $('#envelopes').hidden = false; $('#lettersHelp').hidden = false;
    $('#lettersTitle').hidden = false; $('#lettersSub').hidden = false;
    $('#letterOpening').hidden = true; $('#letterView').hidden = true;
  }
  inits.letters = () => {
    const box = $('#envelopes'); box.innerHTML = '';
    C.letters.forEach(l => {
      const b = h('button', { className: 'env' });
      b.innerHTML = '<svg viewBox="0 0 160 100" aria-hidden="true"><use href="#i-envelope"/></svg>';
      b.appendChild(h('span', {}, l.label));
      b.addEventListener('click', () => {
        curLetter = l;
        box.hidden = true; $('#lettersHelp').hidden = true;
        $('#lettersTitle').hidden = true; $('#lettersSub').hidden = true;
        $('#letterOpening').hidden = false;
      });
      box.appendChild(b);
    });
    showLetterList();
  };
  $('#unfoldBtn').addEventListener('click', () => {
    const body = $('#letterBody'); body.innerHTML = '';
    curLetter.body.forEach(t => body.appendChild(h('p', { className: 'script' }, t)));
    $('#letterSign').textContent = `${C.letterSignoff} ${C.fromName} ♡`;
    $('#letterOpening').hidden = true; $('#letterView').hidden = false;
  });
  $('#letterBack').addEventListener('click', showLetterList);

  /* ---------- star jar ---------- */
  const opened = new Set();
  const STAR = 'M0-10L3-3L10-2L4 2L6 10L0 5L-6 10L-4 2L-10-2L-3-3Z';
  const STAR_COLORS = ['#ffe79a', '#f4c2cf', '#bfd8a8', '#a4bfd1', '#d8c8e8'];
  function openStar(i) {
    opened.add(i);
    $('#starText').textContent = C.stars[i];
    $('#starNote').hidden = false; $('#jarSide').hidden = true;
    $('#starCount').textContent = `stars opened: ${opened.size}/${C.stars.length}`;
    paintJar();
  }
  function paintJar() {
    const svg = $('#jarSvg'); svg.innerHTML = '';
    el('rect', { x: 30, y: 6, width: 100, height: 22, fill: '#dab388', stroke: '#694654', 'stroke-width': 3 }, svg);
    el('path', { d: 'M38 28 H122 V44 Q146 56 146 84 V212 Q146 232 126 232 H34 Q14 232 14 212 V84 Q14 56 38 44 Z',
      fill: 'rgba(187,209,222,.35)', stroke: '#694654', 'stroke-width': 3 }, svg);
    el('path', { d: 'M28 80 V190', stroke: '#fff', 'stroke-opacity': .6, 'stroke-width': 4, 'stroke-linecap': 'round' }, svg);
    C.stars.forEach((_, i) => {
      const col = i % 4, row = Math.floor(i / 4);
      const x = 38 + col * 28 + (row % 2) * 8, y = 214 - row * 28;
      const g = el('g', { class: 'star', transform: `translate(${x} ${y}) rotate(${(i * 37) % 40 - 20})`, tabindex: 0, role: 'button', 'aria-label': `star ${i + 1}` }, svg);
      el('path', { d: STAR, fill: STAR_COLORS[i % 5], stroke: '#694654', 'stroke-width': 1.6, 'stroke-linejoin': 'round',
        opacity: opened.has(i) ? .35 : 1 }, g);
      g.addEventListener('click', () => openStar(i));
      g.addEventListener('keydown', e => { if (e.key === 'Enter') openStar(i); });
    });
  }
  $('#starBtn').addEventListener('click', () => {
    let pool = C.stars.map((_, i) => i).filter(i => !opened.has(i));
    if (!pool.length) { opened.clear(); pool = C.stars.map((_, i) => i); }
    openStar(pool[Math.floor(Math.random() * pool.length)]);
  });
  inits.jar = () => { $('#starNote').hidden = true; $('#jarSide').hidden = false; $('#starCount').textContent = `stars opened: ${opened.size}/${C.stars.length}`; paintJar(); };

  /* ---------- profile ---------- */
  const AV = ['....hhhhhhhh....', '...hhhhhhhhhh...', '..hhhhhhhhhhhh..', '..hhssssssssshh.', '..hssesssssessh.',
    '..hssssbssbsssh.', '..hhsssmmsssshh.', '...hhssssssshh..', '....hhsssssh....', '....pppppppp....',
    '...pppppppppp...', '..spppppppppps..', '..spppppppppps..', '...pppppppppp...', '...pppppppppp...',
    '..pppppppppppp..', '..pppppppppppp..', '....ss....ss....', '....ss....ss....', '...oooo..oooo...'];
  const AVC = { h: '#694654', s: '#ffd9bf', e: '#3b2f5c', b: '#f4a3b5', m: '#c4566f', p: '#e58fa8', o: '#68577d' };
  inits.profile = () => {
    const P = C.profile;
    if (P.photo) $('#avatar').src = P.photo;   // ganti foto lewat config.js → profile.photo
    $('#pTitle').textContent = P.title; $('#pBday').textContent = P.birthday; $('#pZodiac').textContent = P.zodiac;
    $('#pFav').textContent = P.favorites;
    [['#loved', P.loved], ['#liked', P.liked]].forEach(([sel, list]) => {
      const box = $(sel); box.innerHTML = ''; list.forEach(t => box.appendChild(h('span', {}, t)));
    });
  };

  /* ---------- cake ---------- */
  let blown = false;
  function drawCake() {
    const svg = $('#cakeSvg'); svg.innerHTML = '';
    const root = el('g', { class: 'cake-bob' }, svg);
    const r = (x, y, w, hh, f, p = root) => el('rect', { x, y, width: w, height: hh, fill: f }, p);
    r(10, 160, 160, 10, '#a4bfd1');                       // plate
    r(24, 112, 132, 48, '#dab388'); r(24, 112, 132, 8, '#fff4e6'); // bottom tier
    r(48, 72, 84, 40, '#f4c2cf'); r(48, 72, 84, 8, '#fff4e6');     // top tier
    [34, 58, 82, 106, 130].forEach((x, i) => {
      const d = r(x, 128, 8, 8, ['#ffe79a', '#e58fa8', '#bfd8a8', '#a4bfd1', '#ffe79a'][i]);
      d.setAttribute('class', 'twinkle'); d.style.animationDelay = (i * .35) + 's';
    });
    [60, 84, 108].forEach((x, i) => {
      const d = r(x, 88, 6, 6, '#e58fa8');
      d.setAttribute('class', 'twinkle'); d.style.animationDelay = (i * .5 + .2) + 's';
    });
    [62, 86, 110].forEach((x, i) => {
      r(x, 46, 6, 26, ['#a4bfd1', '#ffe79a', '#e58fa8'][i]);
      if (!blown) {
        const gl = el('circle', { cx: x + 3, cy: 38, r: 13, fill: '#ffe79a', opacity: .3, class: 'glow' }, root);
        gl.style.animationDelay = (i * .2) + 's';
        const f = el('g', { class: 'flame' }, root); f.style.animationDelay = (i * .12) + 's';
        r(x, 30, 6, 14, '#ffb347', f); r(x + 2, 36, 2, 8, '#fff4e6', f);
      } else {                                              // little smoke puffs after the wish
        [0, 1].forEach(k => {
          const p = r(x + 1 + k * 2, 36, 3, 3, '#cdbfd0');
          p.setAttribute('class', 'smoke'); p.style.animationDelay = (i * .12 + k * .25) + 's';
        });
      }
    });
  }
  function cakeAmbient() {
    const box = $('#cakeAmbient'); box.innerHTML = '';
    const colors = ['#e58fa8', '#ffe79a', '#bfd8a8', '#a4bfd1'];
    for (let i = 0; i < 10; i++) {
      const b = h('b', {}, ['✦', '♡', '✧'][i % 3]);
      b.style.left = (Math.random() * 100) + '%'; b.style.top = (20 + Math.random() * 70) + '%';
      b.style.color = colors[i % 4]; b.style.animationDelay = (Math.random() * 3.4) + 's';
      box.appendChild(b);
    }
  }
  $('#cakeBtn').addEventListener('click', () => {
    if (blown) { show('bloom'); return; }
    blown = true; drawCake();
    $('#cakeStage').classList.add('wished');
    sparkle($('#cakeConfetti'), ['✦', '♡', '✧', '★', '♡'], 30, { spread: 3, rise: 2.6 });
    $('#cakeTitle').textContent = 'wish made. ✦';
    $('#cakeSub').textContent = 'I hope every single one comes true.';
    $('#cakeBtn').textContent = 'see what blooms next ♡';
  });
  inits.cake = () => {
    blown = false; drawCake(); cakeAmbient(); $('#cakeConfetti').innerHTML = '';
    $('#cakeStage').classList.remove('wished');
    $('#cakeTitle').textContent = 'close your eyes, make a wish.';
    $('#cakeSub').textContent = 'a little candle for a very big heart.';
    $('#cakeBtn').textContent = 'make a wish ✦';
  };

  /* ---------- bloom ---------- */
  inits.bloom = () => {
    $('#bloomTitle').textContent = C.bloomTitle;
    $('#bloomLines').innerHTML = C.bloomLines
  .split('\n')
  .map(line => `<p>${line}</p>`)
  .join('');
    $('#fromName').textContent = C.fromName;
  };
  $('#replayBtn').addEventListener('click', () => { opened.clear(); show('gift'); });

  show('lock');
})();
