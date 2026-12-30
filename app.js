// Shared by the home page and both libraries: offline support, app install, and a way back home.
(function () {
  var base = new URL('./', document.currentScript.src);
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(new URL('sw.js', base), { scope: base.pathname }).then(function (reg) {
        reg.update().catch(function () {});
      }).catch(function () {});
    });
    // When a new version takes over, reload once so the open page shows it.
    var hadController = !!navigator.serviceWorker.controller, reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (hadController && !reloaded) { reloaded = true; location.reload(); }
    });
  }

  // On the library pages, add a small button back to the home page.
  if (location.pathname.replace(/index\.html$/, '') !== base.pathname) {
    var css = document.createElement('style');
    css.textContent =
      '.mk-home{position:fixed;left:16px;bottom:16px;z-index:50;display:inline-flex;align-items:center;gap:8px;' +
      'padding:10px 18px 10px 14px;min-height:46px;border-radius:999px;text-decoration:none;font:600 15px/1 "Source Sans 3",system-ui,sans-serif;' +
      'background:var(--lib,light-dark(#2F6B4F,#9ED1AE));color:light-dark(#F8F6EE,#121C18);border:1px solid light-dark(#1E3A2E33,#F8F6EE33);' +
      'box-shadow:0 6px 18px -6px #1E3A2E66}' +
      '.mk-home:hover,.mk-home:focus-visible{background:light-dark(#1E3A2E,#E6EEE6)}' +
      '.mk-home:focus-visible{outline:3px solid #9CC6DB;outline-offset:2px}' +
      '.mk-home svg{width:18px;height:18px}' +
      '@media print{.mk-home{display:none}}';
    document.head.appendChild(css);
    var a = document.createElement('a');
    a.className = 'mk-home';
    a.href = base.href;
    a.setAttribute('aria-label', 'Back to the library home');
    a.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><g fill="currentColor"><path d="M8 1.2C8 1.2 2.8 7.4 2.8 10.4a5.2 5.2 0 0 0 10.4 0C13.2 7.4 8 1.2 8 1.2z"/>' +
      '</g></svg>Home';
    document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(a); });
  }

  // Each library has its own colour, icon and pattern, the same ones its card shows on the home page. Only colours
  // and decoration change: no text on any page is touched.
  var ICON = {
    hadith: 'M12 6.6C9.8 5 6.8 4.4 3.4 4.8v13.4c3.4-.4 6.4.2 8.6 1.8 2.2-1.6 5.2-2.2 8.6-1.8V4.8C17.2 4.4 14.2 5 12 6.6zM12 6.6V20M6 8.6c1.4-.1 2.7.1 3.8.6M6 11.6c1.4-.1 2.7.1 3.8.6M14.2 9.2c1.1-.5 2.4-.7 3.8-.6M14.2 12.2c1.1-.5 2.4-.7 3.8-.6',
    adhkar: 'M13.25 3.6a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 1 1 2.5 0M17.85 5.1a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 1 1 2.5 0M19.85 9.4a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 1 1 2.5 0M18.25 13.7a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 1 1 2.5 0M8.25 13.7a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 1 1 2.5 0M6.65 9.4a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 1 1 2.5 0M8.65 5.1a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 1 1 2.5 0M8.6 15.4c1 .7 2.2 1 3.4 1s2.4-.3 3.4-1M12 16.4v2.4M12 18.8l-2 2.6M12 18.8v3M12 18.8l2 2.6',
    sahaba: 'M12.4 21.2c.5-3.6.4-7.6-.6-11.4M11.8 9.8C10.4 6.8 7.2 5.6 3.6 6.6c3 .2 5.4 1.4 8.2 3.2zM11.8 9.8c.6-3.4 3.4-5.6 7.2-5.2-2.8.9-4.9 2.6-7.2 5.2zM11.8 9.8c2.8-1.4 6.2-.6 8.4 2.2-2.8-1-5.4-1.4-8.4-2.2zM11.8 9.8c-2.6-.6-5.6.6-7.4 3.4 2.6-1.4 5-2.2 7.4-3.4zM8.4 21.2h8',
    asma: 'M12 2.4v2.2M9.2 6.4c.6-1.2 1.6-1.8 2.8-1.8s2.2.6 2.8 1.8zM8.4 6.4h7.2l1.4 3.2-1.4 8.4H8.4L7 9.6zM8 18h8l-1 2.2H9zM12 10.2c0 0-1.8 2.1-1.8 3.3a1.8 1.8 0 0 0 3.6 0c0-1.2-1.8-3.3-1.8-3.3z'
  };
  // [light, dark] for: page, cards, text, main colour, second colour, soft decoration
  var THEME = {
    hadith: { bg: ['#F6F7EF', '#111B16'], card: ['#EAF0E5', '#1A2922'], ink: ['#1E3A2E', '#E5EEE7'], acc: ['#2F6B4F', '#9ED1AE'], two: ['#3F7A62', '#B4DCC4'], deco: '#8FB08A' },
    adhkar: { bg: ['#F4F7F5', '#0F1A1F'], card: ['#E5EEF1', '#172731'], ink: ['#1B3442', '#E3EDF1'], acc: ['#3E6E89', '#9CC6DB'], two: ['#2E5D78', '#B9DAE8'], deco: '#9CC6DB' },
    sahaba: { bg: ['#F6F6EB', '#131A12'], card: ['#EBEFDD', '#1D2819'], ink: ['#283A1E', '#E8EEDF'], acc: ['#52713A', '#BBD39C'], two: ['#5F6E2E', '#D2DEA9'], deco: '#B3C78C' },
    asma:   { bg: ['#FAF6EC', '#1A1711'], card: ['#F1EADA', '#28231A'], ink: ['#3A2E1A', '#F1EADB'], acc: ['#86662A', '#E3C88E'], two: ['#725A27', '#EBD9AF'], deco: '#D6BC84' }
  };
  var LD = function (v) { return 'light-dark(' + v[0] + ',' + v[1] + ')'; };
  var seg = location.pathname.slice(base.pathname.length).split('/')[0];
  var T = THEME[seg];
  if (T) {
    var root = document.documentElement, still0 = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.setAttribute('data-lib', seg);
    root.style.setProperty('--lib', LD(T.acc));
    var svgIcon = function (stroke) {
      return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='" + ICON[seg] + "' fill='none' stroke='" + stroke + "' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/></svg>";
    };
    // the faint pattern behind the top of the page: this library's icon with small dew drops
    var tile = "<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96'><g fill='none' stroke='#000' stroke-width='1.2' stroke-linecap='round' stroke-linejoin='round'>" +
      "<path transform='translate(14 12) scale(1.05)' d='" + ICON[seg] + "'/>" +
      "<path d='M70 58c0 0-5 6-5 9a5 5 0 0 0 10 0c0-3-5-9-5-9z'/><circle cx='76' cy='20' r='1.6'/><circle cx='30' cy='78' r='1.3'/></g></svg>";
    var u = function (x) { return 'url("data:image/svg+xml,' + encodeURIComponent(x) + '")'; };
    var on = 'light-dark(#F8F6EE,#121C18)';
    var th = document.createElement('style');
    th.textContent =
      'html[data-lib]{--bg:' + LD(T.bg) + ';--card:' + LD(T.card) + ';--chip:' + LD(T.card) + ';--ink:' + LD(T.ink) +
      ';--soft:color-mix(in srgb,var(--ink) 72%,transparent);--line:color-mix(in srgb,var(--ink) 14%,transparent)' +
      ';--acc:' + LD(T.acc) + ';--tc:' + LD(T.acc) + ';--teal:' + LD(T.two) + ';--tq:' + LD(T.two) + ';--gold:' + T.deco + ';--on:' + on + '}' +
      'html[data-lib] body{border-top:4px solid var(--lib)}' +
      'html[data-lib] body::before{background:var(--acc)!important;opacity:.16;' +
      '-webkit-mask:' + u(tile) + ' 0 0/96px 96px repeat,radial-gradient(circle at 100% 0,#000 0,transparent 70%);-webkit-mask-composite:source-in;' +
      'mask:' + u(tile) + ' 0 0/96px 96px repeat,radial-gradient(circle at 100% 0,#000 0,transparent 70%);mask-composite:intersect}' +
      'html[data-lib] .tallmark{color:var(--acc)}' +
      // the library's badge in the page header: it floats gently and sends out a ripple
      '.lib-badge{position:relative;display:inline-grid;place-items:center;width:62px;height:62px;margin:0 0 14px;border-radius:50%;border:0;padding:0;cursor:pointer;' +
      'background:var(--acc);color:' + on + ';box-shadow:0 10px 24px -12px color-mix(in srgb,var(--acc) 80%,#000);-webkit-tap-highlight-color:transparent}' +
      '.lib-badge svg{width:34px;height:34px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;position:relative}' +
      '.lib-badge i{position:absolute;inset:0;border-radius:50%;border:2px solid var(--acc);opacity:0;pointer-events:none}' +
      '.lib-badge:focus-visible{outline:3px solid #9CC6DB;outline-offset:3px}' +
      '.lib-badge{vertical-align:middle;margin-inline-end:12px}html[data-lib] .lib-badge+.tallmark{display:inline-flex;vertical-align:middle}' +
      'html[data-lib] .wrap.hero{padding-inline:18px}' +
      '@media (prefers-reduced-motion:no-preference){' +
      '.lib-badge{animation:tall-float 6s ease-in-out infinite}' +
      '.lib-badge i.a{animation:tall-ring 6s ease-out infinite}.lib-badge i.b{animation:tall-ring 6s ease-out 1.1s infinite}' +
      '.lib-badge i.tap{animation:tall-ring1 1.2s ease-out forwards}' +
      '.page:not([hidden]) .tall-pg{animation:tall-rise .5s cubic-bezier(.2,.7,.2,1) both}}' +
      '@keyframes tall-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}' +
      '@keyframes tall-ring{0%,55%{opacity:0;transform:scale(1)}60%{opacity:.55}100%{opacity:0;transform:scale(1.9)}}' +
      '@keyframes tall-ring1{0%{opacity:.7;transform:scale(1)}100%{opacity:0;transform:scale(2)}}' +
      '@keyframes tall-rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}' +
      '@media print{html[data-lib] body{border-top:0}.lib-badge{display:none}}';
    document.head.appendChild(th);
    // colours for the share picture (it is always drawn light)
    window.__tallTheme = { lib: seg, icon: ICON[seg], c: { bg: T.bg[0], card: T.card[0], ink: T.ink[0], acc: T.acc[0], sky: T.two[0], sage: T.deco,
      soft: 'rgba(' + [1, 3, 5].map(function (i) { return parseInt(T.ink[0].substr(i, 2), 16); }).join(',') + ',.74)',
      line: 'rgba(' + [1, 3, 5].map(function (i) { return parseInt(T.ink[0].substr(i, 2), 16); }).join(',') + ',.13)' } };

    var addBadge = function () {
      var mark = document.querySelector('header .tallmark');
      if (!mark || document.querySelector('.lib-badge')) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'lib-badge'; b.setAttribute('aria-hidden', 'true'); b.tabIndex = -1;
      b.innerHTML = '<i class="a"></i><i class="b"></i>' + svgIcon('currentColor');
      b.addEventListener('click', function () {
        if (still0) return;
        var r = document.createElement('i'); r.className = 'tap';
        r.addEventListener('animationend', function () { r.remove(); }); b.appendChild(r);
      });
      mark.parentNode.insertBefore(b, mark);
    };
    // when a reading page opens, its parts come in one after another
    var pageIn = function () {
      var pg = document.getElementById('page'); if (!pg || pg.hidden) return;
      var parts = pg.querySelectorAll(':scope > .pbar, :scope article > *');
      for (var i = 0; i < parts.length && i < 10; i++) { parts[i].classList.add('tall-pg'); parts[i].style.animationDelay = i * 60 + 'ms'; }
    };
    var hookPage = function () {
      var pg = document.getElementById('page'); if (!pg) return;
      new MutationObserver(pageIn).observe(pg, { childList: true });
      pageIn();
    };
    var ready = function () { addBadge(); hookPage(); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
  }

  // Cards come in softly, one after another, as they scroll into view. Cards already on the screen show at once,
  // so searching or switching language never makes them blink. Off when the device asks for less motion.
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still && 'IntersectionObserver' in window) {
    var rcss = document.createElement('style');
    rcss.textContent =
      '.tall-rv{opacity:0}' +
      '.tall-in{animation:tall-rise .55s cubic-bezier(.2,.7,.2,1) both}' +
      '@keyframes tall-rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}' +
      '@media print{.tall-rv{opacity:1}}';
    document.head.appendChild(rcss);
    var batch = 0, batchT = 0;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; io.unobserve(el);
        el.style.animationDelay = Math.min(batch++, 6) * 70 + 'ms';
        clearTimeout(batchT); batchT = setTimeout(function () { batch = 0; }, 120);
        el.classList.add('tall-in'); el.classList.remove('tall-rv');
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    var done = function (e) {
      var el = e.target;
      if (el.classList && el.classList.contains('tall-in')) { el.classList.remove('tall-in'); el.style.animationDelay = ''; }
    };
    document.addEventListener('animationend', done, true);
    var watch = function (el) {
      if (el.__tallRv) return; el.__tallRv = 1;
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) return; // already on the screen
      el.classList.add('tall-rv'); io.observe(el);
    };
    var scan = function (root) {
      if (!root.querySelectorAll) return;
      if (root.matches && root.matches('.card')) watch(root);
      var cs = root.querySelectorAll('.card');
      for (var i = 0; i < cs.length; i++) watch(cs[i]);
    };
    var startRv = function () {
      scan(document.body);
      new MutationObserver(function (ms) {
        ms.forEach(function (m) { for (var j = 0; j < m.addedNodes.length; j++) if (m.addedNodes[j].nodeType === 1) scan(m.addedNodes[j]); });
      }).observe(document.body, { childList: true, subtree: true });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startRv); else startRv();
  }

  // Install button on the home page (Chrome and Edge).
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    var b = document.getElementById('install');
    if (b) b.hidden = false;
  });
  window.addEventListener('appinstalled', function () {
    var b = document.getElementById('install');
    if (b) b.hidden = true;
  });
  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('#install') && deferred) {
      deferred.prompt();
      deferred = null;
    }
  });
})();
