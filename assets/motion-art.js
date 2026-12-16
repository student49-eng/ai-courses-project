/* Скарбничка знань: розмічає малюнки з art.js, щоб CSS міг рухати окремі частини.
   Сам малюнок не змінюється: додаються лише обгортки <g class="a-…"> і класи на <svg>. */
(function () {
  var SHADOW_END = 'opacity=".12"/>';

  function wrapAfterShadow(s, cls) {
    var i = s.indexOf(SHADOW_END), end = SHADOW_END;
    if (i < 0) { end = '</defs>'; i = s.indexOf(end); }
    if (i < 0) return s;
    i += end.length;
    var j = s.lastIndexOf('</svg>');
    return s.slice(0, i) + '<g class="' + cls + '">' + s.slice(i, j) + '</g>' + s.slice(j);
  }

  function bunnyParts(s) {
    return s
      .replace(/(<g transform="rotate\(-9 58 52\)">.*?<\/g>)/, '<g class="a-earL">$1</g>')
      .replace(/(<g transform="rotate\(9 102 52\)">.*?<\/g>)/, '<g class="a-earR">$1</g>')
      .replace(/(<g transform="translate\(50 1\d\d\)[^>]*><ellipse[^>]*\/><\/g>)/, '<g class="a-armL">$1</g>')
      .replace(/(<g transform="translate\(110 112\)[^>]*><ellipse[^>]*\/><\/g>)/, '<g class="a-armR">$1</g>');
  }

  function butterflyParts(s) {
    var i = s.indexOf(SHADOW_END) + SHADOW_END.length;
    var j = s.indexOf('<rect', i);
    var wings = s.slice(i, j).match(/<(ellipse|circle)[^>]*\/>/g) || [];
    var L = '', R = '';
    wings.forEach(function (w) { var cx = +(/cx="([\d.]+)"/.exec(w) || [0, 40])[1]; if (cx < 40) L += w; else R += w; });
    return s.slice(0, i) + '<g class="a-fly"><g class="a-wingL">' + L + '</g><g class="a-wingR">' + R + '</g>' + s.slice(j, s.lastIndexOf('</svg>')) + '</g></svg>';
  }

  function clapParts(s) {
    return s
      .replace(/(<g transform="rotate\(-14 30 44\)">.*?<\/g>)/, '<g class="a-handL">$1</g>')
      .replace(/(<g transform="rotate\(14 50 44\)">.*?<\/g>)/, '<g class="a-handR">$1</g>')
      .replace(/(<path d="M40 4V10[^>]*\/>)/, '<g class="a-burst">$1</g>');
  }
  function stompParts(s) {
    return s
      .replace(/(<path d="M14 64V50[^>]*\/>)/, '<g class="a-foot">$1</g>')
      .replace(/(<path d="M52 30L60 22[^>]*\/>)/, '<g class="a-burst">$1</g>');
  }

  /* Частини інших малюнків, які рухаються окремо */
  var PARTS = {
    face: [[/(<circle cx="29" cy="36" r="(?:4\.4|6)".*?<circle cx="(?:52\.4|51)" cy="(?:34\.6|37)" r="(?:1\.4|2\.6)"[^>]*\/>)/, 'a-eyes']],
    candle: [[/(<path d="M40 6C46[^>]*\/>)/, 'a-flame']],
    drum: [[/(<path d="M28 6L40 30M58 8L44 30"[^>]*\/><circle[^>]*\/><circle[^>]*\/>)/, 'a-sticks']],
    snowman: [[/(<rect x="29" y="10"[^>]*\/><rect x="25" y="16"[^>]*\/>)/, 'a-hat']],
    gift: [[/(<rect x="10" y="24"[^>]*\/>)/, 'a-lid'], [/(<path d="M40 24C30[^>]*\/>)/, 'a-lid']],
    trafficlight: [[/(<circle cx="40" cy="\d+" r="8" fill="#(?!3A4652)[^"]*"\/>)/, 'a-lamp']],
    soap: [[/(<circle cx="30" cy="24"[^>]*\/>)/, 'a-bub'], [/(<circle cx="50" cy="18"[^>]*\/>)/, 'a-bub'], [/(<circle cx="58" cy="30"[^>]*\/>)/, 'a-bub']]
  };
  function parts(s, name) {
    (PARTS[name] || []).forEach(function (p) { s = s.replace(p[0], '<g class="' + p[1] + '">$1</g>'); });
    return s;
  }
  function umbrellaParts(s) {
    return s.replace(/(<path d="M40 38V64.*?<path d="M6 40Q[^>]*\/>)/, '<g class="a-body">$1</g>')
      .replace(/(<path d="M16 72L18 66[^>]*\/>)/, '<g class="a-rain">$1</g>');
  }

  function mark(svgStr, name, pose) {
    var s = svgStr;
    if (name === 'bunny') s = wrapAfterShadow(bunnyParts(s), 'a-body');
    else if (name === 'clap') s = clapParts(s);
    else if (name === 'stomp') s = stompParts(s);
    else if (name === 'umbrella') s = umbrellaParts(s);
    else if (PARTS[name]) s = wrapAfterShadow(parts(s, name), 'a-body');
    else if (name === 'butterfly') s = butterflyParts(s);
    else s = wrapAfterShadow(s, 'a-body');
    return s.replace('<svg ', '<svg class="art art-' + name + (pose ? ' pose-' + pose : '') + '" ');
  }
  window.SK_MOTION_MARK = mark;

  var orig = window.SK_ART;
  if (!orig) return;
  window.SK_ART = function (key) {
    var parts = String(key).split(':');
    return mark(orig(key), parts[0], parts[1]);
  };
})();
