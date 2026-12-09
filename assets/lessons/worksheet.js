/* Скарбничка знань: аркуш уроку для друку (worksheet.html?p=5&l=1).
   Будується з тих самих даних, що й урок на екрані: data-5.js, data-6.js.
   З нього build-pdf.ps1 друкує PDF у папку pdf/. */
(function () {
  'use strict';
  var ART = window.SK_ART;
  var PROGRAMS = window.SK_PROGRAMS || {};
  var SUBJ = {
    read: 'Читання', math: 'Математика', write: 'Письмо', logic: 'Логіка та мислення', world: 'Навколишній світ',
    eng: 'Англійська мова', emo: 'Емоційний розвиток', neuro: 'Нейроігри', creat: 'Творчість'
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function shuffle(arr, seed) {
    var a = arr.slice(), s = seed || 7;
    for (var i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; var j = Math.floor(s / 233280 * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function art(key, label, cls) {
    return '<span class="ws-art ' + (cls || '') + '" role="img" aria-label="' + esc(label || '') + '">' + ART(key) + '</span>';
  }
  function startDot(d) {
    var m = /M\s*([\d.]+)[ ,]+([\d.]+)/.exec(d);
    return m ? '<circle class="ws-trace__start" cx="' + m[1] + '" cy="' + m[2] + '" r="5"/>' : '';
  }
  function glyph(t) { return '<span class="ws-glyph">' + esc(t) + '</span>'; }
  function option(o) {
    var inner = o.art ? ART(o.art) : o.arts ? '<span class="ws-mini">' + o.arts.map(function (k) { return ART(k); }).join('') + '</span>' : glyph(o.text);
    var word = !o.art && !o.arts && o.text && o.text.length > 2;
    return '<span class="ws-box' + (word ? ' ws-box--word' : '') + '" role="img" aria-label="' + esc(o.label || o.text) + '">' + inner + '</span>';
  }

  function scene(sc) {
    if (!sc) return '';
    if (sc.type === 'compare' || sc.type === 'sum') {
      var mid = sc.type === 'compare' ? '<span class="ws-slot">' + '</span>' : '<span class="ws-op">' + (sc.op || '+') + '</span>';
      var tail = sc.type === 'sum' ? '<span class="ws-op">=</span><span class="ws-slot"></span>' : '';
      return '<div class="ws-scene" role="img" aria-label="' + esc(sc.label || '') + '"><span class="ws-group">' + sc.left.map(function (k) { return ART(k); }).join('') + '</span>' + mid +
        '<span class="ws-group">' + sc.right.map(function (k) { return ART(k); }).join('') + '</span>' + tail + '</div>';
    }
    if (sc.type === 'house') {
      return '<div class="ws-scene"><span class="ws-house" role="img" aria-label="Будиночок числа ' + sc.top + '"><span class="ws-house__roof">' + sc.top + '</span><span class="ws-house__floor"><span>' + sc.left + '</span><span class="ws-house__q"></span></span></span></div>';
    }
    return '<div class="ws-scene">' + (sc.items || []).map(function (k, i) {
      return k === null ? '<span class="ws-slot"></span>' : art(k, (sc.labels && sc.labels[i]) || '', sc.big ? 'ws-art--lg' : '');
    }).join('') + '</div>';
  }

  var DIRS = { r: 'вправо', l: 'вліво', u: 'вгору', d: 'вниз' };
  function cellsWord(n) { return n === 1 ? 'клітинка' : (n >= 2 && n <= 4) ? 'клітинки' : 'клітинок'; }

  /* Паперова версія кожного типу: [що сказати дитині, розмітка] */
  var PAPER = {
    choose: function (s) {
      var multi = [].concat(s.answer).length > 1;
      var answersAreText = s.options[0] && s.options[0].text;
      var doText = s.paper ? s.paper : /зайве/i.test(s.title) ? 'Обведи зайву картинку.' : multi ? (answersAreText ? 'Обведи всі правильні відповіді.' : 'Обведи всі правильні картинки.') : answersAreText ? 'Обведи правильну відповідь.' : 'Обведи правильну картинку.';
      return [doText, scene(s.scene) + '<div class="ws-row">' + s.options.map(option).join('') + '</div>'];
    },
    memory: function (s) {
      var top = s.items.map(function (it) { return art(it.art, it.label); }).join('');
      var bottom = s.items.map(function (it, i) { return i === s.missing ? '<span class="ws-slot ws-slot--art"></span>' : art(it.art, it.label); }).join('');
      return ['Подивись на верхній ряд. Чого бракує внизу? Намалюй у порожній клітинці.',
        '<div class="ws-scene">' + top + '</div><div class="ws-scene ws-scene--plain">' + bottom + '</div>'];
    },
    sort: function (s) {
      var items = shuffle(s.items, s.items.length * 3 + 1);
      return ['Зʼєднай лінією кожну картинку з її кошиком.',
        '<div class="ws-sort"><div class="ws-sort__items">' + items.map(function (it) { return '<span class="ws-sort__item">' + art(it.art, it.label) + '<span class="ws-dot"></span></span>'; }).join('') + '</div>' +
        '<div class="ws-sort__bins">' + s.groups.map(function (g) { return '<span class="ws-bin"><span class="ws-dot"></span>' + (g.art ? art(g.art, '') : '') + '<span class="ws-bin__label">' + esc(g.label) + '</span></span>'; }).join('') + '</div></div>'];
    },
    order: function (s) {
      var shuffled = shuffle(s.items.map(function (_, i) { return i; }), s.items.length * 5 + 3);
      var words = s.items[0].text && s.items.some(function (it) { return it.text.length > 2; });
      if (words || (s.items[0].text && s.paper)) {
        return [s.paper || 'Пронумеруй слова по черзі, а потім прочитай або перепиши все разом.',
          (s.picture ? '<div class="ws-scene">' + art(s.picture, s.pictureLabel, 'ws-art--lg') + '</div>' : '') +
          '<div class="ws-row">' + shuffled.map(function (i) { return '<span class="ws-num-item"><span class="ws-box ws-box--word">' + glyph(s.items[i].text) + '</span><span class="ws-circle"></span></span>'; }).join('') + '</div>' +
          (s.paper ? '' : '<p class="ws-letters">Моє речення: <span class="ws-line ws-line--long"></span></p>')];
      }
      if (s.items[0].text) {
        return ['Впиши букви в клітинки, щоб вийшло слово.',
          (s.picture ? '<div class="ws-scene">' + art(s.picture, s.pictureLabel, 'ws-art--lg') + '</div>' : '') +
          '<div class="ws-row ws-row--tight">' + s.items.map(function () { return '<span class="ws-cell"></span>'; }).join('') + '</div>' +
          '<p class="ws-letters">Букви й склади: ' + shuffled.map(function (i) { return '<b>' + esc(s.items[i].text) + '</b>'; }).join(' · ') + '</p>'];
      }
      return ['Пронумеруй картинки по черзі: що спочатку, що потім.',
        '<div class="ws-row">' + shuffled.map(function (i) { return '<span class="ws-num-item">' + option(s.items[i]) + '<span class="ws-circle"></span></span>'; }).join('') + '</div>'];
    },
    trace: function (s) {
      return ['Обведи по пунктиру олівцем, а поруч — спробуй ще раз.',
        '<div class="ws-trace-row"><svg class="ws-trace" viewBox="0 0 300 200" role="img" aria-label="' + esc(s.label || 'Контур для обведення') + '"><path class="ws-trace__guide" d="' + s.path + '"/>' + startDot(s.path) + '</svg>' +
        '<svg class="ws-trace ws-trace--small" viewBox="0 0 300 200" aria-hidden="true"><path class="ws-trace__guide ws-trace__guide--light" d="' + s.path + '"/></svg></div>'];
    },
    grid: function (s) {
      var cols = s.cols + 2, rows = s.rows + 1, Z = 10, lines = '';
      for (var i = 0; i <= cols; i++) lines += '<path d="M' + (i * Z) + ' 0V' + (rows * Z) + '"/>';
      for (var j = 0; j <= rows; j++) lines += '<path d="M0 ' + (j * Z) + 'H' + (cols * Z) + '"/>';
      var groups = [];
      s.moves.split('').forEach(function (m) { var l = groups[groups.length - 1]; if (l && l.m === m) l.n += 1; else groups.push({ m: m, n: 1 }); });
      var sx = (s.start[0] + 1) * Z, sy = s.start[1] * Z;
      return ['Слухай дорослого й малюй лінію по клітинках від точки.',
        '<div class="ws-grid-wrap"><svg class="ws-grid" viewBox="-1 -1 ' + (cols * Z + 2) + ' ' + (rows * Z + 2) + '" role="img" aria-label="Клітинки для графічного диктанту"><g class="ws-grid__lines">' + lines + '</g><circle cx="' + sx + '" cy="' + sy + '" r="1.6"/></svg>' +
        '<ol class="ws-dict">' + groups.map(function (g) { return '<li>' + g.n + ' ' + cellsWord(g.n) + ' ' + DIRS[g.m] + '</li>'; }).join('') + '</ol></div>'];
    }
  };

  function render(root) {
    var params = new URLSearchParams(location.search);
    var p = params.get('p') || '5', num = parseInt(params.get('l') || '1', 10);
    var prog = PROGRAMS[p];
    var all = [];
    if (prog) prog.weeks.forEach(function (w) { w.lessons.forEach(function (l) { all.push({ lesson: l, week: w }); }); });
    var e = all[num - 1];
    if (!e) { root.textContent = 'Такого уроку ще немає.'; return; }
    var l = e.lesson;
    document.title = 'Аркуш · Урок ' + num + '. ' + l.title + ' — Скарбничка знань';

    var tasks = l.steps.filter(function (s) { return PAPER[s.type]; });
    var offline = l.steps.filter(function (s) { return !PAPER[s.type]; });

    var html = '<header class="ws-head"><span class="ws-brand"><img src="design-system/assets/Logos/logo-mark.svg" alt="">Скарбничка знань</span>' +
      '<span class="ws-name">Імʼя: <span class="ws-line"></span> Дата: <span class="ws-line ws-line--short"></span></span></header>' +
      '<p class="ws-meta">' + esc(prog.title) + ' · Тиждень ' + e.week.n + ' · Острів «' + esc(e.week.island) + '»</p>' +
      '<h1 class="ws-title">Урок ' + num + '. ' + esc(l.title) + '</h1>' +
      '<p class="ws-adult"><b>Для дорослого.</b> ' + esc(l.adult) + ' Читайте завдання вголос: дитина відповідає олівцем. Хваліть за старання, а не за правильні відповіді.</p>';

    tasks.forEach(function (s, i) {
      var r = PAPER[s.type](s);
      html += '<section class="ws-task sk-subj-' + s.subj + '"><div class="ws-task__head"><span class="ws-n">' + (i + 1) + '</span>' +
        '<h2 class="ws-task__title">' + esc(s.title) + '</h2><span class="ws-subj"><img src="design-system/assets/Icons/subject-' + s.subj + '.svg" alt="">' + esc(SUBJ[s.subj]) + '</span></div>' +
        '<p class="ws-do">' + esc(r[0]) + '</p>' + r[1] + '</section>';
    });

    /* Завершення аркуша: «Без аркуша» і «Мій скарб» в одному блоці, щоб урок уміщався на дві сторінки */
    html += '<section class="ws-task ws-task--offline ws-close"><div class="ws-close__main"><h2 class="ws-task__title">Без аркуша</h2><ul class="ws-offline">' +
      offline.map(function (s) { return '<li><b>' + esc(s.kind) + ': ' + esc(s.title) + (/[.!?…]$/.test(s.title) ? '' : '.') + '</b> ' + esc(s.adult) + '</li>'; }).join('') +
      (l.home ? '<li><b>До наступного уроку.</b> ' + esc(l.home) + '</li>' : '') + '</ul></div>' +
      '<div class="ws-treasure"><h2 class="ws-task__title">Мій скарб</h2>' +
      '<span class="ws-treasure__box">' + art(l.reward || 'star', 'Скарб уроку', 'ws-art--ghost') + '</span>' +
      '<p class="ws-treasure__do">Розфарбуй скарб, який ти сьогодні знайшов(ла).</p></div>' +
      '<footer class="ws-foot">Безкоштовний аркуш програми «Скарбничка знань» · урок ' + num + ' · ' + esc(prog.title.toLowerCase()) + '</footer></section>';

    root.innerHTML = html;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var root = document.getElementById('ws');
    if (root) render(root);
  });
})();
