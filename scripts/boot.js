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
      var CHAPTERS = [
        {
          num: '01',
          region: 'CULTURAL TRIANGLE',
          shortTitle: 'Cultural Triangle',
          shortMeta: 'Sigiriya & Sacred Cities',
          title: 'Sigiriya & Ancient Citadels',
          sub: '5th-century sky fortress, royal water gardens & UNESCO sacred capitals.',
          coords: '7.9570\u00B0 N, 80.7603\u00B0 E',
          img: '/assets/images/hero-sigiriya.jpg'
        },
        {
          num: '02',
          region: 'CEYLON TEA HIGHLANDS',
          shortTitle: 'Tea Highlands',
          shortMeta: 'Ella Nine Arch Rail',
          title: 'Nine Arch Rail & Cloud Estates',
          sub: 'Planters\u2019 bungalows, emerald tea ridges & iconic misty valley viaducts.',
          coords: '6.8768\u00B0 N, 81.0608\u00B0 E',
          img: '/assets/images/ella-train.jpg'
        },
        {
          num: '03',
          region: 'WILD NATIONAL PARKS',
          shortTitle: 'Wildlife Safaris',
          shortMeta: 'Yala & Udawalawe',
          title: 'Yala Leopards & Elephant Plains',
          sub: 'Private dawn naturalist game drives across Yala, Wilpattu & Udawalawe.',
          coords: '6.3728\u00B0 N, 81.5169\u00B0 E',
          img: '/assets/images/yala-leopard.jpg'
        },
        {
          num: '04',
          region: 'SOUTHERN & EAST COASTS',
          shortTitle: 'Coasts & Surfing',
          shortMeta: 'Galle, Villas & Reefs',
          title: 'Boutique Villas & Tropical Surf Bays',
          sub: 'Galle Fort heritage suites, palm-fringed coves & warm Indian Ocean point breaks.',
          coords: '5.9722\u00B0 N, 80.4265\u00B0 E',
          img: '/assets/images/hero-beach.jpg'
        }
      ];

      var mountLaunchGate = function () {
        if (!document.body || document.getElementById('seylom-launch-gate')) return;
        var gate = document.createElement('div');
        gate.id = 'seylom-launch-gate';
        gate.className = 'launch-gate';
        gate.setAttribute('role', 'region');
        gate.setAttribute('aria-label', 'Seylom Travels & Tours — Launching Soon');

        var bgSlidesHtml = '';
        var frameImgsHtml = '';
        var chapterBtnsHtml = '';
        for (var i = 0; i < CHAPTERS.length; i++) {
          var ch = CHAPTERS[i];
          var activeCls = i === 0 ? ' is-active' : '';
          bgSlidesHtml +=
            '<div class="launch-gate__bg-slide' + activeCls + '" data-lg-bg="' + i + '" style="background-image:url(\'' + ch.img + '\')"></div>';
          frameImgsHtml +=
            '<img class="launch-gate__frame-img' + activeCls + '" data-lg-img="' + i + '" src="' + ch.img + '" alt="' + ch.title + '" ' + (i === 0 ? 'loading="eager"' : 'loading="lazy"') + ' />';
          chapterBtnsHtml +=
            '<button type="button" class="launch-gate__chapter-btn' + activeCls + '" data-lg-select="' + i + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' +
              '<span class="launch-gate__chapter-top">' +
                '<span class="launch-gate__chapter-num">' + ch.num + '</span>' +
                '<span class="launch-gate__chapter-ind" aria-hidden="true"></span>' +
              '</span>' +
              '<strong class="launch-gate__chapter-name">' + ch.shortTitle + '</strong>' +
              '<span class="launch-gate__chapter-meta">' + ch.shortMeta + '</span>' +
            '</button>';
        }

        gate.innerHTML =
          '<div class="launch-gate__stage" aria-hidden="true">' + bgSlidesHtml + '</div>' +
          '<div class="launch-gate__scrim" aria-hidden="true"></div>' +
          '<div class="launch-gate__glow" aria-hidden="true"></div>' +
          '<div class="launch-gate__shell">' +
            '<header class="launch-gate__top">' +
              '<div class="launch-gate__brand-wrap">' +
                '<span class="launch-gate__brand" id="lg-secret-brand">SEYLOM</span>' +
                '<span class="launch-gate__brand-sep" aria-hidden="true"></span>' +
                '<span class="launch-gate__brand-sub">TRAVELS &amp; TOURS &middot; SRI LANKA</span>' +
              '</div>' +
              '<div class="launch-gate__top-meta">' +
                '<span class="launch-gate__clock" id="lg-colombo-clock">COLOMBO &middot; SRI LANKA</span>' +
                '<span class="launch-gate__pill"><span class="launch-gate__dot" aria-hidden="true"></span>LAUNCHING SOON</span>' +
              '</div>' +
            '</header>' +

            '<div class="launch-gate__grid">' +
              '<div class="launch-gate__editorial">' +
                '<div class="launch-gate__eyebrow-row">' +
                  '<span class="launch-gate__eyebrow-rule" aria-hidden="true"></span>' +
                  '<span class="launch-gate__kicker">PRIVATE ISLAND TRAVEL STUDIO &middot; 2026 EDITION</span>' +
                '</div>' +
                '<h1 class="launch-gate__title">A New Standard for Planning Private <em>Sri Lanka</em> Journeys Is Arriving Soon.</h1>' +
                '<p class="launch-gate__lead">Our upcoming smart travel platform combines bespoke private chauffeur-guided journeys with first-of-their-kind Sri Lanka digital tools — built to make route planning, local communication, and on-island travel effortless. Online bookings open shortly.</p>' +

                '<div class="launch-gate__actions">' +
                  '<a class="launch-gate__cta-primary" href="mailto:travels@seylomlk.com?subject=Pre-Launch%20Private%20Journey%20Enquiry%20%E2%80%94%20Seylom%20Travels">' +
                    '<span>Private Pre-Launch Enquiry</span>' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>' +
                  '</a>' +
                  '<div class="launch-gate__email-box">' +
                    '<span class="launch-gate__email-label">PRE-LAUNCH DESK</span>' +
                    '<div class="launch-gate__email-row">' +
                      '<a href="mailto:travels@seylomlk.com" class="launch-gate__email-link">travels@seylomlk.com</a>' +
                      '<button type="button" class="launch-gate__copy-btn" id="lg-copy-email">Copy</button>' +
                    '</div>' +
                  '</div>' +
                '</div>' +

                '<div class="launch-gate__pillars">' +
                  '<div class="launch-gate__pillar">' +
                    '<span class="launch-gate__pillar-tag">01 &middot; AI ROUTE ARCHITECT</span>' +
                    '<strong>Multilingual AI Trip Planner</strong>' +
                    '<span>Chat in any language to craft custom day-by-day Sri Lanka routes, stays &amp; dining</span>' +
                  '</div>' +
                  '<div class="launch-gate__pillar">' +
                    '<span class="launch-gate__pillar-tag">02 &middot; SMART TRIP BUILDER</span>' +
                    '<strong>40 Places &amp; Live Currency</strong>' +
                    '<span>Interactive island map, night counter, surf hubs &amp; real-time multi-currency rates</span>' +
                  '</div>' +
                  '<div class="launch-gate__pillar">' +
                    '<span class="launch-gate__pillar-tag">03 &middot; LOCAL LANGUAGE AI</span>' +
                    '<strong>Sinhala &amp; Tamil Live Cards</strong>' +
                    '<span>Translate any phrase or food allergy into full-screen local waiter &amp; travel cards</span>' +
                  '</div>' +
                  '<div class="launch-gate__pillar">' +
                    '<span class="launch-gate__pillar-tag">04 &middot; INSIDER SUITE &amp; OFFLINE</span>' +
                    '<strong>Train Seats, Radar &amp; Offline</strong>' +
                    '<span>Ella scenic train seat calculator, 12-month wildlife &amp; weather radar, fees &amp; offline access</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +

              '<aside class="launch-gate__showcase" aria-label="Sri Lanka Destination Preview">' +
                '<div class="launch-gate__frame">' +
                  frameImgsHtml +
                  '<div class="launch-gate__frame-scrim" aria-hidden="true"></div>' +
                  '<div class="launch-gate__frame-top">' +
                    '<span class="launch-gate__frame-tag" id="lg-chapter-tag">CHAPTER 01 / 04 &middot; CULTURAL TRIANGLE</span>' +
                    '<span class="launch-gate__frame-coords" id="lg-chapter-coords">7.9570&deg; N, 80.7603&deg; E</span>' +
                  '</div>' +
                  '<div class="launch-gate__frame-bottom">' +
                    '<h2 class="launch-gate__frame-title" id="lg-chapter-title">Sigiriya &amp; Ancient Citadels</h2>' +
                    '<p class="launch-gate__frame-sub" id="lg-chapter-sub">5th-century sky fortress, royal water gardens &amp; UNESCO sacred capitals.</p>' +
                  '</div>' +
                  '<div class="launch-gate__progress" aria-hidden="true"><span class="launch-gate__progress-fill" id="lg-progress-fill"></span></div>' +
                '</div>' +
                '<div class="launch-gate__chapters" role="tablist" aria-label="Preview Sri Lanka Regions">' +
                  chapterBtnsHtml +
                '</div>' +
              '</aside>' +
            '</div>' +

            '<footer class="launch-gate__foot">' +
              '<span>&copy; 2026 Seylom Travels &amp; Tours. All Rights Reserved.</span>' +
              '<div class="launch-gate__foot-right">' +
                '<span class="launch-gate__foot-note">Colombo, Sri Lanka &middot; Digital Platform Opening Soon</span>' +
                '<form class="launch-gate__preview-form" id="lg-preview-form" hidden novalidate>' +
                  '<input type="password" id="lg-preview-code" class="launch-gate__preview-input" placeholder="Access code" aria-label="Access code" autocomplete="off" />' +
                  '<button type="submit" class="launch-gate__preview-btn">Enter</button>' +
                  '<span class="launch-gate__preview-err" id="lg-preview-err" hidden>Invalid</span>' +
                '</form>' +
              '</div>' +
            '</footer>' +
          '</div>';

        document.body.appendChild(gate);

        /* Live Colombo local time readout */
        var clockEl = document.getElementById('lg-colombo-clock');
        var updateColomboClock = function () {
          if (!clockEl) return;
          try {
            var fmt = new Intl.DateTimeFormat('en-US', {
              timeZone: 'Asia/Colombo',
              hour: '2-digit',
              minute: '2-digit',
              hour12: true
            });
            clockEl.textContent = 'COLOMBO \u00B7 ' + fmt.format(new Date()) + ' IST';
          } catch (e) {}
        };
        updateColomboClock();
        setInterval(updateColomboClock, 30000);

        /* Copy email micro-action */
        var copyBtn = document.getElementById('lg-copy-email');
        if (copyBtn) {
          copyBtn.addEventListener('click', function () {
            var emailText = 'travels@seylomlk.com';
            var markCopied = function () {
              copyBtn.textContent = 'Copied';
              copyBtn.classList.add('is-copied');
              setTimeout(function () {
                copyBtn.textContent = 'Copy';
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

        /* Interactive 4-chapter showcase + ambient background cycle */
        var activeIdx = 0;
        var cycleTimer = null;
        var bgSlides = gate.querySelectorAll('[data-lg-bg]');
        var frameImgs = gate.querySelectorAll('[data-lg-img]');
        var chapterBtns = gate.querySelectorAll('[data-lg-select]');
        var tagEl = document.getElementById('lg-chapter-tag');
        var coordsEl = document.getElementById('lg-chapter-coords');
        var titleEl = document.getElementById('lg-chapter-title');
        var subEl = document.getElementById('lg-chapter-sub');
        var progEl = document.getElementById('lg-progress-fill');

        var restartProgress = function () {
          if (!progEl) return;
          progEl.classList.remove('is-running');
          void progEl.offsetWidth;
          progEl.classList.add('is-running');
        };

        var setChapter = function (idx) {
          activeIdx = ((idx % CHAPTERS.length) + CHAPTERS.length) % CHAPTERS.length;
          var item = CHAPTERS[activeIdx];
          for (var j = 0; j < CHAPTERS.length; j++) {
            var isAct = j === activeIdx;
            if (bgSlides[j]) bgSlides[j].classList.toggle('is-active', isAct);
            if (frameImgs[j]) frameImgs[j].classList.toggle('is-active', isAct);
            if (chapterBtns[j]) {
              chapterBtns[j].classList.toggle('is-active', isAct);
              chapterBtns[j].setAttribute('aria-pressed', isAct ? 'true' : 'false');
            }
          }
          if (tagEl) tagEl.textContent = 'CHAPTER ' + item.num + ' / 04 \u00B7 ' + item.region;
          if (coordsEl) coordsEl.textContent = item.coords;
          if (titleEl) titleEl.textContent = item.title;
          if (subEl) subEl.textContent = item.sub;
          restartProgress();
        };

        var startCycle = function () {
          if (cycleTimer) clearInterval(cycleTimer);
          restartProgress();
          cycleTimer = setInterval(function () {
            setChapter(activeIdx + 1);
          }, 6800);
        };

        for (var k = 0; k < chapterBtns.length; k++) {
          (function (idx) {
            chapterBtns[idx].addEventListener('click', function () {
              setChapter(idx);
              startCycle();
            });
          })(k);
        }
        startCycle();

        /* Secret 5-tap unlock on SEYLOM wordmark */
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
