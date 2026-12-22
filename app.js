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
      'background:light-dark(#2F6B4F,#9ED1AE);color:light-dark(#F8F6EE,#121C18);border:1px solid light-dark(#1E3A2E33,#F8F6EE33);' +
      'box-shadow:0 6px 18px -6px #1E3A2E66}' +
      '.mk-home:hover,.mk-home:focus-visible{background:light-dark(#1E3A2E,#B9E2C4)}' +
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
