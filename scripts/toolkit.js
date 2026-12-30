/* Seylom Travels - Traveler Toolkit (phrasebook, costs, etiquette, packing, time) */

(function () {
  'use strict';

  var CHECKED_ON = 'December 2026';
  var PACK_STORAGE_KEY = 'serendib_packing_v1';
  var CUSTOM_PHRASES_KEY = 'seylom_custom_phrases_v1';

  function getPhraseEndpoint() {
    var host = (window.location && window.location.hostname) || '';
    if (host === 'seylomlk.com' || host === 'www.seylomlk.com') {
      return '/api/translate-phrase';
    }
    return 'https://seylomlk.com/api/translate-phrase';
  }

  function loadCustomPhrases() {
    try {
      var raw = JSON.parse(localStorage.getItem(CUSTOM_PHRASES_KEY) || '[]');
      return Array.isArray(raw) ? raw.filter(function (p) { return p && p.si && p.ta; }) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomPhrases(list) {
    try {
      localStorage.setItem(CUSTOM_PHRASES_KEY, JSON.stringify(list.slice(0, 30)));
    } catch (e) {}
  }

  function openPhraseFullscreen(p) {
    var backdrop = document.getElementById('phrase-fs-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'phrase-fs-backdrop';
      backdrop.className = 'phrase-fs-backdrop';
      backdrop.innerHTML =
        '<div class="phrase-fs-modal" role="dialog" aria-modal="true" aria-label="Full-screen phrase preview">' +
        '<div class="phrase-fs-modal__kicker">SHOW OR SAY THIS PHRASE</div>' +
        '<div class="phrase-fs-modal__en" id="pfs-en"></div>' +
        '<div class="phrase-fs-modal__orig" id="pfs-orig"></div>' +
        '<div class="phrase-fs-modal__box">' +
        '<span class="phrase-fs-modal__tag">SINHALA</span>' +
        '<div class="phrase-fs-modal__script" id="pfs-si" lang="si"></div>' +
        '<div class="phrase-fs-modal__say" id="pfs-si-say"></div>' +
        '</div>' +
        '<div class="phrase-fs-modal__box">' +
        '<span class="phrase-fs-modal__tag">TAMIL</span>' +
        '<div class="phrase-fs-modal__script" id="pfs-ta" lang="ta"></div>' +
        '<div class="phrase-fs-modal__say" id="pfs-ta-say"></div>' +
        '</div>' +
        '<button type="button" class="btn btn--primary" id="pfs-close" style="min-width:140px;justify-content:center;">Close</button>' +
        '</div>';
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click', function (ev) {
        if (ev.target === backdrop || (ev.target && ev.target.id === 'pfs-close')) {
          backdrop.hidden = true;
        }
      });
    }
    document.getElementById('pfs-en').textContent = p.en || '';
    var origEl = document.getElementById('pfs-orig');
    if (origEl) {
      if (p.original && p.original !== p.en) {
        origEl.textContent = p.original;
        origEl.hidden = false;
      } else {
        origEl.textContent = '';
        origEl.hidden = true;
      }
    }
    document.getElementById('pfs-si').textContent = p.si || '';
    document.getElementById('pfs-si-say').textContent = p.siSay || '';
    document.getElementById('pfs-ta').textContent = p.ta || '';
    document.getElementById('pfs-ta-say').textContent = p.taSay || '';
    backdrop.hidden = false;
  }

  /* ------------------------------------------------------------------------
     Phrasebook: English, Sinhala and Tamil with easy pronunciation
     ------------------------------------------------------------------------ */
  var PHRASE_GROUPS = [
    { id: 'basics', label: 'Basics' },
    { id: 'shopping', label: 'Shopping' },
    { id: 'food', label: 'Food' },
    { id: 'travel', label: 'Getting around' },
    { id: 'emergency', label: 'Emergency' }
  ];

  var PHRASES = [
    { g: 'basics', en: 'Hello (a warm greeting)', si: 'ආයුබෝවන්', siSay: 'aa-yu-bo-wan', ta: 'வணக்கம்', taSay: 'va-nak-kam' },
    { g: 'basics', en: 'Thank you', si: 'ස්තූතියි', siSay: 'sthoo-thi-yi', ta: 'நன்றி', taSay: 'nan-dri' },
    { g: 'basics', en: 'Yes', si: 'ඔව්', siSay: 'ow', ta: 'ஆம்', taSay: 'aam' },
    { g: 'basics', en: 'No', si: 'නැහැ', siSay: 'nae-hae', ta: 'இல்லை', taSay: 'il-lai' },
    { g: 'basics', en: 'Please', si: 'කරුණාකර', siSay: 'ka-ru-naa-ka-ra', ta: 'தயவுசெய்து', taSay: 'tha-ya-vu-sey-dhu' },
    { g: 'basics', en: 'Sorry / Excuse me', si: 'සමාවෙන්න', siSay: 'sa-maa-wen-na', ta: 'மன்னிக்கவும்', taSay: 'man-nik-ka-vum' },
    { g: 'basics', en: 'How are you?', si: 'කොහොමද?', siSay: 'ko-ho-ma-da', ta: 'எப்படி இருக்கிறீர்கள்?', taSay: 'ep-pa-di i-ruk-ki-reer-gal' },
    { g: 'basics', en: 'My name is …', si: 'මගේ නම …', siSay: 'ma-gay na-ma …', ta: 'என் பெயர் …', taSay: 'en pe-yar …' },
    { g: 'basics', en: 'Goodbye (I will go and come back)', si: 'ගිහින් එන්නම්', siSay: 'gi-hin en-nam', ta: 'போய் வருகிறேன்', taSay: 'poi va-ru-gi-ren' },

    { g: 'shopping', en: 'How much is this?', si: 'මේක කීයද?', siSay: 'may-ka kee-ya-da', ta: 'இது எவ்வளவு?', taSay: 'i-dhu ev-va-la-vu' },
    { g: 'shopping', en: 'That is too expensive', si: 'ගොඩක් ගණන්', siSay: 'go-dak ga-nan', ta: 'ரொம்ப விலை', taSay: 'rom-ba vi-lai' },
    { g: 'shopping', en: 'Can you lower the price a little?', si: 'ටිකක් අඩු කරන්න පුළුවන්ද?', siSay: 'ti-kak a-du ka-ran-na pu-lu-wan-da', ta: 'கொஞ்சம் குறைக்க முடியுமா?', taSay: 'kon-jam ku-raik-ka mu-di-yu-maa' },

    { g: 'food', en: 'Not too spicy, please', si: 'සැර අඩුවෙන්', siSay: 'sae-ra a-du-wen', ta: 'காரம் குறைவாக', taSay: 'kaa-ram ku-rai-vaa-ga' },
    { g: 'food', en: 'Water', si: 'වතුර', siSay: 'wa-thu-ra', ta: 'தண்ணீர்', taSay: 'than-neer' },
    { g: 'food', en: 'Very tasty!', si: 'රසයි!', siSay: 'ra-sai', ta: 'நல்ல ருசி!', taSay: 'nal-la ru-si' },
    { g: 'food', en: 'The bill, please', si: 'බිල දෙන්න', siSay: 'bi-la den-na', ta: 'பில் கொடுங்கள்', taSay: 'bil ko-dun-gal' },
    { g: 'food', en: 'I don’t eat meat or fish', si: 'මම මස් මාළු කන්නේ නැහැ', siSay: 'ma-ma mas maa-lu kan-nay nae-hae', ta: 'நான் சைவம்', taSay: 'naan sai-vam' },

    { g: 'travel', en: 'Where is the toilet?', si: 'වැසිකිළිය කොහෙද?', siSay: 'wae-si-ki-li-ya ko-he-da', ta: 'கழிவறை எங்கே?', taSay: 'ka-zhi-va-rai en-gay' },
    { g: 'travel', en: 'Go straight', si: 'කෙළින්ම යන්න', siSay: 'ke-lin-ma yan-na', ta: 'நேராக போங்கள்', taSay: 'nay-raa-ga pon-gal' },
    { g: 'travel', en: 'Stop here, please', si: 'මෙතන නවත්තන්න', siSay: 'me-tha-na na-wat-tan-na', ta: 'இங்கே நிறுத்துங்கள்', taSay: 'in-gay ni-rut-thun-gal' },
    { g: 'travel', en: 'Please use the meter', si: 'මීටරේ දාන්න', siSay: 'mee-ta-ray daan-na', ta: 'மீட்டர் போடுங்கள்', taSay: 'mee-ter po-dun-gal' },

    { g: 'emergency', en: 'Help!', si: 'උදව් කරන්න!', siSay: 'u-daw ka-ran-na', ta: 'உதவி!', taSay: 'u-dha-vi' },
    { g: 'emergency', en: 'Please call the police', si: 'පොලිසියට කතා කරන්න', siSay: 'po-li-si-ya-ta ka-thaa ka-ran-na', ta: 'போலீஸை அழையுங்கள்', taSay: 'po-lee-sai a-zhai-yun-gal' },
    { g: 'emergency', en: 'I need a doctor', si: 'මට දොස්තර කෙනෙක් ඕනේ', siSay: 'ma-ta dos-tha-ra ke-nek o-nay', ta: 'எனக்கு டாக்டர் வேண்டும்', taSay: 'e-nak-ku daak-tar vayn-dum' },
    { g: 'emergency', en: 'Hospital', si: 'රෝහල', siSay: 'ro-ha-la', ta: 'மருத்துவமனை', taSay: 'ma-rut-thu-va-ma-nai' }
  ];

  /* ------------------------------------------------------------------------
     Typical costs (ranges, checked December 2026). LKR unless usd given.
     ------------------------------------------------------------------------ */
  var COSTS = [
    { item: 'Bottled water, 1.5 litres', lkr: [120, 150], note: 'Government maximum retail price is Rs 150 (June 2026 gazette). Do not pay more in shops.' },
    { item: 'Rice & curry at a local eatery', lkr: [400, 900], note: 'Lunch packets are cheapest; tourist restaurants charge 2–3× more.' },
    { item: 'Kottu roti (local eatery)', lkr: [500, 1000], note: 'Chicken or egg kottu; seafood costs more.' },
    { item: 'Cup of tea at a roadside shop', lkr: [80, 200], note: 'Plain tea is cheaper than milk tea.' },
    { item: 'King coconut from a roadside stall', lkr: [150, 300], note: 'Higher in beach towns and near big sights.' },
    { item: 'Short town tuk-tuk hop (about 3 km)', lkr: [350, 650], note: 'Your private Seylom vehicle covers your full tour; for quick evening hops inside town, agree the fare first.' },
    { item: 'Train Colombo – Kandy, 2nd class', lkr: [500, 1400], note: 'About Rs 500 unreserved at the station; about Rs 1,400 for a reserved seat.' },
    { item: 'Temple of the Tooth, Kandy (foreign adult)', lkr: [3000, 3000], note: 'Official fee from 1 July 2026; Rs 2,500 for SAARC, Thailand and Myanmar.' },
    { item: 'Sigiriya Rock (foreign adult)', usd: [30, 36], note: 'Sources differ between USD 30 and 36. Check at the ticket office.' }
  ];

  /* ------------------------------------------------------------------------
     Etiquette
     ------------------------------------------------------------------------ */
  var ETIQUETTE = [
    {
      title: 'At temples',
      dos: [
        'Cover your shoulders and knees. A light scarf or sarong is easy to carry.',
        'Take off your shoes and hat before entering. Bring socks, the ground gets hot.',
        'Walk around stupas clockwise and speak quietly.'
      ],
      donts: [
        'Do not pose for photos with your back to a Buddha statue, or touch statues.',
        'Visible Buddha tattoos can get you refused entry or deported. Cover them.',
        'Do not point your feet at a Buddha statue or at monks.'
      ]
    },
    {
      title: 'Everyday life',
      dos: [
        'Use your right hand to give, receive and eat.',
        'A side-to-side head wobble usually means “yes” or “okay”.',
        'Dress modestly away from the beach.',
        'Offer your seat to monks; the front bus seats are kept for clergy.'
      ],
      donts: [
        'Topless or nude sunbathing is not allowed.',
        'Avoid strong public displays of affection.',
        'Women should not touch monks or hand things to them directly.'
      ]
    },
    {
      title: 'Money & tipping',
      dos: [
        'Check the bill: many restaurants already add a 10% service charge.',
        'A small tip for good guides, drivers and hotel staff is appreciated.',
        'Bargain with a smile at markets and with street tuk-tuks.'
      ],
      donts: [
        'Do not bargain in fixed-price shops or supermarkets.',
        'Avoid flashing large amounts of cash.'
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Packing checklist
     ------------------------------------------------------------------------ */
  var PACKING = [
    {
      title: 'Documents & money',
      items: [
        ['passport', 'Passport valid for 6+ months from arrival'],
        ['eta', 'ETA approval (screenshot or print-out)'],
        ['insurance', 'Travel insurance details'],
        ['cards', 'Cards plus some cash; tell your bank you are travelling']
      ]
    },
    {
      title: 'Clothes',
      items: [
        ['light', 'Light, breathable clothes'],
        ['temple', 'Long skirt or trousers and a shawl for temples'],
        ['warm', 'Warm layer for the hill country (cool nights in Nuwara Eliya)'],
        ['rain', 'Light rain jacket or umbrella'],
        ['sandals', 'Sandals that slip off easily (temples)'],
        ['hiking', 'Walking shoes for Ella Rock, Adam’s Peak or Horton Plains']
      ]
    },
    {
      title: 'Health & sun',
      items: [
        ['sunscreen', 'High-SPF sunscreen and sunglasses'],
        ['repellent', 'Insect repellent'],
        ['meds', 'Personal medicines and a small first-aid kit'],
        ['bottle', 'Reusable water bottle']
      ]
    },
    {
      title: 'Gadgets',
      items: [
        ['adapter', 'Plug adapter for Type D and G sockets (230 V)'],
        ['powerbank', 'Power bank for long train and road days'],
        ['drybag', 'Dry bag for boat trips and rain']
      ]
    },
    {
      title: 'Safari & wildlife',
      items: [
        ['neutral', 'Neutral-coloured clothes (khaki, olive, beige)'],
        ['binoculars', 'Binoculars'],
        ['hat', 'Sun hat and a light scarf for dust']
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtLkr(n) {
    try { return Number(n).toLocaleString('en-US'); } catch (e) { return String(n); }
  }

  function costLabel(row) {
    var X = window.SerendibExtras || window.SERENDIB_EXTRAS;
    if (row.usd) {
      if (X && X.formatPrice) {
        return row.usd[0] === row.usd[1]
          ? esc(X.formatPrice(row.usd[0]))
          : esc(X.formatPrice(row.usd[0])) + ' – ' + esc(X.formatPrice(row.usd[1]));
      }
      return 'USD ' + row.usd[0] + '–' + row.usd[1];
    }
    var lkrText = row.lkr[0] === row.lkr[1]
      ? 'Rs ' + fmtLkr(row.lkr[0])
      : 'Rs ' + fmtLkr(row.lkr[0]) + ' – ' + fmtLkr(row.lkr[1]);
    if (X && X.getCurrency && X.getCurrency() !== 'LKR' && X.formatLkrRange) {
      var conv = row.lkr[0] === row.lkr[1]
        ? X.formatLkrRange(row.lkr[0], row.lkr[0]).split(' – ')[0]
        : X.formatLkrRange(row.lkr[0], row.lkr[1]);
      return esc(conv);
    }
    return lkrText;
  }

  function loadPacked() {
    try {
      var raw = JSON.parse(localStorage.getItem(PACK_STORAGE_KEY) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch (e) {
      return {};
    }
  }

  function savePacked(map) {
    try { localStorage.setItem(PACK_STORAGE_KEY, JSON.stringify(map)); } catch (e) {}
  }

  /* ------------------------------------------------------------------------
     Renderers
     ------------------------------------------------------------------------ */
  var phraseState = { group: 'basics', query: '', preview: null };

  function buildPhraseCardHtml(p, opts) {
    opts = opts || {};
    var origLine = (p.original && p.original !== p.en)
      ? '<p class="phrase-card__orig">' + esc(p.original) + '</p>'
      : '';
    var topBadge = opts.isCustom
      ? '<div class="phrase-card__top">' +
        '<span class="phrase-card__badge">SAVED &middot; ' + esc((p.lang || 'CUSTOM').toUpperCase()) + '</span>' +
        '<button type="button" class="phrase-card__remove" data-remove-phrase="' + opts.customIdx + '" aria-label="Remove saved phrase">&times;</button>' +
        '</div>'
      : '';
    return (
      '<article class="phrase-card' + (opts.isCustom ? ' phrase-card--custom' : '') + '">' +
      topBadge +
      '<h4 class="phrase-card__en">' + esc(p.en) + '</h4>' +
      origLine +
      '<div class="phrase-card__langs">' +
      '<div class="phrase-card__lang" lang="si">' +
      '<span class="phrase-card__tag">Sinhala</span>' +
      '<span class="phrase-card__script">' + esc(p.si) + '</span>' +
      '<span class="phrase-card__say">' + esc(p.siSay || '') + '</span>' +
      '<button type="button" class="phrase-card__copy" data-copy="' + esc(p.si) + '" aria-label="Copy Sinhala: ' + esc(p.en) + '">Copy</button>' +
      '</div>' +
      '<div class="phrase-card__lang" lang="ta">' +
      '<span class="phrase-card__tag">Tamil</span>' +
      '<span class="phrase-card__script">' + esc(p.ta) + '</span>' +
      '<span class="phrase-card__say">' + esc(p.taSay || '') + '</span>' +
      '<button type="button" class="phrase-card__copy" data-copy="' + esc(p.ta) + '" aria-label="Copy Tamil: ' + esc(p.en) + '">Copy</button>' +
      '</div>' +
      '</div>' +
      (opts.isCustom ? '<button type="button" class="phrase-card__fs-link" data-fs-custom="' + opts.customIdx + '">Show full screen &rarr;</button>' : '') +
      '</article>'
    );
  }

  function renderPhrasePreview(root) {
    var wrap = root.querySelector('#phrase-preview-wrap');
    if (!wrap) return;
    var p = phraseState.preview;
    if (!p) {
      wrap.hidden = true;
      wrap.innerHTML = '';
      return;
    }
    var origLine = (p.original && p.original !== p.en)
      ? '<div class="phrase-preview__orig">Original (' + esc(p.lang || 'Auto') + '): “' + esc(p.original) + '”</div>'
      : '';
    wrap.hidden = false;
    wrap.innerHTML =
      '<div class="phrase-preview">' +
      '<div class="phrase-preview__head">' +
      '<span class="phrase-card__badge phrase-card__badge--preview">LIVE PREVIEW &middot; ' + esc((p.lang || 'AUTO').toUpperCase()) + ' &rarr; SINHALA &amp; TAMIL</span>' +
      '<button type="button" class="phrase-preview__close" data-preview-clear aria-label="Close preview">&times;</button>' +
      '</div>' +
      '<h4 class="phrase-card__en" style="margin-bottom:0.25rem;">' + esc(p.en) + '</h4>' +
      origLine +
      '<div class="phrase-card__langs" style="margin-top:0.65rem;">' +
      '<div class="phrase-card__lang" lang="si">' +
      '<span class="phrase-card__tag">Sinhala</span>' +
      '<span class="phrase-card__script">' + esc(p.si) + '</span>' +
      '<span class="phrase-card__say">' + esc(p.siSay || '') + '</span>' +
      '<button type="button" class="phrase-card__copy" data-copy="' + esc(p.si) + '" aria-label="Copy Sinhala">Copy</button>' +
      '</div>' +
      '<div class="phrase-card__lang" lang="ta">' +
      '<span class="phrase-card__tag">Tamil</span>' +
      '<span class="phrase-card__script">' + esc(p.ta) + '</span>' +
      '<span class="phrase-card__say">' + esc(p.taSay || '') + '</span>' +
      '<button type="button" class="phrase-card__copy" data-copy="' + esc(p.ta) + '" aria-label="Copy Tamil">Copy</button>' +
      '</div>' +
      '</div>' +
      '<div class="phrase-preview__actions">' +
      '<button type="button" class="btn btn--primary phrase-preview__save" data-preview-save>+ Save to My Phrases</button>' +
      '<button type="button" class="btn btn--outline phrase-preview__fs" data-preview-fs>Full-Screen View</button>' +
      '</div>' +
      '</div>';
  }

  function renderPhrases(root) {
    var body = root.querySelector('[data-toolkit-body="phrases"]');
    if (!body) return;
    var customList = loadCustomPhrases();
    if (phraseState.group === 'custom' && !customList.length) {
      phraseState.group = 'basics';
    }

    var q = phraseState.query.trim().toLowerCase();
    var groupsToRender = customList.length
      ? [{ id: 'custom', label: 'My Phrases (' + customList.length + ')' }].concat(PHRASE_GROUPS)
      : PHRASE_GROUPS;

    var chips = root.querySelector('[data-toolkit-phrase-chips]');
    if (chips) {
      chips.innerHTML = groupsToRender.map(function (g) {
        var active = !q && g.id === phraseState.group;
        return '<button type="button" class="filter-chip' + (active ? ' is-active' : '') + '" data-phrase-group="' + g.id + '" aria-pressed="' + active + '">' + esc(g.label) + '</button>';
      }).join('');
    }

    var html = '';
    if (q) {
      var matchedCustom = customList.map(function (c, idx) { return { item: c, idx: idx }; }).filter(function (entry) {
        var p = entry.item;
        return (p.en + ' ' + (p.original || '') + ' ' + p.si + ' ' + (p.siSay || '') + ' ' + p.ta + ' ' + (p.taSay || '')).toLowerCase().indexOf(q) !== -1;
      });
      var matchedBuiltIn = PHRASES.filter(function (p) {
        return (p.en + ' ' + p.siSay + ' ' + p.taSay).toLowerCase().indexOf(q) !== -1;
      });
      html = matchedCustom.map(function (entry) {
        return buildPhraseCardHtml(entry.item, { isCustom: true, customIdx: entry.idx });
      }).join('') + matchedBuiltIn.map(function (p) {
        return buildPhraseCardHtml(p);
      }).join('');
    } else if (phraseState.group === 'custom') {
      html = customList.map(function (p, idx) {
        return buildPhraseCardHtml(p, { isCustom: true, customIdx: idx });
      }).join('');
    } else {
      var list = PHRASES.filter(function (p) { return p.g === phraseState.group; });
      html = list.map(function (p) { return buildPhraseCardHtml(p); }).join('');
    }

    body.innerHTML = html || '<p class="toolkit-empty">No phrase matches that word. Try “water”, “price” or convert any custom phrase above.</p>';
  }

  function renderCosts(root) {
    var body = root.querySelector('[data-toolkit-body="costs"]');
    if (!body) return;
    body.innerHTML =
      '<div class="toolkit-costs">' +
      COSTS.map(function (row) {
        return (
          '<div class="toolkit-cost">' +
          '<div class="toolkit-cost__main">' +
          '<span class="toolkit-cost__item">' + esc(row.item) + '</span>' +
          '<span class="toolkit-cost__note">' + esc(row.note) + '</span>' +
          '</div>' +
          '<strong class="toolkit-cost__price">' + costLabel(row) + '</strong>' +
          '</div>'
        );
      }).join('') +
      '</div>' +
      '<p class="toolkit-footnote">Typical prices, checked ' + esc(CHECKED_ON) + '. Prices change often in Sri Lanka, so treat these as a guide. Converted amounts follow the currency you pick at the top of the page.</p>';
  }

  function renderEtiquette(root) {
    var body = root.querySelector('[data-toolkit-body="etiquette"]');
    if (!body) return;
    body.innerHTML = '<div class="toolkit-etiquette">' + ETIQUETTE.map(function (sec) {
      return (
        '<article class="etiquette-card">' +
        '<h4>' + esc(sec.title) + '</h4>' +
        '<ul class="etiquette-list etiquette-list--do">' + sec.dos.map(function (t) {
          return '<li><span class="etiquette-mark" aria-hidden="true">&#10003;</span><span><span class="sr-only">Do: </span>' + esc(t) + '</span></li>';
        }).join('') + '</ul>' +
        '<ul class="etiquette-list etiquette-list--dont">' + sec.donts.map(function (t) {
          return '<li><span class="etiquette-mark" aria-hidden="true">&#10005;</span><span><span class="sr-only">Avoid: </span>' + esc(t) + '</span></li>';
        }).join('') + '</ul>' +
        '</article>'
      );
    }).join('') + '</div>';
  }

  function renderPacking(root) {
    var body = root.querySelector('[data-toolkit-body="packing"]');
    if (!body) return;
    var packed = loadPacked();
    var total = 0;
    var done = 0;
    PACKING.forEach(function (g) {
      g.items.forEach(function (it) {
        total += 1;
        if (packed[it[0]]) done += 1;
      });
    });
    var pct = total ? Math.round((done / total) * 100) : 0;

    body.innerHTML =
      '<div class="packing-progress" role="status">' +
      '<div class="packing-progress__text"><strong>' + done + ' of ' + total + ' packed</strong>' +
      '<button type="button" class="packing-reset" data-pack-reset' + (done ? '' : ' hidden') + '>Clear all</button></div>' +
      '<div class="packing-progress__bar" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
      '</div>' +
      '<div class="packing-groups">' + PACKING.map(function (g) {
        return (
          '<fieldset class="packing-group">' +
          '<legend>' + esc(g.title) + '</legend>' +
          g.items.map(function (it) {
            var id = 'pack-' + it[0];
            return '<label class="packing-item" for="' + id + '">' +
              '<input type="checkbox" id="' + id + '" data-pack-id="' + esc(it[0]) + '"' + (packed[it[0]] ? ' checked' : '') + ' />' +
              '<span>' + esc(it[1]) + '</span></label>';
          }).join('') +
          '</fieldset>'
        );
      }).join('') + '</div>' +
      '<p class="toolkit-footnote">Your ticks are saved on this device only.</p>';
  }

  var clockTimer = null;

  function renderTime(root) {
    var body = root.querySelector('[data-toolkit-body="time"]');
    if (!body) return;
    var now = new Date();
    var slText;
    var localText;
    var localZone = '';
    try {
      slText = now.toLocaleTimeString('en-GB', { timeZone: 'Asia/Colombo', hour: '2-digit', minute: '2-digit' });
      localText = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
      localZone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    } catch (e) {
      slText = '--:--';
      localText = '--:--';
    }
    var slDay = '';
    try {
      slDay = now.toLocaleDateString('en-GB', { timeZone: 'Asia/Colombo', weekday: 'long', day: 'numeric', month: 'long' });
    } catch (e) {}

    // Sri Lanka is UTC+5:30 all year. Difference = SL offset minus local offset.
    var diffMin = 330 + now.getTimezoneOffset();
    var diffText;
    if (diffMin === 0) {
      diffText = 'Sri Lanka is on the same time as you.';
    } else {
      var abs = Math.abs(diffMin);
      var h = Math.floor(abs / 60);
      var m = abs % 60;
      var span = (h ? h + ' h' : '') + (h && m ? ' ' : '') + (m ? m + ' min' : '');
      diffText = 'Sri Lanka is ' + span + (diffMin > 0 ? ' ahead of you.' : ' behind you.');
    }

    body.innerHTML =
      '<div class="toolkit-clock">' +
      '<div class="toolkit-clock__card toolkit-clock__card--sl">' +
      '<span class="mono-label">Sri Lanka now</span>' +
      '<strong>' + esc(slText) + '</strong>' +
      '<span>' + esc(slDay) + ' · UTC+5:30</span>' +
      '</div>' +
      '<div class="toolkit-clock__card">' +
      '<span class="mono-label">Your time</span>' +
      '<strong>' + esc(localText) + '</strong>' +
      '<span>' + esc(localZone || 'Your device time zone') + '</span>' +
      '</div>' +
      '</div>' +
      '<p class="toolkit-clock__diff">' + esc(diffText) + '</p>' +
      '<ul class="toolkit-bullets">' +
      '<li>Sri Lanka does not change its clocks for summer time.</li>' +
      '<li>Sunrise is around 6:00 and sunset around 18:00 all year, so plan sightseeing early.</li>' +
      '<li>Many shops close on Poya (full moon) days, and alcohol is not sold.</li>' +
      '</ul>';
  }

  /* ------------------------------------------------------------------------
     Tabs, events and boot
     ------------------------------------------------------------------------ */
  var TABS = ['phrases', 'costs', 'etiquette', 'packing', 'time'];

  function selectTab(root, id, focus) {
    if (TABS.indexOf(id) === -1) id = 'phrases';
    root.querySelectorAll('[data-toolkit-tab]').forEach(function (btn) {
      var on = btn.dataset.toolkitTab === id;
      btn.setAttribute('aria-selected', String(on));
      btn.tabIndex = on ? 0 : -1;
      btn.classList.toggle('is-active', on);
      if (on && focus) btn.focus();
      // Keep the active tab visible in the swipeable row on phones.
      var row = btn.parentElement;
      if (on && row && row.scrollWidth > row.clientWidth) {
        var left = btn.offsetLeft - row.offsetLeft;
        var target = left - (row.clientWidth - btn.offsetWidth) / 2;
        row.scrollLeft = Math.max(0, target);
      }
    });
    root.querySelectorAll('[data-toolkit-panel]').forEach(function (panel) {
      panel.hidden = panel.dataset.toolkitPanel !== id;
    });
    if (clockTimer) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
    if (id === 'time') {
      renderTime(root);
      clockTimer = setInterval(function () { renderTime(root); }, 30000);
    }
  }

  function tabFromHash() {
    var m = /^#toolkit-([a-z]+)$/.exec(window.location.hash || '');
    return m ? m[1] : null;
  }

  function copyText(btn) {
    var text = btn.dataset.copy || '';
    var done = function () {
      var old = btn.textContent;
      btn.textContent = 'Copied';
      btn.classList.add('is-copied');
      setTimeout(function () {
        btn.textContent = old;
        btn.classList.remove('is-copied');
      }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {});
    }
  }

  function init() {
    var root = document.getElementById('toolkit');
    if (!root) return;

    renderPhrases(root);
    renderCosts(root);
    renderEtiquette(root);
    renderPacking(root);

    root.addEventListener('click', function (e) {
      var tab = e.target.closest('[data-toolkit-tab]');
      if (tab) {
        selectTab(root, tab.dataset.toolkitTab);
        if (history.replaceState) history.replaceState(null, '', '#toolkit-' + tab.dataset.toolkitTab);
        return;
      }
      var chip = e.target.closest('[data-phrase-group]');
      if (chip) {
        phraseState.group = chip.dataset.phraseGroup;
        phraseState.query = '';
        var input = root.querySelector('[data-toolkit-phrase-search]');
        if (input) input.value = '';
        renderPhrases(root);
        return;
      }
      var copyBtn = e.target.closest('[data-copy]');
      if (copyBtn) {
        copyText(copyBtn);
        return;
      }
      if (e.target.closest('[data-preview-clear]')) {
        phraseState.preview = null;
        renderPhrasePreview(root);
        return;
      }
      if (e.target.closest('[data-preview-fs]')) {
        if (phraseState.preview) openPhraseFullscreen(phraseState.preview);
        return;
      }
      if (e.target.closest('[data-preview-save]')) {
        if (phraseState.preview) {
          var saved = loadCustomPhrases();
          saved.unshift(phraseState.preview);
          saveCustomPhrases(saved);
          phraseState.group = 'custom';
          phraseState.query = '';
          var sInp = root.querySelector('[data-toolkit-phrase-search]');
          if (sInp) sInp.value = '';
          phraseState.preview = null;
          renderPhrasePreview(root);
          renderPhrases(root);
          var stEl = root.querySelector('#phrase-custom-status');
          if (stEl) {
            stEl.textContent = 'Saved to My Phrases! Available offline anytime.';
            stEl.className = 'phrase-composer__status is-success';
          }
        }
        return;
      }
      var rmPhrase = e.target.closest('[data-remove-phrase]');
      if (rmPhrase) {
        var rIdx = Number(rmPhrase.getAttribute('data-remove-phrase'));
        var curList = loadCustomPhrases();
        curList.splice(rIdx, 1);
        saveCustomPhrases(curList);
        renderPhrases(root);
        return;
      }
      var fsCustom = e.target.closest('[data-fs-custom]');
      if (fsCustom) {
        var cIdx = Number(fsCustom.getAttribute('data-fs-custom'));
        var cItem = loadCustomPhrases()[cIdx];
        if (cItem) openPhraseFullscreen(cItem);
        return;
      }
      if (e.target.closest('[data-pack-reset]')) {
        savePacked({});
        renderPacking(root);
      }
    });

    root.addEventListener('change', function (e) {
      var box = e.target.closest('[data-pack-id]');
      if (!box) return;
      var packed = loadPacked();
      if (box.checked) packed[box.dataset.packId] = true;
      else delete packed[box.dataset.packId];
      savePacked(packed);
      renderPacking(root);
      var again = root.querySelector('[data-pack-id="' + box.dataset.packId + '"]');
      if (again) again.focus();
    });

    var search = root.querySelector('[data-toolkit-phrase-search]');
    if (search) {
      search.addEventListener('input', function () {
        phraseState.query = search.value;
        renderPhrases(root);
      });
    }

    var composer = root.querySelector('#phrase-composer');
    if (composer) {
      composer.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var inp = root.querySelector('#phrase-custom-input');
        var btn = root.querySelector('#phrase-custom-submit');
        var st = root.querySelector('#phrase-custom-status');
        var raw = (inp && inp.value ? inp.value : '').trim();
        if (!raw) {
          if (st) {
            st.textContent = 'Please type a phrase or question in any language first.';
            st.className = 'phrase-composer__status is-error';
          }
          if (inp) inp.focus();
          return;
        }
        if (btn) {
          btn.disabled = true;
          btn.textContent = 'Converting…';
        }
        if (st) {
          st.textContent = 'Converting into Sinhala and Tamil with pronunciation…';
          st.className = 'phrase-composer__status';
        }

        var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
        var tid = ctrl ? setTimeout(function () { ctrl.abort(); }, 30000) : null;

        fetch(getPhraseEndpoint(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ text: raw }),
          signal: ctrl ? ctrl.signal : undefined
        })
          .then(function (r) {
            return r.text().then(function (txt) {
              var parsed = null;
              try { parsed = txt ? JSON.parse(txt) : null; } catch (_) {}
              return { ok: r.ok, status: r.status, data: parsed };
            });
          })
          .then(function (res) {
            if (!res.ok || !res.data || !res.data.ok || !res.data.phrase) {
              var errMsg = 'Could not convert phrase right now. Please try again.';
              if (res.data && typeof res.data.error === 'string') errMsg = res.data.error;
              else if (res.data && res.data.error && typeof res.data.error.message === 'string') errMsg = res.data.error.message;
              throw new Error(errMsg);
            }
            phraseState.preview = res.data.phrase;
            if (inp) inp.value = '';
            renderPhrasePreview(root);
            if (st) {
              st.textContent = 'Preview ready below — copy, view full screen, or save to My Phrases.';
              st.className = 'phrase-composer__status is-success';
            }
          })
          .catch(function (err) {
            var msg = 'Could not convert phrase right now. Please try again.';
            if (err && err.name === 'AbortError') msg = 'Request timed out. Please tap Convert again.';
            else if (err && typeof err.message === 'string' && err.message !== '[object Object]') msg = err.message;
            if (st) {
              st.textContent = msg;
              st.className = 'phrase-composer__status is-error';
            }
          })
          .finally(function () {
            if (tid) clearTimeout(tid);
            if (btn) {
              btn.disabled = false;
              btn.textContent = 'Convert & Preview';
            }
          });
      });
    }

    // Arrow keys move between tabs (WAI-ARIA tabs pattern).
    var tablist = root.querySelector('[role="tablist"]');
    if (tablist) {
      tablist.addEventListener('keydown', function (e) {
        var current = document.activeElement && document.activeElement.dataset
          ? document.activeElement.dataset.toolkitTab : null;
        if (!current) return;
        var i = TABS.indexOf(current);
        var next = null;
        if (e.key === 'ArrowRight') next = TABS[(i + 1) % TABS.length];
        else if (e.key === 'ArrowLeft') next = TABS[(i - 1 + TABS.length) % TABS.length];
        else if (e.key === 'Home') next = TABS[0];
        else if (e.key === 'End') next = TABS[TABS.length - 1];
        if (next) {
          e.preventDefault();
          selectTab(root, next, true);
        }
      });
    }

    var startTab = tabFromHash();
    selectTab(root, startTab || 'phrases');
    if (startTab) {
      setTimeout(function () { root.scrollIntoView({ block: 'start' }); }, 60);
    }
    window.addEventListener('hashchange', function () {
      var t = tabFromHash();
      if (t) {
        selectTab(root, t);
        root.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    // Converted prices follow the currency picker; live rates arrive a moment after load.
    window.addEventListener('serendib:currency-change', function () { renderCosts(root); });
    setTimeout(function () { renderCosts(root); }, 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
