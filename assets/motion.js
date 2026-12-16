/* Скарбничка знань: легка анімація сайту.
   Нічого не робить, якщо людина просила зменшити рух (prefers-reduced-motion).
   Без JavaScript увесь вміст показується одразу. Стилі — assets/motion.css. */
(function () {
  var root = document.documentElement;
  if (!window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  root.classList.add('motion');

  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  /* Зайчик і черепаха на першому екрані головної */
  function markHeroes() {
    var mark = window.SK_MOTION_MARK, hs = document.querySelectorAll('.heroes > svg');
    if (!mark || hs.length < 2) return;
    hs[0].outerHTML = mark(hs[0].outerHTML, 'bunny', 'hero');
    hs[1].outerHTML = mark(hs[1].outerHTML, 'turtle');
  }

  /* Поява блоків під час прокрутки */
  var REVEAL = '.sec:not(:first-child) h2, .sec:not(:first-child) .lead, .sec:not(:first-child) p, .sec:not(:first-child) ul, .sk-age, .sk-tile, .sk-faq > *, .article-card, .sk-lesson, .lx-week__title, .foot .sk-container > *';
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('m-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  function reveal(scope) {
    if (scope.closest && scope.closest('#sk-lesson')) return;
    each(scope.querySelectorAll(REVEAL), function (el) {
      if (el.classList.contains('m-reveal') || el.closest('#sk-lesson')) return;
      el.classList.add('m-reveal');
      var sibs = Array.prototype.filter.call(el.parentNode.children, function (s) { return s.classList.contains('m-reveal'); });
      el.style.setProperty('--m-i', Math.min(sibs.indexOf(el), 6));
      io.observe(el);
    });
    each(scope.querySelectorAll('.lx-chest__item'), function (el, i) { el.style.setProperty('--m-i', i); });
  }

  /* Покрокові картинки: кадри змінюються по одному */
  function slideshow(demo) {
    if (demo.getAttribute('data-m-show')) return;
    var list = demo.querySelector('.sk-steps'), steps = list ? list.children : [];
    if (steps.length < 2) return;
    demo.setAttribute('data-m-show', '1');
    demo.classList.add('m-show');
    var i = 0, timer = null, playing = true, n = steps.length;
    var bar = document.createElement('div');
    bar.className = 'm-show__bar';
    var dots = '';
    for (var k = 0; k < n; k++) dots += '<button type="button" class="m-show__dot" aria-label="Кадр ' + (k + 1) + '"></button>';
    bar.innerHTML = '<button type="button" class="m-show__btn" data-a="prev" aria-label="Попередній кадр">‹</button>' +
      '<span class="m-show__dots">' + dots + '</span>' +
      '<button type="button" class="m-show__btn" data-a="next" aria-label="Наступний кадр">›</button>' +
      '<button type="button" class="m-show__btn" data-a="play" aria-label="Пауза">❚❚</button>' +
      '<button type="button" class="m-show__btn" data-a="all">Усі кадри</button>';
    list.parentNode.insertBefore(bar, list.nextSibling);
    var dotEls = bar.querySelectorAll('.m-show__dot'), playBtn = bar.querySelector('[data-a="play"]');
    function show(j) {
      i = (j + n) % n;
      each(steps, function (s, k) {
        s.classList.toggle('is-on', k === i);
        s.classList.toggle('is-past', k < i);
        s.setAttribute('aria-hidden', k === i ? 'false' : 'true');
      });
      each(dotEls, function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    }
    function tick() { clearInterval(timer); if (playing) timer = setInterval(function () { show(i + 1); }, 2800); }
    function setPlay(p) { playing = p; playBtn.textContent = p ? '❚❚' : '▶'; playBtn.setAttribute('aria-label', p ? 'Пауза' : 'Відтворити'); tick(); }
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var a = b.getAttribute('data-a');
      if (b.classList.contains('m-show__dot')) { show(Array.prototype.indexOf.call(dotEls, b)); setPlay(false); }
      else if (a === 'prev') { show(i - 1); setPlay(false); }
      else if (a === 'next') { show(i + 1); setPlay(false); }
      else if (a === 'play') setPlay(!playing);
      else if (a === 'all') {
        clearInterval(timer); playing = false; demo.classList.remove('m-show'); bar.parentNode.removeChild(bar);
        each(steps, function (s) { s.classList.remove('is-on', 'is-past'); s.removeAttribute('aria-hidden'); });
      }
    });
    // Кадри не крутяться, поки блок не видно
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) clearInterval(timer); else tick(); }); }).observe(demo);
    show(0); tick();
  }

  /* Іскорки навколо нагороди */
  function sparkle(prize) {
    if (prize.getAttribute('data-m-spark')) return;
    prize.setAttribute('data-m-spark', '1');
    [[8, 12], [92, 18], [50, -6], [100, 70], [0, 76], [78, 100], [22, 98]].forEach(function (p, k) {
      var s = document.createElement('i');
      s.className = 'm-spark'; s.setAttribute('aria-hidden', 'true');
      s.style.setProperty('--x', p[0] + '%'); s.style.setProperty('--y', p[1] + '%');
      s.style.setProperty('--d', (1.1 + k * 0.22) + 's');
      prize.appendChild(s);
    });
  }

  /* Урок перемальовується на кожному кроці: плавна поява і смуга прогресу */
  var lastPct = null;
  function lessonRendered(lesson) {
    lesson.classList.remove('m-enter'); void lesson.offsetWidth; lesson.classList.add('m-enter');
    var fill = lesson.querySelector('.sk-progress__fill');
    if (fill) {
      var target = fill.style.width;
      if (lastPct !== null && lastPct !== target) {
        fill.style.transition = 'none'; fill.style.width = lastPct; void fill.offsetWidth;
        fill.style.transition = ''; requestAnimationFrame(function () { fill.style.width = target; });
      }
      lastPct = target;
    }
    var prize = lesson.querySelector('.lx-reward__prize');
    if (prize) sparkle(prize);
  }

  function scan(node) {
    if (node.nodeType !== 1) return;
    if (node.matches('.sk-demo')) slideshow(node);
    each(node.querySelectorAll('.sk-demo'), slideshow);
    reveal(node);
  }

  document.addEventListener('DOMContentLoaded', function () {
    markHeroes();
    reveal(document);
    var lesson = document.getElementById('sk-lesson');
    if (lesson) {
      lessonRendered(lesson); scan(lesson);
      new MutationObserver(function (muts) {
        if (muts.some(function (m) { return m.target === lesson; })) lessonRendered(lesson);
        muts.forEach(function (m) { each(m.addedNodes, scan); });
      }).observe(lesson, { childList: true, subtree: true });
    }
    var list = document.getElementById('sk-lessons');
    if (list) new MutationObserver(function () { reveal(list); }).observe(list, { childList: true, subtree: true });
  });

  addEventListener('scroll', function () { root.classList.toggle('m-scrolled', window.scrollY > 8); }, { passive: true });
})();
