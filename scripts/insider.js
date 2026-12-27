/* ==========================================================================
   Seylom Travels & Tours — Sri Lanka Insider Suite (7 Interactive Tools)
   1. Scenic Train Insider & 30-Day Ticket Opener
   2. Official Entrance Ticket & Safari Fee Calculator (Live Multi-Currency)
   3. Realistic Sri Lanka Drive-Time & Stopover Finder
   4. Monthly Wildlife & Whale Radar (12 Months)
   5. Show-to-Waiter Allergy & Spice Cards (EN / SI / TA Fullscreen)
   6. Transparent Chauffeur Included vs Excluded Policy
   7. Apps, Airport SIM, ATMs & One-Tap Emergency Survival Guide
   ========================================================================== */
(function () {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatUsdLive(usd) {
    var val = Math.round(Number(usd) || 0);
    var api = window.SerendibExtras || window.SERENDIB_EXTRAS;
    if (api && typeof api.formatPrice === 'function') {
      return api.formatPrice(val);
    }
    return '$' + val.toLocaleString('en-US') + ' USD';
  }

  /* ------------------------------------------------------------------------
     1. Scenic Train Guide Data & 30-Day Booking Opener
     ------------------------------------------------------------------------ */
  function renderTrainPanel(panel) {
    panel.innerHTML =
      '<p class="insider-panel__lead">The Kandy to Ella highland railway is one of the world\'s finest scenic rail journeys. Here is the exact insider detail most guidebooks leave out.</p>' +
      '<div class="insider-grid-3">' +
      '<article class="insider-card insider-card--dark">' +
      '<span class="insider-card__kicker">BEST SEAT SIDE</span>' +
      '<h3>Which Side to Sit On</h3>' +
      '<p><strong>Kandy &rarr; Nanu Oya:</strong> Sit on the <strong>Right side</strong> for sweeping tea valleys and waterfalls.</p>' +
      '<p><strong>Nanu Oya &rarr; Ella:</strong> Switch to the <strong>Left side</strong> for Nine Arch Bridge, cloud forests, and Haputale ridge views.</p>' +
      '</article>' +
      '<article class="insider-card">' +
      '<span class="insider-card__kicker">SEAT CLASSES</span>' +
      '<h3>2nd Class Reserved Wins</h3>' +
      '<ul class="insider-list">' +
      '<li><span class="insider-mark insider-mark--yes">&#10003;</span><span><strong>2nd Class Reserved:</strong> Guaranteed seat + windows that open wide for photographs and fresh mountain air.</span></li>' +
      '<li><span class="insider-mark insider-mark--yes">&#10003;</span><span><strong>1st Class A/C:</strong> Air-conditioned comfort, sealed glass windows (no open-window photos).</span></li>' +
      '<li><span class="insider-mark insider-mark--yes">&#10003;</span><span><strong>Observation Saloon:</strong> Rear panoramic window car on select morning departures.</span></li>' +
      '</ul>' +
      '</article>' +
      '<article class="insider-card">' +
      '<span class="insider-card__kicker">LUGGAGE &amp; CHAUFFEUR</span>' +
      '<h3>Travel Light on Board</h3>' +
      '<p>When you book a Seylom private chauffeur, you board the train with only a small daypack. Your driver carries your main suitcases overland and meets you right outside Ella or Nanu Oya station.</p>' +
      '</article>' +
      '</div>' +
      '<div class="train-calc-box">' +
      '<div>' +
      '<span class="insider-card__kicker" style="display:block; margin-bottom:0.2rem;">30-DAY RAIL TICKET OPENER</span>' +
      '<strong>When do Sri Lanka Railways tickets open for your date?</strong>' +
      '<div class="train-calc-result" id="train-open-result" style="margin-top:0.3rem; color:var(--accent-tea);">Pick your train date to see the exact 10:00 AM SLT release date.</div>' +
      '</div>' +
      '<input type="date" id="train-date-input" class="train-calc-input" aria-label="Planned train travel date" />' +
      '</div>';

    var inp = panel.querySelector('#train-date-input');
    var out = panel.querySelector('#train-open-result');
    if (inp && out) {
      var def = new Date();
      def.setDate(def.getDate() + 45);
      inp.value = def.toISOString().slice(0, 10);
      var updateTrainDate = function () {
        if (!inp.value) return;
        var dt = new Date(inp.value + 'T00:00:00');
        if (isNaN(dt.getTime())) return;
        var openDt = new Date(dt.getTime());
        openDt.setDate(openDt.getDate() - 30);
        var formatted = openDt.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
        var now = new Date();
        var status = openDt <= now
          ? 'Tickets are already open (book early — 2nd Class Reserved sells out fast).'
          : ('Official booking opens on ' + formatted + ' at 10:00 AM Sri Lanka Time.');
        out.textContent = status;
      };
      inp.addEventListener('change', updateTrainDate);
      updateTrainDate();
    }
  }

  /* ------------------------------------------------------------------------
     2. Official Entrance Ticket & Safari Fee Calculator
     ------------------------------------------------------------------------ */
  var TICKETS = [
    { id: 'sigiriya', name: 'Sigiriya Rock Fortress', adultUsd: 36, childUsd: 18, jeepUsd: 0, note: 'UNESCO Lion Rock + Museum', checked: true },
    { id: 'kandy-tooth', name: 'Temple of the Sacred Tooth (Kandy)', adultUsd: 7, childUsd: 0, jeepUsd: 0, note: 'Foreign visitor gate ticket', checked: true },
    { id: 'dambulla', name: 'Dambulla Cave Temple', adultUsd: 7, childUsd: 0, jeepUsd: 0, note: 'Golden Temple & painted caves', checked: false },
    { id: 'polonnaruwa', name: 'Polonnaruwa Ancient City', adultUsd: 30, childUsd: 15, jeepUsd: 0, note: 'Full archaeological complex', checked: false },
    { id: 'horton', name: 'Horton Plains National Park', adultUsd: 35, childUsd: 18, jeepUsd: 0, note: 'Gate fee + service & VAT', checked: false },
    { id: 'yala', name: 'Yala National Park (Half-Day Safari)', adultUsd: 43, childUsd: 22, jeepUsd: 65, note: 'Park gate ticket + private 4x4 jeep (up to 6 guests)', checked: true },
    { id: 'udawalawe', name: 'Udawalawe Elephant Safari', adultUsd: 40, childUsd: 20, jeepUsd: 55, note: 'Park gate ticket + private 4x4 jeep (up to 6 guests)', checked: false },
    { id: 'minneriya', name: 'Minneriya / Kaudulla Safari', adultUsd: 40, childUsd: 20, jeepUsd: 55, note: 'Elephant Gathering park ticket + private 4x4 jeep', checked: false }
  ];

  var ticketState = {
    adults: 2,
    children: 0,
    selected: { sigiriya: true, 'kandy-tooth': true, yala: true }
  };

  function renderTicketsPanel(panel) {
    var totalUsd = 0;
    var jeeps = Math.max(1, Math.ceil((ticketState.adults + ticketState.children) / 6));
    TICKETS.forEach(function (t) {
      if (!ticketState.selected[t.id]) return;
      totalUsd += (t.adultUsd * ticketState.adults) + (t.childUsd * ticketState.children) + (t.jeepUsd * jeeps);
    });

    panel.innerHTML =
      '<p class="insider-panel__lead">Know official Sri Lanka monument and national park fees before you arrive. Figures reflect standard foreign-visitor gate rates including park VAT and private safari jeep where noted.</p>' +
      '<div class="ticket-controls">' +
      '<div class="ticket-steppers">' +
      '<div class="ticket-stepper"><span>Adults</span>' +
      '<button type="button" data-tk-adj="adults" data-delta="-1" aria-label="Fewer adults">&minus;</button>' +
      '<span>' + ticketState.adults + '</span>' +
      '<button type="button" data-tk-adj="adults" data-delta="1" aria-label="More adults">+</button></div>' +
      '<div class="ticket-stepper"><span>Children (6–12)</span>' +
      '<button type="button" data-tk-adj="children" data-delta="-1" aria-label="Fewer children">&minus;</button>' +
      '<span>' + ticketState.children + '</span>' +
      '<button type="button" data-tk-adj="children" data-delta="1" aria-label="More children">+</button></div>' +
      '</div>' +
      '<div class="ticket-total-box">' +
      '<strong>' + esc(formatUsdLive(totalUsd)) + '</strong>' +
      '<span>Estimated official gate + safari jeep total</span>' +
      '</div></div>' +
      '<div class="ticket-grid">' +
      TICKETS.map(function (t) {
        var on = Boolean(ticketState.selected[t.id]);
        var lineUsd = (t.adultUsd * ticketState.adults) + (t.childUsd * ticketState.children) + (t.jeepUsd * jeeps);
        return (
          '<label class="ticket-item' + (on ? ' is-checked' : '') + '">' +
          '<input type="checkbox" data-tk-id="' + esc(t.id) + '"' + (on ? ' checked' : '') + ' />' +
          '<div class="ticket-item__body">' +
          '<div class="ticket-item__title"><span>' + esc(t.name) + '</span><span>' + esc(formatUsdLive(lineUsd)) + '</span></div>' +
          '<div class="ticket-item__sub">' + esc(t.note) + ' · Adult ' + esc(formatUsdLive(t.adultUsd)) + (t.jeepUsd ? (' + ' + esc(formatUsdLive(t.jeepUsd)) + '/jeep') : '') + '</div>' +
          '</div></label>'
        );
      }).join('') +
      '</div>';

    panel.querySelectorAll('[data-tk-adj]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var field = btn.getAttribute('data-tk-adj');
        var delta = Number(btn.getAttribute('data-delta'));
        if (field === 'adults') ticketState.adults = Math.min(20, Math.max(1, ticketState.adults + delta));
        if (field === 'children') ticketState.children = Math.min(12, Math.max(0, ticketState.children + delta));
        renderTicketsPanel(panel);
      });
    });

    panel.querySelectorAll('[data-tk-id]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        ticketState.selected[cb.getAttribute('data-tk-id')] = cb.checked;
        renderTicketsPanel(panel);
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Realistic Sri Lanka Drive-Time & Stopover Finder
     ------------------------------------------------------------------------ */
  var HUBS = [
    { id: 'colombo', name: 'Colombo / BIA Airport', lat: 7.08, lon: 79.88 },
    { id: 'sigiriya', name: 'Sigiriya & Dambulla', lat: 7.95, lon: 80.76 },
    { id: 'kandy', name: 'Kandy', lat: 7.29, lon: 80.63 },
    { id: 'nuwara-eliya', name: 'Nuwara Eliya', lat: 6.95, lon: 80.79 },
    { id: 'ella', name: 'Ella', lat: 6.87, lon: 81.05 },
    { id: 'yala', name: 'Yala / Tissamaharama', lat: 6.28, lon: 81.29 },
    { id: 'mirissa', name: 'Mirissa & Weligama', lat: 5.95, lon: 80.46 },
    { id: 'galle', name: 'Galle Fort', lat: 6.03, lon: 80.22 },
    { id: 'trinco', name: 'Trincomalee & Nilaveli', lat: 8.65, lon: 81.20 }
  ];

  var CURATED_LEGS = {
    'colombo|sigiriya': { hrs: '3.5 – 4 hrs', km: '165 km', road: 'Expressway + Cultural Highway', tip: 'Easy morning transfer straight from BIA Airport (avoiding Colombo city traffic).', stops: [['Kurunegala Lake', 'Fresh king coconut & coffee break'], ['Dambulla Cave Temple', 'Visit the 5 painted rock caves on the way into Sigiriya']] },
    'sigiriya|kandy': { hrs: '2.5 – 3 hrs', km: '90 km', road: 'Scenic Foothill Highway', tip: 'Depart after breakfast to reach Kandy in time for lunch and the evening temple ceremony.', stops: [['Dambulla Produce Market', 'Colorful island spice & tropical fruit stalls'], ['Matale Spice & Herbal Garden', 'Short guided walk through cinnamon, pepper & cardamom trees']] },
    'kandy|ella': { hrs: '4 – 4.5 hrs (or 6.5h train)', km: '135 km', road: 'Winding Tea Country Mountain Roads', tip: 'Best experienced by boarding the scenic blue train while your driver transfers your luggage.', stops: [['Ramboda Falls & Tea Factory', 'Fresh Ceylon tea tasting overlooking misty estates'], ['Nuwara Eliya Gregory Lake', 'Cool-climate lunch stop in Little England']] },
    'ella|yala': { hrs: '2.5 – 3 hrs', km: '105 km', road: 'Mountain Descent to Dry-Zone Plains', tip: 'Leave Ella by 10:00 AM to check in and join the 2:30 PM afternoon leopard safari.', stops: [['Ravana Falls', 'Quick roadside waterfall viewpoint just outside Ella'], ['Buduruwagala Rock Carvings', 'Peaceful 9th-century 15m stone Buddha statues in jungle silence']] },
    'yala|mirissa': { hrs: '2 – 2.5 hrs', km: '115 km', road: 'Southern Expressway (Fast)', tip: 'Smooth coastal highway — arrive by midday for a swim.', stops: [['Hummanaya Blowhole', 'Natural ocean blowhole along the south cliffs'], ['Hiriketiya Bay', 'Quick specialty coffee stop at the horseshoe surf cove']] },
    'galle|colombo': { hrs: '2 – 2.5 hrs', km: '145 km', road: 'Southern Expressway (E01)', tip: 'Fastest highway in Sri Lanka; allow 3 hrs to BIA Airport.', stops: [['Madu River Boat Safari', 'Mangrove islands & cinnamon-peeling village'], ['Kosgoda Turtle Hatchery', 'Coastal sea-turtle conservation stop']] },
    'sigiriya|trinco': { hrs: '2 – 2.5 hrs', km: '105 km', road: 'Straight Dry-Zone Highway', tip: 'Very smooth drive through Habarana forest reserves — watch for roadside wild elephants.', stops: [['Habarana Forest Stretch', 'Frequent elephant sightings near dawn/dusk'], ['Kanniya Hot Springs', 'Seven historic warm mineral wells just outside Trincomalee']] }
  };

  var driveState = { from: 'kandy', to: 'ella' };

  function computeLeg(aId, bId) {
    if (aId === bId) {
      return { hrs: '0 hrs', km: '0 km', road: 'Same Hub', tip: 'Select two different Sri Lanka hubs to calculate realistic driving time.', stops: [] };
    }
    var direct = CURATED_LEGS[aId + '|' + bId] || CURATED_LEGS[bId + '|' + aId];
    if (direct) return direct;

    var a = HUBS.filter(function (h) { return h.id === aId; })[0];
    var b = HUBS.filter(function (h) { return h.id === bId; })[0];
    var dLat = (b.lat - a.lat) * 111;
    var dLon = (b.lon - a.lon) * 110;
    var straightKm = Math.sqrt(dLat * dLat + dLon * dLon);
    var roadKm = Math.round(straightKm * 1.38);
    var isHill = ['kandy', 'nuwara-eliya', 'ella'].indexOf(aId) !== -1 || ['kandy', 'nuwara-eliya', 'ella'].indexOf(bId) !== -1;
    var avgSpeed = isHill ? 36 : 48;
    var hrsLow = Math.max(1, Math.round((roadKm / avgSpeed) * 2) / 2);
    var hrsHigh = hrsLow + 0.5;
    return {
      hrs: hrsLow + ' – ' + hrsHigh + ' hrs',
      km: '~' + roadKm + ' km',
      road: isHill ? 'Winding Highland & Regional Roads' : 'Regional Highway / Expressway Mix',
      tip: 'In Sri Lanka, average road speeds are 35–50 km/h outside expressways. Start by 8:30 AM for relaxed sightseeing.',
      stops: [
        ['Midway King Coconut & Tea Break', 'Local roadside stall or heritage tea lounge along the highway'],
        ['Scenic Photo Stop', 'Your private driver can pause anywhere safe for viewpoints or local fruit']
      ]
    };
  }

  function renderDrivesPanel(panel) {
    var leg = computeLeg(driveState.from, driveState.to);
    var optionsHtml = function (selectedId) {
      return HUBS.map(function (h) {
        return '<option value="' + esc(h.id) + '"' + (h.id === selectedId ? ' selected' : '') + '>' + esc(h.name) + '</option>';
      }).join('');
    };

    panel.innerHTML =
      '<p class="insider-panel__lead">Distances in Sri Lanka look short on a map, but mountain switchbacks and village roads mean 100 km often takes 3 hours. Check realistic driving times and curated en-route stops below.</p>' +
      '<div class="drive-form">' +
      '<div class="drive-field"><label for="drive-from">Starting Point</label><select id="drive-from" class="drive-select">' + optionsHtml(driveState.from) + '</select></div>' +
      '<div class="drive-field"><label for="drive-to">Destination</label><select id="drive-to" class="drive-select">' + optionsHtml(driveState.to) + '</select></div>' +
      '</div>' +
      '<div class="drive-result-card">' +
      '<div class="drive-stats">' +
      '<div class="drive-stat"><span>REALISTIC DRIVE TIME</span><strong>' + esc(leg.hrs) + '</strong></div>' +
      '<div class="drive-stat"><span>ROAD DISTANCE</span><strong>' + esc(leg.km) + '</strong></div>' +
      '<div class="drive-stat"><span>ROAD CHARACTER</span><strong>' + esc(leg.road) + '</strong></div>' +
      '</div>' +
      '<p style="margin:0 0 0.75rem; font-size:0.86rem; color:var(--ink-secondary);">' + esc(leg.tip) + '</p>' +
      (leg.stops.length
        ? '<span class="insider-card__kicker">RECOMMENDED EN-ROUTE STOPOVERS</span><div class="drive-stopovers">' +
          leg.stops.map(function (st) {
            return '<div class="drive-stopover"><strong>' + esc(st[0]) + '</strong><span>' + esc(st[1]) + '</span></div>';
          }).join('') + '</div>'
        : '') +
      '</div>';

    panel.querySelector('#drive-from').addEventListener('change', function (e) {
      driveState.from = e.target.value;
      renderDrivesPanel(panel);
    });
    panel.querySelector('#drive-to').addEventListener('change', function (e) {
      driveState.to = e.target.value;
      renderDrivesPanel(panel);
    });
  }

  /* ------------------------------------------------------------------------
     4. Monthly Wildlife & Whale Radar (12 Months)
     ------------------------------------------------------------------------ */
  var MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var wildlifeMonth = MONTHS[new Date().getMonth()] || 'FEB';

  function getWildlifeForMonth(m) {
    var southWhale = ['NOV', 'DEC', 'JAN', 'FEB', 'MAR', 'APR'].indexOf(m) !== -1;
    var eastWhale = ['MAY', 'JUN', 'JUL', 'AUG', 'SEP'].indexOf(m) !== -1;
    var gathering = ['JUL', 'AUG', 'SEP', 'OCT'].indexOf(m) !== -1;
    var yalaClosed = ['SEP', 'OCT'].indexOf(m) !== -1;
    var yalaPeak = ['FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL'].indexOf(m) !== -1;
    var turtlePeak = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL'].indexOf(m) !== -1;

    return [
      {
        kicker: 'WHALES & DOLPHINS',
        title: southWhale ? 'Mirissa (South Coast)' : (eastWhale ? 'Trincomalee (East Coast)' : 'Transition Month'),
        badge: (southWhale || eastWhale) ? 'PEAK SEASON' : 'CALM WATCH',
        badgeCls: (southWhale || eastWhale) ? 'is-peak' : 'is-good',
        body: southWhale
          ? 'Calm southern seas make Mirissa prime for Blue Whales, Sperm Whales, and spinner dolphin pods.'
          : (eastWhale
            ? 'Whales migrate to the sheltered northeast coast — morning boat trips from Trincomalee offer calm water and sightings.'
            : 'Inter-monsoon period; seas are shifting between coasts. Check morning sea conditions locally.')
      },
      {
        kicker: 'WILD ELEPHANTS',
        title: gathering ? 'Minneriya & Kaudulla ("The Gathering")' : 'Udawalawe National Park',
        badge: gathering ? 'WORLD-FAMOUS PEAK' : 'YEAR-ROUND',
        badgeCls: gathering ? 'is-peak' : 'is-good',
        body: gathering
          ? 'Dry-season grasses around Minneriya & Kaudulla tanks draw 150–300+ wild elephants together — Asia\'s largest elephant gathering.'
          : 'Udawalawe\'s open grasslands guarantee close-up elephant herd sightings every month of the year, ideal for families.'
      },
      {
        kicker: 'LEOPARDS & PARK STATUS',
        title: yalaClosed ? 'Yala Block 1 Drought Closure Alert' : 'Yala & Wilpattu National Parks',
        badge: yalaClosed ? 'USE ALTERNATIVE' : (yalaPeak ? 'PEAK SIGHTINGS' : 'OPEN'),
        badgeCls: yalaClosed ? 'is-warn' : (yalaPeak ? 'is-peak' : 'is-good'),
        body: yalaClosed
          ? 'Yala Block 1 typically closes for 4–6 weeks during Sept/Oct drought maintenance. Visit Wilpattu, Kumana, or Yala Block 5 instead.'
          : 'Dry waterholes bring leopards and sloth bears into the open at dawn. Book a 5:30 AM entry jeep for best sightings.'
      },
      {
        kicker: 'SEA TURTLES',
        title: 'Rekawa Beach & South Coast',
        badge: turtlePeak ? 'NESTING PEAK' : 'ACTIVE',
        badgeCls: turtlePeak ? 'is-peak' : 'is-good',
        body: 'Five endangered sea-turtle species nest naturally along Rekawa\'s protected dark beach after sunset (guided ethical night watches only).'
      }
    ];
  }

  function renderWildlifePanel(panel) {
    var cards = getWildlifeForMonth(wildlifeMonth);
    panel.innerHTML =
      '<p class="insider-panel__lead">Sri Lanka\'s dual-monsoon climate shifts whales and elephant herds across the island each season. Tap your travel month to see where wildlife is peaking.</p>' +
      '<div class="wildlife-months" role="group" aria-label="Choose month">' +
      MONTHS.map(function (m) {
        return '<button type="button" class="wildlife-month-btn' + (m === wildlifeMonth ? ' is-active' : '') + '" data-wl-month="' + m + '">' + m + '</button>';
      }).join('') +
      '</div>' +
      '<div class="insider-grid-2">' +
      cards.map(function (c) {
        return '<article class="insider-card">' +
          '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">' +
          '<span class="insider-card__kicker">' + esc(c.kicker) + '</span>' +
          '<span class="wildlife-status-pill ' + c.badgeCls + '">' + esc(c.badge) + '</span>' +
          '</div>' +
          '<h3>' + esc(c.title) + '</h3>' +
          '<p>' + esc(c.body) + '</p>' +
          '</article>';
      }).join('') +
      '</div>';

    panel.querySelectorAll('[data-wl-month]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        wildlifeMonth = btn.getAttribute('data-wl-month');
        renderWildlifePanel(panel);
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Show-to-Waiter Allergy & Dietary Flashcards (EN / SI / TA)
     ------------------------------------------------------------------------ */
  var DIETARY_CARDS = [
    {
      en: 'Mild / Very Little Chili',
      si: 'කරුණාකර මිරිස් ඉතා අඩුවෙන් දමා සාදන්න (කාරම් නැතිව).',
      ta: 'தயவுசெய்து மிளகாய் மிகவும் குறைவாகப் போட்டு சமைக்கவும் (காரம் வேண்டாம்).'
    },
    {
      en: 'Peanut & Tree Nut Allergy',
      si: 'මට රටකජු සහ ඇට වර්ග අසාත්මිකයි — කෑමට කිසිසේත්ම දමන්න එපා.',
      ta: 'எனக்கு நிலக்கடலை மற்றும் கொட்டை வகைகள் ஒவ்வாமை — உணவில் சேர்க்க வேண்டாம்.'
    },
    {
      en: 'Gluten-Free (No Wheat)',
      si: 'මට තිරිඟු පිටි (Gluten) අසාත්මිකයි. බත්, ආප්ප, හෝ ඉඳිආප්ප සුදුසුයි.',
      ta: 'எனக்கு கோதுமை மாவு (Gluten) ஒவ்வாமை. சாதம் அல்லது ஆப்பம் சிறந்தது.'
    },
    {
      en: '100% Vegan (No Dairy / Maldive Fish)',
      si: 'මස්, මාළු, උම්බලකඩ, බිත්තර, කිරි, ගිතෙල් කිසිවක් නැතිව සාදන්න.',
      ta: 'இறைச்சி, மீன், மாசி, முட்டை, பால், நெய் எதுவும் சேர்க்காமல் சமைக்கவும்.'
    },
    {
      en: 'Shellfish / Seafood Allergy',
      si: 'මට ඉස්සන්, කකුළුවන්, දැල්ලන් සහ මුහුදු ආහාර අසාත්මිකයි.',
      ta: 'எனக்கு இறால், நண்டு, கணவாய் மற்றும் கடல் உணவுகள் ஒவ்வாமை.'
    },
    {
      en: 'No MSG (Ajinomoto)',
      si: 'කරුණාකර අජිනොමොටෝ (MSG) නොදමා ආහාර පිළියෙළ කරන්න.',
      ta: 'தயவுசெய்து அஜினோமோட்டோ (MSG) சேர்க்காமல் சமைக்கவும்.'
    }
  ];

  var CUSTOM_DIETARY_KEY = 'seylom_custom_allergy_cards_v1';

  function getTranslateEndpoint() {
    var host = (window.location && window.location.hostname) || '';
    if (host === 'seylomlk.com' || host === 'www.seylomlk.com') {
      return '/api/translate-allergy-card';
    }
    return 'https://seylomlk.com/api/translate-allergy-card';
  }

  function loadCustomDietaryCards() {
    try {
      var raw = localStorage.getItem(CUSTOM_DIETARY_KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.filter(function (c) { return c && c.si; }) : [];
    } catch (_) {
      return [];
    }
  }

  function saveCustomDietaryCards(cards) {
    try {
      localStorage.setItem(CUSTOM_DIETARY_KEY, JSON.stringify(cards.slice(0, 20)));
    } catch (_) {}
  }

  function openDietaryFullscreen(card) {
    var backdrop = document.getElementById('dietary-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'dietary-modal-backdrop';
      backdrop.className = 'dietary-modal-backdrop';
      backdrop.innerHTML =
        '<div class="dietary-modal" role="dialog" aria-modal="true" aria-label="Show to Waiter Card">' +
        '<div class="dietary-modal__kicker">SHOW THIS SCREEN TO YOUR WAITER</div>' +
        '<div class="dietary-modal__title" id="dm-en"></div>' +
        '<div class="dietary-modal__orig" id="dm-orig"></div>' +
        '<div class="dietary-modal__si" id="dm-si"></div>' +
        '<div class="dietary-modal__ta" id="dm-ta"></div>' +
        '<button type="button" class="btn btn--primary" id="dm-close" style="min-width:140px; justify-content:center;">Close Card</button>' +
        '</div>';
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop || (e.target && e.target.id === 'dm-close')) backdrop.hidden = true;
      });
    }
    document.getElementById('dm-en').textContent = card.en || '';
    var origEl = document.getElementById('dm-orig');
    if (origEl) {
      if (card.original && card.original !== card.en) {
        origEl.textContent = card.original;
        origEl.hidden = false;
      } else {
        origEl.textContent = '';
        origEl.hidden = true;
      }
    }
    document.getElementById('dm-si').textContent = card.si || '';
    var taEl = document.getElementById('dm-ta');
    if (taEl) {
      taEl.textContent = card.ta || '';
      taEl.hidden = !card.ta;
    }
    backdrop.hidden = false;
  }

  function renderDietaryPanel(panel) {
    panel.innerHTML =
      '<p class="insider-panel__lead">Tap any card below to expand it full-screen in large Sinhala text so you can show it directly to restaurant staff anywhere in Sri Lanka. You can also add your own custom request in <strong>any language</strong> — it will be translated and displayed in clear Sinhala.</p>' +
      '<form class="dietary-composer" id="dietary-composer" novalidate>' +
      '<div class="dietary-composer__head">' +
      '<span class="insider-card__kicker">CUSTOM WAITER CARD &middot; ANY LANGUAGE &rarr; SINHALA</span>' +
      '<p class="dietary-composer__hint">Type your allergy, religious diet, or food note in English, French, German, Japanese, Arabic, Russian, or any other language.</p>' +
      '</div>' +
      '<div class="dietary-composer__row">' +
      '<input type="text" id="dietary-custom-input" class="dietary-composer__input" maxlength="220" placeholder="e.g. I am allergic to eggs &amp; sesame / Je suis allergique aux œufs / 卵アレルギーです" aria-label="Enter custom allergy or dietary request in any language">' +
      '<button type="submit" id="dietary-custom-submit" class="btn btn--primary dietary-composer__btn">Translate to Sinhala &amp; Add</button>' +
      '</div>' +
      '<div class="dietary-composer__status" id="dietary-custom-status" role="status" aria-live="polite"></div>' +
      '</form>' +
      '<div class="dietary-grid" id="dietary-cards-grid"></div>';

    var grid = panel.querySelector('#dietary-cards-grid');
    var form = panel.querySelector('#dietary-composer');
    var input = panel.querySelector('#dietary-custom-input');
    var submitBtn = panel.querySelector('#dietary-custom-submit');
    var statusEl = panel.querySelector('#dietary-custom-status');

    function drawCards() {
      var customCards = loadCustomDietaryCards();
      var allCards = customCards.map(function (c, idx) {
        return { card: c, isCustom: true, customIdx: idx };
      }).concat(DIETARY_CARDS.map(function (c, idx) {
        return { card: c, isCustom: false, baseIdx: idx };
      }));

      grid.innerHTML = allCards.map(function (entry, i) {
        var c = entry.card;
        var badgeHtml = entry.isCustom
          ? '<div class="dietary-card__top">' +
            '<span class="dietary-card__badge">CUSTOM &middot; ' + esc((c.lang || 'AUTO').toUpperCase()) + ' &rarr; SINHALA</span>' +
            '<span class="dietary-card__remove" role="button" tabindex="0" data-remove-custom="' + entry.customIdx + '" aria-label="Remove custom card">&times;</span>' +
            '</div>'
          : '';
        var origHtml = (entry.isCustom && c.original && c.original !== c.en)
          ? '<span class="dietary-card__orig">' + esc(c.original) + '</span>'
          : '';
        return '<button type="button" class="dietary-card' + (entry.isCustom ? ' dietary-card--custom' : '') + '" data-diet-all="' + i + '">' +
          badgeHtml +
          '<span class="dietary-card__en">' + esc(c.en) + '</span>' +
          origHtml +
          '<span class="dietary-card__si">' + esc(c.si) + '</span>' +
          (c.ta ? '<span class="dietary-card__ta">' + esc(c.ta) + '</span>' : '') +
          '<span class="dietary-card__cta">Tap to show full screen &rarr;</span>' +
          '</button>';
      }).join('');

      grid.querySelectorAll('[data-remove-custom]').forEach(function (rm) {
        function doRemove(ev) {
          ev.stopPropagation();
          ev.preventDefault();
          var idx = Number(rm.getAttribute('data-remove-custom'));
          var list = loadCustomDietaryCards();
          list.splice(idx, 1);
          saveCustomDietaryCards(list);
          drawCards();
          if (statusEl) {
            statusEl.textContent = 'Custom card removed.';
            statusEl.className = 'dietary-composer__status';
          }
        }
        rm.addEventListener('click', doRemove);
        rm.addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter' || ev.key === ' ') doRemove(ev);
        });
      });

      grid.querySelectorAll('[data-diet-all]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var entry = allCards[Number(btn.getAttribute('data-diet-all'))];
          if (entry && entry.card) openDietaryFullscreen(entry.card);
        });
      });
    }

    drawCards();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var rawText = (input.value || '').trim();
      if (!rawText) {
        statusEl.textContent = 'Please type an allergy or dietary note first.';
        statusEl.className = 'dietary-composer__status is-error';
        input.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Translating to Sinhala…';
      statusEl.textContent = 'Translating your note into clear Sri Lankan Sinhala…';
      statusEl.className = 'dietary-composer__status';

      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timerId = controller ? setTimeout(function () { controller.abort(); }, 35000) : null;

      fetch(getTranslateEndpoint(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ text: rawText }),
        signal: controller ? controller.signal : undefined
      })
        .then(function (r) {
          return r.text().then(function (txt) {
            var parsed = null;
            try { parsed = txt ? JSON.parse(txt) : null; } catch (_) {}
            return { ok: r.ok, status: r.status, data: parsed };
          });
        })
        .then(function (res) {
          if (!res.ok || !res.data || !res.data.ok || !res.data.card) {
            var errMsg = 'Could not translate right now. Please try again.';
            if (res.data && typeof res.data.error === 'string') {
              errMsg = res.data.error;
            } else if (res.data && res.data.error && typeof res.data.error.message === 'string') {
              errMsg = res.data.error.message;
            } else if (res.status === 504 || res.status === 502) {
              errMsg = 'Server took too long to respond. Please tap Translate again.';
            }
            throw new Error(errMsg);
          }
          var list = loadCustomDietaryCards();
          list.unshift(res.data.card);
          saveCustomDietaryCards(list);
          input.value = '';
          drawCards();
          statusEl.textContent = 'Added in Sinhala! Tap your new card below anytime to show it full screen.';
          statusEl.className = 'dietary-composer__status is-success';
        })
        .catch(function (err) {
          var msg = 'Could not translate right now. Please try again.';
          if (err && err.name === 'AbortError') {
            msg = 'Request timed out. Please tap Translate again.';
          } else if (err && typeof err.message === 'string' && err.message !== '[object Object]') {
            msg = err.message;
          }
          statusEl.textContent = msg;
          statusEl.className = 'dietary-composer__status is-error';
        })
        .finally(function () {
          if (timerId) clearTimeout(timerId);
          submitBtn.disabled = false;
          submitBtn.textContent = 'Translate to Sinhala & Add';
        });
    });
  }

  /* ------------------------------------------------------------------------
     6. Transparent Chauffeur Policy (Included vs Excluded)
     ------------------------------------------------------------------------ */
  function renderChauffeurPanel(panel) {
    panel.innerHTML =
      '<p class="insider-panel__lead">When you land in Sri Lanka with Seylom Travels &amp; Tours, we take complete care of you from airport arrival to departure — providing your dedicated private vehicle, licensed guide, and transparent all-in ground support with zero hidden charges.</p>' +
      '<div class="insider-grid-2">' +
      '<article class="insider-card">' +
      '<span class="insider-card__kicker">INCLUDED IN EVERY SEYLOM TRIP</span>' +
      '<h3>Always Covered &amp; Handled by Us</h3>' +
      '<ul class="insider-list">' +
      '<li><span class="insider-mark insider-mark--yes">&#10003;</span><span><strong>Airport Meet, Greet &amp; Drop-Off:</strong> Personal welcome inside Bandaranaike Airport (CMB) arrivals and timely return for your flight home.</span></li>' +
      '<li><span class="insider-mark insider-mark--yes">&#10003;</span><span><strong>Dedicated A/C Vehicle &amp; Licensed Guide:</strong> Private Sedan, SUV, High-Roof KDH Van, or Mini-Coach + licensed English/multilingual guide exclusively for your group.</span></li>' +
      '<li><span class="insider-mark insider-mark--yes">&#10003;</span><span><strong>Fuel, Tolls, Parking &amp; Driver Stay:</strong> All highway tolls, fuel, parking, and your guide\'s meals &amp; accommodation are 100% covered by us.</span></li>' +
      '<li><span class="insider-mark insider-mark--yes">&#10003;</span><span><strong>Luggage Transfer on Scenic Train Days:</strong> Ride the Ella train hands-free while your driver brings your bags to the arrival station.</span></li>' +
      '<li><span class="insider-mark insider-mark--yes">&#10003;</span><span><strong>24/7 On-Island Care:</strong> Flexible photo/food stops, dietary assistance, and round-the-clock trip coordinator support.</span></li>' +
      '</ul>' +
      '</article>' +
      '<article class="insider-card">' +
      '<span class="insider-card__kicker">FLEXIBLE EXTRAS (PRE-BOOKED OR PAY DIRECT)</span>' +
      '<h3>Tailored to How You Prefer</h3>' +
      '<ul class="insider-list">' +
      '<li><span class="insider-mark insider-mark--yes">&#10003;</span><span><strong>Monument, Train &amp; Safari Jeep Tickets:</strong> We can bundle all entrance permits, reserved train seats &amp; private 4x4 safari jeeps into your package — or let you pay official gate rates directly.</span></li>' +
      '<li><span class="insider-mark insider-mark--no">&times;</span><span><strong>Personal Meals Outside Hotel Plan:</strong> Daytime lunches, café stops, and personal drinks (your guide recommends clean, trusted local spots).</span></li>' +
      '<li><span class="insider-mark insider-mark--no">&times;</span><span><strong>Optional Experiences:</strong> Surf lessons, whale-watching boats, or Ayurveda spa sessions unless added to your itinerary.</span></li>' +
      '<li><span class="insider-mark insider-mark--no">&times;</span><span><strong>Voluntary Guide Tip:</strong> Always optional at the end of your journey (typically ' + esc(formatUsdLive(10)) + '–' + esc(formatUsdLive(15)) + ' per day for great care).</span></li>' +
      '</ul>' +
      '</article>' +
      '</div>';
  }

  /* ------------------------------------------------------------------------
     7. Apps, Airport SIM, ATMs & Survival Guide
     ------------------------------------------------------------------------ */
  function renderSurvivalPanel(panel) {
    panel.innerHTML =
      '<p class="insider-panel__lead">Everything practical for your first 24 hours after landing at Bandaranaike International Airport (CMB) — apps, mobile data, cash, and official 24/7 helplines.</p>' +
      '<div class="insider-grid-3">' +
      '<article class="insider-card">' +
      '<span class="insider-card__kicker">RIDE APPS</span>' +
      '<h3>PickMe &amp; Uber</h3>' +
      '<p>Download <strong>PickMe</strong> (Sri Lanka\'s local ride app) and <strong>Uber</strong> for metered tuk-tuks and short city rides in Colombo, Kandy, and Galle. In hill-country &amp; safari regions, pre-arranged private transport is essential.</p>' +
      '</article>' +
      '<article class="insider-card">' +
      '<span class="insider-card__kicker">MOBILE DATA &amp; ESIM</span>' +
      '<h3>Dialog &amp; Mobitel at BIA</h3>' +
      '<p>Official 24/7 <strong>Dialog</strong> and <strong>Mobitel</strong> counters sit right inside the Airport Arrival Lobby. Tourist SIM/eSIM packs (30–50 GB for 30 days) cost roughly ' + esc(formatUsdLive(6)) + '–' + esc(formatUsdLive(10)) + ' and activate in 5 minutes with your passport.</p>' +
      '</article>' +
      '<article class="insider-card">' +
      '<span class="insider-card__kicker">CASH &amp; TEMPLE RULES</span>' +
      '<h3>ATMs &amp; Photo Etiquette</h3>' +
      '<p><strong>Commercial Bank</strong>, <strong>Sampath Bank</strong>, and <strong>HNB</strong> ATMs reliably accept foreign Visa/Mastercard. Always decline "Dynamic Currency Conversion" and charge in LKR. At Buddhist temples, never pose with your back turned to a Buddha statue.</p>' +
      '</article>' +
      '</div>' +
      '<div class="emergency-strip">' +
      '<a href="tel:1912" class="emergency-call-btn"><span>24/7 Tourist Police</span> <strong>1912</strong></a>' +
      '<a href="tel:1990" class="emergency-call-btn"><span>Suwa Seriya Free Ambulance</span> <strong>1990</strong></a>' +
      '<a href="tel:119" class="emergency-call-btn"><span>Police Emergency</span> <strong>119</strong></a>' +
      '</div>';
  }

  /* ------------------------------------------------------------------------
     Mount & Tab Controller
     ------------------------------------------------------------------------ */
  var RENDERERS = {
    train: renderTrainPanel,
    tickets: renderTicketsPanel,
    drives: renderDrivesPanel,
    wildlife: renderWildlifePanel,
    dietary: renderDietaryPanel,
    chauffeur: renderChauffeurPanel,
    survival: renderSurvivalPanel
  };

  function init() {
    var root = document.getElementById('insider-suite');
    if (!root) return;

    var tabs = root.querySelectorAll('[data-insider-tab]');
    var panels = root.querySelectorAll('[data-insider-panel]');

    function activate(key) {
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-insider-tab') === key;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      panels.forEach(function (p) {
        var on = p.getAttribute('data-insider-panel') === key;
        p.hidden = !on;
        if (on && !p.dataset.rendered && RENDERERS[key]) {
          RENDERERS[key](p);
          p.dataset.rendered = '1';
        }
      });
    }

    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        activate(t.getAttribute('data-insider-tab'));
      });
    });

    window.addEventListener('serendib:currency-change', function () {
      ['tickets', 'chauffeur', 'survival'].forEach(function (k) {
        var p = root.querySelector('[data-insider-panel="' + k + '"]');
        if (p && p.dataset.rendered && RENDERERS[k]) {
          RENDERERS[k](p);
        }
      });
    });

    var initialTab = 'train';
    try {
      var params = new URLSearchParams(window.location.search || '');
      var requested = String(params.get('tool') || '').toLowerCase();
      if (requested && RENDERERS[requested]) initialTab = requested;
    } catch (_) {}

    activate(initialTab);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
