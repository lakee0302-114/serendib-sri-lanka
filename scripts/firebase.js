/* Seylom Travels - Firebase Realtime Database & Auth */

(function () {
  'use strict';

  var _host = (typeof window !== 'undefined' && window.location && window.location.hostname) || '';
  var RUNTIME_AUTH_DOMAIN = (_host === 'seylomlk.com' || _host === 'www.seylomlk.com')
    ? _host
    : 'seylom-travels-tours.firebaseapp.com';

  var FIREBASE_CONFIG = Object.freeze({
    apiKey: 'AIzaSyBjBOfzJgnbz7Is5Wwu3SXMQ64QCZtuXFI',
    authDomain: RUNTIME_AUTH_DOMAIN,
    databaseURL: 'https://seylom-travels-tours-default-rtdb.asia-southeast1.firebasedatabase.app',
    projectId: 'seylom-travels-tours',
    storageBucket: 'seylom-travels-tours.firebasestorage.app',
    messagingSenderId: '1085211822507',
    appId: '1:1085211822507:web:e1a4ecbca5d0499a9baaee'
  });

  var ALLOWED_MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  function cleanText(val, maxLen, keepNewlines) {
    var str = String(val == null ? '' : val);
    str = keepNewlines
      ? str.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
      : str.replace(/[\u0000-\u001F\u007F]/g, ' ');
    str = str.trim();
    return str.length > maxLen ? str.slice(0, maxLen) : str;
  }

  function cleanStringArray(arr, maxItems, maxItemLen) {
    if (!Array.isArray(arr)) return [];
    var out = [];
    for (var i = 0; i < arr.length && out.length < maxItems; i++) {
      var item = cleanText(arr[i], maxItemLen, false);
      if (item) out.push(item);
    }
    return out;
  }

  function cleanPerStopNights(obj) {
    var clean = {};
    if (!obj || typeof obj !== 'object') return clean;
    var keys = Object.keys(obj);
    for (var i = 0; i < keys.length && i < 25; i++) {
      var k = keys[i];
      if (!/^[a-z0-9-]{1,40}$/.test(k)) continue;
      if (!Object.prototype.hasOwnProperty.call(obj, k)) continue;
      var v = Number(obj[k]);
      if (Number.isFinite(v) && v >= 1 && v <= 14) {
        clean[k] = Math.round(v);
      }
    }
    return clean;
  }

  function initFirebase() {
    if (typeof window.firebase === 'undefined') return;
    try {
      if (!window.firebase.apps || !window.firebase.apps.length) {
        window.firebase.initializeApp(FIREBASE_CONFIG);
      }
    } catch (e) {
      // Non-blocking: REST fallback remains active
    }
  }

  function saveInquiry(payload) {
    if (!payload || typeof payload !== 'object') {
      return Promise.reject(new Error('Invalid inquiry payload'));
    }

    var cleanRef = String(payload.refCode || '').replace(/[^A-Z0-9-]/g, '');
    if (!/^SRD-[A-Z0-9]{6,10}$/.test(cleanRef)) {
      return Promise.reject(new Error('Invalid reference code'));
    }

    var cleanName = cleanText(payload.name, 120, false);
    var cleanEmail = cleanText(payload.email, 160, false);
    if (!cleanName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return Promise.reject(new Error('Invalid contact details'));
    }

    var cleanMonth = String(payload.month || '').toUpperCase();
    if (ALLOWED_MONTHS.indexOf(cleanMonth) === -1) cleanMonth = 'FEB';

    var travelersNum = Number(payload.travelers);
    var nightsNum = Number(payload.nights);
    var transitNum = Number(payload.totalTransitMins);

    var currentUser = getCurrentUser();
    var record = {
      refCode: cleanRef,
      name: cleanName,
      email: cleanEmail,
      month: cleanMonth,
      tripStatus: payload.tripStatus === 'in_island' ? 'in_island' : 'before',
      startHub: cleanText(payload.startHub || 'cmbAirport', 32, false),
      arrivalDate: /^\d{4}-\d{2}-\d{2}$/.test(String(payload.arrivalDate || '')) ? payload.arrivalDate : '',
      departureDate: /^\d{4}-\d{2}-\d{2}$/.test(String(payload.departureDate || '')) ? payload.departureDate : '',
      guests: cleanText(payload.guests || '', 64, false),
      travelers: Number.isFinite(travelersNum) ? Math.min(30, Math.max(1, Math.round(travelersNum))) : null,
      nights: Number.isFinite(nightsNum) ? Math.min(60, Math.max(0, Math.round(nightsNum))) : null,
      stayTier: cleanText(payload.stayTier || '', 100, false),
      transport: cleanText(payload.transport || '', 100, false),
      foodPrefs: cleanStringArray(payload.foodPrefs, 15, 80),
      interests: cleanStringArray(payload.interests, 15, 80),
      perStopNights: cleanPerStopNights(payload.perStopNights),
      totalTransitMins: Number.isFinite(transitNum) ? Math.min(20000, Math.max(0, Math.round(transitNum))) : null,
      origin: cleanText(payload.origin || '', 120, false),
      notes: cleanText(payload.notes || '', 1000, true),
      stops: cleanStringArray(payload.stops, 25, 80),
      lang: /^[a-z]{2}$/.test(String(payload.lang || '')) ? payload.lang : 'en',
      createdAt: new Date().toISOString(),
      source: cleanText(window.location.hostname || 'local', 80, false)
    };
    if (currentUser && currentUser.uid) {
      record.userId = cleanText(currentUser.uid, 128, false);
    }

    var sdkPromise = null;
    if (typeof window.firebase !== 'undefined' && typeof window.firebase.database === 'function') {
      try {
        initFirebase();
        sdkPromise = window.firebase.database().ref('inquiries/' + cleanRef).set(record);
      } catch (err) {
        sdkPromise = null;
      }
    }

    var persistPromise = sdkPromise || fetch(
      FIREBASE_CONFIG.databaseURL + '/inquiries/' + encodeURIComponent(cleanRef) + '.json',
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record)
      }
    ).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    });

    var statusRecord = {
      refCode: cleanRef,
      status: 'new',
      month: cleanMonth,
      nights: Number.isFinite(nightsNum) ? Math.min(60, Math.max(0, Math.round(nightsNum))) : 0,
      stopsCount: record.stops.length,
      updatedAt: record.createdAt
    };

    var writeStatus = function () {
      if (typeof window.firebase !== 'undefined' && typeof window.firebase.database === 'function') {
        try {
          initFirebase();
          return window.firebase.database().ref('inquiryStatus/' + cleanRef).set(statusRecord).catch(function () {});
        } catch (err) {}
      }
      return fetch(
        FIREBASE_CONFIG.databaseURL + '/inquiryStatus/' + encodeURIComponent(cleanRef) + '.json',
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(statusRecord)
        }
      ).catch(function () {});
    };

    return persistPromise.then(function () {
      writeStatus();
      return { synced: true, refCode: cleanRef };
    });
  }

  function cleanCatalogOverrides(raw) {
    var out = {};
    if (!raw || typeof raw !== 'object') return out;
    var keys = Object.keys(raw);
    for (var i = 0; i < keys.length && i < 40; i++) {
      var id = keys[i];
      if (!/^[a-z0-9-]{2,40}$/.test(id) || !Object.prototype.hasOwnProperty.call(raw, id)) continue;
      var entry = raw[id];
      if (!entry || typeof entry !== 'object') continue;
      var nightsNum = Number(entry.idealNights);
      var priceNum = Number(entry.pricePerNightUsd);
      out[id] = {
        hidden: Boolean(entry.hidden),
        idealNights: Number.isFinite(nightsNum) && nightsNum >= 1 ? Math.min(14, Math.round(nightsNum)) : null,
        pricePerNightUsd: Number.isFinite(priceNum) && priceNum >= 0 ? Math.min(20000, Math.round(priceNum)) : 0,
        badge: cleanText(entry.badge || '', 36, false)
      };
    }
    return out;
  }

  function loadCatalogOverrides() {
    return fetch(FIREBASE_CONFIG.databaseURL + '/catalogOverrides.json', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) return {};
        return res.json();
      })
      .then(cleanCatalogOverrides)
      .catch(function () {
        return {};
      });
  }

  function getAuthInstance() {
    if (typeof window.firebase === 'undefined' || typeof window.firebase.auth !== 'function') {
      return null;
    }
    initFirebase();
    return window.firebase.auth();
  }

  function getCurrentUser() {
    var auth = getAuthInstance();
    return auth ? auth.currentUser : null;
  }

  function onAuthChange(cb) {
    var auth = getAuthInstance();
    if (!auth || typeof cb !== 'function') {
      return function () {};
    }
    return auth.onAuthStateChanged(cb);
  }

  function signInCustomer(email, password) {
    var auth = getAuthInstance();
    if (!auth) return Promise.reject(new Error('Authentication unavailable'));
    return auth.signInWithEmailAndPassword(cleanText(email, 160, false), String(password || ''));
  }

  function signInWithGoogle() {
    var auth = getAuthInstance();
    if (!auth || !window.firebase.auth || typeof window.firebase.auth.GoogleAuthProvider !== 'function') {
      return Promise.reject(new Error('Google Sign-In unavailable'));
    }
    var provider = new window.firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    return auth.signInWithPopup(provider).catch(function (err) {
      var code = err && err.code;
      if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
        return auth.signInWithRedirect(provider);
      }
      throw err;
    });
  }

  function handleRedirectResult() {
    var auth = getAuthInstance();
    if (!auth || typeof auth.getRedirectResult !== 'function') {
      return Promise.resolve(null);
    }
    return auth.getRedirectResult();
  }

  function registerCustomer(name, email, password) {
    var auth = getAuthInstance();
    if (!auth) return Promise.reject(new Error('Authentication unavailable'));
    var cleanName = cleanText(name, 120, false);
    return auth.createUserWithEmailAndPassword(cleanText(email, 160, false), String(password || '')).then(function (cred) {
      if (cleanName && cred && cred.user && typeof cred.user.updateProfile === 'function') {
        return cred.user.updateProfile({ displayName: cleanName }).then(function () { return cred; }).catch(function () { return cred; });
      }
      return cred;
    });
  }

  function sendPasswordReset(email) {
    var auth = getAuthInstance();
    if (!auth) return Promise.reject(new Error('Authentication unavailable'));
    return auth.sendPasswordResetEmail(cleanText(email, 160, false));
  }

  function signOutCustomer() {
    var auth = getAuthInstance();
    if (!auth) return Promise.resolve();
    return auth.signOut();
  }

  function cleanHotelByStop(obj) {
    var clean = {};
    if (!obj || typeof obj !== 'object') return clean;
    var keys = Object.keys(obj);
    for (var i = 0; i < keys.length && i < 25; i++) {
      var k = keys[i];
      if (!/^[a-z0-9-]{1,40}$/.test(k)) continue;
      if (!Object.prototype.hasOwnProperty.call(obj, k)) continue;
      var val = cleanText(obj[k], 120, false);
      if (val) clean[k] = val;
    }
    return clean;
  }

  function cleanScheduleItems(arr) {
    if (!Array.isArray(arr)) return [];
    var out = [];
    for (var i = 0; i < arr.length && i < 20; i++) {
      var item = arr[i];
      if (!item || typeof item !== 'object') continue;
      var n = Number(item.nights);
      out.push({
        stopId: cleanText(item.stopId || '', 40, false),
        stopName: cleanText(item.stopName || '', 80, false),
        dayRange: cleanText(item.dayRange || '', 32, false),
        nights: Number.isFinite(n) ? Math.min(14, Math.max(1, Math.round(n))) : 1,
        legText: cleanText(item.legText || '', 140, false),
        highlight: cleanText(item.highlight || '', 160, false),
        diningSpot: cleanText(item.diningSpot || '', 80, false),
        diningDetail: cleanText(item.diningDetail || '', 160, false),
        hotelName: cleanText(item.hotelName || '', 120, false)
      });
    }
    return out;
  }

  function saveUserTrip(payload) {
    var user = getCurrentUser();
    if (!user || !user.uid) return Promise.reject(new Error('Not signed in'));
    if (!payload || typeof payload !== 'object') return Promise.reject(new Error('Invalid trip payload'));

    var cleanRef = String(payload.refCode || '').replace(/[^A-Z0-9-]/g, '');
    if (!/^SRD-[A-Z0-9]{6,10}$/.test(cleanRef)) return Promise.reject(new Error('Invalid reference code'));

    var cleanMonth = String(payload.month || '').toUpperCase();
    if (ALLOWED_MONTHS.indexOf(cleanMonth) === -1) cleanMonth = 'FEB';

    var travelersNum = Number(payload.travelers);
    var nightsNum = Number(payload.nights);
    var transitNum = Number(payload.totalTransitMins);

    var tripRecord = {
      refCode: cleanRef,
      name: cleanText(payload.name || user.displayName || 'Guest', 120, false),
      email: cleanText(payload.email || user.email || '', 160, false),
      month: cleanMonth,
      tripStatus: payload.tripStatus === 'in_island' ? 'in_island' : 'before',
      startHub: cleanText(payload.startHub || 'cmbAirport', 32, false),
      customStartHub: cleanText(payload.customStartHub || '', 80, false),
      arrivalDate: /^\d{4}-\d{2}-\d{2}$/.test(String(payload.arrivalDate || '')) ? payload.arrivalDate : '',
      departureDate: /^\d{4}-\d{2}-\d{2}$/.test(String(payload.departureDate || '')) ? payload.departureDate : '',
      travelers: Number.isFinite(travelersNum) ? Math.min(30, Math.max(1, Math.round(travelersNum))) : 2,
      nights: Number.isFinite(nightsNum) ? Math.min(60, Math.max(0, Math.round(nightsNum))) : 0,
      stayTier: cleanText(payload.stayTier || 'boutique', 100, false),
      stayDisplay: cleanText(payload.stayDisplay || '', 100, false),
      customStay: cleanText(payload.customStay || '', 80, false),
      hotelStar: cleanText(payload.hotelStar || 'all', 12, false),
      villaTier: cleanText(payload.villaTier || 'all', 20, false),
      hotelByStop: cleanHotelByStop(payload.hotelByStop),
      transport: cleanText(payload.transport || 'chauffeur', 100, false),
      transportDisplay: cleanText(payload.transportDisplay || '', 100, false),
      customTransport: cleanText(payload.customTransport || '', 80, false),
      foodPrefs: cleanStringArray(payload.foodPrefs, 15, 80),
      foodOther: cleanText(payload.foodOther || '', 80, false),
      interests: cleanStringArray(payload.interests, 15, 80),
      interestOther: cleanText(payload.interestOther || '', 80, false),
      perStopNights: cleanPerStopNights(payload.perStopNights),
      stopIds: cleanStringArray(payload.stopIds, 25, 40),
      stops: cleanStringArray(payload.stops, 25, 80),
      totalTransitMins: Number.isFinite(transitNum) ? Math.min(20000, Math.max(0, Math.round(transitNum))) : 0,
      origin: cleanText(payload.origin || '', 120, false),
      notes: cleanText(payload.notes || '', 1000, true),
      schedule: cleanScheduleItems(payload.schedule),
      createdAt: payload.createdAt && String(payload.createdAt).length <= 40 ? String(payload.createdAt) : new Date().toISOString()
    };

    if (typeof window.firebase === 'undefined' || typeof window.firebase.database !== 'function') {
      return Promise.reject(new Error('Database unavailable'));
    }
    initFirebase();
    return window.firebase.database().ref('userTrips/' + user.uid + '/' + cleanRef).set(tripRecord).then(function () {
      return tripRecord;
    });
  }

  function loadUserTrips() {
    var user = getCurrentUser();
    if (!user || !user.uid) return Promise.resolve([]);
    if (typeof window.firebase === 'undefined' || typeof window.firebase.database !== 'function') {
      return Promise.reject(new Error('Database unavailable'));
    }
    initFirebase();
    return window.firebase.database().ref('userTrips/' + user.uid).once('value').then(function (snap) {
      var raw = snap.val() || {};
      var list = [];
      Object.keys(raw).forEach(function (k) {
        if (raw[k] && typeof raw[k] === 'object') {
          list.push(raw[k]);
        }
      });
      list.sort(function (a, b) {
        return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
      });
      return list;
    });
  }

  function deleteUserTrip(refCode) {
    var user = getCurrentUser();
    var cleanRef = String(refCode || '').replace(/[^A-Z0-9-]/g, '');
    if (!user || !user.uid || !/^SRD-[A-Z0-9]{6,10}$/.test(cleanRef)) {
      return Promise.reject(new Error('Invalid trip deletion request'));
    }
    initFirebase();
    return window.firebase.database().ref('userTrips/' + user.uid + '/' + cleanRef).remove();
  }

  function loadUserProfile() {
    var user = getCurrentUser();
    if (!user || !user.uid) return Promise.resolve(null);
    if (typeof window.firebase === 'undefined' || typeof window.firebase.database !== 'function') {
      return Promise.resolve(null);
    }
    initFirebase();
    return window.firebase.database().ref('userProfiles/' + user.uid).once('value').then(function (snap) {
      return snap.val() || null;
    }).catch(function () {
      return null;
    });
  }

  function updateCustomerProfile(payload) {
    var user = getCurrentUser();
    if (!user || !user.uid) return Promise.reject(new Error('Not signed in'));
    var cleanName = cleanText(payload && payload.name, 120, false);
    if (!cleanName) return Promise.reject(new Error('Name is required'));
    var profileRecord = {
      name: cleanName,
      phone: cleanText(payload && payload.phone, 40, false),
      country: cleanText(payload && payload.country, 80, false),
      notes: cleanText(payload && payload.notes, 240, false),
      updatedAt: new Date().toISOString()
    };
    var authPromise = (typeof user.updateProfile === 'function')
      ? user.updateProfile({ displayName: cleanName })
      : Promise.resolve();
    initFirebase();
    var dbPromise = (typeof window.firebase !== 'undefined' && typeof window.firebase.database === 'function')
      ? window.firebase.database().ref('userProfiles/' + user.uid).set(profileRecord)
      : Promise.resolve();
    return Promise.all([authPromise, dbPromise]).then(function () {
      return profileRecord;
    });
  }

  function lookupInquiryStatus(refCode) {
    var cleanRef = String(refCode || '').toUpperCase().replace(/[^A-Z0-9-]/g, '');
    if (!/^SRD-[A-Z0-9]{6,10}$/.test(cleanRef)) {
      return Promise.reject(new Error('Enter a valid reference code (e.g. SRD-XXXXXX).'));
    }
    return fetch(
      FIREBASE_CONFIG.databaseURL + '/inquiryStatus/' + encodeURIComponent(cleanRef) + '.json',
      { cache: 'no-store' }
    ).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    });
  }

  function loadUserAiChat() {
    var user = getCurrentUser();
    if (!user || !user.uid) return Promise.resolve(null);
    if (typeof window.firebase === 'undefined' || typeof window.firebase.database !== 'function') {
      return Promise.resolve(null);
    }
    initFirebase();
    return window.firebase.database().ref('userAiChats/' + user.uid).once('value').then(function (snap) {
      var val = snap.val();
      if (!val || typeof val !== 'object') return null;
      var msgs = Array.isArray(val.messages) ? val.messages : [];
      return {
        interactionId: cleanText(val.interactionId || '', 160, false),
        messages: msgs
      };
    }).catch(function () {
      return null;
    });
  }

  function saveUserAiChat(payload) {
    var user = getCurrentUser();
    if (!user || !user.uid || !payload || typeof payload !== 'object') return Promise.resolve(false);
    if (typeof window.firebase === 'undefined' || typeof window.firebase.database !== 'function') {
      return Promise.resolve(false);
    }
    var rawMsgs = Array.isArray(payload.messages) ? payload.messages.slice(-20) : [];
    var cleanMsgs = [];
    for (var i = 0; i < rawMsgs.length && cleanMsgs.length < 25; i++) {
      var m = rawMsgs[i];
      if (!m || typeof m !== 'object') continue;
      var role = m.role === 'user' ? 'user' : 'bot';
      var text = cleanText(m.text || '', 2000, true);
      if (!text) continue;
      var entry = { role: role, text: text };
      if (role === 'bot') {
        if (m.routeTitle) entry.routeTitle = cleanText(m.routeTitle, 160, false);
        if (m.month) entry.month = cleanText(String(m.month).toUpperCase(), 6, false);
        if (Number.isFinite(Number(m.travelers)) && Number(m.travelers) > 0) {
          entry.travelers = Math.min(30, Math.max(1, Math.round(Number(m.travelers))));
        }
        if (m.pace) entry.pace = cleanText(m.pace, 20, false);
        if (m.stayTier) entry.stayTier = cleanText(m.stayTier, 24, false);
        if (m.transport) entry.transport = cleanText(m.transport, 24, false);
        if (Number.isFinite(Number(m.estimatedUsdPerPerson)) && Number(m.estimatedUsdPerPerson) > 0) {
          entry.estimatedUsdPerPerson = Math.min(50000, Math.round(Number(m.estimatedUsdPerPerson)));
        }
        if (Array.isArray(m.followUpSuggestions) && m.followUpSuggestions.length) {
          entry.followUpSuggestions = cleanStringArray(m.followUpSuggestions, 3, 100);
        }
        if (Array.isArray(m.stops) && m.stops.length) {
          var cleanStops = [];
          for (var j = 0; j < m.stops.length && cleanStops.length < 10; j++) {
            var st = m.stops[j];
            if (!st || typeof st !== 'object') continue;
            var sid = String(st.id || '').trim().toLowerCase();
            if (!/^[a-z0-9-]{2,40}$/.test(sid)) continue;
            var n = Number(st.nights);
            var stopObj = {
              id: sid,
              nights: Number.isFinite(n) ? Math.min(14, Math.max(1, Math.round(n))) : 2,
              reason: cleanText(st.reason || '', 160, false)
            };
            if (st.hotelTip) stopObj.hotelTip = cleanText(st.hotelTip, 120, false);
            if (st.diningTip) stopObj.diningTip = cleanText(st.diningTip, 120, false);
            cleanStops.push(stopObj);
          }
          if (cleanStops.length) entry.stops = cleanStops;
        }
      }
      cleanMsgs.push(entry);
    }
    var record = {
      interactionId: cleanText(payload.interactionId || '', 160, false),
      updatedAt: new Date().toISOString(),
      messages: cleanMsgs
    };
    initFirebase();
    return window.firebase.database().ref('userAiChats/' + user.uid).set(record).then(function () {
      return true;
    }).catch(function () {
      return false;
    });
  }

  function clearUserAiChat() {
    var user = getCurrentUser();
    if (!user || !user.uid) return Promise.resolve(false);
    if (typeof window.firebase === 'undefined' || typeof window.firebase.database !== 'function') {
      return Promise.resolve(false);
    }
    initFirebase();
    return window.firebase.database().ref('userAiChats/' + user.uid).remove().then(function () {
      return true;
    }).catch(function () {
      return false;
    });
  }

  initFirebase();

  window.SERENDIB_FIREBASE = Object.freeze({
    ensureInitialized: initFirebase,
    getConfig: function () { return FIREBASE_CONFIG; },
    saveInquiry: saveInquiry,
    lookupInquiryStatus: lookupInquiryStatus,
    loadCatalogOverrides: loadCatalogOverrides,
    getCurrentUser: getCurrentUser,
    onAuthChange: onAuthChange,
    signInCustomer: signInCustomer,
    signInWithGoogle: signInWithGoogle,
    handleRedirectResult: handleRedirectResult,
    registerCustomer: registerCustomer,
    sendPasswordReset: sendPasswordReset,
    signOutCustomer: signOutCustomer,
    saveUserTrip: saveUserTrip,
    loadUserTrips: loadUserTrips,
    deleteUserTrip: deleteUserTrip,
    loadUserProfile: loadUserProfile,
    updateCustomerProfile: updateCustomerProfile,
    loadUserAiChat: loadUserAiChat,
    saveUserAiChat: saveUserAiChat,
    clearUserAiChat: clearUserAiChat
  });
})();
