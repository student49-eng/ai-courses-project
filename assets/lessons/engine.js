/* Скарбничка знань: рушій уроків.
   Сторінка списку уроків: <div id="sk-lessons" data-program="5">.
   Сторінка уроку: <div id="sk-lesson"> і адреса lesson.html?p=5&l=1.
   Зміст уроків — у data-5.js і data-6.js (window.SK_PROGRAMS). Прогрес зберігається лише в цьому браузері. */
(function () {
  'use strict';

  var ART = window.SK_ART;
  var PROGRAMS = window.SK_PROGRAMS || {};

  var SUBJ = {
    read: 'Читання', math: 'Математика', write: 'Письмо', logic: 'Логіка та мислення', world: 'Навколишній світ',
    eng: 'Англійська мова', emo: 'Емоційний розвиток', neuro: 'Нейроігри', creat: 'Творчість'
  };

  var ICON = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8 5.5v13a1 1 0 001.5.9l10.5-6.5a1 1 0 000-1.8L9.5 4.6A1 1 0 008 5.5z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M7 10V8a5 5 0 0110 0v2h.5A1.5 1.5 0 0119 11.5v8a1.5 1.5 0 01-1.5 1.5h-11A1.5 1.5 0 015 19.5v-8A1.5 1.5 0 016.5 10zm2.5 0h5V8a2.5 2.5 0 00-5 0z"/></svg>',
    retry: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 12a8 8 0 11-2.8-6.1"/><path d="M20 4v5h-5"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',
    sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4.5 4.5 0 010 6M18.5 6.5a8 8 0 010 11"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 19V5M6 11l6-6 6 6"/></svg>'
  };

  var OK_WORDS = ['Правильно!', 'Молодець!'];
  var RETRY_WORDS = ['Спробуй ще раз', 'Давай ще раз'];

  /* ---------- Допоміжне ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function shuffle(arr, seed) {
    var a = arr.slice(), s = seed || 7;
    for (var i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; var j = Math.floor(s / 233280 * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function pick(list, i) { return list[i % list.length]; }

  function storeKey(p) { return 'sk-progress-' + p; }
  // Свята переїхали з тижня 25 у тиждень 26; старий номер 25-2 тепер має інший урок.
  // Разове перенесення: позначку старого свята переносимо на його новий номер.
  var MOVED_IDS = { '5': { '5-w25-2': '5-w26-4' }, '6': { '6-w25-2': '6-w26-5' } };
  var PROGRESS_VERSION = 2;
  function migrateProgress(p, done) {
    var moved = MOVED_IDS[p] || {};
    return done.map(function (id) { return moved[id] || id; });
  }
  function writeProgress(p, done) {
    try { localStorage.setItem(storeKey(p), JSON.stringify({ v: PROGRESS_VERSION, done: done })); } catch (e) { /* без збереження */ }
  }
  function loadProgress(p) {
    try {
      var raw = localStorage.getItem(storeKey(p));
      var v = JSON.parse(raw || '{}');
      var done = v.done || [];
      if (raw && (v.v || 1) < PROGRESS_VERSION) { done = migrateProgress(p, done); writeProgress(p, done); }
      return { done: done };
    } catch (e) { return { done: [] }; }
  }
  function saveDone(p, id) {
    var pr = loadProgress(p);
    if (pr.done.indexOf(id) < 0) pr.done.push(id);
    writeProgress(p, pr.done);
  }

  function allLessons(prog) {
    var out = [];
    prog.weeks.forEach(function (w) { w.lessons.forEach(function (l) { out.push({ lesson: l, week: w }); }); });
    return out;
  }

  function chip(subj, text) {
    return '<span class="sk-chip sk-subj-' + subj + '"><img class="sk-chip__icon" src="design-system/assets/Icons/subject-' + subj + '.svg" alt="">' + esc(text) + '</span>';
  }

  function artTile(key, label, extra) {
    return '<span class="lx-art ' + (extra || '') + '" role="img" aria-label="' + esc(label || '') + '">' + ART(key) + '</span>';
  }

  var voices = null;
  function canSpeak() { return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function'; }
  function speak(text, lang) {
    if (!canSpeak()) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang || 'en-GB';
      u.rate = 0.8;
      voices = voices || window.speechSynthesis.getVoices();
      var v = (voices || []).filter(function (x) { return x.lang && x.lang.toLowerCase().indexOf((lang || 'en').slice(0, 2)) === 0; })[0];
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    } catch (e) { /* озвучення недоступне */ }
  }

  /* ---------- Список уроків ---------- */
  function renderList(root) {
    var p = root.getAttribute('data-program');
    var prog = PROGRAMS[p];
    if (!prog) { root.textContent = 'Уроки ще готуються.'; return; }
    var pr = loadProgress(p);
    var items = allLessons(prog);
    var doneCount = items.filter(function (x) { return pr.done.indexOf(x.lesson.id) >= 0; }).length;
    var full = doneCount === items.length;

    var html = '';
    html += '<div class="lx-top">';
    html += '<div class="sk-progress' + (full ? ' sk-progress--done' : '') + '"><div class="sk-progress__row"><span>' + esc(prog.title) + '</span><span>' + doneCount + ' із ' + items.length + ' уроків</span></div>' +
      '<div class="sk-progress__bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + items.length + '" aria-valuenow="' + doneCount + '" aria-label="' + esc(prog.title) + '"><div class="sk-progress__fill" style="width:' + Math.round(doneCount / items.length * 100) + '%"></div></div>' +
      (full ? '<span class="sk-progress__note">' + ICON.check + 'Усі доступні уроки пройдено</span>' : '') + '</div>';

    html += '<div class="lx-chest"><h2 class="lx-chest__title">Скарбничка</h2><ul class="lx-chest__list">';
    items.forEach(function (x, i) {
      var got = pr.done.indexOf(x.lesson.id) >= 0;
      html += '<li class="lx-chest__item' + (got ? '' : ' is-empty') + '">' + (got ? artTile(x.lesson.reward || 'star', 'Скарб за урок ' + (i + 1)) : '<span class="sk-vh">Скарб за урок ' + (i + 1) + ' ще попереду</span>') + '</li>';
    });
    html += '</ul></div></div>';

    var n = 0;
    prog.weeks.forEach(function (w) {
      html += '<section class="lx-week" aria-labelledby="w' + w.n + '"><h2 class="lx-week__title" id="w' + w.n + '">Тиждень ' + w.n + ' · Острів «' + esc(w.island) + '»</h2>';
      if (w.about) html += '<p class="lx-week__about sk-measure">' + esc(w.about) + '</p>';
      html += '<ol class="lx-list">';
      w.lessons.forEach(function (l) {
        n += 1;
        var done = pr.done.indexOf(l.id) >= 0;
        var prevId = n > 1 ? items[n - 2].lesson.id : null;
        var open = done || !prevId || pr.done.indexOf(prevId) >= 0;
        var subjects = l.subjects.map(function (s) { return SUBJ[s]; }).join(' · ');
        var cls = 'sk-lesson sk-subj-' + l.subjects[0] + (done ? ' sk-lesson--done' : '') + (open ? '' : ' sk-lesson--locked');
        var href = 'lesson.html?p=' + p + '&l=' + n;
        html += '<li><a class="' + cls + '" href="' + href + '"' + (open ? '' : ' aria-disabled="true" data-locked="1"') + '>' +
          '<span class="sk-lesson__disc">' + (done ? ICON.check : open ? ICON.play : ICON.lock) + '</span>' +
          '<span class="sk-lesson__body"><span class="sk-lesson__num">Урок ' + n + ' · ' + esc(subjects) + '</span><span class="sk-lesson__title">' + esc(l.title) + '</span></span>' +
          '<span class="sk-lesson__state">' + (done ? ICON.check + 'Пройдено' : open ? 'Почати' + ICON.arrow : ICON.lock + 'Закрито') + '</span></a></li>';
      });
      html += '</ol></section>';
    });
    html += '<div class="lx-hint" role="status" aria-live="polite"></div>';
    root.innerHTML = html;

    var hint = qs('.lx-hint', root);
    qsa('[data-locked]', root).forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        hint.innerHTML = '<div class="sk-feedback sk-feedback--retry"><span class="sk-feedback__icon">' + ICON.lock + '</span><span class="sk-feedback__text"><span class="sk-feedback__title">Спершу пройдемо попередній урок</span></span><span class="sk-feedback__guide">' + ART('turtle') + '</span></div>';
        a.parentNode.after(hint);
      });
    });
  }

  /* ---------- Урок ---------- */
  function renderLesson(root) {
    var params = new URLSearchParams(location.search);
    var p = params.get('p') || '5';
    var prog = PROGRAMS[p];
    var num = parseInt(params.get('l') || '1', 10);
    var items = prog ? allLessons(prog) : [];
    var entry = items[num - 1];
    if (!entry) {
      root.innerHTML = '<p class="lead">Такого уроку ще немає. <a href="lessons-' + esc(p) + '.html">До всіх уроків</a></p>';
      return;
    }
    var lesson = entry.lesson;
    var listHref = 'lessons-' + p + '.html';
    document.title = 'Урок ' + num + '. ' + lesson.title + ' — Скарбничка знань';
    qsa('[data-nav-lessons]').forEach(function (a) { a.href = listHref; });

    var state = { i: -1 };
    var pdfBtn = '<a class="sk-btn sk-btn--secondary lx-pdf" href="pdf/' + lesson.id + '.pdf" download="skarbnychka-' + lesson.id + '.pdf">' + ICON.download + '<span>Завантажити для друку · PDF</span></a>';
    var steps = lesson.steps;

    function frame(inner) {
      root.innerHTML = '<a class="back" href="' + listHref + '">' + ICON.back + 'Усі уроки</a>' + inner;
      var h = qs('h1', root);
      if (h && state.i >= 0) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: false }); }
    }

    function progressBar() {
      var total = steps.length, cur = state.i + 1;
      return '<div class="sk-progress lx-steps-progress"><div class="sk-progress__row"><span>Урок ' + num + '</span><span>Крок ' + cur + ' із ' + total + '</span></div>' +
        '<div class="sk-progress__bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + cur + '" aria-label="Кроки уроку"><div class="sk-progress__fill" style="width:' + Math.round(cur / total * 100) + '%"></div></div></div>';
    }

    function intro() {
      var plan = steps.map(function (s) { return '<li>' + chip(s.subj, s.title) + '</li>'; }).join('');
      frame(
        '<div class="lx-intro">' +
          '<div class="lx-intro__stage">' +
            '<p class="lx-bubble type-child-label">' + esc(lesson.hero) + '</p>' +
            '<div class="lx-intro__heroes"><span role="img" aria-label="Зайчик вітає дитину">' + ART('bunny:wave') + '</span><span role="img" aria-label="Черепаха усміхається">' + ART('turtle') + '</span></div>' +
          '</div>' +
          '<div class="lx-intro__text">' +
            '<p class="eyebrow">Урок ' + num + ' · Тиждень ' + entry.week.n + ' · Острів «' + esc(entry.week.island) + '»</p>' +
            '<h1 class="lx-title">' + esc(lesson.title) + '</h1>' +
            '<p class="lead">' + esc(lesson.adult) + '</p>' +
            '<p class="note">Тривалість: ' + esc(prog.minutes) + '. Зупиніться, поки дитині ще цікаво: урок можна пройти ще раз.</p>' +
            '<h2 class="lx-plan__title">План уроку</h2><ol class="lx-plan">' + plan + '</ol>' +
            '<button class="sk-btn sk-btn--child lx-go" type="button">' + ICON.play + 'Почати</button>' +
            pdfBtn +
          '</div>' +
        '</div>'
      );
      qs('.lx-go', root).addEventListener('click', function () { go(0); });
    }

    function go(i) {
      state.i = i;
      if (i >= steps.length) { finish(); return; }
      var s = steps[i];
      var last = i === steps.length - 1;
      frame(
        progressBar() +
        '<div class="lx-head">' + chip(s.subj, SUBJ[s.subj] + ' · ' + s.kind) +
          '<h1 class="lx-title type-child-title">' + esc(s.title) + '</h1>' +
          '<p class="lead lx-adult"><span class="lx-adult__who">Для дорослого.</span> ' + esc(s.adult) + '</p>' +
        '</div>' +
        '<div class="task sk-subj-' + s.subj + '"></div>' +
        '<div class="lx-fb" role="status" aria-live="polite"></div>' +
        '<div class="actions">' +
          '<span class="lx-actions__extra"></span>' +
          '<button class="sk-btn sk-btn--child lx-next" type="button" aria-disabled="true">' + (last ? ICON.check + 'Завершити урок' : 'Далі' + ICON.arrow) + '</button>' +
        '</div>'
      );
      var next = qs('.lx-next', root);
      var ctx = {
        step: s, task: qs('.task', root), fb: qs('.lx-fb', root), extra: qs('.lx-actions__extra', root), tries: 0,
        solve: function (note) { feedback(ctx, true, note); enable(next); },
        retry: function (note) { ctx.tries += 1; feedback(ctx, false, note || s.hint); },
        clear: function () { ctx.fb.innerHTML = ''; },
        enable: function () { enable(next); }
      };
      next.addEventListener('click', function () {
        if (next.getAttribute('aria-disabled') === 'true') {
          ctx.fb.innerHTML = '<p class="note lx-wait">Спершу виконаймо завдання — тоді підемо далі.</p>';
          return;
        }
        go(i + 1);
      });
      if (s.say) addSay(ctx, s.say);
      (TYPES[s.type] || TYPES.activity)(ctx);
    }

    function enable(btn) { btn.removeAttribute('aria-disabled'); }

    function finish() {
      saveDone(p, lesson.id);
      var nextEntry = items[num];
      var nextOpen = !!nextEntry;
      frame(
        '<div class="lx-reward">' +
          '<div class="lx-reward__stage">' +
            '<span class="lx-reward__chest" role="img" aria-label="Скриня зі скарбами">' + ART('chest') + '</span>' +
            '<span class="lx-reward__prize" role="img" aria-label="Знайдений скарб">' + ART(lesson.reward || 'star') + '</span>' +
            '<span class="lx-reward__hero" role="img" aria-label="Зайчик радіє й підстрибує">' + ART('bunny:joy') + '</span>' +
          '</div>' +
          '<div class="sk-done" role="status">' + ICON.check + 'Урок пройдено!</div>' +
          '<h1 class="lx-title type-child-title">Скарб знайдено</h1>' +
          '<p class="lead">Скарб уже в скарбничці. Похваліть дитину за старання, а не за правильні відповіді: «Ти дуже уважно шукав(ла)!»</p>' +
          (lesson.home ? '<div class="lx-home"><h2 class="lx-home__title">Без екрана, до наступного уроку</h2><p>' + esc(lesson.home) + '</p></div>' : '') +
          '<div class="actions">' +
            '<a class="sk-btn sk-btn--secondary" href="' + listHref + '">' + ICON.back + 'До всіх уроків</a>' +
            pdfBtn +
            (nextOpen ? '<a class="sk-btn sk-btn--child" href="lesson.html?p=' + p + '&l=' + (num + 1) + '">Наступний урок' + ICON.arrow + '</a>' : '') +
          '</div>' +
        '</div>'
      );
    }

    /* lesson.html?p=5&l=1&s=3 — одразу до кроку 3 (для перегляду уроку дорослим) */
    var startStep = parseInt(params.get('s') || '0', 10);
    if (startStep >= 1 && startStep <= steps.length) go(startStep - 1); else intro();
  }

  /* ---------- Відгук ---------- */
  function feedback(ctx, ok, note) {
    var title = ok ? pick(OK_WORDS, ctx.tries) : pick(RETRY_WORDS, ctx.tries - 1);
    var text = note || (ok ? 'Ти знайшов(ла) скарб.' : 'Подивись уважно: у тебе все вийде.');
    ctx.fb.innerHTML = '<div class="sk-feedback sk-feedback--' + (ok ? 'ok' : 'retry') + '">' +
      '<span class="sk-feedback__icon">' + (ok ? ICON.check : ICON.retry) + '</span>' +
      '<span class="sk-feedback__text"><span class="sk-feedback__title">' + title + '</span><span class="sk-feedback__note">' + esc(text) + '</span></span>' +
      '<span class="sk-feedback__guide" role="img" aria-label="' + (ok ? 'Зайчик радіє' : 'Черепаха спокійно підбадьорює') + '">' + ART(ok ? 'bunny:joy' : 'turtle') + '</span></div>';
  }

  function addSay(ctx, say) {
    if (!canSpeak()) return;
    var b = el('<button class="sk-btn sk-btn--secondary lx-say" type="button">' + ICON.sound + 'Послухати</button>');
    b.addEventListener('click', function () { speak(say.text, say.lang); });
    ctx.extra.appendChild(b);
  }

  /* ---------- Сцени над варіантами ---------- */
  function scene(sc) {
    if (!sc) return '';
    if (sc.type === 'compare') {
      return '<div class="lx-scene lx-compare">' +
        '<div class="lx-group">' + sc.left.map(function (k) { return artTile(k, '', 'lx-art--sm'); }).join('') + '</div>' +
        '<span class="lx-slot child-number" aria-label="Який знак?">?</span>' +
        '<div class="lx-group">' + sc.right.map(function (k) { return artTile(k, '', 'lx-art--sm'); }).join('') + '</div>' +
        '<p class="sk-vh">' + esc(sc.label || '') + '</p></div>';
    }
    if (sc.type === 'house') {
      return '<div class="lx-scene"><div class="lx-house" role="img" aria-label="Будиночок числа ' + sc.top + ': на поверсі ' + sc.left + ' і невідоме число">' +
        '<span class="lx-house__roof child-number">' + sc.top + '</span>' +
        '<span class="lx-house__floor"><span class="lx-house__cell child-number">' + sc.left + '</span><span class="lx-house__cell lx-house__cell--q child-number">?</span></span></div></div>';
    }
    if (sc.type === 'sum') {
      return '<div class="lx-scene lx-compare" role="img" aria-label="' + esc(sc.label || '') + '">' +
        '<div class="lx-group">' + sc.left.map(function (k) { return artTile(k, '', 'lx-art--sm'); }).join('') + '</div>' +
        '<span class="lx-op child-number" aria-hidden="true">' + (sc.op || '+') + '</span>' +
        '<div class="lx-group">' + sc.right.map(function (k) { return artTile(k, '', 'lx-art--sm'); }).join('') + '</div>' +
        '<span class="lx-op child-number" aria-hidden="true">=</span><span class="lx-slot child-number" aria-hidden="true">?</span></div>';
    }
    /* Ряд картинок; null — місце зі знаком питання */
    var row = (sc.items || []).map(function (k, i) {
      if (k === null) return '<span class="lx-slot child-number" aria-label="Знак питання">?</span>';
      return artTile(k, (sc.labels && sc.labels[i]) || '', sc.big ? 'lx-art--lg' : 'lx-art--sm');
    }).join('');
    return '<div class="lx-scene"' + (sc.label ? ' role="group" aria-label="' + esc(sc.label) + '"' : '') + '><div class="lx-row' + (sc.wrap ? ' lx-row--wrap' : '') + '">' + row + '</div></div>';
  }

  function optionHtml(o, i) {
    var inner = o.arts ? '<span class="lx-mini">' + o.arts.map(function (k) { return ART(k); }).join('') + '</span>'
      : o.art ? ART(o.art)
      : '<span class="lx-glyph ' + (String(o.text).length > 2 ? 'lx-glyph--word' : 'child-number') + '" aria-hidden="true">' + esc(o.text) + '</span>';
    return '<button class="sk-choice lx-choice" type="button" data-i="' + i + '" aria-label="' + esc(o.label || o.text) + '">' + inner + '</button>';
  }
  function badge(btn, ok) {
    var b = qs('.sk-choice__badge', btn);
    if (b) b.remove();
    btn.insertAdjacentHTML('afterbegin', '<span class="sk-choice__badge">' + (ok ? ICON.check : ICON.retry) + '</span>');
  }
  function lockChoices(root) { qsa('.sk-choice', root).forEach(function (b) { if (!b.classList.contains('is-correct')) b.setAttribute('aria-disabled', 'true'); }); }
  function clearRetry(root) { qsa('.sk-choice.is-retry', root).forEach(function (b) { b.classList.remove('is-retry'); var x = qs('.sk-choice__badge', b); if (x) x.remove(); }); }

  /* ---------- Типи вправ ---------- */
  var TYPES = {};

  /* Вибір: одна або кілька правильних відповідей */
  TYPES.choose = function (ctx) {
    var s = ctx.step;
    var answers = [].concat(s.answer);
    var found = [];
    ctx.task.innerHTML = scene(s.scene) + '<div class="choices">' + s.options.map(optionHtml).join('') + '</div>' +
      (answers.length > 1 ? '<p class="note lx-count">Знайдено: <span class="lx-found">0</span> із ' + answers.length + '</p>' : '');
    qsa('.lx-choice', ctx.task).forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.getAttribute('aria-disabled') === 'true' || b.classList.contains('is-correct')) return;
        clearRetry(ctx.task);
        var i = +b.getAttribute('data-i');
        if (answers.indexOf(i) >= 0) {
          b.classList.add('is-correct'); b.setAttribute('aria-pressed', 'true'); badge(b, true);
          found.push(i);
          var f = qs('.lx-found', ctx.task); if (f) f.textContent = found.length;
          if (found.length === answers.length) { lockChoices(ctx.task); ctx.solve(s.praise); }
          else ctx.clear();
        } else {
          b.classList.add('is-retry'); badge(b, false);
          ctx.retry();
        }
      });
    });
  };

  /* Пам'ять: запам'ятай — що зникло? */
  TYPES.memory = function (ctx) {
    var s = ctx.step;
    ctx.task.innerHTML = '<div class="lx-scene"><div class="lx-row lx-row--wrap">' +
      s.items.map(function (it) { return artTile(it.art, it.label, 'lx-art--lg'); }).join('') + '</div></div>' +
      '<div class="lx-center"><button class="sk-btn sk-btn--secondary sk-btn--child lx-hide" type="button">' + ICON.eye + 'Я запамʼятав(ла)</button></div>';
    qs('.lx-hide', ctx.task).addEventListener('click', function () {
      var row = s.items.map(function (it, i) {
        return i === s.missing ? '<span class="lx-slot lx-slot--lg child-number" aria-label="Тут щось зникло">?</span>' : artTile(it.art, it.label, 'lx-art--lg');
      }).join('');
      ctx.task.innerHTML = '<div class="lx-scene"><div class="lx-row lx-row--wrap">' + row + '</div></div>' +
        '<p class="lx-ask type-child-text">Що зникло?</p><div class="choices">' + s.options.map(optionHtml).join('') + '</div>';
      var sub = { step: { options: s.options, answer: s.answer, praise: s.praise }, task: ctx.task, solve: ctx.solve, retry: ctx.retry, clear: ctx.clear };
      qsa('.lx-choice', ctx.task).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.getAttribute('aria-disabled') === 'true' || b.classList.contains('is-correct')) return;
          clearRetry(ctx.task);
          if (+b.getAttribute('data-i') === s.answer) { b.classList.add('is-correct'); badge(b, true); lockChoices(ctx.task); sub.solve(s.praise); }
          else { b.classList.add('is-retry'); badge(b, false); sub.retry(); }
        });
      });
      var first = qs('.lx-choice', ctx.task); if (first) first.focus();
    });
  };

  /* Сортування: торкнися предмета, потім кошика */
  TYPES.sort = function (ctx) {
    var s = ctx.step;
    var order = shuffle(s.items.map(function (_, i) { return i; }), s.items.length * 3 + 1);
    var placed = 0, sel = null;
    ctx.task.innerHTML =
      '<div class="choices lx-pool">' + order.map(function (i) { return optionHtml(s.items[i], i); }).join('') + '</div>' +
      '<div class="lx-bins">' + s.groups.map(function (g, gi) {
        return '<button class="lx-bin" type="button" data-g="' + gi + '" aria-label="' + esc(g.label) + '"><span class="lx-bin__head">' + (g.art ? '<span class="lx-bin__icon">' + ART(g.art) + '</span>' : '') + '<span class="lx-bin__label type-child-label">' + esc(g.label) + '</span></span><span class="lx-bin__items"></span></button>';
      }).join('') + '</div>' +
      '<p class="note lx-sort-hint">Торкніться картинки, а потім кошика, куди її покласти.</p>';
    qsa('.lx-pool .lx-choice', ctx.task).forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.getAttribute('aria-disabled') === 'true') return;
        clearRetry(ctx.task);
        qsa('.lx-pool .is-selected', ctx.task).forEach(function (x) { x.classList.remove('is-selected'); x.setAttribute('aria-pressed', 'false'); });
        b.classList.add('is-selected'); b.setAttribute('aria-pressed', 'true');
        sel = b;
      });
    });
    qsa('.lx-bin', ctx.task).forEach(function (bin) {
      bin.addEventListener('click', function () {
        if (!sel) { ctx.fb.innerHTML = '<p class="note lx-wait">Спершу торкніться картинки.</p>'; return; }
        var i = +sel.getAttribute('data-i'), g = +bin.getAttribute('data-g');
        if (s.items[i].group === g) {
          qs('.lx-bin__items', bin).insertAdjacentHTML('beforeend', artTile(s.items[i].art, s.items[i].label, 'lx-art--xs'));
          sel.remove(); sel = null; placed += 1; ctx.clear();
          if (placed === s.items.length) ctx.solve(s.praise);
        } else {
          sel.classList.add('is-retry'); badge(sel, false);
          ctx.retry();
        }
      });
    });
  };

  /* Порядок: склади слово або постав події по черзі */
  TYPES.order = function (ctx) {
    var s = ctx.step;
    var idx = s.items.map(function (_, i) { return i; });
    var order = shuffle(idx, s.items.length * 5 + 3);
    if (order.join() === idx.join()) order.reverse();
    var pos = 0;
    ctx.task.innerHTML = (s.picture ? '<div class="lx-scene">' + artTile(s.picture, s.pictureLabel || '', 'lx-art--lg') + '</div>' : '') +
      '<ol class="lx-slots" aria-label="Відповідь">' + s.items.map(function () { return '<li class="lx-slot lx-slot--lg"></li>'; }).join('') + '</ol>' +
      '<div class="choices">' + order.map(function (i) { return optionHtml(s.items[i], i); }).join('') + '</div>';
    var slots = qsa('.lx-slots .lx-slot', ctx.task);
    qsa('.lx-choice', ctx.task).forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.getAttribute('aria-disabled') === 'true') return;
        clearRetry(ctx.task);
        var i = +b.getAttribute('data-i');
        if (i === pos) {
          var it = s.items[i];
          slots[pos].innerHTML = it.art ? artTile(it.art, it.label, 'lx-art--sm') : '<span class="lx-glyph child-number">' + esc(it.text) + '</span>';
          slots[pos].classList.add('is-filled');
          b.setAttribute('aria-disabled', 'true'); b.classList.add('lx-used');
          pos += 1; ctx.clear();
          if (pos === s.items.length) ctx.solve(s.praise);
        } else {
          b.classList.add('is-retry'); badge(b, false);
          ctx.retry();
        }
      });
    });
  };

  /* Обведення по контуру пальцем або мишкою */
  TYPES.trace = function (ctx) {
    var s = ctx.step;
    ctx.task.innerHTML = '<div class="lx-trace"><svg class="lx-trace__svg" viewBox="0 0 300 200" role="img" aria-label="' + esc(s.label || 'Пунктирний контур для обведення') + '">' +
      '<path class="lx-trace__guide" d="' + s.path + '"/><path class="lx-trace__start" d="' + startDot(s.path) + '"/><g class="lx-trace__ink"></g></svg></div>' +
      '<div class="lx-center"><button class="sk-btn sk-btn--secondary lx-clear" type="button">' + ICON.retry + 'Стерти й почати знову</button></div>';
    var svgEl = qs('.lx-trace__svg', ctx.task), guide = qs('.lx-trace__guide', ctx.task), ink = qs('.lx-trace__ink', ctx.task);
    var L = guide.getTotalLength(), N = 60, pts = [], hit = [];
    for (var k = 0; k <= N; k++) { var pt = guide.getPointAtLength(L * k / N); pts.push([pt.x, pt.y]); hit.push(false); }
    var drawing = false, cur = null, done = false;
    function toSvg(e) {
      var r = svgEl.getBoundingClientRect();
      return [(e.clientX - r.left) / r.width * 300, (e.clientY - r.top) / r.height * 200];
    }
    function mark(x, y) {
      for (var k = 0; k < pts.length; k++) { var dx = pts[k][0] - x, dy = pts[k][1] - y; if (dx * dx + dy * dy < 324) hit[k] = true; }
      var c = hit.filter(Boolean).length / hit.length;
      if (!done && c >= 0.85) { done = true; ctx.solve(s.praise || 'Рука молодець: лінія вийшла рівна.'); }
    }
    svgEl.addEventListener('pointerdown', function (e) {
      drawing = true; svgEl.setPointerCapture(e.pointerId);
      var p0 = toSvg(e);
      cur = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      cur.setAttribute('class', 'lx-trace__line'); cur.setAttribute('d', 'M' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1));
      ink.appendChild(cur); mark(p0[0], p0[1]);
    });
    svgEl.addEventListener('pointermove', function (e) {
      if (!drawing) return;
      var p1 = toSvg(e);
      cur.setAttribute('d', cur.getAttribute('d') + 'L' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1));
      mark(p1[0], p1[1]);
    });
    function up() { drawing = false; }
    svgEl.addEventListener('pointerup', up); svgEl.addEventListener('pointercancel', up);
    qs('.lx-clear', ctx.task).addEventListener('click', function () { ink.innerHTML = ''; });
    /* Для клавіатури й без руки: дорослий може відмітити, що дитина обвела контур на папері */
    var alt = el('<button class="sk-btn sk-btn--ghost" type="button">Ми обвели на папері</button>');
    alt.addEventListener('click', function () { if (!done) { done = true; ctx.solve('Чудово попрацювали разом.'); } });
    ctx.extra.appendChild(alt);
  };
  function startDot(d) {
    var m = /M\s*([\d.]+)[ ,]+([\d.]+)/.exec(d);
    if (!m) return '';
    var x = +m[1], y = +m[2];
    return 'M' + (x - 0.01) + ' ' + y + 'L' + x + ' ' + y;
  }

  /* Графічний диктант на клітинках */
  var DIRS = { r: [1, 0, 'вправо', 'Вправо'], l: [-1, 0, 'вліво', 'Вліво'], u: [0, -1, 'вгору', 'Вгору'], d: [0, 1, 'вниз', 'Вниз'] };
  function groupMoves(moves) {
    var out = [];
    moves.split('').forEach(function (m) { var last = out[out.length - 1]; if (last && last.m === m) last.n += 1; else out.push({ m: m, n: 1 }); });
    return out;
  }
  function cellsWord(n) { return n === 1 ? 'клітинка' : (n >= 2 && n <= 4) ? 'клітинки' : 'клітинок'; }
  TYPES.grid = function (ctx) {
    var s = ctx.step, C = s.cols, R = s.rows, Z = 40;
    var x = s.start[0], y = s.start[1], k = 0;
    var pathD = 'M' + (x * Z) + ' ' + (y * Z);
    var groups = groupMoves(s.moves);
    var lines = '';
    for (var i = 0; i <= C; i++) lines += '<path d="M' + (i * Z) + ' 0V' + (R * Z) + '"/>';
    for (var j = 0; j <= R; j++) lines += '<path d="M0 ' + (j * Z) + 'H' + (C * Z) + '"/>';
    ctx.task.innerHTML =
      '<div class="lx-grid-wrap">' +
        '<ol class="lx-dict" aria-label="Диктант для дорослого">' + groups.map(function (g, gi) { return '<li data-g="' + gi + '">' + g.n + ' ' + cellsWord(g.n) + ' ' + DIRS[g.m][2] + '</li>'; }).join('') + '</ol>' +
        '<svg class="lx-grid" viewBox="-6 -6 ' + (C * Z + 12) + ' ' + (R * Z + 12) + '" role="img" aria-label="Клітинки для графічного диктанту"><g class="lx-grid__lines">' + lines + '</g><path class="lx-grid__path" d="' + pathD + '"/><circle class="lx-grid__start" cx="' + (x * Z) + '" cy="' + (y * Z) + '" r="7"/><circle class="lx-grid__pen" cx="' + (x * Z) + '" cy="' + (y * Z) + '" r="9"/></svg>' +
      '</div>' +
      '<div class="lx-arrows">' + ['u', 'l', 'r', 'd'].map(function (m) {
        return '<button class="sk-btn sk-btn--secondary sk-btn--child lx-arrow lx-arrow--' + m + '" type="button" data-m="' + m + '" aria-label="' + DIRS[m][3] + '">' + ICON.up + '</button>';
      }).join('') + '</div>';
    var pathEl = qs('.lx-grid__path', ctx.task), pen = qs('.lx-grid__pen', ctx.task);
    function markGroup() {
      var acc = 0;
      qsa('.lx-dict li', ctx.task).forEach(function (li, gi) {
        var g = groups[gi];
        li.classList.toggle('is-done', k >= acc + g.n);
        li.classList.toggle('is-current', k >= acc && k < acc + g.n);
        acc += g.n;
      });
    }
    markGroup();
    qsa('.lx-arrow', ctx.task).forEach(function (b) {
      b.addEventListener('click', function () {
        if (k >= s.moves.length) return;
        var m = b.getAttribute('data-m');
        if (m !== s.moves[k]) { ctx.retry(s.hint || 'Послухай ще раз, куди йти.'); return; }
        x += DIRS[m][0]; y += DIRS[m][1]; k += 1;
        pathD += 'L' + (x * Z) + ' ' + (y * Z);
        pathEl.setAttribute('d', pathD); pen.setAttribute('cx', x * Z); pen.setAttribute('cy', y * Z);
        ctx.clear(); markGroup();
        if (k === s.moves.length) { qsa('.lx-arrow', ctx.task).forEach(function (a) { a.setAttribute('aria-disabled', 'true'); }); ctx.solve(s.praise); }
      });
    });
  };

  /* Завдання без екрана: розминка, рухлива пауза, творчість */
  TYPES.activity = function (ctx) {
    var s = ctx.step;
    var fr = s.frames || [];
    ctx.task.innerHTML = '<div class="sk-demo sk-subj-' + s.subj + '"><div class="sk-demo__head"><h2 class="sk-demo__title">Як виконувати</h2></div>' +
      '<ol class="sk-steps" style="--n:' + fr.length + '">' + fr.map(function (f, i) {
        return '<li class="sk-step"><figure class="sk-step__frame" role="img" aria-label="' + esc(f.alt) + '">' + ART(f.art) + '<span class="sk-step__num" aria-hidden="true">' + (i + 1) + '</span></figure><p class="sk-step__cap"><span class="sk-vh">Крок ' + (i + 1) + '. </span>' + esc(f.cap) + '</p></li>';
      }).join('') + '</ol></div>' +
      (s.tip ? '<p class="note lx-tip">' + esc(s.tip) + '</p>' : '');
    var nextBtn = qs('.lx-next');
    if (nextBtn) {
      nextBtn.removeAttribute('aria-disabled');
      var last = nextBtn.textContent.indexOf('Завершити') >= 0;
      nextBtn.innerHTML = last ? ICON.check + 'Ми зробили · Завершити урок' : 'Ми зробили · Далі' + ICON.arrow;
    }
  };

  /* ---------- Старт ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    if (canSpeak()) { window.speechSynthesis.onvoiceschanged = function () { voices = window.speechSynthesis.getVoices(); }; }
    var list = document.getElementById('sk-lessons');
    if (list) renderList(list);
    var lesson = document.getElementById('sk-lesson');
    if (lesson) renderLesson(lesson);
  });
})();
