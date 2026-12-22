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
      'padding:8px 16px 8px 12px;min-height:44px;border-radius:999px;text-decoration:none;font:600 15px/1 Lora,Georgia,serif;' +
      'background:light-dark(#F3E6CF,#2F231B);color:light-dark(#3B2A1E,#F6EBD9);border:1px solid light-dark(#3B2A1E24,#F6EBD924);' +
      'box-shadow:0 4px 14px #0000001f}' +
      '.mk-home:hover{border-color:#D9A441}' +
      '.mk-home svg{width:18px;height:18px}' +
      '@media print{.mk-home{display:none}}';
    document.head.appendChild(css);
    var a = document.createElement('a');
    a.className = 'mk-home';
    a.href = base.href;
    a.setAttribute('aria-label', 'Back to the library home');
    a.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><g fill="#D9A441"><rect x="3.3" y="3.3" width="9.4" height="9.4"/>' +
      '<rect x="3.3" y="3.3" width="9.4" height="9.4" transform="rotate(45 8 8)"/></g></svg>Home';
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
