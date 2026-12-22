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
      'padding:8px 16px 8px 12px;min-height:44px;border-radius:999px;text-decoration:none;font:600 15px/1 'Source Sans 3',system-ui,sans-serif;' +
      'background:light-dark(#EDF1E6,#1C2924);color:light-dark(#1E3A2E,#E6EEE6);border:1px solid light-dark(#1E3A2E24,#E6EEE624);' +
      'box-shadow:0 4px 14px #0000001f}' +
      '.mk-home:hover{border-color:#8FB08A}' +
      '.mk-home svg{width:18px;height:18px}' +
      '@media print{.mk-home{display:none}}';
    document.head.appendChild(css);
    var a = document.createElement('a');
    a.className = 'mk-home';
    a.href = base.href;
    a.setAttribute('aria-label', 'Back to the library home');
    a.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><g fill="#8FB08A"><path d="M8 1.2C8 1.2 2.8 7.4 2.8 10.4a5.2 5.2 0 0 0 10.4 0C13.2 7.4 8 1.2 8 1.2z"/>' +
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
