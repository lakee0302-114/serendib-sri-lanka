/* Serendib Travels - Dedicated My Profile Page */

(function () {
  'use strict';

  var data = window.SERENDIB_DATA || {};
  var LOCALES = window.SERENDIB_LOCALES || {};
  var DESTINATIONS_META = data.DESTINATIONS_META || [];
  var SAVED_STOPS_KEY = 'serendib_saved_stops_v1';
  var THEME_KEY = 'serendib_theme_v1';
  var LANG_KEY = 'serendib_lang_v1';
  var PENDING_TRIP_KEY = 'serendib_pending_trip_v1';
  var EDIT_TRIP_KEY = 'serendib_edit_trip_v1';

  var SVG_ICONS = {
    moon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    sun: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
  };

  var state = {
    theme: document.documentElement.getAttribute('data-theme') || 'light',
    lang: 'en',
    locale: LOCALES.en || null,
    user: null,
    profile: null,
    trips: [],
    savedStopIds: [],
    activeTab: 'trips',
    activeTripRef: null,
    authMode: 'signin',
    pendingTripToSave: null,
    toastTimer: null
  };

  var dom = {};

  function el(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    if (!dom.toast) return;
    dom.toast.textContent = msg;
    dom.toast.classList.add('is-shown');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      dom.toast.classList.remove('is-shown');
    }, 3200);
  }

  function setMsg(target, msg) {
    if (!target) return;
    target.textContent = msg || '';
    target.hidden = !msg;
  }

  function getAccStrings() {
    return (state.locale && state.locale.ui && state.locale.ui.account) || {};
  }

  function getLocaleValue(key) {
    if (!state.locale || !state.locale.ui) return null;
    var parts = String(key || '').split('.');
    var cur = state.locale.ui;
    for (var i = 0; i < parts.length; i++) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, parts[i])) {
        cur = cur[parts[i]];
      } else {
        return null;
      }
    }
    return cur;
  }

  function applyStaticTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var val = getLocaleValue(node.getAttribute('data-i18n'));
      if (typeof val === 'string' && val) {
        node.textContent = val;
      }
    });
  }

  function syncThemeUI() {
    var isDark = state.theme === 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    if (dom.metaThemeColor) dom.metaThemeColor.setAttribute('content', isDark ? '#131A18' : '#F7F5F0');
    if (dom.themeIcon) dom.themeIcon.innerHTML = isDark ? SVG_ICONS.sun : SVG_ICONS.moon;
    if (dom.themeLabel) dom.themeLabel.textContent = isDark ? 'Light' : 'Dark';
    if (dom.themeToggle) dom.themeToggle.setAttribute('aria-pressed', String(isDark));
  }

  function initTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') state.theme = saved;
    } catch (e) {}
    syncThemeUI();
    if (dom.themeToggle) {
      dom.themeToggle.addEventListener('click', function () {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem(THEME_KEY, state.theme); } catch (e) {}
        syncThemeUI();
      });
    }
  }

  function initLanguage() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved && LOCALES[saved]) state.lang = saved;
    } catch (e) {}
    state.locale = LOCALES[state.lang] || LOCALES.en || {};
    document.documentElement.setAttribute('lang', state.lang);
    document.documentElement.setAttribute('dir', state.lang === 'ar' || state.lang === 'he' ? 'rtl' : 'ltr');
    if (dom.langCode) dom.langCode.textContent = state.lang.toUpperCase();
    applyStaticTranslations();

    if (dom.langMenu) {
      var codes = Object.keys(LOCALES);
      dom.langMenu.innerHTML = codes.map(function (code) {
        var loc = LOCALES[code];
        var active = code === state.lang ? ' is-selected' : '';
        return '<button type="button" class="lang-option' + active + '" data-lang="' + escapeHtml(code) + '" role="option" aria-selected="' + (code === state.lang) + '">' +
          '<span>' + escapeHtml((loc && loc.nativeName) || code.toUpperCase()) + '</span>' +
          '<span class="lang-option__code">' + escapeHtml(code.toUpperCase()) + '</span>' +
          '</button>';
      }).join('');
      dom.langMenu.querySelectorAll('[data-lang]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var next = btn.dataset.lang;
          if (!LOCALES[next]) return;
          state.lang = next;
          state.locale = LOCALES[next];
          try { localStorage.setItem(LANG_KEY, next); } catch (e) {}
          document.documentElement.setAttribute('lang', next);
          document.documentElement.setAttribute('dir', next === 'ar' || next === 'he' ? 'rtl' : 'ltr');
          if (dom.langCode) dom.langCode.textContent = next.toUpperCase();
          dom.langMenu.hidden = true;
          if (dom.langTrigger) dom.langTrigger.setAttribute('aria-expanded', 'false');
          applyStaticTranslations();
          renderProfilePage();
        });
      });
    }

    if (dom.langTrigger && dom.langMenu) {
      dom.langTrigger.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = dom.langMenu.hidden;
        dom.langMenu.hidden = !open;
        dom.langTrigger.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', function (e) {
        if (!dom.langDropdown.contains(e.target)) {
          dom.langMenu.hidden = true;
          dom.langTrigger.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  function initMobileNav() {
    if (!dom.mobileNav) return;
    function openNav() {
      dom.mobileNav.classList.add('is-open');
      dom.mobileNav.setAttribute('aria-hidden', 'false');
      document.body.classList.add('mobile-nav-open');
      if (dom.mobileMenuOpen) dom.mobileMenuOpen.setAttribute('aria-expanded', 'true');
    }
    function closeNav() {
      dom.mobileNav.classList.remove('is-open');
      dom.mobileNav.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('mobile-nav-open');
      if (dom.mobileMenuOpen) dom.mobileMenuOpen.setAttribute('aria-expanded', 'false');
    }
    if (dom.mobileMenuOpen) dom.mobileMenuOpen.addEventListener('click', openNav);
    if (dom.mobileMenuClose) dom.mobileMenuClose.addEventListener('click', closeNav);
    dom.mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeNav);
    });
  }

  function readSavedStops() {
    try {
      var raw = localStorage.getItem(SAVED_STOPS_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      var valid = DESTINATIONS_META.map(function (d) { return d.id; });
      state.savedStopIds = Array.isArray(parsed) ? parsed.filter(function (id) { return valid.indexOf(id) !== -1; }) : [];
    } catch (e) {
      state.savedStopIds = [];
    }
  }

  function writeSavedStops() {
    try { localStorage.setItem(SAVED_STOPS_KEY, JSON.stringify(state.savedStopIds)); } catch (e) {}
  }

  function findDestMeta(id) {
    for (var i = 0; i < DESTINATIONS_META.length; i++) {
      if (DESTINATIONS_META[i].id === id) return DESTINATIONS_META[i];
    }
    return null;
  }

  function getDestLocaleName(id) {
    var locs = (state.locale && state.locale.destinations) || {};
    if (locs[id] && locs[id].name) return locs[id].name;
    return String(id || '').replace(/-/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }

  function getHotelMapUrls(hotelName, dest) {
    var areaName = (dest && dest.name) || 'Sri Lanka';
    var mapQuery = hotelName + ', ' + areaName + ', Sri Lanka';
    return {
      bookingUrl: 'https://www.booking.com/searchresults.html?ss=' + encodeURIComponent(mapQuery),
      bookingAreaUrl: 'https://www.booking.com/searchresults.html?ss=' + encodeURIComponent(areaName + ', Sri Lanka')
    };
  }

  function buildTripSummaryText(trip) {
    var lines = [
      'Serendib Travels — Trip Reference: ' + (trip.refCode || ''),
      'Route: ' + ((trip.stops || []).join(' -> ') || 'Custom Sri Lanka Route'),
      'Month / Dates: ' + (trip.arrivalDate ? (trip.arrivalDate + (trip.departureDate ? ' to ' + trip.departureDate : '')) : (trip.month || '')),
      'Duration: ' + (trip.nights || 0) + ' nights · Travelers: ' + (trip.travelers || 2),
      'Stay: ' + (trip.stayDisplay || trip.stayTier || '—') + ' · Transport: ' + (trip.transportDisplay || trip.transport || '—')
    ];
    if (Array.isArray(trip.schedule) && trip.schedule.length) {
      lines.push('\nDay-by-Day Schedule:');
      trip.schedule.forEach(function (entry) {
        lines.push('- ' + entry.dayRange + ': ' + entry.stopName + ' (' + entry.nights + ' nights)');
        if (entry.legText) lines.push('  • Transfer: ' + entry.legText);
        if (entry.highlight) lines.push('  • Highlight: ' + entry.highlight);
        if (entry.diningSpot) lines.push('  • Dining: ' + entry.diningSpot + (entry.diningDetail ? ' — ' + entry.diningDetail : ''));
      });
    }
    if (trip.notes) lines.push('\nNotes: ' + trip.notes);
    return lines.join('\n');
  }

  function printTripDossier(trip) {
    if (!dom.printDossier) return;
    var p = (state.locale && state.locale.ui && state.locale.ui.planner) || {};
    var monthObj = (state.locale && state.locale.months && state.locale.months[trip.month]) || { fullName: trip.month || 'Sri Lanka', headline: '' };
    var daysHtml = Array.isArray(trip.schedule) ? trip.schedule.map(function (entry) {
      return '<div class="pd-day-card">' +
        '<div class="pd-day-card__head"><span class="pd-day-badge">' + escapeHtml(entry.dayRange) + '</span>' +
        '<h4 class="pd-day-card__title">' + escapeHtml(entry.stopName) + '</h4>' +
        '<span class="pd-nights-pill">' + escapeHtml(entry.nights) + 'N</span></div>' +
        '<div class="pd-day-card__body">' +
        (entry.legText ? '<p><strong>Transfer:</strong> ' + escapeHtml(entry.legText) + '</p>' : '') +
        (entry.highlight ? '<p><strong>Highlight:</strong> ' + escapeHtml(entry.highlight) + '</p>' : '') +
        (entry.diningSpot ? '<p><strong>Dining:</strong> ' + escapeHtml(entry.diningSpot) + '</p>' : '') +
        '</div></div>';
    }).join('') : '';

    dom.printDossier.innerHTML =
      '<div class="pd-sheet">' +
      '<div class="pd-header"><div><span class="pd-kicker">SERENDIB TRAVELS · TRIP DOSSIER</span>' +
      '<h1 class="pd-title">' + escapeHtml((trip.stops || []).join(' → ') || 'Sri Lanka Journey') + '</h1>' +
      '<p class="pd-subtitle">' + escapeHtml(monthObj.fullName) + ' · ' + escapeHtml(trip.nights || 0) + ' ' + escapeHtml(p.summaryMetaNights || 'Nights') + ' · Ref ' + escapeHtml(trip.refCode) + '</p></div></div>' +
      '<div class="pd-days">' + daysHtml + '</div></div>';

    window.print();
  }

  function friendlyCustomerAuthError(err) {
    var code = (err && err.code) || '';
    if (code === 'auth/configuration-not-found' || code === 'auth/operation-not-allowed') return 'Google or Email sign-in is not enabled yet in Firebase Console.';
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return 'Google sign-in popup was closed before completing.';
    if (code === 'auth/email-already-in-use') return 'An account with this email already exists. Please sign in instead.';
    if (code === 'auth/weak-password') return 'Please choose a stronger password (at least 6 characters).';
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') return 'Incorrect email or password.';
    if (code === 'auth/invalid-email') return 'Please enter a valid email address.';
    if (code === 'auth/too-many-requests') return 'Too many attempts. Please wait a few minutes and try again.';
    return (err && err.message) || 'Authentication error. Please try again.';
  }

  function switchTab(tab) {
    state.activeTab = tab;
    if (tab !== 'trips') state.activeTripRef = null;
    document.querySelectorAll('[data-profile-tab]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.profileTab === tab);
    });
    if (dom.paneTrips) dom.paneTrips.hidden = tab !== 'trips';
    if (dom.panePlaces) dom.panePlaces.hidden = tab !== 'places';
    if (dom.paneSettings) dom.paneSettings.hidden = tab !== 'settings';
    renderProfilePage();
  }

  function bindDeleteTripButton(btn, refCode, acc) {
    var fb = window.SERENDIB_FIREBASE;
    if (!btn || !fb || typeof fb.deleteUserTrip !== 'function') return;
    btn.addEventListener('click', function () {
      if (btn.dataset.armed !== '1') {
        btn.dataset.armed = '1';
        btn.classList.add('is-armed');
        btn.textContent = acc.confirmDeleteBtn || 'Confirm Delete?';
        setTimeout(function () {
          if (btn.isConnected && btn.dataset.armed === '1') {
            btn.dataset.armed = '';
            btn.classList.remove('is-armed');
            btn.textContent = acc.deleteTripBtn || 'Delete';
          }
        }, 4000);
        return;
      }
      btn.disabled = true;
      btn.textContent = acc.deletingBtn || 'Deleting...';
      fb.deleteUserTrip(refCode).then(function () {
        state.trips = state.trips.filter(function (t) { return t.refCode !== refCode; });
        if (state.activeTripRef === refCode) state.activeTripRef = null;
        renderProfilePage();
        showToast(acc.deleteSuccessToast || 'Saved trip removed.');
      }).catch(function () {
        btn.disabled = false;
        btn.dataset.armed = '';
        btn.classList.remove('is-armed');
        btn.textContent = acc.deleteTripBtn || 'Delete';
        showToast('Could not delete trip. Please try again.');
      });
    });
  }

  function openTripInPlanner(trip) {
    try { sessionStorage.setItem(EDIT_TRIP_KEY, JSON.stringify(trip)); } catch (e) {}
    window.location.href = './?editTrip=1';
  }

  function renderTripDetail(trip) {
    var acc = getAccStrings();
    var p = (state.locale && state.locale.ui && state.locale.ui.planner) || {};
    var nightsUnit = (state.locale && state.locale.ui && state.locale.ui.atlas && state.locale.ui.atlas.nightsUnit) || ' nights';
    var monthObj = (state.locale && state.locale.months && state.locale.months[trip.month]) || { fullName: trip.month || 'Sri Lanka', headline: '' };
    var stayText = trip.stayDisplay || trip.stayTier || '—';
    var transportText = trip.transportDisplay || trip.transport || '—';
    var dateRange = trip.arrivalDate ? trip.arrivalDate + (trip.departureDate ? ' → ' + trip.departureDate : '') : monthObj.fullName;

    var daysHtml = Array.isArray(trip.schedule) && trip.schedule.length
      ? trip.schedule.map(function (entry) {
          var meta = findDestMeta(entry.stopId);
          var thumb = (meta && meta.image) || './assets/images/sigiriya.jpg';
          return (
            '<article class="trip-day-card is-clickable" data-open-stop="' + escapeHtml(entry.stopId) + '" role="button" tabindex="0">' +
            '<img class="trip-day-card__img" src="' + escapeHtml(thumb) + '" alt="' + escapeHtml(entry.stopName) + '" loading="lazy" />' +
            '<div class="trip-day-card__body">' +
            '<span class="mono-label" style="color:var(--accent-tea);">' + escapeHtml(entry.dayRange) + ' · ' + escapeHtml(entry.nights) + nightsUnit + ' · Details &rarr;</span>' +
            '<h4>' + escapeHtml(entry.stopName) + '</h4>' +
            '<div class="trip-day-card__lines">' +
            (entry.legText ? '<div><strong>' + escapeHtml(p.transferLabel || 'Transfer') + ':</strong> ' + escapeHtml(entry.legText) + '</div>' : '') +
            (entry.highlight ? '<div><strong>' + escapeHtml(p.seeLabel || 'See') + ':</strong> ' + escapeHtml(entry.highlight) + '</div>' : '') +
            (entry.diningSpot ? '<div><strong>' + escapeHtml(p.eatLabel || 'Eat') + ':</strong> ' + escapeHtml(entry.diningSpot) + (entry.diningDetail ? ' — ' + escapeHtml(entry.diningDetail) : '') + '</div>' : '') +
            (entry.hotelName ? (function () {
              var hu = getHotelMapUrls(entry.hotelName, { id: entry.stopId, name: entry.stopName });
              return '<div class="day-review-hotel"><strong>Hotel:</strong> ' + escapeHtml(entry.hotelName) + ' · <a href="' + hu.bookingUrl + '" target="_blank" rel="noopener noreferrer">Check on Booking.com</a> · <a href="' + hu.bookingAreaUrl + '" target="_blank" rel="noopener noreferrer">Nearby available</a></div>';
            })() : '') +
            '</div></div></article>'
          );
        }).join('')
      : '<p style="color:var(--ink-muted);">' + escapeHtml((trip.stops || []).join(' → ')) + '</p>';

    dom.detailPane.innerHTML =
      '<div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.85rem;">' +
      '<button type="button" class="btn btn--outline" id="acc-detail-back">&larr; ' + escapeHtml(acc.backListBtn || 'All Saved Trips') + '</button>' +
      '<span class="saved-trip-card__ref">' + escapeHtml(trip.refCode) + '</span>' +
      '</div>' +
      '<div class="trip-detail-hero">' +
      '<span class="mono-label" style="color:var(--accent-terracotta); display:block; margin-bottom:0.25rem;">' + escapeHtml(monthObj.fullName) + (monthObj.headline ? ' · ' + escapeHtml(monthObj.headline) : '') + '</span>' +
      '<h3 class="display-serif" style="margin:0 0 0.5rem; font-size:clamp(1.35rem, 1.1rem + 0.8vw, 1.8rem);">' + (trip.nights ? escapeHtml(trip.nights) + ' ' + escapeHtml(p.summaryMetaNights || 'Nights') + ' · ' : '') + escapeHtml((trip.stops || []).join(' → ') || 'Sri Lanka Journey') + '</h3>' +
      '<div class="confirmed-meta-grid">' +
      '<div><span>' + escapeHtml(p.dateLabel || 'Dates') + '</span><strong>' + escapeHtml(dateRange) + '</strong></div>' +
      '<div><span>' + escapeHtml(p.summaryMetaTravelers || 'Travelers') + '</span><strong>' + escapeHtml(trip.travelers || 2) + '</strong></div>' +
      '<div><span>' + escapeHtml(p.summaryMetaStay || 'Stay') + '</span><strong>' + escapeHtml(stayText) + '</strong></div>' +
      '<div><span>' + escapeHtml(p.transportHeading || 'Transport') + '</span><strong>' + escapeHtml(transportText) + '</strong></div>' +
      (Array.isArray(trip.foodPrefs) && trip.foodPrefs.length ? '<div><span>' + escapeHtml(p.foodHeading || 'Food') + '</span><strong>' + escapeHtml(trip.foodPrefs.join(', ')) + '</strong></div>' : '') +
      (Array.isArray(trip.interests) && trip.interests.length ? '<div><span>' + escapeHtml(p.interestsHeading || 'Interests') + '</span><strong>' + escapeHtml(trip.interests.join(', ')) + '</strong></div>' : '') +
      (trip.notes ? '<div style="grid-column:1 / -1;"><span>' + escapeHtml(p.notesLabel || 'Notes') + '</span><strong>' + escapeHtml(trip.notes) + '</strong></div>' : '') +
      '</div>' +
      '<div style="display:flex; flex-wrap:wrap; gap:0.55rem;">' +
      '<button type="button" class="btn btn--primary" id="acc-detail-edit">' + escapeHtml(acc.loadPlannerBtn || 'Edit in Planner') + '</button>' +
      '<button type="button" class="btn btn--outline" id="acc-detail-copy">' + escapeHtml(p.copySummaryBtn || 'Copy Summary') + '</button>' +
      '<button type="button" class="btn btn--outline" id="acc-detail-print">' + escapeHtml(p.printBtn || 'Print / Save PDF') + '</button>' +
      '<button type="button" class="btn btn--outline" id="acc-detail-delete">' + escapeHtml(acc.deleteTripBtn || 'Delete') + '</button>' +
      '</div></div>' +
      '<div class="trip-detail-days">' + daysHtml + '</div>';

    el('acc-detail-back').addEventListener('click', function () {
      state.activeTripRef = null;
      renderProfilePage();
    });
    el('acc-detail-edit').addEventListener('click', function () { openTripInPlanner(trip); });
    el('acc-detail-copy').addEventListener('click', function () {
      var txt = buildTripSummaryText(trip);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast(p.copySuccess || 'Summary copied!'); });
      }
    });
    el('acc-detail-print').addEventListener('click', function () { printTripDossier(trip); });
    bindDeleteTripButton(el('acc-detail-delete'), trip.refCode, acc);

    dom.detailPane.querySelectorAll('[data-open-stop]').forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        window.location.href = './?place=' + encodeURIComponent(card.dataset.openStop);
      });
    });
  }

  function renderSavedPlacesPane() {
    readSavedStops();
    if (dom.placesBadge) dom.placesBadge.textContent = String(state.savedStopIds.length);
    if (!dom.placesGrid || !dom.placesEmpty) return;

    dom.placesEmpty.hidden = state.savedStopIds.length > 0;
    dom.placesGrid.hidden = state.savedStopIds.length === 0;
    if (dom.placesPlanBtn) dom.placesPlanBtn.hidden = state.savedStopIds.length === 0;

    dom.placesGrid.innerHTML = state.savedStopIds.map(function (id) {
      var meta = findDestMeta(id) || {};
      var name = getDestLocaleName(id);
      var img = meta.image || './assets/images/sigiriya.jpg';
      var region = meta.region || 'Sri Lanka';
      var nights = meta.nights || 2;
      return (
        '<article class="profile-place-card">' +
        '<img class="profile-place-card__img" src="' + escapeHtml(img) + '" alt="' + escapeHtml(name) + '" loading="lazy" />' +
        '<div class="profile-place-card__body">' +
        '<h3 class="profile-place-card__title">' + escapeHtml(name) + '</h3>' +
        '<div class="profile-place-card__meta">' + escapeHtml(region) + ' · ' + escapeHtml(nights) + ' nights suggested</div>' +
        '<div class="profile-place-card__actions">' +
        '<a href="./?place=' + encodeURIComponent(id) + '" class="btn btn--primary">View Place</a>' +
        '<button type="button" class="btn btn--outline" data-remove-place="' + escapeHtml(id) + '">Remove</button>' +
        '</div></div></article>'
      );
    }).join('');

    dom.placesGrid.querySelectorAll('[data-remove-place]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.dataset.removePlace;
        state.savedStopIds = state.savedStopIds.filter(function (id) { return id !== target; });
        writeSavedStops();
        renderSavedPlacesPane();
        showToast('Removed from saved places.');
      });
    });
  }

  function renderAuthMode() {
    var acc = getAccStrings();
    var isSignup = state.authMode === 'signup';
    if (dom.tabSignIn) dom.tabSignIn.classList.toggle('is-active', !isSignup);
    if (dom.tabSignUp) dom.tabSignUp.classList.toggle('is-active', isSignup);
    if (dom.nameGroup) dom.nameGroup.hidden = !isSignup;
    if (dom.submitBtn) dom.submitBtn.textContent = isSignup ? (acc.createAccountBtn || 'Create Account') : (acc.signInBtn || 'Sign In');
    if (dom.pendingBanner) {
      dom.pendingBanner.hidden = !state.pendingTripToSave;
      if (state.pendingTripToSave) {
        dom.pendingBanner.textContent = acc.pendingBanner || 'Sign in or create an account to save this trip to your profile.';
      }
    }
  }

  function renderProfilePage() {
    var acc = getAccStrings();
    var p = (state.locale && state.locale.ui && state.locale.ui.planner) || {};
    var user = state.user;

    if (dom.authView) dom.authView.hidden = Boolean(user);
    if (dom.dashboardView) dom.dashboardView.hidden = !user;

    if (dom.navLabel) dom.navLabel.textContent = user ? (acc.dashboardTitle || 'My Profile') : (acc.navSignIn || 'Sign In');
    if (dom.navCount) {
      dom.navCount.textContent = String(state.trips.length);
      dom.navCount.hidden = !user || state.trips.length === 0;
    }

    if (!user) {
      renderAuthMode();
      return;
    }

    var prof = state.profile || {};
    var nameStr = prof.name || user.displayName || (user.email ? user.email.split('@')[0] : 'Traveler');
    if (dom.displayName) dom.displayName.textContent = nameStr;
    if (dom.displayEmail) dom.displayEmail.textContent = user.email || '';
    if (dom.profileMeta) {
      var metaParts = [prof.country, prof.phone, prof.notes].filter(Boolean);
      dom.profileMeta.textContent = metaParts.join(' · ');
      dom.profileMeta.hidden = metaParts.length === 0;
    }

    if (dom.avatar) {
      var initial = String(nameStr).charAt(0).toUpperCase() || 'S';
      if (user.photoURL && /^https:\/\//i.test(user.photoURL)) {
        dom.avatar.textContent = '';
        var img = document.createElement('img');
        img.src = user.photoURL;
        img.alt = '';
        img.referrerPolicy = 'no-referrer';
        img.onerror = function () { if (dom.avatar) dom.avatar.textContent = initial; };
        dom.avatar.appendChild(img);
      } else {
        dom.avatar.textContent = initial;
      }
    }

    if (dom.profName && document.activeElement !== dom.profName) dom.profName.value = nameStr;
    if (dom.profPhone && document.activeElement !== dom.profPhone) dom.profPhone.value = prof.phone || '';
    if (dom.profCountry && document.activeElement !== dom.profCountry) dom.profCountry.value = prof.country || '';
    if (dom.profNotes && document.activeElement !== dom.profNotes) dom.profNotes.value = prof.notes || '';

    if (dom.tripsBadge) dom.tripsBadge.textContent = String(state.trips.length);
    renderSavedPlacesPane();

    var activeTrip = null;
    if (state.activeTripRef) {
      for (var i = 0; i < state.trips.length; i++) {
        if (state.trips[i].refCode === state.activeTripRef) {
          activeTrip = state.trips[i];
          break;
        }
      }
    }

    if (state.activeTab === 'trips') {
      if (activeTrip && dom.detailPane && dom.listPane) {
        dom.listPane.hidden = true;
        dom.detailPane.hidden = false;
        renderTripDetail(activeTrip);
        return;
      }
      if (dom.listPane) dom.listPane.hidden = false;
      if (dom.detailPane) dom.detailPane.hidden = true;
    }

    if (dom.tripsEmpty) dom.tripsEmpty.hidden = state.trips.length > 0;
    if (dom.tripsGrid) {
      dom.tripsGrid.hidden = state.trips.length === 0;
      dom.tripsGrid.innerHTML = state.trips.map(function (trip) {
        var routeStr = Array.isArray(trip.stops) && trip.stops.length ? trip.stops.join(' → ') : 'Custom Sri Lanka Route';
        var stayStr = trip.stayDisplay || trip.stayTier || '';
        return (
          '<article class="saved-trip-card">' +
          '<div class="saved-trip-card__top">' +
          '<span class="saved-trip-card__ref">' + escapeHtml(trip.refCode) + '</span>' +
          '<span class="mono-label" style="color:var(--ink-muted);">' + escapeHtml(trip.month) + (trip.nights != null ? ' · ' + escapeHtml(trip.nights) + 'N' : '') + '</span>' +
          '</div>' +
          '<h3 class="saved-trip-card__title">' + escapeHtml(routeStr) + '</h3>' +
          '<p class="saved-trip-card__route">' + escapeHtml(stayStr) + (trip.transportDisplay ? ' · ' + escapeHtml(trip.transportDisplay) : '') + '</p>' +
          '<div class="saved-trip-card__meta">' +
          '<span>' + escapeHtml(trip.travelers || 2) + ' ' + escapeHtml(p.summaryMetaTravelers || 'Travelers') + '</span>' +
          (trip.arrivalDate ? '<span>' + escapeHtml(trip.arrivalDate) + '</span>' : '') +
          '</div>' +
          '<div class="saved-trip-card__actions">' +
          '<button type="button" class="btn btn--primary" data-acc-view="' + escapeHtml(trip.refCode) + '">' + escapeHtml(acc.viewTripBtn || 'View Full Plan') + '</button>' +
          '<button type="button" class="btn btn--outline" data-acc-edit="' + escapeHtml(trip.refCode) + '">' + escapeHtml(acc.loadPlannerBtn || 'Edit in Planner') + '</button>' +
          '<button type="button" class="btn btn--outline saved-trip-card__del" data-acc-delete="' + escapeHtml(trip.refCode) + '">' + escapeHtml(acc.deleteTripBtn || 'Delete') + '</button>' +
          '</div></article>'
        );
      }).join('');

      dom.tripsGrid.querySelectorAll('[data-acc-view]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.activeTripRef = btn.dataset.accView;
          renderProfilePage();
        });
      });
      dom.tripsGrid.querySelectorAll('[data-acc-edit]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var match = state.trips.filter(function (t) { return t.refCode === btn.dataset.accEdit; })[0];
          if (match) openTripInPlanner(match);
        });
      });
      dom.tripsGrid.querySelectorAll('[data-acc-delete]').forEach(function (btn) {
        bindDeleteTripButton(btn, btn.dataset.accDelete, acc);
      });
    }
  }

  function loadAccountData() {
    var fb = window.SERENDIB_FIREBASE;
    if (!fb || !state.user) return;
    if (typeof fb.loadUserProfile === 'function') {
      fb.loadUserProfile().then(function (prof) {
        state.profile = prof || null;
        renderProfilePage();
      }).catch(function () {});
    }
    if (typeof fb.loadUserTrips === 'function') {
      fb.loadUserTrips().then(function (list) {
        state.trips = list || [];
        renderProfilePage();
      }).catch(function () {});
    }
  }

  function init() {
    dom = {
      metaThemeColor: el('meta-theme-color'),
      themeToggle: el('theme-toggle'),
      themeIcon: el('theme-icon'),
      themeLabel: el('theme-label'),
      langDropdown: el('lang-dropdown'),
      langTrigger: el('lang-trigger'),
      langCode: el('lang-current-code'),
      langMenu: el('lang-menu'),
      navLabel: el('profile-nav-label'),
      navCount: el('profile-nav-count'),
      mobileMenuOpen: el('mobile-menu-open'),
      mobileMenuClose: el('mobile-menu-close'),
      mobileNav: el('mobile-nav'),
      authView: el('profile-auth-view'),
      dashboardView: el('profile-dashboard-view'),
      pendingBanner: el('account-pending-banner'),
      googleBtn: el('acc-google-btn'),
      authError: el('account-error'),
      authNotice: el('account-notice'),
      tabSignIn: el('acc-tab-signin'),
      tabSignUp: el('acc-tab-signup'),
      authForm: el('account-auth-form'),
      nameGroup: el('acc-name-group'),
      accName: el('acc-name'),
      accEmail: el('acc-email'),
      accPassword: el('acc-password'),
      pwToggle: el('acc-pw-toggle'),
      forgotBtn: el('acc-forgot-btn'),
      submitBtn: el('acc-submit-btn'),
      avatar: el('account-avatar'),
      displayName: el('account-display-name'),
      displayEmail: el('account-display-email'),
      profileMeta: el('account-profile-meta'),
      signoutBtn: el('account-signout-btn'),
      tripsBadge: el('profile-trips-badge'),
      placesBadge: el('profile-places-badge'),
      paneTrips: el('tab-pane-trips'),
      panePlaces: el('tab-pane-places'),
      paneSettings: el('tab-pane-settings'),
      listPane: el('account-list-pane'),
      detailPane: el('account-detail-pane'),
      tripsEmpty: el('account-trips-empty'),
      tripsGrid: el('account-trips-grid'),
      placesEmpty: el('profile-places-empty'),
      placesGrid: el('profile-places-grid'),
      placesPlanBtn: el('places-plan-btn'),
      profileForm: el('account-profile-editor'),
      profName: el('acc-prof-name'),
      profPhone: el('acc-prof-phone'),
      profCountry: el('acc-prof-country'),
      profNotes: el('acc-prof-notes'),
      profError: el('acc-prof-error'),
      profNotice: el('acc-prof-notice'),
      profResetPwBtn: el('acc-prof-resetpw-btn'),
      profSaveBtn: el('acc-prof-save-btn'),
      toast: el('toast'),
      printDossier: el('print-dossier')
    };

    var params = new URLSearchParams(window.location.search || '');
    if (params.get('trip')) state.activeTripRef = params.get('trip');
    if (params.get('tab') && ['trips', 'places', 'settings'].indexOf(params.get('tab')) !== -1) {
      state.activeTab = params.get('tab');
    }
    try {
      var rawPending = sessionStorage.getItem(PENDING_TRIP_KEY);
      if (rawPending) state.pendingTripToSave = JSON.parse(rawPending);
    } catch (e) {}

    initTheme();
    initLanguage();
    initMobileNav();

    document.querySelectorAll('[data-profile-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () { switchTab(btn.dataset.profileTab); });
    });

    var fb = window.SERENDIB_FIREBASE;
    if (fb && typeof fb.handleRedirectResult === 'function') {
      fb.handleRedirectResult().catch(function (err) {
        if (err && err.code) setMsg(dom.authError, friendlyCustomerAuthError(err));
      });
    }

    if (dom.googleBtn && fb && typeof fb.signInWithGoogle === 'function') {
      dom.googleBtn.addEventListener('click', function () {
        setMsg(dom.authError, '');
        setMsg(dom.authNotice, 'Connecting to Google Sign-In...');
        dom.googleBtn.disabled = true;
        fb.signInWithGoogle().then(function () {
          setMsg(dom.authNotice, '');
        }).catch(function (err) {
          setMsg(dom.authNotice, '');
          setMsg(dom.authError, friendlyCustomerAuthError(err));
        }).finally(function () {
          dom.googleBtn.disabled = false;
        });
      });
    }

    if (dom.tabSignIn) {
      dom.tabSignIn.addEventListener('click', function () {
        state.authMode = 'signin';
        setMsg(dom.authError, '');
        setMsg(dom.authNotice, '');
        renderAuthMode();
      });
    }
    if (dom.tabSignUp) {
      dom.tabSignUp.addEventListener('click', function () {
        state.authMode = 'signup';
        setMsg(dom.authError, '');
        setMsg(dom.authNotice, '');
        renderAuthMode();
      });
    }
    if (dom.pwToggle && dom.accPassword) {
      dom.pwToggle.addEventListener('click', function () {
        var showing = dom.accPassword.type === 'text';
        dom.accPassword.type = showing ? 'password' : 'text';
        dom.pwToggle.textContent = showing ? 'Show' : 'Hide';
      });
    }
    if (dom.forgotBtn && fb && typeof fb.sendPasswordReset === 'function') {
      dom.forgotBtn.addEventListener('click', function () {
        var email = (dom.accEmail.value || '').trim();
        setMsg(dom.authError, '');
        setMsg(dom.authNotice, '');
        if (!email) {
          setMsg(dom.authError, 'Enter your email address above first.');
          return;
        }
        fb.sendPasswordReset(email).then(function () {
          setMsg(dom.authNotice, 'Password reset link sent to ' + email + '.');
        }).catch(function (err) {
          setMsg(dom.authError, friendlyCustomerAuthError(err));
        });
      });
    }

    if (dom.authForm && fb) {
      dom.authForm.addEventListener('submit', function (e) {
        e.preventDefault();
        setMsg(dom.authError, '');
        setMsg(dom.authNotice, '');
        var email = (dom.accEmail.value || '').trim();
        var password = dom.accPassword.value || '';
        var name = (dom.accName.value || '').trim();
        if (!email || !password) {
          setMsg(dom.authError, 'Please enter both email and password.');
          return;
        }
        if (state.authMode === 'signup' && password.length < 6) {
          setMsg(dom.authError, 'Password must be at least 6 characters.');
          return;
        }
        dom.submitBtn.disabled = true;
        var p = state.authMode === 'signup' ? fb.registerCustomer(name, email, password) : fb.signInCustomer(email, password);
        p.catch(function (err) {
          setMsg(dom.authError, friendlyCustomerAuthError(err));
        }).finally(function () {
          dom.submitBtn.disabled = false;
        });
      });
    }

    if (dom.profileForm && fb && typeof fb.updateCustomerProfile === 'function') {
      dom.profileForm.addEventListener('submit', function (e) {
        e.preventDefault();
        setMsg(dom.profError, '');
        setMsg(dom.profNotice, '');
        var newName = (dom.profName.value || '').trim();
        if (!newName) {
          setMsg(dom.profError, 'Please enter your name.');
          return;
        }
        dom.profSaveBtn.disabled = true;
        fb.updateCustomerProfile({
          name: newName,
          phone: (dom.profPhone.value || '').trim(),
          country: (dom.profCountry.value || '').trim(),
          notes: (dom.profNotes.value || '').trim()
        }).then(function (saved) {
          state.profile = saved;
          renderProfilePage();
          showToast(getAccStrings().profileSavedToast || 'Profile updated!');
        }).catch(function (err) {
          setMsg(dom.profError, (err && err.message) || 'Could not update profile.');
        }).finally(function () {
          dom.profSaveBtn.disabled = false;
        });
      });
    }

    if (dom.profResetPwBtn && fb && typeof fb.sendPasswordReset === 'function') {
      dom.profResetPwBtn.addEventListener('click', function () {
        if (!state.user || !state.user.email) return;
        setMsg(dom.profError, '');
        fb.sendPasswordReset(state.user.email).then(function () {
          setMsg(dom.profNotice, 'Password reset email sent to ' + state.user.email + '.');
        }).catch(function (err) {
          setMsg(dom.profError, friendlyCustomerAuthError(err));
        });
      });
    }

    if (dom.signoutBtn && fb && typeof fb.signOutCustomer === 'function') {
      dom.signoutBtn.addEventListener('click', function () {
        fb.signOutCustomer();
      });
    }

    if (fb && typeof fb.onAuthChange === 'function') {
      fb.onAuthChange(function (user) {
        state.user = user || null;
        if (!user) {
          state.profile = null;
          state.trips = [];
          renderProfilePage();
          return;
        }
        if (state.pendingTripToSave && typeof fb.saveUserTrip === 'function') {
          var pending = state.pendingTripToSave;
          state.pendingTripToSave = null;
          try { sessionStorage.removeItem(PENDING_TRIP_KEY); } catch (e) {}
          fb.saveUserTrip(pending).then(function (saved) {
            state.activeTripRef = saved.refCode;
            state.activeTab = 'trips';
            showToast(getAccStrings().saveSuccessToast || 'Trip saved to My Trips!');
            loadAccountData();
          }).catch(function () {
            loadAccountData();
          });
        } else {
          loadAccountData();
        }
        renderProfilePage();
      });
    } else {
      renderProfilePage();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
