/* MEW (My English Way, «Мяу! Английский с котёнком») — сама игра: экраны, задания, звук, сохранение прогресса в телефоне. */
(function () {
  'use strict';

  var C = window.CONTENT;
  var KEY = 'mew:v1';
  var IMG = {
    main: 'img/cat-main.webp?v=26',
    happy: 'img/cat-happy.webp?v=26',
    notice: 'img/cat-notice.webp',      // шаг «Заметь»
    try: 'img/cat-try.webp?v=26',            // шаг «Попробуй»
    detective: 'img/cat-detective.webp',
    mechanic: 'img/cat-mechanic.webp',
    thinking: 'img/cat-thinking.webp?v=26',
    surprised: 'img/cat-surprised.webp?v=26',
    proud: 'img/cat-proud.webp?v=26',
    student: 'img/kitten-student.webp?v=26', // друг котёнка, рыжий полосатый
    sleep: 'img/cat-sleep.webp',
    purr: 'img/cat-happy-3.webp',           // довольно жмурится: когда гладят на главном экране            // спит клубочком: все секреты пройдены, выход из уровня
    peek: 'img/peek.webp',                  // выглядывает из-за края карточки уголка
    yarn: 'img/yarn-ball.webp'              // клубок: «Повторение», конец нитки прогресса
  };
  /* тонкие силуэты котят для украшения: 1 сидит спиной, 2 спит, 3 тянется, 4 выглядывает, 5 с клубком, 6 идёт */
  function sil(n, cls) { return '<img class="sil ' + (cls || '') + '" src="img/sil-' + n + '.webp" alt="" aria-hidden="true">'; }
  /* разные котята для окошка ответа: показываются по очереди, один и тот же два раза подряд не выпадает */
  var MOODS = {
    ok: [IMG.happy, 'img/cat-happy-2.webp', 'img/cat-happy-3.webp'],
    bad: [IMG.surprised, 'img/cat-oops-1.webp', 'img/cat-oops-2.webp', 'img/cat-oops-3.webp']
  };
  /* «мешочек»: каждый котёнок выпадает по разу в случайном порядке, потом мешочек набирается заново */
  var moodBag = { ok: [], bad: [] };
  var lastMood = {};
  function moodPic(ok) {
    var key = ok ? 'ok' : 'bad';
    var bag = moodBag[key];
    if (!bag.length) {
      bag.push.apply(bag, MOODS[key].slice().sort(function () { return Math.random() - .5; }));
      if (bag.length > 1 && bag[bag.length - 1] === lastMood[key]) bag.unshift(bag.pop());
    }
    lastMood[key] = bag.pop();
    return lastMood[key];
  }
  var app = document.getElementById('app');
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  /* ---------- прогресс в памяти телефона ---------- */

  function fresh() {
    return { v: 1, onboarded: false, catName: '', steps: {}, cards: [], ratings: [], mute: false,
      days: [], room: {}, roomSeen: [], lifeDone: 0, kidName: '', kidGirl: false, slow: false, lampOff: false, roomHide: [], roomPos: {},
      lifeWait: false, lifePhoto: '', lifeAlbum: [], parentPin: '', pinResetAt: 0, mist: {} };
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      return raw ? Object.assign(fresh(), JSON.parse(raw)) : fresh();
    } catch (e) { return fresh(); }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* память переполнена или запрещена */ }
  }
  var S = load();
  /* дни с котёнком для тех, кто играл до появления счётчика: берём даты пройденных уровней */
  if (!S.days.length) {
    Object.keys(S.steps).forEach(function (k) {
      var at = S.steps[k] && S.steps[k].at;
      if (at) { var d = dayKey(new Date(at)); if (S.days.indexOf(d) < 0) S.days.push(d); }
    });
  }
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* не страшно */ }

  function catName() { return S.catName || 'Зефир'; }
  /* друг (или подруга) котёнка, которому дочка объясняет секреты; имя и пол выбирает сама при первой встрече */
  function kidName() { return S.kidName || C.kittenName; }
  function kidGirl() { return !!(S.kidName && S.kidGirl); }
  function gk(m, f) { return kidGirl() ? f : m; }
  function fillKid(t) {
    return t.replace(/\{K\}/g, kidName()).replace(/\{([^{}|]*)\|([^{}|]*)\}/g, function (_, m, f) { return kidGirl() ? f : m; });
  }
  /* в текстах уровней {K} и {он|она} заменяются на имя и род друга; исходники хранятся рядом, чтобы имя можно было поменять */
  function applyKid(o) {
    o = o || C;
    Object.keys(o).forEach(function (k) {
      var v = o[k];
      if (typeof v === 'string') {
        if (!o.__src) Object.defineProperty(o, '__src', { value: {}, enumerable: false });
        if (o.__src[k] === undefined && v.indexOf('{') > -1) o.__src[k] = v;
        if (o.__src[k] !== undefined) o[k] = fillKid(o.__src[k]);
      } else if (v && typeof v === 'object') applyKid(v);
    });
  }
  applyKid();

  /* ---------- значки ---------- */

  var ICONS = {
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    move: '<path d="M12 3v18M3 12h18"/><path d="M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',
    speaker: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19"/><path d="M9 7.5h6"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8"/><path d="m16 7 2.5 2.5"/><path d="m14 9 2 2"/>',
    folder: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    swap: '<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>',
    repeat: '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
    seal: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
    house: '<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v9.5h12V10"/><path d="M10 19.5v-5h4v5"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M3 9h18M12 9v11"/><path d="M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>'
  };
  var STAR = '<path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.1 6.45L12 17.45 6.2 20.5l1.1-6.45L2.6 9.45l6.5-.95z"/>';

  function icon(n) { return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + '</svg>'; }
  function star(got) { return '<svg class="icon fill' + (got ? ' got' : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + STAR + '</svg>'; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffled(arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function isLatin(s) { return /^[A-Za-z]/.test(s); }

  /* ---------- голос ---------- */

  var Voice = {
    voice: null,
    pick: function () {
      if (!('speechSynthesis' in window)) return;
      var vs = window.speechSynthesis.getVoices();
      if (!vs.length) return;
      var en = vs.filter(function (v) { return /^en([-_]|$)/i.test(v.lang); });
      var pref = [/samantha/i, /google us english/i, /karen/i, /daniel/i, /aria/i, /jenny/i, /zira/i, /en[-_]us/i, /en[-_]gb/i];
      var best = null;
      for (var i = 0; i < pref.length && !best; i++) {
        best = en.filter(function (v) { return pref[i].test(v.name) || pref[i].test(v.lang); })[0] || null;
      }
      this.voice = best || en[0] || null;
    },
    /* скорость: обычная и медленная. Медленно читает, если включено в настройках,
       или если ребёнок сам нажал на то же слово ещё раз (второе, третье… нажатие подряд — медленно).
       Чтение котёнком в начале задания нажатием не считается. */
    RATE: 0.82, SLOW: 0.45, GAP: 750, SLOW_GAP: 1200,
    tapText: '', tapAt: 0, seq: 0, started: false, cur: null,
    tap: function (text, el) {
      text = String(text);
      var now = Date.now();
      /* повтор считается, только если прошлое слово правда прозвучало: иначе это не «ещё раз», а «не услышала» */
      var again = text === this.tapText && now - this.tapAt < 12000 && this.started;
      this.tapText = text; this.tapAt = now;
      if (again && !S.slow) toast('Читаю медленно');
      this.speak(text, el, again);
    },
    speak: function (text, el, forceSlow) {
      if (!('speechSynthesis' in window)) { toast('Этот браузер не умеет произносить слова'); return; }
      text = String(text);
      var slow = !!(S.slow || forceSlow);
      /* пары вроде «cap|cape»: каждое слово отдельно, с паузой, чтобы не сливались */
      var parts = text.split('|').map(function (x) { return x.trim(); }).filter(Boolean);
      var self = this;
      var my = ++this.seq;
      this.started = false;
      if (!this.voice) this.pick();
      try {
        var synth = window.speechSynthesis;
        /* если голос ещё говорил, после cancel() нужна короткая пауза: иначе новое слово телефон проглатывает */
        var busy = synth.speaking || synth.pending;
        synth.cancel();
        if (el) el.classList.add('speaking');
        var off = function () { if (el) el.classList.remove('speaking'); };
        var guard = setTimeout(off, 3500 * parts.length * (slow ? 1.6 : 1) + 1500);
        var retried = false, retryT = 0;
        var say = function (k) {
          if (my !== self.seq) return;
          var u = new SpeechSynthesisUtterance(parts[k]);
          self.cur = u; /* держим ссылку: иначе браузер может «потерять» фразу посреди чтения */
          u.lang = (self.voice && self.voice.lang) || 'en-US';
          if (self.voice) u.voice = self.voice;
          u.rate = slow ? self.SLOW : self.RATE;
          var next = function () {
            if (my !== self.seq) return;
            if (k + 1 < parts.length) setTimeout(function () { say(k + 1); }, slow ? self.SLOW_GAP : self.GAP);
            else { clearTimeout(guard); off(); }
          };
          var t0 = Date.now();
          u.onstart = function () { if (my === self.seq) { self.started = true; clearTimeout(retryT); } };
          /* некоторые телефоны не сообщают о начале чтения: если фраза длилась заметное время, значит прозвучала */
          u.onend = function () { if (my === self.seq && Date.now() - t0 > 400) { self.started = true; clearTimeout(retryT); } next(); };
          u.onerror = function (ev) {
            if (my !== self.seq || (ev && (ev.error === 'interrupted' || ev.error === 'canceled'))) return;
            clearTimeout(guard); off();
          };
          synth.speak(u);
          if (synth.paused) synth.resume();
          /* голос не заговорил — пробуем ещё раз сами, чтобы ребёнку не пришлось нажимать снова */
          if (k === 0 && !retried) {
            retryT = setTimeout(function () {
              if (my !== self.seq || self.started) return;
              retried = true;
              synth.cancel();
              setTimeout(function () { say(0); }, 90);
            }, 1300);
          }
        };
        if (busy) setTimeout(function () { say(0); }, 90); else say(0);
      } catch (e) { /* голос недоступен */ }
    }
  };
  if ('speechSynthesis' in window) {
    Voice.pick();
    window.speechSynthesis.onvoiceschanged = function () { Voice.pick(); };
    /* первое касание экрана «будит» голос (беззвучной фразой) и звук:
       на айфоне без этого котёнок не может заговорить сам в начале задания */
    var wake = function () {
      document.removeEventListener('pointerdown', wake, true);
      try {
        var synth = window.speechSynthesis;
        if (!synth.speaking && !synth.pending) {
          var u = new SpeechSynthesisUtterance(' ');
          u.volume = 0; u.lang = 'en-US';
          synth.speak(u);
        }
      } catch (e) { /* не страшно */ }
      try { Sfx.get(); } catch (e) { /* не страшно */ }
    };
    document.addEventListener('pointerdown', wake, true);
  }

  /* ---------- звуки и вибрация ---------- */

  var Sfx = {
    ctx: null,
    get: function () {
      if (S.mute) return null;
      if (!this.ctx) {
        var A = window.AudioContext || window.webkitAudioContext;
        if (!A) return null;
        this.ctx = new A();
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    },
    note: function (freq, t0, dur, type, vol) {
      var c = this.get();
      if (!c) return;
      var o = c.createOscillator();
      var g = c.createGain();
      var t = c.currentTime + t0;
      o.type = type || 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.1, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + dur + 0.03);
    },
    tap: function () { this.note(620, 0, 0.06, 'sine', 0.04); },
    ok: function () { this.note(784, 0, 0.16, 'triangle', 0.1); this.note(1175, 0.09, 0.28, 'triangle', 0.1); },
    bad: function () { this.note(330, 0, 0.16, 'sine', 0.08); this.note(262, 0.1, 0.24, 'sine', 0.07); },
    /* мурлыканье: низкий мягкий звук, который «дрожит» ~24 раза в секунду */
    purr: function () {
      var c = this.get();
      if (!c || this.purring) return;
      this.purring = true;
      var self = this;
      var t = c.currentTime;
      var o = c.createOscillator(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain(), f = c.createBiquadFilter();
      o.type = 'sawtooth'; o.frequency.value = 52;
      f.type = 'lowpass'; f.frequency.value = 260;
      lfo.frequency.value = 24; lg.gain.value = 0.035;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.045, t + 0.25);
      g.gain.linearRampToValueAtTime(0.0001, t + 1.1);
      lfo.connect(lg); lg.connect(g.gain);
      o.connect(f); f.connect(g); g.connect(c.destination);
      o.start(t); lfo.start(t); o.stop(t + 1.15); lfo.stop(t + 1.15);
      setTimeout(function () { self.purring = false; }, 1000);
    },
    win: function () {
      var self = this;
      [523, 659, 784, 1047].forEach(function (f, i) { self.note(f, i * 0.11, 0.32, 'triangle', 0.09); });
    }
  };
  function buzz(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* нет вибрации */ } }

  var toastTimer;
  function toast(msg) {
    var t = $('.toast');
    if (!t) {
      t = document.createElement('div');
      t.className = 'toast';
      t.setAttribute('role', 'status');
      document.body.appendChild(t);
    }
    t.textContent = msg;
    requestAnimationFrame(function () { t.classList.add('show'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  /* перевод из словарика: одно слово или список через запятую (все слова должны быть в словарике) */
  function trOf(text) {
    var D = window.DICT || {};
    var parts = String(text || '').toLowerCase().split(/[,.|]\s*/).filter(Boolean);
    if (!parts.length) return '';
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var w = parts[i].trim();
      if (!/^[a-z]+$/.test(w) || !D[w]) return '';
      out.push(D[w]);
    }
    return out.join(', ');
  }

  /* любое английское слово с data-say произносится по нажатию,
     а под словом появляется перевод (кроме кнопки «Как читает …» у друга) */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-say]');
    if (!b) return;
    Voice.tap(b.getAttribute('data-say'), b);
    b.classList.add('heard');
    if (b.classList.contains('say') && !b.hasAttribute('data-notr') && !b.querySelector('.tr')) {
      var tr = trOf(b.getAttribute('data-say'));
      var label = b.querySelector('.say-text');
      if (tr && label) label.insertAdjacentHTML('beforeend', '<small class="tr" lang="ru">' + esc(tr) + '</small>');
    }
    b.dispatchEvent(new CustomEvent('heard', { bubbles: true }));
  });

  /* ---------- кусочки разметки ---------- */

  var ACTORS = { '🐶': 'собака', '🐱': 'кошка', '👧': 'девочка' };

  function sayBtn(text, html, cls) {
    var say = text.replace(/\s*→\s*/g, '|');
    return '<button class="say' + (cls ? ' ' + cls : '') + '" data-say="' + esc(say) + '" lang="en">' +
      icon('speaker') + '<span class="say-text"><span>' + (html || esc(text)) + '</span></span></button>';
  }
  function markE(w) { return esc(w.slice(0, -1)) + '<span class="e">e</span>'; }
  function markPart(w, part) {
    var i = w.indexOf(part);
    if (i < 0) return esc(w);
    return esc(w.slice(0, i)) + '<span class="e">' + esc(part) + '</span>' + esc(w.slice(i + part.length));
  }

  function sceneHTML(sc, cls) {
    var label = (ACTORS[sc[0]] || '') + ' ' + sc[1] + ' ' + (ACTORS[sc[2]] || '');
    return '<div class="scene' + (cls ? ' ' + cls : '') + '" role="img" aria-label="' + esc(label) + '">' +
      '<span class="actor">' + sc[0] + '</span>' +
      '<span class="act">' + esc(sc[1]) + '<svg class="icon" viewBox="0 0 40 22" aria-hidden="true"><path d="M3 11h32M29 5l6 6-6 6"/></svg></span>' +
      '<span class="actor">' + sc[2] + '</span></div>';
  }

  function blkHTML(w, role, extra) {
    var label = C.roles[role];
    return '<span class="blk ' + role + (extra ? ' ' + extra : '') + '" lang="en">' + esc(w) +
      (label ? '<small>' + label + '</small>' : '') + '</span>';
  }
  function sentenceText(blocks) { var x = blocks.map(function (b) { return b[0]; }).join(' '); return /[.?!]$/.test(x) ? x : x + '.'; }
  function sentenceRow(blocks, anim) {
    return '<div class="en-line"><div class="sentence">' +
      blocks.map(function (b) { return blkHTML(b[0], b[1], anim ? 'in' : ''); }).join('') +
      '</div><button class="say-mini" data-say="' + esc(sentenceText(blocks)) + '" aria-label="Послушать">' + icon('speaker') + '</button></div>';
  }
  function enLine(text) {
    if (text.indexOf('___') > -1) {
      return '<div class="en-line" lang="en"><span class="en-text">' + esc(text).replace('___', '<span class="gap">?</span>') + '</span></div>';
    }
    return '<div class="en-line" lang="en"><span class="en-text">' + esc(text) + '</span>' +
      '<button class="say-mini" data-say="' + esc(text) + '" aria-label="Послушать">' + icon('speaker') + '</button></div>';
  }
  /* шаг «Научи»: на экране только друг, сверху; он говорит от себя */
  function isKidStep() { return !!(R && R.s && R.s.id === 'student'); }
  function kittenHTML(inner, means, verb) {
    if (isKidStep()) return '<div class="kid-card">' + inner + (means ? '<div class="means">' + esc(means) + '</div>' : '') + '</div>';
    return '<div class="kitten"><img src="' + IMG.student + '" alt=""><div class="kbubble">' +
      '<div class="who">' + esc(kidName()) + ' ' + (verb || gk('написал', 'написала')) + ':</div>' + inner +
      (means ? '<div class="means">' + esc(means) + '</div>' : '') + '</div></div>';
  }
  function optsHTML(options, row) {
    return '<div class="opts' + (row ? ' row' : '') + '">' + options.map(function (o, i) {
      var content = o.scene ? sceneHTML(o.scene) : esc(o.text);
      var lang = o.text && isLatin(o.text) ? ' lang="en"' : '';
      return '<button class="opt" data-i="' + i + '"' + lang + '>' + content + '</button>';
    }).join('') + '</div>';
  }

  /* ---------- правила игры: что открыто, что пройдено ---------- */

  var REAL = C.rules.filter(function (r) { return !r.soon; });
  function ruleById(id) { return C.rules.filter(function (r) { return r.id === id; })[0]; }
  /* две ветки дел: чтение и предложения; номер дела считается внутри своей ветки */
  var TRACKS = [['read', 'Чтение', 'Как читать английские буквы'], ['gram', 'Предложения', 'Как строить фразу']];
  function trackName(id) { return TRACKS.filter(function (x) { return x[0] === id; })[0][1]; }
  function caseNo(r) { return C.rules.filter(function (x) { return x.track === r.track; }).indexOf(r) + 1; }
  function caseLabel(r) { return trackName(r.track) + ', секрет ' + caseNo(r); }
  function stepKey(r, s) { return r.id + ':' + s.id; }
  function stepDone(rid, sid) { var x = S.steps[rid + ':' + sid]; return !!(x && x.done); }
  function ruleOpen(r) { return !r.soon && (!r.unlock || stepDone(r.unlock.rule, r.unlock.step)); }
  function stepOpen(r, i) { return ruleOpen(r) && (i === 0 || stepDone(r.id, r.steps[i - 1].id)); }
  function stepTitle(s) { return C.steps[s.id].title; }
  function stepShort(s) { return C.steps[s.id].short || C.steps[s.id].title; }
  function ruleStars(r) {
    return r.steps.reduce(function (n, s) { return n + ((S.steps[stepKey(r, s)] || {}).stars || 0); }, 0);
  }
  /* ---------- остановки «Повторение» между секретами и работа над ошибками ----------
     Остановка открывается, когда все её секреты пройдены целиком. Внутри — задания из этих секретов вперемешку,
     сначала те, где ребёнок ошибался. Ошибки: S.mist['секрет:шаг:номер'] = 1; стирается верным ответом в другой раз (не сразу при «Ещё разок»). */
  var REVIEWS = (C.reviews || []).filter(function (rv) { return rv.rules.every(function (id) { var r = ruleById(id); return r && !r.soon; }); });
  function rvRules(rv) { return rv.rules.map(ruleById); }
  function rvKey(rv) { return 'rv:' + rv.id; }
  function rvOpen(rv) { return rvRules(rv).every(function (r) { return r.steps.every(function (s) { return stepDone(r.id, s.id); }); }); }
  function rvStars(rv) { return (S.steps[rvKey(rv)] || {}).stars || 0; }
  function rvDone(rv) { var x = S.steps[rvKey(rv)]; return !!(x && x.done); }
  function rvById(id) { return REVIEWS.filter(function (rv) { return rv.id === id; })[0]; }
  function rvRange(rv) { var n = rvRules(rv).map(caseNo); return n.length > 1 ? 'Секреты ' + n[0] + '–' + n[n.length - 1] : 'Секрет ' + n[0]; }
  function yarnIco() { return '<img class="yarn-ico" src="' + IMG.yarn + '" alt="">'; }
  function mistMap() { return S.mist && typeof S.mist === 'object' ? S.mist : (S.mist = {}); }
  var NO_ANSWER = { rule: 1, compare: 1, pairs: 1, letters: 1, groups: 1 };
  function rvPool(rv) {
    var m = mistMap(), pool = [];
    rvRules(rv).forEach(function (r) {
      r.steps.forEach(function (s) {
        if (!stepDone(r.id, s.id)) return;
        s.tasks.forEach(function (t, k) {
          if (NO_ANSWER[t.type]) return;
          var key = r.id + ':' + s.id + ':' + k, n = m[key] || 0;
          if (!t.review && !n) return;
          pool.push({ t: t, k: k, r: r, s: s, key: key, n: n });
        });
      });
    });
    return pool;
  }
  function rvMistakes(rv) { return rvPool(rv).filter(function (x) { return x.n > 0; }).length; }
  function mistakesWord(n) { var a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 'задание' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'задания' : 'заданий'; }
  /* первая открытая и ещё не пройденная остановка — её котёнок предлагает на главном */
  function nextReview() { return REVIEWS.filter(function (rv) { return rvOpen(rv) && !rvDone(rv); })[0] || null; }

  function nextStep() {
    for (var a = 0; a < REAL.length; a++) {
      var r = REAL[a];
      if (!ruleOpen(r)) continue;
      for (var i = 0; i < r.steps.length; i++) {
        if (!stepDone(r.id, r.steps[i].id) && stepOpen(r, i)) return { r: r, i: i };
      }
    }
    return null;
  }

  /* ---------- мягкая серия: дни с котёнком (счёт только растёт, пропуск ничего не отнимает) ---------- */

  var WEEK_GOAL = 3;
  var DAY_SHORT = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function markToday() {
    var k = dayKey();
    if (S.days.indexOf(k) > -1) return false;
    S.days.push(k);
    return true;
  }
  function weekDays() {
    var now = new Date();
    var dow = (now.getDay() + 6) % 7;
    var out = [];
    for (var i = 0; i < 7; i++) {
      var k = dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow + i));
      out.push({ on: S.days.indexOf(k) > -1, today: i === dow, label: DAY_SHORT[i] });
    }
    return out;
  }
  function daysWord(n) {
    var a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return 'день';
    if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'дня';
    return 'дней';
  }
  function wordsWord(n) {
    var a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return 'слово';
    if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'слова';
    return 'слов';
  }
  function starsWord(n) {
    var a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return 'звезда';
    if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'звезды';
    return 'звёзд';
  }

  /* ---------- сила в настоящей жизни: сколько разных английских слов уже прочитано ---------- */

  var NOT_WORDS = { why: 1, hint: 1, prompt: 1, says: 1, ru: 1, type: 1, review: 1, need: 1, row: 1, ok: 1, key: 1, silent: 1, on: 1, parts: 1 };
  var stepWordsCache = {};
  function stepWords(r, s) {
    var k = stepKey(r, s);
    if (stepWordsCache[k]) return stepWordsCache[k];
    var D = window.DICT || {};
    var seen = {};
    (function collect(v) {
      if (typeof v === 'string') {
        (v.match(/[A-Za-z]+/g) || []).forEach(function (w) { w = w.toLowerCase(); if (D[w]) seen[w] = 1; });
      } else if (Array.isArray(v)) {
        v.forEach(collect);
      } else if (v && typeof v === 'object') {
        Object.keys(v).forEach(function (key) { if (!NOT_WORDS[key]) collect(v[key]); });
      }
    })(s.tasks);
    return (stepWordsCache[k] = Object.keys(seen));
  }
  function wordsRead() {
    var all = {};
    REAL.forEach(function (r) {
      r.steps.forEach(function (s) { if (stepDone(r.id, s.id)) stepWords(r, s).forEach(function (w) { all[w] = 1; }); });
    });
    return Object.keys(all).length;
  }

  /* ---------- уголок котёнка: вещи за звёзды и подарки за задания из жизни ---------- */

  /* дом котёнка: комната и кухня. ROOM — та, что сейчас на экране (все функции уголка работают с ней).
     У кухни свой счёт звёзд (только кухонные секреты) и свои подарки — после шести подарков комнаты. */
  var HOUSE = { room: window.ROOM || { items: [], bonus: [], life: [] }, kitchen: window.KITCHEN || null };
  var ROOM = HOUSE.room;
  var LIFE = HOUSE.room.life || [];
  var GIFTS = HOUSE.room.bonus.concat(HOUSE.kitchen ? HOUSE.kitchen.bonus : []);
  function houseOf(n) { return (n && HOUSE[n]) || HOUSE.room; }
  function houseName(R0) { return R0 === HOUSE.kitchen ? 'kitchen' : 'room'; }
  function withRoom(n, fn) { var keep = ROOM; ROOM = houseOf(n); try { return fn(); } finally { ROOM = keep; } }
  function kitchenRule() { return REAL.filter(function (r) { return r.room === 'kitchen'; })[0] || null; }
  function kitchenOpen() {
    if (!HOUSE.kitchen) return false;
    var n = HOUSE.room.bonus.length;
    return REAL.some(function (r) { return r.room === 'kitchen' && ruleOpen(r); }) || S.lifeDone > n || (S.lifeDone === n && !!S.lifeWait);
  }
  function useRoom(n) {
    if (n === 'kitchen' && !kitchenOpen()) n = 'room';
    var R0 = houseOf(n);
    if (R0 !== ROOM) { ROOM = R0; roomZone = 'bed'; roomKit = roomKitBed = null; roomKeepX = null; roomEdit = false; }
    S.house = houseName(R0);
  }
  function houses() { return kitchenOpen() ? ['room', 'kitchen'] : ['room']; }
  function bonusStart() { return ROOM === HOUSE.room ? 0 : HOUSE.room.bonus.length; }
  function totalStars() {
    return REAL.filter(function (r) { return !ROOM.only || r.room === ROOM.only; }).reduce(function (n, r) { return n + ruleStars(r); }, 0) +
      REVIEWS.filter(function (rv) { return !ROOM.only || rv.room === ROOM.only; }).reduce(function (n, rv) { return n + rvStars(rv); }, 0);
  }
  function ruleComplete(r) { return r.steps.every(function (s) { return stepDone(r.id, s.id); }); }
  function lifeGiven() { return Math.min(REAL.filter(ruleComplete).length, LIFE.length); }
  function lifePending() { return S.lifeDone < lifeGiven(); }
  function unlockedItems() {
    var st = totalStars();
    return ROOM.items.filter(function (it) { return st >= it.need; })
      .concat(ROOM.bonus.slice(0, Math.max(0, Math.min(S.lifeDone - bonusStart(), ROOM.bonus.length))));
  }
  /* все открытые вещи дома: { id, it, house } */
  function allUnlocked() {
    var out = [];
    houses().forEach(function (n) { withRoom(n, function () { unlockedItems().forEach(function (it) { out.push({ id: it.id, it: it, house: n }); }); }); });
    return out;
  }
  function nextItem() {
    var st = totalStars();
    return ROOM.items.filter(function (it) { return st < it.need; })[0] || null;
  }
  function variantOf(it) { return it.variants[S.room[it.id] || 0] || it.variants[0]; }
  function seenIds() { return Array.isArray(S.roomSeen) ? S.roomSeen : []; }
  function roomHasNew() { var seen = seenIds(); return unlockedItems().some(function (it) { return seen.indexOf(it.id) < 0; }); }
  function houseNew() { return houses().filter(function (n) { return withRoom(n, roomHasNew); })[0] || null; }

  /* временные рисунки вещей, пока нет настоящих картинок: [viewBox, рисунок(цвет1, цвет2)] */
  var ART = {
    rug: ['0 0 100 34', function (a, b) { return '<ellipse cx="50" cy="17" rx="49" ry="16" fill="' + a + '"/><ellipse cx="50" cy="17" rx="38" ry="12" fill="none" stroke="' + b + '" stroke-width="3"/><ellipse cx="50" cy="17" rx="25" ry="7.5" fill="none" stroke="' + b + '" stroke-width="2"/>'; }],
    bed: ['0 0 100 56', function (a, b) { return '<rect x="4" y="18" width="92" height="36" rx="18" fill="' + a + '"/><ellipse cx="50" cy="23" rx="41" ry="10" fill="' + b + '"/>'; }],
    lamp: ['0 0 40 130', function (a, b) { return '<path d="M8 34h24l-5-26H13z" fill="' + b + '" stroke="' + a + '" stroke-width="1.5"/><rect x="18.5" y="34" width="3" height="88" fill="' + a + '"/><ellipse cx="20" cy="124" rx="12" ry="4" fill="' + a + '"/>'; }],
    plant: ['0 0 60 96', function (a, b) { return '<ellipse cx="30" cy="30" rx="10" ry="27" fill="' + b + '"/><ellipse cx="16" cy="40" rx="8" ry="20" transform="rotate(-32 16 40)" fill="' + b + '"/><ellipse cx="44" cy="40" rx="8" ry="20" transform="rotate(32 44 40)" fill="' + b + '"/><path d="M12 58h36l-4 36H16z" fill="' + a + '"/>'; }],
    blanket: ['0 0 100 34', function (a, b) { return '<rect x="2" y="4" width="96" height="28" rx="12" fill="' + a + '"/><path d="M12 12h76M12 18h76M12 24h76" stroke="' + b + '" stroke-width="2"/>'; }],
    picture: ['0 0 80 64', function (a, b) { return '<rect x="2" y="2" width="76" height="60" rx="3" fill="' + a + '"/><rect x="9" y="9" width="62" height="46" fill="' + b + '"/><path d="M9 55l21-25 14 14 10-10 17 21z" fill="' + a + '" opacity=".45"/>'; }],
    shelf: ['0 0 100 64', function (a, b) { return '<path d="M10 8h6v22h-6zM18 12h7v18h-7zM27 6h5v24h-5zM60 10h8v20h-8zM70 14h6v16h-6z" fill="' + b + '"/><rect x="0" y="30" width="100" height="5" rx="1" fill="' + a + '"/><path d="M20 40h7v18h-7zM29 44h6v14h-6zM70 38h9v20h-9z" fill="' + b + '"/><rect x="0" y="58" width="100" height="5" rx="1" fill="' + a + '"/>'; }],
    garland: ['0 0 200 34', function (a, b) { return '<path d="M2 6Q50 30 100 10T198 6" fill="none" stroke="' + a + '" stroke-width="1.5"/>' + [[20, 14], [45, 20], [70, 18], [95, 11], [120, 13], [145, 19], [170, 15], [190, 8]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + (p[1] + 5) + '" r="4.5" fill="' + b + '"/>'; }).join(''); }],
    pillow: ['0 0 60 40', function (a, b) { return '<rect x="3" y="4" width="54" height="32" rx="12" fill="' + a + '"/><rect x="11" y="11" width="38" height="18" rx="8" fill="' + b + '" opacity=".7"/>'; }],
    yarn: ['0 0 40 40', function (a, b) { return '<circle cx="20" cy="20" r="18" fill="' + a + '"/><path d="M6 14q14 6 28 0M4 22q16 6 32 0M9 30q11 5 22 0" fill="none" stroke="' + b + '" stroke-width="2"/>'; }],
    mug: ['0 0 40 40', function (a, b) { return '<rect x="6" y="8" width="24" height="28" rx="4" fill="' + a + '"/><path d="M30 14h3a6 6 0 0 1 0 12h-3" fill="none" stroke="' + a + '" stroke-width="4"/><ellipse cx="18" cy="10" rx="10" ry="3" fill="' + b + '"/>'; }],
    books: ['0 0 60 40', function (a, b) { return '<rect x="4" y="27" width="52" height="10" rx="2" fill="' + a + '"/><rect x="8" y="17" width="46" height="10" rx="2" fill="' + b + '"/><rect x="6" y="7" width="40" height="10" rx="2" fill="' + a + '" opacity=".75"/>'; }],
    toymouse: ['0 0 60 34', function (a, b) { return '<ellipse cx="28" cy="20" rx="20" ry="12" fill="' + a + '"/><circle cx="13" cy="11" r="6" fill="' + b + '"/><path d="M48 22q10 0 10 8" fill="none" stroke="' + a + '" stroke-width="2"/>'; }],
    nightlight: ['0 0 30 44', function (a, b) { return '<rect x="6" y="10" width="18" height="30" rx="6" fill="' + a + '" opacity=".55"/><circle cx="15" cy="25" r="7" fill="' + b + '"/><rect x="8" y="4" width="14" height="6" rx="2" fill="' + a + '"/>'; }]
  };
  function pieceHTML(it, v) {
    if (v.img) return '<img src="' + v.img + '" alt="">';
    var A = ART[it.id];
    return A ? '<svg viewBox="' + A[0] + '" aria-hidden="true">' + A[1](v.c[0], v.c[1]) + '</svg>' : '';
  }
  /* что светится: лампа (её можно выключить нажатием), ночник, гирлянда-огоньки.
     y — где источник света на картинке вещи (в % сверху), size — размер свечения относительно ширины вещи */
  /* позы котёнка: место считается от обычного (с учётом лежанки), по центру */
  var roomKit = null, roomKitBed = null, poseTimer = null;
  /* котёнок ходит за ребёнком по большой комнате: 'bed' — в лежанке, 'left' — у окна, 'right' — в уголке для чтения */
  var roomZone = 'bed';
  function zoneSlot(kBed, zone) {
    var sp = ROOM.spots && ROOM.spots[zone];
    return sp ? { l: sp.l, b: sp.b, w: sp.w, z: sp.z || 6 } : kBed;
  }
  function zoneBase(zone) {
    var n = roomIsNight();
    var sp = ROOM.spots && ROOM.spots[zone];
    if (!sp) return n ? 'sleep' : null;
    /* поза нужна вещь (тянется к холодильнику), а её ещё нет или убрали — просто сидит */
    if (!n && sp.needs && !unlockedItems().some(function (it) { return it.id === sp.needs && roomHidden().indexOf(it.id) < 0; })) return sp.alt || null;
    return n ? sp.night : sp.day;
  }
  function zoneOf(sc) {
    var c = sc.scrollLeft / sc.clientWidth * 100 + 50;
    var best = 'bed', bd = Infinity;
    var cand = [['bed', roomKitBed ? roomKitBed.l + roomKitBed.w / 2 : 122]];
    Object.keys(ROOM.spots || {}).forEach(function (z) { cand.push([z, ROOM.spots[z].l + ROOM.spots[z].w / 2]); });
    cand.forEach(function (x) { var d = Math.abs(x[1] - c); if (d < bd) { bd = d; best = x[0]; } });
    return best;
  }
  /* котёнок перебегает: исчезает и появляется посередине той части комнаты, которую сейчас видно */
  function moveKitten(wrap, zone) {
    var room = $('.room', wrap), el = room && $('.rkitten', room);
    if (!el || zone === roomZone) return;
    roomZone = zone;
    roomKit = zoneSlot(roomKitBed, zone);
    clearTimeout(poseTimer);
    el.classList.add('leave');
    setTimeout(function () {
      if (!el.isConnected) return;
      el.style.zIndex = roomKit.z;
      setPose(room, zoneBase(zone));
      el.classList.remove('leave');
      el.classList.remove('arrive'); void el.offsetWidth; el.classList.add('arrive');
      setTimeout(function () { el.classList.remove('arrive'); }, 600);
    }, 220);
  }
  /* в большой комнате все вещи и котёнок крупнее в ROOM.scale раз: ширина растёт от центра вещи,
     низ остаётся на месте; котёнок в лежанке поднимается вместе с её бортиком (grow от низа лежанки) */
  function growSlot(sl) {
    var g = ROOM.scale || 1;
    if (g === 1 || sl.grown) return sl;
    var o = Object.assign({}, sl, { grown: true });
    o.l = sl.l + sl.w / 2 - sl.w * g / 2;
    o.w = sl.w * g;
    if (sl.anchor != null && sl.b != null) o.b = sl.anchor + (sl.b - sl.anchor) * g;
    return o;
  }
  function poseSlot(k, p) {
    var c = k.l + k.w / 2;
    return growSlot(Object.assign({}, k, { l: c - p.w / 2, w: p.w, b: (k.b != null ? k.b : 17) + (p.db || 0), grown: false }));
  }
  function slotCSS(sl) {
    sl = growSlot(sl);
    var sp = ROOM.span || 1;
    return { left: (sl.l / sp) + '%', bottom: sl.b + '%', width: (sl.w / sp) + '%' };
  }
  function setPose(room, name, ms) {
    var el = $('.rkitten', room);
    if (!el || !roomKit || !ROOM.poses) return;
    var img = $('img', el);
    var base = zoneBase(roomZone);
    var apply = function (nm) {
      var p = nm && ROOM.poses[nm];
      var sl = p ? poseSlot(roomKit, p) : roomKit;
      var css = slotCSS(sl);
      el.style.left = css.left; el.style.width = css.width; el.style.bottom = css.bottom; el.style.top = '';
      img.src = p ? p.img : (ROOM.kitten || IMG.main);
      el.classList.toggle('asleep', nm === 'sleep' || nm === 'loaf');
    };
    clearTimeout(poseTimer);
    apply(name);
    if (ms) poseTimer = setTimeout(function () { if (el.isConnected) apply(base); }, ms);
  }
  function lightOf(it, v) {
    if (it.id === 'lamp') return { kind: 'lamp', glow: true, y: /ball/.test(v.img || '') ? 15 : 11, size: 3.4 };
    if (it.id === 'nightlight') return { kind: 'night', glow: true, y: 60, size: 3.2 };
    if (it.id === 'garland' && /lights/.test(v.img || '')) return { kind: 'garland', glow: false };
    return null;
  }
  /* вечер в уголке: сам по часам (с 20:00 до 7:00) или как выбрали кнопкой луна/солнце */
  var roomNightPick = null;
  function roomIsNight() {
    if (roomNightPick !== null) return roomNightPick;
    var h = new Date().getHours();
    return h >= 20 || h < 7;
  }
  /* попадание по непрозрачной части картинки, чтобы нажатие на прозрачный край коврика не перехватывало лампу */
  var alphaCache = {};
  function opaqueAt(img, cx, cy) {
    var r = img.getBoundingClientRect();
    if (cx < r.left || cx > r.right || cy < r.top || cy > r.bottom) return false;
    if (!img.naturalWidth) return true;
    var c = alphaCache[img.src];
    if (!c) {
      try {
        var cv = document.createElement('canvas');
        cv.width = Math.min(240, img.naturalWidth);
        cv.height = Math.round(cv.width * img.naturalHeight / img.naturalWidth);
        var g = cv.getContext('2d');
        g.drawImage(img, 0, 0, cv.width, cv.height);
        c = alphaCache[img.src] = { w: cv.width, h: cv.height, d: g.getImageData(0, 0, cv.width, cv.height).data };
      } catch (e) { return true; }
    }
    var x = Math.floor((cx - r.left) / r.width * c.w), y = Math.floor((cy - r.top) / r.height * c.h);
    return c.d[(Math.min(c.h - 1, y) * c.w + Math.min(c.w - 1, x)) * 4 + 3] > 40;
  }
  /* уголок живой: нажми на вещь — котёнок скажет слово по-английски, вещь шевельнётся; лампа включается и выключается; котёнка можно погладить */
  var ROOM_ACT = { bowls: 'hop', clock: 'tilt', basket: 'squish', scratcher: 'sway', aquarium: 'squish', toymouse: 'hop', yarn: 'roll', plant: 'sway', garland: 'swing', picture: 'tilt', kitten: 'purr', lamp: 'blink', nightlight: 'blink', mug: 'hop', books: 'hop', pillow: 'squish', bed: 'squish', blanket: 'squish', rug: 'squish', shelf: 'tilt',
    table: 'squish', chairs: 'squish', fish: 'hop', kettle: 'tilt', cups: 'tilt', fridge: 'squish', plates: 'tilt', cheese: 'hop', spoons: 'swing', knives: 'tilt', cookies: 'hop',
    milk: 'hop', toaster: 'hop', apples: 'hop', apron: 'swing', mitt: 'swing', magnets: 'tilt' };
  var KITTEN_SAYS = ['Мур!', 'Мур-р-р!', 'Ещё!', 'Мяу!'];
  /* какая вещь под пальцем: сначала по непрозрачной части картинки, верхние слои первыми */
  function pieceAt(room, cx, cy, skip) {
    var pieces = $$('.rpiece', room).filter(function (p) { return $('img', p) && !(skip && skip(p)); });
    pieces.sort(function (a, b) { return (+b.style.zIndex || 0) - (+a.style.zIndex || 0) || (pieces.indexOf(b) - pieces.indexOf(a)); });
    for (var i = 0; i < pieces.length; i++) { if (opaqueAt($('img', pieces[i]), cx, cy)) return pieces[i]; }
    /* попали между огоньками гирлянды или полками: берём самую маленькую вещь под пальцем */
    var under = pieces.filter(function (p) { var r = $('img', p).getBoundingClientRect(); return cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom; });
    under.sort(function (a, b) { var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return ra.width * ra.height - rb.width * rb.height; });
    return under[0] || null;
  }

  /* режим «Переставить»: вещи тянут пальцем или мышкой.
     Вещи на полу ездят по полу, на стене — по стене. У края комната сама листается. */
  var roomEdit = false;
  var FLOOR_TOP = 0.32, WALL_BOTTOM = 0.62;
  function editBarHTML() {
    if (!roomEdit) return '<button class="btn btn-soft room-edit-btn" id="redit">' + icon('move') + 'Переставить вещи</button>';
    return '<p class="room-hint edit">Тяни вещь пальцем. Вещи на полу ездят по полу, картины и полки — по стене' + (ROOM === HOUSE.kitchen ? ', а то, что стоит на столешнице, — вдоль неё' : '') + '.</p>' +
      '<div class="room-edit-row"><button class="btn btn-soft" id="rreset">Как было</button><button class="btn btn-primary" id="rdone">Готово</button></div>';
  }
  function bindRoomEdit(wrap, bar) {
    if (!wrap || !bar) return;
    var draw = function () {
      bar.innerHTML = editBarHTML();
      wrap.classList.toggle('editing', roomEdit);
      var h = $('.room-hint.play', bar.parentNode);
      if (h) h.hidden = roomEdit;
    };
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      Sfx.tap();
      if (b.id === 'redit') { roomEdit = true; draw(); }
      else if (b.id === 'rdone') { roomEdit = false; draw(); toast('Вещи стоят на новых местах'); }
      else if (b.id === 'rreset') {
        var pm = roomPosMap();
        ROOM.items.concat(ROOM.bonus).forEach(function (it) { delete pm[it.id]; });
        save();
        setScene(wrap, true);
        toast('Все вещи вернулись на свои места');
      }
    });
    var d = null, raf = 0;
    var place = function () {
      if (!d) return;
      var rr = d.room.getBoundingClientRect();
      var x = d.cx - rr.left, y = d.cy - rr.top;
      var W = rr.width, H = rr.height;
      var nl = Math.max(0, Math.min(W - d.w, d.left0 + x - d.x0));
      var nt = d.top0 + y - d.y0;
      if (d.flat) nt = d.top0;
      else if (d.floor) nt = Math.max(H * (1 - FLOOR_TOP) - d.h, Math.min(H - d.h, nt));
      else nt = Math.max(0, Math.min(Math.max(0, H * WALL_BOTTOM - d.h), nt));
      d.dx = nl - d.left0; d.dy = nt - d.top0; d.W = W; d.H = H;
      if (Math.abs(d.dx) + Math.abs(d.dy) > 4) d.moved = true;
      d.els.forEach(function (el) { el.style.transform = 'translate(' + d.dx + 'px,' + d.dy + 'px)'; });
    };
    var tick = function () {
      raf = 0;
      if (!d) return;
      var sr = d.sc.getBoundingClientRect(), edge = 44, v = 0;
      if (d.cx < sr.left + edge) v = -Math.ceil((sr.left + edge - d.cx) / 4);
      else if (d.cx > sr.right - edge) v = Math.ceil((d.cx - (sr.right - edge)) / 4);
      if (v) { d.sc.scrollLeft += v; place(); raf = requestAnimationFrame(tick); }
    };
    var move = function (e) {
      if (!d) return;
      e.preventDefault();
      d.cx = e.clientX; d.cy = e.clientY;
      place();
      if (!raf) raf = requestAnimationFrame(tick);
    };
    var up = function () {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      if (!d) return;
      var x = d; d = null;
      x.els.forEach(function (el) { el.classList.remove('held'); });
      if (!x.moved) { x.els.forEach(function (el) { el.style.transform = ''; }); return; }
      var it = ROOM.items.concat(ROOM.bonus).filter(function (i) { return i.id === x.id; })[0];
      if (!it) return;
      var sl = placedSlot(it, variantOf(it));
      var sp = ROOM.span || 1;
      var r1 = function (n) { return Math.round(n * 10) / 10; };
      var m = { l: r1(sl.l + x.dx / x.W * sp * 100) };
      if (sl.b != null) m.b = r1(sl.b - x.dy / x.H * 100); else m.t = r1(sl.t + x.dy / x.H * 100);
      roomPosMap()[x.id] = m;
      save();
      Sfx.note(660, 0, 0.06, 'sine', 0.04);
      buzz(8);
      setScene(wrap, true);
      var p = $('.rpiece[data-id="' + x.id + '"]', wrap);
      if (p) p.classList.add('pop');
    };
    wrap.addEventListener('pointerdown', function (e) {
      if (!roomEdit || d || (e.pointerType === 'mouse' && e.button !== 0)) return;
      if (e.target.closest('.room-mode, .room-pan')) return;
      var room = $('.room', wrap);
      var hit = pieceAt(room, e.clientX, e.clientY, function (p) { return p.classList.contains('rkitten') || p.classList.contains('rgift'); });
      if (!hit) return;
      e.preventDefault();
      e.stopPropagation();
      var id = hit.dataset.id;
      var main = $('.rpiece[data-id="' + id + '"]:not(.rbed-front)', room) || hit;
      var els = [main];
      if (id === 'bed') {
        var fr = $('.rbed-front', room); if (fr) els.push(fr);
        var kt = $('.rkitten', room); if (kt && roomZone === 'bed') els.push(kt);
      }
      var rr = room.getBoundingClientRect(), mr = main.getBoundingClientRect();
      d = {
        id: id, els: els, room: room, sc: $('.room-scroll', wrap), floor: main.style.bottom !== '' && !main.dataset.wall, flat: !!main.dataset.wall,
        left0: mr.left - rr.left, top0: mr.top - rr.top, w: mr.width, h: mr.height,
        x0: e.clientX - rr.left, y0: e.clientY - rr.top, cx: e.clientX, cy: e.clientY, dx: 0, dy: 0, moved: false
      };
      els.forEach(function (el) { el.classList.add('held'); });
      Sfx.tap();
      window.addEventListener('pointermove', move, { passive: false });
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    }, true);
    draw();
  }

  function bindRoomPlay(wrap) {
    if (!wrap) return;
    wrap.addEventListener('click', function (e) {
      if (e.target.closest('.room-mode, .room-pan')) return;
      if (wrap.classList.contains('editing')) return;
      var room = $('.room', wrap);
      var hit = pieceAt(room, e.clientX, e.clientY);
      if (!hit) return;
      var id = hit.dataset.id;
      if (id === 'gift') {
        var gb = room.getBoundingClientRect();
        hit.classList.remove('act-hop'); void hit.offsetWidth; hit.classList.add('act-hop');
        Sfx.note(880, 0, 0.08, 'sine', 0.05);
        roomSay(room, e.clientX - gb.left, e.clientY - gb.top, 'Подарок! Откроется, когда мама подтвердит задание из жизни');
        return;
      }
      var it = id === 'kitten' ? null : ROOM.items.concat(ROOM.bonus).filter(function (x) { return x.id === id; })[0];
      var word = it ? (it.en || '') : (ROOM.kittenEn || 'kitten');
      /* фраза по выученному правилу: говорит, когда секрет из talk.after пройден целиком */
      var talk = it && (it.talk || []).filter(function (t) { var r = ruleById(t.after); return r && !r.soon && ruleComplete(r); }).pop();
      var ru = it ? it.title.toLowerCase() : catName();
      var act = ROOM_ACT[id] || 'squish';
      hit.classList.remove('act-' + act); void hit.offsetWidth; hit.classList.add('act-' + act);
      setTimeout(function () { hit.classList.remove('act-' + act); }, 900);
      var b = room.getBoundingClientRect();
      var x = e.clientX - b.left, y = e.clientY - b.top;
      if (id === 'lamp') {
        S.lampOff = !S.lampOff; save();
        var keep = roomNightPick;
        setScene(wrap, true);
        roomNightPick = keep;
        room = $('.room', wrap);
        Sfx.note(S.lampOff ? 520 : 880, 0, 0.08, 'sine', 0.05);
      }
      if (id === 'fridge') {
        S.fridgeOpen = !S.fridgeOpen; save();
        var keepN = roomNightPick;
        setScene(wrap, true);
        roomNightPick = keepN;
        room = $('.room', wrap);
        Sfx.note(S.fridgeOpen ? 700 : 440, 0, 0.08, 'sine', 0.05);
        var fp = $('.rpiece[data-id="fridge"]', room);
        if (fp) fp.classList.add('pop');
      }
      if (id === 'kettle') roomSteam(room, hit);
      if ((id === 'yarn' || id === 'toymouse') && !roomIsNight()) setPose(room, 'play', 1800);
      if (id === 'kitten') {
        var sleepy = roomIsNight();
        var spk = ROOM.spots && ROOM.spots[roomZone];
        if (!(spk && spk.stay && !sleepy)) setPose(room, sleepy ? 'loaf' : 'happy', sleepy ? 2600 : 2200);
        Sfx.purr(); buzz([8, 30, 8]);
        for (var h = 0; h < 4; h++) (function (h) { setTimeout(function () { roomHeart(room, x + Math.random() * 40 - 20, y - 6); }, h * 110); })(h);
        word && Voice.tap(word);
        roomSay(room, x, y, '<b lang="en">' + esc(word) + '</b> ' + esc(sleepy ? pick(['Мур… я сплю', 'Мр-р… спокойной ночи', 'Зевает… мур']) : pick(KITTEN_SAYS)));
        return;
      }
      if (talk) {
        Voice.tap(talk.en);
        roomSay(room, x, y, '<b lang="en">' + esc(talk.en) + '</b> ' + esc(talk.ru));
        return;
      }
      if (word) Voice.tap(word);
      roomSay(room, x, y, '<b lang="en">' + esc(word) + '</b> ' + esc(ru) + (it && it.read ? ' · ' + esc(it.read) : '') + (id === 'lamp' ? (S.lampOff ? ' · выключена' : ' · включена') : ''));
    });
  }
  /* большая комната: перерисовать, не сбивая, куда пролистали; в первый раз — показать котёнка по центру */
  var roomKeepX = null;
  function centerRoom(sc) {
    if (!sc || !ROOM.span || ROOM.span <= 1 || !roomKit) return;
    var kb = roomKitBed || roomKit;
    var kc = kb.l + kb.w / 2;
    sc.scrollLeft = (kc - 50) / 100 * sc.clientWidth;
  }
  function setScene(wrap, keep) {
    var old = $('.room-scroll', wrap);
    var x = old ? old.scrollLeft : null;
    wrap.innerHTML = roomSceneHTML() + modeBtnHTML();
    var sc = $('.room-scroll', wrap);
    if (keep && x !== null) sc.scrollLeft = x; else centerRoom(sc);
    roomPanState(wrap);
  }
  function modeBtnHTML() {
    var n = roomIsNight();
    return '<button class="room-mode" aria-label="' + (n ? 'Сделать день' : 'Сделать вечер') + '">' + icon(n ? 'sun' : 'moon') + '</button>' +
      (ROOM.span > 1 ? '<button class="room-pan left" data-dir="-1" aria-label="Листать комнату влево">' + icon('back') + '</button>' +
        '<button class="room-pan right" data-dir="1" aria-label="Листать комнату вправо">' + icon('arrow') + '</button>' : '');
  }
  /* стрелки прячутся у краёв комнаты */
  function roomPanState(wrap) {
    var sc = $('.room-scroll', wrap);
    if (!sc) return;
    var max = sc.scrollWidth - sc.clientWidth;
    var l = $('.room-pan.left', wrap), r = $('.room-pan.right', wrap);
    if (l) l.classList.toggle('off', sc.scrollLeft < 6);
    if (r) r.classList.toggle('off', sc.scrollLeft > max - 6);
  }
  /* листать: стрелками, пальцем, а мышкой — перетаскиванием */
  function bindRoomPan(wrap) {
    if (!wrap || !(ROOM.span > 1)) return;
    var drag = null, swallow = false;
    wrap.addEventListener('click', function (e) {
      if (swallow) { swallow = false; e.stopPropagation(); e.preventDefault(); return; }
      var b = e.target.closest('.room-pan');
      if (!b) return;
      Sfx.tap();
      var sc = $('.room-scroll', wrap);
      sc.scrollBy({ left: +b.dataset.dir * sc.clientWidth * 0.75, behavior: 'smooth' });
    }, true);
    var zt = null;
    wrap.addEventListener('scroll', function () {
      roomPanState(wrap);
      clearTimeout(zt);
      zt = setTimeout(function () { var sc = $('.room-scroll', wrap); if (sc) moveKitten(wrap, zoneOf(sc)); }, 160);
    }, true);
    var move = function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; wrap.classList.add('dragging'); }
      if (drag.moved) drag.sc.scrollLeft = drag.left - dx;
    };
    var up = function () {
      if (drag && drag.moved) swallow = true;
      setTimeout(function () { swallow = false; }, 50);
      drag = null; wrap.classList.remove('dragging');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    wrap.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('button')) return;
      var sc = $('.room-scroll', wrap);
      drag = { x: e.clientX, left: sc.scrollLeft, moved: false, sc: sc };
      e.preventDefault();
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
    });
    roomPanState(wrap);
  }
  function bindRoomMode(wrap) {
    wrap.addEventListener('click', function (e) {
      if (!e.target.closest('.room-mode')) return;
      Sfx.tap();
      roomNightPick = !roomIsNight();
      setScene(wrap, true);
    });
  }
  function roomSay(room, x, y, html) {
    $$('.room-say', room).forEach(function (n) { n.remove(); });
    var s = document.createElement('div');
    s.className = 'room-say';
    s.innerHTML = html;
    room.appendChild(s);
    var sc = room.parentNode, x0 = sc.scrollLeft || 0, w = sc.clientWidth || room.clientWidth;
    s.style.left = Math.max(x0 + 8, Math.min(x0 + w - s.offsetWidth - 8, x - s.offsetWidth / 2)) + 'px';
    s.style.top = Math.max(8, y - s.offsetHeight - 22) + 'px';
    var ms = Math.min(3600, 1600 + Math.max(0, s.textContent.length - 28) * 45);
    setTimeout(function () { s.classList.add('out'); }, ms);
    setTimeout(function () { s.remove(); }, ms + 400);
  }
  /* пар над чайником */
  function roomSteam(room, piece) {
    var r = piece.getBoundingClientRect(), b = room.getBoundingClientRect();
    for (var i = 0; i < 3; i++) (function (i) {
      setTimeout(function () {
        var p = document.createElement('span');
        p.className = 'room-steam';
        p.style.left = (r.left - b.left + r.width * (0.18 + i * 0.06)) + 'px';
        p.style.top = (r.top - b.top + r.height * 0.12) + 'px';
        room.appendChild(p);
        setTimeout(function () { p.remove(); }, 1700);
      }, i * 220);
    })(i);
  }
  function roomHeart(room, x, y) {
    var h = document.createElement('span');
    h.className = 'pet-heart';
    h.style.left = x + 'px'; h.style.top = y + 'px';
    h.style.setProperty('--dx', Math.round(Math.random() * 50 - 25) + 'px');
    h.style.setProperty('--s', (0.6 + Math.random() * 0.4).toFixed(2));
    h.innerHTML = HEART;
    room.appendChild(h);
    setTimeout(function () { h.remove(); }, 1500);
  }

  function roomHidden() { return Array.isArray(S.roomHide) ? S.roomHide : []; }
  /* подарок за задание из жизни стоит в коробке, пока мама не подтвердит */
  function giftWaiting() { var b0 = bonusStart(); return !!S.lifeWait && lifePending() && S.lifeDone >= b0 && S.lifeDone < b0 + ROOM.bonus.length; }
  var GIFT_IMG = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 96">' +
    '<path d="M50 30c-8-16-28-18-26-6 1 7 14 8 26 6zM50 30c8-16 28-18 26-6-1 7-14 8-26 6z" fill="#E7AFA3" stroke="#C98C80" stroke-width="2"/>' +
    '<rect x="14" y="44" width="72" height="48" rx="6" fill="#F3E7D6" stroke="#D9C4A8" stroke-width="2"/>' +
    '<rect x="8" y="30" width="84" height="18" rx="5" fill="#FBF2E6" stroke="#D9C4A8" stroke-width="2"/>' +
    '<rect x="44" y="30" width="12" height="62" fill="#E7AFA3"/>' +
    '<path d="M14 58h72" stroke="#E9D9C2" stroke-width="2"/></svg>');
  /* вещи можно переставить: S.roomPos[id] = { l, b } (на полу) или { l, t } (на стене).
     Переставленная вещь на полу: чем ниже стоит, тем ближе к нам — выше слой. */
  function roomPosMap() { return S.roomPos && typeof S.roomPos === 'object' ? S.roomPos : (S.roomPos = {}); }
  function moveZ(b) { return Math.max(2, Math.min(8, Math.round(9 - b / 3))); }
  function placedSlot(it, v) {
    var sl = Object.assign({}, it.slot, (v && v.slot) || {});
    var m = roomPosMap()[it.id];
    if (m) {
      sl.l = m.l;
      if (sl.b != null && m.b != null) sl.b = m.b;
      if (sl.t != null && m.t != null) sl.t = m.t;
      if (sl.b != null && it.id !== 'rug' && !sl.wall) sl.z = moveZ(sl.b);
    }
    return sl;
  }
  function roomSceneHTML(mini) {
    var hid = roomHidden();
    var items = unlockedItems().filter(function (it) { return hid.indexOf(it.id) < 0; });
    /* холодильник открыт — магнитики на дверце не видно */
    var fridgeOpen = !!S.fridgeOpen && items.some(function (it) { return it.id === 'fridge'; });
    if (fridgeOpen) items = items.filter(function (it) { return it.id !== 'magnets'; });
    var where = ROOM.where || 'в уголке';
    var desc = items.length ? where.charAt(0).toUpperCase() + where.slice(1) + ': ' + items.map(function (it) { return it.title.toLowerCase(); }).join(', ') : (ROOM.title || 'Уголок') + ' пока пустой';
    var k = ROOM.kittenSlot || { l: 34, t: 50, w: 32, z: 6 };
    /* котёнок сидит в лежанке: опускаем его и закрываем низ передним бортиком */
    var bed = items.filter(function (it) { return it.id === 'bed'; })[0];
    var bedV = bed && variantOf(bed);
    var front = '';
    if (bedV && bedV.front) {
      var bed0 = Object.assign({}, bed.slot, bedV.slot || {});
      var bed1 = placedSlot(bed, bedV);
      k = Object.assign({}, k, bedV.kitten || {});
      /* лежанку передвинули — котёнок едет вместе с ней */
      k.l += bed1.l - bed0.l;
      if (k.b != null) k.b += bed1.b - bed0.b;
      k.anchor = bed1.b;
      if (bed1.z !== bed0.z) k.z = bed1.z + 1;
      var bs = Object.assign({}, bed1, { z: k.z });
      front = bedV.front;
    }
    var sp = ROOM.span || 1;
    var pos = function (sl, extra) {
      sl = growSlot(Object.assign({}, sl, extra || {}));
      var y = sl.b != null ? 'bottom:' + sl.b + '%' : 'top:' + sl.t + '%';
      return 'left:' + (sl.l / sp) + '%;' + y + ';width:' + (sl.w / sp) + '%;z-index:' + sl.z;
    };
    var night = roomIsNight();
    var lampOn = !S.lampOff;
    var zone = mini ? 'bed' : roomZone;
    var kc = k.l + k.w / 2;
    if (!mini) { roomKitBed = k; roomKit = zoneSlot(k, zone); }
    var kz = zoneSlot(k, zone);
    var bp = ROOM.poses ? (function () { var nm = mini ? (night ? 'sleep' : null) : zoneBase(zone); return nm && ROOM.poses[nm]; })() : null;
    var kitImg = bp ? bp.img : (ROOM.kitten || IMG.main);
    var kitPos = bp ? pos(poseSlot(kz, bp)) : pos(kz);
    var kitSleep = bp && (bp === ROOM.poses.sleep || bp === ROOM.poses.loaf);
    var wide = sp > 1 ? ' wide' : '';
    var rstyle = (ROOM.bg ? 'background-image:url(' + ROOM.bg + ');' : '') + (sp > 1 ? '--span:' + sp + ';--ratio:' + ROOM.ratio + ';--kc:' + kc + ';' : '');
    return '<div class="room-scroll' + wide + '"><div class="room' + (ROOM.bg ? ' has-bg' : '') + wide + (night ? ' night' : '') + '" style="' + rstyle + '" role="img" aria-label="' + esc(desc) + '">' +
      items.map(function (it) {
        var v = variantOf(it);
        var L = lightOf(it, v);
        var lit = L && (it.id !== 'lamp' || lampOn);
        var psl = placedSlot(it, v);
        if (fridgeOpen && it.id === 'fridge' && v.open) { psl = Object.assign({}, psl, { w: psl.w * (v.openK || 1.5) }); v = { img: v.open }; }
        return '<div class="rpiece' + (psl.shadow ? ' shadow' : '') + (lit ? ' lit lit-' + L.kind : '') + '" data-id="' + it.id + '"' + (psl.wall ? ' data-wall="1"' : '') + ' style="' + pos(psl) + '">' + pieceHTML(it, v) +
          (lit && L.glow ? '<i class="rglow" style="top:' + L.y + '%;--gw:' + L.size + '"></i>' : '') + '</div>';
      }).join('') +
      '<div class="rpiece rkitten' + (ROOM.kitten ? '' : ' temp') + (kitSleep ? ' asleep' : '') + '" data-id="kitten" style="' + kitPos + '"><img src="' + kitImg + '" alt=""></div>' +
      (front ? '<div class="rpiece rbed-front" data-id="bed" style="' + pos(bs) + '"><img src="' + bedV.front + '" alt=""></div>' : '') +
      (giftWaiting() ? '<div class="rpiece rgift shadow" data-id="gift" style="' + pos(ROOM.gift || { l: 136, b: 3, w: 12, z: 9 }) + '"><img src="' + GIFT_IMG + '" alt="Подарок ждёт маму"></div>' : '') +
      '<div class="room-dark" aria-hidden="true"></div>' +
      '</div></div>';
  }

  /* ---------- показ экранов ---------- */

  var inLevel = false;
  function show(html, cls, animate) {
    closeSheet();
    app.innerHTML = '<div class="screen ' + (cls || '') + (animate === false ? '' : ' enter') + '">' + html + '</div>';
    window.scrollTo(0, 0);
    return app.firstElementChild;
  }

  function tabbar(active) {
    return '<nav class="tabbar" aria-label="Разделы">' +
      '<button class="tab" data-tab="home"' + (active === 'home' ? ' aria-current="page"' : '') + '>' + icon('key') + 'Секреты</button>' +
      '<button class="tab" data-tab="room"' + (active === 'room' ? ' aria-current="page"' : '') + '>' + icon('house') + 'Дом' +
      (houseNew() && active !== 'room' ? '<span class="tab-dot" aria-label="Есть новая вещь"></span>' : '') + '</button>' +
      '<button class="tab" data-tab="book"' + (active === 'book' ? ' aria-current="page"' : '') + '>' + icon('book') + 'Тетрадь секретов</button></nav>';
  }
  function bindTabs(root) {
    $$('[data-tab]', root).forEach(function (b) {
      b.onclick = function () {
        Sfx.tap();
        var t = b.dataset.tab;
        if (t === 'home') renderHome(); else if (t === 'room') renderRoom(); else renderBook();
      };
    });
  }

  /* ---------- первый запуск ---------- */

  function renderWelcome() {
    var el = show(
      '<div class="welcome-photo"><img src="' + IMG.main + '" alt="Котёнок сидит на пледе"></div>' +
      '<div class="welcome-body">' +
      '<h1 class="brand">MEW</h1>' +
      '<p class="brand-sub"><span lang="en">My English Way</span><span>Мяу! Английский с котёнком</span></p>' +
      '<p class="lead">В английском всего несколько секретов. Узнай их вместе с котёнком — и сможешь прочитать почти любое слово. А за звёзды котёнок получает вещи для своего уголка.</p>' +
      '<div class="facts"><span class="fact">по 3 минуты</span><span class="fact">без двоек</span><span class="fact">без таймеров</span></div>' +
      '<div class="spacer"></div>' +
      '<button class="btn btn-primary" id="go">Познакомиться с котёнком</button></div>', 'welcome');
    $('#go', el).onclick = function () { Sfx.tap(); renderName(true); };
  }

  var BOYS = ['Зефир', 'Пломбир', 'Граф', 'Бублик', 'Сырник'];
  var GIRLS = ['Ириска', 'Пуговка', 'Маркиза', 'Сливка', 'Корица'];
  var NAMES = BOYS.concat(GIRLS);
  function renderName(first) {
    var chosen = S.catName || '';
    var own = NAMES.indexOf(chosen) > -1 ? '' : chosen;
    var el = show(
      (first ? '' : '<div class="page-head"><button class="round-btn" id="back" aria-label="Назад">' + icon('back') + '</button></div>') +
      '<div class="name-head"><img src="' + IMG.thinking + '" alt=""><h1>Как зовут котёнка?</h1></div>' +
      '<div class="name-body">' +
      '<p>Котёнок будет искать секреты вместе с тобой. Это котик или кошечка? Выбери имя или придумай своё.</p>' +
      [['Котик', BOYS], ['Кошечка', GIRLS]].map(function (g) {
        return '<div class="name-group"><span class="name-group-label">' + g[0] + '</span>' +
          '<div class="chips" role="group" aria-label="' + g[0] + '">' + g[1].map(function (n) {
            return '<button class="chip" aria-pressed="' + (n === chosen) + '" data-n="' + n + '">' + n + '</button>';
          }).join('') + '</div></div>';
      }).join('') +
      '<input class="field" id="own" maxlength="16" placeholder="Своё имя" autocomplete="off" enterkeyhint="done" value="' + esc(own) + '">' +
      '<div style="flex:1"></div>' +
      '<button class="btn btn-primary" id="ok"' + (chosen ? '' : ' disabled') + '>Готово</button></div>', 'name');
    var ok = $('#ok', el);
    var input = $('#own', el);
    $$('.chip', el).forEach(function (c) {
      c.onclick = function () {
        Sfx.tap();
        chosen = c.dataset.n;
        input.value = '';
        $$('.chip', el).forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
        ok.disabled = false;
      };
    });
    input.oninput = function () {
      chosen = input.value.trim();
      $$('.chip', el).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      ok.disabled = !chosen;
    };
    input.onkeydown = function (e) { if (e.key === 'Enter' && chosen) ok.click(); };
    ok.onclick = function () {
      Sfx.tap();
      S.catName = chosen.slice(0, 16);
      if (first) S.onboarded = true;
      save();
      if (first) renderHome(); else renderSettings();
    };
    if (!first) $('#back', el).onclick = function () { renderSettings(); };
  }

  /* знакомство с другом: дочка выбирает имя, а пол берётся из группы или из переключателя; заголовок подстраивается под друга или подругу */
  function kidIntro(g) {
    return g
      ? { h: 'Знакомься: подруга', p: 'К котёнку в гости пришла подруга. Она только начала учить английский и ещё не знает секретов. Поделись с ней! Как зовут подругу?' }
      : { h: 'Знакомься: друг', p: 'К котёнку в гости пришёл друг. Он только начал учить английский и ещё не знает секретов. Поделись с ним! Как зовут друга?' };
  }
  function renderKid(next, back) {
    var chosen = S.kidName || '';
    var girl = !!S.kidGirl;
    var own = NAMES.indexOf(chosen) > -1 ? '' : chosen;
    var el = show(
      '<div class="page-head"><button class="round-btn" id="back" aria-label="Назад">' + icon('back') + '</button></div>' +
      '<div class="name-head"><img src="' + IMG.student + '" alt="Рыжий котёнок"><h1 id="kh">' + kidIntro(chosen && girl).h + '</h1></div>' +
      '<div class="name-body">' +
      '<p id="kp">' + kidIntro(chosen && girl).p + '</p>' +
      [['Котик', BOYS, false], ['Кошечка', GIRLS, true]].map(function (g) {
        return '<div class="name-group"><span class="name-group-label">' + g[0] + '</span>' +
          '<div class="chips" role="group" aria-label="' + g[0] + '">' + g[1].filter(function (n) { return n !== catName(); }).map(function (n) {
            return '<button class="chip" aria-pressed="' + (n === chosen) + '" data-n="' + n + '" data-g="' + (g[2] ? 1 : 0) + '">' + n + '</button>';
          }).join('') + '</div></div>';
      }).join('') +
      '<input class="field" id="own" maxlength="16" placeholder="Своё имя" autocomplete="off" enterkeyhint="done" value="' + esc(own) + '">' +
      '<div class="chips" id="gsel" role="group" aria-label="Это котик или кошечка"' + (own ? '' : ' hidden') + '>' +
      '<button class="chip" data-sg="0" aria-pressed="' + !girl + '">Это котик</button><button class="chip" data-sg="1" aria-pressed="' + girl + '">Это кошечка</button></div>' +
      '<div style="flex:1"></div>' +
      '<button class="btn btn-primary" id="ok"' + (chosen ? '' : ' disabled') + '>Готово</button></div>', 'name');
    var ok = $('#ok', el);
    var input = $('#own', el);
    var gsel = $('#gsel', el);
    var retitle = function () { var t = kidIntro(chosen && girl); $('#kh', el).textContent = t.h; $('#kp', el).textContent = t.p; };
    var setG = function (v) { girl = v; retitle(); $$('[data-sg]', el).forEach(function (x) { x.setAttribute('aria-pressed', String((x.dataset.sg === '1') === girl)); }); };
    $$('.chip[data-n]', el).forEach(function (c) {
      c.onclick = function () {
        Sfx.tap();
        chosen = c.dataset.n;
        girl = c.dataset.g === '1';
        input.value = '';
        gsel.hidden = true;
        retitle();
        $$('.chip[data-n]', el).forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
        ok.disabled = false;
      };
    });
    $$('[data-sg]', el).forEach(function (c) { c.onclick = function () { Sfx.tap(); setG(c.dataset.sg === '1'); }; });
    input.oninput = function () {
      chosen = input.value.trim();
      $$('.chip[data-n]', el).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      gsel.hidden = !chosen;
      setG(girl);
      ok.disabled = !chosen;
    };
    input.onkeydown = function (e) { if (e.key === 'Enter' && chosen) ok.click(); };
    ok.onclick = function () {
      Sfx.tap();
      S.kidName = chosen.slice(0, 16);
      S.kidGirl = girl;
      save();
      applyKid();
      next();
    };
    $('#back', el).onclick = function () { Sfx.tap(); back(); };
  }

  /* ---------- секреты ---------- */

  function caseRow(r, nx) {
    var n = caseNo(r);
    var head = '<span class="case-num">' + n + '</span><div><div class="case-title">' + esc(r.title) + '</div>' +
      '<div class="case-sub" lang="en">' + esc(r.sub) + '</div></div>';
    if (r.soon) {
      return '<li class="case soon">' + head + '<span class="soon-tag">' + icon('lock') + 'скоро</span></li>';
    }
    var pills = r.steps.map(function (s, i) {
      var label = stepShort(s);
      if (stepDone(r.id, s.id)) {
        return '<button class="step-pill done" data-r="' + r.id + '" data-i="' + i + '" aria-label="' + label + ': пройдено, пройти ещё раз">' + icon('check') + label + '</button>';
      }
      if (stepOpen(r, i)) {
        var isNext = nx && nx.r === r && nx.i === i;
        return '<button class="step-pill' + (isNext ? ' next' : '') + '" data-r="' + r.id + '" data-i="' + i + '">' + icon('arrow') + label + '</button>';
      }
      return '<span class="step-pill locked">' + icon('lock') + label + '</span>';
    }).join('');
    var lock = !ruleOpen(r) && r.unlock
      ? '<p class="case-sub" style="grid-column:1/4">Откроется после шага «' + C.steps.clues.title + '» в секрете «' + esc(ruleById(r.unlock.rule).title) + '»</p>'
      : '';
    return '<li class="case' + (ruleStars(r) > 0 ? ' started' : '') + '">' + head +
      '<span class="case-stars" aria-label="Звёзд: ' + ruleStars(r) + ' из ' + r.steps.length * 3 + '">' + star(false) + ruleStars(r) +
      '<span style="color:var(--ink-3);font-weight:500">/' + r.steps.length * 3 + '</span></span>' +
      '<div class="case-steps">' + pills + '</div>' + lock + '</li>';
  }

  function reviewRow(rv, nrv) {
    var open = rvOpen(rv), miss = open ? rvMistakes(rv) : 0;
    var head = '<span class="case-num rv"><img src="' + IMG.yarn + '" alt=""></span><div><div class="case-title">Повторение</div>' +
      '<div class="case-sub">' + rvRange(rv) + (miss ? ' · <b>ошибок: ' + miss + '</b>' : '') + '</div></div>';
    if (!open) {
      return '<li class="case rv-stop locked">' + head + '<span class="soon-tag">' + icon('lock') + '</span>' +
        '<p class="case-sub" style="grid-column:1/4">Откроется, когда пройдёшь ' + (rv.rules.length > 1 ? 'эти секреты' : 'этот секрет') + ' целиком</p></li>';
    }
    var st = rvStars(rv);
    return '<li class="case rv-stop' + (st ? ' started' : '') + '">' + head +
      '<span class="case-stars" aria-label="Звёзд: ' + st + ' из 3">' + star(false) + st + '<span style="color:var(--ink-3);font-weight:500">/3</span></span>' +
      '<div class="case-steps"><button class="step-pill' + (rvDone(rv) ? ' done' : nrv === rv ? ' next' : '') + '" data-rv="' + rv.id + '">' +
      icon(rvDone(rv) ? 'check' : 'arrow') + (miss ? 'Исправить ошибки' : rvDone(rv) ? 'Ещё раз' : 'Повторить') + '</button></div></li>';
  }

  /* главный котёнок: тап или поглаживание пальцем — жмурится от удовольствия, мурлычет,
     от пальца разлетаются лучики и сердечки; через 2 секунды без ласки снова обычный */
  var PET_LINES = ['Мур-р-р!', 'Ещё, пожалуйста!', 'Как приятно!', 'Мур! Ты лучше всех!', 'Почеши за ушком!', 'Мур-мур-мур…'];
  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.1 3.1 4.5 6.6 4.5c2.1 0 3.8 1.2 5.4 3.2 1.6-2 3.3-3.2 5.4-3.2 3.5 0 5.7 3.6 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg>';
  function bindPet(hero, homeLine) {
    if (!hero) return;
    var fx = $('.pet-fx', hero);
    var bubble = $('.bubble p', hero);
    var down = false, lastX = 0, lastY = 0, dist = 0, idle = null, lastBurst = 0;
    var rect = function () { return hero.getBoundingClientRect(); };
    var spawn = function (x, y, rays) {
      var h = document.createElement('span');
      h.className = 'pet-heart';
      h.style.left = x + 'px'; h.style.top = y + 'px';
      h.style.setProperty('--dx', Math.round(Math.random() * 60 - 30) + 'px');
      h.style.setProperty('--s', (0.7 + Math.random() * 0.6).toFixed(2));
      h.innerHTML = HEART;
      fx.appendChild(h);
      setTimeout(function () { h.remove(); }, 1300);
      if (!rays) return;
      var r = document.createElement('span');
      r.className = 'pet-rays';
      r.style.left = x + 'px'; r.style.top = y + 'px';
      for (var i = 0; i < 10; i++) r.insertAdjacentHTML('beforeend', '<i style="--a:' + (i * 36) + 'deg"></i>');
      fx.appendChild(r);
      setTimeout(function () { r.remove(); }, 900);
    };
    var happy = function () {
      if (!hero.classList.contains('petted')) {
        hero.classList.add('petted');
        if (bubble) bubble.textContent = pick(PET_LINES);
        Sfx.purr();
        buzz([8, 30, 8]);
      }
      clearTimeout(idle);
      idle = setTimeout(function () {
        hero.classList.remove('petted');
        if (bubble) bubble.textContent = homeLine;
      }, 2000);
    };
    var at = function (e) { var b = rect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    var onPhoto = function (e) { return !e.target.closest('.round-btn, .bubble'); };
    hero.addEventListener('pointerdown', function (e) {
      if (!onPhoto(e)) return;
      down = true; dist = 0;
      var p = at(e); lastX = p.x; lastY = p.y;
      spawn(p.x, p.y, true);
      for (var i = 0; i < 5; i++) setTimeout(function () { spawn(p.x + Math.random() * 60 - 30, p.y + Math.random() * 20 - 10, false); }, 90 * (i + 1));
      happy();
    });
    hero.addEventListener('pointermove', function (e) {
      if (!down) return;
      var p = at(e);
      dist += Math.hypot(p.x - lastX, p.y - lastY);
      lastX = p.x; lastY = p.y;
      if (dist > 28) {
        dist = 0;
        var now = Date.now();
        spawn(p.x, p.y, now - lastBurst > 600);
        if (now - lastBurst > 600) lastBurst = now;
        happy();
        if (Math.random() < 0.15) Sfx.purr();
      }
    });
    var up = function () { down = false; };
    hero.addEventListener('pointerup', up);
    hero.addEventListener('pointercancel', up);
    hero.addEventListener('pointerleave', up);
  }

  function renderHome() {
    inLevel = false;
    var nx = nextStep();
    var started = Object.keys(S.steps).length > 0;
    var line = !started
      ? 'Привет! Я ' + catName() + '. Найдём первый секрет?'
      : nx ? 'С возвращением! Следующий секрет ждёт.' : 'Все секреты найдены! Скоро появятся новые.';
    var got = REAL.reduce(function (n, r) { return n + ruleStars(r); }, 0) + REVIEWS.reduce(function (n, rv) { return n + rvStars(rv); }, 0);
    var total = REAL.reduce(function (n, r) { return n + r.steps.length * 3; }, 0) + REVIEWS.length * 3;
    var nrv = nextReview();
    var cta = nrv
      ? '<button class="btn btn-primary" id="play"><span>Играть</span><span class="sub">Повторение · ' + trackName(nrv.track) + ', ' + rvRange(nrv).toLowerCase() + '</span></button>'
      : nx
      ? '<button class="btn btn-primary" id="play"><span>Играть</span><span class="sub">' + esc(nx.r.title) + ' · ' + stepTitle(nx.r.steps[nx.i]) + '</span></button>'
      : '<button class="btn btn-soft" id="tobook">' + icon('book') + 'Открыть тетрадь секретов</button>';
    var el = show(
      '<div class="hero" id="pet"><img src="' + (nx ? IMG.main : IMG.sleep) + '" alt="Котёнок ' + esc(catName()) + '. Его можно погладить">' +
      '<img class="pet-happy" src="' + IMG.purr + '" alt="" aria-hidden="true"><div class="pet-fx" aria-hidden="true"></div>' +
      '<button class="round-btn on-photo" id="set" aria-label="Настройки">' + icon('sliders') + '</button>' +
      '<div class="bubble"><div class="who">' + esc(catName()) + '</div><p>' + esc(line) + '</p></div></div>' +
      '<div class="home-cta">' + cta + '</div>' +
      roomBannerHTML() +
      progressHTML() +
      lifeCardHTML() +
      '<div class="section-head"><h2>Секреты</h2><span class="meta">' + star(false).replace('class="icon fill"', 'class="icon fill" style="width:16px;height:16px;color:var(--gold);vertical-align:-2px"') + ' ' + got + ' из ' + total + '</span></div>' +
      TRACKS.map(function (tr) {
        return '<div class="track"><h3 class="track-title">' + tr[1] + '</h3><p class="track-sub">' + tr[2] + '</p>' +
          '<ul class="cases">' + C.rules.filter(function (r) { return r.track === tr[0]; }).map(function (r) {
            return caseRow(r, nx) + REVIEWS.filter(function (rv) { return rv.rules[rv.rules.length - 1] === r.id; }).map(function (rv) { return reviewRow(rv, nrv); }).join('');
          }).join('') + '</ul></div>';
      }).join('') +
      sil(2, 'sil-end') + tabbar('home'), 'home');
    if (nrv) $('#play', el).onclick = function () { Sfx.tap(); startReview(nrv); };
    else if (nx) $('#play', el).onclick = function () { Sfx.tap(); startStep(nx.r, nx.i); };
    else $('#tobook', el).onclick = function () { Sfx.tap(); renderBook(); };
    $$('[data-rv]', el).forEach(function (b) { b.onclick = function () { Sfx.tap(); startReview(rvById(b.dataset.rv)); }; });
    $('#set', el).onclick = function () { Sfx.tap(); renderSettings(); };
    bindPet($('#pet', el), line);
    $$('.step-pill[data-r]', el).forEach(function (b) {
      b.onclick = function () { Sfx.tap(); startStep(ruleById(b.dataset.r), +b.dataset.i); };
    });
    if ($('#toroom', el)) $('#toroom', el).onclick = function () { Sfx.tap(); S.house = bannerHouse; renderRoom(); };
    bindLife(el);
    bindTabs(el);
  }

  /* дни с котёнком, неделя и прочитанные слова — на главном экране */
  function progressHTML() {
    var days = S.days.length;
    var week = weekDays();
    var inWeek = week.filter(function (d) { return d.on; }).length;
    var words = wordsRead();
    var weekNote = inWeek >= WEEK_GOAL ? 'Цель недели выполнена!' : 'На этой неделе ' + inWeek + ' из ' + WEEK_GOAL;
    return '<div class="progress-cards">' +
      '<div class="pcard"><div class="pcard-num">' + days + '</div><div class="pcard-label">' + daysWord(days) + ' с котёнком</div>' +
      '<div class="week" role="img" aria-label="' + weekNote + '">' + week.map(function (d) {
        return '<span class="wday' + (d.on ? ' on' : '') + (d.today ? ' today' : '') + '"><i></i>' + d.label + '</span>';
      }).join('') + '</div><div class="pcard-note">' + weekNote + '</div></div>' +
      '<div class="pcard"><div class="pcard-num">' + words + '</div><div class="pcard-label">' + wordsWord(words) + ' ты уже читаешь</div></div>' +
      '</div>';
  }

  /* уголок на главном экране, сразу под кнопкой «Играть»: живая картинка уголка и полоска до новой вещи */
  var bannerHouse = 'room';
  function roomBannerHTML() {
    var hn = houseNew() || (kitchenOpen() ? 'kitchen' : 'room');
    bannerHouse = hn;
    return withRoom(hn, roomBannerInner);
  }
  function roomBannerInner() {
    var kitchen = ROOM === HOUSE.kitchen;
    var st = totalStars();
    var nxIt = nextItem();
    var isNew = roomHasNew();
    var prev = ROOM.items.reduce(function (m, it) { return it.need <= st && it.need > m ? it.need : m; }, 0);
    var pct = nxIt ? Math.round(Math.max(0, Math.min(1, (st - prev) / Math.max(1, nxIt.need - prev))) * 100) : 100;
    var left = nxIt ? nxIt.need - st : 0;
    var line = isNew ? 'Новая вещь уже ждёт! Загляни и поставь её.'
      : nxIt ? 'Ещё ' + left + ' ' + starsWord(left) + (kitchen ? ' за кухонные секреты' : '') + ' — и появится «' + esc(nxIt.title.toLowerCase()) + '»'
      : 'Все вещи за звёзды открыты!';
    return '<button class="room-banner glass' + (isNew ? ' has-new' : '') + '" id="toroom" aria-label="' + (kitchen ? 'Открыть кухню котёнка' : 'Открыть уголок котёнка') + '">' +
      '<img class="rb-peek" src="' + IMG.peek + '" alt="">' +
      '<div class="room-mini">' + roomSceneHTML(true) + '</div>' +
      '<div class="rb-text"><b>' + (kitchen ? 'Кухня котёнка' : 'Уголок котёнка') + (isNew ? ' <span class="new-tag">новое</span>' : '') + '</b>' +
      '<span class="rb-line">' + line + '</span>' +
      (nxIt ? '<span class="rb-bar" aria-hidden="true"><i style="width:' + pct + '%"></i></span>' +
        '<span class="rb-stars">' + star(true) + ' ' + st + ' из ' + nxIt.need + '</span>' : '') +
      '</div>' + icon('arrow') + '</button>';
  }

  /* задание из жизни: дочка нажимает «Сделала!» (где надо — сначала фотографирует находку),
     а подарок открывается только после маминого кода */
  function lifeItem(i) { var x = LIFE[i]; return typeof x === 'string' ? { text: x } : (x || { text: '' }); }
  function lifeCardHTML() {
    if (!lifePending()) return '';
    var L = lifeItem(S.lifeDone);
    var gift = S.lifeDone < GIFTS.length;
    var giftWhere = S.lifeDone < HOUSE.room.bonus.length ? 'в уголке' : 'на кухне';
    var photo = S.lifePhoto ? '<img class="life-photo" src="' + S.lifePhoto + '" alt="Фото находки">' : '';
    if (S.lifeWait) {
      return '<div class="life-card wait"><div class="life-head">' + icon('gift') + '<span>Задание из жизни</span></div>' +
        '<p>' + esc(L.text) + '</p>' + photo +
        '<div class="life-wait"><b>Покажи маме!</b> ' + (gift ? 'Подарок уже ждёт ' + giftWhere + ', в коробке с бантиком.' : 'Мама подтвердит, что задание сделано.') + '</div>' +
        '<button class="btn btn-primary" id="lifeMom">Мама: подтвердить</button>' +
        '<button class="btn btn-text" id="lifeBack">Ещё не сделала</button>' +
        '<p class="note">Если мамы нет рядом, она подтвердит позже в настройках, в разделе «Для мамы».</p></div>';
    }
    var needPhoto = L.photo && !S.lifePhoto;
    return '<div class="life-card"><div class="life-head">' + icon('gift') + '<span>Задание из жизни</span></div>' +
      '<p>' + esc(L.text) + '</p>' +
      (L.photo ? (photo || '<p class="note">Сфотографируй, что получилось: мама потом посмотрит.</p>') +
        '<button class="btn btn-soft" id="lifeShot">' + icon('camera') + (S.lifePhoto ? 'Переснять' : 'Сфотографировать') + '</button>' +
        '<input type="file" id="lifeFile" accept="image/*" capture="environment" hidden>' : '') +
      '<button class="btn btn-primary" id="lifeDone"' + (needPhoto ? ' disabled' : '') + '>' + (needPhoto ? 'Сначала сфотографируй' : 'Сделала!') + '</button>' +
      (gift ? '<p class="note">Когда мама подтвердит, ' + esc(catName()) + ' получит подарок ' + (giftWhere === 'на кухне' ? 'на кухню' : 'в уголок') + '.</p>' : '') + '</div>';
  }
  function bindLife(el) {
    var re = function () { var y = window.scrollY; renderHome(); window.scrollTo(0, y); };
    if ($('#lifeShot', el)) $('#lifeShot', el).onclick = function () { Sfx.tap(); $('#lifeFile', el).click(); };
    if ($('#lifeFile', el)) $('#lifeFile', el).onchange = function () {
      var f = this.files && this.files[0];
      this.value = '';
      if (!f) return;
      shrinkPhoto(f, function (url) {
        if (!url) { toast('Не получилось открыть фото. Попробуй ещё раз'); return; }
        S.lifePhoto = url; save(); re();
      });
    };
    if ($('#lifeDone', el)) $('#lifeDone', el).onclick = function () {
      Sfx.tap();
      S.lifeWait = true; save();
      Sfx.note(780, 0, 0.1, 'sine', 0.05);
      re();
    };
    if ($('#lifeBack', el)) $('#lifeBack', el).onclick = function () { Sfx.tap(); S.lifeWait = false; save(); re(); };
    if ($('#lifeMom', el)) $('#lifeMom', el).onclick = function () { Sfx.tap(); askPin(doneLife); };
  }
  /* фото уменьшаем, чтобы влезло в память телефона рядом с прогрессом */
  function shrinkPhoto(file, cb) {
    var rd = new FileReader();
    rd.onerror = function () { cb(''); };
    rd.onload = function () {
      var im = new Image();
      im.onerror = function () { cb(''); };
      im.onload = function () {
        var max = 420, k = Math.min(1, max / Math.max(im.width, im.height));
        var cv = document.createElement('canvas');
        cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
        cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
        try { cb(cv.toDataURL('image/jpeg', 0.62)); } catch (e) { cb(''); }
      };
      im.src = rd.result;
    };
    rd.readAsDataURL(file);
  }
  /* мамин код: 4 цифры. Хранится не цифрами, а «отпечатком», чтобы его не было видно в файле прогресса */
  function pinHash(p) { var h = 5381; p = 'mew:' + p; for (var i = 0; i < p.length; i++) h = ((h << 5) + h + p.charCodeAt(i)) >>> 0; return 'h' + h.toString(36); }
  function askPin(onOk, mode) {
    mode = mode || (S.parentPin ? 'check' : 'create');
    closeSheet();
    var scrim = document.createElement('div');
    scrim.className = 'scrim';
    var sh = document.createElement('div');
    sh.className = 'sheet pin-sheet';
    sh.setAttribute('role', 'dialog');
    sh.setAttribute('aria-label', 'Мамин код');
    var first = '', val = '';
    var title = function () {
      if (mode === 'create') return first ? 'Повторите код' : 'Мама, придумайте код';
      return 'Мамин код';
    };
    var lead = function () {
      if (mode === 'create') return first ? 'Ещё раз те же 4 цифры.' : '4 цифры, которые знаете только вы. Дочке не показывайте. Код понадобится, чтобы подтверждать задания из жизни.';
      return 'Мама вводит свой код, и подарок открывается.';
    };
    var draw = function (msg) {
      sh.innerHTML = '<h3>' + esc(title()) + '</h3><p>' + esc(lead()) + '</p>' +
        '<div class="pin-dots" aria-live="polite">' + [0, 1, 2, 3].map(function (i) { return '<i class="' + (i < val.length ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
        '<p class="pin-msg">' + esc(msg || '') + '</p>' +
        '<div class="pin-pad">' + ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map(function (k) {
          if (!k) return '<span></span>';
          return '<button class="pin-key" data-k="' + k + '" aria-label="' + (k === 'del' ? 'Стереть' : k) + '">' + (k === 'del' ? icon('back') : k) + '</button>';
        }).join('') + '</div>' +
        '<div class="sheet-actions"><button class="btn btn-text" id="pin-no">Отмена</button></div>';
      $('#pin-no', sh).onclick = closeSheet;
    };
    var full = function () {
      if (mode === 'create') {
        if (!first) { first = val; val = ''; draw(); return; }
        if (val !== first) { first = ''; val = ''; draw('Коды не совпали. Придумайте ещё раз'); shake($('.pin-dots', sh)); return; }
        S.parentPin = pinHash(val); save();
        closeSheet(); toast('Код сохранён'); onOk && onOk();
        return;
      }
      if (pinHash(val) === S.parentPin) { closeSheet(); onOk && onOk(); return; }
      val = ''; draw('Код неверный. Попроси маму ввести ещё раз'); shake($('.pin-dots', sh)); buzz([30, 40, 30]);
    };
    sh.addEventListener('click', function (e) {
      var b = e.target.closest('.pin-key');
      if (!b) return;
      Sfx.tap();
      var k = b.dataset.k;
      if (k === 'del') val = val.slice(0, -1);
      else if (val.length < 4) val += k;
      draw();
      if (val.length === 4) setTimeout(full, 160);
    });
    draw();
    document.body.appendChild(scrim);
    document.body.appendChild(sh);
    requestAnimationFrame(function () { requestAnimationFrame(function () { sh.classList.add('show'); }); });
    scrim.onclick = closeSheet;
  }

  function doneLife() {
    var gift = GIFTS[S.lifeDone] || null;
    if (gift) S.house = S.lifeDone < HOUSE.room.bonus.length ? 'room' : 'kitchen';
    var album = Array.isArray(S.lifeAlbum) ? S.lifeAlbum : [];
    album.unshift({ text: lifeItem(S.lifeDone).text, photo: S.lifePhoto || '', at: Date.now() });
    S.lifeAlbum = album.slice(0, 24);
    S.lifeWait = false;
    S.lifePhoto = '';
    S.lifeDone++;
    save();
    Sfx.win();
    buzz([20, 60, 20]);
    if (gift) {
      openSheet('ok', { title: 'Вот это сила!', text: 'Английский уже работает в настоящей жизни. А ' + catName() + ' получает подарок: ' + gift.title.toLowerCase() + '.' }, function () { renderRoom(); });
    } else {
      openSheet('ok', { title: 'Вот это сила!', text: 'Английский уже работает в настоящей жизни.' }, function () { renderHome(); });
    }
  }

  /* ---------- уголок котёнка ---------- */

  function renderRoom() {
    inLevel = false;
    useRoom(S.house);
    if (roomKeepX === null) { roomZone = 'bed'; roomEdit = false; }
    var kitchen = ROOM === HOUSE.kitchen;
    var where = ROOM.where || 'в уголке';
    var open = unlockedItems();
    var openIds = open.map(function (it) { return it.id; });
    var newIds = openIds.filter(function (id) { return seenIds().indexOf(id) < 0; });
    var st = totalStars();
    var nxIt = nextItem();
    var lead = kitchen
      ? (open.length ? 'Вещи на кухне открываются за звёзды из кухонных секретов. Выбирай, какие поставить, — поменять можно в любой момент.'
        : 'Кухня пока пустая. Первая вещь откроется за первую звезду в кухонном секрете.')
      : open.length
      ? 'Здесь живёт ' + esc(catName()) + '. Выбирай, какие вещи поставить, — поменять можно в любой момент.'
      : 'Здесь будет жить ' + esc(catName()) + '. Первая вещь откроется за первую звезду.';
    var kr = kitchenRule();
    var houseTabs = HOUSE.kitchen ? '<div class="house-tabs" role="group" aria-label="Комната или кухня">' + [['room', 'Комната'], ['kitchen', 'Кухня']].map(function (x) {
      var locked = x[0] === 'kitchen' && !kitchenOpen();
      var dot = !locked && x[0] !== S.house && withRoom(x[0], roomHasNew);
      return '<button class="house-tab' + (locked ? ' locked' : '') + '" data-house="' + x[0] + '" aria-pressed="' + (S.house === x[0]) + '">' + (locked ? icon('lock') : '') + x[1] +
        (dot ? '<span class="tab-dot" aria-label="Есть новая вещь"></span>' : '') + '</button>';
    }).join('') + '</div>' : '';
    var row = function (it, bonus) {
      var isOpen = openIds.indexOf(it.id) > -1;
      var v = variantOf(it);
      var body;
      if (isOpen) {
        body = it.variants.length > 1
          ? '<div class="chips small" role="group" aria-label="' + esc(it.title) + ': вариант">' + it.variants.map(function (x, i) {
            return '<button class="chip" data-item="' + it.id + '" data-v="' + i + '" aria-pressed="' + ((S.room[it.id] || 0) === i) + '">' + esc(x.name) + '</button>';
          }).join('') + '</div>'
          : '<p class="note">' + (bonus ? 'Подарок за задание из жизни' : 'Уже ' + where) + '</p>';
      } else {
        var waitHere = bonus && giftWaiting() && ROOM.bonus.indexOf(it) + bonusStart() === S.lifeDone;
        body = '<p class="note">' + icon(waitHere ? 'gift' : 'lock') + (waitHere ? 'Ждёт, когда мама подтвердит задание' : bonus ? 'Подарок за задание из жизни' : 'Откроется на ' + it.need + ' ' + starsWord(it.need) + (kitchen ? ' за кухню' : '') + ' · у тебя ' + st) + '</p>';
      }
      var hidden = roomHidden().indexOf(it.id) > -1;
      var tog = isOpen ? '<button class="rtoggle" data-hide="' + it.id + '" aria-pressed="' + !hidden + '">' + (hidden ? 'Поставить' : 'Убрать') + '</button>' : '';
      return '<li class="ritem' + (isOpen ? '' : ' locked') + (hidden ? ' off' : '') + '"><div class="ritem-thumb">' + pieceHTML(it, v) + '</div>' +
        '<div class="ritem-body"><div class="ritem-head"><h3>' + esc(it.title) + (newIds.indexOf(it.id) > -1 ? ' <span class="new-tag">новое</span>' : '') + '</h3>' + tog + '</div>' +
        (hidden ? '<p class="note">Сейчас не ' + where + '</p>' : body) + '</div></li>';
    };
    var el = show(
      '<div class="page-head"><h1>Дом</h1><button class="round-btn" id="set" aria-label="Настройки">' + icon('sliders') + '</button></div>' +
      houseTabs +
      '<p class="page-lead">' + lead + '</p>' +
      '<div class="room-wrap play" id="scene">' + roomSceneHTML() + modeBtnHTML() + '</div>' +
      '<div class="preload-poses" aria-hidden="true">' + Object.keys(ROOM.poses || {}).map(function (n) { return '<img src="' + ROOM.poses[n].img + '" alt="">'; }).join('') + '</div>' +
      (open.length ? '<div class="room-edit" id="redbar"></div>' : '') +
      (open.length ? '<p class="room-hint play">' + (ROOM.span > 1 ? 'Листай комнату стрелками или пальцем. ' : '') + 'Нажми на вещь — ' + esc(catName()) + ' скажет, как она по-английски</p>' : '') +
      '<p class="room-next">' + (kitchen ? 'Звёзд за кухонные секреты: ' + st + '. ' : '') + (nxIt ? 'До новой вещи «' + esc(nxIt.title) + '»: ' + (nxIt.need - st) + ' ' + starsWord(nxIt.need - st) : 'Все вещи за звёзды открыты!') + '</p>' +
      '<div class="section-head"><h2>Вещи</h2><span class="meta">' + open.length + ' из ' + (ROOM.items.length + ROOM.bonus.length) + '</span></div>' +
      '<ul class="ritems">' + ROOM.items.map(function (it) { return row(it, false); }).join('') + '</ul>' +
      '<div class="section-head"><h2>Подарки</h2><span class="meta">за задания из жизни</span></div>' +
      '<ul class="ritems">' + ROOM.bonus.map(function (it) { return row(it, true); }).join('') + '</ul>' +
      sil(5, 'sil-end') + tabbar('room'), 'home');
    S.roomSeen = seenIds().concat(openIds.filter(function (id) { return seenIds().indexOf(id) < 0; }));
    save();
    $$('.house-tab', el).forEach(function (b) {
      b.onclick = function () {
        Sfx.tap();
        if (b.classList.contains('locked')) { toast('Кухня откроется вместе с секретом «' + (kr ? kr.title : 'кухни') + '»'); return; }
        if (b.dataset.house === S.house) return;
        S.house = b.dataset.house; save();
        renderRoom();
      };
    });
    $$('.chip[data-item]', el).forEach(function (c) {
      c.onclick = function () {
        Sfx.tap();
        var id = c.dataset.item;
        S.room[id] = +c.dataset.v;
        save();
        $$('.chip[data-item="' + id + '"]', el).forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
        setScene($('#scene', el), true);
        var p = $('.rpiece[data-id="' + id + '"]', el);
        if (p) p.classList.add('pop');
        var it = ROOM.items.concat(ROOM.bonus).filter(function (x) { return x.id === id; })[0];
        var th = c.closest('.ritem').querySelector('.ritem-thumb');
        if (it && th) th.innerHTML = pieceHTML(it, variantOf(it));
      };
    });
    $$('.rtoggle', el).forEach(function (b) {
      b.onclick = function () {
        Sfx.tap();
        var id = b.dataset.hide;
        var hid = roomHidden().slice();
        var i = hid.indexOf(id);
        if (i > -1) hid.splice(i, 1); else hid.push(id);
        S.roomHide = hid; save();
        var y = window.scrollY;
        var sc0 = $('.room-scroll', el);
        roomKeepX = sc0 ? sc0.scrollLeft : null;
        renderRoom();
        window.scrollTo(0, y);
        var p = $('.rpiece[data-id="' + id + '"]');
        if (p) p.classList.add('pop');
      };
    });
    $('#set', el).onclick = function () { Sfx.tap(); renderSettings(); };
    var sc1 = $('#scene .room-scroll', el);
    if (roomKeepX !== null) { sc1.scrollLeft = roomKeepX; roomKeepX = null; } else centerRoom(sc1);
    bindRoomPlay($('#scene', el));
    bindRoomMode($('#scene', el));
    bindRoomEdit($('#scene', el), $('#redbar', el));
    bindRoomPan($('#scene', el));
    bindTabs(el);
  }

  /* ---------- тетрадь секретов ---------- */

  function ruleCardHTML(r, reveal) {
    var c = r.card;
    var h = '<article class="rulecard' + (reveal ? ' reveal' : '') + '">' +
      '<div class="rulecard-head"><span class="seal">' + icon('seal') + '</span><h3>' + esc(c.title) + '</h3></div>' +
      '<p class="rule-text" style="margin-top:0">' + esc(c.text) + '</p>';
    if (c.formula) {
      h += '<div class="formula" style="margin-top:12px">' + c.formula.map(function (f, i) {
        return (i ? '<span class="plus">+</span>' : '') + '<span class="blk ' + f[1] + '">' + esc(f[0]) + '</span>';
      }).join('') + '</div>';
    }
    if (c.list) {
      h += '<ul class="rule-list">' + c.list.map(function (x) {
        return '<li><span class="blk plain" lang="en">' + x[0] + '</span> звучит «' + x[1] + '», как в ' + sayBtn(x[2], null, 'small') + '</li>';
      }).join('') + '</ul>';
    }
    if (c.rows) {
      h += '<ul class="rule-list rows">' + c.rows.map(function (x) {
        return '<li><span class="blk plain" lang="en">' + esc(x[0]) + '</span><span class="row-desc"><span>' + esc(x[1]) + '</span>' + sayBtn(x[2], null, 'small') + '</span></li>';
      }).join('') + '</ul>';
    }
    if (c.bridges) {
      h += '<ul class="rule-list">' + c.bridges.map(function (x) {
        return '<li><span lang="en">' + esc(x[0]) + '</span>' + icon('arrow') + '<span class="blk bridge" lang="en">' + x[1] + '</span></li>';
      }).join('') + '</ul>';
    }
    if (c.examples) {
      h += '<div class="rule-examples">' + c.examples.map(function (x) { return sayBtn(x, null, 'small'); }).join('') + '</div>';
    }
    return h + '</article>';
  }

  function renderBook() {
    inLevel = false;
    var n = REAL.filter(function (r) { return S.cards.indexOf(r.id) > -1; }).length;
    var el = show(
      '<div class="page-head"><h1>Тетрадь секретов</h1><button class="round-btn" id="set" aria-label="Настройки">' + icon('sliders') + '</button></div>' +
      '<p class="page-lead">Разгадано ' + n + ' из ' + REAL.length + '. Нажимай на английские слова, чтобы послушать.</p>' +
      '<div class="book">' + REAL.map(function (r) {
        if (S.cards.indexOf(r.id) > -1) return ruleCardHTML(r);
        return '<article class="rulecard locked"><div class="rulecard-head"><span class="seal">' + icon('lock') + '</span>' +
          '<div><h3>Секрет ещё не найден</h3><p class="note">Он спрятан в «' + esc(r.title) + '»</p></div></div></article>';
      }).join('') + '</div>' + sil(6, 'sil-end') + tabbar('book'), 'home');
    $('#set', el).onclick = function () { Sfx.tap(); renderSettings(); };
    bindTabs(el);
  }

  /* ---------- настройки ---------- */

  var RATES = [['bored', '😴', 'Скучно'], ['ok', '🙂', 'Нормально'], ['fire', '🔥', 'Огонь']];

  function ratingsHTML() {
    if (!S.ratings.length) return '<p class="empty-note">Пока нет оценок. Они появятся после первого уровня.</p>';
    return '<ul class="ratings">' + S.ratings.slice(0, 40).map(function (x) {
      var parts = x.k.split(':');
      var r = ruleById(parts[0]);
      if (parts[0] === 'rv') { var rvx = rvById(parts[1]); r = { title: 'Повторение' + (rvx ? ' · ' + trackName(rvx.track) + ', ' + rvRange(rvx).toLowerCase() : '') }; parts[1] = ''; }
      var rate = RATES.filter(function (q) { return q[0] === x.mood; })[0] || RATES[1];
      var d = new Date(x.at);
      var date = ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2);
      var stepName = C.steps[parts[1]] ? (C.steps[parts[1]].short || C.steps[parts[1]].title) : '';
      return '<li><span class="emo" aria-label="' + rate[2] + '">' + rate[1] + '</span><span>' + (r ? esc(r.title) : '?') + ' · ' + stepName + '</span><time>' + date + '</time></li>';
    }).join('') + '</ul>';
  }

  function renderSettings() {
    inLevel = false;
    var el = show(
      '<div class="page-head"><button class="round-btn" id="back" aria-label="Назад">' + icon('back') + '</button><h1>Настройки</h1></div>' +
      '<div class="set-group"><h2>Котёнок</h2><p>Сейчас котёнка зовут ' + esc(catName()) + '.</p><button class="btn btn-soft" id="rename">Поменять имя</button></div>' +
      (S.kidName ? '<div class="set-group"><h2>' + gk('Друг', 'Подруга') + ' котёнка</h2><p>Сейчас ' + gk('друга', 'подругу') + ' зовут ' + esc(kidName()) + '.</p><button class="btn btn-soft" id="rekid">Поменять имя ' + gk('друга', 'подруги') + '</button></div>' : '') +
      momHTML() +
      '<div class="set-group"><h2>Звук</h2><p>Английские слова произносит голос телефона. Если ничего не слышно, проверь, не включён ли беззвучный режим.</p>' +
      '<button class="btn btn-soft" id="test">' + icon('speaker') + 'Проверить голос</button>' +
      '<button class="btn btn-soft" id="mute">Звуки ответов: ' + (S.mute ? 'выключены' : 'включены') + '</button>' +
      '<button class="btn btn-soft" id="slow">Читать медленно: ' + (S.slow ? 'включено' : 'выключено') + '</button>' +
      '<p>Если слово не расслышала, нажми на него ещё раз: котёнок прочитает медленнее.</p></div>' +
      '<div class="set-group"><h2>Оценки уровней</h2><p>По ним мы поймём, что скучно, а что огонь, и переделаем.</p>' + ratingsHTML() + '</div>' +
      '<div class="set-group"><h2>Прогресс в файле</h2><p>Сохрани прогресс в файл, чтобы не потерять его или перенести на другое устройство. Там нажми «Загрузить из файла».</p>' +
      '<button class="btn btn-soft" id="export">' + icon('folder') + 'Сохранить в файл</button>' +
      '<button class="btn btn-soft" id="import">Загрузить из файла</button>' +
      '<input type="file" id="importfile" accept=".json,application/json" hidden></div>' +
      '<div class="set-group"><h2>Начать заново</h2><p>Сотрёт звёзды, секреты и оценки на этом телефоне.</p>' +
      '<button class="btn btn-text danger" id="reset">Стереть прогресс</button></div>' + sil(3, 'sil-end'), 'settings');
    $('#back', el).onclick = function () { Sfx.tap(); renderHome(); };
    bindMom(el);
    $('#rename', el).onclick = function () { Sfx.tap(); renderName(false); };
    if (S.kidName) $('#rekid', el).onclick = function () { Sfx.tap(); renderKid(renderSettings, renderSettings); };
    $('#test', el).onclick = function () { Voice.speak('Hello! I am ' + catName() + '.', $('#test', el)); };
    $('#mute', el).onclick = function () { S.mute = !S.mute; save(); renderSettings(); };
    $('#slow', el).onclick = function () { S.slow = !S.slow; save(); renderSettings(); Voice.speak('Hello! I am ' + catName() + '.'); };
    $('#export', el).onclick = function () { Sfx.tap(); exportProgress(); };
    $('#import', el).onclick = function () { Sfx.tap(); $('#importfile', el).click(); };
    $('#importfile', el).onchange = function () { var f = this.files && this.files[0]; this.value = ''; if (f) importProgress(f); };
    $('#reset', el).onclick = function () {
      askConfirm('Стереть весь прогресс?', 'Звёзды, секреты и оценки пропадут, вернуть их будет нельзя. Игра начнётся с первого экрана.', 'Стереть', function () {
        S = fresh();
        save();
        renderWelcome();
      });
    };
  }

  /* раздел «Для мамы»: подтвердить задание, мамин код, альбом находок */
  function momHTML() {
    var h = '<div class="set-group mom"><h2>Для мамы</h2>' +
      '<p>Подарок за задание из жизни открывается только после маминого кода.</p>';
    if (S.lifeWait && lifePending()) {
      var L = lifeItem(S.lifeDone);
      h += '<div class="mom-wait"><b>Ждёт проверки:</b><p>' + esc(L.text) + '</p>' +
        (S.lifePhoto ? '<img class="life-photo" src="' + S.lifePhoto + '" alt="Фото находки">' : '') +
        '<button class="btn btn-primary" id="momOk">Подтвердить задание</button></div>';
    }
    h += S.parentPin
      ? '<button class="btn btn-soft" id="momPin">Сменить код</button><button class="btn btn-text" id="momForgot">Забыла код</button>'
      : '<p class="note">Код ещё не задан. Игра попросит придумать его при первой проверке.</p><button class="btn btn-soft" id="momPin">Задать код</button>';
    if (S.pinResetAt) h += '<p class="note">Код сбрасывали ' + new Date(S.pinResetAt).toLocaleDateString('ru-RU') + '.</p>';
    var album = (Array.isArray(S.lifeAlbum) ? S.lifeAlbum : []).filter(function (a) { return a.photo; });
    if (album.length) {
      h += '<h3 class="mom-sub">Альбом находок</h3><div class="mom-album">' + album.map(function (a, i) {
        return '<button class="mom-shot" data-a="' + i + '"><img src="' + a.photo + '" alt=""><span>' + new Date(a.at).toLocaleDateString('ru-RU') + '</span></button>';
      }).join('') + '</div>';
    }
    return h + '</div>';
  }
  function bindMom(el) {
    var y = function () { var s = window.scrollY; renderSettings(); window.scrollTo(0, s); };
    if ($('#momOk', el)) $('#momOk', el).onclick = function () { Sfx.tap(); askPin(doneLife); };
    if ($('#momPin', el)) $('#momPin', el).onclick = function () {
      Sfx.tap();
      if (!S.parentPin) askPin(y, 'create');
      else askPin(function () { setTimeout(function () { askPin(y, 'create'); }, 60); }, 'check');
    };
    if ($('#momForgot', el)) $('#momForgot', el).onclick = function () {
      Sfx.tap();
      askConfirm('Сбросить мамин код?', 'Код сотрётся, при следующей проверке игра попросит придумать новый. В этом разделе останется отметка, что код сбрасывали.', 'Сбросить', function () {
        S.parentPin = ''; S.pinResetAt = Date.now(); save(); y();
      });
    };
    var album = (Array.isArray(S.lifeAlbum) ? S.lifeAlbum : []).filter(function (a) { return a.photo; });
    $$('.mom-shot', el).forEach(function (b) {
      b.onclick = function () {
        var a = album[+b.dataset.a];
        if (!a) return;
        closeSheet();
        var scrim = document.createElement('div'); scrim.className = 'scrim';
        var sh = document.createElement('div'); sh.className = 'sheet';
        sh.innerHTML = '<img class="mom-big" src="' + a.photo + '" alt="Фото находки"><p>' + esc(a.text) + '</p><p class="note">' + new Date(a.at).toLocaleDateString('ru-RU') + '</p>' +
          '<div class="sheet-actions"><button class="btn btn-primary" id="mb-ok">Закрыть</button></div>';
        document.body.appendChild(scrim); document.body.appendChild(sh);
        requestAnimationFrame(function () { requestAnimationFrame(function () { sh.classList.add('show'); }); });
        $('#mb-ok', sh).onclick = closeSheet; scrim.onclick = closeSheet;
      };
    });
  }

  /* ---------- прогресс в файл и из файла ---------- */

  function exportProgress() {
    var d = new Date();
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var day = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    var safeName = String(catName()).replace(/[\\/:*?"<>|\s]+/g, '-').slice(0, 30);
    var name = 'MEW-' + (safeName || 'kotenok') + '-' + day + '.json';
    var text = JSON.stringify({ app: 'mew', v: 1, saved: d.toISOString(), data: S }, null, 1);
    var download = function () {
      var url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
      var a = document.createElement('a');
      a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      openSheet('ok', { title: 'Файл сохранён', text: 'Файл «' + name + '» лежит в загрузках. Береги его: в нём все звёзды и вещи котёнка.' });
    };
    /* на телефоне удобнее «Поделиться»: можно сохранить в «Файлы», на Диск или отправить себе в мессенджер */
    var file;
    try { file = new File([text], name, { type: 'application/json' }); } catch (e) { file = null; }
    var touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (touch && file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: 'Прогресс MEW' }).catch(function (e) { if (!e || e.name !== 'AbortError') download(); });
    } else {
      download();
    }
  }

  function importProgress(f) {
    var bad = function () {
      openSheet('bad', { title: 'Это не тот файл', text: 'Выбери файл, который игра сохранила раньше. Его имя начинается с MEW.' });
    };
    var rd = new FileReader();
    rd.onload = function () {
      var obj;
      try { obj = JSON.parse(rd.result); } catch (e) { bad(); return; }
      var data = obj && obj.app === 'mew' && obj.data;
      if (!data || typeof data !== 'object' || typeof data.steps !== 'object') { bad(); return; }
      var stars = 0;
      Object.keys(data.steps).forEach(function (k) { stars += (data.steps[k] && data.steps[k].stars) || 0; });
      var when = obj.saved ? new Date(obj.saved).toLocaleDateString('ru-RU') : '';
      askConfirm('Загрузить прогресс?',
        'В файле: котёнок ' + (data.catName || 'без имени') + ', звёзд: ' + stars + (when ? ', сохранено ' + when : '') + '. Прогресс, который сейчас на этом устройстве, заменится.',
        'Загрузить', function () {
          S = Object.assign(fresh(), data);
          save();
          applyKid();
          renderHome();
          openSheet('ok', { title: 'Прогресс загружен', text: 'С возвращением! Все звёзды и вещи котёнка на месте.' });
        });
    };
    rd.onerror = bad;
    rd.readAsText(f);
  }

  /* ---------- уровень ---------- */

  var R = null;

  function startStep(r, i) {
    if (!inLevel) { try { history.pushState({ lv: 1 }, ''); } catch (e) { /* без истории */ } }
    inLevel = true;
    var s = r.steps[i];
    var st = C.steps[s.id];
    if (s.id === 'student' && !S.kidName) { renderKid(function () { startStep(r, i); }, function () { renderHome(); }); return; }
    stepIntro(r, i, function () { runLevel(r, i); }, 'Поехали');
  }
  /* вступление к шагу: в начале шага и когда ребёнок вернулся «назад» с первого задания */
  function stepIntro(r, i, onGo, goLabel) {
    var s = r.steps[i];
    var st = C.steps[s.id];
    var el = show(
      '<div class="lv-top" style="grid-template-columns:44px 1fr"><button class="round-btn" id="x" aria-label="Закрыть">' + icon('close') + '</button><span></span></div>' +
      '<div class="intro-photo"><img src="' + IMG[st.img] + '" alt=""></div>' +
      '<div class="intro-body"><h1>' + st.title + '</h1><p class="case-line">' + caseLabel(r) + ' · ' + esc(r.title) + '</p><p>' + esc(s.intro) + '</p></div>' +
      '<div class="lv-foot"><button class="btn btn-primary" id="go">' + goLabel + '</button></div>', 'level');
    $('#x', el).onclick = function () { Sfx.tap(); renderHome(); };
    $('#go', el).onclick = function () { Sfx.tap(); onGo(); };
  }

  function pickReview(r, s) {
    var pool = [], miss = [], m = mistMap();
    REAL.forEach(function (rr) {
      rr.steps.forEach(function (ss) {
        if ((rr === r && ss === s) || !stepDone(rr.id, ss.id)) return;
        ss.tasks.forEach(function (t, k) {
          var x = { t: t, k: k, r: rr, s: ss };
          if (t.review) pool.push(x);
          if (m[rr.id + ':' + ss.id + ':' + k] && !NO_ANSWER[t.type]) miss.push(x);
        });
      });
    });
    if (miss.length && Math.random() < 0.6) return pick(miss);
    return pool.length ? pick(pool) : null;
  }

  /* шаг короче примерно на треть: обучающие задания (без пометки review) и найденный секрет остаются всегда,
     из тренировочных (review) каждый раз случайно убираются лишние. Убранные не пропадают: они потом приходят как «Повторение». */
  function trimTasks(tasks) {
    var need = Math.max(5, Math.round(tasks.length * 2 / 3));
    var extra = [];
    tasks.forEach(function (t, k) { if (k > 0 && t.review && t.type !== 'rule') extra.push(k); });
    var drop = {};
    var cut = Math.min(tasks.length - need, extra.length);
    while (cut-- > 0) { var j = Math.floor(Math.random() * extra.length); drop[extra.splice(j, 1)[0]] = 1; }
    return tasks.map(function (t, k) { return { t: t, k: k }; }).filter(function (x) { return !drop[x.k]; });
  }

  function runLevel(r, i, full) {
    var s = r.steps[i];
    var queue = full ? s.tasks.map(function (t, k) { return { t: t, k: k }; }) : trimTasks(s.tasks);
    var rv = pickReview(r, s);
    if (rv) queue.push({ t: rv.t, k: rv.k, from: rv, review: true });
    R = { r: r, i: i, s: s, queue: queue, pos: 0, errors: 0, pct: 0 };
    renderTask();
  }

  /* уровень-повторение: до 4 заданий с ошибками, остальные — поровну из каждого секрета, всего 9 */
  function reviewQueue(rv) {
    var pool = rvPool(rv);
    var miss = shuffled(pool.filter(function (x) { return x.n > 0; })).sort(function (a, b) { return b.n - a.n; }).slice(0, 4);
    var rest = shuffled(pool.filter(function (x) { return miss.indexOf(x) < 0; }));
    var by = rvRules(rv).map(function (r) { return rest.filter(function (x) { return x.r === r; }); });
    var out = miss.slice(), j = 0, guard = 0;
    while (out.length < 9 && guard++ < 200) {
      var list = by[j++ % by.length];
      if (list.length) out.push(list.shift());
      if (by.every(function (l) { return !l.length; })) break;
    }
    return shuffled(out).map(function (x) { return { t: x.t, k: x.k, from: x, fix: x.n > 0 }; });
  }
  function startReview(rv) {
    if (!inLevel) { try { history.pushState({ lv: 1 }, ''); } catch (e) { /* без истории */ } }
    inLevel = true;
    reviewIntro(rv, function () { runReview(rv); }, 'Поехали');
  }
  function reviewIntro(rv, onGo, goLabel) {
    var miss = rvMistakes(rv);
    var el = show(
      '<div class="lv-top" style="grid-template-columns:44px 1fr"><button class="round-btn" id="x" aria-label="Закрыть">' + icon('close') + '</button><span></span></div>' +
      '<div class="intro-photo"><img src="' + IMG.try + '" alt=""></div>' +
      '<div class="intro-body"><h1>Повторение</h1><p class="case-line">' + trackName(rv.track) + ' · ' + rvRange(rv) + '</p>' +
      '<p>Задания из прошлых секретов вперемешку: ' + esc(rvRules(rv).map(function (r) { return '«' + r.title + '»'; }).join(', ')) + '.</p>' +
      (miss ? '<p class="rv-miss">' + yarnIco() + 'Сначала ' + miss + ' ' + mistakesWord(miss) + ', где раньше была ошибка. Ответь верно — и ошибка исчезнет.</p>' : '') +
      '</div>' +
      '<div class="lv-foot"><button class="btn btn-primary" id="go">' + goLabel + '</button></div>', 'level');
    $('#x', el).onclick = function () { Sfx.tap(); renderHome(); };
    $('#go', el).onclick = function () { Sfx.tap(); onGo(); };
  }
  function runReview(rv) {
    var queue = reviewQueue(rv);
    var f = queue[0] ? queue[0].from : { r: rvRules(rv)[0], s: rvRules(rv)[0].steps[0] };
    R = { rv: rv, r: f.r, s: f.s, i: 0, queue: queue, pos: 0, errors: 0, pct: 0, cleared: 0 };
    renderTask();
  }
  /* ошибка запоминается за конкретным заданием; верный ответ в другой раз — и она стирается */
  function itemKey(item) {
    if (typeof item.k !== 'number') return null;
    var o = item.from || R;
    return o.r.id + ':' + o.s.id + ':' + item.k;
  }

  function renderTask() {
    if (R.pos >= R.queue.length) { finishLevel(); return; }
    var item = R.queue[R.pos];
    if (R.rv && item.from) { R.r = item.from.r; R.s = item.from.s; }
    var st = C.steps[R.s.id];
    var pct = Math.round(R.pos / R.queue.length * 100);
    R.maxPos = Math.max(R.maxPos || 0, R.pos);
    var revisit = R.pos < R.maxPos;
    /* «Секрет» — карточка правила поверх задания; в шаге «Заметь» появляется, когда секрет уже найден */
    var canRule = (R.s.id !== 'clues' && !R.rv) || S.cards.indexOf(R.r.id) > -1;
    var el = show(
      '<div class="lv-top"><button class="round-btn" id="x" aria-label="Выйти из уровня">' + icon('close') + '</button>' +
      '<button class="round-btn" id="prev" aria-label="Назад, к прошлому заданию">' + icon('back') + '</button>' +
      '<div class="progress" role="progressbar" aria-label="Пройдено" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + R.pct + '%"></i></div>' +
      (canRule ? '<button class="rule-btn" id="rulebtn" aria-label="Посмотреть секрет">' + icon('key') + '<span>Секрет</span></button>'
        : '<span class="role-chip">' + (R.rv ? 'Повторение' : st.short || st.title) + '</span>') + '</div>' +
      '<div class="lv-body enter" id="body"></div><div class="lv-foot" id="foot"></div>', 'level', false);
    requestAnimationFrame(function () { requestAnimationFrame(function () { $('.progress > i', el).style.width = pct + '%'; }); });
    R.pct = pct;
    $('#x', el).onclick = function () {
      if (R.pos > 0) askConfirm('Выйти из уровня?', catName() + ' подождёт тебя здесь. Только этот уровень придётся начать заново.', 'Выйти', renderHome, IMG.sleep);
      else renderHome();
    };
    $('#prev', el).onclick = function () {
      Sfx.tap();
      if (R.pos > 0) { R.pos--; renderTask(); }
      else if (R.rv) reviewIntro(R.rv, function () { renderTask(); }, 'Дальше');
      else stepIntro(R.r, R.i, function () { renderTask(); }, 'Дальше');
    };
    if (canRule) $('#rulebtn', el).onclick = function () { Sfx.tap(); openRuleSheet(); };
    var body = $('#body', el);
    var foot = $('#foot', el);
    /* котёнок сверху даёт задание: в облачко переезжает первый вопрос задания */
    var kidStep = R.s.id === 'student';
    /* на всех шагах: крупный котёнок сверху, задание посередине, кнопки ответа внизу (см. fitStage) */
    body.classList.add('stage', 'stage-big', 't-' + item.t.type);
    R.host = item.t.type === 'rule' ? IMG.happy : IMG[st.img];
    var hostName = kidStep ? kidName() : catName();
    body.insertAdjacentHTML('beforeend', '<div class="host big' + (kidStep ? ' kid' : '') + '"><img id="hostimg" src="' + R.host + '" alt="Котёнок ' + esc(hostName) + '">' +
      '<div class="host-bubble"><div class="who">' + esc(hostName) + '</div><div id="hostsay"></div></div></div>');
    if (R.rv) body.insertAdjacentHTML('beforeend', '<span class="review-tag' + (item.fix ? ' fix' : '') + '"><img src="' + IMG.yarn + '" alt="">' + (item.again ? 'Ещё разок' : item.fix ? 'Работа над ошибкой' : esc(R.r.title)) + '</span>');
    else if (item.review) body.insertAdjacentHTML('beforeend', '<span class="review-tag"><img src="' + IMG.yarn + '" alt="">Повторение</span>');
    else if (item.again) body.insertAdjacentHTML('beforeend', '<span class="review-tag"><img src="' + IMG.yarn + '" alt="">Ещё разок</span>');
    var api = makeApi(item, foot, revisit);
    TASKS[item.t.type](item.t, body, api);
    var say = $('#hostsay', el);
    var q = $$('.prompt', body).filter(function (p) { return p.parentNode === body; })[0];
    if (q) say.appendChild(q); else say.innerHTML = '<p class="prompt">Давай попробуем!</p>';
    /* середина экрана — одним блоком, чтобы она стояла посередине свободного места; кнопки ответа остаются внизу */
    var mids = [].slice.call(body.children).filter(function (n) { return !n.classList.contains('host') && !n.classList.contains('review-tag'); });
    var last = mids[mids.length - 1];
    if (last && last.classList.contains('opts') && mids.length > 1) mids.pop();
    if (mids.length) {
      var mid = document.createElement('div');
      mid.className = 'mid';
      body.insertBefore(mid, mids[0]);
      mids.forEach(function (n) { mid.appendChild(n); });
    }
    fitStage(body);
  }
  /* если задание длинное и не помещается: сначала котёнок поменьше, потом — маленький сбоку от облачка */
  function fitStage(body) {
    var app = $('.app') || body;
    var over = function () {
      return Math.max(body.scrollHeight - body.clientHeight, app.scrollHeight - window.innerHeight, document.scrollingElement.scrollHeight - window.innerHeight) > 2;
    };
    if (!over()) return;
    body.classList.remove('stage-big'); body.classList.add('stage-compact');
    if (!over()) return;
    body.classList.remove('stage-compact'); body.classList.add('stage-side');
    $('.host', body).classList.remove('big');
  }
  /* настроение котёнка сверху: радуется верному ответу, удивляется ошибке, потом снова обычный */
  function hostMood(src) { var im = $('#hostimg'); if (im && R && !isKidStep()) im.src = src || R.host; }
  /* что говорит друг в окошке ответа на шаге «Научи» */
  function kidLines(ok) {
    return ok
      ? ['Спасибо!', gk('Ага, понял!', 'Ага, поняла!'), 'Теперь я знаю!', 'Ура, запомню!', 'Вот оно что!', 'Мур, спасибо!']
      : ['Хм, а точно?', 'Давай ещё посмотрим', gk('Ой, я запутался', 'Ой, я запуталась'), 'Подумаем ещё?'];
  }

  /* реплики котёнка в окошке ответа; без «угадал/угадала», чтобы подходили и девочке, и мальчику */
  var OK_TITLES = ['Мур! Верно!', 'Мяу! В точку!', 'Ура, так и есть!', 'Дай лапу! Верно!', 'Мур-р-р! Точно!', 'Секрет работает!', 'Вот это да!', 'Ты молодец!', 'Есть! Мур!', 'Лапки вверх!'];
  var BAD_TITLES = ['Ошибочка', 'Ой, не то', 'Пока не так', 'Мяу? Не то', 'Хм, давай ещё разок', 'Не беда, попробуем снова'];
  var lastLine = {};
  function pickLine(list) {
    var key = list === OK_TITLES ? 'ok' : 'bad';
    var x;
    do { x = pick(list); } while (list.length > 1 && x === lastLine[key]);
    lastLine[key] = x;
    return x;
  }

  function makeApi(item, foot, revisit) {
    var requeued = false;
    return {
      ok: function (info) {
        var mk = itemKey(item), mm = mistMap();
        /* повтор сразу после ошибки («Ещё разок») ошибку не стирает — только верный ответ в другой раз */
        if (mk && mm[mk] && !revisit && !item.again) { delete mm[mk]; R.cleared = (R.cleared || 0) + 1; save(); }
        Sfx.ok();
        buzz(18);
        if (info && info.say) setTimeout(function () { Voice.speak(info.say); }, 220);
        info = Object.assign({}, info, { kid: isKidStep() });
        openSheet('ok', info, function () { R.pos++; renderTask(); });
      },
      fail: function (info) {
        if (!revisit) R.errors++;
        var fk = itemKey(item);
        if (fk && !revisit) { mistMap()[fk] = 1; save(); }
        Sfx.bad();
        buzz([12, 50, 12]);
        if (!requeued && !item.again && !revisit) {
          requeued = true;
          R.queue.push({ t: item.t, k: item.k, from: item.from, fix: item.fix, again: true, review: item.review });
        }
        openSheet('bad', Object.assign({}, info, { kid: isKidStep() }));
      },
      next: function () { R.pos++; renderTask(); },
      foot: function (html) { foot.innerHTML = html; return foot.firstElementChild; }
    };
  }

  /* строка ответа в окошке: слово и (после верного ответа) его перевод */
  function answerLine(ok, info) {
    var word = info.answer || (ok && info.say && /^[a-z]+$/i.test(info.say) ? info.say : '');
    if (!word) return '';
    var tr = ok ? trOf(word) : '';
    return '<p class="answer-line"><span lang="en">' + esc(word) + '</span>' +
      (tr ? '<span class="tr-inline"> — ' + esc(tr) + '</span>' : '') + '</p>';
  }

  function openSheet(kind, info, onNext) {
    closeSheet();
    info = info || {};
    var ok = kind === 'ok';
    var scrim = document.createElement('div');
    scrim.className = 'scrim';
    var sh = document.createElement('div');
    /* окошко ответа по центру экрана: большой котёнок радуется или удивляется, под ним объяснение */
    sh.className = 'sheet answer ' + kind;
    var kid = !!info.kid;
    var pic = kid ? IMG.student : moodPic(ok);
    hostMood(pic);
    sh.setAttribute('role', 'alertdialog');
    sh.setAttribute('aria-labelledby', 'sheet-title');
    sh.innerHTML =
      '<div class="ans-pic"><img src="' + pic + '" alt="Котёнок ' + esc(kid ? kidName() : catName()) + '">' +
      (ok ? '<span class="spark s1">' + star(true) + '</span><span class="spark s2">' + star(true) + '</span><span class="spark s3">' + star(true) + '</span>' +
        '<span class="spark paw p1"><i></i></span><span class="spark paw p2"><i></i></span>' : '') + '</div>' +
      '<div class="ans-text"><div class="ans-who">' + esc(kid ? kidName() : catName()) + '</div><h3 id="sheet-title">' + esc(info.title || (kid ? pick(kidLines(ok)) : pickLine(ok ? OK_TITLES : BAD_TITLES))) + '</h3>' +
      answerLine(ok, info) +
      (info.text ? '<p>' + esc(info.text) + '</p>' : '') + '</div>' +
      '<button class="btn ' + (ok ? 'btn-primary' : 'btn-soft') + '" id="sheet-btn">' + (ok ? 'Дальше' : 'Попробовать ещё') + '</button>';
    document.body.appendChild(scrim);
    document.body.appendChild(sh);
    requestAnimationFrame(function () { requestAnimationFrame(function () { sh.classList.add('show'); }); });
    var btn = $('#sheet-btn', sh);
    setTimeout(function () { try { btn.focus({ preventScroll: true }); } catch (e) { btn.focus(); } }, 60);
    var done = function () { closeSheet(); if (ok && onNext) onNext(); else if (!ok) hostMood(); };
    btn.onclick = function () { Sfx.tap(); done(); };
    if (!ok) scrim.onclick = done;
  }
  /* своё окно подтверждения: стандартное окно браузера на части телефонов и во встроенном браузере не появляется */
  function askConfirm(title, text, yesLabel, onYes, pic) {
    closeSheet();
    var scrim = document.createElement('div');
    scrim.className = 'scrim';
    var sh = document.createElement('div');
    sh.className = 'sheet';
    sh.setAttribute('role', 'alertdialog');
    sh.setAttribute('aria-label', title);
    sh.innerHTML = (pic ? '<img class="cf-pic" src="' + pic + '" alt="">' : '') + '<h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' +
      '<div class="sheet-actions"><button class="btn btn-primary" id="cf-yes">' + esc(yesLabel) + '</button>' +
      '<button class="btn btn-text" id="cf-no">Отмена</button></div>';
    document.body.appendChild(scrim);
    document.body.appendChild(sh);
    requestAnimationFrame(function () { requestAnimationFrame(function () { sh.classList.add('show'); }); });
    $('#cf-yes', sh).onclick = function () { closeSheet(); onYes(); };
    $('#cf-no', sh).onclick = closeSheet;
    scrim.onclick = closeSheet;
    $('#cf-no', sh).focus();
  }
  /* карточка секрета поверх задания: кнопка «Секрет» в шапке уровня */
  function openRuleSheet() {
    closeSheet();
    var scrim = document.createElement('div');
    scrim.className = 'scrim';
    var sh = document.createElement('div');
    sh.className = 'sheet rule-sheet';
    sh.setAttribute('role', 'dialog');
    sh.setAttribute('aria-label', 'Секрет: ' + R.r.card.title);
    sh.innerHTML = '<p class="rs-lead">' + icon('key') + 'Секрет из тетради</p>' + ruleCardHTML(R.r, false) +
      '<div class="sheet-actions"><button class="btn btn-primary" id="rs-ok">Понятно, к заданию</button></div>';
    document.body.appendChild(scrim);
    document.body.appendChild(sh);
    requestAnimationFrame(function () { requestAnimationFrame(function () { sh.classList.add('show'); }); });
    $('#rs-ok', sh).onclick = function () { Sfx.tap(); closeSheet(); };
    scrim.onclick = closeSheet;
  }
  function closeSheet() { $$('.sheet, .scrim').forEach(function (n) { n.remove(); }); }

  function shake(el) {
    el.classList.remove('shake');
    void el.offsetWidth;
    el.classList.add('shake');
  }

  /* варианты ответа: верный — сразу дальше, неверный — подсказка и ещё попытка */
  function bindOptions(root, options, api, okInfo) {
    $$('.opt', root).forEach(function (b) {
      b.onclick = function () {
        var o = options[+b.dataset.i];
        if (o.ok) {
          b.classList.add('right');
          $$('.opt', root).forEach(function (x) { x.disabled = true; });
          api.ok(okInfo ? okInfo(o) : { text: o.why });
        } else {
          b.classList.add('wrong');
          b.disabled = true;
          shake(b);
          api.fail({ text: o.why || 'Попробуй другой вариант.' });
        }
      };
    });
  }

  function nextButton(api, disabledLabel) {
    var btn = api.foot('<button class="btn btn-primary"' + (disabledLabel ? ' disabled' : '') + '>' + (disabledLabel || 'Дальше') + '</button>');
    btn.onclick = function () { Sfx.tap(); api.next(); };
    return btn;
  }

  function hearCounter(body, btn, need) {
    var update = function () {
      var left = need - $$('.heard', body).length;
      if (left <= 0) { btn.disabled = false; btn.textContent = 'Дальше'; }
      else btn.textContent = 'Послушай ещё ' + left;
    };
    update();
    body.addEventListener('heard', update);
  }

  function roleOf(t, w) { var b = t.blocks.filter(function (x) { return x[0] === w; })[0]; return b ? b[1] : ''; }
  function capFirst(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  var TASKS = {
    pairs: function (t, body, api) {
      body.insertAdjacentHTML('beforeend', '<p class="prompt">' + esc(t.prompt) + '</p><div class="pairs">' +
        t.pairs.map(function (p) {
          return '<div class="pair">' + sayBtn(p[0]) + '<span class="arrow">' + icon('arrow') + '</span>' + sayBtn(p[1], p[2] ? markPart(p[1], p[2]) : markE(p[1])) + '</div>';
        }).join('') + '</div>');
      hearCounter(body, nextButton(api, '…'), t.need || 2);
    },

    letters: function (t, body, api) {
      body.insertAdjacentHTML('beforeend', '<p class="prompt">' + esc(t.prompt) + '</p><div class="letters">' +
        t.letters.map(function (x) {
          return '<button class="letter" data-say="' + x.say + '" aria-label="Буква ' + x.l + '"><b lang="en">' + x.l + '</b><span>' + x.ru + '</span></button>';
        }).join('') + '</div>');
      hearCounter(body, nextButton(api, '…'), t.need || 2);
    },

    choice: function (t, body, api) {
      var h = '';
      if (t.kitten) h += kittenHTML('<div class="wrote" lang="en">' + esc(t.kitten.wrote) + '</div>', t.kitten.ru ? 'Я ' + gk('хотел', 'хотела') + ' сказать: «' + t.kitten.ru + '»' : '');
      h += '<p class="prompt">' + esc(t.kitten && isKidStep() ? 'Я ' + gk('написал', 'написала') + ' вот так. Как надо было?' : t.prompt) + '</p>';
      if (t.words) h += '<div class="words">' + t.words.map(function (w) { return sayBtn(w); }).join('') + '</div>';
      if (t.sentence) h += enLine(t.sentence);
      h += optsHTML(t.options, t.row);
      body.insertAdjacentHTML('beforeend', h);
      api.foot('');
      bindOptions(body, t.options, api, function (o) {
        var say = null;
        if (o.text && isLatin(o.text) && o.text.length > 3) say = o.text;
        else if (t.sentence) say = t.sentence.replace('___', o.text || '');
        if (t.sentence && t.sentence.indexOf('___') > -1) {
          var gap = $('.gap', body);
          if (gap) { gap.textContent = o.text; gap.classList.add('filled'); }
        }
        return { text: o.why, say: say };
      });
    },

    listen: function (t, body, api) {
      var a = t.answer;
      var longA = /e$/.test(a);
      body.insertAdjacentHTML('beforeend', '<p class="prompt">' + esc(t.prompt) + '</p>' +
        '<div class="center"><button class="big-say" data-say="' + esc(t.say) + '" aria-label="Послушать ещё раз">' + icon('speaker') + '</button></div>' +
        '<p class="tg-hint" style="margin-top:0">Нажми, чтобы послушать ещё раз</p>' +
        optsHTML(t.options.map(function (w) { return { text: w }; }), true));
      var opts = t.options.map(function (w) {
        /* ru — на слух варианты одинаковые, выбирают по смыслу: как это слово пишется по-настоящему */
        if (t.why) return w === a ? { ok: true, why: t.why } : { why: t.hint || (t.ru ? 'Звучит так же, но «' + t.ru + '» так не пишут. Вспомни секрет.' : 'Послушай ещё раз и вспомни секрет.') };
        if (w === a) {
          return { ok: true, why: longA ? a + ': на конце волшебная e, гласная звучит «по имени».' : a + ': на конце нет e, гласная короткая.' };
        }
        return { why: longA ? 'Послушай ещё раз: гласная звучит долго, как в алфавите. Значит, на конце есть e.' : 'Послушай ещё раз: гласная звучит коротко. Значит, e на конце нет.' };
      });
      api.foot('');
      bindOptions(body, opts, api, function (o) { return { text: o.why, say: a }; });
      setTimeout(function () { Voice.speak(t.say, $('.big-say', body)); }, 420);
    },

    rule: function (t, body, api) {
      if (S.cards.indexOf(R.r.id) < 0) { S.cards.push(R.r.id); save(); }
      Sfx.win();
      buzz([20, 40, 20]);
      body.insertAdjacentHTML('beforeend', '<p class="prompt">Секрет найден!</p>' + ruleCardHTML(R.r, true) +
        '<p class="note">Он записан в тетради секретов. Дальше — твоя очередь попробовать.</p>');
      nextButton(api);
    },

    shuffle: function (t, body, api) {
      var v = 0;
      var pressed = 0;
      var en = t.lang === 'en';
      body.insertAdjacentHTML('beforeend', '<p class="prompt">' + esc(t.prompt) + '</p><div id="sc"></div><div id="sn"></div>' +
        '<p class="note" id="nt" aria-live="polite"></p>' +
        '<div class="center"><button class="tool" id="sh">' + icon('swap') + 'Переставить слова</button></div>');
      var draw = function (changed) {
        var x = t.variants[v];
        var prev = t.variants[(v - 1 + t.variants.length) % t.variants.length];
        var flip = changed && en && prev.scene.join() !== x.scene.join();
        $('#sc', body).innerHTML = sceneHTML(x.scene, flip ? 'flip' : '');
        $('#sn', body).innerHTML = en ? enLine(x.text) : '<div class="ru-line big' + (changed ? ' in' : '') + '">' + esc(x.text) + '</div>';
        $('#nt', body).textContent = x.note || '';
      };
      draw(false);
      var btn = nextButton(api, 'Сначала переставь слова');
      $('#sh', body).onclick = function () {
        Sfx.tap();
        v = (v + 1) % t.variants.length;
        pressed++;
        draw(true);
        if (en) Voice.speak(t.variants[v].text);
        if (pressed >= t.variants.length - 1) { btn.disabled = false; btn.textContent = 'Дальше'; }
      };
    },

    build: function (t, body, api) {
      var h = '';
      if (t.kitten) h += kittenHTML('<div class="wrote" lang="en">' + esc(t.kitten.wrote) + '</div>', t.kitten.means);
      h += '<p class="prompt">' + esc(t.kitten && isKidStep() ? 'Я ' + gk('написал', 'написала') + ' вот так, а надо по-другому. Собери правильно!' : t.prompt) + '</p>' +
        '<div class="ru-line"><small>По-русски</small>' + esc(t.ru) + '</div>' +
        '<div class="tray slots" id="tray" aria-label="Твоё предложение"></div>' +
        '<p class="tray-note" id="tnote">Нажимай на слова снизу по порядку. Чтобы убрать слово, нажми на него в строке.</p>' +
        '<div class="bank" id="bank">' + t.blocks.map(function (b, i) {
          return '<button class="blk ' + b[1] + '" data-i="' + i + '" lang="en">' + esc(b[0]) + '<small>' + C.roles[b[1]] + '</small></button>';
        }).join('') + '</div>';
      body.insertAdjacentHTML('beforeend', h);
      var tray = $('#tray', body);
      var bank = $('#bank', body);
      var need = t.answer.length;
      var chosen = [];
      var btn = api.foot('<button class="btn btn-primary" disabled>Проверить</button>');
      /* строка ответа: пронумерованные места по числу нужных слов; слова встают в них по порядку */
      var draw = function (fresh) {
        var hh = '';
        for (var k = 0; k < need; k++) {
          var i = chosen[k];
          hh += i === undefined
            ? '<span class="tslot' + (k === chosen.length ? ' next' : '') + '" aria-hidden="true">' + (k + 1) + '</span>'
            : '<button class="blk ' + t.blocks[i][1] + (fresh === i ? ' in' : '') + '" data-i="' + i + '" lang="en" aria-label="' + esc(t.blocks[i][0]) + ': убрать">' +
              esc(t.blocks[i][0]) + '<small>' + C.roles[t.blocks[i][1]] + '</small></button>';
        }
        tray.innerHTML = hh + (chosen.length === need ? '<span class="end-mark">' + esc(t.end || '.') + '</span>' : '');
        $$('.blk', bank).forEach(function (b) { b.classList.toggle('used', chosen.indexOf(+b.dataset.i) > -1); });
        btn.disabled = chosen.length < need;
        btn.textContent = chosen.length < need ? 'Осталось мест: ' + (need - chosen.length) : 'Проверить';
      };
      var takeBack = function (i) { chosen.splice(chosen.indexOf(i), 1); Sfx.tap(); draw(); };
      bank.onclick = function (e) {
        var b = e.target.closest('.blk');
        if (!b) return;
        var i = +b.dataset.i;
        /* пустая рамка внизу — след взятого слова: нажатие возвращает его */
        if (chosen.indexOf(i) > -1) { takeBack(i); return; }
        if (chosen.length >= need) { shake(tray); toast('Все места заняты. Нажми на слово в строке, чтобы убрать его.'); return; }
        Sfx.tap();
        chosen.push(i);
        draw(i);
      };
      tray.onclick = function (e) {
        var b = e.target.closest('.blk');
        if (b) takeBack(+b.dataset.i);
      };
      btn.onclick = function () {
        var words = chosen.map(function (i) { return t.blocks[i][0]; });
        var sentence = t.answer.join(' ') + (t.end || '.');
        if (words.join('|') === t.answer.join('|')) {
          btn.disabled = true;
          tray.style.pointerEvents = 'none';
          bank.style.pointerEvents = 'none';
          var chain = t.answer.map(function (w) { return C.roles[roleOf(t, w)]; }).join(' → ');
          api.ok({ answer: capFirst(sentence), text: t.why || 'Порядок как надо: ' + chain + '.', say: sentence });
        } else {
          shake(tray);
          var hint = buildHint(t, words);
          /* верное начало остаётся, неверные слова сами возвращаются вниз */
          var k = 0;
          while (k < words.length && words[k] === t.answer[k]) k++;
          chosen = chosen.slice(0, k);
          draw();
          api.fail({ text: hint + (k ? ' Верное начало осталось, остальные слова вернулись вниз.' : ' Слова вернулись вниз, попробуй ещё раз.') });
        }
      };
      draw();
    },

    toggle: function (t, body, api) {
      /* t.parts + t.key: буква (или буквы), которую можно вставить между частями слова.
         Без parts это волшебная e на конце. */
      var parts, key, on;
      if (t.parts) { parts = t.parts; key = t.key; on = !!t.on; }
      else {
        var hasE = /e$/.test(t.start);
        parts = [hasE ? t.start.slice(0, -1) : t.start, ''];
        key = 'e';
        on = hasE;
      }
      var isE = !t.parts;
      body.insertAdjacentHTML('beforeend', '<p class="prompt">Сделай слово, которое звучит так:</p>' +
        '<div class="tg-target"><button class="big-say" data-say="' + esc(t.target) + '" aria-label="Послушать нужное слово">' + icon('speaker') + '</button>' +
        '<p class="note">Нажми, чтобы послушать ещё раз</p></div>' +
        '<button class="tg-word" id="w" lang="en" aria-label="Послушать, как звучит слово сейчас"></button>' +
        '<p class="tg-hint">Нажми на слово, чтобы услышать, как оно звучит сейчас</p>' +
        '<div class="center"><button class="tool" id="tl"><span class="key" lang="en">' + esc(key) + '</span><span id="tll"></span></button></div>');
      var w = $('#w', body);
      var tl = $('#tl', body);
      var draw = function (anim) {
        w.innerHTML = esc(parts[0]) + (on ? '<span class="e' + (anim ? ' in' : '') + '">' + esc(key) + '</span>' : '') + esc(parts[1]);
        $('#tll', body).textContent = (on ? 'Убрать ' : 'Добавить ') + key;
      };
      draw(false);
      var current = function () { return parts[0] + (on ? key : '') + parts[1]; };
      w.onclick = function () { Voice.tap(current(), w); };
      tl.onclick = function () { Sfx.tap(); on = !on; draw(true); };
      var btn = api.foot('<button class="btn btn-primary">Готово</button>');
      btn.onclick = function () {
        var cur = current();
        if (cur === t.target) {
          btn.disabled = true;
          tl.disabled = true;
          api.ok({
            answer: cur,
            text: t.why || (isE ? (on ? 'Волшебная e на месте, гласная звучит «по имени».' : 'Без e гласная звучит коротко.') : 'Звучит как надо.'),
            say: cur
          });
        } else {
          shake(w);
          api.fail({
            text: 'Сейчас получилось ' + cur + '. ' + (t.hint || (isE ? (on
              ? 'А в нужном слове гласная звучит коротко. Послушай ещё раз.'
              : 'А в нужном слове гласная звучит долго, как в алфавите.')
              : 'Послушай нужное слово ещё раз и сравни.'))
          });
        }
      };
      setTimeout(function () { Voice.speak(t.target, $('.big-say', body)); }, 420);
    },

    /* найди немые буквы: нажимаешь на буквы, которые пишутся, но не звучат */
    tapletter: function (t, body, api) {
      var need = t.silent.length;
      var found = 0, got = {};
      var count = need === 1 ? 'Здесь одна немая буква.' : 'Здесь ' + (need === 2 ? 'две' : need === 3 ? 'три' : need) + ' немые буквы.';
      body.insertAdjacentHTML('beforeend', '<p class="prompt">' + esc(t.prompt || 'Нажми на букву, которую не слышно') + '</p>' +
        '<div class="center">' + sayBtn(t.word) + '</div>' +
        '<div class="tl-word" lang="en" role="group" aria-label="Буквы слова">' + t.word.split('').map(function (ch, i) {
          return '<button class="lt" data-i="' + i + '" aria-label="Буква ' + ch + '">' + esc(ch) + '</button>';
        }).join('') + '</div>' +
        '<p class="tg-hint" id="cnt" aria-live="polite">' + count + '</p>');
      api.foot('');
      $$('.lt', body).forEach(function (b) {
        b.onclick = function () {
          var i = +b.dataset.i;
          if (t.silent.indexOf(i) > -1) {
            /* одна и та же буква засчитывается один раз, даже если нажать дважды */
            if (got[i]) return;
            got[i] = 1;
            Sfx.tap();
            b.classList.add('found');
            b.disabled = true;
            found++;
            if (found >= need) {
              $$('.lt', body).forEach(function (x) { x.disabled = true; });
              api.ok({ answer: t.word, text: t.why, say: t.word });
            } else {
              $('#cnt', body).textContent = 'Есть! Осталось найти ещё ' + (need - found) + '.';
            }
          } else {
            shake(b);
            api.fail({ text: t.hint || 'Эту букву слышно. Нажми на слово, послушай ещё раз и найди ту, что молчит.' });
          }
        };
      });
      setTimeout(function () { Voice.speak(t.word, $('.say', body)); }, 420);
    },

    judge: function (t, body, api) {
      var inner;
      if (t.word) {
        inner = '<div class="wrote" lang="en">' + esc(t.word) + '</div>' +
          '<button class="say small" data-notr data-say="' + esc(t.says) + '" style="margin-top:10px">' + icon('speaker') + '<span>Как я читаю</span></button>';
      } else {
        inner = '<div class="wrote" lang="en">' + esc(t.wrote) + '</div>';
      }
      body.insertAdjacentHTML('beforeend',
        kittenHTML(inner, t.word ? '' : 'Я ' + gk('хотел', 'хотела') + ' сказать: «' + t.ru + '»', t.word ? 'читает слово' : gk('написал', 'написала')) +
        '<p class="prompt">' + (t.word ? 'Я читаю это слово вот так. Правильно?' : 'Я ' + gk('написал', 'написала') + ' вот так. Правильно?') + '</p>' +
        optsHTML([{ text: 'Да, правильно' }, { text: 'Нет, ошибка' }], true));
      var hint;
      if (t.hint) {
        hint = t.hint;
      } else if (t.word && R.r.id !== 'e') {
        hint = 'Послушай ещё раз, как я читаю, и вспомни секрет из тетради.';
      } else if (t.word) {
        hint = (/e$/.test(t.word) ? 'На конце слова есть e, значит гласная звучит «по имени».' : 'На конце слова нет e, значит гласная звучит коротко.') +
          ' Послушай ещё раз, как я читаю.';
      } else if (R.r.hint) {
        hint = R.r.hint;
      } else if (R.r.id === 'be') {
        hint = 'Проверь мостик: кто здесь — I, один или много?';
      } else {
        hint = 'Проверь, кто стоит первым. Совпадает ли это со смыслом?';
      }
      var opts = [
        { ok: t.ok, why: t.ok ? t.why : hint },
        { ok: !t.ok, why: t.ok ? hint : t.why }
      ];
      api.foot('');
      bindOptions(body, opts, api, function (o) {
        return { text: o.why, say: t.word ? t.word : (t.ok ? t.wrote : null) };
      });
      if (t.word) setTimeout(function () { Voice.speak(t.says, $('.say', body)); }, 420);
    },

    swap: function (t, body, api) {
      var beforeScene = t.options.filter(function (o) { return !o.ok; })[0].scene;
      body.insertAdjacentHTML('beforeend', '<p class="prompt">' + esc(t.prompt) + '</p>' +
        '<div id="sc">' + sceneHTML(beforeScene) + '</div><div id="st">' + sentenceRow(t.before) + '</div>' +
        '<div class="center"><button class="tool" id="tl">' + icon('swap') + 'Поменять местами кто и кого</button></div><div id="q"></div>');
      api.foot('');
      $('#tl', body).onclick = function () {
        Sfx.tap();
        this.disabled = true;
        $('#sc', body).innerHTML = '';
        $('#st', body).innerHTML = sentenceRow(t.after, true);
        Voice.speak(sentenceText(t.after));
        var q = $('#q', body);
        q.innerHTML = '<p class="prompt" style="margin-bottom:12px">' + esc(t.question) + '</p>' + optsHTML(t.options);
        bindOptions(q, t.options, api, function (o) { return { text: o.why }; });
        q.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
    },

    subj: function (t, body, api) {
      var who = t.who;
      body.insertAdjacentHTML('beforeend', '<p class="prompt">Поменяй героя и почини мостик.</p>' +
        '<div id="st">' + sentenceRow(t.before) + '</div>' +
        '<div class="center"><button class="tool" id="tl"><span class="key" lang="en">' + esc(t.before[0][0]) + '</span>' + icon('arrow') +
        '<span class="key" lang="en">' + esc(who) + '</span></button></div><div id="q"></div>');
      api.foot('');
      var why = t.answer === 'am' ? 'С I всегда am.'
        : t.answer === 'is' ? who + ' — один кто-то, значит is.'
          : who.toLowerCase() === 'you' ? 'С you всегда are.' : who + ' — это много, значит are.';
      $('#tl', body).onclick = function () {
        Sfx.tap();
        this.disabled = true;
        var rest = t.before[2];
        var st = $('#st', body);
        st.innerHTML = '<div class="en-line"><div class="sentence">' + blkHTML(who, 'who', 'in') +
          '<span class="blk broken" id="br">?<small>мостик</small></span>' + blkHTML(rest[0], rest[1]) + '</div></div>';
        var q = $('#q', body);
        q.innerHTML = '<p class="prompt" style="margin-bottom:12px">Мостик сломался. Какой теперь нужен?</p>' +
          optsHTML(['am', 'is', 'are'].map(function (x) { return { text: x }; }), true);
        var opts = ['am', 'is', 'are'].map(function (x) {
          return x === t.answer ? { ok: true, why: why } : { why: 'Посмотри, кто теперь в начале: I, один или много?' };
        });
        bindOptions(q, opts, api, function (o) {
          var br = $('#br', body);
          br.outerHTML = blkHTML(t.answer, 'bridge', 'fixed');
          var sentence = who + ' ' + t.answer + ' ' + rest[0] + '.';
          return { answer: sentence, text: o.why, say: sentence };
        });
      };
    },

    /* инструмент чинит предложение: «?», «не» или смена героя.
       На экране «Было», понятная кнопка, потом «Стало» — изменённое подсвечено, на месте сломанного пустое окошко.
       before — как было, after — как стало (broken — номер сломанного блока), options — чем починить */
    fix: function (t, body, api) {
      var tool = t.tool || {};
      var swap = !tool.label;
      var from = t.before[0][0], to = t.after[0][0];
      var btnHTML = swap
        ? '<span class="fix-btn-text">' + esc(tool.text || 'Поменять «кто»') + '</span><span class="fix-keys"><span class="key" lang="en">' + esc(from) + '</span>' + icon('arrow') + '<span class="key" lang="en">' + esc(to) + '</span></span>'
        : '<span class="key big" lang="en">' + esc(tool.label) + '</span><span class="fix-btn-text">' + esc(tool.text || '') + '</span>';
      var prompt = t.prompt || (swap ? 'Нажми на кнопку: поменяем, кто в предложении.' : tool.label === '?' ? 'Нажми на кнопку: сделаем из фразы вопрос.' : 'Нажми на кнопку: скажем «не».');
      body.insertAdjacentHTML('beforeend', '<p class="prompt">' + esc(prompt) + '</p>' +
        '<div class="fix-line"><span class="fix-tag">Было</span>' + sentenceRow(t.before) + '</div>' +
        '<div class="center" id="tlw"><button class="fix-btn" id="tl">' + btnHTML + '</button></div><div id="st"></div><div id="q"></div>');
      api.foot('');
      var end = t.end || '.';
      var low = function (x) { return String(x).toLowerCase(); };
      /* что поменялось по сравнению с «Было»: новое слово, изменённое (новые буквы подсвечены) или то же */
      var mark = function (b) {
        var same = t.before.filter(function (x) { return x[1] === b[1]; })[0];
        if (!same) return { cls: 'changed', html: esc(b[0]) };
        var o = low(same[0]), n = low(b[0]);
        if (o === n) return { cls: '', html: esc(b[0]) };
        if (n.indexOf(o) === 0) return { cls: 'changed', html: esc(b[0].slice(0, o.length)) + '<mark>' + esc(b[0].slice(o.length)) + '</mark>' };
        return { cls: 'changed', html: esc(b[0]) };
      };
      var row = function (fixed) {
        return '<div class="en-line"><div class="sentence">' + t.after.map(function (b, i) {
          var label = C.roles[b[1]] || '';
          if (i === t.broken) {
            return fixed ? blkHTML(t.answer, b[1], 'fixed')
              : '<span class="blk empty ' + b[1] + '" id="br"><span class="slot"></span><small>' + label + '</small></span>';
          }
          var m = mark(b);
          return '<span class="blk ' + b[1] + (m.cls ? ' ' + m.cls : '') + ' in" lang="en"><span>' + m.html + '</span>' + (label ? '<small>' + label + '</small>' : '') + '</span>';
        }).join('') + (end !== '.' ? '<span class="end-mark">' + esc(end) + '</span>' : '') + '</div></div>';
      };
      var brokenRole = t.after[t.broken][1];
      var question = t.question || (brokenRole === 'help' ? 'Какой помощник нужен?'
        : swap ? 'Теперь «кто» — ' + to + '. Какое действие нужно?' : 'Какое теперь действие?');
      $('#tl', body).onclick = function () {
        Sfx.tap();
        $('#tlw', body).remove();
        $('#st', body).innerHTML = '<div class="fix-line now"><span class="fix-tag">Стало</span>' + row(false) + '</div>';
        var q = $('#q', body);
        q.innerHTML = '<p class="prompt" style="margin-bottom:12px">' + esc(question) + '</p>' +
          optsHTML(t.options.map(function (x) { return { text: x }; }), true);
        var opts = t.options.map(function (x) {
          return x === t.answer ? { ok: true, why: t.why } : { why: t.hint || R.r.hint || 'Попробуй другой вариант.' };
        });
        bindOptions(q, opts, api, function (o) {
          $('#st', body).innerHTML = '<div class="fix-line now"><span class="fix-tag">Стало</span>' + row(true) + '</div>';
          var words = t.after.map(function (b, i) { return i === t.broken ? t.answer : b[0]; });
          var sentence = capFirst(words.join(' ').replace(/\s+/g, ' ').trim()) + end;
          return { answer: sentence, text: o.why, say: sentence };
        });
        q.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
    },

    taperr: function (t, body, api) {
      body.insertAdjacentHTML('beforeend',
        kittenHTML('<div class="toks" lang="en">' + t.tokens.map(function (w, i) {
          return '<button class="tok" data-i="' + i + '">' + esc(w) + '</button>';
        }).join('') + '</div>', 'Я ' + gk('хотел', 'хотела') + ' сказать: «' + t.ru + '»') +
        '<p class="prompt" id="pr">Найди мою ошибку: нажми на неправильное слово.</p><div id="q"></div>');
      api.foot('');
      var found = false;
      $$('.tok', body).forEach(function (tok) {
        tok.onclick = function () {
          if (found) return;
          var i = +tok.dataset.i;
          if (i === t.bad) {
            found = true;
            Sfx.tap();
            tok.classList.add('found');
            $('#pr', body).textContent = 'Вот она! А как надо?';
            var q = $('#q', body);
            q.innerHTML = optsHTML(t.options.map(function (x) { return { text: x }; }), true);
            var opts = t.options.map(function (x) {
              return x === t.fix ? { ok: true, why: t.why } : { why: t.hint || R.r.hint || 'Не то. Подумай: кто здесь — I, один или много?' };
            });
            bindOptions(q, opts, api, function (o) {
              tok.textContent = t.fix;
              tok.classList.remove('found');
              tok.classList.add('ok-tok');
              var fixed = t.tokens.slice();
              fixed[t.bad] = t.fix;
              return { answer: fixed.join(' '), text: o.why, say: fixed.join(' ') };
            });
          } else {
            shake(tok);
            api.fail({ text: 'Это слово стоит правильно. Ищи дальше.' });
          }
        };
      });
    },

    compare: function (t, body, api) {
      body.insertAdjacentHTML('beforeend', '<p class="prompt">' + esc(t.prompt) + '</p><div class="cmp">' +
        t.rows.map(function (row) {
          return '<div class="cmp-row"><div class="cmp-ru">«' + esc(row.ru) + '»</div>' + sentenceRow(row.en) + '</div>';
        }).join('') + '</div>');
      hearCounter(body, nextButton(api, '…'), t.need || 2);
    },

    groups: function (t, body, api) {
      body.insertAdjacentHTML('beforeend', '<p class="prompt">' + esc(t.prompt) + '</p><div class="groups">' +
        t.groups.map(function (g) {
          return '<div class="group">' + g.map(function (s) {
            var html = esc(s).replace(new RegExp(t.hl || '\\b(am|is|are)\\b'), '<span class="hl' + (t.suffix ? ' suf' : '') + '">$1</span>');
            return sayBtn(s, html, 'small');
          }).join('') + '</div>';
        }).join('') + '</div>');
      nextButton(api);
    }
  };

  function buildHint(t, words) {
    var extra = words.filter(function (w) { return t.answer.indexOf(w) < 0; })[0];
    if (extra) {
      /* неверный вариант нужного слова (three boxs вместо three boxes, is вместо are) — так и говорим */
      var role = roleOf(t, extra);
      var twin = t.answer.filter(function (w) { return roleOf(t, w) === role && words.indexOf(w) < 0; })[0];
      return twin
        ? '«' + extra + '» не подходит. Внизу есть похожее слово — выбери правильное.'
        : 'Слово «' + extra + '» здесь не нужно.';
    }
    for (var k = 0; k < t.answer.length; k++) {
      if (words[k] !== t.answer[k]) {
        if (words[k] === undefined) return 'Не хватает слов. Что ещё нужно поставить?';
        var role = C.roles[roleOf(t, t.answer[k])];
        return k === 0 ? 'Первым должно стоять «' + role + '».' : 'На ' + (k + 1) + '-м месте должно быть «' + role + '».';
      }
    }
    return 'Проверь порядок слов.';
  }

  function finishLevel() {
    var stars = R.errors === 0 ? 3 : R.errors <= 2 ? 2 : 1;
    var rvL = R.rv || null;
    var k = rvL ? rvKey(rvL) : stepKey(R.r, R.s);
    var openBefore = REAL.map(ruleOpen);
    var wordsBefore = wordsRead();
    var itemsBefore = allUnlocked().map(function (x) { return x.id; });
    var kitchenBefore = kitchenOpen();
    var lifeBefore = lifeGiven();
    var prev = S.steps[k] || {};
    S.steps[k] = { done: true, stars: Math.max(prev.stars || 0, stars), at: Date.now() };
    var newDay = markToday();
    save();
    var wordsNow = wordsRead();
    var newItems = allUnlocked().filter(function (x) { return itemsBefore.indexOf(x.id) < 0; });
    var newKitchen = !kitchenBefore && kitchenOpen();
    var newLife = lifeGiven() > lifeBefore;
    var perks = [];
    if (newKitchen) perks.push('<li class="perk gold">' + icon('house') + '<span>Открылась <b>кухня</b>! Вещи на ней открываются за звёзды из кухонных секретов</span></li>');
    ['room', 'kitchen'].forEach(function (n) {
      var list = newItems.filter(function (x) { return x.house === n; });
      if (list.length) perks.push('<li class="perk gold">' + icon('house') + '<span>' + (n === 'kitchen' ? 'Новая вещь для кухни: ' : 'Новая вещь для уголка: ') + '<b>' + esc(list.map(function (x) { return x.it.title.toLowerCase(); }).join(', ')) + '</b></span></li>');
    });
    var goHouse = newItems.length ? newItems[newItems.length - 1].house : newKitchen ? 'kitchen' : null;
    if (newLife) perks.push('<li class="perk">' + icon('gift') + '<span>Открылось задание из жизни. Оно ждёт на главном экране</span></li>');
    perks.push('<li class="perk">' + icon('book') + '<span>Ты уже читаешь <b>' + wordsNow + ' ' + wordsWord(wordsNow) + '</b>' +
      (wordsNow > wordsBefore ? ' · +' + (wordsNow - wordsBefore) + ' ' + (wordsNow - wordsBefore === 1 ? 'новое' : 'новых') : '') + '</span></li>');
    if (newDay) perks.push('<li class="perk">' + icon('check') + '<span>Ещё один день с котёнком: <b>' + S.days.length + '</b></span></li>');
    if (!rvL && R.cleared) perks.push('<li class="perk">' + yarnIco() + '<span>Исправлена старая ошибка из повторения</span></li>');
    if (rvL) {
      var left = rvMistakes(rvL);
      perks.unshift('<li class="perk gold">' + yarnIco() + '<span>' + (R.cleared ? 'Исправлено ошибок: <b>' + R.cleared + '</b>' : 'Повторение пройдено') +
        (left ? ' · ещё ждут: ' + left : ' · все ошибки здесь исправлены') + '</span></li>');
    }
    var newRule = REAL.filter(function (r, i) { return !openBefore[i] && ruleOpen(r); })[0];
    Sfx.win();
    buzz([20, 60, 20]);
    var titles = { 3: 'Чисто сработано!', 2: 'Хорошо получилось!', 1: 'Уже получается!' };
    /* сначала предлагаем следующий шаг этого же секрета */
    var nx = null;
    for (var si = 0; !rvL && si < R.r.steps.length; si++) {
      if (!stepDone(R.r.id, R.r.steps[si].id) && stepOpen(R.r, si)) { nx = { r: R.r, i: si }; break; }
    }
    var sameRule = !!nx;
    /* не все звёзды — заметно предлагаем пройти этот же шаг ещё раз (засчитывается лучший результат) */
    var best = S.steps[k].stars;
    var againCard = best < 3
      ? '<div class="again-card"><p><b>Можно получить ' + (best === 2 ? 'ещё звезду' : 'ещё звёзды') + '!</b> ' +
        (best === 2 ? 'Пройди этот шаг ещё раз без ошибок, и будет 3 из 3.' : 'Пройди этот шаг ещё раз: с 1–2 ошибками будет 2 звезды, без ошибок — 3.') + '</p>' +
        '<button class="btn btn-soft" id="again2">' + icon('arrow') + 'Пройти ещё раз</button></div>'
      : '';
    var el = show(
      '<div class="end-top"><img src="' + IMG.proud + '" alt="">' +
      '<div class="stars" role="img" aria-label="Звёзд: ' + stars + ' из 3">' + [1, 2, 3].map(function (n) { return star(n <= stars); }).join('') + '</div>' +
      '<h1>' + titles[stars] + '</h1>' +
      '<p>' + (R.errors === 0 ? 'Без единой ошибки' : 'Ошибок: ' + R.errors) + '</p>' +
      (newRule ? '<p class="fact" style="margin-top:4px">Открылся новый секрет: ' + esc(newRule.title) + '</p>' : '') +
      '</div>' +
      againCard +
      '<ul class="perks">' + perks.join('') + '</ul>' +
      '<div class="rate"><h2>Как тебе этот уровень?</h2><div class="rate-opts">' + RATES.map(function (q) {
        return '<button class="rate-opt" aria-pressed="false" data-m="' + q[0] + '"><span class="emo">' + q[1] + '</span>' + q[2] + '</button>';
      }).join('') + '</div></div>' +
      '<div class="end-foot">' +
      (sameRule
        ? '<button class="btn btn-primary" id="next"><span>Дальше</span><span class="sub">' + stepTitle(nx.r.steps[nx.i]) + '</span></button><button class="btn btn-text" id="home">К делам</button>'
        : '<button class="btn btn-primary" id="home">К делам</button>' + (best < 3 ? '' : '<button class="btn btn-text" id="again">Пройти ещё раз</button>')) +
      (goHouse ? '<button class="btn btn-soft" id="toroom">' + icon('house') + (newItems.length ? (goHouse === 'kitchen' ? 'Поставить на кухню' : 'Поставить в уголок') : 'Заглянуть на кухню') + '</button>' : '') +
      '</div>', 'end');
    if ($('#toroom', el)) $('#toroom', el).onclick = function () { Sfx.tap(); S.house = goHouse; renderRoom(); };
    var rated = null;
    $$('.rate-opt', el).forEach(function (b) {
      b.onclick = function () {
        Sfx.tap();
        $$('.rate-opt', el).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        if (rated) rated.mood = b.dataset.m;
        else { rated = { k: k, mood: b.dataset.m, at: Date.now() }; S.ratings.unshift(rated); S.ratings = S.ratings.slice(0, 100); }
        save();
      };
    });
    var r = R.r, i = R.i;
    $('#home', el).onclick = function () { Sfx.tap(); renderHome(); };
    if ($('#next', el)) $('#next', el).onclick = function () { Sfx.tap(); startStep(nx.r, nx.i); };
    $$('#again, #again2', el).forEach(function (b) { b.onclick = function () { Sfx.tap(); if (rvL) runReview(rvL); else runLevel(r, i); }; });
  }

  /* кнопка «назад» на андроиде возвращает к делам, а не закрывает игру */
  window.addEventListener('popstate', function () {
    if (inLevel) { closeSheet(); renderHome(); }
  });

  /* режим проверки для взрослых: адрес с #debug позволяет открыть любое задание */
  if (location.hash.indexOf('debug') > -1) {
    window.kot = {
      review: function (id) { startReview(rvById(id)); },
      state: function () { return { R: R, mist: mistMap() }; },
      go: function (i) { R.pos = i; renderTask(); },
      task: function (rid, stepIdx, taskIdx) {
        var r = ruleById(rid);
        inLevel = true;
        runLevel(r, stepIdx, true);
        R.pos = taskIdx || 0;
        renderTask();
      },
      finish: function () { R.pos = R.queue.length; renderTask(); },
      trim: function (rid, stepIdx) { return trimTasks(ruleById(rid).steps[stepIdx].tasks).map(function (x) { return x.t.type; }); },
      done: function (rid, sid) { S.steps[rid + ':' + sid] = { done: true, stars: 3, at: Date.now() }; save(); renderHome(); }
    };
  }

  if (!S.onboarded) renderWelcome(); else renderHome();
})();
