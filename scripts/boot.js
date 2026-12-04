/* Theme & language pre-hydration */
(function () {
  'use strict';
  try {
    var savedTheme = localStorage.getItem('serendib_theme_v1');
    var theme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    var meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#131A18' : '#F7F5F0');

    var savedLang = localStorage.getItem('serendib_lang_v1');
    var allowed = [
      'en', 'en-gb', 'ta', 'hi', 'fr', 'de', 'es', 'it', 'nl', 'pt', 'ru',
      'ja', 'ko', 'zh', 'ar', 'si', 'pl', 'tr', 'sv', 'th', 'id', 'vi', 'he'
    ];
    if (savedLang && allowed.indexOf(savedLang) !== -1) {
      document.documentElement.setAttribute('lang', savedLang);
      document.documentElement.setAttribute('dir', (savedLang === 'ar' || savedLang === 'he') ? 'rtl' : 'ltr');
    }
  } catch (e) {}
})();
