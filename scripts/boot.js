/* Theme & language pre-hydration */
(function () {
  'use strict';

  var ALLOWED_LANGS = [
    'en', 'en-gb', 'ta', 'hi', 'fr', 'de', 'es', 'it', 'nl', 'pt', 'ru',
    'ja', 'ko', 'zh', 'ar', 'si', 'pl', 'tr', 'sv', 'th', 'id', 'vi', 'he'
  ];

  // en and en-gb ship with every page; every other locale (~70 KB each) is
  // fetched only when that language is chosen.
  var STATIC_LANGS = { en: true, 'en-gb': true };

  // Script-specific fonts are large, so they are only requested when a
  // language that needs them is active (core fonts load from the <head>).
  var SCRIPT_FONTS = {
    ar: 'Noto+Naskh+Arabic:wght@400;500;600',
    hi: 'Noto+Sans+Devanagari:wght@400;500;600',
    ja: 'Noto+Sans+JP:wght@400;500;600',
    ko: 'Noto+Sans+KR:wght@400;500;600',
    zh: 'Noto+Sans+SC:wght@400;500;600'
  };
  var loadedFonts = {};
  window.SERENDIB_ENSURE_SCRIPT_FONT = function (code) {
    var family = SCRIPT_FONTS[code];
    if (!family || loadedFonts[code]) return;
    loadedFonts[code] = true;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' + family + '&display=swap';
    document.head.appendChild(link);
  };

  var currentSrc = (document.currentScript && document.currentScript.src) || '';
  var localeBase = currentSrc ? currentSrc.replace(/boot\.js(\?.*)?$/, 'locales/') : './scripts/locales/';
  var localeWaiters = {};

  // Loads ./scripts/locales/<code>.js once and calls cb(true|false) when the
  // locale is available (or failed). Safe to call repeatedly.
  window.SERENDIB_LOAD_LOCALE = function (code, cb) {
    cb = cb || function () {};
    if (window.SERENDIB_LOCALES && window.SERENDIB_LOCALES[code]) { cb(true); return; }
    if (STATIC_LANGS[code] || ALLOWED_LANGS.indexOf(code) === -1) { cb(false); return; }
    if (localeWaiters[code]) { localeWaiters[code].push(cb); return; }
    localeWaiters[code] = [cb];

    var done = function () {
      var ok = Boolean(window.SERENDIB_LOCALES && window.SERENDIB_LOCALES[code]);
      var list = localeWaiters[code] || [];
      localeWaiters[code] = null;
      list.forEach(function (fn) { try { fn(ok); } catch (e) {} });
    };
    var s = document.createElement('script');
    s.src = localeBase + code + '.js';
    s.async = true;
    s.onload = done;
    s.onerror = done;
    document.head.appendChild(s);
  };

  try {
    var savedTheme = localStorage.getItem('serendib_theme_v1');
    var theme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    var meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#131A18' : '#F7F5F0');

    var savedLang = localStorage.getItem('serendib_lang_v1');
    if (savedLang && ALLOWED_LANGS.indexOf(savedLang) !== -1) {
      document.documentElement.setAttribute('lang', savedLang);
      document.documentElement.setAttribute('dir', (savedLang === 'ar' || savedLang === 'he') ? 'rtl' : 'ltr');
      window.SERENDIB_ENSURE_SCRIPT_FONT(savedLang);
      // Start fetching the saved locale now so it is usually ready before the app boots.
      window.SERENDIB_LOAD_LOCALE(savedLang);
    }
  } catch (e) {}

  /* ------------------------------------------------------------------------
     Full-Screen "Launching Soon" Gate + Owner Preview Mode
     ------------------------------------------------------------------------ */
  var LAUNCH_GATE_ENABLED = true;
  var PREVIEW_STORAGE_KEY = 'seylom_owner_preview_v1';
  var PREVIEW_ACCESS_CODE = 'seylom2026';

  var pathname = (window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '';
  var isAdminRoute = pathname.indexOf('/admin') === 0 || pathname.indexOf('admin.html') !== -1;

  if (LAUNCH_GATE_ENABLED && !isAdminRoute) {
    var previewUnlocked = false;
    try {
      var qs = new URLSearchParams(window.location.search || '');
      if (qs.get('lock') === '1') {
        localStorage.removeItem(PREVIEW_STORAGE_KEY);
        qs.delete('lock');
        if (window.history && window.history.replaceState) {
          var cleanLockUrl = window.location.pathname + (qs.toString() ? '?' + qs.toString() : '') + (window.location.hash || '');
          window.history.replaceState(null, '', cleanLockUrl);
        }
      } else if (qs.get('preview') === PREVIEW_ACCESS_CODE) {
        localStorage.setItem(PREVIEW_STORAGE_KEY, '1');
        qs.delete('preview');
        if (window.history && window.history.replaceState) {
          var cleanPrevUrl = window.location.pathname + (qs.toString() ? '?' + qs.toString() : '') + (window.location.hash || '');
          window.history.replaceState(null, '', cleanPrevUrl);
        }
      }
      previewUnlocked = localStorage.getItem(PREVIEW_STORAGE_KEY) === '1';
    } catch (e) {}

    if (!previewUnlocked) {
      document.documentElement.classList.add('is-launch-gated');
      var mountLaunchGate = function () {
        if (!document.body || document.getElementById('seylom-launch-gate')) return;
        var gate = document.createElement('div');
        gate.id = 'seylom-launch-gate';
        gate.className = 'launch-gate';
        gate.setAttribute('role', 'region');
        gate.setAttribute('aria-label', 'Seylom Travels & Tours — Launching Soon');
        gate.innerHTML =
          '<div class="launch-gate__bg" aria-hidden="true"></div>' +
          '<div class="launch-gate__scrim" aria-hidden="true"></div>' +
          '<div class="launch-gate__shell">' +
            '<header class="launch-gate__top">' +
              '<span class="launch-gate__brand" id="lg-secret-brand">SEYLOM</span>' +
              '<span class="launch-gate__pill"><span class="launch-gate__dot" aria-hidden="true"></span>LAUNCHING SOON</span>' +
            '</header>' +
            '<div class="launch-gate__center">' +
              '<span class="launch-gate__kicker">SEYLOM TRAVELS &amp; TOURS &middot; SRI LANKA</span>' +
              '<h1 class="launch-gate__title">A New Standard for Private Journeys Across <em>Sri Lanka</em> Is Arriving Soon.</h1>' +
              '<p class="launch-gate__lead">We are putting the finishing touches on our digital travel studio — featuring private chauffeur-guided itineraries, scenic highland train routes, wildlife safaris, and curated coastal stays. Online trip requests and bookings will open shortly.</p>' +
              '<div class="launch-gate__pillars">' +
                '<div class="launch-gate__pillar"><strong>Private Chauffeur-Guides</strong><span>Island-wide bespoke road &amp; rail journeys</span></div>' +
                '<div class="launch-gate__pillar"><strong>40 Curated Destinations</strong><span>Cultural Triangle, Tea Hills, Safaris &amp; Surfing</span></div>' +
                '<div class="launch-gate__pillar"><strong>Bookings Opening Soon</strong><span>Pre-launch enquiries: <a href="mailto:travels@seylomlk.com">travels@seylomlk.com</a></span></div>' +
              '</div>' +
            '</div>' +
            '<footer class="launch-gate__foot">' +
              '<span>&copy; 2026 Seylom Travels &amp; Tours. All Rights Reserved.</span>' +
              '<form class="launch-gate__preview-form" id="lg-preview-form" hidden novalidate>' +
                '<input type="password" id="lg-preview-code" class="launch-gate__preview-input" placeholder="Access code" aria-label="Access code" autocomplete="off" />' +
                '<button type="submit" class="launch-gate__preview-btn">Enter</button>' +
                '<span class="launch-gate__preview-err" id="lg-preview-err" hidden>Invalid</span>' +
              '</form>' +
            '</footer>' +
          '</div>';

        document.body.appendChild(gate);

        var brandEl = document.getElementById('lg-secret-brand');
        var formEl = document.getElementById('lg-preview-form');
        var codeInp = document.getElementById('lg-preview-code');
        var errEl = document.getElementById('lg-preview-err');
        var tapCount = 0;
        var tapTimer = null;

        if (brandEl && formEl) {
          brandEl.addEventListener('click', function () {
            tapCount += 1;
            if (tapTimer) clearTimeout(tapTimer);
            if (tapCount >= 5) {
              tapCount = 0;
              formEl.hidden = !formEl.hidden;
              if (!formEl.hidden && codeInp) codeInp.focus();
              return;
            }
            tapTimer = setTimeout(function () { tapCount = 0; }, 2500);
          });
        }
        if (formEl && codeInp) {
          formEl.addEventListener('submit', function (ev) {
            ev.preventDefault();
            var val = (codeInp.value || '').trim();
            if (val === PREVIEW_ACCESS_CODE) {
              try { localStorage.setItem(PREVIEW_STORAGE_KEY, '1'); } catch (e) {}
              window.location.reload();
            } else if (errEl) {
              errEl.hidden = false;
              codeInp.value = '';
              codeInp.focus();
            }
          });
        }
      };

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountLaunchGate);
      } else {
        mountLaunchGate();
      }
    } else {
      var mountPreviewBadge = function () {
        if (!document.body || document.getElementById('seylom-preview-bar')) return;
        var badge = document.createElement('div');
        badge.id = 'seylom-preview-bar';
        badge.className = 'seylom-preview-bar';
        badge.innerHTML =
          '<span>Preview Mode</span>' +
          '<button type="button" id="seylom-preview-lock" class="seylom-preview-bar__btn">Show Launching Soon</button>';
        document.body.appendChild(badge);
        var lockBtn = document.getElementById('seylom-preview-lock');
        if (lockBtn) {
          lockBtn.addEventListener('click', function () {
            try { localStorage.removeItem(PREVIEW_STORAGE_KEY); } catch (e) {}
            window.location.reload();
          });
        }
      };

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountPreviewBadge);
      } else {
        mountPreviewBadge();
      }
    }
  }
})();
