/* Скарбничка знань: бібліотека ілюстрацій для вправ.
   М'який 3D: градієнт зі світлом зверху ліворуч, м'яка тінь знизу, без тексту в картинках.
   Це тимчасові заглушки за правилами дизайн-системи; фінальні ілюстрації замінять їх за тими самими ключами.
   Кожна функція повертає <svg> 80×80 з унікальними id градієнтів. */
(function () {
  'use strict';
  var n = 0;
  function uid() { n += 1; return 'ska' + n; }
  function rg(id, c1, c2) {
    return '<radialGradient id="' + id + '" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient>';
  }
  function lg(id, c1, c2) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>';
  }
  function shadow(rx) { return '<ellipse cx="40" cy="74" rx="' + (rx || 22) + '" ry="4" fill="#1E2B38" opacity=".12"/>'; }
  function svg(defs, body, vb) {
    return '<svg viewBox="' + (vb || '0 0 80 80') + '" aria-hidden="true" focusable="false"><defs>' + defs + '</defs>' + body + '</svg>';
  }
  var INK = '#1E2B38';
  var SKIN = ['#FFE2C6', '#F2B98E'];

  var COLORS = {
    red: ['#FF8F9A', '#C92C3C'], blue: ['#6F9BFF', '#2B5FD0'], yellow: ['#FFE07A', '#F0A000'],
    green: ['#8FE0A8', '#209151'], orange: ['#FFB870', '#E0700A'], purple: ['#B79BFF', '#5A32B8'], pink: ['#FF9CCB', '#D63A94']
  };
  function col(c) { return COLORS[c] || COLORS.red; }

  var A = {};

  A.ball = function (c) {
    var g = uid(), k = col(c || 'red');
    return svg(rg(g, k[0], k[1]), shadow() + '<circle cx="40" cy="38" r="30" fill="url(#' + g + ')"/><path d="M22 30a20 20 0 0 1 14-14" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".45"/>');
  };
  A.cube = function (c) {
    var g = uid(), k = col(c || 'blue');
    return svg(lg(g, k[0], k[1]), shadow() + '<rect x="12" y="12" width="56" height="56" rx="16" fill="url(#' + g + ')"/><rect x="20" y="18" width="24" height="7" rx="3.5" fill="#fff" opacity=".4"/>');
  };
  A.circle = function (c) { return A.ball(c || 'red'); };
  A.square = function (c) { return A.cube(c || 'blue'); };
  A.triangle = function (c) {
    var g = uid(), k = col(c || 'yellow');
    return svg(lg(g, k[0], k[1]), shadow() + '<path d="M40 10Q44 10 46.5 14.5L70 58Q72 66 64 66H16Q8 66 10 58L33.5 14.5Q36 10 40 10Z" fill="url(#' + g + ')"/><path d="M34 24L26 40" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".4"/>');
  };
  A.star = function () {
    var g = uid();
    return svg(lg(g, '#FFD25A', '#F0A000'), shadow() + '<path d="M40 8L49.5 27.5L71 30.5L55.4 45.5L59.1 66.9L40 56.8L20.9 66.9L24.6 45.5L9 30.5L30.5 27.5Z" fill="url(#' + g + ')" stroke="#F0A000" stroke-width="6" stroke-linejoin="round"/>');
  };
  A.apple = function (c) {
    var g = uid(), k = c === 'green' ? ['#B8EE8A', '#4FA52C'] : ['#FF8F8F', '#C92C3C'];
    return svg(rg(g, k[0], k[1]), shadow(20) + '<path d="M40 24C30 16 12 20 12 40C12 58 26 70 34 70C37 70 38 68 40 68S43 70 46 70C54 70 68 58 68 40C68 20 50 16 40 24Z" fill="url(#' + g + ')"/><path d="M40 24C40 18 42 12 46 9" stroke="#7A4A1E" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M46 16C52 8 62 10 64 12C60 18 52 20 46 16Z" fill="#3FA55B"/><path d="M22 34a12 12 0 0 1 8-8" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".45"/>');
  };
  A.pear = function () {
    var g = uid();
    return svg(rg(g, '#F3F59A', '#B9B520'), shadow(18) + '<path d="M40 14C33 14 31 22 31 30C31 36 18 42 18 54C18 66 28 71 40 71S62 66 62 54C62 42 49 36 49 30C49 22 47 14 40 14Z" fill="url(#' + g + ')"/><path d="M40 14V7" stroke="#7A4A1E" stroke-width="4" stroke-linecap="round"/><path d="M41 11C46 4 54 6 56 8C52 13 46 14 41 11Z" fill="#3FA55B"/>');
  };
  A.orange = function () {
    var g = uid();
    return svg(rg(g, '#FFC27A', '#E0700A'), shadow() + '<circle cx="40" cy="40" r="28" fill="url(#' + g + ')"/><path d="M40 13C44 6 52 6 56 8C52 13 46 15 40 13Z" fill="#3FA55B"/><circle cx="30" cy="30" r="2" fill="#fff" opacity=".5"/><circle cx="48" cy="46" r="1.6" fill="#B85A00" opacity=".4"/><circle cx="34" cy="52" r="1.6" fill="#B85A00" opacity=".4"/>');
  };
  A.carrot = function () {
    var g = uid();
    return svg(lg(g, '#FFB870', '#E0700A'), shadow(14) + '<path d="M28 24Q40 18 52 24L42 70Q40 74 38 70Z" fill="url(#' + g + ')"/><path d="M33 36H41M36 48H44M37 58H42" stroke="#B85A00" stroke-width="2.5" stroke-linecap="round" opacity=".5"/><path d="M40 22C36 12 30 8 26 8M40 22C40 12 42 6 46 4M40 22C46 14 52 12 56 13" stroke="#3FA55B" stroke-width="5" stroke-linecap="round" fill="none"/>');
  };
  A.mushroom = function () {
    var g = uid(), s = uid();
    return svg(rg(g, '#FF8F8F', '#C92C3C') + lg(s, '#FFFFFF', '#E9DEC9'), shadow(18) + '<path d="M31 42H49L52 66Q52 70 48 70H32Q28 70 28 66Z" fill="url(#' + s + ')"/><path d="M10 44C10 24 24 12 40 12S70 24 70 44Q70 48 66 48H14Q10 48 10 44Z" fill="url(#' + g + ')"/><circle cx="28" cy="30" r="5" fill="#fff"/><circle cx="48" cy="24" r="4" fill="#fff"/><circle cx="56" cy="38" r="4.5" fill="#fff"/><circle cx="38" cy="40" r="3.5" fill="#fff"/>');
  };
  A.sun = function () {
    var g = uid(), rays = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4, x1 = 40 + Math.cos(a) * 28, y1 = 38 + Math.sin(a) * 28, x2 = 40 + Math.cos(a) * 36, y2 = 38 + Math.sin(a) * 36;
      rays += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="#F5A800" stroke-width="6" stroke-linecap="round"/>';
    }
    return svg(rg(g, '#FFE68A', '#F5A800'), rays + '<circle cx="40" cy="38" r="21" fill="url(#' + g + ')"/>');
  };
  A.moon = function () {
    var g = uid();
    return svg(rg(g, '#FFF1B8', '#E9B730'), '<path d="M50 10A30 30 0 1 0 70 52A24 24 0 1 1 50 10Z" fill="url(#' + g + ')"/><circle cx="20" cy="18" r="2.5" fill="#F5C842"/><circle cx="66" cy="20" r="2" fill="#F5C842"/>');
  };
  A.leaf = function () {
    var g = uid();
    return svg(lg(g, '#8FE0A8', '#209151'), shadow(18) + '<path d="M16 64C12 36 30 14 66 12C68 44 48 66 16 64Z" fill="url(#' + g + ')"/><path d="M18 62C30 48 44 34 60 18" stroke="#E0F4E8" stroke-width="3" stroke-linecap="round" fill="none"/>');
  };
  A.feather = function () {
    var g = uid();
    return svg(lg(g, '#DDF1FB', '#7FBFE0'), shadow(16) + '<path d="M60 10C36 12 20 32 22 58L28 52C40 52 58 36 60 10Z" fill="url(#' + g + ')"/><path d="M58 13C46 26 32 44 16 70" stroke="#0D5C8A" stroke-width="3" stroke-linecap="round" fill="none"/>');
  };
  A.drum = function () {
    var g = uid(), t = uid();
    return svg(lg(g, '#FF8F9A', '#B8222F') + rg(t, '#FFFFFF', '#E9DEC9'), shadow(26) + '<path d="M14 34V58Q14 68 40 68T66 58V34Z" fill="url(#' + g + ')"/><path d="M14 40L27 64M27 40L40 66M40 40L53 64M53 40L66 60" stroke="#FFE07A" stroke-width="3" stroke-linecap="round" opacity=".9"/><ellipse cx="40" cy="34" rx="26" ry="9" fill="url(#' + t + ')"/><path d="M28 6L40 30M58 8L44 30" stroke="#A0632B" stroke-width="4" stroke-linecap="round"/><circle cx="28" cy="6" r="4" fill="#E9B730"/><circle cx="58" cy="8" r="4" fill="#E9B730"/>');
  };
  A.car = function () {
    var g = uid();
    return svg(lg(g, '#6F9BFF', '#2B5FD0'), shadow(28) + '<path d="M10 52V42Q10 36 16 35L24 22Q26 18 32 18H50Q55 18 58 22L64 34Q70 35 70 42V52Q70 56 66 56H14Q10 56 10 52Z" fill="url(#' + g + ')"/><path d="M28 24H38V34H22ZM43 24H52L57 34H43Z" fill="#DDF1FB"/><circle cx="24" cy="57" r="8" fill="' + INK + '"/><circle cx="24" cy="57" r="3" fill="#B7C0C8"/><circle cx="56" cy="57" r="8" fill="' + INK + '"/><circle cx="56" cy="57" r="3" fill="#B7C0C8"/>');
  };
  A.cat = function () {
    var g = uid();
    return svg(rg(g, '#FFD9A8', '#E8964A'), shadow() + '<path d="M16 34L18 10L34 22ZM64 34L62 10L46 22Z" fill="#E8964A"/><path d="M21 28L22 16L30 23ZM59 28L58 16L50 23Z" fill="#F6B8C4"/><ellipse cx="40" cy="42" rx="28" ry="26" fill="url(#' + g + ')"/><circle cx="30" cy="38" r="4" fill="' + INK + '"/><circle cx="50" cy="38" r="4" fill="' + INK + '"/><circle cx="31.3" cy="36.6" r="1.3" fill="#fff"/><circle cx="51.3" cy="36.6" r="1.3" fill="#fff"/><path d="M37 47H43L40 50Z" fill="#E98FA2"/><path d="M34 53Q40 57 46 53" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M8 44L24 46M8 52L24 50M72 44L56 46M72 52L56 50" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>');
  };
  A.dog = function () {
    var g = uid();
    return svg(rg(g, '#F1E1C6', '#C9A774'), shadow() + '<ellipse cx="40" cy="42" rx="26" ry="26" fill="url(#' + g + ')"/><path d="M16 20Q8 30 12 50Q18 54 22 46L24 24Z" fill="#8A5A2B"/><path d="M64 20Q72 30 68 50Q62 54 58 46L56 24Z" fill="#8A5A2B"/><circle cx="31" cy="38" r="4" fill="' + INK + '"/><circle cx="49" cy="38" r="4" fill="' + INK + '"/><circle cx="32.3" cy="36.6" r="1.3" fill="#fff"/><circle cx="50.3" cy="36.6" r="1.3" fill="#fff"/><ellipse cx="40" cy="50" rx="10" ry="8" fill="#FFF6E8"/><ellipse cx="40" cy="47" rx="4.5" ry="3.4" fill="' + INK + '"/><path d="M35 54Q40 58 45 54" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" fill="none"/>');
  };
  A.bird = function () {
    var g = uid();
    return svg(rg(g, '#8FD3F5', '#0C89C0'), shadow(18) + '<ellipse cx="38" cy="44" rx="24" ry="22" fill="url(#' + g + ')"/><path d="M30 44Q38 60 52 46Q42 48 30 44Z" fill="#0D5C8A" opacity=".55"/><path d="M60 36L72 40L60 44Z" fill="#F5A800"/><circle cx="50" cy="34" r="3.6" fill="' + INK + '"/><circle cx="51" cy="33" r="1.1" fill="#fff"/><path d="M30 66V72M40 66V72" stroke="#F5A800" stroke-width="3" stroke-linecap="round"/>');
  };
  A.fish = function () {
    var g = uid();
    return svg(lg(g, '#FFB870', '#E0700A'), shadow(24) + '<path d="M58 40L74 26V54Z" fill="#E0700A"/><ellipse cx="36" cy="40" rx="26" ry="18" fill="url(#' + g + ')"/><path d="M30 26Q36 40 30 54" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/><circle cx="20" cy="36" r="3.6" fill="' + INK + '"/><circle cx="21" cy="35" r="1.1" fill="#fff"/>');
  };
  A.house = function () {
    var g = uid(), r = uid();
    return svg(lg(g, '#FFF6E8', '#F3E6C4') + lg(r, '#FF8F8F', '#B8222F'), shadow(28) + '<rect x="16" y="34" width="48" height="36" rx="6" fill="url(#' + g + ')"/><path d="M8 38L40 10L72 38Q74 42 70 42H10Q6 42 8 38Z" fill="url(#' + r + ')"/><rect x="34" y="50" width="13" height="20" rx="5" fill="#A0632B"/><rect x="21" y="46" width="10" height="10" rx="3" fill="#8FD3F5"/><rect x="51" y="46" width="10" height="10" rx="3" fill="#8FD3F5"/>');
  };
  A.window = function () {
    var g = uid();
    return svg(lg(g, '#DDF1FB', '#8FD3F5'), shadow(24) + '<rect x="12" y="10" width="56" height="56" rx="12" fill="#FFF6E8" stroke="#A0632B" stroke-width="5"/><rect x="18" y="16" width="44" height="44" rx="7" fill="url(#' + g + ')"/><path d="M40 16V60M18 38H62" stroke="#A0632B" stroke-width="5"/>');
  };
  A.book = function () {
    var g = uid();
    return svg(lg(g, '#B79BFF', '#5A32B8'), shadow(24) + '<rect x="14" y="10" width="52" height="58" rx="10" fill="url(#' + g + ')"/><rect x="20" y="58" width="44" height="8" rx="3" fill="#FFF6E8"/><rect x="26" y="20" width="30" height="8" rx="4" fill="#fff" opacity=".45"/>');
  };
  A.plate = function () {
    var g = uid();
    return svg(rg(g, '#FFFFFF', '#DDD3BD'), shadow(28) + '<circle cx="40" cy="40" r="30" fill="url(#' + g + ')"/><circle cx="40" cy="40" r="19" fill="none" stroke="#DDD3BD" stroke-width="3"/>');
  };
  A.coin = function () {
    var g = uid();
    return svg(rg(g, '#FFE68A', '#E09A00'), shadow() + '<circle cx="40" cy="40" r="28" fill="url(#' + g + ')"/><circle cx="40" cy="40" r="19" fill="none" stroke="#B06F00" stroke-width="3" opacity=".5"/><path d="M40 28L43.5 36L52 36.6L45.5 42L47.6 50.4L40 46L32.4 50.4L34.5 42L28 36.6L36.5 36Z" fill="#B06F00" opacity=".45"/>');
  };
  A.gem = function () {
    var g = uid();
    return svg(lg(g, '#B9F0F2', '#0B8A8F'), shadow(20) + '<path d="M22 14H58L72 32L40 70L8 32Z" fill="url(#' + g + ')"/><path d="M8 32H72M22 14L30 32L40 70M58 14L50 32L40 70M30 32L40 14L50 32" stroke="#fff" stroke-width="2" stroke-linejoin="round" fill="none" opacity=".55"/>');
  };
  A.chest = function () {
    var g = uid(), l = uid();
    return svg(lg(g, '#C98A4B', '#7A4A1E') + lg(l, '#D99A5B', '#8A5A2B'), shadow(30) + '<rect x="10" y="36" width="60" height="32" rx="7" fill="url(#' + g + ')"/><path d="M10 38Q10 16 40 16T70 38Z" fill="url(#' + l + ')"/><path d="M10 38H70" stroke="#FFB81F" stroke-width="5"/><rect x="34" y="34" width="12" height="16" rx="4" fill="#FFB81F"/><circle cx="40" cy="42" r="2.4" fill="#7A4A1E"/><path d="M20 38V66M60 38V66" stroke="#FFB81F" stroke-width="4" opacity=".8"/>');
  };
  A.pineapple = function () {
    var g = uid();
    return svg(lg(g, '#FFE07A', '#E09A00'), shadow(18) + '<path d="M40 24C36 12 30 8 26 8C30 14 32 20 34 26M40 24C40 12 42 6 46 3C46 10 44 18 44 26M42 26C48 14 56 12 60 12C56 18 50 22 46 28" fill="none" stroke="#3FA55B" stroke-width="6" stroke-linecap="round"/><ellipse cx="40" cy="50" rx="20" ry="22" fill="url(#' + g + ')"/><path d="M26 38L50 66M34 32L58 58M22 50L40 72M54 36L30 66M46 30L24 58M58 50L44 70" stroke="#B06F00" stroke-width="2" opacity=".5"/>');
  };
  A.glasses = function () {
    return svg('', shadow(28) + '<path d="M8 34Q8 26 2 24M72 34Q72 26 78 24" stroke="' + INK + '" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="23" cy="42" r="15" fill="#DDF1FB" stroke="#2B5FD0" stroke-width="6"/><circle cx="57" cy="42" r="15" fill="#DDF1FB" stroke="#2B5FD0" stroke-width="6"/><path d="M38 40Q40 36 42 40" stroke="#2B5FD0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M16 36a9 9 0 0 1 6-4M50 36a9 9 0 0 1 6-4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>');
  };
  A.toothbrush = function () {
    var g = uid();
    return svg(lg(g, '#8FE0A8', '#209151'), shadow(26) + '<rect x="6" y="44" width="56" height="12" rx="6" fill="url(#' + g + ')" transform="rotate(-20 34 50)"/><g transform="rotate(-20 34 50)"><rect x="50" y="30" width="20" height="14" rx="4" fill="#FFFFFF" stroke="#8FD3F5" stroke-width="3"/><path d="M54 30V44M60 30V44M66 30V44" stroke="#8FD3F5" stroke-width="2"/></g>');
  };
  A.bowl = function () {
    var g = uid();
    return svg(lg(g, '#FF9CCB', '#D63A94'), shadow(26) + '<path d="M28 14Q24 20 28 26M40 10Q36 18 40 26M52 14Q48 20 52 26" stroke="#B7C0C8" stroke-width="3.5" stroke-linecap="round" fill="none"/><ellipse cx="40" cy="38" rx="30" ry="7" fill="#FFF1B8"/><path d="M10 38H70Q70 66 40 66T10 38Z" fill="url(#' + g + ')"/><path d="M62 30L74 8" stroke="#B7C0C8" stroke-width="5" stroke-linecap="round"/>');
  };
  A.pencil = function () {
    var g = uid();
    return svg(lg(g, '#FFE07A', '#F0A000'), shadow(26) + '<g transform="rotate(-35 40 40)"><rect x="8" y="32" width="48" height="16" rx="4" fill="url(#' + g + ')"/><rect x="4" y="32" width="10" height="16" rx="4" fill="#FF9CCB"/><path d="M56 32L72 40L56 48Z" fill="#F3E6C4"/><path d="M66 37L72 40L66 43Z" fill="' + INK + '"/></g>');
  };
  A.bed = function () {
    var g = uid();
    return svg(lg(g, '#6F9BFF', '#2B5FD0'), shadow(30) + '<rect x="8" y="22" width="8" height="46" rx="4" fill="#A0632B"/><rect x="64" y="38" width="8" height="30" rx="4" fill="#A0632B"/><rect x="12" y="42" width="56" height="18" rx="6" fill="url(#' + g + ')"/><ellipse cx="26" cy="38" rx="10" ry="6" fill="#FFFFFF"/>');
  };
  A.heart = function () {
    var g = uid();
    return svg(rg(g, '#FF9CCB', '#D63A94'), shadow(18) + '<path d="M40 68C14 50 8 38 8 28C8 18 16 10 26 10C32 10 37 14 40 19C43 14 48 10 54 10C64 10 72 18 72 28C72 38 66 50 40 68Z" fill="url(#' + g + ')"/><path d="M18 24a8 8 0 0 1 6-6" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>');
  };

  A.tomato = function () {
    var g = uid();
    return svg(rg(g, '#FF8F8F', '#C92C3C'), shadow() + '<ellipse cx="40" cy="44" rx="28" ry="24" fill="url(#' + g + ')"/><path d="M40 22L34 14M40 22L46 14M40 22L28 22M40 22L52 22M40 22V12" stroke="#3FA55B" stroke-width="5" stroke-linecap="round"/><path d="M22 38a12 12 0 0 1 8-8" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".45"/>');
  };
  A.cucumber = function () {
    var g = uid();
    return svg(lg(g, '#8FE0A8', '#1B6034'), shadow(26) + '<rect x="8" y="30" width="64" height="22" rx="11" fill="url(#' + g + ')" transform="rotate(-18 40 41)"/><g fill="#E0F4E8" opacity=".8"><circle cx="24" cy="44" r="1.8"/><circle cx="36" cy="38" r="1.8"/><circle cx="48" cy="36" r="1.8"/><circle cx="58" cy="30" r="1.8"/><circle cx="30" cy="48" r="1.8"/><circle cx="46" cy="44" r="1.8"/></g>');
  };
  A.umbrella = function () {
    var g = uid();
    return svg(lg(g, '#6F9BFF', '#2B5FD0'), '<path d="M40 38V64Q40 70 34 70Q28 70 28 64" stroke="#A0632B" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M6 40Q8 10 40 10T74 40Q66 34 57 40Q48 34 40 40Q32 34 23 40Q14 34 6 40Z" fill="url(#' + g + ')"/><path d="M16 72L18 66M62 60L64 54M70 74L72 68" stroke="#0C89C0" stroke-width="3" stroke-linecap="round"/>');
  };
  A.snowflake = function () {
    var b = '';
    for (var i = 0; i < 6; i++) {
      b += '<g transform="rotate(' + (i * 60) + ' 40 40)"><path d="M40 40V10M40 18L33 12M40 18L47 12M40 28L34 23M40 28L46 23" stroke="#0C89C0" stroke-width="4" stroke-linecap="round"/></g>';
    }
    return svg('', b + '<circle cx="40" cy="40" r="5" fill="#8FD3F5"/>');
  };
  A.flower = function () {
    var g = uid(), petals = '';
    for (var i = 0; i < 6; i++) { petals += '<ellipse cx="40" cy="18" rx="8" ry="12" fill="url(#' + g + ')" transform="rotate(' + (i * 60) + ' 40 30)"/>'; }
    return svg(rg(g, '#FFB3D6', '#D63A94'), shadow(16) + '<path d="M40 40V70" stroke="#3FA55B" stroke-width="5" stroke-linecap="round"/><path d="M40 60C32 52 24 54 20 56C26 62 34 62 40 60Z" fill="#3FA55B"/>' + petals + '<circle cx="40" cy="30" r="8" fill="#FFD25A"/>');
  };
  A.candle = function () {
    var g = uid(), f = uid();
    return svg(lg(g, '#FFFFFF', '#E9DEC9') + rg(f, '#FFF1B8', '#F5A800'), shadow(16) + '<rect x="28" y="32" width="24" height="38" rx="6" fill="url(#' + g + ')"/><path d="M40 32V26" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/><path d="M40 6C46 14 48 20 40 26C32 20 34 14 40 6Z" fill="url(#' + f + ')"/>');
  };

  /* Тварини */
  A.cow = function () {
    var g = uid();
    return svg(rg(g, '#FFFFFF', '#DCCFBD'), shadow() + '<path d="M14 26Q6 22 8 16Q16 18 20 24ZM66 26Q74 22 72 16Q64 18 60 24Z" fill="#DCCFBD"/><path d="M24 20Q22 10 26 8M56 20Q58 10 54 8" stroke="#C9A774" stroke-width="5" stroke-linecap="round"/><ellipse cx="40" cy="38" rx="24" ry="24" fill="url(#' + g + ')"/><path d="M22 28Q28 20 36 26Q30 36 22 34Z" fill="#5A4636"/><ellipse cx="40" cy="54" rx="16" ry="11" fill="#F6B8C4"/><circle cx="34" cy="54" r="2.4" fill="#B5576A"/><circle cx="46" cy="54" r="2.4" fill="#B5576A"/><circle cx="31" cy="38" r="3.8" fill="' + INK + '"/><circle cx="49" cy="38" r="3.8" fill="' + INK + '"/><circle cx="32.2" cy="36.8" r="1.2" fill="#fff"/><circle cx="50.2" cy="36.8" r="1.2" fill="#fff"/>');
  };
  A.hedgehog = function () {
    var g = uid(), sp = '';
    for (var i = 0; i < 9; i++) { var a = Math.PI * (0.95 + i * 0.13); sp += '<path d="M' + (38 + Math.cos(a) * 22).toFixed(1) + ' ' + (46 + Math.sin(a) * 20).toFixed(1) + 'L' + (38 + Math.cos(a) * 34).toFixed(1) + ' ' + (46 + Math.sin(a) * 31).toFixed(1) + '" stroke="#5A4636" stroke-width="5" stroke-linecap="round"/>'; }
    return svg(lg(g, '#A07850', '#5A4636'), shadow(26) + sp + '<ellipse cx="38" cy="48" rx="26" ry="20" fill="url(#' + g + ')"/><path d="M50 40Q70 44 72 54Q64 62 50 60Z" fill="#F1E1C6"/><circle cx="72" cy="54" r="3.4" fill="' + INK + '"/><circle cx="58" cy="48" r="3" fill="' + INK + '"/><circle cx="59" cy="47" r="1" fill="#fff"/><path d="M30 66V70M44 66V70" stroke="#5A4636" stroke-width="4" stroke-linecap="round"/>');
  };
  A.fox = function () {
    var g = uid();
    return svg(lg(g, '#FFB870', '#E0700A'), shadow() + '<path d="M12 12L18 40L34 26ZM68 12L62 40L46 26Z" fill="#E0700A"/><path d="M17 18L21 34L29 27ZM63 18L59 34L51 27Z" fill="' + INK + '" opacity=".6"/><path d="M12 30Q40 20 68 30Q66 54 40 70Q14 54 12 30Z" fill="url(#' + g + ')"/><path d="M22 46Q30 52 40 70Q50 52 58 46Q50 50 40 50Q30 50 22 46Z" fill="#FFF6E8"/><circle cx="30" cy="40" r="3.6" fill="' + INK + '"/><circle cx="50" cy="40" r="3.6" fill="' + INK + '"/><circle cx="31" cy="39" r="1.1" fill="#fff"/><circle cx="51" cy="39" r="1.1" fill="#fff"/><ellipse cx="40" cy="64" rx="4" ry="3" fill="' + INK + '"/>');
  };
  A.bear = function () {
    var g = uid();
    return svg(rg(g, '#C98A4B', '#7A4A1E'), shadow() + '<circle cx="18" cy="20" r="10" fill="#7A4A1E"/><circle cx="62" cy="20" r="10" fill="#7A4A1E"/><circle cx="18" cy="20" r="5" fill="#D99A5B"/><circle cx="62" cy="20" r="5" fill="#D99A5B"/><circle cx="40" cy="42" r="28" fill="url(#' + g + ')"/><ellipse cx="40" cy="52" rx="12" ry="9" fill="#F1E1C6"/><ellipse cx="40" cy="48" rx="5" ry="3.6" fill="' + INK + '"/><path d="M35 55Q40 59 45 55" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" fill="none"/><circle cx="30" cy="38" r="3.8" fill="' + INK + '"/><circle cx="50" cy="38" r="3.8" fill="' + INK + '"/><circle cx="31.2" cy="36.8" r="1.2" fill="#fff"/><circle cx="51.2" cy="36.8" r="1.2" fill="#fff"/>');
  };
  A.penguin = function () {
    var g = uid();
    return svg(lg(g, '#4A5A6A', '#1E2B38'), shadow(20) + '<ellipse cx="40" cy="42" rx="22" ry="30" fill="url(#' + g + ')"/><ellipse cx="40" cy="48" rx="15" ry="22" fill="#FFFFFF"/><circle cx="33" cy="28" r="3.4" fill="#fff"/><circle cx="47" cy="28" r="3.4" fill="#fff"/><circle cx="33.6" cy="28.4" r="1.8" fill="' + INK + '"/><circle cx="46.4" cy="28.4" r="1.8" fill="' + INK + '"/><path d="M35 35L45 35L40 41Z" fill="#F5A800"/><path d="M30 71H38M42 71H50" stroke="#F5A800" stroke-width="4" stroke-linecap="round"/><path d="M18 40Q10 52 16 60M62 40Q70 52 64 60" stroke="#1E2B38" stroke-width="7" stroke-linecap="round" fill="none"/>');
  };
  A.elephant = function () {
    var g = uid();
    return svg(rg(g, '#C9D3DD', '#7B8A99'), shadow(28) + '<ellipse cx="16" cy="36" rx="13" ry="17" fill="#9AA8B6"/><ellipse cx="64" cy="36" rx="13" ry="17" fill="#9AA8B6"/><circle cx="40" cy="36" r="22" fill="url(#' + g + ')"/><path d="M40 44Q40 62 32 66Q30 70 34 70Q46 66 46 46Z" fill="#9AA8B6"/><circle cx="31" cy="32" r="3.4" fill="' + INK + '"/><circle cx="49" cy="32" r="3.4" fill="' + INK + '"/><circle cx="32" cy="31" r="1.1" fill="#fff"/><circle cx="50" cy="31" r="1.1" fill="#fff"/><circle cx="26" cy="42" r="4" fill="#F6B8C4" opacity=".6"/><circle cx="54" cy="42" r="4" fill="#F6B8C4" opacity=".6"/>');
  };
  A.butterfly = function () {
    var g = uid(), h = uid();
    return svg(rg(g, '#FFB3D6', '#D63A94') + rg(h, '#FFE07A', '#F0A000'), shadow(18) + '<ellipse cx="24" cy="28" rx="16" ry="18" fill="url(#' + g + ')"/><ellipse cx="56" cy="28" rx="16" ry="18" fill="url(#' + g + ')"/><ellipse cx="26" cy="54" rx="12" ry="12" fill="url(#' + h + ')"/><ellipse cx="54" cy="54" rx="12" ry="12" fill="url(#' + h + ')"/><circle cx="22" cy="26" r="4" fill="#fff" opacity=".6"/><circle cx="58" cy="26" r="4" fill="#fff" opacity=".6"/><rect x="36" y="20" width="8" height="46" rx="4" fill="' + INK + '"/><path d="M38 20Q32 10 28 8M42 20Q48 10 52 8" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" fill="none"/>');
  };
  /* Природа й сезони */
  A.tree = function () {
    var g = uid();
    return svg(rg(g, '#8FE0A8', '#209151'), shadow(24) + '<rect x="35" y="46" width="10" height="24" rx="4" fill="#A0632B"/><circle cx="40" cy="30" r="20" fill="url(#' + g + ')"/><circle cx="24" cy="42" r="13" fill="url(#' + g + ')"/><circle cx="56" cy="42" r="13" fill="url(#' + g + ')"/><circle cx="32" cy="24" r="4" fill="#fff" opacity=".35"/>');
  };
  A.fir = function () {
    var g = uid();
    return svg(lg(g, '#58C081', '#1B6034'), shadow(22) + '<rect x="36" y="58" width="8" height="12" rx="3" fill="#A0632B"/><path d="M40 6L56 30H48L62 46H52L68 62H12L28 46H18L32 30H24Z" fill="url(#' + g + ')" stroke-linejoin="round"/><circle cx="34" cy="40" r="3" fill="#FF8F9A"/><circle cx="48" cy="52" r="3" fill="#FFE07A"/><circle cx="30" cy="56" r="3" fill="#6F9BFF"/><path d="M40 2L42 7L47 7L43 10L45 15L40 12L35 15L37 10L33 7L38 7Z" fill="#FFD25A"/>');
  };
  A.sprout = function () {
    var g = uid();
    return svg(lg(g, '#C98A4B', '#7A4A1E'), shadow(24) + '<path d="M40 54V28" stroke="#3FA55B" stroke-width="5" stroke-linecap="round"/><path d="M40 36C30 24 18 26 14 28C20 40 32 40 40 36Z" fill="#58C081"/><path d="M40 30C48 16 60 16 66 18C62 32 50 34 40 30Z" fill="#8FE0A8"/><path d="M16 56Q40 46 64 56V64Q64 70 58 70H22Q16 70 16 64Z" fill="url(#' + g + ')"/>');
  };
  A.snowman = function () {
    var g = uid();
    return svg(rg(g, '#FFFFFF', '#C8DCEB'), shadow(22) + '<circle cx="40" cy="54" r="18" fill="url(#' + g + ')"/><circle cx="40" cy="28" r="13" fill="url(#' + g + ')"/><rect x="29" y="10" width="22" height="8" rx="2" fill="#2B5FD0"/><rect x="25" y="16" width="30" height="4" rx="2" fill="#2B5FD0"/><circle cx="35" cy="26" r="2.2" fill="' + INK + '"/><circle cx="45" cy="26" r="2.2" fill="' + INK + '"/><path d="M40 30L50 33L40 34Z" fill="#E0700A"/><path d="M28 40Q40 46 52 40" stroke="#C92C3C" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="40" cy="50" r="2.4" fill="' + INK + '"/><circle cx="40" cy="60" r="2.4" fill="' + INK + '"/>');
  };
  A.mitten = function () {
    var g = uid();
    return svg(lg(g, '#FF8F9A', '#C92C3C'), shadow(20) + '<path d="M26 58V26Q26 12 40 12Q54 12 54 26V58Z" fill="url(#' + g + ')"/><path d="M26 40Q14 38 14 28Q18 22 26 28Z" fill="url(#' + g + ')"/><rect x="22" y="56" width="36" height="14" rx="5" fill="#FFF6E8"/><path d="M32 26L36 30L40 26L44 30L48 26" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".7"/>');
  };
  A.gift = function () {
    var g = uid();
    return svg(lg(g, '#B79BFF', '#5A32B8'), shadow(26) + '<rect x="14" y="32" width="52" height="38" rx="7" fill="url(#' + g + ')"/><rect x="10" y="24" width="60" height="12" rx="5" fill="#8A66E0"/><rect x="35" y="24" width="10" height="46" fill="#FFD25A"/><path d="M40 24C30 10 18 14 22 22Q28 26 40 24ZM40 24C50 10 62 14 58 22Q52 26 40 24Z" fill="#FFD25A"/>');
  };
  /* Місто, школа, здоровʼя */
  A.trafficlight = function (c) {
    var on = c || 'red';
    function lamp(y, name, k) { return '<circle cx="40" cy="' + y + '" r="8" fill="' + (on === name ? k : '#3A4652') + '"/>'; }
    return svg('', shadow(14) + '<rect x="37" y="58" width="6" height="14" rx="2" fill="#5A6672"/><rect x="26" y="6" width="28" height="56" rx="10" fill="#1E2B38"/>' + lamp(18, 'red', '#FF4D5E') + lamp(34, 'yellow', '#FFD25A') + lamp(50, 'green', '#3FD17A'));
  };
  A.bus = function () {
    var g = uid();
    return svg(lg(g, '#FFE07A', '#F0A000'), shadow(30) + '<rect x="8" y="16" width="64" height="42" rx="9" fill="url(#' + g + ')"/><rect x="14" y="22" width="14" height="14" rx="3" fill="#DDF1FB"/><rect x="32" y="22" width="14" height="14" rx="3" fill="#DDF1FB"/><rect x="50" y="22" width="16" height="14" rx="3" fill="#DDF1FB"/><path d="M8 44H72" stroke="#B06F00" stroke-width="2" opacity=".5"/><circle cx="22" cy="60" r="7" fill="' + INK + '"/><circle cx="22" cy="60" r="2.6" fill="#B7C0C8"/><circle cx="58" cy="60" r="7" fill="' + INK + '"/><circle cx="58" cy="60" r="2.6" fill="#B7C0C8"/>');
  };
  A.phone = function () {
    var g = uid();
    return svg(lg(g, '#6F9BFF', '#2B5FD0'), shadow(16) + '<rect x="24" y="8" width="32" height="62" rx="8" fill="url(#' + g + ')"/><rect x="28" y="16" width="24" height="40" rx="3" fill="#DDF1FB"/><circle cx="40" cy="63" r="3" fill="#DDF1FB"/><path d="M34 30Q34 24 38 24L40 28L38 30Q38 36 44 40L46 38L50 40Q50 44 44 44Q34 40 34 30Z" fill="#3FA55B"/>');
  };
  A.medkit = function () {
    var g = uid();
    return svg(lg(g, '#FFFFFF', '#E9DEC9'), shadow(26) + '<path d="M30 22V16Q30 12 34 12H46Q50 12 50 16V22" stroke="#C92C3C" stroke-width="5" fill="none"/><rect x="10" y="22" width="60" height="46" rx="9" fill="url(#' + g + ')" stroke="#C92C3C" stroke-width="3"/><path d="M40 34V56M29 45H51" stroke="#C92C3C" stroke-width="8" stroke-linecap="round"/>');
  };
  A.soap = function () {
    var g = uid();
    return svg(lg(g, '#FF9CCB', '#D63A94'), shadow(24) + '<rect x="12" y="38" width="56" height="28" rx="12" fill="url(#' + g + ')"/><rect x="20" y="44" width="26" height="6" rx="3" fill="#fff" opacity=".45"/><circle cx="30" cy="24" r="9" fill="#DDF1FB" stroke="#8FD3F5" stroke-width="2"/><circle cx="50" cy="18" r="6" fill="#DDF1FB" stroke="#8FD3F5" stroke-width="2"/><circle cx="58" cy="30" r="4" fill="#DDF1FB" stroke="#8FD3F5" stroke-width="2"/>');
  };
  A.backpack = function () {
    var g = uid();
    return svg(lg(g, '#8FE0A8', '#209151'), shadow(24) + '<path d="M30 16Q30 8 40 8Q50 8 50 16" stroke="#1B6034" stroke-width="5" fill="none"/><rect x="16" y="16" width="48" height="54" rx="14" fill="url(#' + g + ')"/><rect x="24" y="42" width="32" height="20" rx="6" fill="#58C081" stroke="#1B6034" stroke-width="2"/><path d="M24 50H56" stroke="#1B6034" stroke-width="2"/><rect x="26" y="22" width="18" height="6" rx="3" fill="#fff" opacity=".4"/>');
  };
  A.clock = function (h) {
    var g = uid(), hour = h == null ? 3 : +h, ticks = '';
    for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; ticks += '<circle cx="' + (40 + Math.sin(a) * 23).toFixed(1) + '" cy="' + (40 - Math.cos(a) * 23).toFixed(1) + '" r="' + (i % 3 === 0 ? 2.6 : 1.5) + '" fill="' + INK + '"/>'; }
    var ha = (hour % 12) * Math.PI / 6;
    return svg(rg(g, '#FFFFFF', '#DDF1FB'), shadow(24) + '<circle cx="40" cy="40" r="31" fill="#2B5FD0"/><circle cx="40" cy="40" r="27" fill="url(#' + g + ')"/>' + ticks +
      '<path d="M40 40V20" stroke="#2B5FD0" stroke-width="3.4" stroke-linecap="round"/><path d="M40 40L' + (40 + Math.sin(ha) * 14).toFixed(1) + ' ' + (40 - Math.cos(ha) * 14).toFixed(1) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="40" r="3.4" fill="#C92C3C"/>');
  };
  A.bell = function () {
    var g = uid();
    return svg(lg(g, '#FFE07A', '#E09A00'), shadow(20) + '<path d="M40 8V14" stroke="#B06F00" stroke-width="5" stroke-linecap="round"/><path d="M18 58Q22 52 22 36Q22 16 40 14Q58 16 58 36Q58 52 62 58Z" fill="url(#' + g + ')"/><rect x="14" y="56" width="52" height="8" rx="4" fill="#E09A00"/><circle cx="40" cy="68" r="5" fill="#B06F00"/><path d="M30 28Q30 22 36 20" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5" fill="none"/>');
  };

  /* Руки для нейроігор і лічби на пальцях */
  function finger(x, up, h) {
    return up ? '<rect x="' + x + '" y="' + (40 - h) + '" width="8" height="' + (h + 8) + '" rx="4" fill="url(#__)"/>' : '<rect x="' + x + '" y="34" width="8" height="10" rx="4" fill="url(#__)"/>';
  }
  A.hand = function (count) {
    var g = uid(), c = count == null ? 5 : count;
    var ups = [c >= 1, c >= 2, c >= 3, c >= 4];
    var body = finger(26, ups[0], 24) + finger(35, ups[1], 28) + finger(44, ups[2], 25) + finger(53, ups[3], 19);
    var thumb = c >= 5 ? '<rect x="12" y="40" width="8" height="22" rx="4" fill="url(#__)" transform="rotate(-38 18 56)"/>' : '<rect x="20" y="44" width="8" height="16" rx="4" fill="url(#__)" transform="rotate(-70 24 56)"/>';
    var out = shadow(18) + body + thumb + '<rect x="24" y="38" width="38" height="32" rx="13" fill="url(#__)"/>';
    return svg(lg(g, SKIN[0], SKIN[1]), out.replace(/__/g, g));
  };
  A.fist = function () {
    var g = uid();
    return svg(lg(g, SKIN[0], SKIN[1]), shadow(18) + '<rect x="20" y="22" width="40" height="44" rx="16" fill="url(#' + g + ')"/><path d="M30 24V34M40 23V34M50 24V34" stroke="#D99A6E" stroke-width="3" stroke-linecap="round"/><rect x="16" y="40" width="22" height="10" rx="5" fill="url(#' + g + ')"/>');
  };
  A.palm = function () {
    var g = uid();
    return svg(lg(g, SKIN[0], SKIN[1]), shadow(26) + '<rect x="6" y="30" width="68" height="22" rx="11" fill="url(#' + g + ')"/><path d="M14 52H66" stroke="#D99A6E" stroke-width="2" stroke-linecap="round" opacity=".6"/>');
  };
  A.edge = function () {
    var g = uid();
    return svg(lg(g, SKIN[0], SKIN[1]), shadow(14) + '<rect x="30" y="8" width="20" height="62" rx="10" fill="url(#' + g + ')"/><path d="M36 14V64" stroke="#D99A6E" stroke-width="2" stroke-linecap="round" opacity=".6"/>');
  };
  A.clap = function () {
    var g = uid();
    return svg(lg(g, SKIN[0], SKIN[1]), shadow(24) + '<g transform="rotate(-14 30 44)"><rect x="18" y="16" width="20" height="52" rx="10" fill="url(#' + g + ')"/></g><g transform="rotate(14 50 44)"><rect x="42" y="16" width="20" height="52" rx="10" fill="url(#' + g + ')"/></g><path d="M40 4V10M28 8L31 13M52 8L49 13" stroke="#F5A800" stroke-width="3.5" stroke-linecap="round"/>');
  };
  A.stomp = function () {
    var g = uid();
    return svg(lg(g, '#6F9BFF', '#2B5FD0'), shadow(28) + '<path d="M14 64V50Q14 40 24 40H34Q40 40 40 46V64Q40 68 36 68H18Q14 68 14 64Z" fill="url(#' + g + ')"/><path d="M8 70H46" stroke="#F5A800" stroke-width="3.5" stroke-linecap="round"/><path d="M52 30L60 22M56 40L68 36M50 20L52 10" stroke="#F5A800" stroke-width="3.5" stroke-linecap="round"/>');
  };

  /* Личка емоцій */
  A.face = function (mood) {
    var g = uid();
    var eyes = '<circle cx="29" cy="36" r="4.4" fill="' + INK + '"/><circle cx="51" cy="36" r="4.4" fill="' + INK + '"/><circle cx="30.4" cy="34.6" r="1.4" fill="#fff"/><circle cx="52.4" cy="34.6" r="1.4" fill="#fff"/>';
    var f = '';
    if (mood === 'joy') f = eyes + '<path d="M26 48Q40 62 54 48" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round" fill="#fff"/><circle cx="20" cy="46" r="5" fill="#F6B8C4" opacity=".8"/><circle cx="60" cy="46" r="5" fill="#F6B8C4" opacity=".8"/>';
    else if (mood === 'sad') f = eyes + '<path d="M22 28L33 25M58 28L47 25" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><path d="M28 56Q40 46 52 56" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M53 42Q56 48 53 51Q50 48 53 42Z" fill="#6F9BFF"/>';
    else if (mood === 'angry') f = eyes + '<path d="M22 26L34 31M58 26L46 31" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round"/><path d="M30 55H50" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round"/>';
    else if (mood === 'scared') f = '<circle cx="29" cy="36" r="6" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/><circle cx="51" cy="36" r="6" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/><circle cx="29" cy="37" r="2.6" fill="' + INK + '"/><circle cx="51" cy="37" r="2.6" fill="' + INK + '"/><path d="M28 54Q32 50 36 54T44 54T52 54" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" fill="none"/>';
    else if (mood === 'surprise') f = eyes + '<path d="M22 24Q29 19 35 24M45 24Q51 19 58 24" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" fill="none"/><ellipse cx="40" cy="54" rx="6" ry="7.5" fill="' + INK + '"/>';
    else f = eyes + '<path d="M30 53H50" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round"/>';
    return svg(rg(g, '#FFE9A8', '#F5B83A'), shadow(24) + '<circle cx="40" cy="40" r="30" fill="url(#' + g + ')"/>' + f);
  };

  /* Осінь: гарбуз, виноград, жолудь, хмаринка з дощем, картопля */
  A.pumpkin = function () {
    var g = uid();
    return svg(rg(g, '#FFC27A', '#D9600A'), shadow(26) + '<ellipse cx="26" cy="46" rx="15" ry="22" fill="url(#' + g + ')"/><ellipse cx="54" cy="46" rx="15" ry="22" fill="url(#' + g + ')"/><ellipse cx="40" cy="46" rx="15" ry="24" fill="url(#' + g + ')"/><path d="M40 22C40 16 42 12 46 10" stroke="#5E7A2B" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M44 18C50 12 58 14 60 16C55 21 49 21 44 18Z" fill="#3FA55B"/><path d="M22 36a10 10 0 0 1 6-8" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".45"/>');
  };
  A.grapes = function () {
    var g = uid(), b = '';
    [[32, 26], [48, 26], [24, 38], [40, 38], [56, 38], [32, 50], [48, 50], [40, 62]].forEach(function (p) { b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="url(#' + g + ')"/>'; });
    return svg(rg(g, '#C9A8FF', '#5A32B8'), shadow(16) + '<path d="M40 18V8" stroke="#7A4A1E" stroke-width="4" stroke-linecap="round"/><path d="M42 12C48 5 58 7 60 9C55 15 48 15 42 12Z" fill="#3FA55B"/>' + b + '<circle cx="29" cy="23" r="2.4" fill="#fff" opacity=".55"/>');
  };
  A.acorn = function () {
    var g = uid(), c = uid();
    return svg(rg(g, '#F0B26A', '#A0632B') + lg(c, '#B98552', '#6E4220'), shadow(16) + '<path d="M22 38H58V44C58 60 50 70 40 72C30 70 22 60 22 44Z" fill="url(#' + g + ')"/><path d="M16 38C16 24 28 18 40 18S64 24 64 38Q64 42 60 42H20Q16 42 16 38Z" fill="url(#' + c + ')"/><path d="M40 18V9" stroke="#6E4220" stroke-width="5" stroke-linecap="round"/><path d="M26 30H54M24 36H56" stroke="#5A3418" stroke-width="2" stroke-linecap="round" opacity=".45"/><path d="M30 50a10 10 0 0 0 4 10" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".4"/>');
  };
  A.cloud = function () {
    var g = uid();
    return svg(lg(g, '#FFFFFF', '#B9CBE0'), '<path d="M20 50Q8 50 8 40Q8 30 19 29Q21 16 35 16Q46 16 50 25Q54 22 59 23Q72 25 72 38Q72 50 60 50Z" fill="url(#' + g + ')" stroke="#9FB4CC" stroke-width="2"/><path d="M24 58L21 66M40 58L37 68M56 58L53 66" stroke="#2B8FD0" stroke-width="4" stroke-linecap="round"/>');
  };
  A.potato = function () {
    var g = uid();
    return svg(rg(g, '#F2D29A', '#B98A3E'), shadow(24) + '<path d="M14 46C10 30 24 20 40 22C56 18 72 28 68 44C66 60 50 66 38 64C24 64 16 58 14 46Z" fill="url(#' + g + ')"/><circle cx="30" cy="38" r="2" fill="#8A6424" opacity=".6"/><circle cx="48" cy="34" r="1.8" fill="#8A6424" opacity=".6"/><circle cx="54" cy="50" r="2" fill="#8A6424" opacity=".6"/><circle cx="36" cy="54" r="1.6" fill="#8A6424" opacity=".6"/><path d="M22 36a12 12 0 0 1 8-8" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".45"/>');
  };

  /* Герої (тимчасові заглушки за правилами системи) */
  A.bunny = function (pose) {
    var g = uid(), p = pose || '';
    var armL = p === 'wave' ? '<g transform="translate(50 108) rotate(160)"><ellipse cx="0" cy="18" rx="9.5" ry="22" fill="url(#' + g + ')"/></g>' : '<g transform="translate(50 112) rotate(' + (p === 'joy' ? 140 : 8) + ')"><ellipse cx="0" cy="18" rx="9.5" ry="22" fill="url(#' + g + ')"/></g>';
    var armR = '<g transform="translate(110 112) rotate(' + (p === 'joy' ? -140 : -150) + ')"><ellipse cx="0" cy="18" rx="9.5" ry="22" fill="url(#' + g + ')"/></g>';
    var body = '<g transform="rotate(-9 58 52)"><ellipse cx="58" cy="40" rx="14" ry="34" fill="url(#' + g + ')"/><ellipse cx="58" cy="44" rx="6.5" ry="22" fill="#F6B8C4"/></g><g transform="rotate(9 102 52)"><ellipse cx="102" cy="40" rx="14" ry="34" fill="url(#' + g + ')"/><ellipse cx="102" cy="44" rx="6.5" ry="22" fill="#F6B8C4"/></g><ellipse cx="80" cy="120" rx="36" ry="32" fill="url(#' + g + ')"/>' + armL + armR + '<circle cx="80" cy="82" r="34" fill="url(#' + g + ')"/><circle cx="68" cy="80" r="4.6" fill="' + INK + '"/><circle cx="92" cy="80" r="4.6" fill="' + INK + '"/><circle cx="69.6" cy="78.4" r="1.4" fill="#fff"/><circle cx="93.6" cy="78.4" r="1.4" fill="#fff"/><ellipse cx="80" cy="90" rx="5" ry="3.6" fill="#E98FA2"/><path d="M73 96Q80 102 87 96" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="58" cy="92" r="6" fill="#F6B8C4" opacity=".7"/><circle cx="102" cy="92" r="6" fill="#F6B8C4" opacity=".7"/>';
    var wrap = body, extra = '';
    if (p === 'jump') { wrap = '<g transform="translate(0 -12)">' + body + '</g>'; extra = '<path d="M50 150H62M98 150H110M70 156H90" stroke="#A67B2B" stroke-width="4" stroke-linecap="round"/>'; }
    if (p === 'squat') { wrap = '<g transform="translate(0 40) scale(1 .76)">' + body + '</g>'; }
    return svg(rg(g, '#FFFFFF', '#DCCFBD').replace('<stop offset="1"', '<stop offset=".65" stop-color="#F1E8DB"/><stop offset="1"'),
      '<ellipse cx="80" cy="153" rx="42" ry="6" fill="' + INK + '" opacity=".12"/>' + wrap + extra, '0 0 160 160');
  };
  A.turtle = function () {
    var s = uid(), k = uid();
    return svg(rg(s, '#58C081', '#1F7242') + rg(k, '#D4EC9C', '#A5C960'),
      '<ellipse cx="80" cy="150" rx="52" ry="6" fill="' + INK + '" opacity=".12"/><ellipse cx="42" cy="136" rx="13" ry="10" fill="url(#' + k + ')"/><ellipse cx="116" cy="136" rx="13" ry="10" fill="url(#' + k + ')"/><ellipse cx="34" cy="124" rx="12" ry="9" fill="url(#' + k + ')"/><circle cx="126" cy="92" r="24" fill="url(#' + k + ')"/><circle cx="133" cy="88" r="4" fill="' + INK + '"/><circle cx="134.3" cy="86.6" r="1.3" fill="#fff"/><path d="M127 99Q133 104 139 99" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" fill="none"/><circle cx="121" cy="99" r="4.5" fill="#F6B8C4" opacity=".7"/><path d="M26 128C26 82 52 56 80 56S134 82 134 128Z" fill="url(#' + s + ')"/><path d="M80 62V128M52 128C52 100 62 80 80 74M108 128C108 100 98 80 80 74" stroke="#7BD79B" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/>', '0 0 160 160');
  };

  /* Виклик за ключем: "ball:red", "hand:3", "face:joy", "bunny:wave" */
  function art(key) {
    var parts = String(key).split(':');
    var fn = A[parts[0]];
    if (!fn) return A.star();
    return fn(parts[1]);
  }

  window.SK_ART = art;
})();
