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
})();
