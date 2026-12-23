/* Seylom Travels & Tours — Gemini AI Route Planner Assistant */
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
    '7 nights in February for a couple: scenic train, safari & beaches',
    '10 nights grand Sri Lanka highlights with culture, hills & coast',
    '6 nights in July: Cultural Triangle & sunny East Coast beaches',
    '8 nights relaxed family trip with elephants, tea country & beach'
  ];

  var state = {
    open: false,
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

  function updateSyncBadge() {
    var kicker = document.getElementById('seylom-ai-kicker');
    if (!kicker) return;
    kicker.textContent = state.uid ? 'SEYLOM AI · SAVED TO ACCOUNT' : 'SEYLOM AI ASSISTANT';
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

  function applyRouteToPlanner(stops, month, btnEl) {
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

    var handled = false;
    try {
      var ev = new CustomEvent('serendib:ai-apply-route', {
        detail: { stops: stops, stopIds: ids, nightsMap: nightsMap, month: month || '' }
      });
      window.dispatchEvent(ev);
      if (window.__SEYLOM_PLANNER_HANDLED_AI) handled = true;
    } catch (e) {}

    if (btnEl) {
      btnEl.textContent = 'Loaded into Trip Planner';
    }
    closeSheet();

    var isPlanPage = document.body && document.body.classList.contains('plan-page');
    if (!isPlanPage && !handled) {
      window.location.href = './plan?ai=1';
    }
  }

  function buildMessagesHtml() {
    var html = state.messages.map(function (m, idx) {
      if (m.role === 'user') {
        return '<div class="seylom-ai-msg seylom-ai-msg--user">' + esc(m.text) + '</div>';
      }
      var routeHtml = '';
      if (Array.isArray(m.stops) && m.stops.length) {
        var totalN = m.stops.reduce(function (acc, s) { return acc + (Number(s.nights) || 1); }, 0);
        routeHtml =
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
          '<button type="button" class="seylom-ai-apply-btn" data-ai-apply="' + idx + '">Load Route into Trip Planner &rarr;</button>' +
          '</div>';
      }
      return '<div class="seylom-ai-msg seylom-ai-msg--bot">' + esc(m.text) + routeHtml + '</div>';
    }).join('');

    if (state.sending) {
      html += '<div class="seylom-ai-msg seylom-ai-msg--bot seylom-ai-typing">Designing your Sri Lanka route...</div>';
    }
    return html;
  }

  function renderMessages() {
    var box = document.getElementById('seylom-ai-messages');
    if (!box) return;
    box.innerHTML = buildMessagesHtml();
    box.scrollTop = box.scrollHeight;

    box.querySelectorAll('[data-ai-apply]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-ai-apply'));
        var msg = state.messages[idx];
        if (msg && Array.isArray(msg.stops)) {
          applyRouteToPlanner(msg.stops, msg.month, btn);
        }
      });
    });

    var sendBtn = document.getElementById('seylom-ai-send');
    if (sendBtn) sendBtn.disabled = state.sending;
  }

  function openSheet() {
    var sheet = document.getElementById('seylom-ai-sheet');
    var backdrop = document.getElementById('seylom-ai-backdrop');
    if (!sheet || !backdrop) return;
    state.open = true;
    sheet.hidden = false;
    backdrop.hidden = false;
    document.body.classList.add('ai-chat-open');
    renderMessages();
    var input = document.getElementById('seylom-ai-input');
    if (input && window.matchMedia('(hover: hover)').matches) {
      setTimeout(function () { input.focus(); }, 80);
    }
  }

  function closeSheet() {
    var sheet = document.getElementById('seylom-ai-sheet');
    var backdrop = document.getElementById('seylom-ai-backdrop');
    state.open = false;
    if (sheet) sheet.hidden = true;
    if (backdrop) backdrop.hidden = true;
    document.body.classList.remove('ai-chat-open');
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

  function mountWidget() {
    if (document.getElementById('seylom-ai-fab')) return;
    loadSession();

    var fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'seylom-ai-fab';
    fab.className = 'seylom-ai-fab';
    fab.setAttribute('aria-label', 'Open AI Sri Lanka Route Planner');
    fab.innerHTML =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>' +
      '</svg>' +
      '<span>AI Route Chat</span>';

    var backdrop = document.createElement('div');
    backdrop.id = 'seylom-ai-backdrop';
    backdrop.className = 'seylom-ai-backdrop';
    backdrop.hidden = true;

    var sheet = document.createElement('section');
    sheet.id = 'seylom-ai-sheet';
    sheet.className = 'seylom-ai-sheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-label', 'Seylom AI Route Planner');
    sheet.hidden = true;

    sheet.innerHTML =
      '<header class="seylom-ai-head">' +
      '<div class="seylom-ai-head__title">' +
      '<span class="seylom-ai-head__kicker" id="seylom-ai-kicker">SEYLOM AI ASSISTANT</span>' +
      '<span class="seylom-ai-head__name">Sri Lanka Route Planner</span>' +
      '</div>' +
      '<div class="seylom-ai-head__actions">' +
      '<button type="button" class="seylom-ai-icon-btn" id="seylom-ai-reset" title="Start new chat">Reset</button>' +
      '<button type="button" class="seylom-ai-icon-btn seylom-ai-icon-btn--close" id="seylom-ai-close" aria-label="Close AI chat">&times;</button>' +
      '</div>' +
      '</header>' +
      '<div class="seylom-ai-starters" id="seylom-ai-starters">' +
      STARTER_PROMPTS.map(function (sp, idx) {
        var shortLabels = ['7N Couple: Train & Beach', '10N Grand Island', '6N July East Coast', '8N Family Safari & Beach'];
        return '<button type="button" class="seylom-ai-chip" data-ai-starter="' + esc(sp) + '">' + esc(shortLabels[idx] || sp) + '</button>';
      }).join('') +
      '</div>' +
      '<div class="seylom-ai-messages" id="seylom-ai-messages" aria-live="polite"></div>' +
      '<form class="seylom-ai-form" id="seylom-ai-form" novalidate>' +
      '<input type="text" id="seylom-ai-input" class="seylom-ai-input" maxlength="600" placeholder="Ask about routes, days, weather..." autocomplete="off" />' +
      '<button type="submit" class="seylom-ai-send" id="seylom-ai-send">Send</button>' +
      '</form>';

    document.body.appendChild(fab);
    document.body.appendChild(backdrop);
    document.body.appendChild(sheet);

    fab.addEventListener('click', openSheet);
    backdrop.addEventListener('click', closeSheet);
    document.getElementById('seylom-ai-close').addEventListener('click', closeSheet);
    document.getElementById('seylom-ai-reset').addEventListener('click', function () {
      resetWelcome(true);
      renderMessages();
    });

    if (window.SERENDIB_FIREBASE && typeof window.SERENDIB_FIREBASE.onAuthChange === 'function') {
      window.SERENDIB_FIREBASE.onAuthChange(function (user) {
        var nextUid = (user && user.uid) ? String(user.uid) : '';
        if (nextUid === state.uid) {
          updateSyncBadge();
          return;
        }
        var guestMessages = (!state.uid && state.messages.length > 1) ? state.messages.slice() : null;
        var guestInteractionId = (!state.uid && state.interactionId) ? state.interactionId : '';
        state.uid = nextUid;
        updateSyncBadge();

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

    sheet.querySelectorAll('[data-ai-starter]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        sendMessage(chip.getAttribute('data-ai-starter'));
      });
    });

    document.getElementById('seylom-ai-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var input = document.getElementById('seylom-ai-input');
      if (input) sendMessage(input.value);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.open) closeSheet();
    });

    // Inject inline "Chat with AI to Build Route" button on /plan page header if present
    var planIntro = document.querySelector('.plan-page .planner-block');
    if (planIntro && !document.getElementById('seylom-ai-inline-open')) {
      var bar = document.createElement('div');
      bar.style.marginBottom = '1rem';
      bar.innerHTML = '<button type="button" class="seylom-ai-inline-btn" id="seylom-ai-inline-open">Chat with AI Route Assistant &rarr;</button>';
      planIntro.parentNode.insertBefore(bar, planIntro);
      document.getElementById('seylom-ai-inline-open').addEventListener('click', openSheet);
    }
  }

  window.SEYLOM_AI_CHAT = {
    open: openSheet,
    close: closeSheet
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountWidget);
  } else {
    mountWidget();
  }
})();
