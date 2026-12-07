/* ==========================================================================
   SERENDIB TRAVELS — Extended Travel Suite Controller (Features 1–16)
   ========================================================================== */
(function () {
  'use strict';

  var EXTRAS = window.SERENDIB_EXTRAS;
  if (!EXTRAS) return;

  var CURRENCY_STORAGE_KEY = 'serendib_currency_v1';
  var RATES_CACHE_KEY = 'serendib_fx_rates_v1';
  var WEATHER_CACHE_PREFIX = 'serendib_wx_v1_';

  var state = {
    currency: loadCurrency(),
    rates: cloneRates(EXTRAS.CURRENCIES),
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

  function formatPrice(usdAmount) {
    var cur = state.rates[state.currency] || state.rates.USD;
    var converted = Math.round(Number(usdAmount || 0) * cur.rate);
    try {
      return cur.symbol + converted.toLocaleString('en-US');
    } catch (e) {
      return cur.symbol + String(converted);
    }
  }

  function refreshLiveRates() {
    try {
      var cached = JSON.parse(localStorage.getItem(RATES_CACHE_KEY) || 'null');
      if (cached && cached.ts && Date.now() - cached.ts < 6 * 3600 * 1000 && cached.rates) {
        applyRatesMap(cached.rates);
        return;
      }
    } catch (e) {}

    if (typeof fetch !== 'function') return;
    fetch('https://open.er-api.com/v6/latest/USD')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (json) {
        if (!json || !json.rates) return;
        applyRatesMap(json.rates);
        try {
          localStorage.setItem(RATES_CACHE_KEY, JSON.stringify({ ts: Date.now(), rates: json.rates }));
        } catch (e) {}
        onCurrencyUpdated();
      })
      .catch(function () {});
  }

  function applyRatesMap(ratesObj) {
    Object.keys(state.rates).forEach(function (code) {
      if (typeof ratesObj[code] === 'number' && ratesObj[code] > 0) {
        state.rates[code].rate = ratesObj[code];
      }
    });
  }

  /* ------------------------------------------------------------------------
     #1 Currency Switcher in Header
     ------------------------------------------------------------------------ */
  function initCurrencySwitcher() {
    var actions = document.querySelector('.header-actions');
    if (!actions || document.getElementById('currency-trigger')) return;

    var wrap = document.createElement('div');
    wrap.className = 'currency-wrap';
    wrap.innerHTML =
      '<button type="button" class="icon-pill-btn" id="currency-trigger" aria-haspopup="true" aria-expanded="false" aria-controls="currency-popover" aria-label="Select currency" title="Currency Converter">' +
      '<span id="currency-badge">' + esc(state.currency) + '</span>' +
      '</button>' +
      '<div class="currency-popover" id="currency-popover" role="menu" aria-label="Currency Selector" hidden></div>';

    var langWrap = actions.querySelector('.lang-wrap');
    if (langWrap && langWrap.parentNode === actions) {
      actions.insertBefore(wrap, langWrap.nextSibling);
    } else {
      actions.insertBefore(wrap, actions.firstChild);
    }

    var trigger = document.getElementById('currency-trigger');
    var popover = document.getElementById('currency-popover');
    renderCurrencyOptions(popover);

    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = popover.hidden;
      popover.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', function (e) {
      if (!popover.hidden && !wrap.contains(e.target)) {
        popover.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !popover.hidden) {
        popover.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function renderCurrencyOptions(popover) {
    if (!popover) return;
    popover.innerHTML = Object.keys(state.rates).map(function (code) {
      var c = state.rates[code];
      var active = code === state.currency ? ' is-active' : '';
      return '<button type="button" class="currency-option' + active + '" data-pick-currency="' + esc(code) + '" role="menuitem">' +
        '<span>' + esc(code) + ' · ' + esc(c.name) + '</span>' +
        '<span class="currency-option__sym">' + esc(c.symbol.trim()) + '</span>' +
        '</button>';
    }).join('');

    popover.querySelectorAll('[data-pick-currency]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.currency = btn.dataset.pickCurrency;
        try { localStorage.setItem(CURRENCY_STORAGE_KEY, state.currency); } catch (e) {}
        var badge = document.getElementById('currency-badge');
        if (badge) badge.textContent = state.currency;
        renderCurrencyOptions(popover);
        popover.hidden = true;
        var trigger = document.getElementById('currency-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
        onCurrencyUpdated();
      });
    });
  }

  function onCurrencyUpdated() {
    renderActivities();
    renderPlanPriceEstimator();
    updateStayPriceHints();
    try {
      window.dispatchEvent(new CustomEvent('serendib:currency-change', { detail: { currency: state.currency } }));
    } catch (e) {}
  }

  function updateStayPriceHints() {
    // Enhance hotel & villa cards with live-converted approximate nightly rate badges
    var rates = EXTRAS.PRICE_RATES_USD.staysPerNightPerRoom;
    document.querySelectorAll('#hotels-grid .hotel-card').forEach(function (card) {
      var starsEl = card.querySelector('.hotel-stars');
      var txt = starsEl ? starsEl.textContent : '';
      var usd = txt.indexOf('5') !== -1 ? rates.hotels['5'] : (txt.indexOf('4') !== -1 ? rates.hotels['4'] : rates.hotels['3']);
      upsertPriceTag(card, 'From ~' + formatPrice(usd) + ' / night');
    });
    document.querySelectorAll('#villas-grid .hotel-card').forEach(function (card) {
      var badgeEl = card.querySelector('.hotel-stars');
      var txt = (badgeEl ? badgeEl.textContent : '').toLowerCase();
      var usd = txt.indexOf('luxury') !== -1 && txt.indexOf('semi') === -1
        ? rates.boutique.luxury
        : (txt.indexOf('budget') !== -1 ? rates.boutique.budget : rates.boutique.semi);
      upsertPriceTag(card, 'From ~' + formatPrice(usd) + ' / night');
    });
  }

  function upsertPriceTag(card, label) {
    var media = card.querySelector('.hotel-card__media');
    if (!media) return;
    var tag = media.querySelector('.extra-card__price-pill');
    if (!tag) {
      tag = document.createElement('span');
      tag.className = 'extra-card__price-pill';
      media.appendChild(tag);
    }
    tag.textContent = label;
  }

  /* ------------------------------------------------------------------------
     #2 Live Weather & 7-Day Forecast Widget (Open-Meteo)
     ------------------------------------------------------------------------ */
  function wmoInfo(code) {
    if (code === 0) return { icon: '☀️', label: 'Clear Sky' };
    if (code <= 3) return { icon: '⛅', label: 'Partly Cloudy' };
    if (code <= 48) return { icon: '🌫️', label: 'Misty' };
    if (code <= 67) return { icon: '🌦️', label: 'Tropical Showers' };
    if (code <= 82) return { icon: '🌧️', label: 'Rain Showers' };
    return { icon: '⛈️', label: 'Thunderstorm' };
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
      '<div class="live-weather-now__temp"><span>⛅</span><span>28°C</span></div>' +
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
      });
    };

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
    var hotels = data.HOTELS_GUIDE || [];
    var villas = data.VILLAS_GUIDE || [];

    var savedRoute = [];
    try {
      savedRoute = JSON.parse(localStorage.getItem('serendib_route_v2') || '[]');
    } catch (e) {}

    if (state.mapLayer === 'places' || state.mapLayer === 'route') {
      var coords = [];
      metas.forEach(function (m) {
        var g = geo[m.id];
        if (!g) return;
        var inRoute = savedRoute.indexOf(m.id) !== -1;
        if (state.mapLayer === 'route' && !inRoute) return;
        var marker = window.L.circleMarker([g.lat, g.lng], {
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
          if (geo[id]) coords.push([geo[id].lat, geo[id].lng]);
        });
        if (coords.length >= 2) {
          window.L.polyline(coords, { color: '#C85A32', weight: 3, dashArray: '6 6', opacity: 0.9 }).addTo(state.leafletLayerGroup);
        }
      }
    } else if (state.mapLayer === 'hotels' || state.mapLayer === 'villas') {
      var list = state.mapLayer === 'hotels' ? hotels : villas;
      var jitter = {};
      list.slice(0, 60).forEach(function (item) {
        var g = geo[item.destId];
        if (!g) return;
        var n = (jitter[item.destId] = (jitter[item.destId] || 0) + 1);
        var angle = n * 2.1;
        var rad = 0.015 * Math.sqrt(n);
        var lat = g.lat + Math.cos(angle) * rad;
        var lng = g.lng + Math.sin(angle) * rad;
        var marker = window.L.circleMarker([lat, lng], {
          radius: 6,
          color: '#FFFFFF',
          weight: 1.5,
          fillColor: state.mapLayer === 'hotels' ? '#B8893A' : '#18796C',
          fillOpacity: 0.92
        });
        marker.bindPopup(
          '<div style="min-width:180px; font-family:Plus Jakarta Sans,sans-serif;">' +
          '<strong>' + esc(item.name) + '</strong><br>' +
          '<span style="font-size:0.78rem; color:#555;">' + esc(item.place || item.destId) + '</span><br>' +
          '<a href="' + esc(item.bookingUrl || './plan') + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:5px;color:#1B4D3E;font-weight:600;">Check availability &rarr;</a>' +
          '</div>'
        );
        marker.addTo(state.leafletLayerGroup);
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
        '<span class="extra-card__price-pill">From ' + esc(formatPrice(a.priceUsd)) + '</span>' +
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
        '<span class="festival-card__month">📅 ' + esc(f.monthLabel) + ' · ' + esc(f.dateHint) + '</span>' +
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
        '<div><strong>' + esc(r.flag + ' ' + r.name) + '</strong><div style="font-size:0.74rem;color:var(--ink-muted);">' + esc(r.origin) + '</div></div>' +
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
     #9 Newsletter / Free Sri Lanka Itinerary PDF Capture
     ------------------------------------------------------------------------ */
  function initNewsletter() {
    var form = document.getElementById('newsletter-form');
    var status = document.getElementById('newsletter-status');
    if (!form || !status) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var email = input ? input.value.trim() : '';
      if (!email || email.indexOf('@') === -1) return;

      try { localStorage.setItem('serendib_newsletter_email', email); } catch (err) {}

      // If contact email is configured, quietly forward subscription via FormSubmit
      var contact = window.SERENDIB_CONTACT || {};
      if (contact.email && typeof fetch === 'function') {
        fetch('https://formsubmit.co/ajax/' + encodeURIComponent(contact.email), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ _subject: 'Serendib Free PDF Itinerary Request', email: email })
        }).catch(function () {});
      }

      status.hidden = false;
      status.innerHTML =
        '✓ Unlocked for <strong>' + esc(email) + '</strong> — ' +
        '<button type="button" class="btn btn--outline" id="download-free-pdf-btn" style="margin-left:0.5rem; border-color:rgba(255,255,255,0.45); color:#fff; padding:0.3rem 0.8rem; font-size:0.8rem;">Download / Print 10-Day PDF &rarr;</button>';
      if (input) input.value = '';

      var pdfBtn = document.getElementById('download-free-pdf-btn');
      if (pdfBtn) {
        pdfBtn.addEventListener('click', openPrintableFreePdf);
      }
    });
  }

  function openPrintableFreePdf() {
    var win = window.open('', '_blank', 'width=860,height=920');
    if (!win) { window.location.href = './plan'; return; }
    win.document.write(
      '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Serendib Free 10-Day Sri Lanka Itinerary</title>' +
      '<style>body{font-family:Georgia,serif;max-width:740px;margin:32px auto;padding:0 20px;color:#1b2622;line-height:1.6}h1{margin-bottom:4px}h2{border-bottom:1px solid #ccc;padding-bottom:4px;margin-top:24px}.tag{font-family:monospace;font-size:12px;color:#b85a32;text-transform:uppercase}</style>' +
      '</head><body>' +
      '<p class="tag">SERENDIB TRAVELS · FREE 10-DAY SRI LANKA BLUEPRINT</p>' +
      '<h1>Classic Sri Lanka: Culture, Tea Country, Safari &amp; Coast</h1>' +
      '<p><strong>Best Months:</strong> Dec – Apr (South Coast) &middot; May – Sep (swap Galle for Trincomalee / Nilaveli)</p>' +
      '<h2>Days 1–2 · Sigiriya &amp; Dambulla</h2><p>Climb Sigiriya Rock Fortress at 7:00 AM before midday heat, visit Dambulla painted cave temples, and enjoy an afternoon Minneriya elephant safari.</p>' +
      '<h2>Days 3–4 · Kandy</h2><p>Experience evening drumming at the Temple of the Sacred Tooth Relic, Royal Botanical Gardens Peradeniya, and Kandyan heritage crafts.</p>' +
      '<h2>Days 5–6 · Nuwara Eliya &amp; Ella (Scenic Train)</h2><p>Tour a misty highland tea estate, then ride the 3-hour Nanu Oya → Ella mountain train while your driver delivers your bags ahead. Walk Nine Arch Bridge &amp; Little Adam’s Peak.</p>' +
      '<h2>Days 7–8 · Yala National Park</h2><p>6:00 AM open-jeep leopard &amp; elephant safari across Yala Block I or quieter Block V.</p>' +
      '<h2>Days 9–10 · Galle Fort &amp; South Coast</h2><p>Sunset stroll on Galle Fort Dutch ramparts, swim at Unawatuna or Mirissa, and expressway transfer to CMB Airport.</p>' +
      '<h2>Essential Numbers &amp; Tips</h2><p>ETA Visa: eta.gov.lk &middot; Tourist Police: 1912 &middot; Ambulance: 1990 &middot; SIM: Dialog/Mobitel at CMB Arrivals.</p>' +
      '<p style="margin-top:28px;"><button onclick="window.print()" style="padding:10px 18px;font-size:14px;cursor:pointer;">Save as PDF / Print</button></p>' +
      '</body></html>'
    );
    win.document.close();
  }

  /* ------------------------------------------------------------------------
     #3 Practical Info Handbook (renders on info.html & preview strip)
     ------------------------------------------------------------------------ */
  function renderPracticalInfo() {
    var grid = document.getElementById('practical-info-grid');
    if (!grid) return;
    grid.innerHTML = EXTRAS.PRACTICAL_INFO.map(function (sec) {
      var list = sec.points.map(function (pt) { return '<li>' + esc(pt) + '</li>'; }).join('');
      return (
        '<article class="info-handbook-card">' +
        '<div class="extra-card__meta">' +
        '<span style="font-size:1.5rem;" aria-hidden="true">' + sec.icon + '</span>' +
        '<span class="extra-tag">' + esc(sec.badge) + '</span>' +
        '</div>' +
        '<h3 class="extra-card__title">' + esc(sec.title) + '</h3>' +
        '<ul>' + list + '</ul>' +
        '</article>'
      );
    }).join('');
  }

  /* ------------------------------------------------------------------------
     #7 Plan Page Price Estimator + #16 Share Link & PDF Export
     ------------------------------------------------------------------------ */
  function initPlanEnhancements() {
    if (!document.body.classList.contains('plan-page')) return;

    // 1. Restore shared itinerary from ?share=... or ?month=...&dest=...
    restoreSharedPlanFromUrl();

    // 2. Inject Live Price Estimator & Share/PDF bar inside #planner-aside
    var aside = document.getElementById('planner-aside');
    if (aside && !document.getElementById('plan-price-estimator')) {
      var est = document.createElement('div');
      est.id = 'plan-price-estimator';
      est.className = 'price-estimator-card';
      aside.appendChild(est);

      var bar = document.createElement('div');
      bar.className = 'plan-share-bar';
      bar.innerHTML =
        '<button type="button" class="btn btn--outline" id="plan-share-link-btn">🔗 Copy Share Link</button>' +
        '<button type="button" class="btn btn--outline" id="plan-export-pdf-btn">📄 Export PDF</button>';
      aside.appendChild(bar);

      var shareBtn = document.getElementById('plan-share-link-btn');
      if (shareBtn) {
        shareBtn.addEventListener('click', copyShareablePlanUrl);
      }
      var pdfBtn = document.getElementById('plan-export-pdf-btn');
      if (pdfBtn) {
        pdfBtn.addEventListener('click', function () { window.print(); });
      }
    }

    renderPlanPriceEstimator();

    // Re-calculate whenever user clicks or changes any planner control
    var modal = document.getElementById('planner-modal');
    if (modal) {
      modal.addEventListener('click', function () { setTimeout(renderPlanPriceEstimator, 60); });
      modal.addEventListener('change', function () { setTimeout(renderPlanPriceEstimator, 60); });
    }
  }

  function restoreSharedPlanFromUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      var share = params.get('share');
      if (share) {
        var decoded = JSON.parse(decodeURIComponent(atob(share)));
        if (Array.isArray(decoded.stops) && decoded.stops.length) {
          localStorage.setItem('serendib_route_v2', JSON.stringify(decoded.stops));
        }
        if (decoded.nights && typeof decoded.nights === 'object') {
          localStorage.setItem('serendib_nights_v1', JSON.stringify(decoded.nights));
        }
      } else {
        var dest = params.get('dest');
        if (dest) {
          var cur = JSON.parse(localStorage.getItem('serendib_route_v2') || '[]');
          if (cur.indexOf(dest) === -1) {
            cur.push(dest);
            localStorage.setItem('serendib_route_v2', JSON.stringify(cur));
          }
        }
      }
    } catch (e) {}
  }

  function copyShareablePlanUrl() {
    var stops = [];
    var nights = {};
    try {
      stops = JSON.parse(localStorage.getItem('serendib_route_v2') || '[]');
      nights = JSON.parse(localStorage.getItem('serendib_nights_v1') || '{}');
    } catch (e) {}
    var payload = btoa(encodeURIComponent(JSON.stringify({ stops: stops, nights: nights })));
    var shareUrl = window.location.origin + window.location.pathname + '?share=' + encodeURIComponent(payload);
    var btn = document.getElementById('plan-share-link-btn');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(function () {
        if (btn) {
          btn.textContent = '✓ Share Link Copied!';
          setTimeout(function () { btn.textContent = '🔗 Copy Share Link'; }, 2400);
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
      stops = JSON.parse(localStorage.getItem('serendib_route_v2') || '[]');
      nightsMap = JSON.parse(localStorage.getItem('serendib_nights_v1') || '{}');
    } catch (e) {}

    var totalNights = 0;
    stops.forEach(function (id) { totalNights += Math.max(1, parseInt(nightsMap[id], 10) || 2); });
    if (totalNights === 0) totalNights = 7;

    var travEl = document.getElementById('planner-travelers-val');
    var guests = travEl ? Math.max(1, parseInt(travEl.textContent, 10) || 2) : 2;
    var rooms = Math.max(1, Math.ceil(guests / 2));

    var stayBtn = document.querySelector('#planner-stay-grid .is-active');
    var stayTier = (stayBtn && stayBtn.dataset.stay) || 'hotels';
    var starBtn = document.querySelector('#planner-hotel-star-pills .is-active');
    var starKey = (starBtn && starBtn.dataset.hotelStar) || 'all';
    var villaBtn = document.querySelector('#planner-villa-tier-pills .is-active');
    var villaKey = (villaBtn && villaBtn.dataset.villaTier) || 'all';
    var trBtn = document.querySelector('#planner-transport-pills .is-active');
    var trKey = (trBtn && trBtn.dataset.transport) || 'chauffeur';

    var R = EXTRAS.PRICE_RATES_USD;
    var nightlyRate = stayTier === 'boutique'
      ? (R.staysPerNightPerRoom.boutique[villaKey] || R.staysPerNightPerRoom.boutique.all)
      : (stayTier === 'teaSanctuary'
        ? R.staysPerNightPerRoom.teaSanctuary.all
        : (R.staysPerNightPerRoom.hotels[starKey] || R.staysPerNightPerRoom.hotels.all));

    var stayUsd = nightlyRate * rooms * totalNights;
    var transportUsd = (R.transportPerDay[trKey] || 68) * (totalNights + 1);
    var expUsd = R.experiencePerPersonPerDay * guests * totalNights;
    var totalUsd = stayUsd + transportUsd + expUsd;
    var perPersonUsd = Math.round(totalUsd / guests);

    el.innerHTML =
      '<span class="mono-label" style="color:var(--accent-terracotta);">ESTIMATED TRIP BUDGET (' + esc(state.currency) + ')</span>' +
      '<div class="price-estimator-card__total">' + esc(formatPrice(totalUsd)) + '</div>' +
      '<div style="font-size:0.78rem; color:var(--ink-muted); margin-bottom:0.55rem;">~' + esc(formatPrice(perPersonUsd)) + ' per guest · ' + totalNights + ' nights · ' + guests + ' guests (' + rooms + ' room' + (rooms > 1 ? 's' : '') + ')</div>' +
      '<div class="price-estimator-rows">' +
      '<div class="price-estimator-row"><span>Stays (' + rooms + '× ' + totalNights + 'N)</span><strong>' + esc(formatPrice(stayUsd)) + '</strong></div>' +
      '<div class="price-estimator-row"><span>Private Transport</span><strong>' + esc(formatPrice(transportUsd)) + '</strong></div>' +
      '<div class="price-estimator-row"><span>Safaris, Rail &amp; Sights</span><strong>' + esc(formatPrice(expUsd)) + '</strong></div>' +
      '</div>';
  }

  /* ------------------------------------------------------------------------
     #6 Floating WhatsApp Chat Button
     ------------------------------------------------------------------------ */
  function initWhatsAppFab() {
    if (document.getElementById('whatsapp-fab')) return;
    var contact = window.SERENDIB_CONTACT || {};
    var num = (contact.whatsapp || '').replace(/[^\d]/g, '');

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'whatsapp-fab';
    btn.className = 'whatsapp-fab';
    btn.setAttribute('aria-label', 'Chat on WhatsApp with Serendib Colombo Desk');
    btn.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.95L0 24l6.29-1.65a11.87 11.87 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42zM12.07 21.8h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.47-4.44 9.88-9.9 9.88zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.69.63.71.23 1.35.2 1.86.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>' +
      '<span class="whatsapp-fab__label">WhatsApp Desk</span>';

    btn.addEventListener('click', function () {
      var stops = [];
      try { stops = JSON.parse(localStorage.getItem('serendib_route_v2') || '[]'); } catch (e) {}
      var msg = 'Ayubowan Serendib Travels! I would love help planning a Sri Lanka trip' +
        (stops.length ? ' covering: ' + stops.join(', ') + '.' : '.');
      if (num) {
        window.open('https://wa.me/' + num + '?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = './plan';
      }
    });

    document.body.appendChild(btn);
  }

  /* ------------------------------------------------------------------------
     #13 PWA Service Worker Registration & Offline Indicator
     ------------------------------------------------------------------------ */
  function initPwa() {
    if ('serviceWorker' in navigator && window.location.protocol.indexOf('http') === 0) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }
  }

  /* ------------------------------------------------------------------------
     Boot All Extended Features
     ------------------------------------------------------------------------ */
  function boot() {
    initCurrencySwitcher();
    refreshLiveRates();
    initLiveWeather();
    initInteractiveMap();
    initActivities();
    renderWildlife();
    initFestivals();
    initGuides();
    renderReviews();
    initGallery();
    initNewsletter();
    renderPracticalInfo();
    initPlanEnhancements();
    initWhatsAppFab();
    initPwa();

    // Refresh price badges on hotel/villa cards after app.js renders them
    setTimeout(updateStayPriceHints, 120);
    var hotelsGrid = document.getElementById('hotels-grid');
    var villasGrid = document.getElementById('villas-grid');
    if (window.MutationObserver) {
      [hotelsGrid, villasGrid].forEach(function (g) {
        if (!g) return;
        new MutationObserver(function () { updateStayPriceHints(); }).observe(g, { childList: true });
      });
    }
  }

  window.SerendibExtras = {
    formatPrice: formatPrice,
    getCurrency: function () { return state.currency; },
    refreshEstimator: renderPlanPriceEstimator
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
