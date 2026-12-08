/* Forme demo kit — classic script (works inside the sandboxed iframe). Handles language, theme, motion switch, inspector, helpers. */
(function () {
  var q = new URLSearchParams(location.search), root = document.documentElement;
  var F = window.FORME = { lang: q.get('lang') === 'ro' ? 'ro' : 'en', theme: q.get('theme') || '', motion: q.get('motion') === 'off' ? 'off' : 'on', inspector: q.get('inspector') === '1', shots: {}, _l: [] };
  F.$ = function (s, r) { return (r || document).querySelector(s); };
  F.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  F.L = function (en, ro) { return F.lang === 'ro' ? ro : en; };
  F.motionOK = function () { return F.motion !== 'off' && !matchMedia('(prefers-reduced-motion: reduce)').matches; };
  F.on = function (fn) { F._l.push(fn); };
  F.clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  F.go = function (id) { var el = document.getElementById(id); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY); };
  F.shot = function (v) { if (F.shots[v]) F.shots[v](); else if (v === 'components' || v === 'exercise') F.go(v); };
  F.drag = function (el, o) {
    el.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return; var sx = e.clientX, sy = e.clientY; try { el.setPointerCapture(e.pointerId); } catch (x) {}
      if (o.start && o.start(e) === false) return;
      function mv(ev) { o.move(ev, ev.clientX - sx, ev.clientY - sy); }
      function up(ev) { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); if (o.end) o.end(ev); }
      el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    });
  };
  F.confetti = function (x, y, colors, n) {
    if (!F.motionOK()) return; colors = colors || ['#ff4d94', '#2d9cff', '#ffc400', '#7ed957']; n = n || 28;
    for (var i = 0; i < n; i++) { var d = document.createElement('i'); d.className = 'fx-conf'; d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.background = colors[i % colors.length]; document.body.appendChild(d);
      var a = Math.random() * Math.PI * 2, v = 80 + Math.random() * 160; d.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * v + 'px,' + (Math.sin(a) * v + 120) + 'px) rotate(' + (Math.random() * 720) + 'deg)', opacity: 0 }], { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = (function (el) { return function () { el.remove(); }; })(d); }
  };
  function applyLang() {
    root.lang = F.lang;
    F.$$('[data-ro]').forEach(function (el) { if (!el.hasAttribute('data-en')) el.setAttribute('data-en', el.querySelector('br') ? el.innerHTML : el.textContent); var v = F.lang === 'ro' ? el.getAttribute('data-ro') : el.getAttribute('data-en'); if (v.indexOf('<br>') >= 0) el.innerHTML = v; else el.textContent = v; });
    [['ph', 'placeholder'], ['aria', 'aria-label'], ['title', 'title']].forEach(function (k) { F.$$('[data-ro-' + k[0] + ']').forEach(function (el) { if (!el.hasAttribute('data-en-' + k[0])) el.setAttribute('data-en-' + k[0], el.getAttribute(k[1]) || ''); el.setAttribute(k[1], F.lang === 'ro' ? el.getAttribute('data-ro-' + k[0]) : el.getAttribute('data-en-' + k[0])); }); });
  }
  function apply() {
    if (F.theme) root.setAttribute('data-theme', F.theme); else root.removeAttribute('data-theme');
    root.setAttribute('data-motion', F.motion); root.classList.toggle('fx-inspect', !!F.inspector); applyLang();
    F._l.forEach(function (fn) { try { fn(F); } catch (e) { console.error(e); } });
  }
  F.apply = apply;
  if (!document.querySelector('link[rel=icon]')) { var ic = document.createElement('link'); ic.rel = 'icon'; ic.href = 'data:,'; document.head.appendChild(ic); }
  // ---- inspector
  var panel;
  function pick(attr, el) { var v = el.getAttribute(attr) || ''; var p = v.split('|'); return ((F.lang === 'ro' && p[1]) ? p[1] : p[0]).trim(); }
  var TRIG = { click: ['click / tap', 'click / atingere'], hover: ['hover (pointer) + focus', 'hover (cursor) + focus'], drag: ['drag / touch-drag', 'tragere cu mouse / deget'], scroll: ['scroll', 'derulare'], key: ['keyboard', 'tastatură'], input: ['input / change', 'introducere / schimbare'], auto: ['automatic (timer)', 'automat (temporizator)'], focus: ['focus', 'focus'] };
  function info(el) {
    var src = el.getAttribute('data-ix-of') ? (F.$(el.getAttribute('data-ix-of')) || el) : el; var cs = getComputedStyle(src);
    var type = el.getAttribute('data-ix-type') || 'click';
    var a = { kind: 'none', dur: '', ease: '', what: '' };
    var td = cs.transitionDuration.split(',').map(parseFloat), tf = cs.transitionTimingFunction.split(',')[0], tp = cs.transitionProperty.split(',')[0].trim(), tmax = Math.max.apply(null, td);
    if (el.getAttribute('data-anim')) { var p = el.getAttribute('data-anim').split('|'); a = { kind: p[0], dur: p[1] || '', ease: p[2] || '', what: p[3] || '' }; }
    else if (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0.001) a = { kind: 'animation', dur: Math.round(parseFloat(cs.animationDuration) * 1000) + 'ms', ease: cs.animationTimingFunction.split(',')[0], what: cs.animationName.split(',')[0] };
    else if (tmax > 0.002) a = { kind: 'transition', dur: Math.round(tmax * 1000) + 'ms', ease: tf, what: tp };
    return { name: pick('data-ix', el), purpose: pick('data-why', el), type: TRIG[type] ? TRIG[type][F.lang === 'ro' ? 1 : 0] : type, anim: a };
  }
  function show(el) {
    F.$$('[data-ix-sel]').forEach(function (e) { e.removeAttribute('data-ix-sel'); }); el.setAttribute('data-ix-sel', ''); var i = info(el);
    if (window.parent !== window) window.parent.postMessage({ forme: 1, type: 'ix', info: i }, location.origin);
    else { if (!panel) { panel = document.createElement('div'); panel.id = 'fx-panel'; document.body.appendChild(panel); }
      panel.innerHTML = '<b>' + i.name + '</b><br>' + i.purpose + '<br>' + i.type + '<br>' + (i.anim.kind === 'none' ? F.L('no transition', 'fără tranziție') : i.anim.kind + ' · ' + i.anim.dur + ' · ' + i.anim.ease + ' · ' + i.anim.what); }
  }
  ['click', 'mousedown', 'mouseup', 'pointerdown', 'pointerup', 'touchstart', 'dragstart', 'submit', 'input', 'change', 'dblclick'].forEach(function (ev) {
    window.addEventListener(ev, function (e) { if (!F.inspector) return; var t = e.target.closest && e.target.closest('[data-ix]'); if (!t) return; e.preventDefault(); e.stopImmediatePropagation(); if (ev === 'click') show(t); }, true);
  });
  window.addEventListener('keydown', function (e) { if (!F.inspector) return; var t = e.target.closest && e.target.closest('[data-ix]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopImmediatePropagation(); show(t); } }, true);
  window.addEventListener('focusin', function (e) { if (F.inspector && e.target.closest && e.target.closest('[data-ix]')) show(e.target.closest('[data-ix]')); });
  window.addEventListener('message', function (e) {
    if (e.source !== window.parent || e.origin !== location.origin) return; var d = e.data; if (!d || d.forme !== 1) return; if (d.type === 'go' && /^(intro|components|exercise)$/.test(d.zone)) { F.go(d.zone); return; } if (d.type !== 'config') return;
    if (d.lang === 'ro' || d.lang === 'en') F.lang = d.lang; if (typeof d.theme === 'string') F.theme = d.theme; if (d.motion === 'on' || d.motion === 'off') F.motion = d.motion; if (typeof d.inspector === 'boolean') F.inspector = d.inspector; apply();
    if (!F.inspector && panel) { panel.remove(); panel = null; F.$$('[data-ix-sel]').forEach(function (x) { x.removeAttribute('data-ix-sel'); }); }
  });
  function ready() {
    apply(); var count = F.$$('[data-ix]').length;
    if (window.parent !== window) window.parent.postMessage({ forme: 1, type: 'ready', ix: count, zones: ['intro', 'components', 'exercise'].filter(function (z) { return document.getElementById(z); }) }, location.origin);
    if (window.parent !== window) window.parent.postMessage({ forme: 1, type: 'viewport', w: innerWidth, h: innerHeight }, location.origin);
    if (window.parent !== window) window.addEventListener('resize', function () { window.parent.postMessage({ forme: 1, type: 'viewport', w: innerWidth, h: innerHeight }, location.origin); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(ready, 0); }); else setTimeout(ready, 0);
})();
