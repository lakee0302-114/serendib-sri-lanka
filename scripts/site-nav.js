/* Seylom Travels - mobile menu for simple pages that don't load app.js (e.g. info) */

(function () {
  'use strict';

  function init() {
    var nav = document.getElementById('mobile-nav');
    var openBtn = document.getElementById('mobile-menu-open');
    var closeBtn = document.getElementById('mobile-menu-close');
    if (!nav || !openBtn || !closeBtn) return;

    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      nav.setAttribute('aria-hidden', String(!open));
      openBtn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('drawer-open', open);
      if (open) closeBtn.focus();
      else openBtn.focus();
    }

    openBtn.addEventListener('click', function () { setOpen(true); });
    closeBtn.addEventListener('click', function () { setOpen(false); });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        nav.setAttribute('aria-hidden', 'true');
        openBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('drawer-open');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) setOpen(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1280 && nav.classList.contains('is-open')) setOpen(false);
    });
  }

  function syncHeaderAuth() {
    var labels = document.querySelectorAll('.account-trigger__label');
    var triggers = document.querySelectorAll('.account-trigger');
    if (!labels.length) return;

    function applyUser(user) {
      var signedIn = Boolean(user);
      var text = signedIn ? 'My Profile' : 'Sign In';
      labels.forEach(function (el) {
        el.textContent = text;
        if (signedIn) el.removeAttribute('data-i18n');
      });
      triggers.forEach(function (btn) {
        btn.setAttribute('title', text);
        btn.classList.toggle('is-signed-in', signedIn);
      });
    }

    if (window.SERENDIB_FIREBASE && typeof window.SERENDIB_FIREBASE.onAuthChange === 'function') {
      window.SERENDIB_FIREBASE.onAuthChange(applyUser);
    }
  }

  function boot() {
    init();
    syncHeaderAuth();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
