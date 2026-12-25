/* ==========================================================================
   SEYLOM TRAVELS — Extended Travel Suite Controller
   Real-Time Live FX Pricing (Hotels, Villas, Traditional Foods, Activities &
   Planner), Live Weather, Leaflet Map, Festivals, Guides, Gallery, Reviews,
   Share Link, PDF Export & PWA
   ========================================================================== */
(function () {
  'use strict';

  var EXTRAS = window.SERENDIB_EXTRAS;
  if (!EXTRAS) return;

  var CURRENCY_STORAGE_KEY = 'serendib_currency_v1';
  var RATES_CACHE_KEY = 'serendib_fx_rates_v3';
  var WEATHER_CACHE_PREFIX = 'serendib_wx_v1_';

  var state = {
    currency: loadCurrency(),
    rates: cloneRates(EXTRAS.CURRENCIES),
    fxLive: false,
    fxUpdatedTs: 0,
    weatherHub: 'colombo',
    activityCat: 'all',
    activitiesExpanded: false,
    festivalMonth: 'all',
    galleryCat: 'all',
    lightboxIdx: 0,
    mapLayer: 'places',
    leafletMap: null,
    leafletLayerGroup: null
  };

  function cloneRates(map) {
    var out = {};
    Object.keys(map).forEach(function (k) {
      out[k] = Object.assign({}, map[k]);
    });
    return out;
  }

  function loadCurrency() {
    try {
      var saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (saved && EXTRAS.CURRENCIES[saved]) return saved;
    } catch (e) {}
    return 'USD';
  }

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var ZERO_DECIMAL_CURRENCIES = { LKR: true, INR: true, JPY: true };

  function formatPrice(usdAmount, allowCents) {
    var cur = state.rates[state.currency] || state.rates.USD;
    var raw = Number(usdAmount || 0) * cur.rate;
    var useCents = Boolean(allowCents) && !ZERO_DECIMAL_CURRENCIES[cur.code] && raw < 25;
    if (useCents) {
      var fixed = (Math.round(raw * 20) / 20).toFixed(2);
      return cur.symbol + fixed;
    }
    var rounded = cur.code === 'LKR' ? Math.round(raw / 50) * 50 : Math.round(raw);
    if (rounded <= 0 && raw > 0) rounded = Math.max(1, Math.round(raw));
    try {
      return cur.symbol + rounded.toLocaleString('en-US');
    } catch (e) {
      return cur.symbol + String(rounded);
    }
  }

  function formatLkrRange(minLkr, maxLkr) {
    var lkrRate = (state.rates.LKR && state.rates.LKR.rate) || 298;
    var cur = state.rates[state.currency] || state.rates.USD;
    if (cur.code === 'LKR') {
      return 'Rs ' + Number(minLkr).toLocaleString('en-US') + ' – ' + Number(maxLkr).toLocaleString('en-US');
    }
    var minUsd = Number(minLkr) / lkrRate;
    var maxUsd = Number(maxLkr) / lkrRate;
    return formatPrice(minUsd, true) + ' – ' + formatPrice(maxUsd, true);
  }

  function getHotelUsd(name, starsFallback) {
    if (name && EXTRAS.HOTEL_PRICES_USD && EXTRAS.HOTEL_PRICES_USD[name]) {
      return EXTRAS.HOTEL_PRICES_USD[name];
    }
    var R = EXTRAS.PRICE_RATES_USD.staysPerNightPerRoom.hotels;
    return R[String(starsFallback)] || R.all;
  }

  function getVillaUsd(name, tierFallback) {
    if (name && EXTRAS.VILLA_PRICES_USD && EXTRAS.VILLA_PRICES_USD[name]) {
      return EXTRAS.VILLA_PRICES_USD[name];
    }
    var R = EXTRAS.PRICE_RATES_USD.staysPerNightPerRoom.boutique;
    var key = tierFallback === 'semiLuxury' ? 'semi' : tierFallback;
    return R[key] || R.all;
  }

  function getStayUsdByName(name) {
    if (!name) return 0;
    if (EXTRAS.HOTEL_PRICES_USD && EXTRAS.HOTEL_PRICES_USD[name]) return EXTRAS.HOTEL_PRICES_USD[name];
    if (EXTRAS.VILLA_PRICES_USD && EXTRAS.VILLA_PRICES_USD[name]) return EXTRAS.VILLA_PRICES_USD[name];
    return 0;
  }

  /* ------------------------------------------------------------------------
     #1 Real-Time Live FX Rate Engine + Header Currency Switcher
     ------------------------------------------------------------------------ */
  function refreshLiveRates(forceNetwork) {
    if (!forceNetwork) {
      try {
        var cached = JSON.parse(localStorage.getItem(RATES_CACHE_KEY) || 'null');
        if (cached && cached.ts && cached.rates) {
          applyRatesMap(cached.rates, cached.ts);
          // Still fetch fresh rates if cache is older than 3 minutes
          if (Date.now() - cached.ts < 3 * 60 * 1000) {
            onCurrencyUpdated();
            return;
          }
        }
      } catch (e) {}
    }

    if (typeof fetch !== 'function') return;

    fetch('https://api.coinbase.com/v2/exchange-rates?currency=USD', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('realtime fx failed')); })
      .then(function (json) {
        if (!json || !json.data || !json.data.rates) throw new Error('invalid realtime fx');
        saveAndApplyLiveRates(json.data.rates);
      })
      .catch(function () {
        fetch('https://open.er-api.com/v6/latest/USD', { cache: 'no-store' })
          .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('primary fx failed')); })
          .then(function (json) {
            if (!json || !json.rates) throw new Error('invalid fx payload');
            saveAndApplyLiveRates(json.rates);
          })
          .catch(function () {
            fetch('https://api.frankfurter.dev/v1/latest?base=USD')
              .then(function (r) { return r.ok ? r.json() : null; })
              .then(function (json) {
                if (json && json.rates) saveAndApplyLiveRates(json.rates);
              })
              .catch(function () {});
          });
      });
  }

  function saveAndApplyLiveRates(ratesObj) {
    var now = Date.now();
    applyRatesMap(ratesObj, now);
    try {
      localStorage.setItem(RATES_CACHE_KEY, JSON.stringify({ ts: now, rates: ratesObj }));
    } catch (e) {}
    updateCurrencyHeaderBadge();
    renderCurrencyOptions(document.getElementById('currency-popover'));
    onCurrencyUpdated();
  }

  function applyRatesMap(ratesObj, ts) {
    Object.keys(state.rates).forEach(function (code) {
      var num = Number(ratesObj[code]);
      if (Number.isFinite(num) && num > 0) {
        state.rates[code].rate = num;
      }
    });
    state.fxLive = true;
    state.fxUpdatedTs = ts || Date.now();
  }

  function getFxStatusLine() {
    var lkr = (state.rates.LKR && state.rates.LKR.rate) ? state.rates.LKR.rate.toFixed(2) : '333.50';
    if (!state.fxLive) return 'FX · 1 USD ≈ Rs ' + lkr;
    var mins = Math.max(0, Math.round((Date.now() - state.fxUpdatedTs) / 60000));
    var ago = mins <= 1 ? 'live now' : (mins + 'm ago');
    return 'Live FX (' + ago + ') · 1 USD = Rs ' + lkr;
  }

  function updateCurrencyHeaderBadge() {
    var curObj = state.rates[state.currency] || state.rates.USD || { symbol: '$', code: 'USD' };
    var sym = String(curObj.symbol || '$').trim();
    var symEl = document.getElementById('currency-sym');
    if (symEl) symEl.textContent = sym;
    var badge = document.getElementById('currency-badge');
    if (badge) badge.textContent = state.currency;
    var dot = document.getElementById('currency-live-dot');
    if (dot) {
      dot.classList.toggle('is-live', state.fxLive);
      dot.title = getFxStatusLine();
    }
    syncMobileMenuCurrencyBar();
    syncPhoneQuickCurrencyBar();
  }

  function syncPhoneQuickCurrencyBar() {
    var box = document.getElementById('phone-quick-currencies');
    if (!box) return;
    box.querySelectorAll('[data-quick-cur]').forEach(function (btn) {
      var on = btn.getAttribute('data-quick-cur') === state.currency;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function mountPhoneQuickCurrencyBar() {
    var box = document.getElementById('phone-quick-currencies');
    if (!box || box.dataset.bound) return;
    box.dataset.bound = '1';
    box.querySelectorAll('[data-quick-cur]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.currency = btn.getAttribute('data-quick-cur');
        try { localStorage.setItem(CURRENCY_STORAGE_KEY, state.currency); } catch (e) {}
        updateCurrencyHeaderBadge();
        renderCurrencyOptions(document.getElementById('currency-popover'));
        onCurrencyUpdated();
      });
    });
    var moreBtn = document.getElementById('phone-cur-more');
    if (moreBtn) {
      moreBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var trigger = document.getElementById('currency-trigger');
        var popover = document.getElementById('currency-popover');
        if (popover) {
          renderCurrencyOptions(popover);
          popover.hidden = false;
          if (trigger) trigger.setAttribute('aria-expanded', 'true');
        }
      });
    }
    syncPhoneQuickCurrencyBar();
  }

  function syncMobileMenuCurrencyBar() {
    var bar = document.getElementById('mobile-nav-currency-bar');
    if (!bar) return;
    bar.querySelectorAll('[data-mob-currency]').forEach(function (btn) {
      var on = btn.getAttribute('data-mob-currency') === state.currency;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function mountMobileMenuCurrencyBar() {
    var mobileNav = document.getElementById('mobile-nav');
    if (!mobileNav || document.getElementById('mobile-nav-currency-wrap')) return;

    var box = document.createElement('div');
    box.className = 'mobile-nav__currency';
    box.id = 'mobile-nav-currency-wrap';
    var codes = Object.keys(state.rates);
    box.innerHTML =
      '<div class="mobile-nav__currency-label">CURRENCY</div>' +
      '<div class="mobile-nav__currency-chips" id="mobile-nav-currency-bar" role="group" aria-label="Select currency">' +
      codes.map(function (code) {
        var c = state.rates[code];
        var active = code === state.currency ? ' is-active' : '';
        return '<button type="button" class="mobile-nav__currency-chip' + active + '" data-mob-currency="' + esc(code) + '" aria-pressed="' + (code === state.currency ? 'true' : 'false') + '">' +
          '<span class="mobile-nav__currency-sym">' + esc(String(c.symbol || '').trim()) + '</span> ' + esc(code) +
          '</button>';
      }).join('') +
      '</div>';

    var footer = mobileNav.querySelector('.mobile-nav__footer');
    if (footer && footer.parentNode === mobileNav) {
      mobileNav.insertBefore(box, footer);
    } else {
      mobileNav.appendChild(box);
    }

    box.querySelectorAll('[data-mob-currency]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.currency = btn.getAttribute('data-mob-currency');
        try { localStorage.setItem(CURRENCY_STORAGE_KEY, state.currency); } catch (e) {}
        updateCurrencyHeaderBadge();
        renderCurrencyOptions(document.getElementById('currency-popover'));
        onCurrencyUpdated();
      });
    });
  }

  function positionCurrencyPopover(trigger, popover) {
    if (!trigger || !popover) return;
    var rect = trigger.getBoundingClientRect();
    var topPx = Math.max(54, Math.round(rect.bottom + 8));
    popover.style.top = topPx + 'px';
    if (window.innerWidth <= 639) {
      popover.style.left = '12px';
      popover.style.right = '12px';
    } else {
      popover.style.left = 'auto';
      var rightPx = Math.max(12, Math.round(window.innerWidth - rect.right));
      popover.style.right = rightPx + 'px';
    }
  }

  function initCurrencySwitcher() {
    mountMobileMenuCurrencyBar();
    mountPhoneQuickCurrencyBar();
    var actions = document.querySelector('.header-actions');
    var trigger = document.getElementById('currency-trigger');
    var popover = document.getElementById('currency-popover');

    if (!trigger && actions) {
      var curObj = state.rates[state.currency] || state.rates.USD || { symbol: '$', code: 'USD' };
      var wrap = document.createElement('div');
      wrap.className = 'currency-wrap';
      wrap.innerHTML =
        '<button type="button" class="icon-pill-btn currency-pill-btn" id="currency-trigger" aria-haspopup="true" aria-expanded="false" aria-controls="currency-popover" aria-label="Select currency" title="Real-Time Currency Converter">' +
        '<span class="live-fx-dot" id="currency-live-dot" aria-hidden="true"></span>' +
        '<span class="currency-pill-sym" id="currency-sym">' + esc(String(curObj.symbol || '$').trim()) + '</span>' +
        '<span id="currency-badge">' + esc(state.currency) + '</span>' +
        '<svg class="currency-pill-caret" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
        '</button>';

      var langWrap = actions.querySelector('.lang-wrap');
      if (langWrap && langWrap.parentNode === actions) {
        actions.insertBefore(wrap, langWrap.nextSibling);
      } else {
        actions.insertBefore(wrap, actions.firstChild);
      }
      trigger = document.getElementById('currency-trigger');
    }

    if (!popover) {
      popover = document.createElement('div');
      popover.className = 'currency-popover';
      popover.id = 'currency-popover';
      popover.setAttribute('role', 'menu');
      popover.setAttribute('aria-label', 'Currency Selector');
      popover.hidden = true;
    }

    // Portal popover directly to document.body so header backdrop-filter / z-index never traps or clips it
    if (popover.parentNode !== document.body) {
      document.body.appendChild(popover);
    }

    if (!trigger || document.documentElement.dataset.currencyDelegated) {
      updateCurrencyHeaderBadge();
      renderCurrencyOptions(popover);
      return;
    }
    document.documentElement.dataset.currencyDelegated = '1';

    updateCurrencyHeaderBadge();
    renderCurrencyOptions(popover);

    function openOrTogglePopover(btn) {
      var pop = document.getElementById('currency-popover');
      if (!pop || !btn) return;
      var langPop = document.getElementById('lang-popover');
      var langTrig = document.getElementById('lang-trigger');
      if (langPop && !langPop.hidden) {
        langPop.hidden = true;
        if (langTrig) langTrig.setAttribute('aria-expanded', 'false');
      }
      var willOpen = pop.hidden;
      if (willOpen) {
        renderCurrencyOptions(pop);
        positionCurrencyPopover(btn, pop);
        pop.hidden = false;
        btn.setAttribute('aria-expanded', 'true');
      } else {
        pop.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
      }
    }

    document.addEventListener('click', function (e) {
      var trigBtn = e.target && e.target.closest ? e.target.closest('#currency-trigger') : null;
      if (trigBtn) {
        e.preventDefault();
        e.stopPropagation();
        openOrTogglePopover(trigBtn);
        return;
      }
      var moreBtn = e.target && e.target.closest ? e.target.closest('#phone-cur-more') : null;
      if (moreBtn) {
        e.preventDefault();
        e.stopPropagation();
        var mainTrig = document.getElementById('currency-trigger') || moreBtn;
        var pop = document.getElementById('currency-popover');
        if (pop) {
          renderCurrencyOptions(pop);
          positionCurrencyPopover(mainTrig, pop);
          pop.hidden = false;
          if (mainTrig.id === 'currency-trigger') mainTrig.setAttribute('aria-expanded', 'true');
        }
        return;
      }
      var popEl = document.getElementById('currency-popover');
      var mainBtn = document.getElementById('currency-trigger');
      if (popEl && !popEl.hidden && !popEl.contains(e.target)) {
        popEl.hidden = true;
        if (mainBtn) mainBtn.setAttribute('aria-expanded', 'false');
      }
    });

    window.addEventListener('resize', function () {
      var popEl = document.getElementById('currency-popover');
      var mainBtn = document.getElementById('currency-trigger');
      if (popEl && !popEl.hidden && mainBtn) {
        positionCurrencyPopover(mainBtn, popEl);
      }
    });

    document.addEventListener('keydown', function (e) {
      var popEl = document.getElementById('currency-popover');
      var mainBtn = document.getElementById('currency-trigger');
      if (e.key === 'Escape' && popEl && !popEl.hidden) {
        popEl.hidden = true;
        if (mainBtn) mainBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function renderCurrencyOptions(popover) {
    if (!popover) return;
    var optsHtml = Object.keys(state.rates).map(function (code) {
      var c = state.rates[code];
      var active = code === state.currency ? ' is-active' : '';
      return '<button type="button" class="currency-option' + active + '" data-pick-currency="' + esc(code) + '" role="menuitem">' +
        '<span>' + esc(code) + ' · ' + esc(c.name) + '</span>' +
        '<span class="currency-option__sym">' + esc(c.symbol.trim()) + '</span>' +
        '</button>';
    }).join('');

    popover.innerHTML =
      '<div class="currency-fx-bar">' +
      '<span><span class="live-fx-dot ' + (state.fxLive ? 'is-live' : '') + '"></span> ' + esc(getFxStatusLine()) + '</span>' +
      '<button type="button" class="currency-fx-refresh" id="currency-fx-refresh" title="Refresh live exchange rates">↻</button>' +
      '</div>' +
      optsHtml;

    var refBtn = popover.querySelector('#currency-fx-refresh');
    if (refBtn) {
      refBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        refBtn.textContent = '…';
        refreshLiveRates(true);
      });
    }

    popover.querySelectorAll('[data-pick-currency]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        state.currency = btn.dataset.pickCurrency;
        try { localStorage.setItem(CURRENCY_STORAGE_KEY, state.currency); } catch (e) {}
        updateCurrencyHeaderBadge();
        renderCurrencyOptions(popover);
        popover.hidden = true;
        var trigger = document.getElementById('currency-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
        onCurrencyUpdated();
      });
    });
  }

  function onCurrencyUpdated() {
    updateRealTimeCatalogPrices();
    renderActivities();
    renderPlanPriceEstimator();
    try {
      window.dispatchEvent(new CustomEvent('serendib:currency-change', { detail: { currency: state.currency } }));
    } catch (e) {}
  }

  /* ------------------------------------------------------------------------
     Real-Time Live Prices on Hotels, Villas, Traditional Foods, Dossier & Planner
     ------------------------------------------------------------------------ */
  function updateRealTimeCatalogPrices() {
    var fxTip = getFxStatusLine();

    // 1. Hotels Section (#hotels-grid)
    document.querySelectorAll('#hotels-grid .hotel-card').forEach(function (card) {
      var hName = card.getAttribute('data-hotel-card-name') || (card.querySelector('.hotel-card__title') ? card.querySelector('.hotel-card__title').textContent.trim() : '');
      var stars = card.getAttribute('data-hotel-stars') || '4';
      var usd = getHotelUsd(hName, stars);
      var priceStr = formatPrice(usd);
      upsertMediaPricePill(card.querySelector('.hotel-card__media'), 'From ' + priceStr + ' / night', fxTip);
      upsertBodyPriceLine(card.querySelector('.hotel-card__body'), '.hotel-card__links', 'From ' + priceStr + ' / night', 'Live rate (' + state.currency + ')');
    });

    // 2. Villas Section (#villas-grid)
    document.querySelectorAll('#villas-grid .hotel-card').forEach(function (card) {
      var vName = card.getAttribute('data-villa-card-name') || (card.querySelector('.hotel-card__title') ? card.querySelector('.hotel-card__title').textContent.trim() : '');
      var tier = card.getAttribute('data-villa-tier') || 'semiLuxury';
      var usd = getVillaUsd(vName, tier);
      var priceStr = formatPrice(usd);
      upsertMediaPricePill(card.querySelector('.hotel-card__media'), 'From ' + priceStr + ' / night', fxTip);
      upsertBodyPriceLine(card.querySelector('.hotel-card__body'), '.hotel-card__links', 'From ' + priceStr + ' / night', 'Live rate (' + state.currency + ')');
    });

    // 3. Traditional Sri Lankan Foods Section (#culture-food-grid)
    document.querySelectorAll('#culture-food-grid .culture-card').forEach(function (card) {
      var foodId = card.getAttribute('data-culture-id');
      var range = foodId && EXTRAS.FOOD_PRICES_LKR ? EXTRAS.FOOD_PRICES_LKR[foodId] : null;
      if (!range) return;
      var rangeStr = formatLkrRange(range[0], range[1]);
      upsertMediaPricePill(card.querySelector('.culture-card__media'), rangeStr, fxTip);
      upsertBodyPriceLine(card.querySelector('.culture-card__body'), '.culture-card__foot', rangeStr, 'Typical dish price');
    });

    // 4. Destination Dossier Sheet (#dossier-body) hotel items
    document.querySelectorAll('#dossier-body .dossier-hotel-item').forEach(function (row) {
      var strong = row.querySelector('strong');
      if (!strong) return;
      var rawName = strong.getAttribute('data-orig-name') || strong.textContent.trim();
      strong.setAttribute('data-orig-name', rawName);
      var usd = getStayUsdByName(rawName);
      if (usd > 0) {
        var tag = row.querySelector('.dossier-live-price');
        if (!tag) {
          tag = document.createElement('span');
          tag.className = 'dossier-live-price';
          strong.insertAdjacentElement('afterend', tag);
        }
        tag.textContent = ' · ~' + formatPrice(usd) + '/night';
      }
    });

    // 5. /plan Step 2 Stay Picker Chips
    document.querySelectorAll('[data-top-hotel-name], [data-stop-hotel-name]').forEach(function (chip) {
      var sName = chip.getAttribute('data-top-hotel-name') || chip.getAttribute('data-stop-hotel-name');
      var usd = getStayUsdByName(sName);
      if (!usd) return;
      var priceSpan = chip.querySelector('.stop-chip-price');
      if (!priceSpan) {
        priceSpan = document.createElement('span');
        priceSpan.className = 'stop-chip-price';
        chip.appendChild(priceSpan);
      }
      priceSpan.textContent = ' · ' + formatPrice(usd) + '/n';
    });
  }

  function upsertMediaPricePill(mediaEl, text, tooltip) {
    if (!mediaEl) return;
    var pill = mediaEl.querySelector('.extra-card__price-pill');
    if (!pill) {
      pill = document.createElement('span');
      pill.className = 'extra-card__price-pill';
      mediaEl.appendChild(pill);
    }
    pill.title = tooltip || '';
    pill.innerHTML = '<span class="live-fx-dot ' + (state.fxLive ? 'is-live' : '') + '"></span> ' + esc(text);
  }

  function upsertBodyPriceLine(bodyEl, beforeSelector, mainPrice, subNote) {
    if (!bodyEl) return;
    var row = bodyEl.querySelector('.card-inline-price');
    if (!row) {
      row = document.createElement('div');
      row.className = 'card-inline-price';
      var ref = beforeSelector ? bodyEl.querySelector(beforeSelector) : null;
      if (ref) bodyEl.insertBefore(row, ref);
      else bodyEl.appendChild(row);
    }
    row.innerHTML =
      '<strong class="card-inline-price__val">' + esc(mainPrice) + '</strong>' +
      '<span class="card-inline-price__meta"><span class="live-fx-dot ' + (state.fxLive ? 'is-live' : '') + '"></span> ' + esc(subNote) + '</span>';
  }

  /* ------------------------------------------------------------------------
     #2 Live Weather & 7-Day Forecast Widget (Open-Meteo)
     ------------------------------------------------------------------------ */
  var WX_SVG = {
    clear: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    partly: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M17.66 6.34l1.41-1.41"/><path d="M16 13a4 4 0 0 0-7.46-2"/><path d="M7 19h10a4 4 0 0 0 .5-7.97A5 5 0 0 0 7.7 10 3.5 3.5 0 0 0 7 19z"/></svg>',
    mist: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h16M3 14h18M6 18h12"/></svg>',
    showers: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 15h10a4 4 0 0 0 .5-7.97A5 5 0 0 0 7.7 6 3.5 3.5 0 0 0 7 15z"/><path d="M9 19v2M13 18v2M17 19v2"/></svg>',
    rain: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 15h10a4 4 0 0 0 .5-7.97A5 5 0 0 0 7.7 6 3.5 3.5 0 0 0 7 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/></svg>',
    storm: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 15h10a4 4 0 0 0 .5-7.97A5 5 0 0 0 7.7 6 3.5 3.5 0 0 0 7 15z"/><path d="M13 15l-2 4h3l-2 3"/></svg>'
  };

  function wmoInfo(code) {
    if (code === 0) return { icon: WX_SVG.clear, label: 'Clear Sky' };
    if (code <= 3) return { icon: WX_SVG.partly, label: 'Partly Cloudy' };
    if (code <= 48) return { icon: WX_SVG.mist, label: 'Misty' };
    if (code <= 67) return { icon: WX_SVG.showers, label: 'Tropical Showers' };
    if (code <= 82) return { icon: WX_SVG.rain, label: 'Rain Showers' };
    return { icon: WX_SVG.storm, label: 'Thunderstorm' };
  }

  function initLiveWeather() {
    var root = document.getElementById('live-weather-box');
    if (!root) return;

    var tabsEl = document.getElementById('live-weather-tabs');
    if (tabsEl) {
      tabsEl.innerHTML = EXTRAS.WEATHER_HUBS.map(function (hub) {
        var active = hub.id === state.weatherHub ? ' is-active' : '';
        return '<button type="button" class="weather-city-btn' + active + '" data-wx-hub="' + esc(hub.id) + '">' + esc(hub.name) + '</button>';
      }).join('');
      tabsEl.querySelectorAll('[data-wx-hub]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.weatherHub = btn.dataset.wxHub;
          tabsEl.querySelectorAll('[data-wx-hub]').forEach(function (b) {
            b.classList.toggle('is-active', b === btn);
          });
          loadWeatherForHub(state.weatherHub);
        });
      });
    }
    loadWeatherForHub(state.weatherHub);
  }

  function loadWeatherForHub(hubId) {
    var hub = EXTRAS.WEATHER_HUBS.find(function (h) { return h.id === hubId; }) || EXTRAS.WEATHER_HUBS[0];
    var nowEl = document.getElementById('live-weather-now');
    var daysEl = document.getElementById('live-weather-days');
    if (!nowEl || !daysEl) return;

    try {
      var cached = JSON.parse(localStorage.getItem(WEATHER_CACHE_PREFIX + hub.id) || 'null');
      if (cached && cached.ts && Date.now() - cached.ts < 45 * 60 * 1000 && cached.data) {
        renderWeatherData(hub, cached.data);
        return;
      }
    } catch (e) {}

    nowEl.innerHTML = '<span class="mono-label" style="color:var(--accent-brass);">LIVE FORECAST</span><p style="margin:0.4rem 0 0; opacity:0.85;">Loading live weather for ' + esc(hub.name) + '…</p>';
    daysEl.innerHTML = '';

    if (typeof fetch !== 'function') {
      renderWeatherFallback(hub);
      return;
    }

    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + hub.lat + '&longitude=' + hub.lon +
      '&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m' +
      '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FColombo';

    fetch(url)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !data.current || !data.daily) {
          renderWeatherFallback(hub);
          return;
        }
        try {
          localStorage.setItem(WEATHER_CACHE_PREFIX + hub.id, JSON.stringify({ ts: Date.now(), data: data }));
        } catch (e) {}
        renderWeatherData(hub, data);
      })
      .catch(function () { renderWeatherFallback(hub); });
  }

  function renderWeatherData(hub, data) {
    var nowEl = document.getElementById('live-weather-now');
    var daysEl = document.getElementById('live-weather-days');
    if (!nowEl || !daysEl) return;

    var cur = data.current;
    var info = wmoInfo(cur.weather_code);
    nowEl.innerHTML =
      '<span class="mono-label" style="color:var(--accent-brass);">' + esc(hub.name.toUpperCase()) + ' · ' + esc(hub.region) + '</span>' +
      '<div class="live-weather-now__temp"><span>' + info.icon + '</span><span>' + Math.round(cur.temperature_2m) + '°C</span></div>' +
      '<div style="font-size:0.86rem; font-weight:500;">' + esc(info.label) + '</div>' +
      '<div class="live-weather-now__meta">' +
      '<span>Humidity ' + Math.round(cur.relative_humidity_2m || 0) + '%</span>' +
      '<span>Wind ' + Math.round(cur.wind_speed_10m || 0) + ' km/h</span>' +
      '<span>Best: ' + esc(hub.best) + '</span>' +
      '</div>';

    var d = data.daily;
    var dowNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var cards = [];
    for (var i = 0; i < Math.min(7, (d.time || []).length); i++) {
      var dt = new Date(d.time[i] + 'T12:00:00');
      var dow = i === 0 ? 'Today' : dowNames[dt.getDay()];
      var di = wmoInfo(d.weather_code[i]);
      var rain = d.precipitation_probability_max ? d.precipitation_probability_max[i] : 0;
      cards.push(
        '<div class="weather-day-card">' +
        '<span class="weather-day-card__dow">' + esc(dow) + '</span>' +
        '<span class="weather-day-card__ico" title="' + esc(di.label) + '">' + di.icon + '</span>' +
        '<span class="weather-day-card__hi">' + Math.round(d.temperature_2m_max[i]) + '°</span>' +
        '<span class="weather-day-card__lo">' + Math.round(d.temperature_2m_min[i]) + '° · ' + rain + '%</span>' +
        '</div>'
      );
    }
    daysEl.innerHTML = cards.join('');
  }

  function renderWeatherFallback(hub) {
    var nowEl = document.getElementById('live-weather-now');
    var daysEl = document.getElementById('live-weather-days');
    if (!nowEl || !daysEl) return;
    nowEl.innerHTML =
      '<span class="mono-label" style="color:var(--accent-brass);">' + esc(hub.name.toUpperCase()) + ' · ' + esc(hub.region) + '</span>' +
      '<div class="live-weather-now__temp"><span>' + WX_SVG.partly + '</span><span>28°C</span></div>' +
      '<div class="live-weather-now__meta"><span>Best Window: ' + esc(hub.best) + '</span><span>Offline seasonal estimate</span></div>';
    daysEl.innerHTML = '';
  }

  /* ------------------------------------------------------------------------
     #4 Interactive Leaflet + OpenStreetMap Island Map (Lazy Loaded for CWV)
     ------------------------------------------------------------------------ */
  function initInteractiveMap() {
    var mapEl = document.getElementById('island-map-canvas');
    if (!mapEl) return;

    var toolbar = document.getElementById('island-map-filters');
    if (toolbar) {
      toolbar.querySelectorAll('[data-map-layer]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.mapLayer = btn.dataset.mapLayer;
          toolbar.querySelectorAll('[data-map-layer]').forEach(function (b) {
            b.classList.toggle('is-active', b === btn);
          });
          if (state.leafletMap) renderMapMarkers();
        });
      });
    }

    var bootMap = function () {
      if (state.leafletMap || mapEl.dataset.loading === '1') return;
      mapEl.dataset.loading = '1';
      loadLeafletAssets(function () {
        if (!window.L) return;
        state.leafletMap = window.L.map(mapEl, { scrollWheelZoom: false }).setView([7.8731, 80.7718], 7);
        window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 18,
          attribution: '&copy; OpenStreetMap contributors'
        }).addTo(state.leafletMap);
        state.leafletLayerGroup = window.L.layerGroup().addTo(state.leafletMap);
        renderMapMarkers();
        setTimeout(function () {
          if (state.leafletMap) state.leafletMap.invalidateSize();
        }, 120);
      });
    };
    state.bootMap = bootMap;

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) {
          io.disconnect();
          bootMap();
        }
      }, { rootMargin: '240px' });
      io.observe(mapEl);
    } else {
      bootMap();
    }
  }

  function loadLeafletAssets(cb) {
    if (window.L) { cb(); return; }
    if (!document.getElementById('leaflet-css')) {
      var link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }
    var sc = document.createElement('script');
    sc.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    sc.async = true;
    sc.onload = cb;
    document.head.appendChild(sc);
  }

  function renderMapMarkers() {
    if (!state.leafletMap || !state.leafletLayerGroup || !window.L) return;
    state.leafletLayerGroup.clearLayers();

    var data = window.SERENDIB_DATA || {};
    var geo = data.DEST_GEO || {};
    var metas = data.DESTINATIONS_META || [];
    var hotelsGuide = data.HOTELS_GUIDE || {};
    var villasGuide = data.VILLAS_GUIDE || {};

    var savedRoute = [];
    try {
      savedRoute = JSON.parse(localStorage.getItem('serendib_saved_route_v2') || '[]');
    } catch (e) {}

    // DEST_GEO stores positions as coords: [lat, lng].
    var latLngOf = function (id) {
      var g = geo[id];
      if (g && Array.isArray(g.coords) && g.coords.length === 2) return g.coords;
      if (g && typeof g.lat === 'number' && typeof g.lng === 'number') return [g.lat, g.lng];
      return null;
    };

    if (state.mapLayer === 'places' || state.mapLayer === 'route') {
      var coords = [];
      metas.forEach(function (m) {
        var pos = latLngOf(m.id);
        if (!pos) return;
        var inRoute = savedRoute.indexOf(m.id) !== -1;
        if (state.mapLayer === 'route' && !inRoute) return;
        var marker = window.L.circleMarker(pos, {
          radius: inRoute ? 9 : 7,
          color: '#FFFFFF',
          weight: 2,
          fillColor: inRoute ? '#C85A32' : '#1B4D3E',
          fillOpacity: 0.95
        });
        var name = m.id.replace(/-/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
        marker.bindPopup(
          '<div style="min-width:170px; font-family:Plus Jakarta Sans,sans-serif;">' +
          '<strong style="font-size:0.95rem;">' + esc(name) + '</strong><br>' +
          '<span style="font-size:0.78rem; color:#555;">' + esc(m.region) + ' · ' + m.nights + ' nights rec.</span><br>' +
          '<a href="./plan?dest=' + encodeURIComponent(m.id) + '" style="display:inline-block;margin-top:6px;color:#C85A32;font-weight:600;text-decoration:none;">Plan with ' + esc(name) + ' &rarr;</a>' +
          '</div>'
        );
        marker.addTo(state.leafletLayerGroup);
      });

      if (savedRoute.length >= 2) {
        savedRoute.forEach(function (id) {
          var pos = latLngOf(id);
          if (pos) coords.push(pos);
        });
        if (coords.length >= 2) {
          window.L.polyline(coords, { color: '#C85A32', weight: 3, dashArray: '6 6', opacity: 0.9 }).addTo(state.leafletLayerGroup);
        }
      }
    } else if (state.mapLayer === 'hotels' || state.mapLayer === 'villas') {
      var sourceObj = state.mapLayer === 'hotels' ? hotelsGuide : villasGuide;
      Object.keys(sourceObj).forEach(function (destId) {
        var pos = latLngOf(destId);
        if (!pos) return;
        var group = sourceObj[destId] || {};
        var flat = [];
        Object.keys(group).forEach(function (k) {
          (group[k] || []).forEach(function (it) { flat.push(it); });
        });
        flat.forEach(function (item, idx) {
          var angle = (idx + 1) * 2.1;
          var rad = 0.015 * Math.sqrt(idx + 1);
          var lat = pos[0] + Math.cos(angle) * rad;
          var lng = pos[1] + Math.sin(angle) * rad;
          var usd = getStayUsdByName(item.name);
          var marker = window.L.circleMarker([lat, lng], {
            radius: 6,
            color: '#FFFFFF',
            weight: 1.5,
            fillColor: state.mapLayer === 'hotels' ? '#B8893A' : '#18796C',
            fillOpacity: 0.92
          });
          marker.bindPopup(
            '<div style="min-width:185px; font-family:Plus Jakarta Sans,sans-serif;">' +
            '<strong>' + esc(item.name) + '</strong><br>' +
            (usd ? '<span style="font-size:0.8rem; color:#C85A32; font-weight:600;">From ' + esc(formatPrice(usd)) + ' / night</span><br>' : '') +
            '<span style="font-size:0.76rem; color:#555;">' + esc(item.note || destId) + '</span><br>' +
            '<a href="./plan?dest=' + encodeURIComponent(destId) + '" style="display:inline-block;margin-top:5px;color:#1B4D3E;font-weight:600;">Add to Trip Plan &rarr;</a>' +
            '</div>'
          );
          marker.addTo(state.leafletLayerGroup);
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     #11 Activities & Experiences Section
     ------------------------------------------------------------------------ */
  function initActivities() {
    var filters = document.getElementById('activities-filters');
    if (filters) {
      filters.querySelectorAll('[data-act-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.activityCat = btn.dataset.actCat;
          filters.querySelectorAll('[data-act-cat]').forEach(function (b) {
            b.classList.toggle('is-active', b === btn);
          });
          renderActivities();
        });
      });
    }
    var expandBtn = document.getElementById('activities-expand-btn');
    if (expandBtn) {
      expandBtn.addEventListener('click', function () {
        state.activitiesExpanded = !state.activitiesExpanded;
        renderActivities();
      });
    }
    renderActivities();
  }

  function renderActivities() {
    var grid = document.getElementById('activities-grid');
    if (!grid) return;

    var items = EXTRAS.ACTIVITIES.filter(function (a) {
      return state.activityCat === 'all' || a.category === state.activityCat;
    });
    var visible = state.activitiesExpanded ? items : items.slice(0, 4);

    grid.innerHTML = visible.map(function (a) {
      return (
        '<article class="extra-card">' +
        '<div class="extra-card__media">' +
        '<img src="' + esc(a.image) + '" alt="' + esc(a.title) + '" loading="lazy" decoding="async" width="960" height="640" />' +
        '<span class="extra-card__price-pill"><span class="live-fx-dot ' + (state.fxLive ? 'is-live' : '') + '"></span> From ' + esc(formatPrice(a.priceUsd)) + '</span>' +
        '</div>' +
        '<div class="extra-card__body">' +
        '<div class="extra-card__meta">' +
        '<span class="culture-badge culture-badge--food">' + esc(a.badge) + '</span>' +
        '<span class="mono-label" style="font-size:0.7rem;color:var(--ink-muted);">' + esc(a.duration) + '</span>' +
        '</div>' +
        '<h3 class="extra-card__title">' + esc(a.title) + '</h3>' +
        '<p class="extra-card__desc">' + esc(a.description) + '</p>' +
        '<div class="extra-card__foot">' +
        '<span class="mono-label" style="font-size:0.72rem;color:var(--ink-muted);">Best: ' + esc(a.bestSeason) + '</span>' +
        '<a class="hotel-place-link" href="./plan?dest=' + encodeURIComponent(a.destId) + '">Add to Plan &rarr;</a>' +
        '</div>' +
        '</div>' +
        '</article>'
      );
    }).join('');

    var wrap = document.getElementById('activities-expand-wrap');
    var btn = document.getElementById('activities-expand-btn');
    if (wrap && btn) {
      if (items.length > 4) {
        wrap.hidden = false;
        btn.textContent = state.activitiesExpanded ? 'Show Fewer Experiences' : 'Show All ' + items.length + ' Experiences';
      } else {
        wrap.hidden = true;
      }
    }
  }

  /* ------------------------------------------------------------------------
     #12 Wildlife & Safari Guide Section
     ------------------------------------------------------------------------ */
  function renderWildlife() {
    var grid = document.getElementById('wildlife-grid');
    if (!grid) return;
    grid.innerHTML = EXTRAS.WILDLIFE_PARKS.map(function (p) {
      var tags = p.signatureSpecies.map(function (s) {
        return '<span class="extra-tag">' + esc(s) + '</span>';
      }).join('');
      return (
        '<article class="extra-card">' +
        '<div class="extra-card__media">' +
        '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" width="960" height="640" />' +
        '<span class="extra-card__price-pill">' + esc(p.peakSeason) + '</span>' +
        '</div>' +
        '<div class="extra-card__body">' +
        '<div class="extra-card__meta">' +
        '<span class="culture-badge culture-badge--heritage">' + esc(p.region) + '</span>' +
        '</div>' +
        '<h3 class="extra-card__title">' + esc(p.name) + '</h3>' +
        '<div class="extra-card__tags">' + tags + '</div>' +
        '<p class="extra-card__desc">' + esc(p.tip) + '</p>' +
        '<div class="extra-card__foot">' +
        '<span style="font-size:0.74rem;color:var(--ink-muted);">' + esc(p.closedNote) + '</span>' +
        '<a class="hotel-place-link" href="./plan?dest=' + encodeURIComponent(p.destId) + '">Plan Safari &rarr;</a>' +
        '</div>' +
        '</div>' +
        '</article>'
      );
    }).join('');
  }

  /* ------------------------------------------------------------------------
     #10 Sri Lanka Festival Calendar
     ------------------------------------------------------------------------ */
  function initFestivals() {
    var filters = document.getElementById('festival-filters');
    if (filters) {
      filters.querySelectorAll('[data-fest-q]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.festivalMonth = btn.dataset.festQ;
          filters.querySelectorAll('[data-fest-q]').forEach(function (b) {
            b.classList.toggle('is-active', b === btn);
          });
          renderFestivals();
        });
      });
    }
    renderFestivals();
  }

  function renderFestivals() {
    var grid = document.getElementById('festivals-grid');
    if (!grid) return;

    var items = EXTRAS.FESTIVALS.filter(function (f) {
      if (state.festivalMonth === 'all') return true;
      if (state.festivalMonth === 'q1') return f.monthIndex <= 3;
      if (state.festivalMonth === 'q2') return f.monthIndex >= 4 && f.monthIndex <= 6;
      return f.monthIndex >= 7;
    });

    grid.innerHTML = items.map(function (f) {
      return (
        '<article class="festival-card">' +
        '<div class="extra-card__meta">' +
        '<span class="festival-card__month">' + esc(f.monthLabel) + ' · ' + esc(f.dateHint) + '</span>' +
        '<span class="extra-tag">' + esc(f.tag) + '</span>' +
        '</div>' +
        '<h3 class="extra-card__title">' + esc(f.title) + '</h3>' +
        '<p class="extra-card__desc">' + esc(f.description) + '</p>' +
        '<div class="extra-card__foot">' +
        '<span class="mono-label" style="font-size:0.72rem;color:var(--ink-muted);">' + esc(f.location) + '</span>' +
        '<a class="hotel-place-link" href="./plan?month=' + f.monthIndex + '&dest=' + encodeURIComponent(f.destId) + '">Plan for Festival &rarr;</a>' +
        '</div>' +
        '</article>'
      );
    }).join('');
  }

  /* ------------------------------------------------------------------------
     #8 Travel Guides / Blog + Reader Modal
     ------------------------------------------------------------------------ */
  function initGuides() {
    var grid = document.getElementById('guides-grid');
    if (!grid) return;
    grid.innerHTML = EXTRAS.TRAVEL_GUIDES.map(function (g) {
      return (
        '<article class="extra-card">' +
        '<div class="extra-card__media">' +
        '<img src="' + esc(g.image) + '" alt="' + esc(g.title) + '" loading="lazy" decoding="async" width="960" height="640" />' +
        '</div>' +
        '<div class="extra-card__body">' +
        '<div class="extra-card__meta">' +
        '<span class="culture-badge culture-badge--heritage">' + esc(g.tag) + '</span>' +
        '<span class="mono-label" style="font-size:0.7rem;color:var(--ink-muted);">' + esc(g.readTime) + '</span>' +
        '</div>' +
        '<h3 class="extra-card__title">' + esc(g.title) + '</h3>' +
        '<p class="extra-card__desc">' + esc(g.excerpt) + '</p>' +
        '<div class="extra-card__foot">' +
        '<button type="button" class="hotel-place-link" data-open-guide="' + esc(g.id) + '">Read Full Guide &rarr;</button>' +
        '</div>' +
        '</div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('[data-open-guide]').forEach(function (btn) {
      btn.addEventListener('click', function () { openGuideModal(btn.dataset.openGuide); });
    });

    var modal = document.getElementById('guide-modal');
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal || e.target.closest('[data-close-guide]')) modal.hidden = true;
      });
    }
  }

  function openGuideModal(id) {
    var g = EXTRAS.TRAVEL_GUIDES.find(function (x) { return x.id === id; });
    var modal = document.getElementById('guide-modal');
    var body = document.getElementById('guide-modal-body');
    if (!g || !modal || !body) return;

    var blocks = g.sections.map(function (s) {
      return '<h4 style="margin:1.15rem 0 0.35rem; font-family:var(--font-display); font-size:1.12rem;">' + esc(s.heading) + '</h4>' +
        '<p style="margin:0; line-height:1.65; color:var(--ink-secondary); font-size:0.93rem;">' + esc(s.body) + '</p>';
    }).join('');

    body.innerHTML =
      '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem;">' +
      '<div><span class="mono-label" style="color:var(--accent-terracotta);">' + esc(g.tag) + ' · ' + esc(g.readTime) + '</span>' +
      '<h3 class="display-serif" style="margin:0.25rem 0 0.85rem; font-size:1.6rem;">' + esc(g.title) + '</h3></div>' +
      '<button type="button" class="sheet-close" data-close-guide aria-label="Close guide">&times;</button>' +
      '</div>' +
      '<img src="' + esc(g.image) + '" alt="' + esc(g.title) + '" style="width:100%; max-height:260px; object-fit:cover; border-radius:12px; margin-bottom:0.75rem;" />' +
      blocks +
      '<div style="margin-top:1.5rem; padding-top:1rem; border-top:1px solid var(--hairline); display:flex; justify-content:flex-end; gap:0.65rem; flex-wrap:wrap;">' +
      '<button type="button" class="btn btn--outline" data-close-guide>Close</button>' +
      '<a class="btn btn--primary" href="./plan?dest=' + encodeURIComponent(g.destIds[0] || 'ella') + '">Build This Route in Planner &rarr;</a>' +
      '</div>';

    modal.hidden = false;
  }

  /* ------------------------------------------------------------------------
     #5 Reviews / Testimonials
     ------------------------------------------------------------------------ */
  function renderReviews() {
    var grid = document.getElementById('reviews-grid');
    if (!grid) return;
    grid.innerHTML = EXTRAS.REVIEWS.map(function (r) {
      return (
        '<article class="review-card">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">' +
        '<span class="review-stars" aria-label="5 out of 5 stars">★★★★★</span>' +
        '<span class="mono-label" style="font-size:0.7rem;color:var(--ink-muted);">' + esc(r.month) + '</span>' +
        '</div>' +
        '<p class="review-card__quote">“' + esc(r.quote) + '”</p>' +
        '<div class="review-card__author">' +
        '<div><strong>' + esc(r.name) + '</strong><div style="font-size:0.74rem;color:var(--ink-muted);">' + esc(r.origin) + '</div></div>' +
        '<span class="extra-tag">' + esc(r.trip) + '</span>' +
        '</div>' +
        '</article>'
      );
    }).join('');
  }

  /* ------------------------------------------------------------------------
     #15 Photo Gallery & Lightbox
     ------------------------------------------------------------------------ */
  function initGallery() {
    var filters = document.getElementById('gallery-filters');
    if (filters) {
      filters.querySelectorAll('[data-gal-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.galleryCat = btn.dataset.galCat;
          filters.querySelectorAll('[data-gal-cat]').forEach(function (b) {
            b.classList.toggle('is-active', b === btn);
          });
          renderGallery();
        });
      });
    }

    var lb = document.getElementById('gallery-lightbox');
    if (lb) {
      lb.addEventListener('click', function (e) {
        if (e.target === lb || e.target.closest('[data-lb-close]')) lb.hidden = true;
      });
      var prev = document.getElementById('lb-prev');
      var next = document.getElementById('lb-next');
      if (prev) prev.addEventListener('click', function () { stepLightbox(-1); });
      if (next) next.addEventListener('click', function () { stepLightbox(1); });
      document.addEventListener('keydown', function (e) {
        if (lb.hidden) return;
        if (e.key === 'Escape') lb.hidden = true;
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
      });
    }
    renderGallery();
  }

  function getFilteredGallery() {
    return EXTRAS.GALLERY_ITEMS.filter(function (g) {
      return state.galleryCat === 'all' || g.cat === state.galleryCat;
    });
  }

  function renderGallery() {
    var grid = document.getElementById('gallery-grid');
    if (!grid) return;
    var items = getFilteredGallery();
    grid.innerHTML = items.map(function (g, idx) {
      return (
        '<button type="button" class="gallery-tile" data-gal-idx="' + idx + '" aria-label="View ' + esc(g.title) + '">' +
        '<img src="' + esc(g.image) + '" alt="' + esc(g.title) + '" loading="lazy" decoding="async" width="960" height="640" />' +
        '<span class="gallery-tile__cap">' + esc(g.title) + '</span>' +
        '</button>'
      );
    }).join('');

    grid.querySelectorAll('[data-gal-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.lightboxIdx = parseInt(btn.dataset.galIdx, 10) || 0;
        showLightbox();
      });
    });
  }

  function showLightbox() {
    var items = getFilteredGallery();
    var item = items[state.lightboxIdx];
    var lb = document.getElementById('gallery-lightbox');
    var img = document.getElementById('lb-img');
    var cap = document.getElementById('lb-cap');
    if (!item || !lb || !img || !cap) return;
    img.src = item.image;
    img.alt = item.title;
    cap.textContent = item.title + ' — ' + item.place + ' (' + (state.lightboxIdx + 1) + '/' + items.length + ')';
    lb.hidden = false;
  }

  function stepLightbox(dir) {
    var items = getFilteredGallery();
    if (!items.length) return;
    state.lightboxIdx = (state.lightboxIdx + dir + items.length) % items.length;
    showLightbox();
  }

  /* ------------------------------------------------------------------------
     #3 Practical Info Handbook (renders on index.html & info.html in 23 locales)
     ------------------------------------------------------------------------ */
  function getActiveLangCode() {
    var attr = document.documentElement.getAttribute('lang');
    if (attr && window.SERENDIB_LOCALES && window.SERENDIB_LOCALES[attr]) return attr;
    try {
      var saved = localStorage.getItem('serendib_lang_v2');
      if (saved && window.SERENDIB_LOCALES && window.SERENDIB_LOCALES[saved]) return saved;
    } catch (e) {}
    return 'en';
  }

  // Line icons (24px grid, 1.6 stroke) matching the header's icon set.
  var INFO_ICONS = {
    visa: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8.5 17h7"/>',
    sim: '<path d="M7 3h7l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><rect x="8.5" y="11" width="7" height="6" rx="1"/>',
    money: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5v.01M17.5 14.5v.01"/>',
    transport: '<rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14M9 13.5v.01M15 13.5v.01M8 16l-2 5M16 16l2 5"/>',
    plugs: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v4"/>',
    safety: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M12 9v5M9.5 11.5h5"/>'
  };

  var EXTERNAL_ICON = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';

  function renderPracticalInfo() {
    var grid = document.getElementById('practical-info-grid');
    if (!grid) return;
    var lang = getActiveLangCode();
    var loc = window.SERENDIB_LOCALES && (window.SERENDIB_LOCALES[lang] || window.SERENDIB_LOCALES.en);
    var pUi = (loc && loc.ui && loc.ui.practicalInfo) || null;
    var listItems = (pUi && Array.isArray(pUi.items) && pUi.items.length) ? pUi.items : EXTRAS.PRACTICAL_INFO;

    // Official links are language-neutral: take them from the shared data by id.
    var linksById = {};
    EXTRAS.PRACTICAL_INFO.forEach(function (base) { linksById[base.id] = base.links || []; });

    grid.innerHTML = listItems.map(function (sec) {
      sec = Object.assign({}, sec, { links: sec.links || linksById[sec.id] || [] });
      var list = sec.points.map(function (pt) { return '<li>' + esc(pt) + '</li>'; }).join('');
      var icon = INFO_ICONS[sec.id]
        ? '<span class="info-handbook-card__icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + INFO_ICONS[sec.id] + '</svg></span>'
        : '<span></span>';
      var links = (sec.links || []).map(function (l) {
        return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' +
          esc(l.label) + EXTERNAL_ICON + '<span class="sr-only"> (opens in a new tab)</span></a></li>';
      }).join('');
      return (
        '<article class="info-handbook-card">' +
        '<div class="extra-card__meta">' + icon +
        '<span class="extra-tag">' + esc(sec.badge) + '</span>' +
        '</div>' +
        '<h3 class="extra-card__title">' + esc(sec.title) + '</h3>' +
        '<ul>' + list + '</ul>' +
        (links
          ? '<div class="info-handbook-card__sources"><p class="info-handbook-card__sources-title">Official sources</p><ul>' + links + '</ul></div>'
          : '') +
        '</article>'
      );
    }).join('');

    var note = document.getElementById('practical-info-checked');
    if (note && EXTRAS.PRACTICAL_INFO_CHECKED_ON) {
      note.textContent = 'Details checked against official sources in ' + EXTRAS.PRACTICAL_INFO_CHECKED_ON +
        '. Rules and prices change, so confirm on the linked sites before you travel.';
    }
  }

  function initStandaloneHeaderControls() {
    // Only run on standalone pages where app.js is NOT loaded (e.g. info.html)
    if (window.SERENDIB_DATA) return;

    var themeBtn = document.getElementById('theme-toggle');
    var themeIcon = document.getElementById('theme-icon');
    var themeLabel = document.getElementById('theme-label');
    var syncTheme = function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (themeLabel) themeLabel.textContent = isDark ? 'Night' : 'Day';
      if (themeIcon) {
        themeIcon.innerHTML = isDark
          ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>'
          : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
      }
    };
    if (themeBtn) {
      syncTheme();
      themeBtn.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('serendib_theme', next); } catch (e) {}
        syncTheme();
      });
    }

    var locales = window.SERENDIB_LOCALES;
    var list = window.SERENDIB_LOCALE_LIST;
    var langBtn = document.getElementById('lang-trigger');
    var langBadge = document.getElementById('lang-badge');
    var langPopover = document.getElementById('lang-popover');
    if (!locales || !list || !langBtn || !langPopover) return;

    var applied = false;
    var applyLang = function (code) {
      // Non-English locales are fetched on demand (see boot.js).
      if (code && !locales[code] && window.SERENDIB_LOAD_LOCALE) {
        window.SERENDIB_LOAD_LOCALE(code, function (ok) { if (ok) applyLang(code); });
        if (applied) return;
        code = 'en';
      }
      applied = true;
      if (window.SERENDIB_ENSURE_SCRIPT_FONT) window.SERENDIB_ENSURE_SCRIPT_FONT(code);
      var loc = locales[code] || locales.en;
      if (!loc) return;
      document.documentElement.setAttribute('lang', loc.meta.code);
      document.documentElement.setAttribute('dir', loc.meta.dir || 'ltr');
      try { localStorage.setItem('serendib_lang_v2', loc.meta.code); } catch (e) {}
      var entry = list.filter(function (x) { return x.code === loc.meta.code; })[0];
      if (langBadge) langBadge.textContent = (entry && entry.badge) || loc.meta.code.toUpperCase();

      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var keys = el.dataset.i18n.split('.');
        var cur = loc.ui;
        for (var i = 0; i < keys.length && cur; i++) cur = cur[keys[i]];
        if (typeof cur === 'string') el.textContent = cur;
      });
      renderPracticalInfo();
      langPopover.innerHTML = list.map(function (item) {
        var active = item.code === loc.meta.code ? ' is-active' : '';
        return '<button type="button" class="lang-option' + active + '" data-lang-pick="' + esc(item.code) + '" role="menuitem">' +
          '<span class="lang-option__native">' + esc(item.native) + '</span>' +
          (active ? '<span class="lang-option__check">&#10003;</span>' : '') +
          '</button>';
      }).join('');
      langPopover.querySelectorAll('[data-lang-pick]').forEach(function (b) {
        b.addEventListener('click', function () {
          langPopover.hidden = true;
          langBtn.setAttribute('aria-expanded', 'false');
          applyLang(b.dataset.langPick);
        });
      });
    };

    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = langPopover.hidden;
      langPopover.hidden = !open;
      langBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (e) {
      if (!langPopover.hidden && !langPopover.contains(e.target) && e.target !== langBtn) {
        langPopover.hidden = true;
        langBtn.setAttribute('aria-expanded', 'false');
      }
    });
    var wanted = document.documentElement.getAttribute('lang');
    var known = list.some(function (x) { return x.code === wanted; });
    applyLang(known ? wanted : getActiveLangCode());
  }

  /* ------------------------------------------------------------------------
     #7 Plan Page Real-Time Price Estimator + #16 Share Link & PDF Export
     ------------------------------------------------------------------------ */
  function initPlanEnhancements() {
    if (!document.body.classList.contains('plan-page')) return;

    restoreSharedPlanFromUrl();

    var aside = document.getElementById('planner-aside');
    if (aside && !document.getElementById('plan-price-estimator')) {
      var est = document.createElement('div');
      est.id = 'plan-price-estimator';
      est.className = 'price-estimator-card';
      aside.appendChild(est);

      var bar = document.createElement('div');
      bar.className = 'plan-share-bar';
      bar.innerHTML =
        '<button type="button" class="btn btn--outline" id="plan-share-link-btn">Copy Share Link</button>' +
        '<button type="button" class="btn btn--outline" id="plan-export-pdf-btn">Export PDF</button>';
      aside.appendChild(bar);

      var shareBtn = document.getElementById('plan-share-link-btn');
      if (shareBtn) shareBtn.addEventListener('click', copyShareablePlanUrl);
      var pdfBtn = document.getElementById('plan-export-pdf-btn');
      if (pdfBtn) pdfBtn.addEventListener('click', function () { window.print(); });
    }

    renderPlanPriceEstimator();

    var modal = document.getElementById('planner-modal');
    if (modal) {
      modal.addEventListener('click', function () {
        setTimeout(function () {
          updateRealTimeCatalogPrices();
          renderPlanPriceEstimator();
        }, 60);
      });
      modal.addEventListener('change', function () {
        setTimeout(function () {
          updateRealTimeCatalogPrices();
          renderPlanPriceEstimator();
        }, 60);
      });
    }
  }

  function restoreSharedPlanFromUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      var share = params.get('share');
      if (share) {
        var decoded = JSON.parse(decodeURIComponent(atob(share)));
        if (Array.isArray(decoded.stops) && decoded.stops.length) {
          localStorage.setItem('serendib_saved_route_v2', JSON.stringify(decoded.stops));
        }
        if (decoded.nights && typeof decoded.nights === 'object') {
          localStorage.setItem('serendib_route_nights_v2', JSON.stringify(decoded.nights));
        }
      } else {
        var dest = params.get('dest');
        if (dest) {
          var cur = JSON.parse(localStorage.getItem('serendib_saved_route_v2') || '[]');
          if (cur.indexOf(dest) === -1) {
            cur.push(dest);
            localStorage.setItem('serendib_saved_route_v2', JSON.stringify(cur));
          }
        }
      }
    } catch (e) {}
  }

  function copyShareablePlanUrl() {
    var stops = [];
    var nights = {};
    try {
      stops = JSON.parse(localStorage.getItem('serendib_saved_route_v2') || '[]');
      nights = JSON.parse(localStorage.getItem('serendib_route_nights_v2') || '{}');
    } catch (e) {}
    var payload = btoa(encodeURIComponent(JSON.stringify({ stops: stops, nights: nights })));
    var shareUrl = window.location.origin + window.location.pathname + '?share=' + encodeURIComponent(payload);
    var btn = document.getElementById('plan-share-link-btn');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(function () {
        if (btn) {
          btn.textContent = '✓ Share Link Copied!';
          setTimeout(function () { btn.textContent = 'Copy Share Link'; }, 2400);
        }
      }).catch(function () { window.prompt('Copy your shareable Sri Lanka trip link:', shareUrl); });
    } else {
      window.prompt('Copy your shareable Sri Lanka trip link:', shareUrl);
    }
  }

  function renderPlanPriceEstimator() {
    var el = document.getElementById('plan-price-estimator');
    if (!el) return;

    var stops = [];
    var nightsMap = {};
    try {
      stops = JSON.parse(localStorage.getItem('serendib_saved_route_v2') || '[]');
      nightsMap = JSON.parse(localStorage.getItem('serendib_route_nights_v2') || '{}');
    } catch (e) {}

    if (!Array.isArray(stops) || stops.length === 0) {
      el.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">' +
        '<span class="mono-label" style="color:var(--accent-terracotta);">LIVE TRIP ESTIMATE (' + esc(state.currency) + ')</span>' +
        '<span class="live-fx-dot ' + (state.fxLive ? 'is-live' : '') + '" title="' + esc(getFxStatusLine()) + '"></span>' +
        '</div>' +
        '<div class="price-estimator-card__total">' + esc(formatPrice(0)) + '</div>' +
        '<div style="font-size:0.8rem; color:var(--ink-muted);">Add places in Step 2 to calculate your live estimate.</div>';
      return;
    }

    var travEl = document.getElementById('planner-travelers-val');
    var guests = travEl ? Math.max(1, parseInt(travEl.textContent, 10) || 2) : 2;
    var rooms = Math.max(1, Math.ceil(guests / 2));

    var stayBtn = document.querySelector('#planner-stay-grid .is-active');
    var stayTier = (stayBtn && stayBtn.dataset.plnStay) || 'hotels';
    var starBtn = document.querySelector('#planner-hotel-star-pills .is-active');
    var starKey = (starBtn && starBtn.dataset.plnHotelStar) || 'all';
    var villaBtn = document.querySelector('#planner-villa-tier-pills .is-active');
    var villaKey = (villaBtn && villaBtn.dataset.plnVillaTier) || 'all';
    var trBtn = document.querySelector('#planner-transport-pills .is-active');
    var trKey = (trBtn && trBtn.dataset.plnTransport) || 'chauffeur';

    var R = EXTRAS.PRICE_RATES_USD;
    var defaultNightlyUsd = stayTier === 'boutique'
      ? (R.staysPerNightPerRoom.boutique[villaKey === 'semiLuxury' ? 'semi' : villaKey] || R.staysPerNightPerRoom.boutique.all)
      : (stayTier === 'teaSanctuary'
        ? R.staysPerNightPerRoom.teaSanctuary.all
        : (R.staysPerNightPerRoom.hotels[starKey] || R.staysPerNightPerRoom.hotels.all));

    // Read any specific hotels/villas selected by the user per stop in Step 2!
    var pickedByStop = {};
    document.querySelectorAll('.stop-hotel-chip.is-picked').forEach(function (chip) {
      var sid = chip.getAttribute('data-top-hotel-id') || chip.getAttribute('data-stop-hotel-id');
      var sname = chip.getAttribute('data-top-hotel-name') || chip.getAttribute('data-stop-hotel-name');
      if (sid && sname) pickedByStop[sid] = sname;
    });

    var totalNights = 0;
    var stayUsd = 0;
    var overrides = window.SERENDIB_CATALOG_OVERRIDES || {};
    stops.forEach(function (id) {
      var n = Math.max(1, parseInt(nightsMap[id], 10) || 2);
      totalNights += n;
      var chosenName = pickedByStop[id];
      var exactUsd = chosenName ? getStayUsdByName(chosenName) : 0;
      var overrideUsd = (overrides[id] && Number(overrides[id].pricePerNightUsd) > 0)
        ? Number(overrides[id].pricePerNightUsd)
        : 0;
      stayUsd += (exactUsd || overrideUsd || defaultNightlyUsd) * rooms * n;
    });

    var transportUsd = (R.transportPerDay[trKey] || 68) * (totalNights + 1);
    var expUsd = R.experiencePerPersonPerDay * guests * totalNights;
    var totalUsd = stayUsd + transportUsd + expUsd;
    var perPersonUsd = Math.round(totalUsd / guests);

    var quickCurrencies = ['USD', 'EUR', 'GBP', 'AUD', 'LKR'];
    var curChipsHtml = quickCurrencies.map(function (code) {
      var active = state.currency === code ? ' is-active' : '';
      return '<button type="button" class="estimator-cur-btn' + active + '" data-est-cur="' + code + '">' + code + '</button>';
    }).join('');

    el.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">' +
      '<span class="mono-label" style="color:var(--accent-terracotta);">LIVE TRIP ESTIMATE (' + esc(state.currency) + ')</span>' +
      '<span class="live-fx-dot ' + (state.fxLive ? 'is-live' : '') + '" title="' + esc(getFxStatusLine()) + '"></span>' +
      '</div>' +
      '<div class="price-estimator-card__total">' + esc(formatPrice(totalUsd)) + '</div>' +
      '<div style="font-size:0.78rem; color:var(--ink-muted); margin-bottom:0.45rem;">~' + esc(formatPrice(perPersonUsd)) + ' per guest · ' + totalNights + ' nights · ' + guests + ' guests (' + rooms + ' room' + (rooms > 1 ? 's' : '') + ')</div>' +
      '<div class="estimator-cur-bar" role="group" aria-label="Estimate currency">' + curChipsHtml + '</div>' +
      '<div class="price-estimator-rows">' +
      '<div class="price-estimator-row"><span>Stays (' + rooms + '× ' + totalNights + 'N)</span><strong>' + esc(formatPrice(stayUsd)) + '</strong></div>' +
      '<div class="price-estimator-row"><span>Private Transport</span><strong>' + esc(formatPrice(transportUsd)) + '</strong></div>' +
      '<div class="price-estimator-row"><span>Safaris, Rail &amp; Sights</span><strong>' + esc(formatPrice(expUsd)) + '</strong></div>' +
      '</div>';

    el.querySelectorAll('[data-est-cur]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextCode = btn.getAttribute('data-est-cur');
        if (!nextCode || !state.rates[nextCode]) return;
        state.currency = nextCode;
        try { localStorage.setItem(CURRENCY_STORAGE_KEY, state.currency); } catch (e) {}
        updateCurrencyHeaderBadge();
        renderCurrencyOptions(document.getElementById('currency-popover'));
        onCurrencyUpdated();
      });
    });
  }

  /* ------------------------------------------------------------------------
     #13 PWA Service Worker Registration
     ------------------------------------------------------------------------ */
  function initPwa() {
    if ('serviceWorker' in navigator && window.location.protocol.indexOf('http') === 0) {
      var hadController = Boolean(navigator.serviceWorker.controller);
      navigator.serviceWorker.register('./sw.js?v=60', { updateViaCache: 'none' })
        .then(function (reg) {
          if (reg && typeof reg.update === 'function') reg.update();
          if (reg && reg.waiting) reg.waiting.postMessage('SKIP_WAITING');
          if (reg) {
            reg.addEventListener('updatefound', function () {
              var nw = reg.installing;
              if (!nw) return;
              nw.addEventListener('statechange', function () {
                if (nw.state === 'installed' && navigator.serviceWorker.controller) {
                  nw.postMessage('SKIP_WAITING');
                }
              });
            });
          }
        })
        .catch(function () {});

      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (!hadController) return;
        try {
          if (sessionStorage.getItem('seylom_sw_reloaded_v60')) return;
          sessionStorage.setItem('seylom_sw_reloaded_v60', '1');
        } catch (e) {}
        window.location.reload();
      });
    }
  }

  function setStaysTab(tab) {
    var which = tab === 'villas' ? 'villas' : 'hotels';
    var hotelsPanel = document.getElementById('hotels');
    var villasPanel = document.getElementById('villas');
    var tabs = document.querySelectorAll('[data-stays-tab]');
    if (!hotelsPanel || !villasPanel || !tabs.length) return;
    hotelsPanel.hidden = which !== 'hotels';
    villasPanel.hidden = which !== 'villas';
    tabs.forEach(function (btn) {
      var active = btn.dataset.staysTab === which;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function initStaysTabs() {
    var tabs = document.querySelectorAll('[data-stays-tab]');
    if (!tabs.length) return;
    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setStaysTab(btn.dataset.staysTab);
      });
    });
    function syncFromHash() {
      var h = (window.location.hash || '').toLowerCase();
      if (h === '#villas') setStaysTab('villas');
      else if (h === '#hotels') setStaysTab('hotels');
    }
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
  }

  function initMobileBottomBarSpy() {
    var bar = document.querySelector('.mobile-bottom-bar');
    if (!bar || !('IntersectionObserver' in window)) return;
    var links = Array.prototype.slice.call(bar.querySelectorAll('a[href^="#"]'));
    if (!links.length) return;
    var map = {};
    links.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      var sec = document.getElementById(id);
      if (sec) map[id] = { sec: sec, link: a };
    });
    var ids = Object.keys(map);
    if (!ids.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var activeId = entry.target.id;
        links.forEach(function (l) {
          l.classList.toggle('is-active', l.getAttribute('href') === '#' + activeId);
        });
      });
    }, { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 });
    ids.forEach(function (id) { io.observe(map[id].sec); });
  }

  function setExploreTab(tabId) {
    var panels = document.querySelectorAll('[data-explore-panel]');
    var tabs = document.querySelectorAll('[data-explore-tab]');
    if (!panels.length || !tabs.length) return;
    var found = false;
    panels.forEach(function (p) {
      var match = p.dataset.explorePanel === tabId;
      if (match) found = true;
      p.hidden = !match;
    });
    if (!found) return;
    tabs.forEach(function (btn) {
      var active = btn.dataset.exploreTab === tabId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active && typeof btn.scrollIntoView === 'function') {
        btn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
      }
    });
    if (tabId === 'island-map') {
      if (typeof state.bootMap === 'function') state.bootMap();
      setTimeout(function () {
        if (state.leafletMap) state.leafletMap.invalidateSize();
      }, 140);
    }
  }

  function initExploreTabs() {
    var tabs = document.querySelectorAll('[data-explore-tab]');
    if (!tabs.length) return;
    var valid = {};
    tabs.forEach(function (btn) {
      valid[btn.dataset.exploreTab] = true;
      btn.addEventListener('click', function () {
        setExploreTab(btn.dataset.exploreTab);
      });
    });
    function syncExploreHash() {
      var h = (window.location.hash || '').replace(/^#/, '').toLowerCase();
      if (valid[h]) {
        setExploreTab(h);
        var sec = document.getElementById('explore');
        if (sec) setTimeout(function () { sec.scrollIntoView({ behavior: 'smooth' }); }, 60);
      }
    }
    syncExploreHash();
    window.addEventListener('hashchange', syncExploreHash);
  }

  /* ------------------------------------------------------------------------
     Boot All Active Features
     ------------------------------------------------------------------------ */
  function boot() {
    initStaysTabs();
    initExploreTabs();
    initMobileBottomBarSpy();
    initCurrencySwitcher();
    refreshLiveRates(false);
    // Keep FX rates fresh in real time while browsing
    setInterval(function () { refreshLiveRates(true); }, 5 * 60 * 1000);

    initLiveWeather();
    initInteractiveMap();
    initActivities();
    renderWildlife();
    initFestivals();
    initGuides();
    renderReviews();
    initGallery();
    initStandaloneHeaderControls();
    renderPracticalInfo();
    // The saved locale may still be downloading (see boot.js); re-render once it lands.
    var pageLang = document.documentElement.getAttribute('lang');
    if (pageLang && window.SERENDIB_LOCALES && !window.SERENDIB_LOCALES[pageLang] && window.SERENDIB_LOAD_LOCALE) {
      window.SERENDIB_LOAD_LOCALE(pageLang, function (ok) { if (ok) renderPracticalInfo(); });
    }
    initPlanEnhancements();
    initPwa();

    window.addEventListener('serendib:lang-change', function () {
      renderPracticalInfo();
    });

    setTimeout(updateRealTimeCatalogPrices, 60);

    if (window.MutationObserver) {
      [
        document.getElementById('hotels-grid'),
        document.getElementById('villas-grid'),
        document.getElementById('culture-food-grid'),
        document.getElementById('dossier-body'),
        document.getElementById('planner-stop-hotels'),
        document.getElementById('planner-route-cards')
      ].forEach(function (target) {
        if (!target) return;
        var applying = false;
        new MutationObserver(function () {
          if (applying) return;
          applying = true;
          setTimeout(function () {
            updateRealTimeCatalogPrices();
            applying = false;
          }, 20);
        }).observe(target, { childList: true });
      });
    }
  }

  window.SerendibExtras = {
    formatPrice: formatPrice,
    formatLkrRange: formatLkrRange,
    getCurrency: function () { return state.currency; },
    refreshLiveRates: refreshLiveRates,
    refreshPrices: updateRealTimeCatalogPrices,
    refreshEstimator: renderPlanPriceEstimator,
    setStaysTab: setStaysTab
  };

  try {
    if (window.SERENDIB_EXTRAS) {
      window.SERENDIB_EXTRAS = Object.assign({}, window.SERENDIB_EXTRAS, {
        formatPrice: formatPrice,
        formatLkrRange: formatLkrRange,
        getCurrency: window.SerendibExtras.getCurrency
      });
    }
  } catch (e) {}

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
