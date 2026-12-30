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
        { img: '/assets/images/hero-sigiriya.jpg', pos: 'center 38%' },
        { img: '/assets/images/ella-train.jpg', pos: 'center 48%' },
        { img: '/assets/images/hero-tea-estate.jpg', pos: 'center 50%' },
        { img: '/assets/images/hero-beach.jpg', pos: 'center 55%' }
      ];

      var mountLaunchGate = function () {
        if (!document.body || document.getElementById('seylom-launch-gate')) return;
        var gate = document.createElement('div');
        gate.id = 'seylom-launch-gate';
        gate.className = 'launch-gate';
        gate.setAttribute('role', 'region');
        gate.setAttribute('aria-label', 'Seylom Travels & Tours');

        var bgSlidesHtml = '';
        for (var i = 0; i < SCENES.length; i++) {
          bgSlidesHtml +=
            '<div class="launch-gate__bg-slide' + (i === 0 ? ' is-active' : '') + '" data-lg-bg="' + i + '" style="background-image:url(\'' + SCENES[i].img + '\');background-position:' + SCENES[i].pos + '"></div>';
        }

        gate.innerHTML =
          '<div class="launch-gate__stage" aria-hidden="true">' + bgSlidesHtml + '</div>' +
          '<div class="launch-gate__scrim" aria-hidden="true"></div>' +
          '<div class="launch-gate__shell">' +
            '<header class="launch-gate__top">' +
              '<div class="launch-gate__brand-wrap">' +
                '<img src="/assets/images/seylom-logo-light.png" alt="Seylom Travels &amp; Tours" class="launch-gate__logo" width="900" height="256" />' +
              '</div>' +
              '<span class="launch-gate__status">Coming Soon</span>' +
            '</header>' +

            '<div class="launch-gate__body">' +
              '<div class="launch-gate__intro">' +
                '<p class="launch-gate__overtitle">Private Luxury &amp; Bespoke Journeys &middot; Sri Lanka</p>' +
                '<h1 class="launch-gate__title">Experience <em>Sri Lanka,</em> Effortlessly Curated.</h1>' +
                '<p class="launch-gate__lead">From private airport reception to your departure lounge, our island specialists orchestrate every moment of your stay. Journey in a private air-conditioned vehicle with your dedicated licensed chauffeur-guide, handpicked boutique retreats, scenic highland rail seats, and private wildlife safaris. Online reservations open shortly.</p>' +

                '<div class="launch-gate__bar">' +
                  '<div class="launch-gate__contact">' +
                    '<a class="launch-gate__cta-primary" href="mailto:travels@seylomlk.com?subject=Private%20Sri%20Lanka%20Journey%20Enquiry">' +
                      '<span>Private Enquiries: travels@seylomlk.com</span>' +
                    '</a>' +
                    '<button type="button" class="launch-gate__copy-btn" id="lg-copy-email">Copy email</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +

              '<div class="launch-gate__features-wrap" aria-label="How we take care of your trip">' +
                '<p class="launch-gate__features-label">Signature inclusions &amp; what awaits on our new platform</p>' +
                '<div class="launch-gate__ledger">' +
                  '<div class="launch-gate__ledger-item">' +
                    '<span class="launch-gate__item-tag">Private Fleet &amp; Guide</span>' +
                    '<strong>Dedicated Chauffeur-Guide</strong>' +
                    '<span>Travel seamlessly in a private A/C sedan, SUV, luxury van, or mini-coach with a licensed guide fluent in your language, from touchdown to departure.</span>' +
                  '</div>' +
                  '<div class="launch-gate__ledger-item">' +
                    '<span class="launch-gate__item-tag">Concierge Care</span>' +
                    '<strong>Boutique Stays, Rail &amp; Safaris</strong>' +
                    '<span>Flight-tracked airport welcome, handpicked luxury hotels &amp; villas, scenic Ella rail seats with luggage transfer, and private 4x4 safaris.</span>' +
                  '</div>' +
                  '<div class="launch-gate__ledger-item">' +
                    '<span class="launch-gate__item-tag">41 Destinations</span>' +
                    '<strong>41 Curated Gems &amp; Live Rates</strong>' +
                    '<span>Explore Sigiriya, Ella, Ambuluwawa Tower, Galle, Yala, and southern surf breaks &mdash; tailor your bespoke route on our map in your currency.</span>' +
                  '</div>' +
                  '<div class="launch-gate__ledger-item">' +
                    '<span class="launch-gate__item-tag">24/7 Concierge</span>' +
                    '<strong>On-Island Support &amp; Travel Suite</strong>' +
                    '<span>Instant Sinhala &amp; Tamil dining-allergy cards, live regional weather, offline island guides, and our Colombo concierge desk on call 24/7.</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<footer class="launch-gate__foot">' +
              '<span>&copy; 2026 Seylom Travels &amp; Tours. All Rights Reserved.</span>' +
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

        /* Gentle background photo crossfade */
        var activeIdx = 0;
        var bgSlides = gate.querySelectorAll('[data-lg-bg]');
        if (bgSlides.length > 1) {
          setInterval(function () {
            activeIdx = (activeIdx + 1) % SCENES.length;
            for (var j = 0; j < bgSlides.length; j++) {
              bgSlides[j].classList.toggle('is-active', j === activeIdx);
            }
          }, 7200);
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
