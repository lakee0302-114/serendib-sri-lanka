/* Seylom Travels & Tours — Upgraded AI Sri Lanka Route Architect (/ai) */
(function () {
  'use strict';

  var CHAT_STORAGE_KEY = 'seylom_ai_chat_v1';
  var ROUTE_STORAGE_KEY = 'serendib_saved_route_v2';
  var NIGHTS_STORAGE_KEY = 'serendib_route_nights_v2';
  var AI_PREFS_STORAGE_KEY = 'serendib_ai_prefs_v1';

  var STOP_NAMES = {
    'sigiriya': 'Sigiriya Rock Fortress',
    'kandy': 'Kandy & Temple of the Tooth',
    'ella': 'Ella & Nine Arch Bridge',
    'trinco-jaffna': 'Trincomalee',
    'nilaveli': 'Nilaveli Beach',
    'galle': 'Galle Fort',
    'unawatuna': 'Unawatuna Bay',
    'mirissa': 'Mirissa Beach',
    'weligama': 'Weligama Bay',
    'nuwara-eliya': 'Nuwara Eliya Tea Country',
    'yala': 'Yala National Park',
    'kumana': 'Kumana Bird Sanctuary',
    'udawalawe': 'Udawalawe National Park',
    'anuradhapura': 'Anuradhapura Sacred City',
    'dambulla': 'Dambulla Cave Temple',
    'horton-plains': 'Horton Plains & Worlds End',
    'rekawa-turtle': 'Rekawa Turtle Coast',
    'arugam-bay': 'Arugam Bay',
    'colombo': 'Colombo City',
    'sri-pada': 'Sri Pada (Adams Peak)',
    'riverston': 'Riverston Knuckles Range',
    'pinnawala': 'Pinnawala',
    'peradeniya': 'Peradeniya Royal Gardens',
    'nonpareil': 'Nonpareil Estate',
    'panadura': 'Panadura Coast',
    'sinharaja': 'Sinharaja Rainforest',
    'kanneliya': 'Kanneliya Rainforest',
    'matale': 'Matale Spice Highlands',
    'thalpe': 'Thalpe Reef',
    'kitulgala': 'Kitulgala Rafting & Jungle',
    'ravana-ella': 'Ravana Falls',
    'devon-ella': 'Devon Falls',
    'ambewela': 'Ambewela Pastures',
    'hakgala': 'Hakgala Botanical Gardens',
    'hiriketiya': 'Hiriketiya Horseshoe Bay',
    'ahangama': 'Ahangama & Kabalana Surf',
    'midigama': 'Midigama Reefs',
    'hikkaduwa': 'Hikkaduwa Surf Coast',
    'peanut-farm': 'Peanut Farm & Whiskey Point',
    'madiha': 'Madiha & Polhena Reef',
    'ambuluwawa': 'Ambuluwawa Tower (Gampola)'
  };

  var STARTER_PROMPTS = [
    { label: '7N Couple: Train & Beach', prompt: '7 nights in February for a couple: scenic train, safari & south coast beaches' },
    { label: '8N Surf & South Coast', prompt: '8 nights Sri Lanka surfing route covering Ahangama, Midigama, Weligama & Hiriketiya' },
    { label: '10N Grand Island', prompt: '10 nights grand Sri Lanka highlights with Cultural Triangle, tea hills, safari & Galle' },
    { label: '6N July East Coast Surf', prompt: '6 nights in July: Cultural Triangle & East Coast surfing at Arugam Bay and Peanut Farm' },
    { label: '8N Family Safari & Beach', prompt: '8 nights relaxed family trip for 4 guests with elephants, gentle hills & calm beach' }
  ];

  var state = {
    sending: false,
    uid: '',
    user: null,
    interactionId: '',
    mobileView: 'chat',
    messages: []
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isAiPage() {
    return Boolean(document.body && document.body.classList.contains('ai-page'));
  }

  function getLocalKey() {
    return state.uid ? (CHAT_STORAGE_KEY + '_' + state.uid) : CHAT_STORAGE_KEY;
  }

  function formatEstUsd(usd) {
    var val = Number(usd) || 0;
    if (!val) return '';
    var api = window.SerendibExtras || window.SERENDIB_EXTRAS;
    if (api && typeof api.formatPrice === 'function') {
      return api.formatPrice(val);
    }
    return '$' + Math.round(val).toLocaleString('en-US');
  }

  function loadSession() {
    try {
      var raw = JSON.parse(localStorage.getItem(getLocalKey()) || sessionStorage.getItem(CHAT_STORAGE_KEY) || 'null');
      if (raw && Array.isArray(raw.messages) && raw.messages.length) {
        state.messages = raw.messages.slice(-20);
        state.interactionId = String(raw.interactionId || '');
        return;
      }
    } catch (e) {}
    resetWelcome(false);
  }

  function saveSession(syncCloud) {
    var snapshot = {
      interactionId: state.interactionId,
      messages: state.messages.slice(-20)
    };
    try {
      localStorage.setItem(getLocalKey(), JSON.stringify(snapshot));
    } catch (e) {}
    if (syncCloud !== false && state.uid && window.SERENDIB_FIREBASE && typeof window.SERENDIB_FIREBASE.saveUserAiChat === 'function') {
      window.SERENDIB_FIREBASE.saveUserAiChat(snapshot);
    }
  }

  function resetWelcome(syncCloud) {
    state.interactionId = '';
    state.messages = [
      {
        role: 'bot',
        text: 'Ayubowan! At Seylom Travels & Tours, we take complete care of you from airport pickup to departure — providing your private A/C vehicle, licensed personal guide, handpicked hotels, train tickets, and safaris. Tell me how many nights you have, your travel month, and your group size (or tap Quick Build above) and I will shape your custom Sri Lanka route.',
        stops: [],
        routeTitle: '',
        month: '',
        followUpSuggestions: [
          '3 days express: Sigiriya, Kandy & Ambuluwawa Tower',
          '7 days in March: 5-star villas, Ella train & Yala safari',
          '30 days grand Sri Lanka tour for 4 guests in 4-star hotels'
        ]
      }
    ];
    try { localStorage.removeItem(getLocalKey()); } catch (e) {}
    if (syncCloud !== false && state.uid && window.SERENDIB_FIREBASE && typeof window.SERENDIB_FIREBASE.clearUserAiChat === 'function') {
      window.SERENDIB_FIREBASE.clearUserAiChat();
    } else {
      saveSession(false);
    }
  }

  function updateSyncBadge(user) {
    var kicker = document.getElementById('seylom-ai-kicker');
    if (kicker) {
      kicker.textContent = state.uid ? 'SEYLOM AI · SAVED TO ACCOUNT' : 'SEYLOM AI ARCHITECT';
    }
    var accLbl = document.getElementById('ai-account-label');
    if (accLbl) {
      accLbl.textContent = user ? (user.displayName || (user.email ? user.email.split('@')[0] : 'Profile')) : 'Sign In';
    }
  }

  function resolveStopLabel(id) {
    return STOP_NAMES[id] || id;
  }

  function getEndpoint() {
    var host = (window.location && window.location.hostname) || '';
    return (host === 'seylomlk.com' || host === 'www.seylomlk.com')
      ? '/api/ai-route-chat'
      : 'https://seylomlk.com/api/ai-route-chat';
  }

  function getLatestRouteMsgIndex() {
    for (var i = state.messages.length - 1; i >= 0; i--) {
      var m = state.messages[i];
      if (m && m.role === 'bot' && Array.isArray(m.stops) && m.stops.length) return i;
    }
    return -1;
  }

  function getCurrentContextStops() {
    var latestIdx = getLatestRouteMsgIndex();
    if (latestIdx !== -1) return state.messages[latestIdx].stops;
    try {
      var ids = JSON.parse(localStorage.getItem(ROUTE_STORAGE_KEY) || '[]');
      var nMap = JSON.parse(localStorage.getItem(NIGHTS_STORAGE_KEY) || '{}') || {};
      if (Array.isArray(ids) && ids.length) {
        return ids.map(function (id) { return { id: id, nights: Number(nMap[id]) || 2 }; });
      }
    } catch (e) {}
    return [];
  }

  function offlineFallback(message) {
    var q = String(message || '').toLowerCase();
    var m = q.match(/(\d{1,2})/);
    var target = m ? Math.min(18, Math.max(3, parseInt(m[1], 10))) : 7;
    var isEast = /\b(may|jun|jul|aug|sep|east|trinco|nilaveli|arugam)\b/i.test(q);
    var base = isEast
      ? [
          { id: 'sigiriya', nights: 2, reason: 'Sunrise climb at Sigiriya & Dambulla caves', hotelTip: 'Water Garden Sigiriya / Aliya Resort', diningTip: 'Village clay-pot rice & curry' },
          { id: 'kandy', nights: 1, reason: 'Sacred Temple of the Tooth & lake walk', hotelTip: 'The Kandy House / Cinnamon Citadel', diningTip: 'Empire Cafe temple square' },
          { id: 'nilaveli', nights: 2, reason: 'Calm east-coast beach & Pigeon Island reef', hotelTip: 'Jungle Beach by Uga / Trinco Blu', diningTip: 'Fresh east-coast crab curry' },
          { id: 'ella', nights: 2, reason: 'Scenic tea highlands & Nine Arch Bridge', hotelTip: '98 Acres Resort / EKHO Ella', diningTip: 'Cafe Chill & Ceylon highland tea' }
        ]
      : [
          { id: 'sigiriya', nights: 2, reason: 'Ancient Lion Rock Fortress & Pidurangala sunset', hotelTip: 'Jetwing Vil Uyana / Cinnamon Lodge', diningTip: 'Traditional rural Sri Lankan feast' },
          { id: 'kandy', nights: 1, reason: 'Hill capital & morning scenic train departure', hotelTip: 'Kings Pavilion / Earls Regency', diningTip: 'Empire Cafe Kandy' },
          { id: 'ella', nights: 2, reason: 'Scenic hill-country train arrival & tea ridges', hotelTip: '98 Acres Resort / Mountain Heavens', diningTip: 'Cafe Chill Ella' },
          { id: 'yala', nights: 1, reason: 'Dawn private jeep safari for leopards & elephants', hotelTip: 'Cinnamon Wild Yala / Chena Huts', diningTip: 'Outdoor grilled seafood dinner' },
          { id: 'galle', nights: 1, reason: 'UNESCO Dutch Fort & southern coastline', hotelTip: 'Galle Fort Hotel / Jetwing Lighthouse', diningTip: 'The Tuna & The Crab Dutch Hospital' }
        ];
    var sum = 0;
    var stops = [];
    for (var i = 0; i < base.length; i++) {
      if (sum >= target) break;
      var n = Math.max(1, Math.min(base[i].nights, target - sum));
      stops.push({
        id: base[i].id,
        nights: n,
        reason: base[i].reason,
        hotelTip: base[i].hotelTip,
        diningTip: base[i].diningTip
      });
      sum += n;
    }
    if (sum < target && stops.length) stops[stops.length - 1].nights += (target - sum);
    return {
      reply: 'Here is a balanced ' + target + '-night Sri Lanka route matched to smooth driving times. You can tweak nights below or load the full plan into the Trip Planner.',
      routeTitle: target + '-Night Sri Lanka Signature Route',
      month: isEast ? 'JUL' : 'FEB',
      travelers: 2,
      pace: 'balanced',
      stayTier: 'hotels',
      transport: 'railChauffeur',
      estimatedUsdPerPerson: target * 160,
      stops: stops,
      followUpSuggestions: [
        'Upgrade to luxury boutique stays',
        'Swap beach to Mirissa or Hiriketiya',
        'Add 2 more nights to this route'
      ]
    };
  }

  function applyRouteToPlanner(msg) {
    if (!msg || !Array.isArray(msg.stops) || !msg.stops.length) return;
    var ids = [];
    var nightsMap = {};
    try {
      nightsMap = JSON.parse(localStorage.getItem(NIGHTS_STORAGE_KEY) || '{}') || {};
    } catch (e) { nightsMap = {}; }

    msg.stops.forEach(function (s) {
      if (!s || !s.id) return;
      ids.push(s.id);
      nightsMap[s.id] = Math.min(7, Math.max(1, Number(s.nights) || 2));
    });

    var aiPrefs = {
      month: msg.month || '',
      travelers: Number(msg.travelers) > 0 ? Number(msg.travelers) : 0,
      pace: msg.pace || '',
      stayTier: msg.stayTier || 'hotels',
      stayStar: msg.stayStar || '4',
      transport: msg.transport || 'chauffeur'
    };

    try {
      localStorage.setItem(ROUTE_STORAGE_KEY, JSON.stringify(ids));
      localStorage.setItem(NIGHTS_STORAGE_KEY, JSON.stringify(nightsMap));
      localStorage.setItem(AI_PREFS_STORAGE_KEY, JSON.stringify(aiPrefs));
    } catch (e) {}

    window.location.href = './plan?ai=1';
  }

  function copyRouteSummary(msg, btnEl) {
    if (!msg || !Array.isArray(msg.stops) || !msg.stops.length) return;
    var totalN = msg.stops.reduce(function (a, s) { return a + (Number(s.nights) || 1); }, 0);
    var stayLabel = (msg.stayTier === 'villas' || msg.stayTier === 'boutique') ? 'Villas' : 'Hotels';
    var starLabel = msg.stayStar ? (msg.stayStar + '-Star') : '4-Star';
    var lines = [
      'SEYLOM TRAVELS & TOURS — ' + (msg.routeTitle || (totalN + '-Night Sri Lanka Route')),
      (msg.month ? 'Best Month: ' + msg.month + ' · ' : '') + totalN + ' Nights · ' + stayLabel + ' (' + starLabel + ')' +
        (msg.vehicleRecommendation ? ' · ' + msg.vehicleRecommendation : '') +
        (msg.estimatedUsdPerPerson ? ' · Est. ~' + formatEstUsd(msg.estimatedUsdPerPerson) + ' / guest' : ''),
      (msg.monsoonAdvice ? 'Season Note: ' + msg.monsoonAdvice : ''),
      ''
    ].filter(function (v, idx) { return idx !== 2 || Boolean(v); });
    msg.stops.forEach(function (s, i) {
      lines.push((i + 1) + '. ' + resolveStopLabel(s.id) + ' (' + s.nights + 'N) — ' + (s.reason || ''));
      if (s.hotelTip) lines.push('   Stay: ' + s.hotelTip);
      if (s.diningTip) lines.push('   Dine: ' + s.diningTip);
    });
    lines.push('', 'Plan online: https://seylomlk.com/plan');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lines.join('\n')).then(function () {
        if (btnEl) {
          var prev = btnEl.textContent;
          btnEl.textContent = 'Copied';
          setTimeout(function () { btnEl.textContent = prev; }, 1600);
        }
      });
    }
  }

  function adjustMsgStop(msgIdx, stopIdx, delta, removeFlag) {
    var msg = state.messages[msgIdx];
    if (!msg || !Array.isArray(msg.stops) || !msg.stops[stopIdx]) return;
    var oldTotalN = msg.stops.reduce(function (a, s) { return a + (Number(s.nights) || 1); }, 0) || 1;
    var perNightUsd = msg.estimatedUsdPerPerson ? (msg.estimatedUsdPerPerson / oldTotalN) : 0;

    if (removeFlag) {
      if (msg.stops.length <= 1) return;
      msg.stops.splice(stopIdx, 1);
    } else {
      var cur = Number(msg.stops[stopIdx].nights) || 1;
      msg.stops[stopIdx].nights = Math.min(7, Math.max(1, cur + delta));
    }

    if (perNightUsd > 0) {
      var newTotalN = msg.stops.reduce(function (a, s) { return a + (Number(s.nights) || 1); }, 0);
      msg.estimatedUsdPerPerson = Math.round(perNightUsd * newTotalN);
    }
    saveSession(true);
    renderMessages();
  }

  function buildRouteCardHtml(m, idxAttr) {
    var totalN = m.stops.reduce(function (acc, s) { return acc + (Number(s.nights) || 1); }, 0);
    var guests = Number(m.travelers) > 0 ? Number(m.travelers) : 2;
    var perGuestStr = m.estimatedUsdPerPerson ? formatEstUsd(m.estimatedUsdPerPerson) : '';
    var totalGroupStr = m.estimatedUsdPerPerson ? formatEstUsd(m.estimatedUsdPerPerson * guests) : '';

    var estBarHtml = perGuestStr
      ? '<div class="seylom-ai-estimate-bar">' +
        '<span>Est. <strong>~' + esc(perGuestStr) + '</strong> / guest</span>' +
        '<span>Total (' + guests + ' guests): <strong>~' + esc(totalGroupStr) + '</strong></span>' +
        '</div>'
      : '';

    var stayTag = (m.stayTier === 'villas' || m.stayTier === 'boutique') ? 'Villas' : (m.stayTier ? 'Hotels' : '');
    var starTag = m.stayStar ? ('★ ' + esc(m.stayStar) + '-Star') : '';
    var metaPillsHtml = (stayTag || m.vehicleRecommendation)
      ? '<div class="seylom-ai-meta-pills">' +
        (stayTag ? '<span class="seylom-ai-meta-pill">' + esc(stayTag) + (starTag ? ' · ' + starTag : '') + '</span>' : '') +
        (m.vehicleRecommendation ? '<span class="seylom-ai-meta-pill">' + esc(m.vehicleRecommendation) + '</span>' : '') +
        '</div>'
      : '';
    var monsoonHtml = m.monsoonAdvice
      ? '<div class="seylom-ai-monsoon-note"><strong>Season Insight:</strong> ' + esc(m.monsoonAdvice) + '</div>'
      : '';

    return (
      '<div class="seylom-ai-route-card">' +
      '<div class="seylom-ai-route-card__head">' +
      '<span class="seylom-ai-route-card__title">' + esc(m.routeTitle || 'Suggested Sri Lanka Route') + '</span>' +
      '<span class="seylom-ai-route-card__meta">' + totalN + 'N' + (m.month ? ' · ' + esc(m.month) : '') + '</span>' +
      '</div>' +
      estBarHtml +
      metaPillsHtml +
      monsoonHtml +
      '<ul class="seylom-ai-route-stops">' +
      m.stops.map(function (s, sIdx) {
        return (
          '<li>' +
          '<div class="seylom-ai-stop-top">' +
          '<strong>' + (sIdx + 1) + '. ' + esc(resolveStopLabel(s.id)) + ' · ' + esc(s.nights) + 'N</strong>' +
          '<div class="seylom-ai-stop-ctrls">' +
          '<button type="button" class="seylom-ai-mini-btn" data-ai-adj="-1" data-msg-idx="' + idxAttr + '" data-stop-idx="' + sIdx + '" aria-label="Fewer nights">&minus;</button>' +
          '<button type="button" class="seylom-ai-mini-btn" data-ai-adj="1" data-msg-idx="' + idxAttr + '" data-stop-idx="' + sIdx + '" aria-label="More nights">+</button>' +
          (m.stops.length > 1 ? '<button type="button" class="seylom-ai-mini-btn" data-ai-rm="1" data-msg-idx="' + idxAttr + '" data-stop-idx="' + sIdx + '" aria-label="Remove stop">&times;</button>' : '') +
          '</div></div>' +
          (s.reason ? '<span>' + esc(s.reason) + '</span>' : '') +
          ((s.hotelTip || s.diningTip)
            ? '<div class="seylom-ai-stop-tips">' +
              (s.hotelTip ? '<div>Stay: ' + esc(s.hotelTip) + '</div>' : '') +
              (s.diningTip ? '<div>Dine: ' + esc(s.diningTip) + '</div>' : '') +
              '</div>'
            : '') +
          '</li>'
        );
      }).join('') +
      '</ul>' +
      '<div class="seylom-ai-card-actions">' +
      '<button type="button" class="seylom-ai-apply-btn" data-ai-apply="' + idxAttr + '">Load Full Plan into Trip Planner &rarr;</button>' +
      '<button type="button" class="seylom-ai-copy-btn" data-ai-copy="' + idxAttr + '">Copy</button>' +
      '</div>' +
      '</div>'
    );
  }

  function bindCardControls(container) {
    if (!container) return;
    container.querySelectorAll('[data-ai-apply]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-ai-apply'));
        applyRouteToPlanner(state.messages[idx]);
      });
    });
    container.querySelectorAll('[data-ai-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-ai-copy'));
        copyRouteSummary(state.messages[idx], btn);
      });
    });
    container.querySelectorAll('[data-ai-adj]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        adjustMsgStop(
          Number(btn.getAttribute('data-msg-idx')),
          Number(btn.getAttribute('data-stop-idx')),
          Number(btn.getAttribute('data-ai-adj')),
          false
        );
      });
    });
    container.querySelectorAll('[data-ai-rm]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        adjustMsgStop(
          Number(btn.getAttribute('data-msg-idx')),
          Number(btn.getAttribute('data-stop-idx')),
          0,
          true
        );
      });
    });
    container.querySelectorAll('[data-ai-followup]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sendMessage(btn.getAttribute('data-ai-followup'));
      });
    });
  }

  function updateMobileTabCount(latestIdx) {
    var badge = document.getElementById('ai-tab-count');
    if (!badge) return;
    if (latestIdx === -1) {
      badge.hidden = true;
      return;
    }
    var count = state.messages[latestIdx].stops.length;
    badge.textContent = String(count);
    badge.hidden = !count;
  }

  function renderAsidePreview() {
    var aside = document.getElementById('seylom-ai-live-route');
    var latestIdx = getLatestRouteMsgIndex();
    updateMobileTabCount(latestIdx);
    if (!aside) return;

    if (latestIdx === -1) {
      aside.innerHTML =
        '<span class="mono-label" style="color:var(--accent-terracotta); display:block; margin-bottom:0.35rem;">LIVE ROUTE DRAFT</span>' +
        '<h2 class="display-serif" style="font-size:1.35rem; margin:0 0 0.5rem;">Your Route Blueprint</h2>' +
        '<p style="margin:0 0 1rem; font-size:0.86rem; color:var(--ink-secondary); line-height:1.58;">Ask for a trip plan or tap Quick Build — your Sri Lanka stops, stays, dining ideas, and live cost estimate appear right here.</p>' +
        '<ol class="ai-aside-steps">' +
        '<li><strong>1. Share dates &amp; group</strong><span>Tell us how many nights, month, and who is traveling.</span></li>' +
        '<li><strong>2. Review stops &amp; cost</strong><span>Adjust nights per place and see prices in your currency.</span></li>' +
        '<li><strong>3. Load into Trip Planner</strong><span>Send your route to our team for full airport-to-airport care.</span></li>' +
        '</ol>' +
        '<div class="ai-aside-care"><strong>Included with every Seylom trip</strong><span>Airport pickup &middot; Private A/C vehicle &middot; Licensed guide &middot; Hotels, trains &amp; safaris arranged</span></div>';
      return;
    }
    var msg = state.messages[latestIdx];
    aside.innerHTML =
      '<span class="mono-label" style="color:var(--accent-tea); display:block; margin-bottom:0.35rem;">LATEST ROUTE DRAFT</span>' +
      buildRouteCardHtml(msg, latestIdx);
    bindCardControls(aside);
  }

  function renderMessages() {
    var box = document.getElementById('seylom-ai-messages');
    if (!box) return;
    var lastIdx = state.messages.length - 1;
    var html = state.messages.map(function (m, idx) {
      if (m.role === 'user') {
        return (
          '<div class="seylom-ai-msg-row seylom-ai-msg-row--user">' +
          '<div class="seylom-ai-msg seylom-ai-msg--user">' + esc(m.text) + '</div>' +
          '</div>'
        );
      }
      var hasStops = Array.isArray(m.stops) && m.stops.length > 0;
      var careHtml = (idx === 0 && !hasStops)
        ? '<div class="seylom-ai-care-pills">' +
          '<span class="seylom-ai-care-pill">Airport Pickup</span>' +
          '<span class="seylom-ai-care-pill">Private A/C Vehicle</span>' +
          '<span class="seylom-ai-care-pill">Licensed Guide</span>' +
          '<span class="seylom-ai-care-pill">Hotels &amp; Safaris</span>' +
          '</div>'
        : '';
      var routeHtml = hasStops ? buildRouteCardHtml(m, idx) : '';
      var followHtml = (!state.sending && idx === lastIdx && Array.isArray(m.followUpSuggestions) && m.followUpSuggestions.length)
        ? '<div class="seylom-ai-followups">' +
          m.followUpSuggestions.map(function (f) {
            return '<button type="button" class="seylom-ai-followup-btn" data-ai-followup="' + esc(f) + '">' + esc(f) + ' &rarr;</button>';
          }).join('') +
          '</div>'
        : '';
      return (
        '<div class="seylom-ai-msg-row seylom-ai-msg-row--bot">' +
        '<span class="seylom-ai-avatar" aria-hidden="true">S</span>' +
        '<div class="seylom-ai-msg seylom-ai-msg--bot">' + esc(m.text) + careHtml + routeHtml + followHtml + '</div>' +
        '</div>'
      );
    }).join('');

    if (state.sending) {
      html +=
        '<div class="seylom-ai-msg-row seylom-ai-msg-row--bot">' +
        '<span class="seylom-ai-avatar" aria-hidden="true">S</span>' +
        '<div class="seylom-ai-msg seylom-ai-msg--bot seylom-ai-typing">' +
        '<span class="seylom-ai-dots" aria-hidden="true"><span></span><span></span><span></span></span>' +
        '<span>Designing your Sri Lanka route, vehicle &amp; stay estimate...</span>' +
        '</div></div>';
    }
    box.innerHTML = html;
    box.scrollTop = box.scrollHeight;

    bindCardControls(box);

    var sendBtn = document.getElementById('seylom-ai-send');
    if (sendBtn) sendBtn.disabled = state.sending;
    renderAsidePreview();
  }

  function setMobileView(view) {
    state.mobileView = view === 'route' ? 'route' : 'chat';
    var studio = document.getElementById('ai-studio');
    if (studio) studio.setAttribute('data-mobile-view', state.mobileView);
    document.querySelectorAll('[data-ai-view]').forEach(function (tab) {
      var active = tab.getAttribute('data-ai-view') === state.mobileView;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function syncAuthGateUI() {
    var signedIn = Boolean(state.uid);
    var gate = document.getElementById('seylom-ai-auth-gate');
    var starters = document.getElementById('seylom-ai-starters');
    var msgs = document.getElementById('seylom-ai-messages');
    var form = document.getElementById('seylom-ai-form');
    var qbBtn = document.getElementById('seylom-ai-builder-toggle');
    var resetBtn = document.getElementById('seylom-ai-reset');
    var qb = document.getElementById('ai-quick-builder');

    if (gate) gate.hidden = signedIn;
    if (starters) starters.hidden = !signedIn;
    if (msgs) msgs.hidden = !signedIn;
    if (form) form.hidden = !signedIn;
    if (qbBtn) qbBtn.hidden = !signedIn;
    if (resetBtn) resetBtn.hidden = !signedIn;
    if (!signedIn && qb) qb.hidden = true;
  }

  function getAuthTokenPromise() {
    try {
      if (state.user && typeof state.user.getIdToken === 'function') {
        return state.user.getIdToken();
      }
      if (window.firebase && typeof window.firebase.auth === 'function') {
        var cur = window.firebase.auth().currentUser;
        if (cur && typeof cur.getIdToken === 'function') {
          return cur.getIdToken();
        }
      }
    } catch (e) {}
    return Promise.resolve('');
  }

  function sendMessage(rawText) {
    var text = String(rawText || '').trim();
    if (!text) {
      var inp = document.getElementById('seylom-ai-input');
      if (inp) inp.focus();
      return;
    }
    if (state.sending) return;
    if (!state.uid) {
      syncAuthGateUI();
      return;
    }

    setMobileView('chat');
    var qb = document.getElementById('ai-quick-builder');
    var qbToggle = document.getElementById('seylom-ai-builder-toggle');
    if (qb && !qb.hidden) {
      qb.hidden = true;
      if (qbToggle) qbToggle.setAttribute('aria-expanded', 'false');
    }

    var contextStops = getCurrentContextStops();
    state.messages.push({ role: 'user', text: text });
    state.sending = true;
    saveSession();
    renderMessages();

    var input = document.getElementById('seylom-ai-input');
    if (input) input.value = '';

    getAuthTokenPromise()
      .then(function (idToken) {
        if (!idToken) throw new Error('AUTH_REQUIRED');
        return fetch(getEndpoint(), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': 'Bearer ' + idToken
          },
          body: JSON.stringify({
            message: text,
            previousInteractionId: state.interactionId || '',
            currentStops: contextStops
          })
        });
      })
      .then(function (res) {
        if (res.status === 401) {
          var err401 = new Error('AUTH_REQUIRED');
          err401.code = 401;
          throw err401;
        }
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || !data.ok) throw new Error('Invalid response');
        if (data.interactionId) state.interactionId = data.interactionId;
        state.messages.push({
          role: 'bot',
          text: data.reply || 'Here is a suggested Sri Lanka route.',
          routeTitle: data.routeTitle || '',
          month: data.month || '',
          travelers: data.travelers || 0,
          pace: data.pace || '',
          stayTier: data.stayTier || 'hotels',
          stayStar: data.stayStar || '4',
          transport: data.transport || 'chauffeur',
          vehicleRecommendation: data.vehicleRecommendation || '',
          monsoonAdvice: data.monsoonAdvice || '',
          estimatedUsdPerPerson: data.estimatedUsdPerPerson || 0,
          stops: Array.isArray(data.stops) ? data.stops : [],
          followUpSuggestions: Array.isArray(data.followUpSuggestions) ? data.followUpSuggestions : []
        });
      })
      .catch(function (err) {
        if (err && (err.message === 'AUTH_REQUIRED' || err.code === 401)) {
          state.uid = '';
          state.user = null;
          syncAuthGateUI();
          var authErr = document.getElementById('seylom-ai-auth-err');
          if (authErr) {
            authErr.textContent = 'Please sign in to use Seylom Route Chat.';
            authErr.hidden = false;
          }
          return;
        }
        var fb = offlineFallback(text);
        state.messages.push({
          role: 'bot',
          text: fb.reply,
          routeTitle: fb.routeTitle,
          month: fb.month,
          travelers: fb.travelers,
          pace: fb.pace,
          stayTier: fb.stayTier,
          transport: fb.transport,
          estimatedUsdPerPerson: fb.estimatedUsdPerPerson,
          stops: fb.stops,
          followUpSuggestions: fb.followUpSuggestions
        });
      })
      .finally(function () {
        state.sending = false;
        saveSession();
        renderMessages();
      });
  }

  function bindQuickBuilder() {
    var toggle = document.getElementById('seylom-ai-builder-toggle');
    var panel = document.getElementById('ai-quick-builder');
    var submit = document.getElementById('ai-qb-submit');
    if (!toggle || !panel) return;

    toggle.addEventListener('click', function () {
      var nextOpen = panel.hidden;
      panel.hidden = !nextOpen;
      toggle.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
    });

    panel.querySelectorAll('[data-qb-group]').forEach(function (grp) {
      grp.querySelectorAll('.ai-qb-pill').forEach(function (pill) {
        pill.addEventListener('click', function () {
          grp.querySelectorAll('.ai-qb-pill').forEach(function (p) { p.classList.remove('is-active'); });
          pill.classList.add('is-active');
        });
      });
    });

    if (submit) {
      submit.addEventListener('click', function () {
        var parts = ['Design a Sri Lanka route for'];
        panel.querySelectorAll('[data-qb-group]').forEach(function (grp) {
          var act = grp.querySelector('.ai-qb-pill.is-active');
          if (act) parts.push(act.getAttribute('data-qb-val'));
        });
        sendMessage(parts.join(' '));
      });
    }
  }

  function mountDedicatedAiPage() {
    loadSession();
    bindQuickBuilder();

    document.querySelectorAll('[data-ai-view]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        setMobileView(tab.getAttribute('data-ai-view'));
      });
    });

    var startersBox = document.getElementById('seylom-ai-starters');
    if (startersBox) {
      startersBox.innerHTML = STARTER_PROMPTS.map(function (sp) {
        return '<button type="button" class="seylom-ai-chip" data-ai-starter="' + esc(sp.prompt) + '">' + esc(sp.label) + '</button>';
      }).join('');
      startersBox.querySelectorAll('[data-ai-starter]').forEach(function (chip) {
        chip.addEventListener('click', function () {
          sendMessage(chip.getAttribute('data-ai-starter'));
        });
      });
    }

    var resetBtn = document.getElementById('seylom-ai-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        resetWelcome(true);
        setMobileView('chat');
        renderMessages();
      });
    }

    var form = document.getElementById('seylom-ai-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = document.getElementById('seylom-ai-input');
        if (input) sendMessage(input.value);
      });
    }

    window.addEventListener('serendib:currency-change', function () {
      renderMessages();
    });

    var googleBtn = document.getElementById('seylom-ai-google-btn');
    var authErr = document.getElementById('seylom-ai-auth-err');
    if (googleBtn) {
      googleBtn.addEventListener('click', function () {
        if (authErr) authErr.hidden = true;
        if (window.SERENDIB_FIREBASE && typeof window.SERENDIB_FIREBASE.signInWithGoogle === 'function') {
          googleBtn.disabled = true;
          googleBtn.textContent = 'Signing in...';
          window.SERENDIB_FIREBASE.signInWithGoogle().catch(function (err) {
            if (authErr) {
              authErr.textContent = (err && err.message) ? err.message : 'Google sign-in was cancelled. Please try again.';
              authErr.hidden = false;
            }
          }).finally(function () {
            googleBtn.disabled = false;
            googleBtn.textContent = 'Continue with Google';
          });
        } else {
          window.location.href = './profile';
        }
      });
    }

    renderMessages();
    syncAuthGateUI();

    if (window.SERENDIB_FIREBASE && typeof window.SERENDIB_FIREBASE.onAuthChange === 'function') {
      window.SERENDIB_FIREBASE.onAuthChange(function (user) {
        state.user = user || null;
        var nextUid = (user && user.uid) ? String(user.uid) : '';
        if (nextUid === state.uid) {
          updateSyncBadge(user);
          syncAuthGateUI();
          return;
        }
        state.uid = nextUid;
        updateSyncBadge(user);
        syncAuthGateUI();

        if (!nextUid) {
          loadSession();
          renderMessages();
          return;
        }

        if (typeof window.SERENDIB_FIREBASE.loadUserAiChat === 'function') {
          window.SERENDIB_FIREBASE.loadUserAiChat()
            .then(function (cloud) {
              if (cloud && Array.isArray(cloud.messages) && cloud.messages.length > 1) {
                state.messages = cloud.messages.map(function (item) {
                  return Object.assign({}, item, {
                    stops: Array.isArray(item && item.stops) ? item.stops : [],
                    followUpSuggestions: Array.isArray(item && item.followUpSuggestions) ? item.followUpSuggestions : []
                  });
                });
                state.interactionId = cloud.interactionId || '';
                saveSession(false);
              } else {
                loadSession();
              }
              renderMessages();
            })
            .catch(function () {
              loadSession();
              renderMessages();
            });
        }
      });
    }
  }

  function mountPageLauncher() {
    if (!document.getElementById('seylom-ai-fab')) {
      var fab = document.createElement('a');
      fab.href = './ai';
      fab.id = 'seylom-ai-fab';
      fab.className = 'seylom-ai-fab';
      fab.setAttribute('aria-label', 'Open AI Sri Lanka Route Planner Page');
      fab.innerHTML =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>' +
        '</svg>' +
        '<span>AI Route Chat</span>';
      document.body.appendChild(fab);
    }

    var planIntro = document.querySelector('.plan-page .planner-block');
    if (planIntro && !document.getElementById('seylom-ai-inline-open')) {
      var bar = document.createElement('div');
      bar.style.marginBottom = '1rem';
      bar.innerHTML = '<a href="./ai" class="seylom-ai-inline-btn" id="seylom-ai-inline-open">Chat with AI Route Assistant &rarr;</a>';
      planIntro.parentNode.insertBefore(bar, planIntro);
    }
  }

  function init() {
    if (isAiPage()) {
      mountDedicatedAiPage();
    } else {
      mountPageLauncher();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
