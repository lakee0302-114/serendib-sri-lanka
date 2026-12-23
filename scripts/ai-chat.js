/* Seylom Travels & Tours — Dedicated /ai Route Planner Page & Site Launcher */
(function () {
  'use strict';

  var CHAT_STORAGE_KEY = 'seylom_ai_chat_v1';
  var ROUTE_STORAGE_KEY = 'serendib_saved_route_v2';
  var NIGHTS_STORAGE_KEY = 'serendib_route_nights_v2';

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
    'hiriketiya': 'Hiriketiya Horseshoe Bay'
  };

  var STARTER_PROMPTS = [
    { label: '7N Couple: Train & Beach', prompt: '7 nights in February for a couple: scenic train, safari & beaches' },
    { label: '10N Grand Island', prompt: '10 nights grand Sri Lanka highlights with culture, hills & coast' },
    { label: '6N July East Coast', prompt: '6 nights in July: Cultural Triangle & sunny East Coast beaches' },
    { label: '8N Family Safari & Beach', prompt: '8 nights relaxed family trip with elephants, tea country & beach' }
  ];

  var state = {
    sending: false,
    uid: '',
    interactionId: '',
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
        text: 'Ayubowan! Tell me how many nights you have, your travel month, and what you enjoy (beaches, scenic train, wildlife safaris, heritage, or tea country) — I will design a custom Sri Lanka route you can load directly into the Trip Planner.',
        stops: [],
        routeTitle: '',
        month: ''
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
      kicker.textContent = state.uid ? 'SEYLOM AI · SAVED TO ACCOUNT' : 'SEYLOM AI ASSISTANT';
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

  function offlineFallback(message) {
    var q = String(message || '').toLowerCase();
    var m = q.match(/(\d{1,2})/);
    var target = m ? Math.min(18, Math.max(3, parseInt(m[1], 10))) : 7;
    var isEast = /\b(may|jun|jul|aug|sep|east|trinco|nilaveli|arugam)\b/i.test(q);
    var base = isEast
      ? [
          { id: 'sigiriya', nights: 2, reason: 'Cultural Triangle fortress & heritage' },
          { id: 'kandy', nights: 1, reason: 'Temple of the Tooth & highland gateway' },
          { id: 'nilaveli', nights: 2, reason: 'Calm east-coast beach & coral reef' },
          { id: 'ella', nights: 2, reason: 'Tea estates & Nine Arch Bridge' }
        ]
      : [
          { id: 'sigiriya', nights: 2, reason: 'Ancient rock fortress & cave temples' },
          { id: 'kandy', nights: 1, reason: 'Sacred hill capital & train departure' },
          { id: 'ella', nights: 2, reason: 'Scenic hill-country train & tea viewpoints' },
          { id: 'yala', nights: 1, reason: 'Leopard & elephant jeep safari' },
          { id: 'galle', nights: 1, reason: 'Dutch Fort & southern beaches' }
        ];
    var sum = 0;
    var stops = [];
    for (var i = 0; i < base.length; i++) {
      if (sum >= target) break;
      var n = Math.max(1, Math.min(base[i].nights, target - sum));
      stops.push({ id: base[i].id, nights: n, reason: base[i].reason });
      sum += n;
    }
    if (sum < target && stops.length) stops[stops.length - 1].nights += (target - sum);
    return {
      reply: 'Here is a balanced ' + target + '-night Sri Lanka route matched to smooth driving times. Tap the button below to load it into your Trip Planner.',
      routeTitle: target + '-Night Sri Lanka Route',
      month: isEast ? 'JUL' : 'FEB',
      stops: stops
    };
  }

  function applyRouteToPlanner(stops, month) {
    if (!Array.isArray(stops) || !stops.length) return;
    var ids = [];
    var nightsMap = {};
    try {
      nightsMap = JSON.parse(localStorage.getItem(NIGHTS_STORAGE_KEY) || '{}') || {};
    } catch (e) { nightsMap = {}; }

    stops.forEach(function (s) {
      if (!s || !s.id) return;
      ids.push(s.id);
      nightsMap[s.id] = Math.min(7, Math.max(1, Number(s.nights) || 2));
    });

    try {
      localStorage.setItem(ROUTE_STORAGE_KEY, JSON.stringify(ids));
      localStorage.setItem(NIGHTS_STORAGE_KEY, JSON.stringify(nightsMap));
    } catch (e) {}

    window.location.href = './plan?ai=1';
  }

  function buildRouteCardHtml(m, idxAttr) {
    var totalN = m.stops.reduce(function (acc, s) { return acc + (Number(s.nights) || 1); }, 0);
    return (
      '<div class="seylom-ai-route-card">' +
      '<div class="seylom-ai-route-card__head">' +
      '<span class="seylom-ai-route-card__title">' + esc(m.routeTitle || 'Suggested Sri Lanka Route') + '</span>' +
      '<span class="seylom-ai-route-card__meta">' + totalN + 'N' + (m.month ? ' · ' + esc(m.month) : '') + '</span>' +
      '</div>' +
      '<ul class="seylom-ai-route-stops">' +
      m.stops.map(function (s, sIdx) {
        return '<li><strong>' + (sIdx + 1) + '. ' + esc(resolveStopLabel(s.id)) + ' · ' + esc(s.nights) + (Number(s.nights) === 1 ? ' night' : ' nights') + '</strong>' +
          (s.reason ? '<span>' + esc(s.reason) + '</span>' : '') + '</li>';
      }).join('') +
      '</ul>' +
      '<button type="button" class="seylom-ai-apply-btn" data-ai-apply="' + idxAttr + '">Load Route into Trip Planner &rarr;</button>' +
      '</div>'
    );
  }

  function renderAsidePreview() {
    var aside = document.getElementById('seylom-ai-live-route');
    if (!aside) return;
    var latestIdx = -1;
    for (var i = state.messages.length - 1; i >= 0; i--) {
      if (state.messages[i] && state.messages[i].role === 'bot' && Array.isArray(state.messages[i].stops) && state.messages[i].stops.length) {
        latestIdx = i;
        break;
      }
    }
    if (latestIdx === -1) {
      aside.innerHTML =
        '<span class="mono-label" style="color:var(--accent-terracotta); display:block; margin-bottom:0.35rem;">LIVE ROUTE DRAFT</span>' +
        '<h2 class="display-serif" style="font-size:1.3rem; margin:0 0 0.5rem;">Your AI Route Blueprint</h2>' +
        '<p style="margin:0; font-size:0.86rem; color:var(--ink-secondary); line-height:1.55;">Ask for an itinerary on the left (in English, Sinhala, or any language) — your suggested Sri Lanka stops and nights will appear here, ready to load straight into the Trip Planner.</p>';
      return;
    }
    var msg = state.messages[latestIdx];
    aside.innerHTML =
      '<span class="mono-label" style="color:var(--accent-tea); display:block; margin-bottom:0.35rem;">LATEST AI ROUTE</span>' +
      buildRouteCardHtml(msg, latestIdx);
    var btn = aside.querySelector('[data-ai-apply]');
    if (btn) {
      btn.addEventListener('click', function () {
        applyRouteToPlanner(msg.stops, msg.month);
      });
    }
  }

  function renderMessages() {
    var box = document.getElementById('seylom-ai-messages');
    if (!box) return;
    var html = state.messages.map(function (m, idx) {
      if (m.role === 'user') {
        return '<div class="seylom-ai-msg seylom-ai-msg--user">' + esc(m.text) + '</div>';
      }
      var routeHtml = (Array.isArray(m.stops) && m.stops.length) ? buildRouteCardHtml(m, idx) : '';
      return '<div class="seylom-ai-msg seylom-ai-msg--bot">' + esc(m.text) + routeHtml + '</div>';
    }).join('');

    if (state.sending) {
      html += '<div class="seylom-ai-msg seylom-ai-msg--bot seylom-ai-typing">Designing your Sri Lanka route...</div>';
    }
    box.innerHTML = html;
    box.scrollTop = box.scrollHeight;

    box.querySelectorAll('[data-ai-apply]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-ai-apply'));
        var msg = state.messages[idx];
        if (msg && Array.isArray(msg.stops)) {
          applyRouteToPlanner(msg.stops, msg.month);
        }
      });
    });

    var sendBtn = document.getElementById('seylom-ai-send');
    if (sendBtn) sendBtn.disabled = state.sending;
    renderAsidePreview();
  }

  function sendMessage(rawText) {
    var text = String(rawText || '').trim();
    if (!text || state.sending) return;

    state.messages.push({ role: 'user', text: text });
    state.sending = true;
    saveSession();
    renderMessages();

    var input = document.getElementById('seylom-ai-input');
    if (input) input.value = '';

    fetch(getEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        message: text,
        previousInteractionId: state.interactionId || ''
      })
    })
      .then(function (res) {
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
          stops: Array.isArray(data.stops) ? data.stops : []
        });
      })
      .catch(function () {
        var fb = offlineFallback(text);
        state.messages.push({
          role: 'bot',
          text: fb.reply,
          routeTitle: fb.routeTitle,
          month: fb.month,
          stops: fb.stops
        });
      })
      .finally(function () {
        state.sending = false;
        saveSession();
        renderMessages();
      });
  }

  function mountDedicatedAiPage() {
    loadSession();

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

    renderMessages();

    if (window.SERENDIB_FIREBASE && typeof window.SERENDIB_FIREBASE.onAuthChange === 'function') {
      window.SERENDIB_FIREBASE.onAuthChange(function (user) {
        var nextUid = (user && user.uid) ? String(user.uid) : '';
        if (nextUid === state.uid) {
          updateSyncBadge(user);
          return;
        }
        var guestMessages = (!state.uid && state.messages.length > 1) ? state.messages.slice() : null;
        var guestInteractionId = (!state.uid && state.interactionId) ? state.interactionId : '';
        state.uid = nextUid;
        updateSyncBadge(user);

        if (!nextUid) {
          loadSession();
          renderMessages();
          return;
        }

        if (typeof window.SERENDIB_FIREBASE.loadUserAiChat === 'function') {
          window.SERENDIB_FIREBASE.loadUserAiChat().then(function (cloud) {
            if (cloud && Array.isArray(cloud.messages) && cloud.messages.length > 1) {
              state.messages = cloud.messages;
              state.interactionId = cloud.interactionId || '';
              saveSession(false);
            } else if (guestMessages && guestMessages.length > 1) {
              state.messages = guestMessages;
              state.interactionId = guestInteractionId;
              saveSession(true);
            } else {
              loadSession();
            }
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
