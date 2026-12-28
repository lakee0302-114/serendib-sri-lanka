/* Seylom Travels - Main Client Script */

(function () {
  'use strict';

  var data = window.SERENDIB_DATA;
  var LOCALE_LIST = window.SERENDIB_LOCALE_LIST || [];
  var LOCALES = window.SERENDIB_LOCALES || {};

  var DESTINATIONS_META = data.DESTINATIONS_META;
  var DEST_GEO = data.DEST_GEO || {};
  var MONSOON_LEVELS = data.MONSOON_LEVELS;
  var MONTH_CODES = data.MONTH_CODES;
  var ITINERARY_PRESETS = data.ITINERARY_PRESETS;

  var STORAGE_KEYS = {
    route: 'serendib_saved_route_v2',
    nights: 'serendib_route_nights_v2',
    theme: 'serendib_theme_v1',
    lang: 'serendib_lang_v1'
  };

  var SVG_ICONS = {
    moon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    sun: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
  };

  var SEND_TIMEOUT_MS = 15000;
  var CURRENT_MONTH = MONTH_CODES[new Date().getMonth()];
  var openPlannerCalFn = null;

  var state = {
    lang: getInitialLang(),
    theme: document.documentElement.getAttribute('data-theme') || 'light',
    locale: null,
    activeRegion: 'all',
    atlasQuery: '',
    atlasExpanded: false,
    hotelCategory: 'all',
    hotelDest: 'all',
    hotelQuery: '',
    hotelsExpanded: false,
    villaCategory: 'all',
    villaDest: 'all',
    villaQuery: '',
    villasExpanded: false,
    cultureCategory: 'all',
    cultureFoodExpanded: false,
    cultureHeritageExpanded: false,
    activeMonth: CURRENT_MONTH,
    activeItineraryId: 'classic-arc',
    savedStopIds: loadSavedStops(),
    activeDossierId: null,
    catalogOverrides: {},
    planner: {
      open: false,
      step: 1,
      status: '',
      startHub: '',
      customStartHub: '',
      month: '',
      arrivalDate: '',
      departureDate: '',
      travelers: 2,
      stayTier: '',
      hotelStar: 'all',
      villaTier: 'all',
      hotelByStop: {},
      transport: 'chauffeur',
      pace: '',
      groupType: '',
      suggestedByAnswers: false,
      foodPrefs: [],
      interests: [],
      modalRegion: 'all',
      destQuery: '',
      destExpanded: false,
      openStops: {},
      nightsByStop: loadSavedNights(),
      sending: false,
      customStay: '',
      customTransport: '',
      foodOtherEnabled: false,
      customFood: '',
      interestOtherEnabled: false,
      customInterest: '',
      confirmed: null
    },
    account: {
      open: false,
      user: null,
      profile: null,
      editingProfile: false,
      authMode: 'signin',
      trips: [],
      loadingTrips: false,
      activeTripRef: null,
      pendingTripToSave: null
    }
  };

  function escapeHtml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function generateRefCode() {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var out = '';
    var bytes = new Uint8Array(6);
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      window.crypto.getRandomValues(bytes);
    } else {
      for (var i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    }
    for (var j = 0; j < 6; j++) {
      out += chars.charAt(bytes[j] % chars.length);
    }
    return 'SRD-' + out;
  }

  function getInitialLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEYS.lang);
      for (var i = 0; i < LOCALE_LIST.length; i++) {
        if (LOCALE_LIST[i].code === saved) return saved;
      }
      return 'en';
    } catch (e) {
      return 'en';
    }
  }

  function loadSavedStops() {
    var validIds = DESTINATIONS_META.map(function (d) { return d.id; });
    try {
      var raw = localStorage.getItem(STORAGE_KEYS.route);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      var seen = {};
      var cleaned = [];
      for (var i = 0; i < parsed.length && cleaned.length < validIds.length; i++) {
        var id = parsed[i];
        if (typeof id === 'string' && validIds.indexOf(id) !== -1 && !seen[id]) {
          seen[id] = true;
          cleaned.push(id);
        }
      }
      return cleaned;
    } catch (e) {
      return [];
    }
  }

  function loadSavedNights() {
    var clean = {};
    try {
      var parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.nights) || '{}');
      DESTINATIONS_META.forEach(function (d) {
        var v = parsed && parsed[d.id];
        if (typeof v === 'number' && v >= 1 && v <= 14) clean[d.id] = Math.round(v);
      });
    } catch (e) {}
    return clean;
  }

  function persistNights() {
    try {
      localStorage.setItem(STORAGE_KEYS.nights, JSON.stringify(state.planner.nightsByStop));
    } catch (e) {}
  }

  function applyItineraryPreset(key) {
    var preset = ITINERARY_PRESETS[key];
    if (!preset) return;
    state.savedStopIds = preset.slice();
    state.planner.nightsByStop = Object.assign({}, data.ITINERARY_NIGHTS[key]);
    persistSavedStops();
    persistNights();
  }

  function persistSavedStops() {
    try {
      localStorage.setItem(STORAGE_KEYS.route, JSON.stringify(state.savedStopIds));
    } catch (e) {}
  }

  var dom = {
    header: document.getElementById('site-header'),
    scrollProgress: document.getElementById('scroll-progress'),
    brandSub: document.getElementById('brand-sub'),
    themeToggle: document.getElementById('theme-toggle'),
    themeIcon: document.getElementById('theme-icon'),
    themeLabel: document.getElementById('theme-label'),
    metaThemeColor: document.getElementById('meta-theme-color'),
    langTrigger: document.getElementById('lang-trigger'),
    langBadge: document.getElementById('lang-badge'),
    langPopover: document.getElementById('lang-popover'),
    mobileNav: document.getElementById('mobile-nav'),
    mobileMenuOpen: document.getElementById('mobile-menu-open'),
    mobileMenuClose: document.getElementById('mobile-menu-close'),
    mobileOpenRoute: document.getElementById('mobile-open-route'),
    quickFinder: document.getElementById('quick-finder'),
    finderMonth: document.getElementById('finder-month'),
    finderFocus: document.getElementById('finder-focus'),
    finderPace: document.getElementById('finder-pace'),
    introDatums: document.getElementById('intro-datums'),
    atlasFilterRail: document.getElementById('atlas-filter-rail'),
    atlasSearch: document.getElementById('atlas-search'),
    atlasSearchClear: document.getElementById('atlas-search-clear'),
    atlasGrid: document.getElementById('atlas-grid'),
    atlasExpandWrap: document.getElementById('atlas-expand-wrap'),
    atlasExpandBtn: document.getElementById('atlas-expand-btn'),
    hotelsFilters: document.getElementById('hotels-filters'),
    hotelsSearch: document.getElementById('hotels-search'),
    hotelsSearchClear: document.getElementById('hotels-search-clear'),
    hotelsDestSelect: document.getElementById('hotels-dest-select'),
    hotelsGrid: document.getElementById('hotels-grid'),
    backToTop: document.getElementById('back-to-top'),
    hotelsExpandWrap: document.getElementById('hotels-expand-wrap'),
    hotelsExpandBtn: document.getElementById('hotels-expand-btn'),
    villasFilters: document.getElementById('villas-filters'),
    villasSearch: document.getElementById('villas-search'),
    villasSearchClear: document.getElementById('villas-search-clear'),
    villasDestSelect: document.getElementById('villas-dest-select'),
    villasGrid: document.getElementById('villas-grid'),
    villasExpandWrap: document.getElementById('villas-expand-wrap'),
    villasExpandBtn: document.getElementById('villas-expand-btn'),
    cultureFilters: document.getElementById('culture-filters'),
    cultureFoodGroup: document.getElementById('culture-food-group'),
    cultureFoodGrid: document.getElementById('culture-food-grid'),
    cultureFoodExpandWrap: document.getElementById('culture-food-expand-wrap'),
    cultureFoodExpandBtn: document.getElementById('culture-food-expand-btn'),
    cultureHeritageGroup: document.getElementById('culture-heritage-group'),
    cultureHeritageGrid: document.getElementById('culture-heritage-grid'),
    cultureHeritageExpandWrap: document.getElementById('culture-heritage-expand-wrap'),
    cultureHeritageExpandBtn: document.getElementById('culture-heritage-expand-btn'),
    atlasExpandLabel: document.getElementById('atlas-expand-label'),
    atlasPrev: document.getElementById('atlas-prev'),
    atlasNext: document.getElementById('atlas-next'),
    monthGrid: document.getElementById('month-grid'),
    compassReadout: document.getElementById('compass-readout'),
    itineraryTabs: document.getElementById('itinerary-tabs'),
    itineraryStage: document.getElementById('itinerary-stage'),
    accordionList: document.getElementById('accordion-list'),
    routeCount: document.getElementById('route-count'),
    openRouteBtn: document.getElementById('open-route-drawer'),
    backdrop: document.getElementById('sheet-backdrop'),
    dossierSheet: document.getElementById('dossier-sheet'),
    dossierKicker: document.getElementById('dossier-kicker'),
    dossierBody: document.getElementById('dossier-body'),
    dossierNights: document.getElementById('dossier-nights'),
    dossierSaveBtn: document.getElementById('dossier-save-btn'),
    closeDossierBtn: document.getElementById('close-dossier'),
    routeSheet: document.getElementById('route-sheet'),
    routeSheetBody: document.getElementById('route-sheet-body'),
    routeTotalNights: document.getElementById('route-total-nights'),
    closeRouteBtn: document.getElementById('close-route'),
    clearRouteBtn: document.getElementById('clear-route-btn'),
    applyRouteBtn: document.getElementById('apply-route-to-form'),
    conciergeMonthPill: document.getElementById('concierge-month-pill'),
    conciergeStopsPill: document.getElementById('concierge-stops-pill'),
    inquiryPreview: document.getElementById('inquiry-shortlist-preview'),
    copyBriefBtn: document.getElementById('copy-brief-btn'),
    plannerModal: document.getElementById('planner-modal'),
    plannerBackdrop: document.getElementById('planner-backdrop'),
    closePlannerBtn: document.getElementById('close-planner'),
    plannerSteps: document.getElementById('planner-steps'),
    plannerPane1: document.getElementById('planner-pane-1'),
    plannerPane2: document.getElementById('planner-pane-2'),
    plannerPane3: document.getElementById('planner-pane-3'),
    plannerConfirmed: document.getElementById('planner-confirmed'),
    plannerMonthPills: document.getElementById('planner-month-pills'),
    plannerStatusPills: document.getElementById('planner-status-pills'),
    plannerHubPills: document.getElementById('planner-hub-pills'),
    plannerDateInput: document.getElementById('pln-date'),
    plannerDepartureInput: document.getElementById('pln-departure-date'),
    plannerMonsoonFit: document.getElementById('planner-monsoon-fit'),
    plannerDestHeading: document.getElementById('planner-dest-heading'),
    plannerPresets: document.getElementById('planner-presets'),
    plannerDestFilters: document.getElementById('planner-dest-filters'),
    plannerStopHotels: document.getElementById('planner-stop-hotels'),
    plannerDestGrid: document.getElementById('planner-dest-grid'),
    plannerRouteBuilder: document.getElementById('planner-route-builder'),
    plannerRouteCards: document.getElementById('planner-route-cards'),
    plannerTravelersVal: document.getElementById('planner-travelers-val'),
    plannerNightsHint: document.getElementById('planner-nights-hint'),
    plannerDateSuggestions: document.getElementById('planner-date-suggestions'),
    plannerHubOtherWrap: document.getElementById('planner-hub-other-wrap'),
    plannerHubOtherInput: document.getElementById('pln-hub-other-input'),
    plannerStayGrid: document.getElementById('planner-stay-grid'),
    plannerHotelStarWrap: document.getElementById('planner-hotel-star-wrap'),
    plannerHotelStarPills: document.getElementById('planner-hotel-star-pills'),
    plannerVillaTierWrap: document.getElementById('planner-villa-tier-wrap'),
    plannerVillaTierPills: document.getElementById('planner-villa-tier-pills'),
    plannerStayOtherWrap: document.getElementById('planner-stay-other-wrap'),
    plannerStayOtherInput: document.getElementById('pln-stay-other-input'),
    plannerTransportPills: document.getElementById('planner-transport-pills'),
    plannerTransportOtherWrap: document.getElementById('planner-transport-other-wrap'),
    plannerTransportOtherInput: document.getElementById('pln-transport-other-input'),
    plannerFoodTags: document.getElementById('planner-food-tags'),
    plannerFoodOtherWrap: document.getElementById('planner-food-other-wrap'),
    plannerFoodOtherInput: document.getElementById('pln-food-other-input'),
    plannerInterestTags: document.getElementById('planner-interest-tags'),
    plannerInterestOtherWrap: document.getElementById('planner-interest-other-wrap'),
    plannerInterestOtherInput: document.getElementById('pln-interest-other-input'),
    plannerPacePills: document.getElementById('planner-pace-pills'),
    plannerGroupPills: document.getElementById('planner-group-pills'),
    plannerSuggestionBanner: document.getElementById('planner-suggestion-banner'),
    plannerAuthHint: document.getElementById('planner-auth-hint'),
    plannerMobileReview: document.getElementById('planner-mobile-review'),
    serendibCal: document.getElementById('serendib-cal'),
    printDossier: document.getElementById('print-dossier'),
    accountTrigger: document.getElementById('account-trigger'),
    accountTriggerLabel: document.getElementById('account-trigger-label'),
    accountTripCount: document.getElementById('account-trip-count'),
    mobileAccountTrigger: document.getElementById('mobile-account-trigger'),
    accountModal: document.getElementById('account-modal'),
    accountBackdrop: document.getElementById('account-backdrop'),
    closeAccountBtn: document.getElementById('close-account'),
    accountModalTitle: document.getElementById('account-modal-title'),
    accountAuthView: document.getElementById('account-auth-view'),
    accountPendingBanner: document.getElementById('account-pending-banner'),
    accGoogleBtn: document.getElementById('acc-google-btn'),
    accTabSignIn: document.getElementById('acc-tab-signin'),
    accTabSignUp: document.getElementById('acc-tab-signup'),
    accountForm: document.getElementById('account-auth-form'),
    accNameGroup: document.getElementById('acc-name-group'),
    accName: document.getElementById('acc-name'),
    accEmail: document.getElementById('acc-email'),
    accPassword: document.getElementById('acc-password'),
    accPwToggle: document.getElementById('acc-pw-toggle'),
    accForgotBtn: document.getElementById('acc-forgot-btn'),
    accountError: document.getElementById('account-error'),
    accountNotice: document.getElementById('account-notice'),
    accSubmitBtn: document.getElementById('acc-submit-btn'),
    accountTripsView: document.getElementById('account-trips-view'),
    accountAvatar: document.getElementById('account-avatar'),
    accountDisplayName: document.getElementById('account-display-name'),
    accountDisplayEmail: document.getElementById('account-display-email'),
    accountProfileMeta: document.getElementById('account-profile-meta'),
    accountEditProfileBtn: document.getElementById('account-edit-profile-btn'),
    accountProfileEditor: document.getElementById('account-profile-editor'),
    accProfName: document.getElementById('acc-prof-name'),
    accProfPhone: document.getElementById('acc-prof-phone'),
    accProfCountry: document.getElementById('acc-prof-country'),
    accProfNotes: document.getElementById('acc-prof-notes'),
    accProfError: document.getElementById('acc-prof-error'),
    accProfCancelBtn: document.getElementById('acc-prof-cancel-btn'),
    accProfSaveBtn: document.getElementById('acc-prof-save-btn'),
    accountPlanNewBtn: document.getElementById('account-plan-new-btn'),
    accountSignoutBtn: document.getElementById('account-signout-btn'),
    accountListPane: document.getElementById('account-list-pane'),
    accountTripsEmpty: document.getElementById('account-trips-empty'),
    accountTripsGrid: document.getElementById('account-trips-grid'),
    accountDetailPane: document.getElementById('account-detail-pane'),
    plannerForm: document.getElementById('planner-form'),
    plannerAside: document.getElementById('planner-aside'),
    plannerAsideCount: document.getElementById('planner-aside-count'),
    plannerAsideTransit: document.getElementById('planner-aside-transit'),
    plannerAsideMonsoon: document.getElementById('planner-aside-monsoon'),
    plannerAsideSpecs: document.getElementById('planner-aside-specs'),
    plannerAsideStops: document.getElementById('planner-aside-stops'),
    plannerFooter: document.getElementById('planner-footer'),
    plannerStepMeta: document.getElementById('planner-step-meta'),
    plannerMobileSummary: document.getElementById('planner-mobile-summary'),
    plannerBackBtn: document.getElementById('planner-back-btn'),
    plannerNextBtn: document.getElementById('planner-next-btn'),
    plannerNextLabel: document.getElementById('planner-next-label'),
    floatingBar: document.getElementById('floating-trip-bar'),
    floatingCount: document.getElementById('floating-trip-count'),
    toast: document.getElementById('toast')
  };

  var toastTimer = null;

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      dom.toast.classList.remove('is-shown');
    }, 2600);
  }

  function getNested(obj, path) {
    var parts = path.split('.');
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (!cur || cur[parts[i]] === undefined) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function getMergedDestinations(includeHidden) {
    var locDest = state.locale.destinations;
    var enDest = (window.SERENDIB_LOCALES && window.SERENDIB_LOCALES.en && window.SERENDIB_LOCALES.en.destinations) || {};
    var overrides = state.catalogOverrides || {};
    var out = [];
    for (var i = 0; i < DESTINATIONS_META.length; i++) {
      var meta = DESTINATIONS_META[i];
      var ov = overrides[meta.id];
      if (ov && ov.hidden && !includeHidden) continue;
      var merged = Object.assign({}, meta, enDest[meta.id] || {}, locDest[meta.id] || {});
      if (enDest[meta.id] && enDest[meta.id].name) {
        merged.name = enDest[meta.id].name;
      }
      if (ov) {
        if (ov.idealNights) merged.idealNights = ov.idealNights;
        if (ov.pricePerNightUsd > 0) merged.pricePerNightUsd = ov.pricePerNightUsd;
        if (ov.badge) merged.badge = ov.badge;
      }
      out.push(merged);
    }
    return out;
  }

  /* ------------------------------------------------------------------------
     Theme Management (Light / Dark + Circular View Transition Reveal)
     ------------------------------------------------------------------------ */
  function syncThemeUI() {
    var isDark = state.theme === 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    if (dom.metaThemeColor) {
      dom.metaThemeColor.setAttribute('content', isDark ? '#131A18' : '#F7F5F0');
    }

    dom.themeIcon.innerHTML = isDark ? SVG_ICONS.sun : SVG_ICONS.moon;
    if (state.locale) {
      var t = state.locale.ui.theme;
      dom.themeLabel.textContent = isDark ? t.darkLabel : t.lightLabel;
      dom.themeToggle.setAttribute('aria-label', isDark ? t.toLight : t.toDark);
    }
    dom.themeToggle.setAttribute('aria-pressed', String(isDark));
  }

  function toggleTheme(event) {
    var nextTheme = state.theme === 'dark' ? 'light' : 'dark';
    var rect = dom.themeToggle.getBoundingClientRect();
    var x = (event && event.clientX) ? event.clientX : rect.left + rect.width / 2;
    var y = (event && event.clientY) ? event.clientY : rect.top + rect.height / 2;
    document.documentElement.style.setProperty('--vt-x', x + 'px');
    document.documentElement.style.setProperty('--vt-y', y + 'px');

    state.theme = nextTheme;
    try {
      localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
    } catch (e) {}
    syncThemeUI();
  }

  /* ------------------------------------------------------------------------
     Multi-Language Selector & Full i18n Rendering
     ------------------------------------------------------------------------ */
  var FLAG_SVGS = {
    us: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#B22234"/><path d="M0 3.5H24M0 7.5H24M0 11.5H24M0 15.5H24M0 19.5H24" stroke="#FFF" stroke-width="1.8"/><rect width="11" height="12.5" fill="#3C3B6E"/><circle cx="3" cy="3" r="0.8" fill="#FFF"/><circle cx="6" cy="3" r="0.8" fill="#FFF"/><circle cx="9" cy="3" r="0.8" fill="#FFF"/><circle cx="4.5" cy="6" r="0.8" fill="#FFF"/><circle cx="7.5" cy="6" r="0.8" fill="#FFF"/><circle cx="3" cy="9" r="0.8" fill="#FFF"/><circle cx="6" cy="9" r="0.8" fill="#FFF"/><circle cx="9" cy="9" r="0.8" fill="#FFF"/></svg>',
    gb: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#012169"/><path d="M0 0L24 24M24 0L0 24" stroke="#FFF" stroke-width="4"/><path d="M0 0L24 24M24 0L0 24" stroke="#C8102E" stroke-width="2"/><path d="M12 0V24M0 12H24" stroke="#FFF" stroke-width="6"/><path d="M12 0V24M0 12H24" stroke="#C8102E" stroke-width="3.6"/></svg>',
    lk: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#FFBE29"/><rect x="2" y="2" width="5" height="20" fill="#00534E"/><rect x="7" y="2" width="4" height="20" fill="#EB7400"/><rect x="12" y="2" width="10" height="20" fill="#8D153A"/></svg>',
    in: '<svg viewBox="0 0 24 24"><rect width="24" height="8" fill="#FF9933"/><rect y="8" width="24" height="8" fill="#FFF"/><rect y="16" width="24" height="8" fill="#138808"/><circle cx="12" cy="12" r="2.6" fill="none" stroke="#000080" stroke-width="1.2"/></svg>',
    fr: '<svg viewBox="0 0 24 24"><rect width="8" height="24" fill="#0055A4"/><rect x="8" width="8" height="24" fill="#FFF"/><rect x="16" width="8" height="24" fill="#EF4135"/></svg>',
    de: '<svg viewBox="0 0 24 24"><rect width="24" height="8" fill="#000"/><rect y="8" width="24" height="8" fill="#DD0000"/><rect y="16" width="24" height="8" fill="#FFCE00"/></svg>',
    es: '<svg viewBox="0 0 24 24"><rect width="24" height="6" fill="#AA151B"/><rect y="6" width="24" height="12" fill="#F1BF00"/><rect y="18" width="24" height="6" fill="#AA151B"/></svg>',
    it: '<svg viewBox="0 0 24 24"><rect width="8" height="24" fill="#009246"/><rect x="8" width="8" height="24" fill="#FFF"/><rect x="16" width="8" height="24" fill="#CE2B37"/></svg>',
    nl: '<svg viewBox="0 0 24 24"><rect width="24" height="8" fill="#AE1C28"/><rect y="8" width="24" height="8" fill="#FFF"/><rect y="16" width="24" height="8" fill="#21468B"/></svg>',
    pt: '<svg viewBox="0 0 24 24"><rect width="9.5" height="24" fill="#006600"/><rect x="9.5" width="14.5" height="24" fill="#FF0000"/><circle cx="9.5" cy="12" r="3.2" fill="#FF0"/></svg>',
    ru: '<svg viewBox="0 0 24 24"><rect width="24" height="8" fill="#FFF"/><rect y="8" width="24" height="8" fill="#0039A6"/><rect y="16" width="24" height="8" fill="#D52B1E"/></svg>',
    jp: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#FFF"/><circle cx="12" cy="12" r="5.5" fill="#BC002D"/></svg>',
    kr: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#FFF"/><path d="M12 7a5 5 0 0 1 0 10 2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 0 0-5z" fill="#CD2E3A"/><path d="M12 17a5 5 0 0 1 0-10 2.5 2.5 0 0 0 0 5 2.5 2.5 0 0 1 0 5z" fill="#0047A0"/></svg>',
    cn: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#DE2910"/><polygon points="6,3.5 6.8,6 9.3,6 7.3,7.5 8,10 6,8.5 4,10 4.7,7.5 2.7,6 5.2,6" fill="#FFDE00"/></svg>',
    sa: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#006C35"/><path d="M6 14h12" stroke="#FFF" stroke-width="1.8" stroke-linecap="round"/><path d="M7 10h10" stroke="#FFF" stroke-width="1.4" stroke-linecap="round"/></svg>',
    pl: '<svg viewBox="0 0 24 24"><rect width="24" height="12" fill="#FFF"/><rect y="12" width="24" height="12" fill="#DC143C"/></svg>',
    tr: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#E30A17"/><circle cx="10.5" cy="12" r="5" fill="#FFF"/><circle cx="12" cy="12" r="4" fill="#E30A17"/><polygon points="15.5,10.2 16.2,12 18,12 16.6,13.1 17.1,14.8 15.5,13.8 13.9,14.8 14.4,13.1 13,12 14.8,12" fill="#FFF"/></svg>',
    se: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#006AA7"/><rect x="7" width="4" height="24" fill="#FECC00"/><rect y="10" width="24" height="4" fill="#FECC00"/></svg>',
    th: '<svg viewBox="0 0 24 24"><rect width="24" height="4" fill="#A51931"/><rect y="4" width="24" height="4" fill="#FFF"/><rect y="8" width="24" height="8" fill="#2D2A4A"/><rect y="16" width="24" height="4" fill="#FFF"/><rect y="20" width="24" height="4" fill="#A51931"/></svg>',
    id: '<svg viewBox="0 0 24 24"><rect width="24" height="12" fill="#CE1126"/><rect y="12" width="24" height="12" fill="#FFF"/></svg>',
    vn: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#DA251D"/><polygon points="12,5.5 13.6,10.2 18.5,10.2 14.5,13.1 16,17.8 12,14.9 8,17.8 9.5,13.1 5.5,10.2 10.4,10.2" fill="#FFFF00"/></svg>',
    il: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#FFF"/><rect y="3" width="24" height="3" fill="#0038B8"/><rect y="18" width="24" height="3" fill="#0038B8"/><polygon points="12,8 15.5,14 8.5,14" fill="none" stroke="#0038B8" stroke-width="1.3"/><polygon points="12,16 15.5,10 8.5,10" fill="none" stroke="#0038B8" stroke-width="1.3"/></svg>'
  };

  function renderLangOptionHtml(item) {
    var active = item.code === state.lang;
    var flagSvg = FLAG_SVGS[item.flag] || FLAG_SVGS.gb;
    return (
      '<button type="button" class="lang-option ' + (active ? 'is-active' : '') + '" ' +
      'data-lang-pick="' + item.code + '" role="menuitemradio" aria-checked="' + active + '">' +
      '<span class="lang-option__left">' +
      '<span class="lang-flag" aria-hidden="true">' + flagSvg + '</span>' +
      '<span class="lang-option__native">' + escapeHtml(item.native) + '</span>' +
      '</span>' +
      (active ? '<span class="lang-option__check" aria-hidden="true">&#10003;</span>' : '') +
      '</button>'
    );
  }

  function renderLanguageMenus() {
    var activeEntry = LOCALE_LIST[0];
    for (var i = 0; i < LOCALE_LIST.length; i++) {
      if (LOCALE_LIST[i].code === state.lang) {
        activeEntry = LOCALE_LIST[i];
        break;
      }
    }
    dom.langBadge.textContent = activeEntry.badge;

    var suggested = LOCALE_LIST.filter(function (item) { return item.suggested; });
    dom.langPopover.innerHTML =
      '<div class="lang-section">' +
      '<div class="lang-section__title">Suggested for you</div>' +
      '<div class="lang-grid">' + suggested.map(renderLangOptionHtml).join('') + '</div>' +
      '</div>' +
      '<div class="lang-section">' +
      '<div class="lang-section__title">All languages</div>' +
      '<div class="lang-grid">' + LOCALE_LIST.map(renderLangOptionHtml).join('') + '</div>' +
      '</div>';

    dom.langPopover.querySelectorAll('[data-lang-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeLangPopover();
        switchLanguage(btn.dataset.langPick, true);
      });
    });
  }

  function closeLangPopover() {
    dom.langPopover.hidden = true;
    dom.langTrigger.setAttribute('aria-expanded', 'false');
  }

  function switchLanguage(code, notify) {
    // Non-English locales are fetched on demand (see boot.js). Keep showing
    // the current language until the requested one arrives.
    if (code && !LOCALES[code] && window.SERENDIB_LOAD_LOCALE) {
      window.SERENDIB_LOAD_LOCALE(code, function (ok) {
        if (ok) switchLanguage(code, notify);
      });
      if (state.locale) return;
      code = 'en';
    }
    if (window.SERENDIB_ENSURE_SCRIPT_FONT) window.SERENDIB_ENSURE_SCRIPT_FONT(code);

    var locale = LOCALES[code] || LOCALES.en;
    if (!locale) return;

    state.lang = locale.meta.code;
    state.locale = locale;

    try {
      localStorage.setItem(STORAGE_KEYS.lang, state.lang);
    } catch (e) {}

    var applyAll = function () {
      document.documentElement.setAttribute('lang', locale.meta.code);
      document.documentElement.setAttribute('dir', locale.meta.dir);
      document.title = isPlanPage() && locale.ui && locale.ui.planner && locale.ui.planner.title
        ? (locale.ui.planner.title + ' | Seylom Travels')
        : locale.meta.pageTitle;
      if (dom.brandSub) dom.brandSub.textContent = locale.ui.brandSub;

      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var val = getNested(locale.ui, el.dataset.i18n);
        if (val !== undefined) el.textContent = val;
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
        var val = getNested(locale.ui, el.dataset.i18nPlaceholder);
        if (val !== undefined) el.setAttribute('placeholder', val);
      });

      if (dom.introDatums) {
        dom.introDatums.innerHTML = locale.ui.intro.datums.map(function (row) {
          return (
            '<div class="datum-row">' +
            '<span class="mono-label datum-key">' + row.key + '</span>' +
            '<span class="datum-val">' + row.val + '</span>' +
            '</div>'
          );
        }).join('');
      }

      renderFooterContact();
      renderEntryInfo();
      renderFinderSelects();
      renderAtlasFilterRail();
      renderDestinations();
      renderHotelsSection();
      renderVillasSection();
      renderCultureSection();
      renderMonthButtons();
      setActiveMonth(state.activeMonth);
      renderItineraries();
      renderFieldNotes();
      renderLanguageMenus();
      syncThemeUI();
      syncRouteUI();

      if (state.activeDossierId && !dom.dossierSheet.hidden) {
        openDossierSheet(state.activeDossierId);
      }
      if (state.planner.open) {
        renderPlannerModal();
      }
      syncAccountHeaderUI();
      if (state.account.open) {
        renderAccountModal();
      }
      try {
        window.dispatchEvent(new CustomEvent('serendib:lang-change', { detail: { code: locale.meta.code } }));
      } catch (e) {}
    };

    applyAll();

    if (notify) {
      showToast(locale.ui.toasts.langChanged);
    }
  }

  function renderFinderSelects() {
    if (!dom.finderMonth || !dom.finderFocus || !dom.finderPace) return;
    var finder = state.locale.ui.finder;
    var prevMonth = dom.finderMonth.value || state.activeMonth;
    var prevFocus = dom.finderFocus.value || state.activeRegion;
    var prevPace = dom.finderPace.value || state.activeItineraryId;

    dom.finderMonth.innerHTML = MONTH_CODES.map(function (code) {
      return '<option value="' + code + '"' + (code === prevMonth ? ' selected' : '') + '>' + state.locale.months[code].fullName + '</option>';
    }).join('');

    dom.finderFocus.innerHTML = Object.keys(finder.focusOptions).map(function (val) {
      return '<option value="' + val + '"' + (val === prevFocus ? ' selected' : '') + '>' + finder.focusOptions[val] + '</option>';
    }).join('');

    dom.finderPace.innerHTML = Object.keys(finder.paceOptions).map(function (val) {
      return '<option value="' + val + '"' + (val === prevPace ? ' selected' : '') + '>' + finder.paceOptions[val] + '</option>';
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Navigation & Scroll Progress
     ------------------------------------------------------------------------ */
  function initNavigation() {
    var supportsScrollTimeline = window.CSS && window.CSS.supports && window.CSS.supports('animation-timeline: scroll()');

    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.header-nav a[href^="#"]'));
    var navSections = navLinks.map(function (a) {
      var id = (a.getAttribute('href') || '').slice(1);
      return { link: a, section: document.getElementById(id) };
    }).filter(function (item) { return Boolean(item.section); });

    var onScroll = function () {
      dom.header.classList.toggle('is-scrolled', isPlanPage() || window.scrollY > 40);
      if (dom.backToTop) {
        dom.backToTop.classList.toggle('is-visible', window.scrollY > 520);
      }
      if (dom.floatingBar) {
        var nearBottom = (window.scrollY + window.innerHeight) >= (document.documentElement.scrollHeight - 160);
        dom.floatingBar.classList.toggle('is-visible', state.savedStopIds.length > 0 && window.scrollY > 360 && !nearBottom);
      }
      if (!supportsScrollTimeline && dom.scrollProgress) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        dom.scrollProgress.style.transform = 'scaleX(' + ratio + ')';
      }
      var marker = window.scrollY + 140;
      var activeId = '';
      // Only highlight a link while the marker is inside its section, so
      // sections without a nav link (Guides, Gallery, Reviews…) clear it.
      for (var i = 0; i < navSections.length; i++) {
        var sec = navSections[i].section;
        if (sec.offsetTop <= marker && marker < sec.offsetTop + sec.offsetHeight) {
          activeId = sec.id;
        }
      }
      navSections.forEach(function (item) {
        item.link.classList.toggle('is-nav-active', item.section.id === activeId);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (dom.backToTop) {
      dom.backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    dom.themeToggle.addEventListener('click', toggleTheme);

    dom.langTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var opening = dom.langPopover.hidden;
      dom.langPopover.hidden = !opening;
      dom.langTrigger.setAttribute('aria-expanded', String(opening));
    });

    document.addEventListener('click', function (e) {
      if (!dom.langPopover.hidden && !dom.langPopover.contains(e.target) && !dom.langTrigger.contains(e.target)) {
        closeLangPopover();
      }
    });

    var openMobileNav = function () {
      dom.mobileNav.classList.add('is-open');
      dom.mobileNav.setAttribute('aria-hidden', 'false');
      dom.mobileMenuOpen.setAttribute('aria-expanded', 'true');
      document.body.classList.add('drawer-open');
    };

    var closeMobileNav = function () {
      dom.mobileNav.classList.remove('is-open');
      dom.mobileNav.setAttribute('aria-hidden', 'true');
      dom.mobileMenuOpen.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('drawer-open');
    };

    dom.mobileMenuOpen.addEventListener('click', openMobileNav);
    dom.mobileMenuClose.addEventListener('click', closeMobileNav);
    dom.mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileNav);
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href || href === '#' || link.hasAttribute('data-open-planner') || link.id === 'mobile-account-trigger') return;
      var targetId = href.slice(1);
      link.addEventListener('click', function (e) {
        var target = document.getElementById(targetId);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        if (window.location.hash && window.history && window.history.replaceState) {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      });
    });

    if (window.location.hash && window.history && window.history.replaceState) {
      var initialTarget = document.getElementById(window.location.hash.slice(1));
      if (initialTarget) {
        setTimeout(function () { initialTarget.scrollIntoView({ behavior: 'smooth' }); }, 80);
      }
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    dom.mobileOpenRoute.addEventListener('click', function () {
      closeMobileNav();
      openRouteSheet();
    });

    document.querySelectorAll('[data-jump-region]').forEach(function (link) {
      link.addEventListener('click', function () {
        setRegionFilter(link.dataset.jumpRegion);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Destination Atlas & Spotlight Hover
     ------------------------------------------------------------------------ */
  function renderAtlasFilterRail() {
    if (!dom.atlasFilterRail) return;
    var filters = state.locale.ui.atlas.filters;
    var order = ['all', 'surf', 'cultural', 'highlands', 'south', 'wildlife', 'northeast'];
    var activeTotal = getMergedDestinations().length;

    dom.atlasFilterRail.innerHTML = order.map(function (key) {
      var active = state.activeRegion === key;
      var rawLabel = filters[key] || (key === 'surf' ? 'Surfing' : key);
      var label = key === 'all' && activeTotal !== DESTINATIONS_META.length
        ? rawLabel.replace(/\d+/, String(activeTotal))
        : rawLabel;
      return (
        '<button type="button" class="filter-chip ' + (active ? 'is-active' : '') + '" ' +
        'data-region="' + key + '" role="tab" aria-selected="' + active + '">' +
        label + '</button>'
      );
    }).join('');

    dom.atlasFilterRail.querySelectorAll('.filter-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        setRegionFilter(chip.dataset.region);
      });
    });
  }

  function setRegionFilter(regionKey) {
    state.activeRegion = regionKey;
    state.atlasExpanded = false;
    renderAtlasFilterRail();
    renderDestinations();
    if (dom.atlasGrid) {
      dom.atlasGrid.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }

  function updateAtlasExpandUI(totalCount) {
    if (!dom.atlasExpandWrap || !dom.atlasExpandBtn || !dom.atlasExpandLabel || !state.locale) return;
    var rowCap = window.innerWidth >= 1120 ? 4 : (window.innerWidth >= 768 ? 2 : 6);
    var isSearching = Boolean(String(state.atlasQuery || '').trim());
    var needsExpand = !isSearching && totalCount > rowCap;
    dom.atlasGrid.classList.toggle('is-expanded', isSearching || state.atlasExpanded || !needsExpand);
    dom.atlasExpandWrap.hidden = !needsExpand;
    if (!needsExpand) return;

    var t = state.locale.ui.atlas;
    dom.atlasExpandBtn.setAttribute('aria-expanded', String(state.atlasExpanded));
    dom.atlasExpandLabel.textContent = state.atlasExpanded
      ? t.showLessBtn
      : t.showAllBtn.replace('{count}', String(totalCount));
  }

  // The first six are the headline picks; the rest are grouped by region.
  function getOrderedDestinations() {
    var list = getMergedDestinations();
    var order = ['cultural', 'highlands', 'south', 'wildlife', 'northeast'];
    var rank = function (d) {
      var i = order.indexOf(d.regionKey);
      return i === -1 ? order.length : i;
    };
    return list.slice(0, 6).concat(list.slice(6).sort(function (a, b) { return rank(a) - rank(b); }));
  }

  function destinationOptions(list) {
    return list.slice().sort(function (a, b) {
      return String(a.name).localeCompare(String(b.name), state.lang || 'en');
    }).map(function (d) {
      return '<option value="' + escapeHtml(d.id) + '">' + escapeHtml(d.name) + '</option>';
    }).join('');
  }

  function formatGuideUsd(usd) {
    var num = Number(usd) || 0;
    if (!num) return '';
    var api = window.SerendibExtras || window.SERENDIB_EXTRAS;
    if (api && typeof api.formatPrice === 'function') {
      return api.formatPrice(num);
    }
    return '$' + Math.round(num).toLocaleString('en-US');
  }

  function renderDestinations() {
    if (!dom.atlasGrid) return;
    var all = getOrderedDestinations();
    var q = String(state.atlasQuery || '').trim().toLowerCase();
    var filtered = state.activeRegion === 'all'
      ? all
      : (state.activeRegion === 'surf'
          ? all.filter(function (d) { return Boolean(d.surfSpot); })
          : all.filter(function (d) { return d.regionKey === state.activeRegion; }));
    if (q) {
      filtered = filtered.filter(function (d) {
        return [d.name, d.region, d.badge, d.summary].join(' ').toLowerCase().indexOf(q) !== -1;
      });
    }
    var t = state.locale.ui.atlas;

    if (!filtered.length) {
      var emptyT = (t.emptyTitle || 'No places matched "{query}"').replace('{query}', escapeHtml(state.atlasQuery));
      var emptyS = (t.emptySub || 'Try another region or reset your filters to view all {count} places.').replace('{count}', String(all.length));
      dom.atlasGrid.innerHTML =
        '<div class="ux-empty-card">' +
        '<h3>' + emptyT + '</h3>' +
        '<p>' + emptyS + '</p>' +
        '<button type="button" class="btn btn--outline" id="atlas-reset-empty">' + escapeHtml(t.resetBtn || 'Show All Places') + '</button>' +
        '</div>';
      updateAtlasExpandUI(0);
      var resetBtn = document.getElementById('atlas-reset-empty');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          state.activeRegion = 'all';
          state.atlasQuery = '';
          if (dom.atlasSearch) dom.atlasSearch.value = '';
          if (dom.atlasSearchClear) dom.atlasSearchClear.hidden = true;
          renderAtlasFilterRail();
          renderDestinations();
        });
      }
      return;
    }

    dom.atlasGrid.innerHTML = filtered.map(function (dest) {
      var saved = state.savedStopIds.indexOf(dest.id) !== -1;
      var badgeHtml = dest.badge ? '<span class="dest-card__badge">' + escapeHtml(dest.badge) + '</span>' : '';
      var priceLabel = dest.pricePerNightUsd ? ' · ' + escapeHtml(formatGuideUsd(dest.pricePerNightUsd)) + '/nt' : '';
      return (
        '<article class="dest-card" data-dest-id="' + dest.id + '">' +
        '<div class="dest-card__media" data-open-dossier="' + dest.id + '" role="button" tabindex="0" aria-label="' + dest.name + '">' + badgeHtml + '<img src="' + dest.image + '" alt="' + dest.imageAlt + '" loading="lazy" decoding="async" /></div>' +
        '<div class="dest-card__body">' +
        '<div class="dest-card__meta">' +
        '<span class="mono-label">' + dest.region + '</span>' +
        '<span class="mono-label" style="opacity:0.75;">' + dest.idealNights + t.nightsUnit + priceLabel + '</span>' +
        '</div>' +
        '<h3 class="dest-card__title" data-open-dossier="' + dest.id + '">' + escapeHtml(dest.name) + '</h3>' +
        '<p class="dest-card__tagline">' + escapeHtml(dest.tagline || dest.summary || '') + '</p>' +
        '<div class="dest-card__footer">' +
        '<button type="button" class="text-link-btn" data-open-dossier="' + dest.id + '">' + t.dossierBtn + ' &rarr;</button>' +
        '<button type="button" class="add-stop-btn ' + (saved ? 'is-saved' : '') + '" data-toggle-stop="' + dest.id + '" aria-pressed="' + saved + '">' +
        (saved ? t.savedStop : t.addStop) + '</button>' +
        '</div></div></article>'
      );
    }).join('');

    updateAtlasExpandUI(filtered.length);

    dom.atlasGrid.querySelectorAll('[data-open-dossier]').forEach(function (el) {
      el.addEventListener('click', function () {
        openDossierSheet(el.dataset.openDossier);
      });
      if (el.tagName !== 'BUTTON') {
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openDossierSheet(el.dataset.openDossier);
          }
        });
      }
    });

    dom.atlasGrid.querySelectorAll('[data-toggle-stop]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleSavedStop(btn.dataset.toggleStop);
      });
    });
    renderSurfShowcase();
    renderHotelsSection();
    renderVillasSection();
  }

  var FEATURED_SURF_IDS = [
    'ahangama',
    'midigama',
    'weligama',
    'hiriketiya',
    'arugam-bay',
    'peanut-farm',
    'hikkaduwa',
    'madiha'
  ];

  function renderSurfShowcase() {
    var surfGrid = document.getElementById('surf-showcase-grid');
    if (!surfGrid || !state.locale) return;
    var all = getMergedDestinations();
    var byId = {};
    all.forEach(function (d) { byId[d.id] = d; });
    var t = state.locale.ui.atlas;

    var surfPlaces = FEATURED_SURF_IDS.map(function (id) { return byId[id]; }).filter(Boolean);
    surfGrid.innerHTML = surfPlaces.map(function (dest) {
      var saved = state.savedStopIds.indexOf(dest.id) !== -1;
      var badgeText = dest.badge || (dest.bestTime ? String(dest.bestTime).split('(')[0].trim() : 'Surf Spot');
      var rateNum = dest.pricePerNightUsd || 115;
      var priceLabel = ' · ' + escapeHtml(formatGuideUsd(rateNum)) + '/nt';
      return (
        '<article class="dest-card surf-card" data-dest-id="' + dest.id + '">' +
        '<div class="dest-card__media" data-open-dossier="' + dest.id + '" role="button" tabindex="0" aria-label="' + escapeHtml(dest.name) + '">' +
        '<span class="dest-card__badge">' + escapeHtml(badgeText) + '</span>' +
        '<img src="' + dest.image + '" alt="' + escapeHtml(dest.imageAlt) + '" loading="lazy" decoding="async" />' +
        '</div>' +
        '<div class="dest-card__body">' +
        '<div class="dest-card__meta">' +
        '<span class="mono-label">' + escapeHtml(dest.bestTime || dest.region) + '</span>' +
        '<span class="mono-label" style="opacity:0.85;">' + dest.idealNights + t.nightsUnit + priceLabel + '</span>' +
        '</div>' +
        '<h3 class="dest-card__title" data-open-dossier="' + dest.id + '">' + escapeHtml(dest.name) + '</h3>' +
        '<p class="dest-card__tagline">' + escapeHtml(dest.tagline || dest.summary || '') + '</p>' +
        '<div class="dest-card__footer">' +
        '<button type="button" class="text-link-btn" data-open-dossier="' + dest.id + '">' + t.dossierBtn + ' &rarr;</button>' +
        '<button type="button" class="add-stop-btn ' + (saved ? 'is-saved' : '') + '" data-toggle-stop="' + dest.id + '" aria-pressed="' + saved + '">' +
        (saved ? t.savedStop : t.addStop) + '</button>' +
        '</div></div></article>'
      );
    }).join('');

    surfGrid.querySelectorAll('[data-open-dossier]').forEach(function (el) {
      el.addEventListener('click', function () {
        openDossierSheet(el.dataset.openDossier);
      });
      if (el.tagName !== 'BUTTON') {
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openDossierSheet(el.dataset.openDossier);
          }
        });
      }
    });

    surfGrid.querySelectorAll('[data-toggle-stop]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleSavedStop(btn.dataset.toggleStop);
      });
    });
  }

  function addDaysIso(iso, days) {
    var parts = iso.split('-');
    var dt = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]) + days));
    return dt.toISOString().slice(0, 10);
  }

  function getHotelMapUrls(hotelName, dest) {
    var mapQuery = hotelName + ', Sri Lanka';
    var geo = dest ? DEST_GEO[dest.id] : null;
    var appleUrl = 'https://maps.apple.com/?q=' + encodeURIComponent(mapQuery) +
      (geo && Array.isArray(geo.coords) && geo.coords.length === 2 ? '&sll=' + geo.coords[0] + ',' + geo.coords[1] : '');

    var nights = (dest && dest.idealNights) ? dest.idealNights : 2;
    var checkIn = state.planner.arrivalDate || addDaysIso(getLocalIsoDate(), 7);
    var checkOut = state.planner.departureDate && state.planner.departureDate > checkIn
      ? state.planner.departureDate
      : addDaysIso(checkIn, nights);
    var adults = state.planner.travelers || 2;
    var areaName = dest ? String(dest.name || '').split('&')[0].trim() : 'Sri Lanka';
    var dateParams = '&checkin=' + encodeURIComponent(checkIn) +
      '&checkout=' + encodeURIComponent(checkOut) +
      '&group_adults=' + encodeURIComponent(String(adults)) +
      '&no_rooms=1';

    return {
      googleUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mapQuery),
      appleUrl: appleUrl,
      bookingUrl: 'https://www.booking.com/searchresults.html?ss=' + encodeURIComponent(mapQuery) + dateParams,
      bookingAreaUrl: 'https://www.booking.com/searchresults.html?ss=' + encodeURIComponent(areaName + ', Sri Lanka') + dateParams
    };
  }

  var HOTEL_IMAGES = {
    '98 Acres Resort & Spa': './assets/images/hotels/98-acres.jpg',
    'Aliya Resort & Spa': './assets/images/hotels/aliya-resort.jpg',
    'Amangalla': './assets/images/hotels/amangalla.jpg',
    'Amaranthe Bay Resort': './assets/images/hotels/amaranthe-bay.jpg',
    'Amaya Lake Dambulla': './assets/images/hotels/amaya-lake.jpg',
    'Anantamaa Hotel': './assets/images/hotels/anantamaa.jpg',
    'Anantara Peace Haven Tangalle': './assets/images/hotels/anantara-tangalle.jpg',
    'Araliya Beach Resort & Spa': './assets/images/hotels/araliya-beach.jpg',
    'Araliya Green Hills': './assets/images/hotels/araliya-green-hills.jpg',
    'Araliya Red': './assets/images/hotels/araliya-red.jpg',
    'Aramya Riverfront Boutique Resort Kitulgala': './assets/images/hotels/aramya-kitulgala.jpg',
    'Athgira River Camp': './assets/images/hotels/athgira-river.jpg',
    'Bay Vista Hotel': './assets/images/hotels/bay-vista.jpg',
    'Camellia Resort & Spa': './assets/images/hotels/camellia-resort.jpg',
    'Cantaloupe Aqua': './assets/images/hotels/cantaloupe-aqua.jpg',
    'Cape Weligama': './assets/images/hotels/cape-weligama.jpg',
    'Cardamon Hotel Nilaveli': './assets/images/hotels/cardamon-nilaveli.jpg',
    'Centauria Lake Resort': './assets/images/hotels/centauria-lake.jpg',
    'Centauria Wild': './assets/images/hotels/centauria-wild.jpg',
    'Chaarya Resort & Spa': './assets/images/hotels/chaarya-resort.jpg',
    'Cinnamon Citadel Kandy': './assets/images/hotels/cinnamon-citadel-kandy.jpg',
    'Cinnamon Red Colombo': './assets/images/hotels/cinnamon-red-colombo.jpg',
    'Cinnamon Wild Yala': './assets/images/hotels/cinnamon-wild-yala.jpg',
    'Coco Bay Unawatuna': './assets/images/hotels/coco-bay-unawatuna.jpg',
    'Deco on 44': './assets/images/hotels/deco-on-44.jpg',
    'Dickwella Resort & Spa': './assets/images/hotels/dickwella-resort.jpg',
    'Dots Bay House': './assets/images/hotels/dots-bay-house.jpg',
    'DoubleTree by Hilton Weerawila': './assets/images/hotels/doubletree-weerawila.jpg',
    "Earl's Regency": './assets/images/hotels/earls-regency.jpg',
    'EKHO Ella': './assets/images/hotels/ekho-ella.jpg',
    'EKHO Safari Tissa': './assets/images/hotels/ekho-safari-tissa.jpg',
    'Ella Jungle Resort': './assets/images/hotels/ella-jungle.jpg',
    'Ella Mount Heaven': './assets/images/hotels/ella-mount-heaven.jpg',
    'Eraeliya Villas & Gardens': './assets/images/hotels/eraeliya.jpg',
    'Fairway Colombo': './assets/images/hotels/fairway-colombo.jpg',
    'Flower Garden Hotel': './assets/images/hotels/flower-garden.jpg',
    'Forest Rock Garden Resort': './assets/images/hotels/forest-rock-garden.jpg',
    'Galle Face Hotel': './assets/images/hotels/galle-face-hotel.jpg',
    'Grand Udawalawe Safari Resort': './assets/images/hotels/grand-udawalawe.jpg',
    'Halcyon Mawella': './assets/images/hotels/halcyon-mawella.jpg',
    'Hangtime Hostel & Rooms': './assets/images/hotels/hangtime-weligama.jpg',
    'Heritage Hotel Anuradhapura': './assets/images/hotels/heritage-anuradhapura.jpg',
    'Heritance Kandalama': './assets/images/hotels/heritance-kandalama.jpg',
    'Heritance Tea Factory': './assets/images/hotels/heritance-tea-factory.jpg',
    'Hotel Sigiriya': './assets/images/hotels/hotel-sigiriya.jpg',
    'Hotel Suisse': './assets/images/hotels/hotel-suisse.jpg',
    'Ishq Talpe': './assets/images/hotels/ishq-talpe.jpg',
    'Jetwing Colombo Seven': './assets/images/hotels/jetwing-colombo-seven.jpg',
    'Jetwing Jaffna': './assets/images/hotels/jetwing-jaffna.jpg',
    'Jetwing Lake': './assets/images/hotels/jetwing-lake.jpg',
    'Jetwing Lighthouse': './assets/images/hotels/jetwing-lighthouse.jpg',
    "Jetwing St. Andrew's": './assets/images/hotels/jetwing-st-andrews.jpg',
    'Jetwing Surf': './assets/images/hotels/jetwing-surf.jpg',
    'Jetwing Vil Uyana': './assets/images/hotels/jetwing-vil-uyana.jpg',
    'Jetwing Yala': './assets/images/hotels/jetwing-yala.jpg',
    'JKAB Beach Resort': './assets/images/hotels/jkab-beach.jpg',
    "Kalu's Hideaway": './assets/images/hotels/kalus-hideaway.jpg',
    'Karpaha Sands': './assets/images/hotels/karpaha-sands.jpg',
    'Kitulgala Rest House': './assets/images/hotels/kitulgala-rest-house.jpg',
    'Kottawatta River Bank Resort': './assets/images/hotels/kottawatta-river.jpg',
    'La Playa Hiriketiya': './assets/images/hotels/la-playa.jpg',
    'Lantern Boutique Hotel': './assets/images/hotels/lantern-boutique.jpg',
    'Le Grand Galle': './assets/images/hotels/le-grand-galle.jpg',
    'Mahaweli Reach Hotel': './assets/images/hotels/mahaweli-reach.jpg',
    'Mandara Resort Mirissa': './assets/images/hotels/mandara-mirissa.jpg',
    'ME Colombo': './assets/images/hotels/me-colombo.jpg',
    'Miridiya Lake Resort': './assets/images/hotels/miridiya-lake.jpg',
    'Moksha at Kitulgala': './assets/images/hotels/moksha-kitulgala.jpg',
    'Mountain Heavens Ella': './assets/images/hotels/mountain-heavens.jpg',
    'Nilaveli Beach Hotel': './assets/images/hotels/nilaveli-beach-hotel.jpg',
    'Nilaveli Beach Resort': './assets/images/hotels/nilaveli-beach-resort.jpg',
    'Occidental Paradise Dambulla': './assets/images/hotels/occidental-paradise.jpg',
    'Owl and the Pussycat': './assets/images/hotels/owl-and-pussycat.jpg',
    'Palm Garden Village': './assets/images/hotels/palm-garden-village.jpg',
    'Palmstone Retreat': './assets/images/hotels/palmstone-retreat.jpg',
    'Paper Moon Kudils': './assets/images/hotels/paper-moon-kudils.jpg',
    'Paradise Beach Club': './assets/images/hotels/paradise-beach-club.jpg',
    'Pelwehera Village Resort': './assets/images/hotels/pelwehera-village.jpg',
    'Pigeon Island Beach Resort': './assets/images/hotels/pigeon-island.jpg',
    "Queen's Hotel Kandy": './assets/images/hotels/queens-hotel-kandy.jpg',
    "Rafter's Retreat": './assets/images/hotels/rafters-retreat.jpg',
    'Rajarata Hotel': './assets/images/hotels/rajarata-hotel.jpg',
    'Salt House Hiriketiya': './assets/images/hotels/salt-house.jpg',
    'Sea Lotus Park': './assets/images/hotels/sea-lotus-park.jpg',
    'Shangri-La Colombo': './assets/images/hotels/shangri-la-colombo.jpg',
    'Sielen Diva': './assets/images/hotels/sielen-diva.jpg',
    'Sigiriya Village': './assets/images/hotels/sigiriya-village.jpg',
    'Somerset Mirissa Blue': './assets/images/hotels/somerset-mirissa.jpg',
    'Sri Sharavi Beach Villas & Spa': './assets/images/hotels/sri-sharavi.jpg',
    'Stardust Beach Hotel': './assets/images/hotels/stardust-beach.jpg',
    'Sundaras Resort & Spa': './assets/images/hotels/sundaras-resort.jpg',
    'Talpe Paradise': './assets/images/hotels/talpe-paradise.jpg',
    'Tamarind Hill': './assets/images/hotels/tamarind-hill.jpg',
    'Thaproban Beach House': './assets/images/hotels/thaproban-beach-house.jpg',
    'Thaproban Pavilion Waves': './assets/images/hotels/thaproban-waves.jpg',
    'The Fort Printers': './assets/images/hotels/fort-printers.jpg',
    'The Golden Ridge Hotel': './assets/images/hotels/golden-ridge.jpg',
    'The Grand Hotel': './assets/images/hotels/grand-hotel.jpg',
    'The Spice Trail': './assets/images/hotels/spice-trail.jpg',
    'Theva Residency': './assets/images/hotels/theva-residency.jpg',
    'Trinco Blu by Cinnamon': './assets/images/hotels/trinco-blu.jpg',
    'Triple O Six': './assets/images/hotels/triple-o-six.jpg',
    'Twenty-Two Weligambay': './assets/images/hotels/twenty-two-weligambay.jpg',
    'Uga Jungle Beach': './assets/images/hotels/uga-jungle-beach.jpg',
    'Ulagalla by Uga Escapes': './assets/images/hotels/uga-ulagalla.jpg',
    'W15 Weligama': './assets/images/hotels/w15-weligama.jpg',
    'Wanakaset Forest Glamping': './assets/images/hotels/wanakaset.jpg',
    'Water Garden Sigiriya': './assets/images/hotels/water-garden-sigiriya.jpg',
    'Weligama Bay Marriott Resort': './assets/images/hotels/weligama-bay-marriott.jpg',
    'Weligama Bay Resort': './assets/images/hotels/weligama-bay-resort.jpg',
    'Wijaya Beach': './assets/images/hotels/wijaya-beach.jpg',
    'Wild Coast Tented Lodge': './assets/images/hotels/wild-coast-lodge.jpg',
    'Zion View Ella': './assets/images/hotels/zion-view-ella.jpg'
  };

  function detectStayArchetype(rawNote) {
    var s = String(rawNote || '');
    var hasPool = /pool|infinity|plunge/i.test(s);
    if (/beach|ocean|sea|bay|surf|coast|sand|reef|palm/i.test(s)) return hasPool ? 'beachPool' : 'beach';
    if (/safari|leopard|wild|yala|udawalawe|wilpattu|kumana|park|elephant|bird|jungle|rainforest|forest/i.test(s)) return 'safari';
    if (/tea|plantation|planter|bungalow|hill|mountain|mist|highland|valley|ella|nuwara|cloud/i.test(s)) return 'tea';
    if (/bawa|colonial|dutch|fort|heritage|mansion|manor|historic|palace|17th|18th|19th/i.test(s)) return 'heritage';
    if (/lake|lagoon|river|tank|water garden|wetland|paddy|reservoir|falls|waterfall/i.test(s)) return 'water';
    if (/colombo|city|rooftop|urban|galle face|harbour|port/i.test(s)) return 'city';
    if (hasPool) return 'pool';
    return 'garden';
  }

  function getLocalizedStayNote(rawNote, isVilla, tierLabel, destName, stayName) {
    if (!state.lang || state.lang === 'en' || state.lang === 'en-gb') return rawNote;
    var sn = state.locale && state.locale.ui && state.locale.ui.stayNotes;
    if (!sn) return rawNote;
    if (sn.custom && stayName && sn.custom[stayName]) return sn.custom[stayName];
    var group = isVilla ? sn.villa : sn.hotel;
    if (!group) return rawNote;
    var arch = detectStayArchetype(rawNote);
    var tpl = group[arch] || group.garden;
    if (!tpl) return rawNote;
    return tpl
      .replace(/\{place\}/g, destName || 'Sri Lanka')
      .replace(/\{tier\}/g, tierLabel || '');
  }

  function getHotelImage(hotelName, dest) {
    return HOTEL_IMAGES[hotelName] || (dest ? dest.image : './assets/images/colombo-city.jpg');
  }

  function renderHotelsSection() {
    if (!dom.hotelsGrid) return;
    var hUi = (state.locale && state.locale.ui && state.locale.ui.hotels) || {};
    var dUi = (state.locale && state.locale.ui && state.locale.ui.dossier) || {};
    var allDest = getOrderedDestinations();
    var destMap = {};
    allDest.forEach(function (d) { destMap[d.id] = d; });

    if (dom.hotelsDestSelect) {
      var prevVal = state.hotelDest || 'all';
      var allLbl = (hUi.allDestinations || 'All Destinations ({count})').replace('{count}', String(allDest.length));
      var optsHtml = '<option value="all">' + escapeHtml(allLbl) + '</option>' +
        destinationOptions(allDest);
      dom.hotelsDestSelect.innerHTML = optsHtml;
      dom.hotelsDestSelect.value = destMap[prevVal] ? prevVal : 'all';
      state.hotelDest = dom.hotelsDestSelect.value;
    }

    var q = String(state.hotelQuery || '').trim().toLowerCase();
    var targetDests = state.hotelDest === 'all' ? allDest : (destMap[state.hotelDest] ? [destMap[state.hotelDest]] : allDest);
    var cards = [];
    var seenNames = {};

    targetDests.forEach(function (dest) {
      var group = typeof data.getHotelsForDestination === 'function' ? data.getHotelsForDestination(dest.id) : { fiveStar: [], threeStar: [] };
      var pushList = function (list, stars) {
        if (state.hotelCategory !== 'all' && state.hotelCategory !== String(stars)) return;
        (list || []).forEach(function (h) {
          if (q && [h.name, h.note, dest.name, dest.region].join(' ').toLowerCase().indexOf(q) === -1) return;
          var dedupeKey = state.hotelDest === 'all' ? h.name : (dest.id + ':' + h.name);
          if (seenNames[dedupeKey]) return;
          seenNames[dedupeKey] = true;
          cards.push({ hotel: h, stars: stars, dest: dest });
        });
      };
      pushList(group.fiveStar, 5);
      pushList(group.fourStar, 4);
      pushList(group.threeStar, 3);
    });

    if (!cards.length) {
      dom.hotelsGrid.innerHTML =
        '<div class="ux-empty-card">' +
        '<h3>' + escapeHtml(hUi.emptyTitle || 'No hotels matched your current filter') + '</h3>' +
        '<p>' + escapeHtml(hUi.emptySub || 'Try switching star rating, choosing All Destinations, or clearing your search text.') + '</p>' +
        '<button type="button" class="btn btn--outline" id="hotels-reset-empty">' + escapeHtml(hUi.resetBtn || 'Reset Hotel Filters') + '</button>' +
        '</div>';
      if (dom.hotelsExpandWrap) dom.hotelsExpandWrap.hidden = true;
      var hReset = document.getElementById('hotels-reset-empty');
      if (hReset) {
        hReset.addEventListener('click', function () {
          state.hotelCategory = 'all';
          state.hotelDest = 'all';
          state.hotelQuery = '';
          if (dom.hotelsSearch) dom.hotelsSearch.value = '';
          if (dom.hotelsSearchClear) dom.hotelsSearchClear.hidden = true;
          if (dom.hotelsDestSelect) dom.hotelsDestSelect.value = 'all';
          if (dom.hotelsFilters) {
            dom.hotelsFilters.querySelectorAll('[data-hotel-star]').forEach(function (b) {
              b.classList.toggle('is-active', b.dataset.hotelStar === 'all');
            });
          }
          renderHotelsSection();
        });
      }
      return;
    }

    var isSearchingHotels = Boolean(q);
    var limit = (state.hotelDest === 'all' && !state.hotelsExpanded && !isSearchingHotels) ? 3 : cards.length;
    var visible = cards.slice(0, limit);

    dom.hotelsGrid.innerHTML = visible.map(function (item) {
      var urls = getHotelMapUrls(item.hotel.name, item.dest);
      var starCls = item.stars === 5 ? 'hotel-star-badge--5' : (item.stars === 4 ? 'hotel-star-badge--4' : 'hotel-star-badge--3');
      var starLabel = item.stars === 5 ? ('\u2605 ' + (hUi.filter5 || '5-Star Luxury')) : (item.stars === 4 ? ('\u2605 ' + (hUi.filter4 || '4-Star Boutique')) : ('\u2605 ' + (hUi.filter3 || '3-Star Comfort')));
      var imgUrl = getHotelImage(item.hotel.name, item.dest);
      var nearTxt = (hUi.nearPlace || 'Near {place}').replace('{place}', item.dest.name);
      return (
        '<article class="hotel-card" data-hotel-card-name="' + escapeHtml(item.hotel.name) + '" data-hotel-stars="' + escapeHtml(String(item.stars)) + '">' +
        '<div class="hotel-card__media">' +
        '<img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(item.hotel.name) + '" loading="lazy" decoding="async" />' +
        '</div>' +
        '<div class="hotel-card__body">' +
        '<div class="hotel-card__top">' +
        '<span class="hotel-star-badge ' + starCls + '">' + escapeHtml(starLabel) + '</span>' +
        '<button type="button" class="hotel-place-link" data-hotel-place="' + escapeHtml(item.dest.id) + '">' + escapeHtml(nearTxt) + '</button>' +
        '</div>' +
        '<h3 class="hotel-card__title">' + escapeHtml(item.hotel.name) + '</h3>' +
        '<p class="hotel-card__note">' + escapeHtml(getLocalizedStayNote(item.hotel.note, false, starLabel.replace(/^\u2605\s*/, ''), item.dest.name, item.hotel.name)) + '</p>' +
        '<div class="hotel-card__links">' +
        '<a href="./plan?dest=' + encodeURIComponent(item.dest.id) + '&amp;hotel=' + encodeURIComponent(item.hotel.name) + '&amp;stayType=hotels">' + escapeHtml(hUi.checkBooking || 'Include in My Trip') + ' &rarr;</a>' +
        '<a href="' + urls.googleUrl + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(dUi.openGoogleMaps || 'Google Maps') + '</a>' +
        '<a href="' + urls.appleUrl + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(dUi.openAppleMaps || 'Apple Maps') + '</a>' +
        '</div></div></article>'
      );
    }).join('');

    dom.hotelsGrid.querySelectorAll('[data-hotel-place]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openDossierSheet(btn.dataset.hotelPlace);
      });
    });

    if (dom.hotelsExpandWrap && dom.hotelsExpandBtn) {
      var showExpand = state.hotelDest === 'all' && !isSearchingHotels && cards.length > 3;
      dom.hotelsExpandWrap.hidden = !showExpand;
      if (showExpand) {
        dom.hotelsExpandBtn.textContent = state.hotelsExpanded
          ? (hUi.showLess || 'Show Fewer Hotels')
          : (hUi.showAll || 'Show All {count} Hotels').replace('{count}', String(cards.length));
      }
    }
  }

  function initHotelsControls() {
    if (dom.hotelsFilters) {
      dom.hotelsFilters.querySelectorAll('[data-hotel-star]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.hotelCategory = btn.dataset.hotelStar;
          dom.hotelsFilters.querySelectorAll('[data-hotel-star]').forEach(function (b) {
            b.classList.toggle('is-active', b === btn);
          });
          renderHotelsSection();
        });
      });
    }
    if (dom.hotelsDestSelect) {
      dom.hotelsDestSelect.addEventListener('change', function () {
        state.hotelDest = dom.hotelsDestSelect.value;
        renderHotelsSection();
      });
    }
    if (dom.hotelsExpandBtn) {
      dom.hotelsExpandBtn.addEventListener('click', function () {
        state.hotelsExpanded = !state.hotelsExpanded;
        renderHotelsSection();
        if (!state.hotelsExpanded) {
          var hotelsEl = document.getElementById('hotels');
          if (hotelsEl) hotelsEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
    if (dom.hotelsSearch) {
      dom.hotelsSearch.addEventListener('input', function () {
        state.hotelQuery = dom.hotelsSearch.value || '';
        if (dom.hotelsSearchClear) dom.hotelsSearchClear.hidden = !state.hotelQuery.trim();
        renderHotelsSection();
      });
    }
    if (dom.hotelsSearchClear && dom.hotelsSearch) {
      dom.hotelsSearchClear.addEventListener('click', function () {
        state.hotelQuery = '';
        dom.hotelsSearch.value = '';
        dom.hotelsSearchClear.hidden = true;
        renderHotelsSection();
        dom.hotelsSearch.focus();
      });
    }
  }

  function renderVillasSection() {
    if (!dom.villasGrid) return;
    var vUi = (state.locale && state.locale.ui && state.locale.ui.villas) || {};
    var hUi = (state.locale && state.locale.ui && state.locale.ui.hotels) || {};
    var dUi = (state.locale && state.locale.ui && state.locale.ui.dossier) || {};
    var allDest = getOrderedDestinations();
    var destMap = {};
    allDest.forEach(function (d) { destMap[d.id] = d; });

    if (dom.villasDestSelect) {
      var prevVal = state.villaDest || 'all';
      var allLbl = (hUi.allDestinations || 'All Destinations ({count})').replace('{count}', String(allDest.length));
      var optsHtml = '<option value="all">' + escapeHtml(allLbl) + '</option>' +
        destinationOptions(allDest);
      dom.villasDestSelect.innerHTML = optsHtml;
      dom.villasDestSelect.value = destMap[prevVal] ? prevVal : 'all';
      state.villaDest = dom.villasDestSelect.value;
    }

    var q = String(state.villaQuery || '').trim().toLowerCase();
    var targetDests = state.villaDest === 'all' ? allDest : (destMap[state.villaDest] ? [destMap[state.villaDest]] : allDest);
    var cards = [];
    var seenNames = {};

    targetDests.forEach(function (dest) {
      var group = typeof data.getVillasForDestination === 'function' ? data.getVillasForDestination(dest.id) : { luxury: [], semiLuxury: [], budget: [] };
      var pushList = function (list, tierKey) {
        if (state.villaCategory !== 'all' && state.villaCategory !== tierKey) return;
        (list || []).forEach(function (v) {
          if (q && [v.name, v.note, dest.name, dest.region].join(' ').toLowerCase().indexOf(q) === -1) return;
          var dedupeKey = state.villaDest === 'all' ? v.name : (dest.id + ':' + v.name);
          if (seenNames[dedupeKey]) return;
          seenNames[dedupeKey] = true;
          cards.push({ villa: v, tier: tierKey, dest: dest });
        });
      };
      pushList(group.luxury, 'luxury');
      pushList(group.semiLuxury, 'semiLuxury');
      pushList(group.budget, 'budget');
    });

    if (!cards.length) {
      dom.villasGrid.innerHTML =
        '<div class="ux-empty-card">' +
        '<h3>' + escapeHtml(vUi.emptyTitle || 'No villas matched your current filter') + '</h3>' +
        '<p>' + escapeHtml(vUi.emptySub || 'Try switching villa tier, choosing All Destinations, or clearing your search text.') + '</p>' +
        '<button type="button" class="btn btn--outline" id="villas-reset-empty">' + escapeHtml(vUi.resetBtn || 'Reset Villa Filters') + '</button>' +
        '</div>';
      if (dom.villasExpandWrap) dom.villasExpandWrap.hidden = true;
      var vReset = document.getElementById('villas-reset-empty');
      if (vReset) {
        vReset.addEventListener('click', function () {
          state.villaCategory = 'all';
          state.villaDest = 'all';
          state.villaQuery = '';
          if (dom.villasSearch) dom.villasSearch.value = '';
          if (dom.villasSearchClear) dom.villasSearchClear.hidden = true;
          if (dom.villasDestSelect) dom.villasDestSelect.value = 'all';
          if (dom.villasFilters) {
            dom.villasFilters.querySelectorAll('[data-villa-tier]').forEach(function (b) {
              b.classList.toggle('is-active', b.dataset.villaTier === 'all');
            });
          }
          renderVillasSection();
        });
      }
      return;
    }

    var isSearchingVillas = Boolean(q);
    var limit = (state.villaDest === 'all' && !state.villasExpanded && !isSearchingVillas) ? 3 : cards.length;
    var visible = cards.slice(0, limit);

    dom.villasGrid.innerHTML = visible.map(function (item) {
      var urls = getHotelMapUrls(item.villa.name, item.dest);
      var tierCls = item.tier === 'luxury' ? 'hotel-star-badge--5' : (item.tier === 'semiLuxury' ? 'hotel-star-badge--4' : 'hotel-star-badge--3');
      var tierLabel = item.tier === 'luxury' ? ('\u2605 ' + (vUi.badgeLuxury || 'Luxury Villa')) : (item.tier === 'semiLuxury' ? ('\u2605 ' + (vUi.badgeSemi || 'Semi-Luxury Villa')) : ('\u2605 ' + (vUi.badgeBudget || 'Budget Villa')));
      var imgUrl = item.villa.image || (item.dest ? item.dest.image : './assets/images/galle-fort.jpg');
      var nearTxt = (hUi.nearPlace || 'Near {place}').replace('{place}', item.dest.name);
      return (
        '<article class="hotel-card" data-villa-card-name="' + escapeHtml(item.villa.name) + '" data-villa-tier="' + escapeHtml(item.tier) + '">' +
        '<div class="hotel-card__media">' +
        '<img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(item.villa.name) + '" loading="lazy" decoding="async" />' +
        '</div>' +
        '<div class="hotel-card__body">' +
        '<div class="hotel-card__top">' +
        '<span class="hotel-star-badge ' + tierCls + '">' + escapeHtml(tierLabel) + '</span>' +
        '<button type="button" class="hotel-place-link" data-villa-place="' + escapeHtml(item.dest.id) + '">' + escapeHtml(nearTxt) + '</button>' +
        '</div>' +
        '<h3 class="hotel-card__title">' + escapeHtml(item.villa.name) + '</h3>' +
        '<p class="hotel-card__note">' + escapeHtml(getLocalizedStayNote(item.villa.note, true, tierLabel.replace(/^\u2605\s*/, ''), item.dest.name, item.villa.name)) + '</p>' +
        '<div class="hotel-card__links">' +
        '<a href="./plan?dest=' + encodeURIComponent(item.dest.id) + '&amp;hotel=' + encodeURIComponent(item.villa.name) + '&amp;stayType=boutique">' + escapeHtml(hUi.checkBooking || 'Include in My Trip') + ' &rarr;</a>' +
        '<a href="' + urls.googleUrl + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(dUi.openGoogleMaps || 'Google Maps') + '</a>' +
        '<a href="' + urls.appleUrl + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(dUi.openAppleMaps || 'Apple Maps') + '</a>' +
        '</div></div></article>'
      );
    }).join('');

    dom.villasGrid.querySelectorAll('[data-villa-place]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openDossierSheet(btn.dataset.villaPlace);
      });
    });

    if (dom.villasExpandWrap && dom.villasExpandBtn) {
      var showExpand = state.villaDest === 'all' && !isSearchingVillas && cards.length > 3;
      dom.villasExpandWrap.hidden = !showExpand;
      if (showExpand) {
        dom.villasExpandBtn.textContent = state.villasExpanded
          ? (vUi.showLess || 'Show Fewer Villas')
          : (vUi.showAll || 'Show All {count} Villas').replace('{count}', String(cards.length));
      }
    }
  }

  function initVillasControls() {
    if (dom.villasFilters) {
      dom.villasFilters.querySelectorAll('[data-villa-tier]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.villaCategory = btn.dataset.villaTier;
          dom.villasFilters.querySelectorAll('[data-villa-tier]').forEach(function (b) {
            b.classList.toggle('is-active', b === btn);
          });
          renderVillasSection();
        });
      });
    }
    if (dom.villasDestSelect) {
      dom.villasDestSelect.addEventListener('change', function () {
        state.villaDest = dom.villasDestSelect.value;
        renderVillasSection();
      });
    }
    if (dom.villasExpandBtn) {
      dom.villasExpandBtn.addEventListener('click', function () {
        state.villasExpanded = !state.villasExpanded;
        renderVillasSection();
        if (!state.villasExpanded) {
          var villasEl = document.getElementById('villas');
          if (villasEl) villasEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
    if (dom.villasSearch) {
      dom.villasSearch.addEventListener('input', function () {
        state.villaQuery = dom.villasSearch.value || '';
        if (dom.villasSearchClear) dom.villasSearchClear.hidden = !state.villaQuery.trim();
        renderVillasSection();
      });
    }
    if (dom.villasSearchClear && dom.villasSearch) {
      dom.villasSearchClear.addEventListener('click', function () {
        state.villaQuery = '';
        dom.villasSearch.value = '';
        dom.villasSearchClear.hidden = true;
        renderVillasSection();
        dom.villasSearch.focus();
      });
    }
  }

  function renderCultureCard(item) {
    var cUi = (state.locale && state.locale.ui && state.locale.ui.culture) || {};
    var locItem = (cUi.items && cUi.items[item.id]) || {};
    var badgeCls = item.category === 'food' ? 'culture-badge--food' : 'culture-badge--heritage';
    var badgeTxt = item.category === 'food' ? (cUi.badgeFood || item.badge) : (cUi.badgeHeritage || item.badge);
    var titleTxt = item.title;
    var descTxt = locItem.description || item.description;
    var locDest = state.locale && state.locale.destinations && state.locale.destinations[item.destId];
    var whereTxt = (state.lang === 'en' || state.lang === 'en-gb' || state.lang === 'si')
      ? (locItem.whereLabel || item.whereLabel)
      : ((cUi.explorePlace || '{place}').replace('{place}', locDest ? locDest.name : item.destId));
    var mediaHtml = item.image
      ? '<div class="culture-card__media"><img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(titleTxt) + '" loading="lazy" decoding="async" width="960" height="640" /></div>'
      : '';
    return (
      '<article class="culture-card" data-culture-id="' + escapeHtml(item.id) + '" data-culture-type="' + escapeHtml(item.category) + '">' +
      mediaHtml +
      '<div class="culture-card__body">' +
      '<div class="culture-card__top">' +
      '<span class="culture-badge ' + badgeCls + '">' + escapeHtml(badgeTxt) + '</span>' +
      '<span class="mono-label culture-card__local">' + escapeHtml(item.localName) + '</span>' +
      '</div>' +
      '<h4 class="culture-card__title">' + escapeHtml(titleTxt) + '</h4>' +
      '<p class="culture-card__desc">' + escapeHtml(descTxt) + '</p>' +
      '<div class="culture-card__foot">' +
      '<button type="button" class="hotel-place-link" data-culture-place="' + escapeHtml(item.destId) + '">' + escapeHtml(whereTxt) + ' &rarr;</button>' +
      '</div>' +
      '</div>' +
      '</article>'
    );
  }

  function renderCultureSection() {
    if (!dom.cultureFoodGrid || !dom.cultureHeritageGrid) return;
    var items = Array.isArray(data.HERITAGE_CULTURE) ? data.HERITAGE_CULTURE : [];
    var foods = items.filter(function (item) { return item.category === 'food'; });
    var heritage = items.filter(function (item) { return item.category === 'heritage'; });
    var cUi = (state.locale && state.locale.ui && state.locale.ui.culture) || {};
    var CULTURE_INITIAL = 4;

    var showFood = state.cultureCategory === 'all' || state.cultureCategory === 'food';
    var showHeritage = state.cultureCategory === 'all' || state.cultureCategory === 'heritage';

    if (dom.cultureFoodGroup) dom.cultureFoodGroup.hidden = !showFood;
    if (dom.cultureHeritageGroup) dom.cultureHeritageGroup.hidden = !showHeritage;

    var visibleFoods = state.cultureFoodExpanded ? foods : foods.slice(0, CULTURE_INITIAL);
    var visibleHeritage = state.cultureHeritageExpanded ? heritage : heritage.slice(0, CULTURE_INITIAL);

    dom.cultureFoodGrid.innerHTML = showFood ? visibleFoods.map(renderCultureCard).join('') : '';
    dom.cultureHeritageGrid.innerHTML = showHeritage ? visibleHeritage.map(renderCultureCard).join('') : '';

    if (dom.cultureFoodExpandWrap && dom.cultureFoodExpandBtn) {
      if (showFood && foods.length > CULTURE_INITIAL) {
        dom.cultureFoodExpandWrap.hidden = false;
        dom.cultureFoodExpandBtn.textContent = state.cultureFoodExpanded
          ? (cUi.showLessFood || 'Show Fewer Foods')
          : (cUi.showAllFood || 'Show All {count} Traditional Foods').replace('{count}', String(foods.length));
        dom.cultureFoodExpandBtn.setAttribute('aria-expanded', String(state.cultureFoodExpanded));
      } else {
        dom.cultureFoodExpandWrap.hidden = true;
      }
    }

    if (dom.cultureHeritageExpandWrap && dom.cultureHeritageExpandBtn) {
      if (showHeritage && heritage.length > CULTURE_INITIAL) {
        dom.cultureHeritageExpandWrap.hidden = false;
        dom.cultureHeritageExpandBtn.textContent = state.cultureHeritageExpanded
          ? (cUi.showLessHeritage || 'Show Fewer Traditions')
          : (cUi.showAllHeritage || 'Show All {count} Living Traditions').replace('{count}', String(heritage.length));
        dom.cultureHeritageExpandBtn.setAttribute('aria-expanded', String(state.cultureHeritageExpanded));
      } else {
        dom.cultureHeritageExpandWrap.hidden = true;
      }
    }

    [dom.cultureFoodGrid, dom.cultureHeritageGrid].forEach(function (grid) {
      grid.querySelectorAll('[data-culture-place]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openDossierSheet(btn.dataset.culturePlace);
        });
      });
    });
  }

  function initCultureControls() {
    if (dom.cultureFilters) {
      dom.cultureFilters.querySelectorAll('[data-culture-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.cultureCategory = btn.dataset.cultureCat;
          dom.cultureFilters.querySelectorAll('[data-culture-cat]').forEach(function (b) {
            b.classList.toggle('is-active', b === btn);
          });
          renderCultureSection();
        });
      });
    }
    if (dom.cultureFoodExpandBtn) {
      dom.cultureFoodExpandBtn.addEventListener('click', function () {
        state.cultureFoodExpanded = !state.cultureFoodExpanded;
        renderCultureSection();
        if (!state.cultureFoodExpanded && dom.cultureFoodGroup) {
          dom.cultureFoodGroup.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
    if (dom.cultureHeritageExpandBtn) {
      dom.cultureHeritageExpandBtn.addEventListener('click', function () {
        state.cultureHeritageExpanded = !state.cultureHeritageExpanded;
        renderCultureSection();
        if (!state.cultureHeritageExpanded && dom.cultureHeritageGroup) {
          dom.cultureHeritageGroup.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }

  function initAtlasControls() {
    if (dom.atlasSearch) {
      dom.atlasSearch.addEventListener('input', function () {
        state.atlasQuery = dom.atlasSearch.value || '';
        if (dom.atlasSearchClear) dom.atlasSearchClear.hidden = !state.atlasQuery.trim();
        renderDestinations();
      });
    }
    if (dom.atlasSearchClear && dom.atlasSearch) {
      dom.atlasSearchClear.addEventListener('click', function () {
        state.atlasQuery = '';
        dom.atlasSearch.value = '';
        dom.atlasSearchClear.hidden = true;
        renderDestinations();
        dom.atlasSearch.focus();
      });
    }
    document.querySelectorAll('.map-zone[data-zone-jump]').forEach(function (zoneEl) {
      var handleZone = function () {
        setRegionFilter(zoneEl.dataset.zoneJump);
        document.getElementById('atlas').scrollIntoView({ behavior: 'smooth' });
      };
      zoneEl.addEventListener('click', handleZone);
      zoneEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleZone();
        }
      });
    });
    if (dom.atlasPrev) {
      dom.atlasPrev.addEventListener('click', function () {
        if (!dom.atlasGrid) return;
        var dirFactor = document.documentElement.dir === 'rtl' ? 1 : -1;
        dom.atlasGrid.scrollBy({ left: dirFactor * window.innerWidth * 0.82, behavior: 'smooth' });
      });
    }
    if (dom.atlasNext) {
      dom.atlasNext.addEventListener('click', function () {
        if (!dom.atlasGrid) return;
        var dirFactor = document.documentElement.dir === 'rtl' ? -1 : 1;
        dom.atlasGrid.scrollBy({ left: dirFactor * window.innerWidth * 0.82, behavior: 'smooth' });
      });
    }

    if (dom.atlasExpandBtn) {
      dom.atlasExpandBtn.addEventListener('click', function () {
        state.atlasExpanded = !state.atlasExpanded;
        var count = dom.atlasGrid.querySelectorAll('.dest-card').length;
        updateAtlasExpandUI(count);
        if (!state.atlasExpanded) {
          document.getElementById('atlas').scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    window.addEventListener('resize', function () {
      if (dom.atlasGrid) {
        updateAtlasExpandUI(dom.atlasGrid.querySelectorAll('.dest-card').length);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Route Shortlist State
     ------------------------------------------------------------------------ */
  function toggleSavedStop(destId) {
    var all = getMergedDestinations();
    var dest = null;
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === destId) { dest = all[i]; break; }
    }
    if (!dest) return;
    var toasts = state.locale.ui.toasts;

    var exists = state.savedStopIds.indexOf(destId) !== -1;
    if (exists) {
      state.savedStopIds = state.savedStopIds.filter(function (id) { return id !== destId; });
      showToast(toasts.removed.replace('{name}', dest.name));
    } else {
      var budget = getNightsBudget();
      if (budget.isFull) {
        showToast('All ' + budget.total + ' nights are planned. Remove a stop or reduce nights to add another.');
        return;
      }
      if (budget.remaining !== null && budget.remaining > 0 && getStopNights(dest) > budget.remaining) {
        state.planner.nightsByStop[destId] = budget.remaining;
        persistNights();
      }
      state.savedStopIds = state.savedStopIds.concat([destId]);
      showToast(toasts.added.replace('{name}', dest.name));
    }
    persistSavedStops();
    syncRouteUI();
  }

  function syncRouteUI() {
    if (dom.routeCount) {
      dom.routeCount.textContent = String(state.savedStopIds.length);
      dom.routeCount.hidden = state.savedStopIds.length === 0;
    }
    renderDestinations();

    var savedObjects = getSavedStopObjects();
    var nights = savedObjects.reduce(function (sum, d) { return sum + getStopNights(d); }, 0);
    var c = state.locale.ui.contact;
    var r = state.locale.ui.routeSheet;

    if (dom.inquiryPreview) {
      if (savedObjects.length === 0) {
        dom.inquiryPreview.textContent = c.emptyShortlist;
      } else {
        var names = savedObjects.map(function (d) { return d.name; }).join(' → ');
        dom.inquiryPreview.textContent = names + ' (' + nights + ' ' + c.nightsSuggested + ')';
      }
    }

    if (dom.conciergeMonthPill) {
      var mObj = state.locale.months[state.activeMonth];
      dom.conciergeMonthPill.textContent = mObj ? mObj.fullName : state.activeMonth;
    }
    if (dom.conciergeStopsPill) {
      dom.conciergeStopsPill.textContent = savedObjects.length + ' ' + r.stopsLabel + ' · ' + nights + state.locale.ui.atlas.nightsUnit;
    }

    if (dom.floatingBar && dom.floatingCount) {
      dom.floatingBar.classList.toggle('is-visible', savedObjects.length > 0 && window.scrollY > 360);
      dom.floatingCount.textContent = savedObjects.length + ' ' + r.stopsLabel;
    }

    if (state.activeDossierId) updateDossierFooter(state.activeDossierId);
    if (dom.routeSheet && !dom.routeSheet.hidden) renderRouteSheet();
    if (state.planner.open) renderPlannerModal();
  }

  function getSavedStopObjects() {
    var all = getMergedDestinations();
    return state.savedStopIds.map(function (id) {
      for (var i = 0; i < all.length; i++) {
        if (all[i].id === id) return all[i];
      }
      return null;
    }).filter(Boolean);
  }

  /* ------------------------------------------------------------------------
     Monsoon Compass & Cartographic SVG
     ------------------------------------------------------------------------ */
  var ZONE_FILL = { optimal: '#F4A933', good: '#18A999', caution: '#607D8B' };

  function renderMonthButtons() {
    if (!dom.monthGrid) return;
    dom.monthGrid.innerHTML = MONTH_CODES.map(function (code) {
      var active = code === state.activeMonth;
      return (
        '<button type="button" class="month-btn ' + (active ? 'is-active' : '') + '" ' +
        'data-month="' + code + '" role="tab" aria-selected="' + active + '">' +
        state.locale.months[code].short + '</button>'
      );
    }).join('');

    dom.monthGrid.querySelectorAll('.month-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setActiveMonth(btn.dataset.month);
      });
    });
  }

  function setActiveMonth(monthCode) {
    state.activeMonth = MONTH_CODES.indexOf(monthCode) !== -1 ? monthCode : CURRENT_MONTH;
    renderMonthButtons();

    var levels = MONSOON_LEVELS[state.activeMonth];
    var m = state.locale.months[state.activeMonth];
    var ui = state.locale.ui.compass;

    Object.keys(levels).forEach(function (zoneKey) {
      var el = document.getElementById('zone-' + zoneKey);
      if (el) el.setAttribute('fill', ZONE_FILL[levels[zoneKey]]);
    });

    var verdictsHtml = Object.keys(m.verdicts).map(function (key) {
      var v = m.verdicts[key];
      return (
        '<div class="verdict-card is-clickable" data-compass-jump="' + key + '" role="button" tabindex="0">' +
        '<div class="verdict-card__top">' +
        '<span class="verdict-card__region">' + ui.zones[key] + '</span>' +
        '<span class="verdict-pill verdict-pill--' + levels[key] + '">' + v.status + '</span>' +
        '</div>' +
        '<p class="verdict-card__note">' + v.note + '</p>' +
        '<span class="verdict-card__jump">' + escapeHtml(ui.exploreJump || 'Explore places') + ' &rarr;</span>' +
        '</div>'
      );
    }).join('');

    var bestZone = Object.keys(levels).filter(function (z) { return levels[z] === 'optimal'; })[0] ||
      Object.keys(levels).filter(function (z) { return levels[z] === 'good'; })[0] || 'cultural';
    var bestZoneLabel = state.locale.ui.atlas.filters[bestZone] || ui.zones[bestZone];

    if (!dom.compassReadout) return;
    dom.compassReadout.innerHTML =
      '<span class="mono-label" style="color: var(--accent-tea); display:block; margin-bottom:0.3rem;">' +
      m.fullName + '</span>' +
      '<h3 class="compass-readout__headline">' + m.headline + '</h3>' +
      '<div class="verdict-grid">' + verdictsHtml + '</div>' +
      '<button type="button" class="compass-jump-btn" data-compass-jump="' + bestZone + '">' +
      bestZoneLabel + ' — ' + state.locale.ui.nav.atlas + ' &rarr;</button>';

    dom.compassReadout.querySelectorAll('[data-compass-jump]').forEach(function (jumpEl) {
      var doJump = function () {
        setRegionFilter(jumpEl.dataset.compassJump);
        document.getElementById('atlas').scrollIntoView({ behavior: 'smooth' });
      };
      jumpEl.addEventListener('click', doJump);
      if (jumpEl.tagName !== 'BUTTON') {
        jumpEl.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            doJump();
          }
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Sample Itineraries
     ------------------------------------------------------------------------ */
  function renderItineraries() {
    if (!dom.itineraryTabs || !dom.itineraryStage) return;
    var keys = Object.keys(state.locale.itineraries);
    var t = state.locale.ui.itineraries;

    dom.itineraryTabs.innerHTML = keys.map(function (id) {
      var route = state.locale.itineraries[id];
      var active = id === state.activeItineraryId;
      return (
        '<button type="button" class="itinerary-tab ' + (active ? 'is-active' : '') + '" ' +
        'data-itinerary-id="' + id + '" role="tab" aria-selected="' + active + '">' +
        '<span class="mono-label itinerary-tab__num">' + route.number + ' · ' + route.duration + '</span>' +
        '<h3 class="itinerary-tab__title">' + route.title + '</h3>' +
        '<div class="itinerary-tab__meta">' + route.season + '</div>' +
        '</button>'
      );
    }).join('');

    dom.itineraryTabs.querySelectorAll('.itinerary-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        state.activeItineraryId = tab.dataset.itineraryId;
        renderItineraries();
      });
    });

    var active = state.locale.itineraries[state.activeItineraryId] || state.locale.itineraries[keys[0]];
    var daysHtml = active.days.map(function (item) {
      return (
        '<div class="timeline-item">' +
        '<span class="mono-label timeline-item__day">' + item.day + '</span>' +
        '<div><h4 class="timeline-item__stop">' + item.stop + '</h4>' +
        '<p class="timeline-item__note">' + item.note + '</p></div>' +
        '</div>'
      );
    }).join('');

    dom.itineraryStage.innerHTML =
      '<div>' +
      '<span class="mono-label" style="color:var(--accent-terracotta);">' + active.duration + ' · ' + active.pace + '</span>' +
      '<h3 class="display-serif" style="font-size:clamp(1.75rem, 1.45rem + 1.2vw, 2.4rem); margin:0.35rem 0 0.55rem;">' + active.title + '</h3>' +
      '<div class="itinerary-stage__route">' + active.routeLine + '</div>' +
      '<button type="button" class="btn btn--primary" id="adopt-itinerary-btn">' + t.adoptBtn + ' &rarr;</button>' +
      '</div>' +
      '<div class="timeline-list">' + daysHtml + '</div>';

    document.getElementById('adopt-itinerary-btn').addEventListener('click', function () {
      applyItineraryPreset(state.activeItineraryId);
      syncRouteUI();
      showToast(state.locale.ui.toasts.loadedRoute.replace('{title}', active.title));
      window.location.href = './plan';
    });
  }

  /* ------------------------------------------------------------------------
     Field Notes Accordion
     ------------------------------------------------------------------------ */
  function renderFieldNotes() {
    if (!dom.accordionList) return;
    dom.accordionList.innerHTML = state.locale.fieldNotes.map(function (note, index) {
      var expanded = false;
      return (
        '<div class="accordion-item">' +
        '<button type="button" class="accordion-btn" aria-expanded="' + expanded + '" aria-controls="note-panel-' + index + '">' +
        '<span>' + note.question + '</span>' +
        '<span class="accordion-plus" aria-hidden="true"></span>' +
        '</button>' +
        '<div class="accordion-panel ' + (expanded ? 'is-open' : '') + '" id="note-panel-' + index + '">' +
        '<div class="accordion-panel__inner"><p>' + note.answer + '</p></div>' +
        '</div></div>'
      );
    }).join('');

    dom.accordionList.querySelectorAll('.accordion-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var isExpanded = btn.getAttribute('aria-expanded') === 'true';
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        btn.setAttribute('aria-expanded', String(!isExpanded));
        panel.classList.toggle('is-open', !isExpanded);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Drawers / Bottom Sheets
     ------------------------------------------------------------------------ */
  function closeAllSheets() {
    dom.backdrop.classList.remove('is-open');
    dom.dossierSheet.classList.remove('is-open');
    dom.routeSheet.classList.remove('is-open');
    document.body.classList.remove('drawer-open');
    state.activeDossierId = null;

    setTimeout(function () {
      if (!dom.dossierSheet.classList.contains('is-open') && !dom.routeSheet.classList.contains('is-open')) {
        dom.backdrop.hidden = true;
        dom.dossierSheet.hidden = true;
        dom.routeSheet.hidden = true;
      }
    }, 360);
  }

  function getDestMapUrls(dest) {
    var geo = DEST_GEO[dest.id];
    var label = (dest.name || dest.id) + ', Sri Lanka';
    if (geo && Array.isArray(geo.coords) && geo.coords.length === 2) {
      var lat = geo.coords[0];
      var lng = geo.coords[1];
      return {
        embedUrl: 'https://www.google.com/maps?q=' + lat + ',' + lng + '&z=13&output=embed',
        googleUrl: 'https://www.google.com/maps/search/?api=1&query=' + lat + ',' + lng,
        appleUrl: 'https://maps.apple.com/?ll=' + lat + ',' + lng + '&q=' + encodeURIComponent(label),
        foodGoogleUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('restaurants cafes near ' + lat + ',' + lng),
        foodAppleUrl: 'https://maps.apple.com/?q=Restaurants&sll=' + lat + ',' + lng,
        stayGoogleUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('hotels villas stays near ' + lat + ',' + lng),
        stayAppleUrl: 'https://maps.apple.com/?q=Hotels&sll=' + lat + ',' + lng
      };
    }
    var q = encodeURIComponent(label);
    return {
      embedUrl: 'https://www.google.com/maps?q=' + q + '&z=13&output=embed',
      googleUrl: 'https://www.google.com/maps/search/?api=1&query=' + q,
      appleUrl: 'https://maps.apple.com/?q=' + q,
      foodGoogleUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('restaurants cafes in ' + label),
      foodAppleUrl: 'https://maps.apple.com/?q=' + encodeURIComponent('Restaurants ' + label),
      stayGoogleUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('hotels stays in ' + label),
      stayAppleUrl: 'https://maps.apple.com/?q=' + encodeURIComponent('Hotels ' + label)
    };
  }

  function openDossierSheet(destId) {
    var all = getMergedDestinations(true);
    var dest = null;
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === destId) { dest = all[i]; break; }
    }
    if (!dest) return;
    state.activeDossierId = destId;
    var d = state.locale.ui.dossier;

    dom.dossierKicker.textContent = dest.number + ' · ' + dest.region.toUpperCase() + ' · ' + dest.sinhala + (dest.badge ? ' · ' + dest.badge : '');
    dom.dossierBody.innerHTML =
      '<div class="dossier-hero"><img src="' + dest.image + '" alt="' + dest.imageAlt + '" /></div>' +
      '<p class="mono-label" style="color:var(--ink-muted); margin:0 0 0.35rem;">' + dest.coords + '</p>' +
      '<h2 class="display-serif" id="dossier-title" style="font-size:2.15rem; margin:0 0 0.75rem;">' + dest.name + '</h2>' +
      '<p style="margin:0; color:var(--ink-secondary);">' + dest.summary + '</p>' +
      '<div class="dossier-specs">' +
      '<div><span class="mono-label">' + d.elevation + '</span><strong>' + dest.elevation + '</strong></div>' +
      '<div><span class="mono-label">' + d.fromColombo + '</span><strong>' + dest.driveFromColombo + '</strong></div>' +
      '<div><span class="mono-label">' + d.primeWindow + '</span><strong>' + dest.bestTime + '</strong></div>' +
      '<div><span class="mono-label">' + d.bestDaylight + '</span><strong>' + dest.daylightWindow + '</strong></div>' +
      (dest.pricePerNightUsd ? '<div><span class="mono-label">GUIDE RATE</span><strong>' + escapeHtml(formatGuideUsd(dest.pricePerNightUsd)) + ' / night</strong></div>' : '') +
      '</div>' +
      '<h3 class="mono-label" style="color:var(--accent-terracotta); margin:0 0 0.5rem;">' + d.highlightsHeading + '</h3>' +
      '<ul class="dossier-list">' + dest.highlights.map(function (item) { return '<li>' + item + '</li>'; }).join('') + '</ul>' +
      '<div style="padding-top:0.9rem; border-top:1px solid var(--hairline);">' +
      '<p style="margin:0 0 0.65rem; font-size:0.92rem;"><strong>' + d.atTable + '</strong> ' + dest.culinaryNote + '</p>' +
      '<p style="margin:0; font-size:0.92rem; color:var(--ink-secondary);"><strong>' + d.etiquette + '</strong> ' + dest.etiquette + '</p>' +
      '</div>' +
      (function () {
        var maps = getDestMapUrls(dest);
        var mapTitle = escapeHtml(dest.name) + ' — Google Maps';
        var pinSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';
        var compassSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>';
        var diningList = (data.DINING_GUIDE && data.DINING_GUIDE[dest.id]) || [];
        var diningHtml = diningList.length
          ? '<ul class="dossier-nearby-list">' + diningList.map(function (item) {
              var dUrls = getHotelMapUrls(item.spot, dest);
              return '<li>' +
                '<strong>' + escapeHtml(item.spot) + '</strong>' +
                '<span>' + escapeHtml(item.detail) + '</span>' +
                '<div class="dossier-nearby__links" style="margin-top:0.35rem;">' +
                '<a class="dossier-nearby__link" href="' + dUrls.googleUrl + '" target="_blank" rel="noopener noreferrer">Google Maps &rarr;</a>' +
                '<a class="dossier-nearby__link" href="' + dUrls.appleUrl + '" target="_blank" rel="noopener noreferrer">Apple Maps &rarr;</a>' +
                '</div></li>';
            }).join('') + '</ul>'
          : '';
        var hotelGroup = typeof data.getHotelsForDestination === 'function' ? data.getHotelsForDestination(dest.id) : { fiveStar: [], threeStar: [] };
        var renderHotelGroup = function (list, label, cls) {
          if (!list || !list.length) return '';
          return '<div class="dossier-hotels-col">' +
            '<span class="hotel-star-badge ' + cls + '" style="margin-bottom:0.4rem;">' + label + '</span>' +
            list.map(function (h) {
              var hUrls = getHotelMapUrls(h.name, dest);
              return '<div class="dossier-hotel-item">' +
                '<strong>' + escapeHtml(h.name) + '</strong>' +
                '<span>' + escapeHtml(h.note) + '</span>' +
                '<div class="dossier-nearby__links" style="margin-top:0.25rem;">' +
                '<a class="dossier-nearby__link" href="./plan?dest=' + encodeURIComponent(dest.id) + '&amp;hotel=' + encodeURIComponent(h.name) + '">Include in Trip &rarr;</a>' +
                '<a class="dossier-nearby__link" href="' + hUrls.googleUrl + '" target="_blank" rel="noopener noreferrer">Google Maps</a>' +
                '<a class="dossier-nearby__link" href="' + hUrls.appleUrl + '" target="_blank" rel="noopener noreferrer">Apple Maps</a>' +
                '</div></div>';
            }).join('') +
            '</div>';
        };
        var hotelsHtml = (hotelGroup.fiveStar.length || (hotelGroup.fourStar && hotelGroup.fourStar.length) || hotelGroup.threeStar.length)
          ? '<div class="dossier-hotels-box">' +
            renderHotelGroup(hotelGroup.fiveStar, '\u2605 5-Star Hotels', 'hotel-star-badge--5') +
            renderHotelGroup(hotelGroup.fourStar, '\u2605 4-Star Hotels', 'hotel-star-badge--4') +
            renderHotelGroup(hotelGroup.threeStar, '\u2605 3-Star Hotels', 'hotel-star-badge--3') +
            '</div>'
          : '';
        return (
          '<div class="dossier-nearby">' +
          '<h3 class="mono-label" style="color:var(--accent-terracotta); margin:0 0 0.5rem;">NEARBY FOOD &amp; STAYS</h3>' +
          diningHtml +
          hotelsHtml +
          '<div class="dossier-nearby__grid">' +
          '<div class="dossier-nearby__card">' +
          '<div class="dossier-nearby__label">Food &amp; Drinks Nearby</div>' +
          '<div class="dossier-nearby__links">' +
          '<a class="dossier-nearby__link" href="' + maps.foodGoogleUrl + '" target="_blank" rel="noopener noreferrer">Google Maps &rarr;</a>' +
          '<a class="dossier-nearby__link" href="' + maps.foodAppleUrl + '" target="_blank" rel="noopener noreferrer">Apple Maps &rarr;</a>' +
          '</div></div>' +
          '<div class="dossier-nearby__card">' +
          '<div class="dossier-nearby__label">Places to Stay Nearby</div>' +
          '<div class="dossier-nearby__links">' +
          '<a class="dossier-nearby__link" href="' + maps.stayGoogleUrl + '" target="_blank" rel="noopener noreferrer">Google Maps &rarr;</a>' +
          '<a class="dossier-nearby__link" href="' + maps.stayAppleUrl + '" target="_blank" rel="noopener noreferrer">Apple Maps &rarr;</a>' +
          '</div>' +
          '<button type="button" class="btn btn--outline dossier-hotel-jump" id="dossier-hotels-jump" data-hotel-dest-jump="' + escapeHtml(dest.id) + '">' + escapeHtml((state.locale.ui.hotels && state.locale.ui.hotels.browseNear ? state.locale.ui.hotels.browseNear.replace('{place}', dest.name) : ('Browse Hotels Near ' + dest.name))) + ' &rarr;</button>' +
          '</div>' +
          '</div></div>' +
          '<div class="dossier-map">' +
          '<div class="dossier-map__header">' +
          '<h3 class="mono-label" style="color:var(--accent-terracotta); margin:0;">' + (d.locationHeading || 'MAP LOCATION') + '</h3>' +
          '<span class="mono-label" style="color:var(--ink-muted);">' + escapeHtml(dest.coords || '') + '</span>' +
          '</div>' +
          '<div class="dossier-map__frame">' +
          '<iframe title="' + mapTitle + '" src="' + maps.embedUrl + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>' +
          '</div>' +
          '<div class="dossier-map__actions">' +
          '<a class="dossier-map__btn" href="' + maps.googleUrl + '" target="_blank" rel="noopener noreferrer">' + pinSvg + '<span>' + (d.openGoogleMaps || 'Google Maps') + '</span></a>' +
          '<a class="dossier-map__btn" href="' + maps.appleUrl + '" target="_blank" rel="noopener noreferrer">' + compassSvg + '<span>' + (d.openAppleMaps || 'Apple Maps') + '</span></a>' +
          '</div>' +
          '</div>'
        );
      })();

    updateDossierFooter(destId);

    var dossierHotelsJump = document.getElementById('dossier-hotels-jump');
    if (dossierHotelsJump) {
      dossierHotelsJump.addEventListener('click', function () {
        var jumpId = dossierHotelsJump.dataset.hotelDestJump || 'all';
        state.hotelDest = jumpId;
        state.hotelCategory = 'all';
        state.hotelQuery = '';
        if (dom.hotelsSearch) dom.hotelsSearch.value = '';
        if (dom.hotelsSearchClear) dom.hotelsSearchClear.hidden = true;
        if (dom.hotelsFilters) {
          dom.hotelsFilters.querySelectorAll('[data-hotel-star]').forEach(function (b) {
            b.classList.toggle('is-active', b.dataset.hotelStar === 'all');
          });
        }
        renderHotelsSection();
        closeAllSheets();
        if (window.SerendibExtras && typeof window.SerendibExtras.setStaysTab === 'function') {
          window.SerendibExtras.setStaysTab('hotels');
        }
        var hotelsSection = document.getElementById('stays') || document.getElementById('hotels');
        if (hotelsSection) {
          setTimeout(function () {
            hotelsSection.scrollIntoView({ behavior: 'smooth' });
          }, 120);
        } else {
          window.location.href = './#hotels';
        }
      });
    }

    dom.routeSheet.classList.remove('is-open');
    dom.routeSheet.hidden = true;
    dom.backdrop.hidden = false;
    dom.dossierSheet.hidden = false;
    requestAnimationFrame(function () {
      if (state.activeDossierId !== destId) return;
      dom.backdrop.classList.add('is-open');
      dom.dossierSheet.classList.add('is-open');
      document.body.classList.add('drawer-open');
    });
  }

  function updateDossierFooter(destId) {
    var all = getMergedDestinations();
    var dest = null;
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === destId) { dest = all[i]; break; }
    }
    if (!dest) return;
    var d = state.locale.ui.dossier;
    var saved = state.savedStopIds.indexOf(destId) !== -1;
    dom.dossierNights.textContent = dest.idealNights + ' ' + d.nightsRec;
    dom.dossierSaveBtn.textContent = saved ? d.removeBtn : d.addBtn;
  }

  function renderRouteSheet() {
    var all = getMergedDestinations();
    var stops = state.savedStopIds.map(function (id) {
      for (var i = 0; i < all.length; i++) {
        if (all[i].id === id) return all[i];
      }
      return null;
    }).filter(Boolean);
    var r = state.locale.ui.routeSheet;
    var nightsUnit = state.locale.ui.atlas.nightsUnit;

    if (stops.length === 0) {
      dom.routeSheetBody.innerHTML =
        '<div style="padding:2rem 0; text-align:center;">' +
        '<p style="color:var(--ink-secondary); margin:0 0 1.25rem;">' + r.emptyText + '</p>' +
        '<button type="button" class="btn btn--outline" id="browse-atlas-empty">' + r.browseBtn + '</button>' +
        '</div>';
      dom.routeTotalNights.textContent = '0 ' + r.nightsLabel;
      var emptyBtn = document.getElementById('browse-atlas-empty');
      if (emptyBtn) {
        emptyBtn.addEventListener('click', function () {
          closeAllSheets();
          var atlasEl = document.getElementById('atlas');
          if (atlasEl) {
            atlasEl.scrollIntoView({ behavior: 'smooth' });
          } else if (isPlanPage()) {
            setPlannerStep(2);
          } else {
            window.location.href = './#atlas';
          }
        });
      }
      return;
    }

    var totalNights = stops.reduce(function (sum, d) { return sum + d.idealNights; }, 0);
    dom.routeTotalNights.textContent = totalNights + ' ' + r.nightsLabel + ' (' + stops.length + ' ' + r.stopsLabel + ')';

    dom.routeSheetBody.innerHTML =
      '<p style="margin:0 0 1rem; color:var(--ink-secondary); font-size:0.92rem;">' + r.introText + '</p>' +
      '<div>' +
      stops.map(function (stop, idx) {
        return (
          '<div class="route-stop-item">' +
          '<div class="route-stop-item__info">' +
          '<img class="route-stop-item__thumb" src="' + stop.image + '" alt="' + stop.name + '" />' +
          '<div>' +
          '<span class="mono-label" style="color:var(--ink-muted);">' + r.stopLabel + ' 0' + (idx + 1) + ' · ' + stop.idealNights + nightsUnit + '</span>' +
          '<div style="font-weight:600; font-size:0.96rem;">' + stop.name + '</div>' +
          '<div style="font-size:0.8rem; color:var(--ink-muted);">' + stop.region + '</div>' +
          '</div></div>' +
          '<button type="button" class="remove-stop-btn" data-remove-stop="' + stop.id + '">' + r.removeStop + '</button>' +
          '</div>'
        );
      }).join('') +
      '</div>';

    dom.routeSheetBody.querySelectorAll('[data-remove-stop]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleSavedStop(btn.dataset.removeStop);
      });
    });
  }

  function openRouteSheet() {
    renderRouteSheet();
    dom.dossierSheet.classList.remove('is-open');
    dom.dossierSheet.hidden = true;
    dom.backdrop.hidden = false;
    dom.routeSheet.hidden = false;
    requestAnimationFrame(function () {
      dom.backdrop.classList.add('is-open');
      dom.routeSheet.classList.add('is-open');
      document.body.classList.add('drawer-open');
    });
  }

  function initSheets() {
    if (dom.openRouteBtn) dom.openRouteBtn.addEventListener('click', openRouteSheet);
    if (dom.closeDossierBtn) dom.closeDossierBtn.addEventListener('click', closeAllSheets);
    if (dom.closeRouteBtn) dom.closeRouteBtn.addEventListener('click', closeAllSheets);
    if (dom.backdrop) dom.backdrop.addEventListener('click', closeAllSheets);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeLangPopover();
        if (!isPlanPage()) closePlannerModal();
        closeAllSheets();
        if (dom.mobileNav) {
          dom.mobileNav.classList.remove('is-open');
          dom.mobileNav.setAttribute('aria-hidden', 'true');
        }
        if (dom.mobileMenuOpen) dom.mobileMenuOpen.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('drawer-open');
      }
    });

    if (dom.dossierSaveBtn) {
      dom.dossierSaveBtn.addEventListener('click', function () {
        if (state.activeDossierId) toggleSavedStop(state.activeDossierId);
      });
    }

    if (dom.clearRouteBtn) {
      dom.clearRouteBtn.addEventListener('click', function () {
        state.savedStopIds = [];
        persistSavedStops();
        syncRouteUI();
        showToast(state.locale.ui.toasts.cleared);
      });
    }

    if (dom.applyRouteBtn) {
      dom.applyRouteBtn.addEventListener('click', function () {
        closeAllSheets();
        window.location.href = './plan';
      });
    }
  }

  /* ------------------------------------------------------------------------
     Dedicated Interactive Trip Planner Studio Modal
     ------------------------------------------------------------------------ */
  function parseIsoDateUtc(isoStr) {
    if (!isoStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return null;
    var parts = isoStr.split('-');
    return Date.UTC(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
  }

  function getCalculatedDateNights() {
    var arrMs = parseIsoDateUtc(state.planner.arrivalDate);
    var depMs = parseIsoDateUtc(state.planner.departureDate);
    if (arrMs === null || depMs === null || depMs < arrMs) return null;
    return Math.round((depMs - arrMs) / 86400000);
  }

  function getStopNights(stop) {
    var custom = state.planner.nightsByStop[stop.id];
    return typeof custom === 'number' && custom >= 1 ? custom : stop.idealNights;
  }

  function getRecommendedNights() {
    var stops = getSavedStopObjects();
    if (!stops.length) return 0;
    return stops.reduce(function (sum, d) { return sum + getStopNights(d); }, 0);
  }

  function getActivePlannerNights() {
    var dateNights = getCalculatedDateNights();
    return dateNights !== null ? dateNights : getRecommendedNights();
  }

  function formatNights(nights) {
    if (!nights && getCalculatedDateNights() === null) return state.locale.ui.planner.dateAny;
    return nights + state.locale.ui.atlas.nightsUnit;
  }

  function getNightsMismatchText() {
    var dateNights = getCalculatedDateNights();
    var placeNights = getRecommendedNights();
    if (dateNights === null || !placeNights || dateNights === placeNights) return '';
    return state.locale.ui.planner.nightsMismatch
      .replace('{dates}', String(dateNights))
      .replace('{places}', String(placeNights));
  }

  function getNightsBudget() {
    var total = getCalculatedDateNights();
    var planned = getRecommendedNights();
    if (total === null || total <= 0) {
      return { total: null, planned: planned, remaining: null, isFull: false };
    }
    var remaining = total - planned;
    return { total: total, planned: planned, remaining: remaining, isFull: remaining <= 0 };
  }

  function buildNightsBudgetHtml(budget) {
    if (!budget) budget = getNightsBudget();
    if (budget.total === null) {
      return '<div class="planner-nights-budget is-flexible" role="status">' +
        '<strong>' + (budget.planned ? (escapeHtml(String(budget.planned)) + ' ' + (budget.planned === 1 ? 'night' : 'nights') + ' planned') : 'Flexible nights') + '</strong>' +
        '<span>Set arrival &amp; departure dates in Step 1 to cap nights.</span>' +
        '</div>';
    }
    if (budget.remaining > 0) {
      return '<div class="planner-nights-budget" role="status">' +
        '<strong>' + escapeHtml(String(budget.remaining)) + ' ' + (budget.remaining === 1 ? 'night' : 'nights') + ' remaining</strong>' +
        '<span>' + escapeHtml(String(budget.planned)) + ' of ' + escapeHtml(String(budget.total)) + ' nights planned</span>' +
        '</div>';
    }
    if (budget.remaining === 0) {
      return '<div class="planner-nights-budget is-complete" role="status">' +
        '<strong>All ' + escapeHtml(String(budget.total)) + ' nights planned</strong>' +
        '<span>Remove a place or reduce nights to add another stop.</span>' +
        '</div>';
    }
    var over = Math.abs(budget.remaining);
    return '<div class="planner-nights-budget is-over" role="status">' +
      '<strong>' + escapeHtml(String(over)) + ' ' + (over === 1 ? 'night' : 'nights') + ' over your ' + escapeHtml(String(budget.total)) + '-night trip</strong>' +
      '<span>Remove a place or reduce nights below.</span>' +
      '</div>';
  }

  function buildNightsNoticeHtml() {
    var text = getNightsMismatchText();
    return text ? '<p class="planner-notice" role="status">' + escapeHtml(text) + '</p>' : '';
  }

  function getContactLinks() {
    var cfg = window.SERENDIB_CONTACT || {};
    var p = state.locale.ui.planner;
    var links = [];
    var email = String(cfg.email || '').trim();
    var whatsapp = String(cfg.whatsapp || '').replace(/\D/g, '');
    if (whatsapp) links.push({ href: 'https://wa.me/' + whatsapp, label: p.whatsappBtn, external: true });
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) links.push({ href: 'mailto:' + email, label: p.emailUsBtn });
    return links;
  }

  function buildContactAnchors(className) {
    return getContactLinks().map(function (link) {
      return '<a class="' + className + '" href="' + escapeHtml(link.href) + '"' +
        (link.external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + escapeHtml(link.label) + '</a>';
    }).join('');
  }

  function buildContactHtml() {
    var anchors = buildContactAnchors('btn btn--outline');
    if (!anchors) return '';
    return '<div class="planner-contact"><strong>' + escapeHtml(state.locale.ui.planner.contactHeading) + '</strong>' +
      '<div class="planner-contact__links">' + anchors + '</div></div>';
  }

  function buildNextStepsHtml() {
    var p = state.locale.ui.planner;
    return '<div class="planner-next-steps">' +
      '<h4>' + escapeHtml(p.nextStepsHeading) + '</h4>' +
      '<ol><li>' + escapeHtml(p.nextStep1) + '</li><li>' + escapeHtml(p.nextStep2) + '</li><li>' + escapeHtml(p.nextStep3) + '</li></ol>' +
      '</div>';
  }

  function renderFooterContact() {
    var box = document.getElementById('footer-contact');
    if (!box) return;
    var anchors = buildContactAnchors('footer-contact__link');
    box.innerHTML = anchors;
    box.hidden = !anchors;
  }

  function formatIsoDate(iso) {
    var ms = parseIsoDateUtc(iso);
    try {
      return new Intl.DateTimeFormat(state.lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(ms);
    } catch (e) {
      return iso;
    }
  }

  function getCountryNames(codes) {
    try {
      var names = new Intl.DisplayNames([state.lang], { type: 'region' });
      var collator = new Intl.Collator(state.lang);
      return codes.map(function (c) { return names.of(c); }).sort(collator.compare);
    } catch (e) {
      return codes;
    }
  }

  function renderEntryInfo() {
    var rules = data.ENTRY_RULES;
    var t = state.locale.ui.entry;
    var countries = getCountryNames(rules.freeCountries);
    var html =
      '<ul class="entry-info__list">' +
      '<li>' + escapeHtml(t.etaRule) + '</li>' +
      '<li>' + escapeHtml(t.freeRule.replace('{date}', formatIsoDate(rules.freeFrom))) + '</li>' +
      '<li>' + escapeHtml(t.passport) + '</li>' +
      '<li>' + escapeHtml(t.ticket) + '</li>' +
      '</ul>' +
      '<details class="entry-info__countries"><summary>' + escapeHtml(t.countries) + '</summary>' +
      '<p>' + escapeHtml(countries.join(' · ')) + '</p></details>' +
      '<a class="entry-info__link" href="' + rules.officialUrl + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.official) + '</a>' +
      '<p class="entry-info__checked">' + escapeHtml(t.checked.replace('{date}', formatIsoDate(rules.checkedOn))) + '</p>';
    document.querySelectorAll('[data-entry-info]').forEach(function (box) {
      box.innerHTML = html;
    });
  }

  function renderReadyTrips() {
    var grid = document.getElementById('planner-ready-grid');
    if (!grid) return;
    var current = state.savedStopIds.join(',');
    grid.innerHTML = Object.keys(state.locale.itineraries).map(function (key) {
      var route = state.locale.itineraries[key];
      var active = current === (ITINERARY_PRESETS[key] || []).join(',');
      return '<button type="button" class="stay-card ' + (active ? 'is-active' : '') + '" data-pln-ready="' + key + '" aria-pressed="' + active + '">' +
        '<span class="stay-card__title">' + escapeHtml(route.title) + '</span>' +
        '<span class="stay-card__sub">' + escapeHtml(route.season) + '</span>' +
        '<span class="stay-card__sub">' + escapeHtml(route.routeLine) + '</span>' +
        '</button>';
    }).join('');
    grid.querySelectorAll('[data-pln-ready]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.dataset.plnReady;
        applyItineraryPreset(key);
        syncRouteUI();
        showToast(state.locale.ui.toasts.loadedRoute.replace('{title}', state.locale.itineraries[key].title));
        var again = grid.querySelector('[data-pln-ready="' + key + '"]');
        if (again) again.focus({ preventScroll: true });
      });
    });
  }

  function getLocalIsoDate() {
    var d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  function formatCalDisplay(iso) {
    if (!iso) return '';
    var parts = iso.split('-');
    if (parts.length !== 3) return iso;
    var dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (isNaN(dt.getTime())) return iso;
    return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function reorderStopTo(fromIdx, toIdx) {
    if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0 || fromIdx >= state.savedStopIds.length || toIdx >= state.savedStopIds.length) return;
    var copy = state.savedStopIds.slice();
    var moved = copy.splice(fromIdx, 1)[0];
    copy.splice(toIdx, 0, moved);
    state.savedStopIds = copy;
    persistSavedStops();
    syncRouteUI();
    renderPlannerModal();
  }

  function moveStopOrder(index, delta) {
    reorderStopTo(index, index + delta);
  }

  function sortIdsByRoute(ids) {
    if (!ids || ids.length < 2 || typeof data.estimateRouteLeg !== 'function') return (ids || []).slice();
    var remaining = ids.slice();
    var ordered = [];
    var curId = state.planner.startHub;
    var hasStartCoords = (data.START_HUBS || []).some(function (h) { return h.id === curId; });
    if (!hasStartCoords) {
      curId = remaining.shift();
      ordered.push(curId);
    }
    while (remaining.length) {
      var bestIdx = 0;
      var bestKm = Infinity;
      for (var i = 0; i < remaining.length; i++) {
        var leg = data.estimateRouteLeg(curId, remaining[i], state.planner.transport);
        var km = leg ? leg.km : Infinity;
        if (km < bestKm) {
          bestKm = km;
          bestIdx = i;
        }
      }
      curId = remaining.splice(bestIdx, 1)[0];
      ordered.push(curId);
    }
    return ordered;
  }

  function optimizeStopOrder() {
    if (state.savedStopIds.length < 2 || typeof data.estimateRouteLeg !== 'function') return;
    state.savedStopIds = sortIdsByRoute(state.savedStopIds);
    persistSavedStops();
    syncRouteUI();
    renderPlannerModal();
    showToast('Route order optimized for shortest travel');
  }

  function adjustStopNights(stopId, delta) {
    var all = getMergedDestinations();
    var found = all.filter(function (d) { return d.id === stopId; })[0];
    if (!found) return;
    if (delta > 0) {
      var budget = getNightsBudget();
      if (budget.isFull) {
        showToast('All ' + budget.total + ' nights are already planned.');
        return;
      }
    }
    var current = getStopNights(found);
    var nextVal = Math.min(7, Math.max(1, current + delta));
    state.planner.nightsByStop[stopId] = nextVal;
    persistNights();
    syncRouteUI();
  }

  function formatDurationMins(totalMins) {
    var hrs = Math.floor(totalMins / 60);
    var mins = totalMins % 60;
    if (!hrs) return mins + 'm';
    return mins ? (hrs + 'h ' + mins + 'm') : (hrs + 'h');
  }

  function getPreferredDining(dest) {
    var guide = (data.DINING_GUIDE && data.DINING_GUIDE[dest.id]) || [];
    if (!guide.length) {
      return { spot: dest.culinaryNote, detail: dest.name, allSpots: [] };
    }
    var prefs = state.planner.foodPrefs || [];
    var ranked = guide.slice().sort(function (a, b) {
      var aHit = prefs.indexOf(a.style) !== -1 ? 1 : 0;
      var bHit = prefs.indexOf(b.style) !== -1 ? 1 : 0;
      return bHit - aHit;
    });
    return {
      spot: ranked[0].spot,
      detail: ranked[0].detail,
      allSpots: ranked
    };
  }

  function buildLegSummaryText(leg, fromLabel, toLabel, p) {
    if (!leg) return '';
    var dur = formatDurationMins(leg.mins);
    var routePair = fromLabel + ' \u2192 ' + toLabel;
    if (leg.scenicHillRail || (leg.railAvailable && state.planner.transport === 'rail')) {
      return routePair + ' \u00B7 ' + p.scenicRailBadge + ' / ~' + dur + ' (~' + leg.km + ' km)';
    }
    return routePair + ' \u00B7 ~' + dur + ' ' + p.roadBadge + ' (~' + leg.km + ' km)';
  }

  function getStartHubDisplayLabel(p) {
    if (!state.planner.startHub) {
      return p.notSelected || '—';
    }
    if (state.planner.startHub === 'other') {
      return state.planner.customStartHub.trim() || (p.otherOption || 'Other');
    }
    return (p.hubs && p.hubs[state.planner.startHub]) || 'Colombo';
  }

  function buildDetailedSchedule() {
    var p = state.locale.ui.planner;
    var stops = getSavedStopObjects();
    var startHubLabel = getStartHubDisplayLabel(p);
    var cursorDay = 1;
    var totalTransitMins = 0;

    var items = stops.map(function (stop, idx) {
      var nights = getStopNights(stop);
      var dayStart = cursorDay;
      var dayEnd = cursorDay + Math.max(0, nights - 1);
      cursorDay += nights;

      var dayRange = dayStart === dayEnd
        ? (p.dayPrefix + ' ' + dayStart)
        : (p.dayPrefix + ' ' + dayStart + '–' + dayEnd);

      var prevId = idx === 0 ? state.planner.startHub : stops[idx - 1].id;
      var prevLabel = idx === 0 ? startHubLabel : stops[idx - 1].name;
      var leg = typeof data.estimateRouteLeg === 'function'
        ? data.estimateRouteLeg(prevId, stop.id, state.planner.transport)
        : null;
      if (leg) totalTransitMins += leg.mins;

      return {
        idx: idx,
        stop: stop,
        nights: nights,
        dayRange: dayRange,
        leg: leg,
        legText: buildLegSummaryText(leg, prevLabel, stop.name, p),
        dining: getPreferredDining(stop)
      };
    });

    return {
      items: items,
      totalTransitMins: totalTransitMins
    };
  }

  function getMonsoonHighlightText(monthCode) {
    var levels = MONSOON_LEVELS[monthCode] || MONSOON_LEVELS.FEB;
    var zones = state.locale.ui.compass.zones;
    var optimal = Object.keys(levels).filter(function (z) { return levels[z] === 'optimal'; });
    var pick = optimal.length ? optimal : Object.keys(levels).filter(function (z) { return levels[z] === 'good'; });
    var names = pick.map(function (z) { return zones[z]; }).filter(Boolean);
    return names.length ? state.locale.ui.compass.legendOptimal + ': ' + names.join(' · ') : state.locale.months[monthCode].headline;
  }

  function isVillasStaySelected() {
    return state.planner.stayTier === 'boutique' || state.planner.stayTier === 'villas';
  }

  function getStayChoicesForStop(stopId) {
    var p = (state.locale && state.locale.ui && state.locale.ui.planner) || {};
    var vUi = (state.locale && state.locale.ui && state.locale.ui.villas) || {};
    if (isVillasStaySelected()) {
      var vg = typeof data.getVillasForDestination === 'function'
        ? data.getVillasForDestination(stopId)
        : { luxury: [], semiLuxury: [], budget: [] };
      var vTier = state.planner.villaTier || 'all';
      var vList = [];
      var pushV = function (arr, key, badge) {
        if (vTier !== 'all' && vTier !== key) return;
        (arr || []).forEach(function (v) { vList.push({ name: v.name, badge: badge, note: v.note }); });
      };
      pushV(vg.luxury, 'luxury', vUi.filterLuxury || 'Luxury');
      pushV(vg.semiLuxury, 'semiLuxury', vUi.filterSemi || 'Semi-Lux');
      pushV(vg.budget, 'budget', vUi.filterBudget || 'Budget');
      var suffix = vTier === 'luxury' ? ' (' + (vUi.filterLuxury || 'LUXURY') + ')' : (vTier === 'semiLuxury' ? ' (' + (vUi.filterSemi || 'SEMI-LUXURY') + ')' : (vTier === 'budget' ? ' (' + (vUi.filterBudget || 'BUDGET') + ')' : ''));
      return {
        isVillas: true,
        panelHead: (p.stayPickerVillasHead || 'SELECT VILLAS FOR YOUR CHOSEN PLACES') + suffix,
        stopHeadPrefix: p.stopVillasPrefix || 'VILLAS NEAR ',
        stopHeadSuffix: suffix,
        tapHint: p.stayPickerTapVilla || 'Tap a villa below',
        choices: vList
      };
    }

    var hg = typeof data.getHotelsForDestination === 'function'
      ? data.getHotelsForDestination(stopId)
      : { fiveStar: [], fourStar: [], threeStar: [] };
    var sFilter = state.planner.stayTier === 'hotels' ? state.planner.hotelStar : 'all';
    var hList = [];
    var pushH = function (arr, s) {
      if (sFilter !== 'all' && sFilter !== String(s)) return;
      (arr || []).forEach(function (h) { hList.push({ name: h.name, badge: s + '\u2605', note: h.note }); });
    };
    pushH(hg.fiveStar, 5);
    pushH(hg.fourStar, 4);
    pushH(hg.threeStar, 3);
    var hSuffix = sFilter !== 'all' ? ' (' + sFilter + '\u2605)' : '';
    return {
      isVillas: false,
      panelHead: (p.stayPickerHotelsHead || 'SELECT HOTELS FOR YOUR CHOSEN PLACES') + hSuffix,
      stopHeadPrefix: p.stopHotelsPrefix || 'HOTELS NEAR ',
      stopHeadSuffix: hSuffix,
      tapHint: p.stayPickerTapHotel || 'Tap a hotel below',
      choices: hList
    };
  }

  function getStayDisplayTitle(p) {
    if (!state.planner.stayTier) {
      return p.notSelected || '—';
    }
    if (state.planner.stayTier === 'other') {
      return state.planner.customStay.trim() || (p.otherOption || 'Other');
    }
    if (state.planner.stayTier === 'hotels') {
      var starLabel = state.planner.hotelStar === 'all' ? '3★–5★' : (state.planner.hotelStar + '★');
      return 'Hotels (' + starLabel + ')';
    }
    if (isVillasStaySelected()) {
      var vt = state.planner.villaTier || 'all';
      var vtLabel = vt === 'luxury' ? 'Luxury' : (vt === 'semiLuxury' ? 'Semi-Luxury' : (vt === 'budget' ? 'Budget' : 'Luxury–Budget'));
      return 'Villas (' + vtLabel + ')';
    }
    return (p.stays[state.planner.stayTier] || p.stays.boutique).title;
  }

  var FALLBACK_TRANSPORTS = {
    chauffeur: 'Private Sedan + Guide (1–2 Guests)',
    suv: 'Private SUV + Guide (2–3 Guests)',
    van: 'High-Roof Van + Guide (4–7 Guests)',
    coach: 'Mini-Coach + National Guide (8+ Guests)',
    rail: 'Private Vehicle + Guide + Hill Train'
  };

  function getTransportDisplayLabel(p) {
    if (!state.planner.transport) {
      return p.notSelected || '—';
    }
    if (state.planner.transport === 'other') {
      return state.planner.customTransport.trim() || (p.otherOption || 'Other');
    }
    return (p.transports && p.transports[state.planner.transport]) || FALLBACK_TRANSPORTS[state.planner.transport] || (p.transports && p.transports.chauffeur) || FALLBACK_TRANSPORTS.chauffeur;
  }

  function getEffectiveFoodPrefs(p) {
    var list = state.planner.foodPrefs.map(function (k) {
      return (p.foodStyles && p.foodStyles[k]) || k;
    });
    if (state.planner.foodOtherEnabled && state.planner.customFood.trim()) {
      list.push(state.planner.customFood.trim());
    }
    return list;
  }

  function getEffectiveInterests() {
    var list = state.planner.interests.slice();
    if (state.planner.interestOtherEnabled && state.planner.customInterest.trim()) {
      list.push(state.planner.customInterest.trim());
    }
    return list;
  }

  function buildSmartPackingList() {
    var stopIds = state.savedStopIds || [];
    var hasAny = function (list) {
      return stopIds.some(function (id) { return list.indexOf(id) !== -1; });
    };
    var items = [
      { id: 'passport-eta', label: 'Passport & Sri Lanka ETA / Visa confirmation', tag: 'Essential' },
      { id: 'adapter', label: 'Universal travel adapter (Type D / G / M)', tag: 'Essential' },
      { id: 'breathable', label: 'Lightweight breathable cotton or linen outfits', tag: 'Essential' },
      { id: 'walking-shoes', label: 'Comfortable walking shoes + insect repellent', tag: 'Essential' }
    ];
    if (hasAny(['ella', 'nuwara-eliya', 'horton-plains', 'sri-pada', 'riverston', 'ambewela', 'hakgala', 'ravana-ella', 'devon-ella', 'nonpareil'])) {
      items.push({ id: 'warm-layer', label: 'Warm fleece or light jacket for cool hill-country evenings', tag: 'Highlands' });
    }
    if (hasAny(['galle', 'unawatuna', 'mirissa', 'weligama', 'trinco-jaffna', 'nilaveli', 'arugam-bay', 'rekawa-turtle', 'panadura', 'thalpe', 'hiriketiya'])) {
      items.push({ id: 'beach-gear', label: 'Swimwear, reef-safe sunscreen, sunglasses & sun hat', tag: 'Coast' });
    }
    if (hasAny(['yala', 'udawalawe', 'kumana', 'sinharaja', 'kanneliya'])) {
      items.push({ id: 'safari-kit', label: 'Neutral-toned clothing (khaki/olive) & camera/binoculars', tag: 'Safari' });
    }
    if (hasAny(['kandy', 'sigiriya', 'anuradhapura', 'dambulla', 'matale', 'peradeniya'])) {
      items.push({ id: 'temple-attire', label: 'Modest temple attire (shoulders & knees covered) + socks', tag: 'Temples' });
    }
    if (['MAY', 'JUN', 'OCT', 'NOV'].indexOf(state.planner.month) !== -1) {
      items.push({ id: 'rain-shell', label: 'Compact rain jacket or poncho + waterproof phone pouch', tag: 'Weather' });
    }
    return items;
  }

  function loadPackingChecked() {
    try {
      var raw = JSON.parse(localStorage.getItem('serendib_packing_checked_v1') || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch (e) { return {}; }
  }

  function savePackingChecked(map) {
    try { localStorage.setItem('serendib_packing_checked_v1', JSON.stringify(map || {})); } catch (e) {}
  }

  function buildPackingChecklistHtml() {
    var items = buildSmartPackingList();
    var checked = loadPackingChecked();
    var doneCount = items.filter(function (it) { return Boolean(checked[it.id]); }).length;
    return '<div class="planner-packing-card" id="planner-packing-card">' +
      '<div class="planner-packing-card__head">' +
      '<div><span class="mono-label" style="color:var(--accent-tea); display:block;">SMART PACKING CHECKLIST</span>' +
      '<strong>Tailored to your route &amp; season</strong></div>' +
      '<span class="mono-label" style="color:var(--ink-muted);">' + doneCount + ' / ' + items.length + ' packed</span>' +
      '</div>' +
      '<div class="planner-packing-list">' +
      items.map(function (it) {
        var isChk = Boolean(checked[it.id]);
        return '<label class="planner-packing-item' + (isChk ? ' is-checked' : '') + '">' +
          '<input type="checkbox" data-pack-id="' + escapeHtml(it.id) + '"' + (isChk ? ' checked' : '') + ' />' +
          '<span>' + escapeHtml(it.label) + '</span>' +
          '<em class="planner-packing-tag">' + escapeHtml(it.tag) + '</em>' +
          '</label>';
      }).join('') +
      '</div></div>';
  }

  function renderPrintDossierHtml(opts) {
    if (!dom.printDossier) return;
    var p = state.locale.ui.planner;
    var nightsUnit = state.locale.ui.atlas.nightsUnit;
    var items = opts.items || [];
    var routeNames = items.map(function (it) { return it.name; }).join(' \u2192 ');
    var todayStr = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

    var daysHtml = items.length
      ? items.map(function (it, idx) {
          var imgHtml = it.image
            ? '<div class="pd-day-card__media"><img src="' + escapeHtml(it.image) + '" alt="' + escapeHtml(it.name) + '" /></div>'
            : '';
          return (
            '<article class="pd-day-card">' +
            imgHtml +
            '<div class="pd-day-card__body">' +
            '<div class="pd-day-card__top">' +
            '<div class="pd-day-card__title-wrap">' +
            '<span class="pd-day-badge">' + escapeHtml(it.dayRange || ('Day ' + (idx + 1))) + '</span>' +
            '<h3 class="pd-day-card__title">' + escapeHtml(it.name) + '</h3>' +
            '</div>' +
            '<span class="pd-nights-pill">' + escapeHtml(String(it.nights || 1) + nightsUnit) + '</span>' +
            '</div>' +
            (it.coords ? '<div class="pd-day-card__coords">' + escapeHtml(it.coords) + '</div>' : '') +
            '<div class="pd-day-card__rows">' +
            (it.legText ? '<div><strong>' + escapeHtml(p.transferLabel || 'Travel') + ':</strong> ' + escapeHtml(it.legText) + '</div>' : '') +
            (it.visit ? '<div><strong>' + escapeHtml(p.highlightLabel || 'Visit') + ':</strong> ' + escapeHtml(it.visit) + '</div>' : '') +
            (it.dining ? '<div><strong>' + escapeHtml(p.diningLabel || 'Table') + ':</strong> ' + escapeHtml(it.dining) + '</div>' : '') +
            '</div>' +
            '</div>' +
            '</article>'
          );
        }).join('')
      : '<p class="pd-empty">' + escapeHtml(p.summaryNoStops || 'No destinations selected yet.') + '</p>';

    var packingList = buildSmartPackingList();
    var packingPrintHtml = packingList.length
      ? '<section class="pd-packing"><div class="pd-route-bar__label" style="margin-bottom:6px;">SMART PACKING CHECKLIST</div><ul class="pd-packing-list">' +
        packingList.map(function (it) { return '<li>&#9744; ' + escapeHtml(it.label) + '</li>'; }).join('') +
        '</ul></section>'
      : '';

    dom.printDossier.innerHTML =
      '<div class="pd-page">' +
      '<header class="pd-header">' +
      '<div>' +
      '<div class="pd-kicker">SEYLOM TRAVELS &amp; TOURS \u00B7 \u0DC1\u0DCA\u200D\u0DBB\u0DD3 \u0DBD\u0D82\u0D9A\u0DCF</div>' +
      '<h1 class="pd-title">' + escapeHtml(opts.title || 'Sri Lanka Private Journey') + '</h1>' +
      '<p class="pd-subtitle">' + escapeHtml(opts.subtitle || 'Day-by-Day Travel Plan') + '</p>' +
      '</div>' +
      '<div class="pd-badge-box">' +
      (opts.refCode ? '<div class="pd-ref">' + escapeHtml(opts.refCode) + '</div>' : '') +
      '<div class="pd-date-stamp">' + escapeHtml(todayStr) + '</div>' +
      '</div>' +
      '</header>' +
      '<section class="pd-meta-grid">' +
      '<div><span>' + escapeHtml(p.startHubLabel || 'Starting From') + '</span><strong>' + escapeHtml(opts.originLine) + '</strong></div>' +
      '<div><span>' + escapeHtml(p.monthHeading || 'Season & Dates') + '</span><strong>' + escapeHtml(opts.timingLine) + '</strong></div>' +
      '<div><span>' + escapeHtml(p.summaryMetaTravelers || 'Guests') + ' &amp; ' + escapeHtml(p.summaryMetaNights || 'Nights') + '</span><strong>' + escapeHtml(opts.partyLine) + '</strong></div>' +
      '<div><span>' + escapeHtml(p.stayHeading || 'Stay') + ' \u00B7 ' + escapeHtml(p.transportHeading || 'Travel') + '</span><strong>' + escapeHtml(opts.styleLine) + '</strong></div>' +
      '</section>' +
      (routeNames
        ? '<div class="pd-route-bar"><span class="pd-route-bar__label">ROUTE</span><span class="pd-route-bar__stops">' + escapeHtml(routeNames) + '</span></div>'
        : '') +
      ((opts.foodLine || opts.interestsLine)
        ? '<div class="pd-tags-bar">' +
          (opts.foodLine ? '<span><strong>' + escapeHtml(p.foodHeading || 'Food') + ':</strong> ' + escapeHtml(opts.foodLine) + '</span>' : '') +
          (opts.interestsLine ? '<span><strong>' + escapeHtml(p.interestsHeading || 'Focus') + ':</strong> ' + escapeHtml(opts.interestsLine) + '</span>' : '') +
          '</div>'
        : '') +
      '<section class="pd-days">' + daysHtml + '</section>' +
      packingPrintHtml +
      '<footer class="pd-footer">' +
      '<span>Seylom Travels &amp; Tours \u00B7 travels@seylomlk.com</span>' +
      '<span>seylomlk.com</span>' +
      '</footer>' +
      '</div>';
  }

  function triggerPlannerPrint(refCode) {
    var p = state.locale.ui.planner;
    var m = state.locale.months[state.planner.month] || state.locale.months.FEB;
    var schedule = buildDetailedSchedule();
    var nights = getActivePlannerNights();
    var statusLabel = state.planner.status === 'in_island' ? p.statusInIsland : p.statusBefore;
    var hubLabel = getStartHubDisplayLabel(p);
    var dateSummary = state.planner.arrivalDate
      ? (state.planner.arrivalDate + (state.planner.departureDate ? ' \u2192 ' + state.planner.departureDate : ''))
      : (p.dateAny || 'Flexible');
    var transitStr = schedule.totalTransitMins ? (' \u00B7 ~' + formatDurationMins(schedule.totalTransitMins) + ' transit') : '';

    renderPrintDossierHtml({
      title: p.title || 'Your Sri Lanka Journey',
      subtitle: m.headline || 'Day-by-Day Travel Plan',
      refCode: refCode || '',
      originLine: statusLabel + ' \u00B7 ' + hubLabel,
      timingLine: m.fullName + ' (' + dateSummary + ')',
      partyLine: state.planner.travelers + ' ' + (p.summaryMetaTravelers || 'Guests') + ' \u00B7 ' + formatNights(nights) + transitStr,
      styleLine: getStayDisplayTitle(p) + ' \u00B7 ' + getTransportDisplayLabel(p),
      foodLine: getEffectiveFoodPrefs(p).join(', '),
      interestsLine: getEffectiveInterests().join(', '),
      items: schedule.items.map(function (entry) {
        return {
          dayRange: entry.dayRange,
          nights: entry.nights,
          name: entry.stop.name,
          image: entry.stop.image,
          coords: entry.stop.coords,
          legText: entry.legText,
          visit: entry.stop.highlights && entry.stop.highlights[0] ? entry.stop.highlights[0] : entry.stop.summary,
          dining: entry.dining ? (entry.dining.spot + ' \u2014 ' + entry.dining.detail) : ''
        };
      })
    });
    window.print();
  }

  function triggerSavedTripPrint(trip) {
    var p = state.locale.ui.planner;
    var m = state.locale.months[trip.month] || { fullName: trip.month || '', headline: '' };
    var all = getMergedDestinations(true);
    var destById = {};
    all.forEach(function (d) { destById[d.id] = d; });
    var hubLabel = trip.customStartHub || (p.hubs && p.hubs[trip.startHub]) || trip.startHub || 'Colombo';
    var dateSummary = trip.arrivalDate
      ? (trip.arrivalDate + (trip.departureDate ? ' \u2192 ' + trip.departureDate : ''))
      : (p.dateAny || 'Flexible');
    var scheduleList = Array.isArray(trip.daySchedule) && trip.daySchedule.length
      ? trip.daySchedule
      : (Array.isArray(trip.stops) ? trip.stops.map(function (id, idx) {
          var d = destById[id];
          return { stopId: id, name: d ? d.name : id, dayRange: 'Day ' + (idx + 1), nights: d ? d.idealNights : 2, dining: '' };
        }) : []);

    renderPrintDossierHtml({
      title: p.title || 'Your Sri Lanka Journey',
      subtitle: m.headline || 'Saved Travel Plan',
      refCode: trip.refCode || '',
      originLine: hubLabel,
      timingLine: (m.fullName || trip.month || '') + ' (' + dateSummary + ')',
      partyLine: (trip.travelers || 2) + ' ' + (p.summaryMetaTravelers || 'Guests') + ' \u00B7 ' + formatNights(trip.nights || 0),
      styleLine: (trip.stayDisplay || trip.stayTier || '') + ' \u00B7 ' + (trip.transportDisplay || trip.transport || ''),
      foodLine: Array.isArray(trip.foodPrefs) ? trip.foodPrefs.join(', ') : '',
      interestsLine: Array.isArray(trip.interests) ? trip.interests.join(', ') : '',
      items: scheduleList.map(function (d) {
        var meta = destById[d.stopId];
        return {
          dayRange: d.dayRange,
          nights: d.nights,
          name: d.name || (meta ? meta.name : d.stopId),
          image: meta ? meta.image : '',
          coords: meta ? meta.coords : '',
          legText: d.legText || '',
          visit: d.highlight || (meta && meta.highlights && meta.highlights[0]) || '',
          dining: d.dining || ''
        };
      })
    });
    window.print();
  }

  function buildBlueprintText(refCode) {
    var schedule = buildDetailedSchedule();
    var m = state.locale.months[state.planner.month] || state.locale.months.FEB;
    var p = state.locale.ui.planner;
    var nights = getActivePlannerNights();
    var stayTitle = getStayDisplayTitle(p);
    var transLabel = getTransportDisplayLabel(p);
    var statusLabel = state.planner.status === 'in_island' ? p.statusInIsland : p.statusBefore;
    var hubLabel = getStartHubDisplayLabel(p);
    var dateParts = [];
    if (state.planner.arrivalDate) dateParts.push(p.dateLabel + ': ' + state.planner.arrivalDate);
    if (state.planner.departureDate) dateParts.push(p.departureDateLabel + ': ' + state.planner.departureDate);

    var lines = [
      'SEYLOM SRI LANKA — DAY-BY-DAY TRIP PLAN' + (refCode ? ' (' + refCode + ')' : ''),
      statusLabel + ' · ' + p.startHubLabel + ': ' + hubLabel,
      'Month: ' + m.fullName + ' (' + m.headline + ')' + (dateParts.length ? ' · ' + dateParts.join(' · ') : ''),
      'Guests & Stay: ' + state.planner.travelers + ' ' + p.summaryMetaTravelers + ' · ' + p.summaryMetaNights + ': ' + formatNights(nights) + ' · ' + stayTitle,
      'Travel Mode: ' + transLabel + (schedule.totalTransitMins ? ' (Total transit ~' + formatDurationMins(schedule.totalTransitMins) + ')' : '')
    ];

    var foodList = getEffectiveFoodPrefs(p);
    if (foodList.length) {
      lines.push('Food Focus: ' + foodList.join(', '));
    }
    var interestList = getEffectiveInterests();
    if (interestList.length) {
      lines.push('Interests: ' + interestList.join(', '));
    }

    if (schedule.items.length) {
      lines.push('');
      schedule.items.forEach(function (entry) {
        lines.push(entry.dayRange + ' — ' + entry.stop.name + ' (' + entry.nights + state.locale.ui.atlas.nightsUnit + ')');
        if (entry.legText) lines.push('  • ' + p.transferLabel + ': ' + entry.legText);
        lines.push('  • ' + p.seeLabel + ': ' + entry.stop.highlights.slice(0, 2).join(' / ') + ' (' + entry.stop.daylightWindow + ')');
        lines.push('  • ' + p.eatLabel + ': ' + entry.dining.spot + ' — ' + entry.dining.detail);
      });
    }
    return lines.join('\n');
  }

  function isPlanPage() {
    return Boolean(document.body && document.body.classList.contains('plan-page'));
  }

  function openPlannerModal(startStep) {
    if (!isPlanPage() && !dom.plannerModal) {
      window.location.href = './plan';
      return;
    }
    state.planner.open = true;
    state.planner.confirmed = null;
    state.planner.step = startStep || 1;
    var arrivalMs = parseIsoDateUtc(state.planner.arrivalDate);
    if (arrivalMs !== null) {
      state.planner.month = MONTH_CODES[new Date(arrivalMs).getUTCMonth()];
    }

    if (dom.toast) {
      dom.toast.classList.remove('is-shown');
      clearTimeout(toastTimer);
    }

    if (dom.dossierSheet) {
      dom.dossierSheet.classList.remove('is-open');
      dom.dossierSheet.hidden = true;
    }
    if (dom.routeSheet) {
      dom.routeSheet.classList.remove('is-open');
      dom.routeSheet.hidden = true;
    }
    if (dom.backdrop) {
      dom.backdrop.classList.remove('is-open');
      dom.backdrop.hidden = true;
    }

    renderPlannerModal();
    if (!dom.plannerModal) return;
    dom.plannerModal.hidden = false;
    requestAnimationFrame(function () {
      dom.plannerModal.classList.add('is-open');
      if (!isPlanPage()) {
        document.body.classList.add('drawer-open');
      }
    });
  }

  function closePlannerModal() {
    if (isPlanPage()) return;
    if (!dom.plannerModal || dom.plannerModal.hidden) return;
    state.planner.open = false;
    dom.plannerModal.classList.remove('is-open');
    document.body.classList.remove('drawer-open');
    setTimeout(function () {
      if (!state.planner.open) {
        dom.plannerModal.hidden = true;
      }
    }, 280);
  }

  function setPlannerStep(step) {
    state.planner.confirmed = null;
    var nextStep = Math.min(3, Math.max(1, step));
    state.planner.step = nextStep;
    renderPlannerModal();
    var stage = document.getElementById('planner-stage');
    if (stage) stage.scrollTop = 0;
    if (isPlanPage()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  var GROUP_AFFINITY = {
    family: ['udawalawe', 'pinnawala', 'kandy', 'unawatuna', 'colombo', 'bentota', 'sigiriya'],
    couple: ['ella', 'galle', 'mirissa', 'tangalle', 'nuwara-eliya', 'sigiriya', 'hatton'],
    friends: ['ella', 'arugam-bay', 'yala', 'hiriketiya', 'weligama', 'sigiriya'],
    solo: ['ella', 'hiriketiya', 'sigiriya', 'galle', 'kandy', 'colombo']
  };

  function scoreDestinationForAnswers(dest, monthCode, nights, interestsText, groupType, stayTier) {
    var levels = MONSOON_LEVELS[monthCode] || MONSOON_LEVELS.FEB;
    var level = levels[dest.regionKey] || 'good';
    var score = level === 'optimal' ? 40 : (level === 'good' ? 24 : -15);
    var hay = [dest.regionKey, dest.badge, dest.summary, dest.name, (dest.highlights || []).join(' ')].join(' ').toLowerCase();

    if (interestsText) {
      if (/cultur|ancient|heritag|temple|city|history/.test(interestsText) && (dest.regionKey === 'cultural' || /fort|temple|rock|stupa|cave/.test(hay))) score += 22;
      if (/hill|tea|train|mountain|waterfall|highland/.test(interestsText) && (dest.regionKey === 'highlands' || /tea|ella|horton|train|waterfall/.test(hay))) score += 22;
      if (/beach|south|coast|surf|whale|ocean/.test(interestsText) && (dest.regionKey === 'south' || dest.regionKey === 'northeast' || /beach|bay|fort|turtle|coast/.test(hay))) score += 22;
      if (/wild|safari|leopard|elephant|nature|rainforest/.test(interestsText) && (dest.regionKey === 'wildlife' || /safari|leopard|elephant|rainforest|bird/.test(hay))) score += 22;
      if (/north|east|trinco|arugam|jaffna/.test(interestsText) && dest.regionKey === 'northeast') score += 22;
    }

    var gList = GROUP_AFFINITY[groupType] || [];
    if (gList.indexOf(dest.id) !== -1) score += 10;

    if (stayTier === 'teaSanctuary' && dest.regionKey === 'highlands') score += 12;
    if (dest.idealNights <= Math.max(2, nights)) score += 4;

    return { dest: dest, level: level, score: score };
  }

  function buildTailoredRouteSuggestion() {
    var all = getMergedDestinations();
    var monthCode = state.planner.month || state.activeMonth || 'FEB';
    var dateNights = getCalculatedDateNights();
    var targetNights = dateNights !== null && dateNights >= 1 ? dateNights : 7;
    var pace = state.planner.pace || 'balanced';
    var groupType = state.planner.groupType || 'couple';
    var baseStops = targetNights <= 3 ? 2 : (targetNights <= 6 ? 3 : (targetNights <= 10 ? 4 : 5));
    var targetStops = pace === 'relaxed' ? Math.max(2, baseStops - 1) : (pace === 'explorer' ? Math.min(6, baseStops + 1) : baseStops);
    var interestsText = (state.planner.interests || []).concat(state.planner.customInterest ? [state.planner.customInterest] : []).join(' ').toLowerCase();

    var ranked = all.map(function (d) {
      return scoreDestinationForAnswers(d, monthCode, targetNights, interestsText, groupType, state.planner.stayTier);
    }).sort(function (a, b) { return b.score - a.score; });

    var picked = [];
    var regionCounts = {};
    var pool = ranked.slice();
    while (picked.length < targetStops && pool.length) {
      var bestIdx = 0;
      var bestAdjusted = -999;
      for (var i = 0; i < pool.length; i++) {
        var rKey = pool[i].dest.regionKey;
        var diversityPenalty = (regionCounts[rKey] || 0) * 16;
        var adj = pool[i].score - diversityPenalty;
        if (adj > bestAdjusted) {
          bestAdjusted = adj;
          bestIdx = i;
        }
      }
      var chosen = pool.splice(bestIdx, 1)[0];
      picked.push(chosen.dest);
      regionCounts[chosen.dest.regionKey] = (regionCounts[chosen.dest.regionKey] || 0) + 1;
    }

    var orderedIds = sortIdsByRoute(picked.map(function (d) { return d.id; }));
    var nightsMap = {};
    picked.forEach(function (d) {
      nightsMap[d.id] = pace === 'relaxed' ? Math.min(4, d.idealNights + 1) : d.idealNights;
    });
    return {
      ids: orderedIds,
      nightsByStop: nightsMap,
      targetNights: targetNights,
      monthCode: monthCode
    };
  }

  function applyTailoredSuggestion(silent) {
    var sug = buildTailoredRouteSuggestion();
    if (!sug.ids.length) return;
    state.savedStopIds = sug.ids.slice();
    sug.ids.forEach(function (id) {
      state.planner.nightsByStop[id] = sug.nightsByStop[id];
    });
    state.planner.suggestedByAnswers = true;
    persistSavedStops();
    persistNights();
    syncRouteUI();
    if (!silent) {
      showToast('Updated route suggestions from your answers');
    }
  }

  function getSwapAlternatives(stopId) {
    var all = getMergedDestinations();
    var current = all.filter(function (d) { return d.id === stopId; })[0];
    var monthCode = state.planner.month || state.activeMonth || 'FEB';
    var dateNights = getCalculatedDateNights() || 7;
    var interestsText = (state.planner.interests || []).join(' ').toLowerCase();
    var candidates = all.filter(function (d) {
      return d.id !== stopId && state.savedStopIds.indexOf(d.id) === -1;
    }).map(function (d) {
      var scored = scoreDestinationForAnswers(d, monthCode, dateNights, interestsText, state.planner.groupType, state.planner.stayTier);
      if (current && d.regionKey === current.regionKey) scored.score += 12;
      return scored;
    }).sort(function (a, b) { return b.score - a.score; });
    return candidates.slice(0, 2).map(function (c) { return c.dest; });
  }

  function swapStopInRoute(fromId, toId) {
    var idx = state.savedStopIds.indexOf(fromId);
    if (idx === -1 || state.savedStopIds.indexOf(toId) !== -1) return;
    var next = state.savedStopIds.slice();
    next[idx] = toId;
    state.savedStopIds = next;
    if (state.planner.hotelByStop[fromId]) delete state.planner.hotelByStop[fromId];
    persistSavedStops();
    syncRouteUI();
    renderPlannerModal();
    var all = getMergedDestinations();
    var dest = all.filter(function (d) { return d.id === toId; })[0];
    if (dest) showToast('Swapped to ' + dest.name);
  }

  function getDateSuggestedDestinations(monthCode, nights) {
    var all = getMergedDestinations();
    var levels = MONSOON_LEVELS[monthCode] || MONSOON_LEVELS.FEB;
    var scored = all.map(function (dest) {
      var level = levels[dest.regionKey] || 'good';
      var weatherScore = level === 'optimal' ? 30 : (level === 'good' ? 18 : 2);
      var fitBonus = dest.idealNights <= nights ? 8 : 0;
      var leg = typeof data.estimateRouteLeg === 'function' && state.planner.startHub !== 'other'
        ? data.estimateRouteLeg(state.planner.startHub, dest.id, state.planner.transport)
        : null;
      var distBonus = 0;
      if (leg) {
        distBonus = nights <= 3 ? Math.max(0, 12 - Math.round(leg.km / 25)) : Math.max(0, 6 - Math.round(leg.km / 60));
      }
      return {
        dest: dest,
        level: level,
        score: weatherScore + fitBonus + distBonus
      };
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, 4);
  }

  function renderDateSuggestions(dateNights) {
    if (!dom.plannerDateSuggestions) return;
    if (dateNights === null || dateNights < 1 || !state.planner.arrivalDate || !state.planner.departureDate) {
      dom.plannerDateSuggestions.hidden = true;
      dom.plannerDateSuggestions.innerHTML = '';
      return;
    }
    var mObj = state.locale.months[state.planner.month] || state.locale.months.FEB;
    var t = state.locale.ui.atlas;
    var compass = state.locale.ui.compass;
    var suggestions = getDateSuggestedDestinations(state.planner.month, dateNights);
    if (!suggestions.length) {
      dom.plannerDateSuggestions.hidden = true;
      return;
    }

    var pUi = state.locale.ui.planner || {};
    var dsKicker = (pUi.dateSuggestKicker || 'SUGGESTED FOR {nights} {nightsLabel} · {month}')
      .replace('{nights}', String(dateNights))
      .replace('{nightsLabel}', (state.locale.ui.routeSheet.nightsLabel || 'NIGHTS').toUpperCase())
      .replace('{month}', mObj.fullName.toUpperCase());
    dom.plannerDateSuggestions.hidden = false;
    dom.plannerDateSuggestions.innerHTML =
      '<div class="date-suggest-head">' +
      '<div>' +
      '<span class="mono-label" style="color:var(--accent-terracotta); display:block;">' + escapeHtml(dsKicker) + '</span>' +
      '<p class="date-suggest-sub">' + escapeHtml(pUi.dateSuggestSub || 'Best weather & fit for your dates — tap + Add to choose any place.') + '</p>' +
      '</div></div>' +
      '<div class="date-suggest-grid">' +
      suggestions.map(function (item) {
        var d = item.dest;
        var saved = state.savedStopIds.indexOf(d.id) !== -1;
        var weatherLabel = item.level === 'optimal'
          ? (compass.legendOptimal || 'Optimal')
          : (item.level === 'good' ? (compass.legendGood || 'Good') : (compass.legendCaution || 'Caution'));
        return (
          '<div class="date-suggest-card">' +
          '<div class="date-suggest-card__main">' +
          '<img src="' + escapeHtml(d.image) + '" alt="' + escapeHtml(d.name) + '" />' +
          '<div style="min-width:0;">' +
          '<div class="date-suggest-card__meta">' +
          '<span class="date-suggest-pill date-suggest-pill--' + escapeHtml(item.level) + '">' + escapeHtml(weatherLabel) + '</span>' +
          '<span class="mono-label" style="color:var(--ink-muted);">' + escapeHtml(String(d.idealNights)) + escapeHtml(t.nightsUnit) + '</span>' +
          '</div>' +
          '<div class="date-suggest-card__title">' + escapeHtml(d.name) + '</div>' +
          '<div class="date-suggest-card__region">' + escapeHtml(d.region) + '</div>' +
          '</div></div>' +
          '<div class="date-suggest-card__actions">' +
          '<button type="button" class="date-suggest-view" data-suggest-view="' + escapeHtml(d.id) + '">' + escapeHtml(t.dossierBtn || 'View') + ' &rarr;</button>' +
          '<button type="button" class="add-stop-btn ' + (saved ? 'is-saved' : '') + '" data-suggest-add="' + escapeHtml(d.id) + '" aria-pressed="' + saved + '">' +
          escapeHtml(saved ? t.savedStop : t.addStop) + '</button>' +
          '</div></div>'
        );
      }).join('') +
      '</div>';

    dom.plannerDateSuggestions.querySelectorAll('[data-suggest-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openDossierSheet(btn.dataset.suggestView);
      });
    });
    dom.plannerDateSuggestions.querySelectorAll('[data-suggest-add]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleSavedStop(btn.dataset.suggestAdd);
        renderPlannerModal();
      });
    });
  }

  function renderPlannerStep1(p, r, stops, recNights) {
    renderReadyTrips();

    if (dom.plannerStatusPills) {
      var statuses = [
        { id: 'before', label: p.statusBefore },
        { id: 'in_island', label: p.statusInIsland }
      ];
      dom.plannerStatusPills.innerHTML = statuses.map(function (st) {
        var active = state.planner.status === st.id;
        return '<button type="button" class="status-pill ' + (active ? 'is-active' : '') + '" data-pln-status="' + st.id + '" aria-pressed="' + active + '">' + st.label + '</button>';
      }).join('');
      dom.plannerStatusPills.querySelectorAll('[data-pln-status]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.planner.status = btn.dataset.plnStatus;
          if (state.planner.status === 'in_island' && state.planner.startHub === 'cmbAirport') {
            state.planner.startHub = 'colombo';
          } else if (state.planner.status === 'before' && state.planner.startHub === 'colombo') {
            state.planner.startHub = 'cmbAirport';
          }
          renderPlannerModal();
        });
      });
    }

    if (dom.plannerHubPills && p.hubs) {
      var hubKeys = (data.START_HUBS || []).map(function (h) { return h.id; }).concat(['other']);
      dom.plannerHubPills.innerHTML = hubKeys.map(function (hubId) {
        var active = state.planner.startHub === hubId;
        var label = hubId === 'other' ? (p.otherOption || 'Other') : (p.hubs[hubId] || hubId);
        return '<button type="button" class="hub-pill ' + (active ? 'is-active' : '') + '" data-pln-hub="' + hubId + '" aria-pressed="' + active + '">' + escapeHtml(label) + '</button>';
      }).join('');
      if (dom.plannerHubOtherWrap && dom.plannerHubOtherInput) {
        dom.plannerHubOtherWrap.hidden = state.planner.startHub !== 'other';
        dom.plannerHubOtherInput.value = state.planner.customStartHub || '';
      }
      dom.plannerHubPills.querySelectorAll('[data-pln-hub]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.planner.startHub = btn.dataset.plnHub;
          renderPlannerModal();
          if (state.planner.startHub === 'other' && dom.plannerHubOtherInput) {
            dom.plannerHubOtherInput.focus();
          }
        });
      });
    }

    dom.plannerMonsoonFit.textContent = getMonsoonHighlightText(state.planner.month);
    dom.plannerMonthPills.innerHTML = MONTH_CODES.map(function (code) {
      var active = code === state.planner.month;
      return '<button type="button" class="planner-month-chip ' + (active ? 'is-active' : '') + '" data-pln-month="' + code + '">' +
        state.locale.months[code].short + '</button>';
    }).join('');
    dom.plannerMonthPills.querySelectorAll('[data-pln-month]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        state.planner.month = btn.dataset.plnMonth;
        var pickedMs = parseIsoDateUtc(state.planner.arrivalDate);
        if (pickedMs !== null && MONTH_CODES[new Date(pickedMs).getUTCMonth()] !== state.planner.month) {
          state.planner.arrivalDate = '';
          state.planner.departureDate = '';
        }
        setActiveMonth(state.planner.month);
        renderPlannerModal();
      });
    });

    dom.plannerTravelersVal.textContent = String(state.planner.travelers);
    var dateNights = getCalculatedDateNights();
    if (dom.plannerNightsHint) {
      if (dateNights !== null) {
        dom.plannerNightsHint.textContent = dateNights + ' ' + r.nightsLabel;
      } else {
        dom.plannerNightsHint.textContent = stops.length ? p.nightsAutoHint.replace('{nights}', String(recNights)) : '';
      }
    }

    var todayIso = getLocalIsoDate();
    if (dom.plannerDateInput) {
      dom.plannerDateInput.value = formatCalDisplay(state.planner.arrivalDate);
    }
    if (dom.plannerDepartureInput) {
      dom.plannerDepartureInput.value = formatCalDisplay(state.planner.departureDate);
    }
    renderDateSuggestions(dateNights);

    var stayOrder = ['hotels', 'boutique', 'teaSanctuary', 'honest', 'other'];
    dom.plannerStayGrid.innerHTML = stayOrder.map(function (key) {
      var item = key === 'other'
        ? { title: p.otherOption || 'Other', sub: p.otherStaySub || 'Type your custom stay preference' }
        : (key === 'hotels'
          ? (p.stays.hotels || { title: 'Hotels (3\u2605 / 4\u2605 / 5\u2605)', sub: '3, 4 & 5-star hotels near each place' })
          : p.stays[key]);
      var active = state.planner.stayTier === key;
      return (
        '<button type="button" class="stay-card ' + (active ? 'is-active' : '') + '" data-pln-stay="' + key + '" aria-pressed="' + active + '">' +
        '<span class="stay-card__title">' + escapeHtml(item.title) + '</span>' +
        '<span class="stay-card__sub">' + escapeHtml(item.sub) + '</span>' +
        '</button>'
      );
    }).join('');
    if (dom.plannerHotelStarWrap && dom.plannerHotelStarPills) {
      dom.plannerHotelStarWrap.hidden = state.planner.stayTier !== 'hotels';
      if (state.planner.stayTier === 'hotels') {
        var starOpts = [
          { id: 'all', label: p.starAll || 'All (3\u2605\u20135\u2605)' },
          { id: '5', label: p.star5 || '\u2605 5-Star' },
          { id: '4', label: p.star4 || '\u2605 4-Star' },
          { id: '3', label: p.star3 || '\u2605 3-Star' }
        ];
        dom.plannerHotelStarPills.innerHTML = starOpts.map(function (opt) {
          var isAct = state.planner.hotelStar === opt.id;
          return '<button type="button" class="hub-pill ' + (isAct ? 'is-active' : '') + '" data-pln-hotel-star="' + opt.id + '" aria-pressed="' + isAct + '">' + opt.label + '</button>';
        }).join('');
        dom.plannerHotelStarPills.querySelectorAll('[data-pln-hotel-star]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            state.planner.hotelStar = btn.dataset.plnHotelStar;
            renderPlannerModal();
          });
        });
      }
    }
    if (dom.plannerVillaTierWrap && dom.plannerVillaTierPills) {
      var showVillasTier = isVillasStaySelected();
      dom.plannerVillaTierWrap.hidden = !showVillasTier;
      if (showVillasTier) {
        var villaOpts = [
          { id: 'all', label: p.villaAll || 'All Villas' },
          { id: 'luxury', label: p.villaLuxury || '\u2605 Luxury' },
          { id: 'semiLuxury', label: p.villaSemi || '\u2605 Semi-Luxury' },
          { id: 'budget', label: p.villaBudget || '\u2605 Budget' }
        ];
        dom.plannerVillaTierPills.innerHTML = villaOpts.map(function (opt) {
          var isAct = (state.planner.villaTier || 'all') === opt.id;
          return '<button type="button" class="hub-pill ' + (isAct ? 'is-active' : '') + '" data-pln-villa-tier="' + opt.id + '" aria-pressed="' + isAct + '">' + opt.label + '</button>';
        }).join('');
        dom.plannerVillaTierPills.querySelectorAll('[data-pln-villa-tier]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            state.planner.villaTier = btn.dataset.plnVillaTier;
            renderPlannerModal();
          });
        });
      }
    }
    if (dom.plannerStayOtherWrap && dom.plannerStayOtherInput) {
      dom.plannerStayOtherWrap.hidden = state.planner.stayTier !== 'other';
      dom.plannerStayOtherInput.value = state.planner.customStay || '';
    }
    dom.plannerStayGrid.querySelectorAll('[data-pln-stay]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var wasVillas = isVillasStaySelected();
        state.planner.stayTier = btn.dataset.plnStay;
        if (wasVillas !== isVillasStaySelected()) {
          state.planner.hotelByStop = {};
        }
        renderPlannerModal();
        if (state.planner.stayTier === 'other' && dom.plannerStayOtherInput) {
          dom.plannerStayOtherInput.focus();
        }
      });
    });

    var transportOrder = ['chauffeur', 'suv', 'van', 'coach', 'rail', 'other'];
    dom.plannerTransportPills.innerHTML = transportOrder.map(function (key) {
      var active = state.planner.transport === key;
      var label = key === 'other'
        ? (p.otherOption || 'Other')
        : ((p.transports && p.transports[key]) || FALLBACK_TRANSPORTS[key] || key);
      return '<button type="button" class="transport-pill ' + (active ? 'is-active' : '') + '" data-pln-transport="' + key + '">' +
        escapeHtml(label) + '</button>';
    }).join('');
    if (dom.plannerTransportOtherWrap && dom.plannerTransportOtherInput) {
      dom.plannerTransportOtherWrap.hidden = state.planner.transport !== 'other';
      dom.plannerTransportOtherInput.value = state.planner.customTransport || '';
    }
    dom.plannerTransportPills.querySelectorAll('[data-pln-transport]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.planner.transport = btn.dataset.plnTransport;
        renderPlannerModal();
        if (state.planner.transport === 'other' && dom.plannerTransportOtherInput) {
          dom.plannerTransportOtherInput.focus();
        }
      });
    });

    if (dom.plannerFoodTags && p.foodStyles) {
      var foodKeys = Object.keys(p.foodStyles);
      var foodHtml = foodKeys.map(function (fk) {
        var picked = state.planner.foodPrefs.indexOf(fk) !== -1;
        return '<button type="button" class="quick-tag-chip ' + (picked ? 'is-picked' : '') + '" data-pln-food="' + fk + '">' +
          (picked ? '&#10003; ' : '+ ') + escapeHtml(p.foodStyles[fk]) + '</button>';
      }).join('');
      foodHtml += '<button type="button" class="quick-tag-chip ' + (state.planner.foodOtherEnabled ? 'is-picked' : '') + '" data-pln-food-other="1">' +
        (state.planner.foodOtherEnabled ? '&#10003; ' : '+ ') + escapeHtml(p.otherOption || 'Other') + '</button>';
      dom.plannerFoodTags.innerHTML = foodHtml;

      if (dom.plannerFoodOtherWrap && dom.plannerFoodOtherInput) {
        dom.plannerFoodOtherWrap.hidden = !state.planner.foodOtherEnabled;
        dom.plannerFoodOtherInput.value = state.planner.customFood || '';
      }
      dom.plannerFoodTags.querySelectorAll('[data-pln-food]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var fk = btn.dataset.plnFood;
          var idx = state.planner.foodPrefs.indexOf(fk);
          if (idx !== -1) state.planner.foodPrefs.splice(idx, 1);
          else state.planner.foodPrefs.push(fk);
          renderPlannerModal();
        });
      });
      var foodOtherBtn = dom.plannerFoodTags.querySelector('[data-pln-food-other]');
      if (foodOtherBtn) {
        foodOtherBtn.addEventListener('click', function () {
          state.planner.foodOtherEnabled = !state.planner.foodOtherEnabled;
          renderPlannerModal();
          if (state.planner.foodOtherEnabled && dom.plannerFoodOtherInput) {
            dom.plannerFoodOtherInput.focus();
          }
        });
      }
    }

    var focusOpts = state.locale.ui.finder.focusOptions;
    var focusKeys = Object.keys(focusOpts).filter(function (k) { return k !== 'all'; });
    var intHtml = focusKeys.map(function (k) {
      var label = focusOpts[k];
      var picked = state.planner.interests.indexOf(label) !== -1;
      return '<button type="button" class="quick-tag-chip ' + (picked ? 'is-picked' : '') + '" data-pln-interest="' + escapeHtml(label) + '">' +
        (picked ? '&#10003; ' : '+ ') + escapeHtml(label) + '</button>';
    }).join('');
    intHtml += '<button type="button" class="quick-tag-chip ' + (state.planner.interestOtherEnabled ? 'is-picked' : '') + '" data-pln-interest-other="1">' +
      (state.planner.interestOtherEnabled ? '&#10003; ' : '+ ') + escapeHtml(p.otherOption || 'Other') + '</button>';
    dom.plannerInterestTags.innerHTML = intHtml;

    if (dom.plannerInterestOtherWrap && dom.plannerInterestOtherInput) {
      dom.plannerInterestOtherWrap.hidden = !state.planner.interestOtherEnabled;
      dom.plannerInterestOtherInput.value = state.planner.customInterest || '';
    }
    dom.plannerInterestTags.querySelectorAll('[data-pln-interest]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tag = btn.dataset.plnInterest;
        var idx = state.planner.interests.indexOf(tag);
        if (idx !== -1) state.planner.interests.splice(idx, 1);
        else state.planner.interests.push(tag);
        renderPlannerModal();
      });
    });
    var intOtherBtn = dom.plannerInterestTags.querySelector('[data-pln-interest-other]');
    if (intOtherBtn) {
      intOtherBtn.addEventListener('click', function () {
        state.planner.interestOtherEnabled = !state.planner.interestOtherEnabled;
        renderPlannerModal();
        if (state.planner.interestOtherEnabled && dom.plannerInterestOtherInput) {
          dom.plannerInterestOtherInput.focus();
        }
      });
    }

    if (dom.plannerPacePills) {
      var paceOpts = [
        { id: 'relaxed', label: p.paceRelaxed || 'Relaxed (Slow mornings)' },
        { id: 'balanced', label: p.paceBalanced || 'Balanced (Mix of sights & rest)' },
        { id: 'explorer', label: p.paceExplorer || 'Explorer (See more places)' }
      ];
      dom.plannerPacePills.innerHTML = paceOpts.map(function (opt) {
        var active = state.planner.pace === opt.id;
        return '<button type="button" class="status-pill ' + (active ? 'is-active' : '') + '" data-pln-pace="' + opt.id + '" aria-pressed="' + active + '">' + escapeHtml(opt.label) + '</button>';
      }).join('');
      dom.plannerPacePills.querySelectorAll('[data-pln-pace]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.planner.pace = btn.dataset.plnPace;
          renderPlannerModal();
        });
      });
    }

    if (dom.plannerGroupPills) {
      var groupOpts = [
        { id: 'couple', label: p.groupCouple || 'Couple' },
        { id: 'family', label: p.groupFamily || 'Family' },
        { id: 'friends', label: p.groupFriends || 'Friends' },
        { id: 'solo', label: p.groupSolo || 'Solo' }
      ];
      dom.plannerGroupPills.innerHTML = groupOpts.map(function (opt) {
        var active = state.planner.groupType === opt.id;
        return '<button type="button" class="hub-pill ' + (active ? 'is-active' : '') + '" data-pln-group="' + opt.id + '" aria-pressed="' + active + '">' + escapeHtml(opt.label) + '</button>';
      }).join('');
      dom.plannerGroupPills.querySelectorAll('[data-pln-group]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.planner.groupType = btn.dataset.plnGroup;
          renderPlannerModal();
        });
      });
    }
  }

  /* Planner step 2: "add places" grid with search and a short first view. */
  var PLANNER_DEST_PREVIEW = 12;

  function plannerDestMatches(dest, query) {
    if (!query) return true;
    var hay = [dest.name, dest.region, dest.regionKey, dest.tagline, dest.imageAlt]
      .filter(Boolean).join(' ').toLowerCase();
    return query.split(/\s+/).every(function (word) { return hay.indexOf(word) !== -1; });
  }

  // After the route above the grid grows or shrinks, put the tapped card back
  // where the finger was so the list does not jump.
  function keepPlannerCardInView(stopId, beforeTop) {
    if (!dom.plannerDestGrid || typeof beforeTop !== 'number') return;
    var el = dom.plannerDestGrid.querySelector('[data-pln-stop="' + stopId + '"]');
    if (!el) return;
    var delta = el.getBoundingClientRect().top - beforeTop;
    if (Math.abs(delta) < 2) return;
    var stage = document.getElementById('planner-stage');
    if (stage && stage.scrollHeight > stage.clientHeight + 1 && window.getComputedStyle(stage).overflowY !== 'visible') {
      stage.scrollBy({ top: delta, behavior: 'instant' });
    } else {
      window.scrollBy({ top: delta, behavior: 'instant' });
    }
  }

  function renderPlannerDestGrid(p) {
    if (!dom.plannerDestGrid) return;
    var budget = getNightsBudget();
    var budgetEl = document.getElementById('planner-nights-budget');
    if (!budgetEl && dom.plannerDestGrid.parentNode) {
      budgetEl = document.createElement('div');
      budgetEl.id = 'planner-nights-budget';
      dom.plannerDestGrid.parentNode.insertBefore(budgetEl, dom.plannerDestGrid);
    }
    if (budgetEl) {
      var budgetHtml = buildNightsBudgetHtml(budget);
      budgetEl.innerHTML = budgetHtml;
      budgetEl.hidden = !budgetHtml;
    }

    var nightsUnit = state.locale.ui.atlas.nightsUnit;
    var query = String(state.planner.destQuery || '').trim().toLowerCase();
    var filteredDest = getMergedDestinations().filter(function (d) {
      return (state.planner.modalRegion === 'all' || d.regionKey === state.planner.modalRegion) &&
        plannerDestMatches(d, query);
    });
    var limited = !query && !state.planner.destExpanded && filteredDest.length > PLANNER_DEST_PREVIEW;
    var shown = limited ? filteredDest.slice(0, PLANNER_DEST_PREVIEW) : filteredDest;

    var html = shown.map(function (dest) {
      var selected = state.savedStopIds.indexOf(dest.id) !== -1;
      var locked = !selected && budget.isFull;
      return (
        '<button type="button" class="planner-dest-card ' + (selected ? 'is-selected' : '') + (locked ? ' is-locked' : '') + '" data-pln-stop="' + dest.id + '" aria-pressed="' + selected + '"' + (locked ? ' disabled aria-disabled="true"' : '') + '>' +
        '<div class="planner-dest-card__thumb">' +
        '<img src="' + dest.image + '" alt="' + dest.imageAlt + '" loading="lazy" decoding="async" />' +
        '<span class="planner-dest-card__check" aria-hidden="true">' + (selected ? '&#10003;' : (locked ? '&ndash;' : '+')) + '</span>' +
        '</div>' +
        '<div class="planner-dest-card__info">' +
        '<div class="planner-dest-card__meta"><span>' + dest.number + ' · ' + dest.region + '</span><span>' + getStopNights(dest) + nightsUnit + (dest.pricePerNightUsd ? ' · ' + escapeHtml(formatGuideUsd(dest.pricePerNightUsd)) + '/nt' : '') + '</span></div>' +
        '<span class="planner-dest-card__name">' + dest.name + '</span>' +
        '</div></button>'
      );
    }).join('');

    if (!filteredDest.length) {
      html = '<p class="planner-dest-empty">' + escapeHtml(p.searchNoResults || 'No places match your search. Try another name or clear the filter.') + '</p>';
    }
    if (limited) {
      html += '<button type="button" class="planner-dest-more" data-pln-dest-more="1">' +
        escapeHtml((p.showAllPlaces || 'Show all {count} places').replace('{count}', String(filteredDest.length))) +
        ' &darr;</button>';
    }
    dom.plannerDestGrid.innerHTML = html;

    dom.plannerDestGrid.querySelectorAll('[data-pln-stop]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var stopId = btn.dataset.plnStop;
        var beforeTop = btn.getBoundingClientRect().top;
        toggleSavedStop(stopId);
        renderPlannerModal();
        keepPlannerCardInView(stopId, beforeTop);
      });
    });
    var moreBtn = dom.plannerDestGrid.querySelector('[data-pln-dest-more]');
    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        state.planner.destExpanded = true;
        renderPlannerDestGrid(state.locale.ui.planner);
      });
    }
  }

  function renderPlannerStep2(p, stops, schedule) {
    var nightsUnit = state.locale.ui.atlas.nightsUnit;
    if (dom.plannerSuggestionBanner) {
      var mObj = state.locale.months[state.planner.month] || state.locale.months.FEB;
      var paceLabel = state.planner.pace === 'relaxed'
        ? (p.paceShortRelaxed || p.paceRelaxed || 'Relaxed pace')
        : (state.planner.pace === 'explorer' ? (p.paceShortExplorer || p.paceExplorer || 'Explorer pace') : (p.paceShortBalanced || p.paceBalanced || 'Balanced pace'));
      var gMap = { couple: p.groupCouple || 'Couple', family: p.groupFamily || 'Family', friends: p.groupFriends || 'Friends', solo: p.groupSolo || 'Solo' };
      var groupLabel = gMap[state.planner.groupType || 'couple'] || 'Couple';
      var interestsSummary = (state.planner.interests && state.planner.interests.length)
        ? state.planner.interests.slice(0, 3).join(', ')
        : (p.suggestDefaultInterests || 'Best seasonal highlights');
      dom.plannerSuggestionBanner.hidden = false;
      dom.plannerSuggestionBanner.innerHTML =
        '<div class="planner-suggest-banner__copy">' +
        '<span class="mono-label" style="color:var(--accent-terracotta); display:block;">' + escapeHtml(p.suggestKicker || 'TAILORED TO YOUR ANSWERS') + '</span>' +
        '<strong>' + escapeHtml(mObj.fullName) + ' · ' + escapeHtml(paceLabel) + ' · ' + escapeHtml(groupLabel) + ' · ' + escapeHtml(interestsSummary) + '</strong>' +
        '<p>' + escapeHtml(p.suggestSub || 'Swap any stop below, adjust nights, remove places, or tap + in the destination grid to add more.') + '</p>' +
        '</div>' +
        '<div class="planner-suggest-banner__actions">' +
        '<button type="button" class="btn btn--outline" id="pln-regen-suggest">' + escapeHtml(p.refreshSuggestBtn || '↻ Refresh Suggestions') + '</button>' +
        '<button type="button" class="btn btn--primary" id="pln-jump-add-stops">' + escapeHtml(p.addPlacesBtn || '+ Add Places') + '</button>' +
        '</div>';
      var regenBtn = document.getElementById('pln-regen-suggest');
      if (regenBtn) {
        regenBtn.addEventListener('click', function () {
          applyTailoredSuggestion(false);
          renderPlannerModal();
        });
      }
      var jumpAddBtn = document.getElementById('pln-jump-add-stops');
      if (jumpAddBtn && dom.plannerDestGrid) {
        jumpAddBtn.addEventListener('click', function () {
          var addBlock = document.getElementById('planner-add-places') || dom.plannerDestGrid;
          addBlock.scrollIntoView({ behavior: 'smooth', block: 'start' });
          var search = document.getElementById('planner-dest-search');
          if (search && window.matchMedia('(hover: hover)').matches) {
            setTimeout(function () { search.focus({ preventScroll: true }); }, 400);
          }
        });
      }
    }
    dom.plannerDestHeading.textContent = p.destinationsHeading.replace('{count}', String(stops.length));
    var presetKeys = Object.keys(state.locale.itineraries);
    dom.plannerPresets.innerHTML = presetKeys.map(function (key) {
      var rt = state.locale.itineraries[key];
      return '<button type="button" class="planner-preset-btn" data-pln-preset="' + key + '">' + rt.duration + ' · ' + rt.title + '</button>';
    }).join('') + (stops.length ? '<button type="button" class="planner-preset-btn" data-pln-clear="1">' + p.clearStops + '</button>' : '');

    dom.plannerPresets.querySelectorAll('[data-pln-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyItineraryPreset(btn.dataset.plnPreset);
        syncRouteUI();
        renderPlannerModal();
      });
    });
    var clearBtn = dom.plannerPresets.querySelector('[data-pln-clear]');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        state.savedStopIds = [];
        persistSavedStops();
        syncRouteUI();
        renderPlannerModal();
      });
    }

    if (dom.plannerDestFilters) {
      var filters = state.locale.ui.atlas.filters;
      var regionKeys = Object.keys(filters);
      dom.plannerDestFilters.innerHTML = regionKeys.map(function (rk) {
        var active = state.planner.modalRegion === rk;
        return '<button type="button" class="planner-filter-chip ' + (active ? 'is-active' : '') + '" data-pln-filter="' + rk + '">' +
          filters[rk] + '</button>';
      }).join('');
      dom.plannerDestFilters.querySelectorAll('[data-pln-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.planner.modalRegion = btn.dataset.plnFilter;
          renderPlannerModal();
        });
      });
    }

    // The per-stop hotel picker lives inside each route card below, so the old
    // duplicate "Recommended hotels for your stops" panel is gone.
    if (dom.plannerStopHotels) {
      dom.plannerStopHotels.hidden = true;
      dom.plannerStopHotels.innerHTML = '';
    }

    var destSearch = document.getElementById('planner-dest-search');
    if (destSearch) {
      if (destSearch.value !== (state.planner.destQuery || '')) {
        destSearch.value = state.planner.destQuery || '';
      }
      if (!destSearch.dataset.bound) {
        destSearch.dataset.bound = '1';
        destSearch.addEventListener('input', function () {
          state.planner.destQuery = destSearch.value;
          renderPlannerDestGrid(state.locale.ui.planner);
        });
      }
    }

    renderPlannerDestGrid(p);

    if (dom.plannerRouteBuilder && dom.plannerRouteCards) {
      dom.plannerRouteBuilder.hidden = !schedule.items.length;
      dom.plannerRouteCards.innerHTML = buildNightsNoticeHtml() + schedule.items.map(function (entry, idx) {
        var totalStops = schedule.items.length;
        var stopStayMeta = getStayChoicesForStop(entry.stop.id);
        var hotelChoices = stopStayMeta.choices;
        var pickedHotel = state.planner.hotelByStop[entry.stop.id] || '';
        var pickedUrls = pickedHotel ? getHotelMapUrls(pickedHotel, entry.stop) : null;
        var hotelPickerHtml = hotelChoices.length
          ? '<div class="stop-hotel-picker">' +
            '<div class="stop-hotel-picker__head">' +
            '<span class="mono-label" style="color:var(--accent-tea);">' + escapeHtml(stopStayMeta.stopHeadPrefix + entry.stop.name.toUpperCase() + stopStayMeta.stopHeadSuffix) + '</span>' +
            (pickedHotel ? '<span class="stop-hotel-picker__picked">\u2713 ' + escapeHtml(pickedHotel) + '</span>' : '') +
            '</div>' +
            '<div class="stop-hotel-chips">' +
            hotelChoices.map(function (hc) {
              var isSel = pickedHotel === hc.name;
              return '<button type="button" class="stop-hotel-chip ' + (isSel ? 'is-picked' : '') + '" data-stop-hotel-id="' + escapeHtml(entry.stop.id) + '" data-stop-hotel-name="' + escapeHtml(hc.name) + '" title="' + escapeHtml(hc.note) + '">' +
                '<span class="stop-hotel-chip__star">' + escapeHtml(hc.badge) + '</span> ' + escapeHtml(hc.name) +
                '</button>';
            }).join('') +
            '</div>' +
            (pickedUrls
              ? '<div class="stop-hotel-book-bar">' +
                '<span>Arranged by Seylom: <strong>' + escapeHtml(pickedHotel) + '</strong></span>' +
                '<a href="' + pickedUrls.googleUrl + '" target="_blank" rel="noopener noreferrer">View on Google Maps &rarr;</a>' +
                '</div>'
              : '') +
            '</div>'
          : '';
        return (
          (entry.legText ? '<div class="route-leg-connector">&#10132; ' + p.transferLabel + ': ' + entry.legText + '</div>' : '') +
          '<article class="itinerary-stop-card">' +
          '<div class="itinerary-stop-card__top">' +
          '<div class="itinerary-stop-card__id">' +
          '<img src="' + entry.stop.image + '" alt="' + entry.stop.name + '" />' +
          '<div style="min-width:0;">' +
          '<span class="mono-label" style="color:var(--accent-terracotta); font-size:0.65rem;">' + entry.dayRange + ' · ' + entry.nights + nightsUnit + '</span>' +
          '<h4 class="itinerary-stop-card__title">' + entry.stop.name + '</h4>' +
          (pickedHotel ? '<span class="itinerary-stop-card__stay">✓ ' + escapeHtml(pickedHotel) + '</span>' : '') +
          '</div></div>' +
          '<div class="itinerary-stop-card__ctrl">' +
          '<button type="button" class="mini-ctrl-btn" data-pln-nights="-1" data-stop-id="' + entry.stop.id + '" aria-label="Fewer nights">&minus;</button>' +
          '<span class="mono-label" style="min-width:24px; text-align:center;">' + entry.nights + nightsUnit + '</span>' +
          '<button type="button" class="mini-ctrl-btn" data-pln-nights="1" data-stop-id="' + entry.stop.id + '"' + ((getNightsBudget().isFull || entry.nights >= 7) ? ' disabled' : '') + ' aria-label="More nights">+</button>' +
          '<button type="button" class="mini-ctrl-btn" data-pln-move="-1" data-stop-idx="' + idx + '"' + (idx === 0 ? ' disabled' : '') + ' aria-label="Move earlier">&uarr;</button>' +
          '<button type="button" class="mini-ctrl-btn" data-pln-move="1" data-stop-idx="' + idx + '"' + (idx === totalStops - 1 ? ' disabled' : '') + ' aria-label="Move later">&darr;</button>' +
          '<button type="button" class="mini-ctrl-btn mini-ctrl-btn--rm" data-pln-remove="' + entry.stop.id + '" aria-label="Remove stop" title="Remove stop">&times;</button>' +
          '</div></div>' +
          '<details class="itinerary-stop-card__more" data-stop-more="' + escapeHtml(entry.stop.id) + '"' + (state.planner.openStops[entry.stop.id] ? ' open' : '') + '>' +
          '<summary>' + escapeHtml(pickedHotel
            ? (p.stopDetailsPicked || 'Things to see, food & change hotel')
            : (p.stopDetailsToggle || 'Things to see, food & choose a hotel')) + '</summary>' +
          '<div class="itinerary-stop-card__more-body">' +
          '<div class="itinerary-stop-card__pillars">' +
          '<div class="pillar-box">' +
          '<span class="pillar-box__kicker">' + p.seeLabel + ' · ' + entry.stop.daylightWindow + '</span>' +
          '<strong>' + entry.stop.highlights[0] + '</strong>' +
          '<span>' + (entry.stop.highlights[1] || entry.stop.tagline) + '</span>' +
          '</div>' +
          '<div class="pillar-box pillar-box--eat">' +
          '<span class="pillar-box__kicker">' + p.eatLabel + '</span>' +
          '<strong>' + entry.dining.spot + '</strong>' +
          '<span>' + entry.dining.detail + '</span>' +
          '</div>' +
          '</div>' +
          hotelPickerHtml +
          (function () {
            var alts = getSwapAlternatives(entry.stop.id);
            if (!alts.length) return '';
            return '<div class="stop-swap-bar">' +
              '<span class="mono-label" style="color:var(--ink-muted);">' + escapeHtml(p.swapWithLabel || 'Swap with:') + '</span>' +
              alts.map(function (alt) {
                return '<button type="button" class="stop-swap-chip" data-swap-from="' + escapeHtml(entry.stop.id) + '" data-swap-to="' + escapeHtml(alt.id) + '">&#8644; ' + escapeHtml(alt.name) + '</button>';
              }).join('') +
              '</div>';
          })() +
          '</div></details>' +
          '</article>'
        );
      }).join('');

      dom.plannerRouteCards.querySelectorAll('[data-stop-more]').forEach(function (det) {
        det.addEventListener('toggle', function () {
          if (det.open) {
            state.planner.openStops[det.dataset.stopMore] = true;
          } else {
            delete state.planner.openStops[det.dataset.stopMore];
          }
        });
      });

      dom.plannerRouteCards.querySelectorAll('[data-stop-hotel-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var sid = btn.dataset.stopHotelId;
          var hName = btn.dataset.stopHotelName;
          if (state.planner.hotelByStop[sid] === hName) {
            delete state.planner.hotelByStop[sid];
          } else {
            state.planner.hotelByStop[sid] = hName;
          }
          renderPlannerModal();
        });
      });

      dom.plannerRouteCards.querySelectorAll('[data-pln-nights]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          adjustStopNights(btn.dataset.stopId, Number(btn.dataset.plnNights));
        });
      });
      dom.plannerRouteCards.querySelectorAll('[data-pln-move]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          moveStopOrder(Number(btn.dataset.stopIdx), Number(btn.dataset.plnMove));
        });
      });
      dom.plannerRouteCards.querySelectorAll('[data-pln-remove]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          toggleSavedStop(btn.dataset.plnRemove);
          renderPlannerModal();
        });
      });
      dom.plannerRouteCards.querySelectorAll('[data-swap-from]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          swapStopInRoute(btn.dataset.swapFrom, btn.dataset.swapTo);
        });
      });
    }
  }

  function renderPlannerStep3(p, monthObj, arrivalDisplay, departureDisplay, activeNights, schedule) {
    var nightsUnit = state.locale.ui.atlas.nightsUnit;
    var statusLabel = state.planner.status === 'in_island' ? p.statusInIsland : p.statusBefore;
    var hubLabel = getStartHubDisplayLabel(p);
    var datesSummary = state.planner.arrivalDate
      ? state.planner.arrivalDate + (state.planner.departureDate ? ' → ' + state.planner.departureDate : '')
      : departureDisplay;

    var daysHtml = schedule.items.length
      ? schedule.items.map(function (entry) {
          var chosenHotel = state.planner.hotelByStop[entry.stop.id] || '';
          var hUrls = chosenHotel ? getHotelMapUrls(chosenHotel, entry.stop) : null;
          return (
            '<div class="day-review-row is-clickable" data-open-stop="' + escapeHtml(entry.stop.id) + '" role="button" tabindex="0">' +
            '<div class="day-review-row__head">' +
            '<strong>' + entry.dayRange + ' · ' + entry.stop.name + '</strong>' +
            '<span class="mono-label" style="color:var(--accent-tea);">' + entry.nights + nightsUnit + ' · Details &rarr;</span>' +
            '</div>' +
            '<div class="day-review-row__grid">' +
            (entry.legText ? '<div><strong>' + p.transferLabel + ':</strong> ' + entry.legText + '</div>' : '') +
            '<div><strong>' + p.seeLabel + ':</strong> ' + entry.stop.highlights[0] + '</div>' +
            '<div><strong>' + p.eatLabel + ':</strong> ' + entry.dining.spot + ' — ' + entry.dining.detail + '</div>' +
            (chosenHotel && hUrls ? '<div class="day-review-hotel"><strong>' + (isVillasStaySelected() ? 'Villa (Arranged by Seylom):' : 'Hotel (Arranged by Seylom):') + '</strong> ' + escapeHtml(chosenHotel) + ' · <a href="' + hUrls.googleUrl + '" target="_blank" rel="noopener noreferrer">View on Map</a></div>' : '') +
            '</div></div>'
          );
        }).join('')
      : '<p style="margin:0; font-size:0.84rem; color:var(--ink-muted);">' + p.summaryNoStops + '</p>';

    dom.plannerMobileReview.innerHTML =
      '<div class="day-review-head">' +
      '<div>' +
      '<span class="mono-label" style="color:var(--accent-terracotta); display:block;">' + p.reviewHeading + '</span>' +
      '<strong style="font-size:0.88rem;">' + statusLabel + ' (' + hubLabel + ') · ' + monthObj.fullName + ' · ' + datesSummary + ' · ' + state.planner.travelers + ' ' + p.summaryMetaTravelers + ' · ' + p.summaryMetaNights + ': ' + formatNights(activeNights) + '</strong>' +
      '</div>' +
      '<div class="day-review-actions">' +
      '<button type="button" class="btn btn--outline" id="pln-review-copy">' + p.copySummaryBtn + '</button>' +
      '<button type="button" class="btn btn--outline" id="pln-review-print">Save PDF / ' + escapeHtml(p.printBtn || 'Print') + '</button>' +
      '</div></div>' +
      buildNightsNoticeHtml() +
      '<div class="day-review-list">' + daysHtml + '</div>' +
      buildPackingChecklistHtml();

    dom.plannerMobileReview.querySelectorAll('[data-pack-id]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var map = loadPackingChecked();
        map[cb.dataset.packId] = cb.checked;
        savePackingChecked(map);
        var row = cb.closest('.planner-packing-item');
        if (row) row.classList.toggle('is-checked', cb.checked);
        var headCount = dom.plannerMobileReview.querySelector('#planner-packing-card .planner-packing-card__head > span');
        if (headCount) {
          var total = dom.plannerMobileReview.querySelectorAll('[data-pack-id]').length;
          var done = dom.plannerMobileReview.querySelectorAll('[data-pack-id]:checked').length;
          headCount.textContent = done + ' / ' + total + ' packed';
        }
      });
    });

    var nextStepsBox = document.getElementById('planner-next-steps');
    if (nextStepsBox) nextStepsBox.innerHTML = buildNextStepsHtml() + buildContactHtml();

    var copyBtn = document.getElementById('pln-review-copy');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = buildBlueprintText(null);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { showToast(state.locale.ui.toasts.copied); });
        }
      });
    }
    var printBtn = document.getElementById('pln-review-print');
    if (printBtn) {
      printBtn.addEventListener('click', function () { triggerPlannerPrint(null); });
    }
    dom.plannerMobileReview.querySelectorAll('[data-open-stop]').forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target && e.target.closest('a')) return;
        openDossierSheet(card.dataset.openStop);
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDossierSheet(card.dataset.openStop);
        }
      });
    });

    if (dom.plannerAuthHint) {
      var acc = state.locale.ui.account || {};
      if (state.account.user) {
        dom.plannerAuthHint.innerHTML = '<span>' + escapeHtml((acc.signedInAutoSave || 'Signed in as {email} — saves automatically to My Trips.').replace('{email}', state.account.user.email || '')) + '</span>';
        dom.plannerAuthHint.hidden = false;
        var nIn = document.getElementById('pln-name');
        var eIn = document.getElementById('pln-email');
        if (nIn && !nIn.value && state.account.user.displayName) nIn.value = state.account.user.displayName;
        if (eIn && !eIn.value && state.account.user.email) eIn.value = state.account.user.email;
      } else {
        dom.plannerAuthHint.innerHTML =
          '<span>' + escapeHtml(acc.savePendingBanner || 'Sign in or create a free account to save this trip and open it anytime.') + '</span>' +
          '<button type="button" class="btn btn--outline" id="pln-step3-signin-btn">' + escapeHtml(acc.navSignIn || 'Sign In') + '</button>';
        dom.plannerAuthHint.hidden = false;
        var sBtn = document.getElementById('pln-step3-signin-btn');
        if (sBtn) {
          sBtn.addEventListener('click', function () {
            window.location.href = './profile';
          });
        }
      }
    }
  }

  function renderPlannerAside(p, r, stops, monthObj, arrivalDisplay, departureDisplay, activeNights, schedule) {
    var nightsUnit = state.locale.ui.atlas.nightsUnit;
    var stayTitle = getStayDisplayTitle(p);
    var transLabel = getTransportDisplayLabel(p);
    var statusLabel = state.planner.status === 'in_island'
      ? p.statusInIsland
      : (state.planner.status === 'before' ? p.statusBefore : '');
    var hubLabel = getStartHubDisplayLabel(p);

    dom.plannerAsideCount.textContent = stops.length + ' ' + r.stopsLabel + ' · ' + formatNights(activeNights);
    if (dom.plannerAsideTransit) {
      if (schedule.totalTransitMins) {
        dom.plannerAsideTransit.hidden = false;
        dom.plannerAsideTransit.textContent = p.transferLabel + ': ~' + formatDurationMins(schedule.totalTransitMins) + (state.planner.transport ? (' · ' + transLabel) : '');
      } else if (state.planner.startHub || state.planner.transport) {
        dom.plannerAsideTransit.hidden = false;
        dom.plannerAsideTransit.textContent = [state.planner.startHub ? (p.startHubLabel + ': ' + hubLabel) : '', state.planner.transport ? transLabel : ''].filter(Boolean).join(' · ');
      } else {
        dom.plannerAsideTransit.hidden = true;
      }
    }

    if (state.planner.month) {
      dom.plannerAsideMonsoon.hidden = false;
      dom.plannerAsideMonsoon.innerHTML =
        '<span class="mono-label" style="display:block; color:var(--ink-muted); margin-bottom:0.2rem;">' + p.summaryMonsoon + ' · ' + monthObj.fullName + '</span>' +
        '<strong>' + monthObj.headline + '</strong>';
    } else {
      dom.plannerAsideMonsoon.hidden = true;
      dom.plannerAsideMonsoon.innerHTML = '';
    }
    var originLabel = statusLabel ? (statusLabel + ' · ' + p.startHubLabel) : p.startHubLabel;
    var originValue = [state.planner.startHub ? hubLabel : '', state.planner.stayTier ? stayTitle : ''].filter(Boolean).join(' · ') || '—';
    dom.plannerAsideSpecs.innerHTML =
      '<div><span>' + p.dateLabel + '</span><strong>' + arrivalDisplay + '</strong></div>' +
      '<div><span>' + p.departureDateLabel + '</span><strong>' + departureDisplay + '</strong></div>' +
      '<div><span>' + p.summaryMetaTravelers + '</span><strong>' + state.planner.travelers + '</strong></div>' +
      '<div><span>' + p.summaryMetaNights + '</span><strong>' + formatNights(activeNights) + '</strong></div>' +
      '<div style="grid-column:1 / -1;"><span>' + originLabel + '</span><strong>' + escapeHtml(originValue) + '</strong></div>';

    dom.plannerAsideSpecs.insertAdjacentHTML('beforeend', buildNightsNoticeHtml());

    if (!schedule.items.length) {
      dom.plannerAsideStops.innerHTML = '<p style="font-size:0.84rem; color:var(--ink-muted); margin:0;">' + p.summaryNoStops + '</p>';
      return;
    }

    var toolbarHtml = schedule.items.length > 1
      ? '<div class="aside-stops-toolbar">' +
        '<span class="aside-stops-hint">' + escapeHtml(p.reorderHint || 'Drag or use ↑ ↓ to reorder') + '</span>' +
        '<button type="button" class="aside-optimize-btn" data-aside-optimize>' + escapeHtml(p.autoOrderBtn || 'Auto-Order') + '</button>' +
        '</div>'
      : '';

    var lastIdx = schedule.items.length - 1;
    dom.plannerAsideStops.innerHTML = toolbarHtml + schedule.items.map(function (entry, idx) {
      var legShort = entry.leg ? ('~' + formatDurationMins(entry.leg.mins) + (entry.leg.scenicHillRail ? ' · Rail' : '')) : '';
      return (
        (legShort ? '<div class="aside-stop-leg">' + legShort + '</div>' : '') +
        '<div class="aside-stop-row" draggable="true" data-aside-row="' + idx + '">' +
        '<div class="aside-stop-row__main">' +
        '<span class="aside-stop-row__grip" aria-hidden="true" title="Drag to reorder">&#8942;&#8942;</span>' +
        '<img src="' + entry.stop.image + '" alt="' + entry.stop.name + '" />' +
        '<div style="min-width:0;">' +
        '<div class="mono-label" style="font-size:0.62rem; color:var(--ink-muted);">' + entry.dayRange + ' · ' + entry.nights + nightsUnit + '</div>' +
        '<div class="aside-stop-row__title">' + entry.stop.name + '</div>' +
        '<div class="aside-stop-row__sub">' + entry.dining.spot + '</div>' +
        '</div></div>' +
        '<div class="aside-stop-row__actions">' +
        '<button type="button" class="aside-stop-row__rm" data-aside-move="-1" data-aside-idx="' + idx + '"' + (idx === 0 ? ' disabled' : '') + ' aria-label="Move up" title="Move up">&uarr;</button>' +
        '<button type="button" class="aside-stop-row__rm" data-aside-move="1" data-aside-idx="' + idx + '"' + (idx === lastIdx ? ' disabled' : '') + ' aria-label="Move down" title="Move down">&darr;</button>' +
        '<button type="button" class="aside-stop-row__rm" data-aside-rm="' + entry.stop.id + '" aria-label="' + r.removeStop + '" title="' + r.removeStop + '">&times;</button>' +
        '</div></div>'
      );
    }).join('');

    var optBtn = dom.plannerAsideStops.querySelector('[data-aside-optimize]');
    if (optBtn) {
      optBtn.addEventListener('click', optimizeStopOrder);
    }

    dom.plannerAsideStops.querySelectorAll('[data-aside-rm]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleSavedStop(btn.dataset.asideRm);
        renderPlannerModal();
      });
    });
    dom.plannerAsideStops.querySelectorAll('[data-aside-move]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        moveStopOrder(Number(btn.dataset.asideIdx), Number(btn.dataset.asideMove));
      });
    });

    var dragFromIdx = null;
    dom.plannerAsideStops.querySelectorAll('[data-aside-row]').forEach(function (row) {
      row.addEventListener('dragstart', function (e) {
        dragFromIdx = Number(row.dataset.asideRow);
        row.classList.add('is-dragging');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', String(dragFromIdx));
        }
      });
      row.addEventListener('dragend', function () {
        dragFromIdx = null;
        row.classList.remove('is-dragging');
        dom.plannerAsideStops.querySelectorAll('.is-drag-over').forEach(function (el) {
          el.classList.remove('is-drag-over');
        });
      });
      row.addEventListener('dragover', function (e) {
        if (dragFromIdx === null) return;
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        var overIdx = Number(row.dataset.asideRow);
        if (overIdx !== dragFromIdx) {
          row.classList.add('is-drag-over');
        }
      });
      row.addEventListener('dragleave', function () {
        row.classList.remove('is-drag-over');
      });
      row.addEventListener('drop', function (e) {
        e.preventDefault();
        row.classList.remove('is-drag-over');
        var toIdx = Number(row.dataset.asideRow);
        if (dragFromIdx !== null && dragFromIdx !== toIdx) {
          reorderStopTo(dragFromIdx, toIdx);
        }
      });
    });
  }

  /* Phone: the trip summary (route, dates, live price) opens as a bottom sheet
     from the planner footer, since the desktop side column is hidden there. */
  function setPlannerSummaryOpen(open) {
    var dialog = dom.plannerModal && dom.plannerModal.querySelector('.planner-dialog');
    if (!dialog) return;
    dialog.classList.toggle('is-summary-open', open);
    if (dom.plannerMobileSummary) dom.plannerMobileSummary.setAttribute('aria-expanded', String(open));
    if (open) {
      var closeBtn = document.getElementById('planner-aside-close');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
  }

  function bindPlannerSummarySheet() {
    if (!dom.plannerMobileSummary || dom.plannerMobileSummary.dataset.bound) return;
    dom.plannerMobileSummary.dataset.bound = '1';
    dom.plannerMobileSummary.addEventListener('click', function () {
      var dialog = dom.plannerModal.querySelector('.planner-dialog');
      setPlannerSummaryOpen(!(dialog && dialog.classList.contains('is-summary-open')));
    });
    var closeBtn = document.getElementById('planner-aside-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setPlannerSummaryOpen(false);
        dom.plannerMobileSummary.focus({ preventScroll: true });
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var dialog = dom.plannerModal && dom.plannerModal.querySelector('.planner-dialog.is-summary-open');
      if (dialog) {
        e.stopPropagation();
        setPlannerSummaryOpen(false);
      }
    }, true);
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 920) setPlannerSummaryOpen(false);
    });
    // Tapping the dimmed page around the sheet closes it.
    document.addEventListener('click', function (e) {
      var dialog = dom.plannerModal && dom.plannerModal.querySelector('.planner-dialog.is-summary-open');
      if (!dialog) return;
      // A control inside the sheet may have re-rendered and detached itself.
      if (!document.contains(e.target)) return;
      if (e.target.closest('#planner-aside') || e.target.closest('#planner-mobile-summary')) return;
      setPlannerSummaryOpen(false);
    });
  }

  function renderPlannerModal() {
    if (!dom.plannerModal) return;
    var p = state.locale.ui.planner;
    var r = state.locale.ui.routeSheet;
    var stops = getSavedStopObjects();
    var recNights = getRecommendedNights();
    var activeNights = getActivePlannerNights();
    var nightsUnit = state.locale.ui.atlas.nightsUnit;
    var monthObj = state.locale.months[state.planner.month] || state.locale.months.FEB;
    var schedule = buildDetailedSchedule();

    dom.closePlannerBtn.setAttribute('aria-label', p.closeLabel || 'Close');

    dom.plannerSteps.hidden = Boolean(state.planner.confirmed);
    dom.plannerSteps.querySelectorAll('[data-planner-nav]').forEach(function (btn) {
      var n = Number(btn.dataset.plannerNav);
      btn.classList.toggle('is-active', !state.planner.confirmed && state.planner.step === n);
      btn.classList.toggle('is-done', !state.planner.confirmed && state.planner.step > n);
    });

    dom.plannerPane1.hidden = Boolean(state.planner.confirmed) || state.planner.step !== 1;
    dom.plannerPane2.hidden = Boolean(state.planner.confirmed) || state.planner.step !== 2;
    dom.plannerPane3.hidden = Boolean(state.planner.confirmed) || state.planner.step !== 3;
    dom.plannerConfirmed.hidden = !state.planner.confirmed;
    dom.plannerFooter.hidden = Boolean(state.planner.confirmed);

    var arrivalDisplay = state.planner.arrivalDate || p.dateAny;
    var departureDisplay = state.planner.departureDate || p.dateAny;
    var stayTitle = getStayDisplayTitle(p);
    var routeLine = stops.length ? stops.map(function (s) { return s.name; }).join(' → ') : p.summaryNoStops;

    renderPlannerStep1(p, r, stops, recNights);
    renderPlannerStep2(p, stops, schedule);
    renderPlannerStep3(p, monthObj, arrivalDisplay, departureDisplay, activeNights, schedule);
    renderPlannerAside(p, r, stops, monthObj, arrivalDisplay, departureDisplay, activeNights, schedule);

    var budget = getNightsBudget();
    var nightsStatusText = '';
    if (budget.total !== null) {
      if (budget.remaining > 0) {
        nightsStatusText = budget.planned + '/' + budget.total + ' nights (' + budget.remaining + ' left)';
      } else if (budget.remaining === 0) {
        nightsStatusText = budget.total + '/' + budget.total + ' nights (Full)';
      } else {
        nightsStatusText = budget.planned + '/' + budget.total + ' nights (' + Math.abs(budget.remaining) + ' over)';
      }
    } else {
      nightsStatusText = formatNights(activeNights);
    }

    dom.plannerStepMeta.textContent = p.stepCounter.replace('{step}', String(state.planner.step)) +
      (state.planner.step === 2 && budget.total !== null ? (' · ' + nightsStatusText) : '');
    dom.plannerMobileSummary.innerHTML =
      '<span class="planner-footer__mobile-summary-text">' +
      escapeHtml(stops.length + ' ' + r.stopsLabel + ' · ' + nightsStatusText + (state.planner.month ? (' · ' + monthObj.short) : '')) +
      '</span>' +
      '<span class="planner-footer__mobile-summary-cta">' + escapeHtml(p.viewSummaryBtn || 'Trip summary & price') + ' <span aria-hidden="true">&#9650;</span></span>';
    bindPlannerSummarySheet();
    dom.plannerBackBtn.hidden = state.planner.step === 1;
    var busy = state.planner.sending && state.planner.step === 3;
    dom.plannerNextBtn.disabled = busy;
    dom.plannerNextLabel.textContent = busy ? p.submittingBtn : (state.planner.step === 3 ? p.submitBtn : p.nextBtn);

    if (state.planner.confirmed) {
      var conf = state.planner.confirmed;
      var sent = conf.sent;
      var safeName = escapeHtml(conf.name);
      var safeRef = escapeHtml(conf.refCode);
      var safeBadge = escapeHtml(sent ? p.confirmedBadge : p.failedBadge);
      var safeHeading = escapeHtml(sent ? p.confirmedHeading : p.failedHeading).replace('{name}', safeName);
      var safeSub = escapeHtml(sent ? p.confirmedSub : p.failedSub).replace('{ref}', safeRef);
      var safeMonth = escapeHtml(monthObj.fullName);
      var safeDates = (state.planner.arrivalDate || state.planner.departureDate)
        ? ' (' + escapeHtml(arrivalDisplay) + ' → ' + escapeHtml(departureDisplay) + ')'
        : '';
      var safeStay = escapeHtml(stayTitle);
      var safeTransport = escapeHtml(getTransportDisplayLabel(p));
      var safeRouteLine = escapeHtml(routeLine);
      var acc = state.locale.ui.account || {};

      dom.plannerConfirmed.innerHTML =
        '<div class="confirmed-card' + (sent ? '' : ' confirmed-card--failed') + '" role="' + (sent ? 'status' : 'alert') + '">' +
        '<span class="mono-label confirmed-card__badge">' + safeBadge + (sent ? ' · ' + safeRef : '') + '</span>' +
        '<h3 class="display-serif" style="margin:0.45rem 0 0.35rem; font-size:clamp(1.45rem, 1.2rem + 0.9vw, 1.95rem);">' +
        safeHeading + '</h3>' +
        '<p style="margin:0; color:var(--ink-secondary); font-size:0.92rem;">' + safeSub + '</p>' +
        (sent ? buildNextStepsHtml() : '') +
        '<div class="confirmed-meta-grid">' +
        '<div><span>' + escapeHtml(p.monthHeading) + '</span><strong>' + safeMonth + safeDates + '</strong></div>' +
        '<div><span>' + escapeHtml(p.summaryMetaTravelers) + ' &amp; ' + escapeHtml(p.summaryMetaNights) + '</span><strong>' + Number(state.planner.travelers) + ' · ' + escapeHtml(formatNights(activeNights)) + '</strong></div>' +
        '<div><span>' + escapeHtml(p.summaryMetaStay) + '</span><strong>' + safeStay + '</strong></div>' +
        '<div><span>' + escapeHtml(p.transportHeading) + '</span><strong>' + safeTransport + '</strong></div>' +
        '<div style="grid-column:1 / -1;"><span>' + escapeHtml(p.summaryStops) + '</span><strong>' + safeRouteLine + '</strong></div>' +
        '</div>' +
        '<div style="display:flex; flex-wrap:wrap; gap:0.6rem;">' +
        (sent ? '' : '<button type="button" class="btn btn--primary" id="pln-retry"' + (state.planner.sending ? ' disabled' : '') + '>' + escapeHtml(state.planner.sending ? p.submittingBtn : p.retryBtn) + '</button>') +
        '<button type="button" class="btn ' + (sent ? 'btn--primary' : 'btn--outline') + '" id="pln-copy-confirmed">' + escapeHtml(p.copySummaryBtn) + '</button>' +
        '<button type="button" class="btn btn--outline" id="pln-print-confirmed">' + escapeHtml(p.printBtn) + '</button>' +
        '<button type="button" class="btn btn--outline" id="pln-edit-confirmed">' + escapeHtml(sent ? p.editBtn : p.backToFormBtn) + '</button>' +
        (conf.userTripSaved ? '<button type="button" class="btn btn--outline" id="pln-view-mytrips">' + escapeHtml(acc.viewInMyTripsBtn || 'View in My Trips') + '</button>' : '') +
        '<button type="button" class="btn btn--outline" id="pln-done-confirmed">' + escapeHtml(p.doneBtn) + '</button>' +
        '</div>' +
        buildContactHtml() +
        (!conf.userTripSaved && conf.snapshot
          ? '<div class="confirmed-save-cta"><p>' + escapeHtml(acc.savePendingBanner || 'Sign in or create a free account to save this trip and open it anytime.') + '</p>' +
            '<button type="button" class="btn btn--primary" id="pln-save-account-btn">' + escapeHtml(acc.savePendingBtn || 'Sign In / Save to My Trips') + '</button></div>'
          : '') +
        '</div>';

      document.getElementById('pln-copy-confirmed').addEventListener('click', function () {
        var text = buildBlueprintText(conf.refCode);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            showToast(state.locale.ui.toasts.copied);
          }).catch(function () {
            showToast(state.locale.ui.toasts.copyFallback);
          });
        } else {
          showToast(state.locale.ui.toasts.copyFallback);
        }
      });
      document.getElementById('pln-print-confirmed').addEventListener('click', function () { triggerPlannerPrint(conf.refCode); });
      document.getElementById('pln-edit-confirmed').addEventListener('click', function () { setPlannerStep(sent ? 1 : 3); });
      var retryBtn = document.getElementById('pln-retry');
      if (retryBtn) retryBtn.addEventListener('click', submitPlannerBrief);
      document.getElementById('pln-done-confirmed').addEventListener('click', function () {
        if (isPlanPage()) {
          window.location.href = './';
        } else {
          closePlannerModal();
        }
      });
      var myTripsBtn = document.getElementById('pln-view-mytrips');
      if (myTripsBtn) {
        myTripsBtn.addEventListener('click', function () {
          window.location.href = './profile?trip=' + encodeURIComponent(conf.refCode || '');
        });
      }
      var saveAccBtn = document.getElementById('pln-save-account-btn');
      if (saveAccBtn) {
        saveAccBtn.addEventListener('click', function () {
          try { sessionStorage.setItem('serendib_pending_trip_v1', JSON.stringify(conf.snapshot)); } catch (e) {}
          window.location.href = './profile?save=1';
        });
      }
    }
  }

  function submitPlannerBrief() {
    var nameInput = document.getElementById('pln-name');
    var emailInput = document.getElementById('pln-email');
    if (state.planner.sending) return;
    if (dom.plannerForm && !dom.plannerForm.reportValidity()) return;

    var name = (nameInput ? nameInput.value : '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, 120);
    var email = (emailInput ? emailInput.value : '').replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, 160);
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;

    var origin = (document.getElementById('pln-origin') ? document.getElementById('pln-origin').value : '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, 120);
    var guideLang = (document.getElementById('pln-guide-lang') ? document.getElementById('pln-guide-lang').value : 'English').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, 60) || 'English';
    var flightInfo = (document.getElementById('pln-flight') ? document.getElementById('pln-flight').value : '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, 120);
    var rawNotes = (document.getElementById('pln-notes') ? document.getElementById('pln-notes').value : '').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '').trim().slice(0, 900);
    var carePrefix = 'Guide Language: ' + guideLang + (flightInfo ? ' | Airport Pickup / Flight: ' + flightInfo : '');
    var notes = (carePrefix + (rawNotes ? '\n' + rawNotes : '')).slice(0, 1000);
    var schedule = buildDetailedSchedule();
    var p = state.locale.ui.planner;
    var stopObjects = getSavedStopObjects();
    var stopIds = stopObjects.map(function (d) { return d.id; });
    var stops = stopObjects.map(function (d) { return d.name; });
    var activeNights = getActivePlannerNights();
    var refCode = generateRefCode();
    var createdAt = new Date().toISOString();

    var stayDisplay = getStayDisplayTitle(p);
    var stayTierVal = state.planner.stayTier === 'other' && state.planner.customStay.trim()
      ? ('Other: ' + state.planner.customStay.trim()).slice(0, 100)
      : state.planner.stayTier;
    var transportDisplay = getTransportDisplayLabel(p);
    var transportVal = state.planner.transport === 'other' && state.planner.customTransport.trim()
      ? ('Other: ' + state.planner.customTransport.trim()).slice(0, 100)
      : state.planner.transport;

    var effectiveFood = state.planner.foodPrefs.slice();
    if (state.planner.foodOtherEnabled && state.planner.customFood.trim()) {
      effectiveFood.push('Other: ' + state.planner.customFood.trim().slice(0, 70));
    }
    var effectiveInterests = getEffectiveInterests();

    var scheduleCompact = schedule.items.map(function (entry) {
      return {
        stopId: entry.stop.id,
        stopName: entry.stop.name,
        dayRange: entry.dayRange,
        nights: entry.nights,
        legText: entry.legText || '',
        highlight: (entry.stop.highlights && entry.stop.highlights[0]) || '',
        diningSpot: entry.dining ? entry.dining.spot : '',
        diningDetail: entry.dining ? entry.dining.detail : '',
        hotelName: state.planner.hotelByStop[entry.stop.id] || ''
      };
    });

    var startHubVal = state.planner.startHub === 'other' && state.planner.customStartHub.trim()
      ? ('Other: ' + state.planner.customStartHub.trim()).slice(0, 100)
      : state.planner.startHub;

    var tripSnapshot = {
      refCode: refCode,
      name: name,
      email: email,
      month: state.planner.month,
      tripStatus: state.planner.status,
      startHub: startHubVal,
      customStartHub: state.planner.customStartHub,
      arrivalDate: state.planner.arrivalDate,
      departureDate: state.planner.departureDate,
      guests: state.planner.travelers + ' guests · ' + (activeNights ? activeNights + ' nights' : 'length flexible'),
      travelers: state.planner.travelers,
      nights: activeNights,
      stayTier: stayTierVal,
      stayDisplay: stayDisplay,
      customStay: state.planner.customStay,
      hotelStar: state.planner.hotelStar,
      villaTier: state.planner.villaTier,
      hotelByStop: Object.assign({}, state.planner.hotelByStop),
      transport: transportVal,
      transportDisplay: transportDisplay,
      customTransport: state.planner.customTransport,
      guideLanguage: guideLang,
      flightInfo: flightInfo,
      foodPrefs: effectiveFood,
      foodOther: state.planner.foodOtherEnabled ? state.planner.customFood : '',
      interests: effectiveInterests,
      interestOther: state.planner.interestOtherEnabled ? state.planner.customInterest : '',
      perStopNights: Object.assign({}, state.planner.nightsByStop),
      totalTransitMins: schedule.totalTransitMins,
      origin: origin,
      notes: notes,
      stopIds: stopIds,
      stops: stops,
      schedule: scheduleCompact,
      lang: state.lang,
      createdAt: createdAt
    };

    state.planner.sending = true;
    renderPlannerModal();

    var finish = function (sent, userTripSaved) {
      state.planner.sending = false;
      state.planner.confirmed = {
        refCode: refCode,
        name: name,
        sent: sent,
        userTripSaved: userTripSaved,
        snapshot: tripSnapshot
      };
      renderPlannerModal();
      var stage = document.getElementById('planner-stage');
      if (stage) stage.scrollTop = 0;
      if (!sent && !state.planner.open) showToast(p.failedHeading);
    };

    var fb = window.SERENDIB_FIREBASE;
    var send = fb && typeof fb.saveInquiry === 'function'
      ? withTimeout(fb.saveInquiry(tripSnapshot), SEND_TIMEOUT_MS)
      : Promise.reject(new Error('Enquiry service unavailable'));

    // A copy in the visitor's account is a convenience; only the enquiry counts as "sent".
    var saveCopy = function () {
      if (!state.account.user || !fb || typeof fb.saveUserTrip !== 'function') return Promise.resolve(false);
      return withTimeout(fb.saveUserTrip(tripSnapshot), SEND_TIMEOUT_MS).then(function () {
        loadAccountTrips();
        return true;
      }).catch(function () {
        return false;
      });
    };

    var sendAutoReplyEmail = function () {
      var blueprint = buildBlueprintText(refCode);
      var host = (window.location && window.location.hostname) || '';
      var endpoint = (host === 'seylomlk.com' || host === 'www.seylomlk.com')
        ? '/api/send-inquiry-email'
        : 'https://seylomlk.com/api/send-inquiry-email';
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, 20000) : null;
      return fetch(endpoint, {
        method: 'POST',
        keepalive: true,
        signal: controller ? controller.signal : undefined,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          refCode: refCode,
          name: name,
          email: email,
          origin: origin,
          notes: notes,
          summary: blueprint
        })
      }).then(function (res) {
        if (timer) clearTimeout(timer);
        return res.ok;
      }).catch(function () {
        if (timer) clearTimeout(timer);
        return false;
      });
    };

    send.then(function () { return true; }, function () { return false; }).then(function (sent) {
      if (sent) sendAutoReplyEmail();
      return saveCopy().then(function (userTripSaved) {
        finish(sent, userTripSaved);
      });
    });
  }

  function withTimeout(promise, ms) {
    return new Promise(function (resolve, reject) {
      var timer = setTimeout(function () { reject(new Error('Timed out')); }, ms);
      promise.then(function (value) {
        clearTimeout(timer);
        resolve(value);
      }, function (err) {
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Quick Finder, Copy & Planner Triggers
     ------------------------------------------------------------------------ */
  function initForms() {
    document.querySelectorAll('[data-pick-vehicle]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var vKey = btn.getAttribute('data-pick-vehicle') || 'chauffeur';
        if (isPlanPage()) {
          state.planner.transport = vKey;
          if (vKey === 'van' && state.planner.travelers < 4) state.planner.travelers = 4;
          if (vKey === 'coach' && state.planner.travelers < 8) state.planner.travelers = 8;
          setPlannerStep(1);
          renderPlannerModal();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          window.location.href = './plan?vehicle=' + encodeURIComponent(vKey);
        }
      });
    });

    document.querySelectorAll('[data-open-planner]').forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        if (dom.mobileNav) {
          dom.mobileNav.classList.remove('is-open');
          dom.mobileNav.setAttribute('aria-hidden', 'true');
        }
        if (dom.mobileMenuOpen) {
          dom.mobileMenuOpen.setAttribute('aria-expanded', 'false');
        }
        if (isPlanPage()) {
          setPlannerStep(1);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          window.location.href = './plan';
        }
      });
    });

    if (dom.closePlannerBtn && !isPlanPage()) {
      dom.closePlannerBtn.addEventListener('click', closePlannerModal);
    }
    if (dom.plannerBackdrop && !isPlanPage()) {
      dom.plannerBackdrop.addEventListener('click', closePlannerModal);
    }

    dom.plannerSteps.querySelectorAll('[data-planner-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setPlannerStep(Number(btn.dataset.plannerNav));
      });
    });

    var calState = {
      open: false,
      field: 'arrival',
      viewYear: new Date().getFullYear(),
      viewMonth: new Date().getMonth()
    };

    function toIsoYmd(y, m, d) {
      return String(y) + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
    }

    function positionSerendibCal(anchorEl) {
      if (!dom.serendibCal || !anchorEl) return;
      var rect = anchorEl.getBoundingClientRect();
      var calW = Math.min(296, window.innerWidth - 24);
      var calH = 344;
      var left = window.innerWidth <= 640
        ? Math.round((window.innerWidth - calW) / 2)
        : Math.min(Math.max(12, rect.left), window.innerWidth - calW - 12);
      var top = rect.bottom + 8;
      if (top + calH > window.innerHeight - 12) {
        top = rect.top - calH - 8;
      }
      top = Math.min(Math.max(12, top), Math.max(12, window.innerHeight - calH - 12));
      dom.serendibCal.style.width = calW + 'px';
      dom.serendibCal.style.left = left + 'px';
      dom.serendibCal.style.top = top + 'px';
    }

    function closeSerendibCal() {
      calState.open = false;
      if (dom.serendibCal) dom.serendibCal.hidden = true;
    }

    function selectCalDate(iso) {
      if (calState.field === 'arrival') {
        state.planner.arrivalDate = iso;
        if (iso) {
          var parts = iso.split('-');
          var monthIndex = parseInt(parts[1], 10) - 1;
          if (!isNaN(monthIndex) && MONTH_CODES[monthIndex]) {
            state.planner.month = MONTH_CODES[monthIndex];
            setActiveMonth(state.planner.month);
          }
          if (state.planner.departureDate && state.planner.departureDate < iso) {
            state.planner.departureDate = '';
          }
        }
        renderPlannerModal();
        if (iso && !state.planner.departureDate) {
          openSerendibCal('departure');
        } else {
          closeSerendibCal();
        }
      } else {
        if (state.planner.arrivalDate && iso && iso < state.planner.arrivalDate) {
          iso = '';
        }
        state.planner.departureDate = iso;
        renderPlannerModal();
        closeSerendibCal();
      }
    }

    function renderSerendibCal() {
      if (!dom.serendibCal || !calState.open) return;
      var p = state.locale.ui.planner;
      var todayIso = getLocalIsoDate();
      var minIso = calState.field === 'departure' ? (state.planner.arrivalDate || todayIso) : todayIso;
      var y = calState.viewYear;
      var m = calState.viewMonth;
      var monthTitle = new Date(y, m, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      var firstDay = new Date(y, m, 1).getDay();
      var daysInMonth = new Date(y, m + 1, 0).getDate();
      var arr = state.planner.arrivalDate;
      var dep = state.planner.departureDate;

      var cellsHtml = '';
      for (var blank = 0; blank < firstDay; blank++) {
        cellsHtml += '<span class="cal-day cal-day--empty"></span>';
      }
      for (var d = 1; d <= daysInMonth; d++) {
        var iso = toIsoYmd(y, m, d);
        var disabled = iso < minIso;
        var isToday = iso === todayIso;
        var isStart = iso === arr;
        var isEnd = iso === dep;
        var inRange = Boolean(arr && dep && iso > arr && iso < dep);
        var cls = 'cal-day' +
          (disabled ? ' is-disabled' : '') +
          (isToday ? ' is-today' : '') +
          (isStart || isEnd ? ' is-selected' : '') +
          (inRange ? ' is-in-range' : '');
        cellsHtml += '<button type="button" class="' + cls + '" data-cal-iso="' + iso + '"' + (disabled ? ' disabled' : '') + '>' + d + '</button>';
      }

      var modeTitle = calState.field === 'arrival' ? (p.dateLabel || 'Arrival Date') : (p.departureDateLabel || 'Departure Date');
      dom.serendibCal.innerHTML =
        '<div class="cal-mode-bar">' +
        '<span class="mono-label">' + escapeHtml(modeTitle) + '</span>' +
        '<button type="button" class="cal-close-x" data-cal-close aria-label="Close calendar">&times;</button>' +
        '</div>' +
        '<div class="cal-head">' +
        '<button type="button" class="cal-nav-btn" data-cal-nav="-1" aria-label="Previous month">&lsaquo;</button>' +
        '<strong class="cal-month-title">' + escapeHtml(monthTitle) + '</strong>' +
        '<button type="button" class="cal-nav-btn" data-cal-nav="1" aria-label="Next month">&rsaquo;</button>' +
        '</div>' +
        '<div class="cal-weekdays"><span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span></div>' +
        '<div class="cal-grid">' + cellsHtml + '</div>' +
        '<div class="cal-foot">' +
        '<button type="button" class="cal-foot-btn" data-cal-clear>Clear</button>' +
        '<button type="button" class="cal-foot-btn cal-foot-btn--accent" data-cal-today>Today</button>' +
        '</div>';

      dom.serendibCal.querySelector('[data-cal-close]').addEventListener('click', function (e) {
        e.stopPropagation();
        closeSerendibCal();
      });
      dom.serendibCal.querySelectorAll('[data-cal-nav]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          calState.viewMonth += Number(btn.dataset.calNav);
          if (calState.viewMonth < 0) { calState.viewMonth = 11; calState.viewYear -= 1; }
          if (calState.viewMonth > 11) { calState.viewMonth = 0; calState.viewYear += 1; }
          renderSerendibCal();
        });
      });
      dom.serendibCal.querySelectorAll('[data-cal-iso]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          selectCalDate(btn.dataset.calIso);
        });
      });
      dom.serendibCal.querySelector('[data-cal-clear]').addEventListener('click', function (e) {
        e.stopPropagation();
        selectCalDate('');
      });
      dom.serendibCal.querySelector('[data-cal-today]').addEventListener('click', function (e) {
        e.stopPropagation();
        var tIso = getLocalIsoDate();
        if (tIso >= minIso) selectCalDate(tIso);
      });
    }

    function openSerendibCal(field) {
      if (!dom.serendibCal) return;
      calState.field = field;
      calState.open = true;
      var pickedIso = field === 'departure'
        ? (state.planner.departureDate || state.planner.arrivalDate)
        : state.planner.arrivalDate;
      if (pickedIso) {
        var parts = pickedIso.split('-');
        if (parts.length === 3) {
          calState.viewYear = Number(parts[0]);
          calState.viewMonth = Number(parts[1]) - 1;
        }
      } else if (state.planner.month && MONTH_CODES.indexOf(state.planner.month) !== -1) {
        var now = new Date();
        var targetM = MONTH_CODES.indexOf(state.planner.month);
        var targetY = targetM < now.getMonth() ? now.getFullYear() + 1 : now.getFullYear();
        calState.viewYear = targetY;
        calState.viewMonth = targetM;
      } else {
        var todayParts = getLocalIsoDate().split('-');
        if (todayParts.length === 3) {
          calState.viewYear = Number(todayParts[0]);
          calState.viewMonth = Number(todayParts[1]) - 1;
        }
      }
      var anchor = field === 'departure' ? dom.plannerDepartureInput : dom.plannerDateInput;
      dom.serendibCal.hidden = false;
      renderSerendibCal();
      positionSerendibCal(anchor);
    }
    openPlannerCalFn = openSerendibCal;

    if (dom.serendibCal) {
      dom.serendibCal.addEventListener('click', function (e) {
        e.stopPropagation();
      });
    }
    if (dom.plannerDateInput) {
      var arrWrap = dom.plannerDateInput.closest('.cal-field-wrap') || dom.plannerDateInput;
      arrWrap.addEventListener('click', function (e) {
        e.stopPropagation();
        openSerendibCal('arrival');
      });
    }
    if (dom.plannerDepartureInput) {
      var depWrap = dom.plannerDepartureInput.closest('.cal-field-wrap') || dom.plannerDepartureInput;
      depWrap.addEventListener('click', function (e) {
        e.stopPropagation();
        openSerendibCal('departure');
      });
    }
    document.addEventListener('click', function (e) {
      if (!calState.open || !dom.serendibCal) return;
      if (dom.serendibCal.contains(e.target)) return;
      if (e.target === dom.plannerDateInput || e.target === dom.plannerDepartureInput) return;
      closeSerendibCal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && calState.open) closeSerendibCal();
    });

    document.querySelectorAll('[data-step-field]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var field = btn.dataset.stepField;
        var delta = Number(btn.dataset.stepDelta);
        if (field === 'travelers') {
          state.planner.travelers = Math.min(12, Math.max(1, state.planner.travelers + delta));
        }
        renderPlannerModal();
      });
    });

    if (dom.plannerHubOtherInput) {
      dom.plannerHubOtherInput.addEventListener('input', function () {
        state.planner.customStartHub = dom.plannerHubOtherInput.value.slice(0, 80);
        var p = state.locale.ui.planner;
        var monthObj = state.locale.months[state.planner.month] || state.locale.months.FEB;
        renderPlannerAside(p, state.locale.ui.routeSheet, getSavedStopObjects(), monthObj, state.planner.arrivalDate || p.dateAny, state.planner.departureDate || p.dateAny, getActivePlannerNights(), buildDetailedSchedule());
      });
    }
    if (dom.plannerStayOtherInput) {
      dom.plannerStayOtherInput.addEventListener('input', function () {
        state.planner.customStay = dom.plannerStayOtherInput.value.slice(0, 80);
        var p = state.locale.ui.planner;
        var monthObj = state.locale.months[state.planner.month] || state.locale.months.FEB;
        renderPlannerAside(p, state.locale.ui.routeSheet, getSavedStopObjects(), monthObj, state.planner.arrivalDate || p.dateAny, state.planner.departureDate || p.dateAny, getActivePlannerNights(), buildDetailedSchedule());
      });
    }
    if (dom.plannerTransportOtherInput) {
      dom.plannerTransportOtherInput.addEventListener('input', function () {
        state.planner.customTransport = dom.plannerTransportOtherInput.value.slice(0, 80);
        var p = state.locale.ui.planner;
        var monthObj = state.locale.months[state.planner.month] || state.locale.months.FEB;
        renderPlannerAside(p, state.locale.ui.routeSheet, getSavedStopObjects(), monthObj, state.planner.arrivalDate || p.dateAny, state.planner.departureDate || p.dateAny, getActivePlannerNights(), buildDetailedSchedule());
      });
    }
    if (dom.plannerFoodOtherInput) {
      dom.plannerFoodOtherInput.addEventListener('input', function () {
        state.planner.customFood = dom.plannerFoodOtherInput.value.slice(0, 80);
      });
    }
    if (dom.plannerInterestOtherInput) {
      dom.plannerInterestOtherInput.addEventListener('input', function () {
        state.planner.customInterest = dom.plannerInterestOtherInput.value.slice(0, 80);
      });
    }

    dom.plannerBackBtn.addEventListener('click', function () {
      setPlannerStep(state.planner.step - 1);
    });

    dom.plannerNextBtn.addEventListener('click', function () {
      if (state.planner.step < 3) {
        setPlannerStep(state.planner.step + 1);
      } else {
        submitPlannerBrief();
      }
    });

    dom.plannerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      submitPlannerBrief();
    });

    if (dom.quickFinder) {
      dom.quickFinder.addEventListener('submit', function (e) {
        e.preventDefault();
        var monthCode = dom.finderMonth.value;
        var focus = dom.finderFocus.value;
        var pace = dom.finderPace.value;

        setActiveMonth(monthCode);
        state.planner.month = monthCode;
        setRegionFilter(focus);
        state.activeItineraryId = pace;
        renderItineraries();

        var target = focus === 'all' ? document.getElementById('compass') : document.getElementById('atlas');
        target.scrollIntoView({ behavior: 'smooth' });
        var monthName = state.locale.months[monthCode].fullName;
        showToast(state.locale.ui.toasts.matched.replace('{month}', monthName));
      });
    }

    if (dom.copyBriefBtn) {
      dom.copyBriefBtn.addEventListener('click', function () {
        var text = buildBlueprintText(null);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            showToast(state.locale.ui.toasts.copied);
          }).catch(function () {
            showToast(state.locale.ui.toasts.copyFallback);
          });
        } else {
          showToast(state.locale.ui.toasts.copyFallback);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal
     ------------------------------------------------------------------------ */
  function initReveals() {
    var els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    els.forEach(function (el) { observer.observe(el); });
  }

  function initHeroSlider() {
    var slider = document.getElementById('hero-slider');
    if (!slider) return;
    var slides = slider.querySelectorAll('.hero__slide');
    var dots = document.querySelectorAll('.hero__dot');
    if (slides.length < 2) return;

    var current = 0;
    var timer = null;
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Slides after the first carry data-src so they don't compete with the
    // first paint; load each one just before it is shown.
    function ensureSlideLoaded(i) {
      var img = slides[(i + slides.length) % slides.length].querySelector('img[data-src]');
      if (!img) return;
      img.src = img.getAttribute('data-src');
      img.removeAttribute('data-src');
    }

    function goTo(index) {
      var next = (index + slides.length) % slides.length;
      if (next === current) return;
      ensureSlideLoaded(next);
      ensureSlideLoaded(next + 1);
      slides[current].classList.remove('is-active');
      if (dots[current]) {
        dots[current].classList.remove('is-active');
        dots[current].setAttribute('aria-selected', 'false');
      }
      current = next;
      slides[current].classList.add('is-active');
      if (dots[current]) {
        dots[current].classList.add('is-active');
        dots[current].setAttribute('aria-selected', 'true');
      }
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function startAuto() {
      stopAuto();
      if (reduceMotion) return;
      timer = setInterval(function () {
        if (!document.hidden) goTo(current + 1);
      }, 4200);
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var idx = Number(dot.dataset.heroDot);
        if (!isNaN(idx)) {
          goTo(idx);
          startAuto();
        }
      });
    });

    var heroEl = slider.closest('.hero');
    if (heroEl) {
      heroEl.addEventListener('mouseenter', stopAuto);
      heroEl.addEventListener('mouseleave', startAuto);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopAuto();
      else startAuto();
    });

    // Warm up the second slide once the page itself has finished loading.
    if (document.readyState === 'complete') ensureSlideLoaded(1);
    else window.addEventListener('load', function () { ensureSlideLoaded(1); }, { once: true });

    startAuto();
  }

  /* ------------------------------------------------------------------------
     Customer Account & My Trips Library
     ------------------------------------------------------------------------ */
  function getAccStrings() {
    return (state.locale && state.locale.ui && state.locale.ui.account) || {};
  }

  function findDestThumb(stopId) {
    for (var i = 0; i < DESTINATIONS_META.length; i++) {
      if (DESTINATIONS_META[i].id === stopId) return DESTINATIONS_META[i].image;
    }
    return './assets/images/sigiriya-pidurangala.jpg';
  }

  function syncAccountHeaderUI() {
    var acc = getAccStrings();
    if (dom.accountTriggerLabel) {
      dom.accountTriggerLabel.textContent = state.account.user
        ? (acc.navMyTrips || 'My Profile')
        : (acc.navSignIn || 'Sign In');
    }
    if (dom.accountTripCount) {
      var count = state.account.user ? state.account.trips.length : 0;
      dom.accountTripCount.textContent = String(count);
      dom.accountTripCount.hidden = count === 0;
    }
  }

  function setAccMsg(target, msg) {
    if (!target) return;
    target.textContent = msg || '';
    target.hidden = !msg;
    if (msg && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function friendlyCustomerAuthError(err) {
    var code = (err && err.code) || '';
    if (code === 'auth/configuration-not-found' || code === 'auth/operation-not-allowed') {
      return 'Google or Email sign-in is temporarily unavailable. Please try again shortly.';
    }
    if (code === 'auth/unauthorized-domain') {
      return 'Sign-in is not authorized on this domain right now. Please contact support.';
    }
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      return 'Google sign-in popup was closed before completing.';
    }
    if (code === 'auth/popup-blocked') {
      return 'Pop-up was blocked by browser — redirecting to Google sign-in...';
    }
    if (code === 'auth/email-already-in-use') {
      return 'An account with this email already exists. Please sign in instead.';
    }
    if (code === 'auth/weak-password') {
      return 'Please choose a stronger password (at least 6 characters).';
    }
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return 'Incorrect email or password.';
    }
    if (code === 'auth/invalid-email') {
      return 'Please enter a valid email address.';
    }
    if (code === 'auth/too-many-requests') {
      return 'Too many attempts. Please wait a few minutes and try again.';
    }
    return (err && err.message) || 'Authentication error. Please try again.';
  }

  function loadAccountProfile() {
    var fb = window.SERENDIB_FIREBASE;
    if (!fb || typeof fb.loadUserProfile !== 'function' || !state.account.user) {
      state.account.profile = null;
      return Promise.resolve(null);
    }
    return fb.loadUserProfile().then(function (prof) {
      state.account.profile = prof || null;
      if (state.account.open) renderAccountModal();
      return state.account.profile;
    }).catch(function () {
      return null;
    });
  }

  function loadAccountTrips() {
    var fb = window.SERENDIB_FIREBASE;
    if (!fb || typeof fb.loadUserTrips !== 'function' || !state.account.user) {
      state.account.trips = [];
      syncAccountHeaderUI();
      return Promise.resolve([]);
    }
    state.account.loadingTrips = true;
    return fb.loadUserTrips().then(function (list) {
      state.account.trips = list || [];
      state.account.loadingTrips = false;
      syncAccountHeaderUI();
      if (state.account.open) renderAccountModal();
      return state.account.trips;
    }).catch(function () {
      state.account.loadingTrips = false;
      return [];
    });
  }

  function openAccountModal(pendingSnapshot, focusRef) {
    if (pendingSnapshot) state.account.pendingTripToSave = pendingSnapshot;
    if (focusRef) state.account.activeTripRef = focusRef;
    state.account.open = true;

    if (dom.mobileNav && dom.mobileNav.classList.contains('is-open')) {
      dom.mobileNav.classList.remove('is-open');
      dom.mobileNav.setAttribute('aria-hidden', 'true');
      dom.mobileMenuOpen.setAttribute('aria-expanded', 'false');
    }
    dom.dossierSheet.classList.remove('is-open');
    dom.routeSheet.classList.remove('is-open');
    dom.dossierSheet.hidden = true;
    dom.routeSheet.hidden = true;
    dom.backdrop.classList.remove('is-open');
    dom.backdrop.hidden = true;

    renderAccountModal();
    if (dom.accountModal) {
      dom.accountModal.hidden = false;
      requestAnimationFrame(function () {
        dom.accountModal.classList.add('is-open');
        document.body.classList.add('drawer-open');
      });
    }
    if (state.account.user) {
      loadAccountProfile();
      loadAccountTrips();
    }
  }

  function closeAccountModal() {
    if (!dom.accountModal || dom.accountModal.hidden) return;
    state.account.open = false;
    state.account.activeTripRef = null;
    dom.accountModal.classList.remove('is-open');
    document.body.classList.remove('drawer-open');
    setTimeout(function () {
      if (!state.account.open && dom.accountModal) {
        dom.accountModal.hidden = true;
      }
    }, 260);
  }

  function renderAccountAuthMode() {
    var acc = getAccStrings();
    var isSignup = state.account.authMode === 'signup';
    if (dom.accTabSignIn) {
      dom.accTabSignIn.classList.toggle('is-active', !isSignup);
      dom.accTabSignIn.setAttribute('aria-selected', String(!isSignup));
    }
    if (dom.accTabSignUp) {
      dom.accTabSignUp.classList.toggle('is-active', isSignup);
      dom.accTabSignUp.setAttribute('aria-selected', String(isSignup));
    }
    if (dom.accNameGroup) dom.accNameGroup.hidden = !isSignup;
    if (dom.accSubmitBtn) {
      dom.accSubmitBtn.textContent = isSignup ? (acc.createAccountBtn || 'Create Account') : (acc.signInBtn || 'Sign In');
    }
    if (dom.accountPendingBanner) {
      if (state.account.pendingTripToSave) {
        dom.accountPendingBanner.textContent = (acc.savePendingBanner || 'Sign in or create an account to save reference ') + ' (' + state.account.pendingTripToSave.refCode + ').';
        dom.accountPendingBanner.hidden = false;
      } else {
        dom.accountPendingBanner.hidden = true;
      }
    }
  }

  function formatSavedTripPlainText(trip) {
    var lines = [
      'SEYLOM SRI LANKA — SAVED TRIP (' + trip.refCode + ')',
      'Month: ' + trip.month + (trip.arrivalDate ? ' (' + trip.arrivalDate + (trip.departureDate ? ' to ' + trip.departureDate : '') + ')' : ''),
      'Guests & Duration: ' + (trip.travelers || 2) + ' travelers · ' + (trip.nights || 0) + ' nights',
      'Stay: ' + (trip.stayDisplay || trip.stayTier || '—'),
      'Travel Mode: ' + (trip.transportDisplay || trip.transport || '—')
    ];
    if (Array.isArray(trip.foodPrefs) && trip.foodPrefs.length) {
      lines.push('Dining Preferences: ' + trip.foodPrefs.join(', '));
    }
    if (Array.isArray(trip.interests) && trip.interests.length) {
      lines.push('Interests: ' + trip.interests.join(', '));
    }
    if (Array.isArray(trip.schedule) && trip.schedule.length) {
      lines.push('');
      trip.schedule.forEach(function (entry) {
        lines.push(entry.dayRange + ' — ' + entry.stopName + ' (' + entry.nights + 'N)');
        if (entry.legText) lines.push('  • Transfer: ' + entry.legText);
        if (entry.highlight) lines.push('  • Highlight: ' + entry.highlight);
        if (entry.diningSpot) lines.push('  • Dining: ' + entry.diningSpot + (entry.diningDetail ? ' — ' + entry.diningDetail : ''));
      });
    }
    if (trip.notes) lines.push('\nNotes: ' + trip.notes);
    return lines.join('\n');
  }

  function loadTripIntoPlanner(trip) {
    if (!trip) return;
    if (Array.isArray(trip.stopIds) && trip.stopIds.length) {
      var validIds = DESTINATIONS_META.map(function (d) { return d.id; });
      var restored = trip.stopIds.filter(function (id) { return validIds.indexOf(id) !== -1; });
      if (restored.length) {
        state.savedStopIds = restored;
        persistSavedStops();
      }
    }
    if (trip.month && MONTH_CODES.indexOf(trip.month) !== -1) {
      state.activeMonth = trip.month;
      state.planner.month = trip.month;
    }
    state.planner.status = trip.tripStatus === 'in_island' ? 'in_island' : 'before';
    if (String(trip.startHub || '').indexOf('Other:') === 0 || trip.startHub === 'other' || trip.customStartHub) {
      state.planner.startHub = 'other';
      state.planner.customStartHub = trip.customStartHub || String(trip.startHub || '').replace(/^Other:\s*/, '');
    } else {
      state.planner.startHub = trip.startHub || 'cmbAirport';
      state.planner.customStartHub = '';
    }
    state.planner.arrivalDate = trip.arrivalDate || '';
    state.planner.departureDate = trip.departureDate || '';
    state.planner.travelers = Math.min(12, Math.max(1, Number(trip.travelers) || 2));
    state.planner.nightsByStop = trip.perStopNights && typeof trip.perStopNights === 'object' ? Object.assign({}, trip.perStopNights) : {};

    state.planner.hotelStar = trip.hotelStar || 'all';
    state.planner.villaTier = trip.villaTier || 'all';
    state.planner.hotelByStop = trip.hotelByStop && typeof trip.hotelByStop === 'object' ? Object.assign({}, trip.hotelByStop) : {};

    if (String(trip.stayTier || '').indexOf('Other:') === 0 || trip.stayTier === 'other' || trip.customStay) {
      state.planner.stayTier = 'other';
      state.planner.customStay = trip.customStay || String(trip.stayTier || '').replace(/^Other:\s*/, '');
    } else if (trip.stayTier) {
      state.planner.stayTier = trip.stayTier;
      state.planner.customStay = '';
    }

    if (String(trip.transport || '').indexOf('Other:') === 0 || trip.transport === 'other' || trip.customTransport) {
      state.planner.transport = 'other';
      state.planner.customTransport = trip.customTransport || String(trip.transport || '').replace(/^Other:\s*/, '');
    } else if (trip.transport) {
      state.planner.transport = trip.transport;
      state.planner.customTransport = '';
    }

    var knownFood = state.locale && state.locale.ui && state.locale.ui.planner && state.locale.ui.planner.foodStyles ? Object.keys(state.locale.ui.planner.foodStyles) : [];
    state.planner.foodPrefs = Array.isArray(trip.foodPrefs)
      ? trip.foodPrefs.filter(function (f) { return knownFood.indexOf(f) !== -1; })
      : [];
    if (trip.foodOther) {
      state.planner.foodOtherEnabled = true;
      state.planner.customFood = trip.foodOther;
    } else {
      state.planner.foodOtherEnabled = false;
      state.planner.customFood = '';
    }

    var focusOpts = (state.locale && state.locale.ui && state.locale.ui.finder && state.locale.ui.finder.focusOptions) || {};
    var knownIntVals = Object.keys(focusOpts).map(function (k) { return focusOpts[k]; });
    state.planner.interests = Array.isArray(trip.interests)
      ? trip.interests.filter(function (item) { return item !== trip.interestOther && (knownIntVals.indexOf(item) !== -1 || !trip.interestOther); })
      : [];
    if (trip.interestOther) {
      state.planner.interestOtherEnabled = true;
      state.planner.customInterest = trip.interestOther;
    } else {
      state.planner.interestOtherEnabled = false;
      state.planner.customInterest = '';
    }

    syncRouteUI();
    closeAccountModal();
    setTimeout(function () {
      openPlannerModal(1);
    }, 280);
  }

  function renderAccountTripDetail(trip) {
    var acc = getAccStrings();
    var p = state.locale.ui.planner;
    var nightsUnit = state.locale.ui.atlas.nightsUnit;
    var monthObj = state.locale.months[trip.month] || state.locale.months.FEB;
    var stayText = trip.stayDisplay || trip.stayTier || '—';
    var transportText = trip.transportDisplay || trip.transport || '—';
    var dateRange = trip.arrivalDate
      ? trip.arrivalDate + (trip.departureDate ? ' → ' + trip.departureDate : '')
      : monthObj.fullName;

    var daysHtml = Array.isArray(trip.schedule) && trip.schedule.length
      ? trip.schedule.map(function (entry) {
          var thumb = findDestThumb(entry.stopId);
          return (
            '<article class="trip-day-card is-clickable" data-open-stop="' + escapeHtml(entry.stopId) + '" role="button" tabindex="0">' +
            '<img class="trip-day-card__img" src="' + escapeHtml(thumb) + '" alt="' + escapeHtml(entry.stopName) + '" loading="lazy" />' +
            '<div class="trip-day-card__body">' +
            '<span class="mono-label" style="color:var(--accent-tea);">' + escapeHtml(entry.dayRange) + ' · ' + escapeHtml(entry.nights) + nightsUnit + ' · Details &amp; Nearby &rarr;</span>' +
            '<h4>' + escapeHtml(entry.stopName) + '</h4>' +
            '<div class="trip-day-card__lines">' +
            (entry.legText ? '<div><strong>' + escapeHtml(p.transferLabel) + ':</strong> ' + escapeHtml(entry.legText) + '</div>' : '') +
            (entry.highlight ? '<div><strong>' + escapeHtml(p.seeLabel) + ':</strong> ' + escapeHtml(entry.highlight) + '</div>' : '') +
            (entry.diningSpot ? '<div><strong>' + escapeHtml(p.eatLabel) + ':</strong> ' + escapeHtml(entry.diningSpot) + (entry.diningDetail ? ' — ' + escapeHtml(entry.diningDetail) : '') + '</div>' : '') +
            (entry.hotelName ? (function () {
              var hu = getHotelMapUrls(entry.hotelName, { id: entry.stopId, name: entry.stopName });
              return '<div class="day-review-hotel"><strong>Stay (Arranged by Seylom):</strong> ' + escapeHtml(entry.hotelName) + ' · <a href="' + hu.googleUrl + '" target="_blank" rel="noopener noreferrer">View on Map</a></div>';
            })() : '') +
            '</div></div></article>'
          );
        }).join('')
      : '<p style="color:var(--ink-muted);">' + escapeHtml((trip.stops || []).join(' → ')) + '</p>';

    dom.accountDetailPane.innerHTML =
      '<div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.85rem;">' +
      '<button type="button" class="btn btn--outline" id="acc-detail-back">&larr; ' + escapeHtml(acc.backListBtn || 'All Saved Trips') + '</button>' +
      '<span class="saved-trip-card__ref">' + escapeHtml(trip.refCode) + '</span>' +
      '</div>' +
      '<div class="trip-detail-hero">' +
      '<span class="mono-label" style="color:var(--accent-terracotta); display:block; margin-bottom:0.25rem;">' + escapeHtml(monthObj.fullName) + ' · ' + escapeHtml(monthObj.headline) + '</span>' +
      '<h3 class="display-serif" style="margin:0 0 0.5rem; font-size:clamp(1.35rem, 1.1rem + 0.8vw, 1.8rem);">' + (trip.nights ? escapeHtml(trip.nights) + ' ' + escapeHtml(p.summaryMetaNights) + ' · ' : '') + escapeHtml((trip.stops || []).join(' → ') || 'Sri Lanka Journey') + '</h3>' +
      '<div class="confirmed-meta-grid">' +
      '<div><span>' + escapeHtml(p.dateLabel) + '</span><strong>' + escapeHtml(dateRange) + '</strong></div>' +
      '<div><span>' + escapeHtml(p.summaryMetaTravelers) + '</span><strong>' + escapeHtml(trip.travelers || 2) + '</strong></div>' +
      '<div><span>' + escapeHtml(p.summaryMetaStay) + '</span><strong>' + escapeHtml(stayText) + '</strong></div>' +
      '<div><span>' + escapeHtml(p.transportHeading) + '</span><strong>' + escapeHtml(transportText) + '</strong></div>' +
      (Array.isArray(trip.foodPrefs) && trip.foodPrefs.length ? '<div><span>' + escapeHtml(p.foodHeading) + '</span><strong>' + escapeHtml(trip.foodPrefs.join(', ')) + '</strong></div>' : '') +
      (Array.isArray(trip.interests) && trip.interests.length ? '<div><span>' + escapeHtml(p.interestsHeading) + '</span><strong>' + escapeHtml(trip.interests.join(', ')) + '</strong></div>' : '') +
      (trip.notes ? '<div style="grid-column:1 / -1;"><span>' + escapeHtml(p.notesLabel) + '</span><strong>' + escapeHtml(trip.notes) + '</strong></div>' : '') +
      '</div>' +
      '<div style="display:flex; flex-wrap:wrap; gap:0.55rem;">' +
      '<button type="button" class="btn btn--primary" id="acc-detail-edit">' + escapeHtml(acc.loadPlannerBtn || 'Edit in Planner') + '</button>' +
      '<button type="button" class="btn btn--outline" id="acc-detail-copy">' + escapeHtml(p.copySummaryBtn) + '</button>' +
      '<button type="button" class="btn btn--outline" id="acc-detail-print">' + escapeHtml(p.printBtn) + '</button>' +
      '<button type="button" class="btn btn--outline" id="acc-detail-delete">' + escapeHtml(acc.deleteTripBtn || 'Delete') + '</button>' +
      '</div></div>' +
      '<div class="trip-detail-days">' + daysHtml + '</div>';

    document.getElementById('acc-detail-back').addEventListener('click', function () {
      state.account.activeTripRef = null;
      renderAccountModal();
    });
    document.getElementById('acc-detail-edit').addEventListener('click', function () {
      loadTripIntoPlanner(trip);
    });
    document.getElementById('acc-detail-copy').addEventListener('click', function () {
      var text = formatSavedTripPlainText(trip);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { showToast(state.locale.ui.toasts.copied); });
      }
    });
    document.getElementById('acc-detail-print').addEventListener('click', function () { triggerSavedTripPrint(trip); });
    dom.accountDetailPane.querySelectorAll('[data-open-stop]').forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target && e.target.closest('a')) return;
        openDossierSheet(card.dataset.openStop);
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDossierSheet(card.dataset.openStop);
        }
      });
    });

    bindDeleteTripButton(document.getElementById('acc-detail-delete'), trip.refCode, acc);
  }

  function bindDeleteTripButton(delBtn, refCode, acc) {
    if (!delBtn || !refCode) return;
    var armed = false;
    delBtn.addEventListener('click', function () {
      if (!armed) {
        armed = true;
        delBtn.textContent = 'Confirm ' + (acc.deleteTripBtn || 'Delete') + '?';
        delBtn.classList.add('is-armed');
        return;
      }
      var fb = window.SERENDIB_FIREBASE;
      if (fb && typeof fb.deleteUserTrip === 'function') {
        delBtn.disabled = true;
        fb.deleteUserTrip(refCode).then(function () {
          if (state.account.activeTripRef === refCode) state.account.activeTripRef = null;
          loadAccountTrips();
          showToast('Deleted ' + refCode);
        }).catch(function (err) {
          showToast(err && err.message ? err.message : 'Delete failed');
        }).finally(function () {
          delBtn.disabled = false;
        });
      }
    });
  }

  function renderAccountModal() {
    if (!dom.accountModal) return;
    var acc = getAccStrings();
    var p = state.locale.ui.planner;
    var user = state.account.user;

    if (dom.accountAuthView) dom.accountAuthView.hidden = Boolean(user);
    if (dom.accountTripsView) dom.accountTripsView.hidden = !user;

    if (!user) {
      if (dom.accountModalTitle) dom.accountModalTitle.textContent = acc.authTitle || 'Sign in to view your trips';
      renderAccountAuthMode();
      return;
    }

    if (dom.accountModalTitle) dom.accountModalTitle.textContent = acc.dashboardTitle || 'My Profile';
    var prof = state.account.profile || {};
    var nameStr = prof.name || user.displayName || (user.email ? user.email.split('@')[0] : 'Traveler');
    if (dom.accountDisplayName) dom.accountDisplayName.textContent = nameStr;
    if (dom.accountDisplayEmail) dom.accountDisplayEmail.textContent = user.email || '';
    if (dom.accountProfileMeta) {
      var metaParts = [prof.country, prof.phone, prof.notes].filter(Boolean);
      dom.accountProfileMeta.textContent = metaParts.join(' · ');
      dom.accountProfileMeta.hidden = metaParts.length === 0;
    }
    if (dom.accountAvatar) {
      var initial = String(nameStr).charAt(0).toUpperCase() || 'S';
      if (user.photoURL && /^https:\/\//i.test(user.photoURL)) {
        dom.accountAvatar.textContent = '';
        var avatarImg = document.createElement('img');
        avatarImg.src = user.photoURL;
        avatarImg.alt = '';
        avatarImg.referrerPolicy = 'no-referrer';
        avatarImg.onerror = function () {
          if (dom.accountAvatar) dom.accountAvatar.textContent = initial;
        };
        dom.accountAvatar.appendChild(avatarImg);
      } else {
        dom.accountAvatar.textContent = initial;
      }
    }
    if (dom.accountProfileEditor) {
      dom.accountProfileEditor.hidden = !state.account.editingProfile;
      if (dom.accountEditProfileBtn) {
        dom.accountEditProfileBtn.hidden = state.account.editingProfile;
      }
      if (state.account.editingProfile) {
        if (dom.accProfName && document.activeElement !== dom.accProfName) dom.accProfName.value = nameStr;
        if (dom.accProfPhone && document.activeElement !== dom.accProfPhone) dom.accProfPhone.value = prof.phone || '';
        if (dom.accProfCountry && document.activeElement !== dom.accProfCountry) dom.accProfCountry.value = prof.country || '';
        if (dom.accProfNotes && document.activeElement !== dom.accProfNotes) dom.accProfNotes.value = prof.notes || '';
      }
    }

    var activeTrip = null;
    if (state.account.activeTripRef) {
      for (var i = 0; i < state.account.trips.length; i++) {
        if (state.account.trips[i].refCode === state.account.activeTripRef) {
          activeTrip = state.account.trips[i];
          break;
        }
      }
    }

    if (activeTrip && dom.accountDetailPane && dom.accountListPane) {
      dom.accountListPane.hidden = true;
      dom.accountDetailPane.hidden = false;
      renderAccountTripDetail(activeTrip);
      return;
    }

    if (dom.accountListPane) dom.accountListPane.hidden = false;
    if (dom.accountDetailPane) dom.accountDetailPane.hidden = true;

    var trips = state.account.trips || [];
    if (dom.accountTripsEmpty) dom.accountTripsEmpty.hidden = trips.length > 0;
    if (dom.accountTripsGrid) {
      dom.accountTripsGrid.hidden = trips.length === 0;
      dom.accountTripsGrid.innerHTML = trips.map(function (trip) {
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
          '<span>' + escapeHtml(trip.travelers || 2) + ' ' + escapeHtml(p.summaryMetaTravelers) + '</span>' +
          (trip.arrivalDate ? '<span>' + escapeHtml(trip.arrivalDate) + '</span>' : '') +
          '</div>' +
          '<div class="saved-trip-card__actions">' +
          '<button type="button" class="btn btn--primary" data-acc-view="' + escapeHtml(trip.refCode) + '">' + escapeHtml(acc.viewTripBtn || 'View Full Plan') + '</button>' +
          '<button type="button" class="btn btn--outline" data-acc-edit="' + escapeHtml(trip.refCode) + '">' + escapeHtml(acc.loadPlannerBtn || 'Edit in Planner') + '</button>' +
          '<button type="button" class="btn btn--outline saved-trip-card__del" data-acc-delete="' + escapeHtml(trip.refCode) + '">' + escapeHtml(acc.deleteTripBtn || 'Delete') + '</button>' +
          '</div></article>'
        );
      }).join('');

      dom.accountTripsGrid.querySelectorAll('[data-acc-view]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.account.activeTripRef = btn.dataset.accView;
          renderAccountModal();
        });
      });
      dom.accountTripsGrid.querySelectorAll('[data-acc-edit]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var targetRef = btn.dataset.accEdit;
          var match = trips.filter(function (t) { return t.refCode === targetRef; })[0];
          if (match) loadTripIntoPlanner(match);
        });
      });
      dom.accountTripsGrid.querySelectorAll('[data-acc-delete]').forEach(function (btn) {
        bindDeleteTripButton(btn, btn.dataset.accDelete, acc);
      });
    }
  }

  function initAccount() {
    var fb = window.SERENDIB_FIREBASE;

    if (dom.accountTrigger) {
      dom.accountTrigger.addEventListener('click', function () {
        window.location.href = './profile';
      });
    }
    if (dom.mobileAccountTrigger) {
      dom.mobileAccountTrigger.addEventListener('click', function () {
        if (dom.mobileNav) dom.mobileNav.classList.remove('is-open');
      });
    }
    if (dom.closeAccountBtn) dom.closeAccountBtn.addEventListener('click', closeAccountModal);
    if (dom.accountBackdrop) dom.accountBackdrop.addEventListener('click', closeAccountModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.account.open) closeAccountModal();
    });

    if (dom.accGoogleBtn && fb && typeof fb.signInWithGoogle === 'function') {
      dom.accGoogleBtn.addEventListener('click', function () {
        setAccMsg(dom.accountError, '');
        setAccMsg(dom.accountNotice, 'Connecting to Google Sign-In...');
        dom.accGoogleBtn.disabled = true;
        fb.signInWithGoogle().then(function () {
          setAccMsg(dom.accountNotice, '');
        }).catch(function (err) {
          setAccMsg(dom.accountNotice, '');
          setAccMsg(dom.accountError, friendlyCustomerAuthError(err));
        }).finally(function () {
          dom.accGoogleBtn.disabled = false;
        });
      });
    }

    if (fb && typeof fb.handleRedirectResult === 'function') {
      fb.handleRedirectResult().catch(function (err) {
        if (err && err.code) {
          setAccMsg(dom.accountError, friendlyCustomerAuthError(err));
        }
      });
    }

    if (dom.accTabSignIn) {
      dom.accTabSignIn.addEventListener('click', function () {
        state.account.authMode = 'signin';
        setAccMsg(dom.accountError, '');
        setAccMsg(dom.accountNotice, '');
        renderAccountAuthMode();
      });
    }
    if (dom.accTabSignUp) {
      dom.accTabSignUp.addEventListener('click', function () {
        state.account.authMode = 'signup';
        setAccMsg(dom.accountError, '');
        setAccMsg(dom.accountNotice, '');
        renderAccountAuthMode();
      });
    }

    if (dom.accPwToggle && dom.accPassword) {
      dom.accPwToggle.addEventListener('click', function () {
        var showing = dom.accPassword.type === 'text';
        dom.accPassword.type = showing ? 'password' : 'text';
        dom.accPwToggle.textContent = showing ? (getAccStrings().showPw || 'Show') : (getAccStrings().hidePw || 'Hide');
      });
    }

    if (dom.accForgotBtn && fb && typeof fb.sendPasswordReset === 'function') {
      dom.accForgotBtn.addEventListener('click', function () {
        var email = (dom.accEmail.value || '').trim();
        setAccMsg(dom.accountError, '');
        setAccMsg(dom.accountNotice, '');
        if (!email) {
          setAccMsg(dom.accountError, 'Enter your email address above first.');
          return;
        }
        fb.sendPasswordReset(email).then(function () {
          setAccMsg(dom.accountNotice, 'Password reset link sent to ' + email + '.');
        }).catch(function (err) {
          setAccMsg(dom.accountError, friendlyCustomerAuthError(err));
        });
      });
    }

    if (dom.accountForm && fb) {
      dom.accountForm.addEventListener('submit', function (e) {
        e.preventDefault();
        setAccMsg(dom.accountError, '');
        setAccMsg(dom.accountNotice, '');

        var email = (dom.accEmail.value || '').trim();
        var password = dom.accPassword.value || '';
        var name = (dom.accName.value || '').trim();
        if (!email || !password) {
          setAccMsg(dom.accountError, 'Please enter both email and password.');
          return;
        }
        if (state.account.authMode === 'signup' && password.length < 6) {
          setAccMsg(dom.accountError, 'Password must be at least 6 characters.');
          return;
        }

        dom.accSubmitBtn.disabled = true;
        var promise = state.account.authMode === 'signup'
          ? fb.registerCustomer(name, email, password)
          : fb.signInCustomer(email, password);

        promise.catch(function (err) {
          setAccMsg(dom.accountError, friendlyCustomerAuthError(err));
        }).finally(function () {
          dom.accSubmitBtn.disabled = false;
        });
      });
    }

    if (dom.accountEditProfileBtn) {
      dom.accountEditProfileBtn.addEventListener('click', function () {
        state.account.editingProfile = true;
        setAccMsg(dom.accProfError, '');
        renderAccountModal();
        if (dom.accProfName) dom.accProfName.focus();
      });
    }
    if (dom.accProfCancelBtn) {
      dom.accProfCancelBtn.addEventListener('click', function () {
        state.account.editingProfile = false;
        setAccMsg(dom.accProfError, '');
        renderAccountModal();
      });
    }
    if (dom.accountProfileEditor && fb && typeof fb.updateCustomerProfile === 'function') {
      dom.accountProfileEditor.addEventListener('submit', function (e) {
        e.preventDefault();
        setAccMsg(dom.accProfError, '');
        var newName = (dom.accProfName && dom.accProfName.value || '').trim();
        if (!newName) {
          setAccMsg(dom.accProfError, 'Please enter your name.');
          return;
        }
        if (dom.accProfSaveBtn) dom.accProfSaveBtn.disabled = true;
        fb.updateCustomerProfile({
          name: newName,
          phone: (dom.accProfPhone && dom.accProfPhone.value || '').trim(),
          country: (dom.accProfCountry && dom.accProfCountry.value || '').trim(),
          notes: (dom.accProfNotes && dom.accProfNotes.value || '').trim()
        }).then(function (savedProfile) {
          state.account.profile = savedProfile;
          state.account.editingProfile = false;
          if (dom.plannerName && !dom.plannerName.value.trim()) dom.plannerName.value = savedProfile.name;
          renderAccountModal();
          showToast(getAccStrings().profileSavedToast || 'Profile updated!');
        }).catch(function (err) {
          setAccMsg(dom.accProfError, (err && err.message) || 'Could not update profile.');
        }).finally(function () {
          if (dom.accProfSaveBtn) dom.accProfSaveBtn.disabled = false;
        });
      });
    }

    if (dom.accountPlanNewBtn) {
      dom.accountPlanNewBtn.addEventListener('click', function () {
        closeAccountModal();
        setTimeout(function () { openPlannerModal(1); }, 280);
      });
    }
    if (dom.accountSignoutBtn && fb && typeof fb.signOutCustomer === 'function') {
      dom.accountSignoutBtn.addEventListener('click', function () {
        state.account.editingProfile = false;
        fb.signOutCustomer();
      });
    }

    if (fb && typeof fb.onAuthChange === 'function') {
      fb.onAuthChange(function (user) {
        state.account.user = user || null;
        syncAccountHeaderUI();
        if (!user) {
          state.account.profile = null;
          state.account.editingProfile = false;
          state.account.trips = [];
          state.account.activeTripRef = null;
          syncAccountHeaderUI();
          if (state.account.open) renderAccountModal();
          if (state.planner.open) renderPlannerModal();
          return;
        }

        loadAccountProfile();
        if (state.account.pendingTripToSave && typeof fb.saveUserTrip === 'function') {
          var pending = state.account.pendingTripToSave;
          state.account.pendingTripToSave = null;
          fb.saveUserTrip(pending).then(function (saved) {
            state.account.activeTripRef = saved.refCode;
            showToast(getAccStrings().saveSuccessToast || 'Trip saved to My Trips!');
            return loadAccountTrips();
          }).catch(function () {
            return loadAccountTrips();
          });
        } else {
          loadAccountTrips();
        }

        if (state.planner.open) renderPlannerModal();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    initHeroSlider();
    initNavigation();
    initAtlasControls();
    initHotelsControls();
    initVillasControls();
    initCultureControls();
    renderCultureSection();
    initSheets();
    initForms();
    initAccount();
    initReveals();
    switchLanguage(state.lang, false);

    if (window.location && window.location.hash === '#account') {
      window.location.replace('./profile');
      return;
    }
    try {
      var urlParams = new URLSearchParams(window.location.search || '');
      if (isPlanPage()) {
        var preVehicle = urlParams.get('vehicle');
        if (preVehicle && (FALLBACK_TRANSPORTS[preVehicle] || preVehicle === 'other')) {
          state.planner.transport = preVehicle;
          if (preVehicle === 'van' && state.planner.travelers < 4) state.planner.travelers = 4;
          if (preVehicle === 'coach' && state.planner.travelers < 8) state.planner.travelers = 8;
        }
        var preDest = urlParams.get('dest');
        var preHotel = urlParams.get('hotel');
        var preStayType = urlParams.get('stayType');
        if (preStayType === 'hotels' || preStayType === 'boutique') {
          state.planner.stayTier = preStayType;
        }
        if (preDest && data.DESTINATIONS && data.DESTINATIONS.some(function (d) { return d.id === preDest; })) {
          if (state.savedStopIds.indexOf(preDest) === -1) {
            state.savedStopIds.push(preDest);
            saveRouteIds();
          }
          if (preHotel) {
            state.planner.hotelByStop[preDest] = preHotel.slice(0, 120);
          }
        }
        if (urlParams.get('editTrip') === '1') {
          var rawEdit = sessionStorage.getItem('serendib_edit_trip_v1');
          if (rawEdit) {
            sessionStorage.removeItem('serendib_edit_trip_v1');
            loadTripIntoPlanner(JSON.parse(rawEdit));
          } else {
            openPlannerModal(1);
          }
        } else {
          openPlannerModal(1);
        }
      } else if (urlParams.get('editTrip') === '1') {
        window.location.replace('./plan?editTrip=1');
        return;
      } else if (urlParams.get('plan') === '1') {
        window.location.replace('./plan');
        return;
      } else if (urlParams.get('place')) {
        setTimeout(function () { openDossierSheet(urlParams.get('place')); }, 120);
      }
    } catch (e) {}

    var cookieBanner = document.getElementById('cookie-banner');
    var cookieBtn = document.getElementById('cookie-accept');
    if (cookieBanner) {
      var accepted = false;
      try { accepted = localStorage.getItem('cookie_ok') === '1'; } catch (e) {}
      if (accepted) {
        cookieBanner.style.display = 'none';
        cookieBanner.hidden = true;
      } else {
        cookieBanner.hidden = false;
        cookieBanner.style.display = 'flex';
      }
      if (cookieBtn) {
        cookieBtn.addEventListener('click', function () {
          try { localStorage.setItem('cookie_ok', '1'); } catch (e) {}
          cookieBanner.style.display = 'none';
          cookieBanner.hidden = true;
        });
      }
    }

    window.addEventListener('serendib:ai-apply-route', function (ev) {
      var d = (ev && ev.detail) || {};
      if (!Array.isArray(d.stopIds) || !d.stopIds.length) return;
      state.savedStopIds = d.stopIds.slice();
      if (d.nightsMap && typeof d.nightsMap === 'object') {
        state.planner.nightsByStop = Object.assign({}, state.planner.nightsByStop, d.nightsMap);
      }
      if (d.month && state.locale && state.locale.months && state.locale.months[d.month]) {
        state.planner.month = d.month;
      }
      persistSavedStops();
      persistNights();
      syncRouteUI();
      if (isPlanPage()) {
        window.__SEYLOM_PLANNER_HANDLED_AI = true;
        setPlannerStep(2);
        renderPlannerModal();
        showToast('AI route loaded into your trip plan');
      }
    });

    if (isPlanPage() && window.location.search && window.location.search.indexOf('ai=1') !== -1 && state.savedStopIds.length) {
      try {
        var aiPrefs = JSON.parse(localStorage.getItem('serendib_ai_prefs_v1') || 'null');
        if (aiPrefs && typeof aiPrefs === 'object') {
          if (aiPrefs.month && state.locale && state.locale.months && state.locale.months[aiPrefs.month]) {
            state.planner.month = aiPrefs.month;
          }
          if (Number(aiPrefs.travelers) >= 1 && Number(aiPrefs.travelers) <= 30) {
            state.planner.travelers = Math.round(Number(aiPrefs.travelers));
          }
          if (['relaxed', 'balanced', 'explorer'].indexOf(aiPrefs.pace) !== -1) {
            state.planner.pace = aiPrefs.pace;
          }
          if (['hotels', 'boutique', 'teaSanctuary'].indexOf(aiPrefs.stayTier) !== -1) {
            state.planner.stayTier = aiPrefs.stayTier;
          }
          if (['chauffeur', 'railChauffeur', 'luxurySuv'].indexOf(aiPrefs.transport) !== -1) {
            state.planner.transport = aiPrefs.transport;
          }
          localStorage.removeItem('serendib_ai_prefs_v1');
        }
      } catch (e) {}
      setPlannerStep(2);
      renderPlannerModal();
    }

    if (window.SERENDIB_FIREBASE && typeof window.SERENDIB_FIREBASE.loadCatalogOverrides === 'function') {
      window.SERENDIB_FIREBASE.loadCatalogOverrides().then(function (overrides) {
        if (overrides && Object.keys(overrides).length > 0) {
          state.catalogOverrides = overrides;
          window.SERENDIB_CATALOG_OVERRIDES = overrides;
          renderAtlasFilterRail();
          renderDestinations();
          if (state.planner.open) renderPlannerModal();
        }
      });
    }

    window.addEventListener('serendib:currency-change', function () {
      renderDestinations();
      if (state.planner.open) renderPlannerModal();
      if (state.activeDossierId && typeof openDossier === 'function') openDossier(state.activeDossierId);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
