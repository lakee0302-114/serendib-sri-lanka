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
      var SCENES = [
        { img: '/assets/images/hero-sigiriya.jpg', label: 'Sigiriya', caption: 'Sigiriya Rock Fortress, Cultural Triangle', pos: 'center 38%' },
        { img: '/assets/images/ella-train.jpg', label: 'Ella', caption: 'Nine Arch Bridge, Hill Country Rail', pos: 'center 48%' },
        { img: '/assets/images/hero-tea-estate.jpg', label: 'Tea Hills', caption: 'Ceylon Tea Highlands, Nuwara Eliya', pos: 'center 50%' },
        { img: '/assets/images/hero-beach.jpg', label: 'South Coast', caption: 'Palm Coastline, Southern Sri Lanka', pos: 'center 55%' }
      ];

      var mountLaunchGate = function () {
        if (!document.body || document.getElementById('seylom-launch-gate')) return;
        var gate = document.createElement('div');
        gate.id = 'seylom-launch-gate';
        gate.className = 'launch-gate';
        gate.setAttribute('role', 'region');
        gate.setAttribute('aria-label', 'Seylom Travels & Tours');

        var bgSlidesHtml = '';
        var sceneBtnsHtml = '';
        for (var i = 0; i < SCENES.length; i++) {
          bgSlidesHtml +=
            '<div class="launch-gate__bg-slide' + (i === 0 ? ' is-active' : '') + '" data-lg-bg="' + i + '" style="background-image:url(\'' + SCENES[i].img + '\');background-position:' + SCENES[i].pos + '"></div>';
          sceneBtnsHtml +=
            '<button type="button" class="launch-gate__scene-btn' + (i === 0 ? ' is-active' : '') + '" data-lg-scene="' + i + '">' + SCENES[i].label + '</button>';
        }

        gate.innerHTML =
          '<div class="launch-gate__stage" aria-hidden="true">' + bgSlidesHtml + '</div>' +
          '<div class="launch-gate__scrim" aria-hidden="true"></div>' +
          '<div class="launch-gate__shell">' +
            '<header class="launch-gate__top">' +
              '<div class="launch-gate__brand-wrap">' +
                '<span class="launch-gate__brand">SEYLOM</span>' +
                '<span class="launch-gate__brand-sep" aria-hidden="true"></span>' +
                '<span class="launch-gate__brand-sub">Seylom Travels &amp; Tours</span>' +
              '</div>' +
              '<span class="launch-gate__status">Website Launching Soon</span>' +
            '</header>' +

            '<div class="launch-gate__body">' +
              '<div class="launch-gate__intro">' +
                '<p class="launch-gate__overtitle">Private Journeys in Sri Lanka</p>' +
                '<h1 class="launch-gate__title">Tailor-Made Travel Across <em>Sri Lanka,</em> Opening Soon.</h1>' +
                '<p class="launch-gate__lead">We are putting the final touches on our website for private chauffeur-guided tours, scenic hill-country train journeys, wildlife safaris, surf coasts, and boutique stays. Online trip planning and bookings will open shortly.</p>' +

                '<div class="launch-gate__bar">' +
                  '<div class="launch-gate__contact">' +
                    '<a class="launch-gate__cta-primary" href="mailto:travels@seylomlk.com?subject=Private%20Sri%20Lanka%20Tour%20Enquiry">' +
                      '<span>Enquire: travels@seylomlk.com</span>' +
                    '</a>' +
                    '<button type="button" class="launch-gate__copy-btn" id="lg-copy-email">Copy email</button>' +
                  '</div>' +
                  '<div class="launch-gate__scenes" aria-label="Photographs of Sri Lanka">' +
                    sceneBtnsHtml +
                  '</div>' +
                '</div>' +
              '</div>' +

              '<div class="launch-gate__ledger" aria-label="What is coming on our website">' +
                '<div class="launch-gate__ledger-item">' +
                  '<strong>Multilingual Route Planner</strong>' +
                  '<span>Chat in your own language to shape a custom day-by-day Sri Lanka route with hotel and dining ideas.</span>' +
                '</div>' +
                '<div class="launch-gate__ledger-item">' +
                  '<strong>40 Destinations &amp; Live Currency</strong>' +
                  '<span>Interactive island map covering heritage sites, tea hills, safaris, and surf bays in your preferred currency.</span>' +
                '</div>' +
                '<div class="launch-gate__ledger-item">' +
                  '<strong>Sinhala &amp; Tamil Travel Cards</strong>' +
                  '<span>Convert any phrase or food allergy note into clear Sinhala and Tamil cards to show local staff.</span>' +
                '</div>' +
                '<div class="launch-gate__ledger-item">' +
                  '<strong>Train Seats, Seasons &amp; Offline</strong>' +
                  '<span>Ella train seat guide, monthly wildlife and weather calendar, monument ticket fees, and offline access.</span>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<footer class="launch-gate__foot">' +
              '<span>&copy; 2026 Seylom Travels &amp; Tours. All Rights Reserved.</span>' +
              '<span class="launch-gate__caption" id="lg-photo-caption">' + SCENES[0].caption + '</span>' +
            '</footer>' +
          '</div>';

        document.body.appendChild(gate);

        /* Copy email micro-action */
        var copyBtn = document.getElementById('lg-copy-email');
        if (copyBtn) {
          copyBtn.addEventListener('click', function () {
            var emailText = 'travels@seylomlk.com';
            var markCopied = function () {
              copyBtn.textContent = 'Email copied';
              copyBtn.classList.add('is-copied');
              setTimeout(function () {
                copyBtn.textContent = 'Copy email';
                copyBtn.classList.remove('is-copied');
              }, 2000);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(emailText).then(markCopied).catch(function () {});
            } else {
              try {
                var ta = document.createElement('textarea');
                ta.value = emailText;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
                markCopied();
              } catch (e) {}
            }
          });
        }

        /* Scene switcher & gentle photographic crossfade */
        var activeIdx = 0;
        var bgSlides = gate.querySelectorAll('[data-lg-bg]');
        var sceneBtns = gate.querySelectorAll('[data-lg-scene]');
        var captionEl = document.getElementById('lg-photo-caption');
        var timer = null;

        var showScene = function (idx) {
          activeIdx = ((idx % SCENES.length) + SCENES.length) % SCENES.length;
          for (var j = 0; j < SCENES.length; j++) {
            var on = j === activeIdx;
            if (bgSlides[j]) bgSlides[j].classList.toggle('is-active', on);
            if (sceneBtns[j]) sceneBtns[j].classList.toggle('is-active', on);
          }
          if (captionEl) captionEl.textContent = SCENES[activeIdx].caption;
        };

        var startTimer = function () {
          if (timer) clearInterval(timer);
          timer = setInterval(function () {
            showScene(activeIdx + 1);
          }, 7200);
        };

        for (var k = 0; k < sceneBtns.length; k++) {
          (function (idx) {
            sceneBtns[idx].addEventListener('click', function () {
              showScene(idx);
              startTimer();
            });
          })(k);
        }
        startTimer();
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
