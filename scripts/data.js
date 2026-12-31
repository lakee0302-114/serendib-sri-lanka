/* Seylom Travels - Sri Lanka Destinations & Seasonal Weather Data */

(function () {
  var DESTINATIONS_META = [
    {
      id: 'sigiriya',
      number: '01',
      sinhala: 'සීගිරිය',
      regionKey: 'cultural',
      coords: "07°57'25\"N · 80°45'35\"E",
      idealNights: 2,
      image: './assets/images/sigiriya-pidurangala.jpg',
      imageAlt: 'Sigiriya Rock Fortress rising above green forest'
    },
    {
      id: 'kandy',
      number: '02',
      sinhala: 'මහනුවර',
      regionKey: 'cultural',
      coords: "07°17'37\"N · 80°38'29\"E",
      idealNights: 2,
      image: './assets/images/kandy-temple.jpg',
      imageAlt: 'Temple of the Tooth buildings beside Kandy lake'
    },
    {
      id: 'ella',
      number: '03',
      sinhala: 'ඇල්ල',
      regionKey: 'highlands',
      coords: "06°52'35\"N · 81°03'39\"E",
      idealNights: 2,
      image: './assets/images/ella-train.jpg',
      imageAlt: 'Blue train crossing Nine Arch Bridge near Ella'
    },
    {
      id: 'trinco-jaffna',
      number: '04',
      sinhala: 'ත්‍රිකුණාමලය',
      regionKey: 'northeast',
      coords: "08°34'16\"N · 81°14'00\"E",
      idealNights: 2,
      image: './assets/images/east-coast-trinco.jpg',
      imageAlt: 'Clear shallow reef bay in Trincomalee'
    },
    {
      id: 'nilaveli',
      number: '05',
      sinhala: 'නිලාවේලි',
      regionKey: 'northeast',
      coords: "08°41'45\"N · 81°11'15\"E",
      idealNights: 2,
      image: './assets/images/nilaveli-beach.jpg',
      imageAlt: 'Traditional fishing boats along sunny Nilaveli beach'
    },
    {
      id: 'galle',
      number: '06',
      sinhala: 'ගාල්ල කොටුව',
      regionKey: 'south',
      coords: "06°01'50\"N · 80°13'02\"E",
      idealNights: 2,
      image: './assets/images/galle-fort.jpg',
      imageAlt: 'Galle Fort lighthouse and outer sea walls'
    },
    {
      id: 'unawatuna',
      number: '07',
      sinhala: 'උණවටුන',
      regionKey: 'south',
      surfSpot: true,
      coords: "06°00'36\"N · 80°14'56\"E",
      idealNights: 2,
      image: './assets/images/unawatuna-beach.jpg',
      imageAlt: 'Colorful fishing boats and coconut palms on Unawatuna beach bay'
    },
    {
      id: 'mirissa',
      number: '08',
      sinhala: 'මිරිස්ස',
      regionKey: 'south',
      surfSpot: true,
      coords: "05°56'54\"N · 80°27'31\"E",
      idealNights: 2,
      image: './assets/images/mirissa-bay.jpg',
      imageAlt: 'Mirissa sandy beach curve with palms'
    },
    {
      id: 'weligama',
      number: '09',
      sinhala: 'වැලිගම බොක්ක',
      regionKey: 'south',
      surfSpot: true,
      badge: 'Beginner Surf',
      coords: "05°58'20\"N · 80°25'45\"E",
      idealNights: 2,
      image: './assets/images/weligama-bay.jpg',
      imageAlt: 'Colorful painted outrigger fishing boats along gentle Weligama Bay'
    },
    {
      id: 'nuwara-eliya',
      number: '10',
      sinhala: 'සිලෝන් ග්‍රීන් ගාඩ්න්',
      regionKey: 'highlands',
      coords: "06°56'57\"N · 80°46'58\"E",
      idealNights: 2,
      image: './assets/images/tea-highlands.jpg',
      imageAlt: 'Lush green tea terraces at Ceylon Green Garden in the highlands'
    },
    {
      id: 'yala',
      number: '11',
      sinhala: 'යාල',
      regionKey: 'wildlife',
      coords: "06°22'20\"N · 81°31'05\"E",
      idealNights: 2,
      image: './assets/images/yala-leopard.jpg',
      imageAlt: 'Wild Sri Lankan leopard beside waterhole in Yala'
    },
    {
      id: 'kumana',
      number: '12',
      sinhala: 'කුමන',
      regionKey: 'wildlife',
      coords: "06°33'30\"N · 81°40'50\"E",
      idealNights: 1,
      image: './assets/images/kumana-birds.jpg',
      imageAlt: 'Painted stork wading in Kumana wetlands'
    },
    {
      id: 'udawalawe',
      number: '13',
      sinhala: 'උඩවලව අලි සෆාරි · ඇත් අතුරු සෙවණ',
      regionKey: 'wildlife',
      coords: "06°26'18\"N · 80°53'18\"E",
      idealNights: 1,
      image: './assets/images/udawalawe-stride.jpg',
      imageAlt: 'Wild Asian elephants during an Udawalawe Elephant Safari'
    },
    {
      id: 'anuradhapura',
      number: '14',
      sinhala: 'අනුරාධපුරය',
      regionKey: 'cultural',
      coords: "08°21'00\"N · 80°23'47\"E",
      idealNights: 2,
      image: './assets/images/anuradhapura-stupa.jpg',
      imageAlt: 'Ruwanwelisaya white stupa in Anuradhapura'
    },
    {
      id: 'dambulla',
      number: '15',
      sinhala: 'දඹුල්ල',
      regionKey: 'cultural',
      coords: "07°51'24\"N · 80°38'57\"E",
      idealNights: 1,
      image: './assets/images/dambulla-cave.jpg',
      imageAlt: 'Buddha statues inside Dambulla cave temple'
    },
    {
      id: 'horton-plains',
      number: '16',
      sinhala: 'හෝර්ටන් තැන්න',
      regionKey: 'highlands',
      coords: "06°48'09\"N · 80°48'09\"E",
      idealNights: 1,
      image: './assets/images/horton-plains.jpg',
      imageAlt: 'Misty highland plateau, stream, and golden grasslands at Horton Plains'
    },
    {
      id: 'rekawa-turtle',
      number: '17',
      sinhala: 'රැකව කැස්බෑ නැරඹුම',
      regionKey: 'south',
      coords: "06°02'33\"N · 80°50'25\"E",
      idealNights: 1,
      image: './assets/images/rekawa-turtle.jpg',
      imageAlt: 'Wild green sea turtle resting on sunlit sandy shoreline at Rekawa Turtle Watch beach'
    },
    {
      id: 'arugam-bay',
      number: '18',
      sinhala: 'ආරුගම් බොක්ක',
      regionKey: 'northeast',
      surfSpot: true,
      badge: 'World Surf Point',
      coords: "06°50'25\"N · 81°49'50\"E",
      idealNights: 3,
      image: './assets/images/arugam-passikudah.jpg',
      imageAlt: 'Blue lagoon bay along the eastern coast'
    },
    {
      id: 'colombo',
      number: '19',
      sinhala: 'කොළඹ',
      regionKey: 'south',
      coords: "06°55'37\"N · 79°51'40\"E",
      idealNights: 1,
      image: './assets/images/colombo-city.jpg',
      imageAlt: 'Lotus Tower and Colombo skyline at night'
    },
    {
      id: 'sri-pada',
      number: '20',
      sinhala: 'ශ්‍රී පාදය',
      regionKey: 'highlands',
      coords: "06°48'34\"N · 80°29'59\"E",
      idealNights: 1,
      image: './assets/images/sri-pada.jpg',
      imageAlt: 'Sri Pada mountain peak'
    },
    {
      id: 'riverston',
      number: '21',
      sinhala: 'රිවස්ටන්',
      regionKey: 'highlands',
      coords: "07°31'42\"N · 80°44'19\"E",
      idealNights: 2,
      image: './assets/images/riverston-ridge.jpg',
      imageAlt: 'Valley view from Riverston hills'
    },
    {
      id: 'pinnawala',
      number: '22',
      sinhala: 'පින්නවල',
      regionKey: 'wildlife',
      coords: "07°18'04\"N · 80°23'13\"E",
      idealNights: 1,
      image: './assets/images/pinnawala-elephants.jpg',
      imageAlt: 'Elephants bathing in the river at Pinnawala'
    },
    {
      id: 'peradeniya',
      number: '23',
      sinhala: 'පේරාදෙණිය උද්‍යානය',
      regionKey: 'cultural',
      coords: "07°16'16\"N · 80°35'48\"E",
      idealNights: 1,
      image: './assets/images/peradeniya-garden.jpg',
      imageAlt: 'Glasshouse and lily pond at Peradeniya Botanical Gardens'
    },
    {
      id: 'nonpareil',
      number: '24',
      sinhala: 'නන්පේරියල් වත්ත · බලංගොඩ',
      regionKey: 'highlands',
      coords: "06°44'22\"N · 80°46'07\"E",
      idealNights: 1,
      image: './assets/images/nonpareil-estate.jpg',
      imageAlt: 'Highland tea plantation slopes and winding estate track at Nonpareil Estate, Balangoda'
    },
    {
      id: 'panadura',
      number: '25',
      sinhala: 'පානදුර',
      regionKey: 'south',
      coords: "06°42'48\"N · 79°54'09\"E",
      idealNights: 1,
      image: './assets/images/panadura-coast.jpg',
      imageAlt: 'Golden sunset over Bolgoda lagoon waters and coconut palms near Panadura'
    },
    {
      id: 'sinharaja',
      number: '26',
      sinhala: 'සිංහරාජ වනාන්තරය',
      regionKey: 'wildlife',
      coords: "06°25'33\"N · 80°25'20\"E",
      idealNights: 1,
      image: './assets/images/sinharaja-rainforest.jpg',
      imageAlt: 'Cascading rainforest stream framed by moss-covered boulders and wild ferns in Sinharaja'
    },
    {
      id: 'kanneliya',
      number: '27',
      sinhala: 'කන්නෙලිය වනාන්තරය',
      regionKey: 'wildlife',
      coords: "06°14'56\"N · 80°20'05\"E",
      idealNights: 1,
      image: './assets/images/kanneliya-rainforest.jpg',
      imageAlt: 'Mist and rainclouds rising over the green canopy of Kanneliya Rainforest'
    },
    {
      id: 'matale',
      number: '28',
      sinhala: 'මාතලේ',
      regionKey: 'cultural',
      coords: "07°28'03\"N · 80°37'24\"E",
      idealNights: 1,
      image: './assets/images/matale-highlands.jpg',
      imageAlt: 'Turquoise hill lake bordered by tall pine forest in Matale'
    },
    {
      id: 'thalpe',
      number: '29',
      sinhala: 'තල්පේ',
      regionKey: 'south',
      coords: "05°59'44\"N · 80°17'10\"E",
      idealNights: 2,
      image: './assets/images/thalpe-beach.jpg',
      imageAlt: 'Natural coral reef rock pools and coconut palms along Thalpe beach'
    },
    {
      id: 'kitulgala',
      number: '30',
      sinhala: 'කිතුල්ගල රාෆ්ටිං',
      regionKey: 'highlands',
      coords: "06°59'50\"N · 80°24'40\"E",
      idealNights: 1,
      image: './assets/images/kitulgala-rafting.jpg',
      imageAlt: 'Team paddling a red raft through white-water rapids beside the forest at Kitulgala'
    },
    {
      id: 'ravana-ella',
      number: '31',
      sinhala: 'රාවණා ඇල්ල',
      regionKey: 'highlands',
      coords: "06°50'27\"N · 81°03'16\"E",
      idealNights: 1,
      image: './assets/images/ravana-ella.jpg',
      imageAlt: 'Tiered granite cascade of Ravana Falls tumbling into mossy mountain pools near Ella'
    },
    {
      id: 'devon-ella',
      number: '32',
      sinhala: 'ඩෙවොන් ඇල්ල',
      regionKey: 'highlands',
      coords: "06°57'05\"N · 80°37'48\"E",
      idealNights: 1,
      image: './assets/images/devon-ella.jpg',
      imageAlt: 'Tall silver cascade of Devon Falls framed by green tea slopes near Talawakele'
    },
    {
      id: 'ambewela',
      number: '33',
      sinhala: 'අඹේවෙල',
      regionKey: 'highlands',
      coords: "06°53'53\"N · 80°48'08\"E",
      idealNights: 1,
      image: './assets/images/ambewela-pastures.jpg',
      imageAlt: 'Rolling green pastures and wind turbine ridges across Ambewela in the highlands'
    },
    {
      id: 'hakgala',
      number: '34',
      sinhala: 'හක්ගල උද්භිද උද්‍යානය',
      regionKey: 'highlands',
      coords: "06°55'38\"N · 80°49'12\"E",
      idealNights: 1,
      image: './assets/images/hakgala-garden.jpg',
      imageAlt: 'Colorful mixed flower beds and feathery grasses at Hakgala Botanical Garden'
    },
    {
      id: 'hiriketiya',
      number: '35',
      sinhala: 'හිරිකැටිය',
      regionKey: 'south',
      surfSpot: true,
      badge: 'Surf Cove',
      coords: "05°58'16\"N · 80°42'56\"E",
      idealNights: 2,
      image: './assets/images/hiriketiya-bay.jpg',
      imageAlt: 'Palm-fringed turquoise horseshoe bay of Hiriketiya near Dikwella'
    },
    {
      id: 'ahangama',
      number: '36',
      sinhala: 'අහංගම සහ කබලාන',
      regionKey: 'south',
      surfSpot: true,
      badge: 'Surf Mecca',
      pricePerNightUsd: 135,
      coords: "05°58'12\"N · 80°21'46\"E",
      idealNights: 3,
      image: './assets/images/ahangama-kabalana.jpg',
      imageAlt: 'Clean reef and beach surf waves rolling into Ahangama and Kabalana shore'
    },
    {
      id: 'midigama',
      number: '37',
      sinhala: 'මිදිගම',
      regionKey: 'south',
      surfSpot: true,
      badge: 'Reef Breaks',
      pricePerNightUsd: 115,
      coords: "05°57'52\"N · 80°23'35\"E",
      idealNights: 2,
      image: './assets/images/midigama-reef.jpg',
      imageAlt: 'Turquoise tropical coral reef surf lineup and fishing boats along Midigama coast'
    },
    {
      id: 'hikkaduwa',
      number: '38',
      sinhala: 'හික්කඩුව',
      regionKey: 'south',
      surfSpot: true,
      badge: 'Classic Surf',
      pricePerNightUsd: 130,
      coords: "06°08'22\"N · 80°05'58\"E",
      idealNights: 2,
      image: './assets/images/hikkaduwa-surf.jpg',
      imageAlt: 'Aerial view of Hikkaduwa and Narigama golden surf beach and turquoise reef'
    },
    {
      id: 'peanut-farm',
      number: '39',
      sinhala: 'පොතුවිල් · පීනට් ෆාම්',
      regionKey: 'northeast',
      surfSpot: true,
      badge: 'Point Break',
      pricePerNightUsd: 110,
      coords: "06°46'18\"N · 81°49'12\"E",
      idealNights: 2,
      image: './assets/images/pottuvil-whiskey-point.jpg',
      imageAlt: 'Right-hand surf point wave wrapping around golden granite boulders near Pottuvil and Arugam Bay'
    },
    {
      id: 'madiha',
      number: '40',
      sinhala: 'මදිහ සහ පොල්හේන',
      regionKey: 'south',
      surfSpot: true,
      badge: 'Reef & Lagoon',
      pricePerNightUsd: 120,
      coords: "05°56'15\"N · 80°31'12\"E",
      idealNights: 2,
      image: './assets/images/madiha-surf.jpg',
      imageAlt: 'Coastal coral reef surf break at Madiha beach near Matara at dusk'
    },
    {
      id: 'ambuluwawa',
      number: '41',
      sinhala: 'අම්බුළුවාව කුළුණ',
      regionKey: 'highlands',
      badge: 'Spiral Tower',
      pricePerNightUsd: 105,
      coords: "07°09'49\"N · 80°32'49\"E",
      idealNights: 1,
      image: './assets/images/ambuluwawa-tower.jpg',
      imageAlt: 'White spiral Ambuluwawa Tower rising above misty Central Highlands hills in Gampola'
    }
  ];

  // Aligned with Sri Lanka Department of Meteorology 4-season climate normals:
  // NE Monsoon (Dec–Feb), First Inter-Monsoon (Mar–Apr), SW Monsoon (May–Sep), Second Inter-Monsoon (Oct–Nov).
  var MONSOON_LEVELS = {
    JAN: { south: 'optimal', highlands: 'optimal', cultural: 'good', northeast: 'caution' },
    FEB: { south: 'optimal', highlands: 'optimal', cultural: 'optimal', northeast: 'good' },
    MAR: { south: 'optimal', highlands: 'optimal', cultural: 'optimal', northeast: 'optimal' },
    APR: { south: 'good', highlands: 'good', cultural: 'good', northeast: 'optimal' },
    MAY: { south: 'caution', highlands: 'caution', cultural: 'optimal', northeast: 'optimal' },
    JUN: { south: 'caution', highlands: 'caution', cultural: 'optimal', northeast: 'optimal' },
    JUL: { south: 'good', highlands: 'good', cultural: 'optimal', northeast: 'optimal' },
    AUG: { south: 'good', highlands: 'good', cultural: 'optimal', northeast: 'optimal' },
    SEP: { south: 'caution', highlands: 'good', cultural: 'optimal', northeast: 'optimal' },
    OCT: { south: 'caution', highlands: 'caution', cultural: 'caution', northeast: 'caution' },
    NOV: { south: 'good', highlands: 'caution', cultural: 'caution', northeast: 'caution' },
    DEC: { south: 'optimal', highlands: 'good', cultural: 'good', northeast: 'caution' }
  };

  var MONTH_CODES = Object.keys(MONSOON_LEVELS);

  var ITINERARY_PRESETS = {
    'express-3d': ['sigiriya', 'kandy'],
    'signature-7d': ['sigiriya', 'kandy', 'ella', 'yala', 'galle'],
    'grand-island-30d': ['negombo', 'anuradhapura', 'sigiriya', 'trinco-jaffna', 'nilaveli', 'kandy', 'ambuluwawa', 'nuwara-eliya', 'ella', 'arugam-bay', 'yala', 'mirissa', 'galle', 'colombo'],
    'classic-arc': ['sigiriya', 'kandy', 'nuwara-eliya', 'ella', 'galle'],
    'wild-south': ['colombo', 'nuwara-eliya', 'yala', 'rekawa-turtle', 'galle'],
    'east-north-sun': ['anuradhapura', 'trinco-jaffna', 'nilaveli', 'sigiriya']
  };

  // Nights per stop, so each preset adds up to the length shown in its title.
  var ITINERARY_NIGHTS = {
    'express-3d': { sigiriya: 1, kandy: 1 },
    'signature-7d': { sigiriya: 1, kandy: 1, ella: 2, yala: 1, galle: 1 },
    'grand-island-30d': { negombo: 1, anuradhapura: 2, sigiriya: 2, 'trinco-jaffna': 3, nilaveli: 2, kandy: 2, ambuluwawa: 1, 'nuwara-eliya': 2, ella: 3, 'arugam-bay': 3, yala: 2, mirissa: 2, galle: 2, colombo: 2 },
    'classic-arc': { sigiriya: 2, kandy: 2, 'nuwara-eliya': 1, ella: 1, galle: 2 },
    'wild-south': { colombo: 1, 'nuwara-eliya': 3, yala: 3, 'rekawa-turtle': 1, galle: 2 },
    'east-north-sun': { anuradhapura: 2, 'trinco-jaffna': 3, nilaveli: 3, sigiriya: 1 }
  };

  // Entry rules as published on eta.gov.lk. Re-check the official site before changing checkedOn.
  var ENTRY_RULES = {
    officialUrl: 'https://eta.gov.lk/slvisa/visainfo/center.jsp?locale=en_US',
    freeFrom: '2026-05-25',
    checkedOn: '2026-11-30',
    freeCountries: ['AU', 'AT', 'BH', 'BY', 'BE', 'CA', 'CN', 'CZ', 'DK', 'FI', 'FR', 'DE', 'IN', 'ID', 'IR', 'IL', 'IT', 'JP', 'KZ', 'KW',
      'MY', 'NP', 'NL', 'NZ', 'NO', 'OM', 'PK', 'PL', 'QA', 'RU', 'SA', 'KR', 'ES', 'SE', 'CH', 'TH', 'TR', 'AE', 'GB', 'US']
  };

  var START_HUBS = [
    { id: 'cmbAirport', coords: [7.1808, 79.8841], rail: false, highland: false },
    { id: 'colombo', coords: [6.9271, 79.8612], rail: true, highland: false },
    { id: 'negombo', coords: [7.2008, 79.8737], rail: false, highland: false },
    { id: 'kandy', coords: [7.2906, 80.6337], rail: true, highland: true },
    { id: 'galle', coords: [6.0329, 80.2170], rail: true, highland: false }
  ];

  var DEST_GEO = {
    sigiriya: { coords: [7.9570, 80.7603], rail: false, highland: false },
    kandy: { coords: [7.2936, 80.6413], rail: true, highland: true },
    ella: { coords: [6.8667, 81.0466], rail: true, highland: true },
    'trinco-jaffna': { coords: [8.5711, 81.2335], rail: true, highland: false },
    nilaveli: { coords: [8.6958, 81.1875], rail: false, highland: false },
    galle: { coords: [6.0329, 80.2170], rail: true, highland: false },
    unawatuna: { coords: [6.0100, 80.2489], rail: false, highland: false },
    mirissa: { coords: [5.9483, 80.4716], rail: true, highland: false },
    weligama: { coords: [5.9722, 80.4292], rail: true, highland: false },
    'nuwara-eliya': { coords: [6.9497, 80.7891], rail: true, highland: true },
    yala: { coords: [6.3722, 81.5181], rail: false, highland: false },
    kumana: { coords: [6.5583, 81.6806], rail: false, highland: false },
    udawalawe: { coords: [6.4383, 80.8883], rail: false, highland: false },
    anuradhapura: { coords: [8.3114, 80.4037], rail: true, highland: false },
    dambulla: { coords: [7.8606, 80.6517], rail: false, highland: false },
    'horton-plains': { coords: [6.8025, 80.8025], rail: true, highland: true },
    'rekawa-turtle': { coords: [6.0425, 80.8403], rail: false, highland: false },
    'arugam-bay': { coords: [6.8403, 81.8306], rail: false, highland: false },
    colombo: { coords: [6.9271, 79.8612], rail: true, highland: false },
    'sri-pada': { coords: [6.8096, 80.4994], rail: true, highland: true },
    riverston: { coords: [7.5283, 80.7386], rail: false, highland: true },
    pinnawala: { coords: [7.3011, 80.3869], rail: true, highland: false },
    peradeniya: { coords: [7.2712, 80.5966], rail: true, highland: true },
    nonpareil: { coords: [6.7395, 80.7686], rail: false, highland: true },
    panadura: { coords: [6.7132, 79.9026], rail: true, highland: false },
    sinharaja: { coords: [6.4258, 80.4222], rail: false, highland: false },
    kanneliya: { coords: [6.2489, 80.3347], rail: false, highland: false },
    matale: { coords: [7.4675, 80.6234], rail: true, highland: false },
    thalpe: { coords: [5.9955, 80.2862], rail: false, highland: false },
    kitulgala: { coords: [6.9972, 80.4111], rail: false, highland: true },
    'ravana-ella': { coords: [6.8408, 81.0544], rail: false, highland: true },
    'devon-ella': { coords: [6.9515, 80.6301], rail: false, highland: true },
    ambewela: { coords: [6.8981, 80.8022], rail: true, highland: true },
    hakgala: { coords: [6.9274, 80.8201], rail: false, highland: true },
    hiriketiya: { coords: [5.9712, 80.7156], rail: false, highland: false },
    ahangama: { coords: [5.9700, 80.3628], rail: true, highland: false },
    midigama: { coords: [5.9644, 80.3931], rail: true, highland: false },
    hikkaduwa: { coords: [6.1395, 80.0994], rail: true, highland: false },
    'peanut-farm': { coords: [6.7717, 81.8200], rail: false, highland: false },
    madiha: { coords: [5.9375, 80.5200], rail: true, highland: false },
    ambuluwawa: { coords: [7.1636, 80.5469], rail: true, highland: true }
  };

  var DINING_GUIDE = {
    sigiriya: [
      { style: 'local', spot: 'Priyamali Gedara', detail: 'Famous lakeside treehouse serving traditional clay-pot rice & curry' },
      { style: 'cafe', spot: 'Rastarant Sigiriya', detail: 'Traveler-favorite garden spot for fresh smoothies, roti & Sri Lankan curries' }
    ],
    kandy: [
      { style: 'cafe', spot: 'Empire Cafe Kandy', detail: 'Colonial veranda café beside Sri Dalada Maligawa with great coffee & curries' },
      { style: 'local', spot: 'Hela Bojun Hala Kandy', detail: 'Authentic women-run kitchen for hot hoppers, kurakkan roti & milk-rice' }
    ],
    ella: [
      { style: 'cafe', spot: 'Cafe Chill Ella', detail: "Ella's most popular two-story traveler hangout for burgers, curries & cocktails" },
      { style: 'local', spot: 'Matey Hut Ella', detail: 'Beloved tiny local kitchen famous for fresh wood-fired rice & curry' }
    ],
    galle: [
      { style: 'cafe', spot: "Pedlar's Inn Cafe", detail: 'Historic Galle Fort courtyard café for espresso, gelato & brunch' },
      { style: 'seafood', spot: 'A Minute by Tuk Tuk Galle', detail: 'Ocean-view seafood & cocktails inside the Old Dutch Hospital' }
    ],
    unawatuna: [
      { style: 'seafood', spot: 'Kingfisher Unawatuna', detail: 'Long-running beachfront restaurant for grilled snapper, prawns & sunset drinks' },
      { style: 'cafe', spot: "SkinnyTom's Deli", detail: 'Popular Australian-style café for smoothie bowls, sourdough & specialty coffee' }
    ],
    mirissa: [
      { style: 'cafe', spot: 'Shady Lane Mirissa', detail: 'Famous palm-shaded brunch café for smoothie bowls, iced lattes & avo toast' },
      { style: 'seafood', spot: 'Zephyr Restaurant & Bar', detail: 'Stylish beachfront dining for grilled catch-of-the-day & cocktails' }
    ],
    weligama: [
      { style: 'cafe', spot: 'Ceylon Sliders', detail: 'Rooftop surf café overlooking Weligama Bay for brunch & espresso' },
      { style: 'cafe', spot: 'Nomad Cafe & Boutique', detail: 'Traveler-favorite tropical café for smoothie bowls, tacos & cold brew' }
    ],
    'nuwara-eliya': [
      { style: 'local', spot: 'Grand Indian Nuwara Eliya', detail: 'Renowned North Indian & tandoori restaurant at The Grand Hotel' },
      { style: 'cafe', spot: 'Cafe Nuga Nuwara Eliya', detail: 'Cozy highland café for Ceylon tea, hot chocolate & wood-fired dishes' }
    ],
    yala: [
      { style: 'local', spot: 'Refresh Restaurant Tissamaharama', detail: 'Well-loved local spot in Tissa for fresh rice & curry and buffalo curd' },
      { style: 'seafood', spot: 'The Flavors Tissamaharama', detail: 'Popular traveler restaurant for grilled seafood, kottu & Sri Lankan platters' }
    ],
    kumana: [
      { style: 'cafe', spot: 'Salty Swamis Cafe & Surf Shop', detail: 'Surf café for specialty coffee, smoothie bowls & coastal lunches' },
      { style: 'seafood', spot: 'Hideaway Resort Restaurant', detail: 'Beloved garden restaurant in Arugam Bay for seafood & wood-fired pizza' }
    ],
    udawalawe: [
      { style: 'local', spot: 'Machan Udawalawe', detail: 'Popular stop near the park for Sri Lankan rice & curry and cold drinks' },
      { style: 'local', spot: 'The Countryside Udawalawe', detail: 'Traveler-favorite family kitchen for fresh clay-pot curries after safaris' }
    ],
    anuradhapura: [
      { style: 'local', spot: 'Casserole Restaurant Anuradhapura', detail: 'Top-rated local restaurant for authentic rice & curry and kottu' },
      { style: 'cafe', spot: 'Palhena Restaurant Anuradhapura', detail: 'Relaxed garden dining spot loved by visitors exploring the Sacred City' }
    ],
    dambulla: [
      { style: 'local', spot: 'Mango Mango Dambulla', detail: 'Clean, traveler-friendly restaurant for Sri Lankan curries & fresh juices' },
      { style: 'cafe', spot: 'Bentota Bake House Dambulla', detail: 'Classic Sri Lankan bakery & café for short eats, pastries & Ceylon tea' }
    ],
    'horton-plains': [
      { style: 'local', spot: 'Hill Safari Restaurant Ohiya', detail: 'Warm mountain restaurant near Ohiya for hot ginger tea & rice and curry' },
      { style: 'cafe', spot: 'Highland Milk Bar Ambewela', detail: 'Famous highland dairy stop for fresh milk, cheese toast & strawberries' }
    ],
    'rekawa-turtle': [
      { style: 'seafood', spot: 'Cactus Lounge Restaurant Tangalle', detail: 'Oceanfront favorite near Rekawa for grilled seafood & sunset drinks' },
      { style: 'cafe', spot: 'Break Point Tangalle', detail: 'Laid-back coastal café for fresh seafood, smoothie bowls & coffee' }
    ],
    'trinco-jaffna': [
      { style: 'seafood', spot: "Fernando's Beach Bar", detail: 'Uppuveli beachfront bar for grilled fish, cocktails & sunset vibes' },
      { style: 'cafe', spot: 'Cafe on the 18th', detail: 'Top-rated Uppuveli café for breakfast, specialty coffee & seafood' }
    ],
    nilaveli: [
      { style: 'seafood', spot: 'Bambini Restaurant Nilaveli', detail: 'Popular beachfront restaurant near Nilaveli for fresh crab & grilled prawns' },
      { style: 'seafood', spot: "Fernando's Beach Bar", detail: 'Lively Uppuveli beach dining & drinks a short tuk-tuk ride south' }
    ],
    'arugam-bay': [
      { style: 'cafe', spot: 'Salty Swamis Cafe & Surf Shop', detail: "Arugam Bay's #1 surfer café for espresso, smoothie bowls & brunch" },
      { style: 'seafood', spot: 'Hideaway Resort Restaurant', detail: 'Famous palm-garden restaurant for fresh seafood & wood-fired pizza' }
    ],
    colombo: [
      { style: 'seafood', spot: 'Ministry of Crab', detail: 'World-famous lagoon crab restaurant in Colombo Old Dutch Hospital' },
      { style: 'cafe', spot: 'The Gallery Cafe', detail: "Geoffrey Bawa's former office, now a candlelit courtyard restaurant & bar in Colombo 03" },
      { style: 'local', spot: "Upali's by Nawaloka", detail: 'Renowned Colombo restaurant for authentic Sri Lankan rice & curry' }
    ],
    'sri-pada': [
      { style: 'local', spot: 'Wathsala Inn Restaurant Nallathanniya', detail: 'Trailhead restaurant for hot tea, roti & rice before/after climbing' },
      { style: 'local', spot: 'Hugging Clouds Restaurant Nallathanniya', detail: 'Scenic mountain-view dining spot right at the Adam’s Peak base' }
    ],
    riverston: [
      { style: 'local', spot: 'Riverston Nature Hut Restaurant', detail: 'Hillside local spot serving hot Ceylon tea & village rice and curry' },
      { style: 'local', spot: 'Sirilak Restaurant Rattota', detail: 'Popular stop along the Rattota-Riverston road for fresh local meals' }
    ],
    pinnawala: [
      { style: 'local', spot: 'Hotel Elephant Bay Restaurant', detail: 'Maha Oya riverside dining deck overlooking bathing elephants' },
      { style: 'cafe', spot: 'Cafe Pinnalanda', detail: 'Open-air riverfront restaurant right beside the Pinnawala elephant bath' }
    ],
    peradeniya: [
      { style: 'cafe', spot: 'Garden Cafe Peradeniya', detail: 'Cozy café right outside the Royal Botanic Gardens for coffee & snacks' },
      { style: 'local', spot: 'Oak Ray Regency Restaurant', detail: 'Spacious riverside dining near Peradeniya for Sri Lankan buffet & curries' }
    ],
    nonpareil: [
      { style: 'local', spot: 'River Garden Resort Restaurant Belihuloya', detail: 'Riverside dining in Belihuloya for traditional highland rice & curry' },
      { style: 'cafe', spot: 'The Glenrock Belihuloya', detail: 'Scenic valley-view dining & fresh Ceylon tea near Nonpareil' }
    ],
    panadura: [
      { style: 'seafood', spot: 'Barracuda Sea Food Panadura', detail: 'Famous beachfront restaurant for grilled seafood, crab & sunset views' },
      { style: 'local', spot: 'Steam Boat Restaurant Panadura', detail: 'Long-standing coastal favorite for Sri Lankan & Chinese dishes' }
    ],
    sinharaja: [
      { style: 'local', spot: 'Blue Magpie Lodge Restaurant Kudawa', detail: 'Forest-edge lodge kitchen serving hot home-cooked rice & curry' },
      { style: 'local', spot: 'Rainforest Edge Restaurant', detail: 'Scenic hillside dining near Kudawa entrance after rainforest treks' }
    ],
    kanneliya: [
      { style: 'local', spot: 'Kanneliya Forest Resort Restaurant', detail: 'Local kitchen near the reserve entrance for village rice & curry' },
      { style: 'local', spot: 'Udugama Rest House', detail: 'Traditional rest house serving hot tea & southern curries nearby' }
    ],
    matale: [
      { style: 'local', spot: 'Viharahena Restaurant Matale', detail: 'Popular Matale spot for fragrant spice-country rice & curry' },
      { style: 'local', spot: 'Ranweli Spice Garden Restaurant', detail: 'Garden dining amid nutmeg & clove trees with spice-infused lunch' }
    ],
    thalpe: [
      { style: 'seafood', spot: 'Wijaya Beach Restaurant', detail: 'Thalpe beachfront restaurant for wood-fired pizza & seafood' },
      { style: 'cafe', spot: 'Owl and the Pussycat Restaurant', detail: 'Oceanfront dining on the Thalpe reef for cocktails & coastal plates' }
    ],
    kitulgala: [
      { style: 'local', spot: 'Kitulgala Rest House Restaurant', detail: 'Historic Kelani riverside veranda famous for traditional curry lunches' },
      { style: 'cafe', spot: "Rafter's Retreat Restaurant", detail: 'Riverside deck beside the rapids for hot ginger tea & post-rafting meals' }
    ],
    'ravana-ella': [
      { style: 'cafe', spot: 'Ravana Pool Club', detail: 'Famous cliffside infinity-pool club & restaurant overlooking Ella' },
      { style: 'cafe', spot: 'Cafe Chill Ella', detail: 'Ella town’s top-rated traveler hangout just 10 minutes uphill' }
    ],
    'devon-ella': [
      { style: 'cafe', spot: 'Mlesna Tea Castle St. Clair', detail: 'Stone-castle tea lounge overlooking the St. Clair & Devon valley' },
      { style: 'local', spot: 'Devon View Restaurant', detail: 'Roadside viewpoint restaurant facing Devon Falls for tea & hot snacks' }
    ],
    ambewela: [
      { style: 'cafe', spot: 'Highland Milk Bar Ambewela', detail: 'Famous dairy bar for fresh milk, grilled cheese & local yogurt' },
      { style: 'cafe', spot: 'Ambewela Farm Cafe', detail: 'Cool-climate café at New Zealand Farm for hot drinks & snacks' }
    ],
    hakgala: [
      { style: 'cafe', spot: 'Cafe Nuga Nuwara Eliya', detail: 'Popular highland café 15 minutes from Hakgala for coffee & warm meals' },
      { style: 'local', spot: 'Seetha Eliya Tea & Snack Bar', detail: 'Cozy roadside stop near Hakgala Garden for hot Ceylon tea & roti' }
    ],
    hiriketiya: [
      { style: 'seafood', spot: 'Smoke & Bitters', detail: "Asia's 50 Best acclaimed smokehouse & cocktail bar by Hiriketiya" },
      { style: 'cafe', spot: 'Dots Bay House', detail: 'Beachfront café & restaurant right on Hiriketiya horseshoe bay' }
    ],
    ahangama: [
      { style: 'cafe', spot: 'Cactus Ahangama', detail: 'Beachfront specialty coffee & post-surf brunch overlooking Kabalana coast' },
      { style: 'seafood', spot: 'Hotel de Uncles', detail: 'Beloved retro Sri Lankan seafood, hoppers & cocktail spot in Ahangama' }
    ],
    midigama: [
      { style: 'cafe', spot: 'Cheeky Monkey Midigama', detail: 'Oceanfront surf café right in front of Lazy Left reef break' },
      { style: 'local', spot: "Ram's Surf Restaurant", detail: 'Classic reef-side veranda watching barrels peel across Rams right-hander' }
    ],
    hikkaduwa: [
      { style: 'cafe', spot: 'Salty Swamis Cafe & Surf Shop', detail: 'Specialty espresso, sourdough brunch & handcrafted surfboards on the beach' },
      { style: 'seafood', spot: 'Top Secret Beach Restaurant', detail: 'Toes-in-the-sand grilled prawns, snapper & sunset drinks on Narigama beach' }
    ],
    'peanut-farm': [
      { style: 'local', spot: 'Peanut Farm Beach Cafe', detail: 'Rustic palm-thatch surf shack serving fresh fruit juices, roti & rice-and-curry between sessions' },
      { style: 'cafe', spot: 'Whiskey Point Surf Lounge', detail: 'Laid-back beachfront hangout for cold king coconuts and grilled catch after dawn patrol' }
    ],
    madiha: [
      { style: 'seafood', spot: "The Doctor's House Madiha", detail: 'Historic 200-year-old Dutch hospital turned open-air surf garden, wood-fired pizza & seafood bar' },
      { style: 'cafe', spot: 'oko. Madiha', detail: 'Minimalist coastal espresso & smoothie-bowl café steps from Madiha reef' }
    ],
    ambuluwawa: [
      { style: 'local', spot: 'Gampola Heritage Spice Kitchen', detail: 'Hill-country clay-pot rice & curry and jakfruit dishes along the Mahaweli Valley' },
      { style: 'cafe', spot: 'Highlands Tea & Hopper Pavilion', detail: 'Fresh upcountry BOP tea, crispy egg hoppers, and cardamom kithul sweets near Kandy road' }
    ]
  };

  function haversineKm(a, b) {
    var R = 6371;
    var toRad = function (deg) { return deg * Math.PI / 180; };
    var dLat = toRad(b[0] - a[0]);
    var dLng = toRad(b[1] - a[1]);
    var s1 = Math.sin(dLat / 2);
    var s2 = Math.sin(dLng / 2);
    var h = s1 * s1 + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * s2 * s2;
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  function estimateRouteLeg(origin, targetId, transportMode) {
    var fromMeta = typeof origin === 'string'
      ? (DEST_GEO[origin] || START_HUBS.filter(function (h) { return h.id === origin; })[0])
      : origin;
    var toMeta = DEST_GEO[targetId];
    if (!fromMeta || !toMeta) return null;

    var crowKm = haversineKm(fromMeta.coords, toMeta.coords);
    if (crowKm < 12) {
      return { km: Math.round(crowKm * 1.2), mins: 25, railAvailable: false, mode: transportMode || 'chauffeur' };
    }
    var bendFactor = (fromMeta.highland || toMeta.highland) ? 1.38 : 1.20;
    var roadKm = Math.round(crowKm * bendFactor);
    var avgKmh = (fromMeta.highland || toMeta.highland) ? 31 : 46;
    if (transportMode === 'suv') avgKmh = Math.max(29, avgKmh - 2);
    var mins = Math.max(30, Math.round((roadKm / avgKmh) * 60 / 5) * 5);
    var railAvailable = Boolean(fromMeta.rail && toMeta.rail);
    return {
      km: roadKm,
      mins: mins,
      railAvailable: railAvailable,
      scenicHillRail: Boolean(railAvailable && fromMeta.highland && toMeta.highland),
      mode: transportMode || 'chauffeur'
    };
  }

  var HOTELS_GUIDE = {
    sigiriya: {
      fiveStar: [
        { name: 'Water Garden Sigiriya', note: 'Private pool villas facing Sigiriya Rock across water gardens' },
        { name: 'Aliya Resort & Spa', note: 'Infinity pool overlooking Sigiriya & Pidurangala ridges' }
      ],
      fourStar: [
        { name: 'Jetwing Vil Uyana', note: 'Wetland & paddy-field villas near Sigiriya' },
        { name: 'Camellia Resort & Spa', note: 'Spacious chalets & pool 10 minutes from the Lion Rock' }
      ],
      threeStar: [
        { name: 'Hotel Sigiriya', note: 'Eco-lodge beside the fortress & bird sanctuary' },
        { name: 'Sigiriya Village', note: 'Cottage-style retreat set in lush tropical gardens' }
      ]
    },
    kandy: {
      fiveStar: [
        { name: 'Theva Residency', note: 'Boutique hilltop hotel with views over Kandy' },
        { name: "Earl's Regency", note: 'Riverside 5-star resort near Tennekumbura' }
      ],
      fourStar: [
        { name: 'Cinnamon Citadel Kandy', note: 'Mahaweli riverside hotel with tranquil pool & gardens' },
        { name: 'Mahaweli Reach Hotel', note: 'Classic Kandyan hospitality on the river bend' }
      ],
      threeStar: [
        { name: "Queen's Hotel Kandy", note: 'Historic colonial landmark beside Sri Dalada Maligawa' },
        { name: 'Hotel Suisse', note: 'Heritage lakeside hotel steps from Kandy Lake' }
      ]
    },
    ella: {
      fiveStar: [
        { name: '98 Acres Resort & Spa', note: "Tea-estate chalets facing Little Adam's Peak" },
        { name: 'EKHO Ella', note: 'Cliffside suites with sweeping Ella Gap views' }
      ],
      fourStar: [
        { name: 'Mountain Heavens Ella', note: 'Panoramic valley-edge rooms & infinity pool' },
        { name: 'Ella Jungle Resort', note: 'Secluded river-valley eco suites surrounded by forest' }
      ],
      threeStar: [
        { name: 'Ella Mount Heaven', note: 'Valley-view rooms minutes from Ella town' },
        { name: 'Zion View Ella', note: 'Hillside comfort overlooking Ella Rock' }
      ]
    },
    'trinco-jaffna': {
      fiveStar: [
        { name: 'Trinco Blu by Cinnamon', note: 'Oceanfront resort on Uppuveli golden sands' },
        { name: 'Amaranthe Bay Resort', note: 'Lagoon-front luxury suites & private plunge pools' }
      ],
      fourStar: [
        { name: 'Anantamaa Hotel', note: 'Modern coastal resort with pool steps from the beach' },
        { name: 'Jetwing Jaffna', note: 'Contemporary 4-star tower in the heart of Jaffna' }
      ],
      threeStar: [
        { name: 'JKAB Beach Resort', note: 'Relaxed beachfront rooms on Uppuveli Bay' },
        { name: 'Pigeon Island Beach Resort', note: 'Coastal comfort near Nilaveli & reef boats' }
      ]
    },
    nilaveli: {
      fiveStar: [
        { name: 'Uga Jungle Beach', note: 'Secluded beach & jungle luxury cabins in Kuchchaveli' },
        { name: 'Anantamaa Hotel', note: 'Oceanfront resort along quiet Nilaveli shore' }
      ],
      fourStar: [
        { name: 'Nilaveli Beach Resort', note: 'Established beachfront resort with pool facing Pigeon Island' },
        { name: 'Cardamon Hotel Nilaveli', note: 'Cozy coastal hotel minutes from Nilaveli Beach & reef boats' }
      ],
      threeStar: [
        { name: 'Nilaveli Beach Hotel', note: 'Classic beachfront stay facing Pigeon Island' },
        { name: 'Sea Lotus Park', note: 'Quiet coastal rooms steps from the sand' }
      ]
    },
    galle: {
      fiveStar: [
        { name: 'Amangalla', note: '17th-century heritage luxury inside Galle Fort' },
        { name: 'Jetwing Lighthouse', note: 'Geoffrey Bawa oceanfront landmark just north of the Fort' }
      ],
      fourStar: [
        { name: 'Tamarind Hill', note: 'Restored 250-year-old manor house in Dadalla, Galle' },
        { name: 'Le Grand Galle', note: 'Contemporary oceanfront suites overlooking the Fort walls' }
      ],
      threeStar: [
        { name: 'The Fort Printers', note: 'Intimate heritage mansion inside the Fort walls' },
        { name: 'Deco on 44', note: 'Art-deco boutique stay on Lighthouse Street' }
      ]
    },
    unawatuna: {
      fiveStar: [
        { name: 'Araliya Beach Resort & Spa', note: 'Full-service beachfront resort on Unawatuna Bay' },
        { name: 'Thaproban Pavilion Waves', note: 'Clifftop ocean-view suites above the bay' }
      ],
      fourStar: [
        { name: 'Cantaloupe Aqua', note: 'Chic beachfront pool club & ocean-view rooms' },
        { name: 'Coco Bay Unawatuna', note: 'Boutique bayfront suites with private beach cove' }
      ],
      threeStar: [
        { name: 'Thaproban Beach House', note: "Right on Unawatuna's calm horseshoe crescent" },
        { name: 'Flower Garden Hotel', note: 'Tropical garden pool 5 minutes from the beach' }
      ]
    },
    mirissa: {
      fiveStar: [
        { name: 'Sri Sharavi Beach Villas & Spa', note: 'Oceanfront villas & saltwater infinity pool' },
        { name: 'Lantern Boutique Hotel', note: 'Luxury beachfront suites near Mirissa' }
      ],
      fourStar: [
        { name: 'Mandara Resort Mirissa', note: 'Beachfront 4-star resort & spa on Mirissa Bay' },
        { name: 'Triple O Six', note: 'Stylish ocean-view boutique hotel near Coconut Tree Hill' }
      ],
      threeStar: [
        { name: 'Paradise Beach Club', note: 'Direct beachfront rooms & pool in Mirissa Bay' },
        { name: 'Somerset Mirissa Blue', note: 'Hilltop bay views near Coconut Tree Hill' }
      ]
    },
    weligama: {
      fiveStar: [
        { name: 'Cape Weligama', note: 'Clifftop luxury pavilions overlooking the Indian Ocean' },
        { name: 'Weligama Bay Marriott Resort', note: 'Beachfront 5-star resort right on the surf bay' }
      ],
      fourStar: [
        { name: 'W15 Weligama', note: 'Trendy beachfront boutique hotel & ocean deck' },
        { name: 'Twenty-Two Weligambay', note: 'Modern coastal suites overlooking Weligama Bay' }
      ],
      threeStar: [
        { name: 'Weligama Bay Resort', note: 'Beachfront chalets & pool along the bay' },
        { name: 'Hangtime Hostel & Rooms', note: 'Breezy surf-front stay overlooking the break' }
      ]
    },
    'nuwara-eliya': {
      fiveStar: [
        { name: 'The Grand Hotel', note: 'Colonial-era 5-star hotel with gardens' },
        { name: 'Heritance Tea Factory', note: 'Converted 19th-century tea factory in Kandapola' }
      ],
      fourStar: [
        { name: 'Araliya Green Hills', note: 'Heated indoor pool & highland views near town' },
        { name: 'The Golden Ridge Hotel', note: 'Mountain-ridge suites overlooking the valley' }
      ],
      threeStar: [
        { name: "Jetwing St. Andrew's", note: 'Tudor-style country house near Victoria Park' },
        { name: 'Araliya Red', note: 'Warm highland comfort near Gregory Lake' }
      ]
    },
    yala: {
      fiveStar: [
        { name: 'Wild Coast Tented Lodge', note: 'Cocoon-shaped tents beside Yala beach & dunes' },
        { name: 'Cinnamon Wild Yala', note: 'Luxury chalets bordering Yala Block I' }
      ],
      fourStar: [
        { name: 'DoubleTree by Hilton Weerawila', note: 'Lakeside 4-star resort 30 minutes from Yala gate' },
        { name: 'EKHO Safari Tissa', note: 'Lakeside rooms & pool right on Tissa Wewa' }
      ],
      threeStar: [
        { name: 'Jetwing Yala', note: 'Eco-resort beside sand dunes & safari gate' },
        { name: 'Chaarya Resort & Spa', note: 'Tissamaharama lakeside base for dawn safaris' }
      ]
    },
    udawalawe: {
      fiveStar: [
        { name: 'Grand Udawalawe Safari Resort', note: 'Luxury safari lodge minutes from the park gate' },
        { name: "Kalu's Hideaway", note: 'Quiet riverside lodge in Udawalawe' }
      ],
      fourStar: [
        { name: 'Centauria Lake Resort', note: 'Lakeside rooms & pool near Udawalawe Reservoir' },
        { name: 'Kottawatta River Bank Resort', note: 'Top-rated riverside cottages & safari base near Udawalawe' }
      ],
      threeStar: [
        { name: 'Centauria Wild', note: 'Comfortable safari base near the reservoir' },
        { name: 'Athgira River Camp', note: 'Riverside cottages & glamping near the park' }
      ]
    },
    anuradhapura: {
      fiveStar: [
        { name: 'Ulagalla by Uga Escapes', note: '150-year-old mansion & private pool villas' },
        { name: 'Forest Rock Garden Resort', note: 'Jungle suites near the heritage zone' }
      ],
      fourStar: [
        { name: 'Rajarata Hotel', note: 'Contemporary 4-star stay close to the Sacred City' },
        { name: 'Miridiya Lake Resort', note: 'Tranquil rooms overlooking Nuwara Wewa tank' }
      ],
      threeStar: [
        { name: 'Heritage Hotel Anuradhapura', note: 'Lakeside stay beside Tissa Wewa' },
        { name: 'Palm Garden Village', note: 'Garden cottages convenient to the Sacred City' }
      ]
    },
    dambulla: {
      fiveStar: [
        { name: 'Heritance Kandalama', note: "Geoffrey Bawa's cliffside eco-hotel" },
        { name: 'Jetwing Lake', note: 'Contemporary lakeside resort in Dambulla' }
      ],
      fourStar: [
        { name: 'Amaya Lake Dambulla', note: 'Chalet-style lakeside resort beside Kandalama Tank' },
        { name: 'Occidental Paradise Dambulla', note: 'Spacious garden resort & pool in the Cultural Triangle' }
      ],
      threeStar: [
        { name: 'Sundaras Resort & Spa', note: 'Quiet garden resort near the Cave Temple' },
        { name: 'Pelwehera Village Resort', note: 'Relaxed base for Cultural Triangle day trips' }
      ]
    },
    'arugam-bay': {
      fiveStar: [
        { name: 'Jetwing Surf', note: 'Eco-luxury cabanas on Pottuvil beach' },
        { name: 'Karpaha Sands', note: 'Boutique tented suites north of Arugam Bay' }
      ],
      fourStar: [
        { name: 'The Spice Trail', note: 'Stylish tropical villas & pool near Arugam Bay' },
        { name: 'Paper Moon Kudils', note: 'Intimate beachfront cabanas in Whisky Point' }
      ],
      threeStar: [
        { name: 'Stardust Beach Hotel', note: 'Classic surf-front rooms in Arugam Bay' },
        { name: 'Bay Vista Hotel', note: 'Rooftop ocean views steps from Main Point' }
      ]
    },
    colombo: {
      fiveStar: [
        { name: 'Galle Face Hotel', note: 'Oceanfront heritage hotel, open since 1864' },
        { name: 'Shangri-La Colombo', note: 'Modern 5-star tower overlooking Galle Face Green' }
      ],
      fourStar: [
        { name: 'Cinnamon Red Colombo', note: 'Sleek rooftop infinity pool in Colombo 03' },
        { name: 'Jetwing Colombo Seven', note: 'Rooftop pool & heritage neighborhood in Cinnamon Gardens' }
      ],
      threeStar: [
        { name: 'Fairway Colombo', note: 'Smart central stay in Colombo Fort' },
        { name: 'ME Colombo', note: 'Contemporary boutique hotel in Havelock Town' }
      ]
    },
    kitulgala: {
      fiveStar: [
        { name: 'Palmstone Retreat', note: 'Luxury rainforest villas near Kitulgala' },
        { name: 'Moksha at Kitulgala', note: 'Secluded river-valley boutique retreat' }
      ],
      fourStar: [
        { name: 'Aramya Riverfront Boutique Resort Kitulgala', note: 'High-end riverfront boutique resort near the Kelani rapids' },
        { name: 'Wanakaset Forest Glamping', note: 'Top-rated mountain & garden glamping in Kitulgala' }
      ],
      threeStar: [
        { name: 'Kitulgala Rest House', note: 'Historic Kelani riverside veranda' },
        { name: "Rafter's Retreat", note: 'Eco-chalets right beside the rafting put-in' }
      ]
    },
    thalpe: {
      fiveStar: [
        { name: 'Owl and the Pussycat', note: 'Boutique oceanfront luxury right on Thalpe reef' },
        { name: 'Eraeliya Villas & Gardens', note: 'Private beachfront villas in Thalpe' }
      ],
      fourStar: [
        { name: 'Sielen Diva', note: 'Ocean-view boutique suites & infinity pool right on Talpe Beach' },
        { name: 'Ishq Talpe', note: 'Intimate coastal villa-hotel on Thalpe golden beach' }
      ],
      threeStar: [
        { name: 'Wijaya Beach', note: 'Beachfront rooms & dining by the reef pool' },
        { name: 'Talpe Paradise', note: 'Highly rated beachfront rooms along the Talpe reef coast' }
      ]
    },
    hiriketiya: {
      fiveStar: [
        { name: 'Anantara Peace Haven Tangalle', note: 'Clifftop 5-star resort 15 mins from Hiriketiya' },
        { name: 'Halcyon Mawella', note: 'Luxury beachfront boutique estate nearby' }
      ],
      fourStar: [
        { name: 'La Playa Hiriketiya', note: 'Boutique coastal suites steps from the horseshoe bay' },
        { name: 'Dickwella Resort & Spa', note: 'Peninsula resort surrounded by twin beaches' }
      ],
      threeStar: [
        { name: 'Salt House Hiriketiya', note: 'Stylish surf & yoga stay steps from the bay' },
        { name: 'Dots Bay House', note: 'Lively beachfront rooms right on Hiriketiya' }
      ]
    }
  };

  var HOTEL_FALLBACK_MAP = {
    kumana: 'yala',
    'horton-plains': 'nuwara-eliya',
    'rekawa-turtle': 'hiriketiya',
    'sri-pada': 'kitulgala',
    riverston: 'kandy',
    pinnawala: 'kandy',
    peradeniya: 'kandy',
    nonpareil: 'ella',
    panadura: 'colombo',
    sinharaja: 'galle',
    kanneliya: 'galle',
    matale: 'kandy',
    'ravana-ella': 'ella',
    'devon-ella': 'nuwara-eliya',
    ambewela: 'nuwara-eliya',
    hakgala: 'nuwara-eliya',
    ahangama: 'weligama',
    midigama: 'weligama',
    hikkaduwa: 'galle',
    'peanut-farm': 'arugam-bay',
    madiha: 'mirissa',
    ambuluwawa: 'kandy'
  };

  function getHotelsForDestination(destId) {
    var key = HOTELS_GUIDE[destId] ? destId : (HOTEL_FALLBACK_MAP[destId] || 'colombo');
    return HOTELS_GUIDE[key] || { fiveStar: [], threeStar: [] };
  }

  var VILLAS_GUIDE = {
    sigiriya: {
      luxury: [
        { name: 'Aarawild Luxury Villas Sigiriya', note: 'Private pool villas with thatched roofs set in Sigiriya greenery', image: './assets/images/villas/aarawild-sigiriya.jpg' }
      ],
      semiLuxury: [
        { name: 'Vainika Wild Sigiriya', note: 'Boutique nature villa with tranquil swimming pool near Lion Rock', image: './assets/images/villas/vainika-wild-sigiriya.jpg' }
      ],
      budget: [
        { name: 'Sigiri Dilu Villa', note: 'Charming thatched garden cottage villa minutes from Sigiriya', image: './assets/images/villas/sigiri-dilu-villa.jpg' }
      ]
    },
    kandy: {
      luxury: [
        { name: 'Sati Wellness Kandy', note: 'Architectural hillside villa with infinity pool overlooking Kandy hills', image: './assets/images/villas/sati-wellness-kandy.jpg' }
      ],
      semiLuxury: [
        { name: 'Hebron Gardens House', note: 'Boutique garden pool villa in serene Peradeniya, Kandy', image: './assets/images/villas/hebron-gardens-kandy.jpg' }
      ],
      budget: [
        { name: 'Ranthilaka Villas', note: 'Sunlit forest-framed A-frame chalet villa in Kandy', image: './assets/images/villas/ranthilaka-villas.jpg' }
      ]
    },
    ella: {
      luxury: [
        { name: 'O2 Villas Ella', note: 'Upscale timber-and-stone mountain villas surrounded by tea slopes', image: './assets/images/villas/o2-villas-ella.jpg' }
      ],
      semiLuxury: [
        { name: 'Harmony Hills Boutique Villa', note: 'Stylish hillside villa with panoramic Ella valley views', image: './assets/images/villas/harmony-hills-ella.jpg' }
      ],
      budget: [
        { name: 'Shambala Retreat Ella', note: 'Private valley-view veranda villa facing Ravana Falls', image: './assets/images/villas/shambala-retreat-ella.jpg' }
      ]
    },
    'nuwara-eliya': {
      luxury: [
        { name: 'Stafford Bungalow', note: 'Heritage luxury bungalow & pool inside a private highland tea estate in Ragala', image: './assets/images/villas/stafford-bungalow.jpg' }
      ],
      semiLuxury: [
        { name: 'The Edgware Cabana', note: 'Distinctive A-frame highland villa with hot tub & flower gardens', image: './assets/images/villas/edgware-cabana.jpg' }
      ],
      budget: [
        { name: 'C I Residence', note: 'Cozy mountain-view villa residence in Nuwara Eliya', image: './assets/images/villas/ci-residence.jpg' }
      ]
    },
    galle: {
      luxury: [
        { name: 'The Merchant', note: 'Restored heritage courtyard villa inside historic Galle Fort', image: './assets/images/villas/the-merchant-galle.jpg' }
      ],
      semiLuxury: [
        { name: 'Villa de Jojo', note: 'Tropical boutique pool villa with sunlit veranda in Galle', image: './assets/images/villas/villa-de-jojo.jpg' }
      ],
      budget: [
        { name: 'Southern Bless Inn', note: 'Welcoming palm-framed garden villa near Galle Fort', image: './assets/images/villas/southern-bless-inn.jpg' }
      ]
    },
    thalpe: {
      luxury: [
        { name: 'Ivory House Talpe', note: '4-bedroom private pool estate with personal chef & paddy views', image: './assets/images/villas/ivory-house-talpe.jpg' }
      ],
      semiLuxury: [
        { name: 'Woradi Solitude Bungalow', note: 'Private bungalow with a stone-deck pool in Talpe', image: './assets/images/villas/woradi-solitude.jpg' }
      ],
      budget: [
        { name: 'Coco Breeze Villa', note: 'Relaxed tropical veranda villa minutes from Talpe Beach', image: './assets/images/villas/coco-breeze-villa.jpg' }
      ]
    },
    weligama: {
      luxury: [
        { name: 'The Six Weligama', note: 'Ocean-facing beachfront private pool villa on Weligama coast', image: './assets/images/villas/the-six-weligama.jpg' }
      ],
      semiLuxury: [
        { name: 'The Castle by Scenic Weligama', note: 'Boutique poolside villa steps from Weligama surf bay', image: './assets/images/villas/castle-scenic-weligama.jpg' }
      ],
      budget: [
        { name: 'Foozoo Mantra Weligama', note: 'Whitewashed pillared veranda villa in peaceful Weligama', image: './assets/images/villas/foozoo-mantra.jpg' }
      ]
    },
    hiriketiya: {
      luxury: [
        { name: 'Kadju House Tangalle', note: 'Oceanfront 4-bedroom infinity pool villa with chef on the south coast', image: './assets/images/villas/kadju-house.jpg' }
      ],
      semiLuxury: [
        { name: 'South Coast Villas by Mandala', note: 'Palm-lined beachfront boutique pool villa near Tangalle & Hiriketiya', image: './assets/images/villas/south-coast-mandala.jpg' }
      ],
      budget: [
        { name: 'Sunbeam Villa', note: 'Bright courtyard garden villa near southern coves', image: './assets/images/villas/sunbeam-villa.jpg' }
      ]
    },
    yala: {
      luxury: [
        { name: 'Mayur Lodge by Nyne Hotels', note: 'Upscale safari private pool villa bordering Yala wilderness', image: './assets/images/villas/mayur-lodge-yala.jpg' }
      ],
      semiLuxury: [
        { name: 'YalaWay Nature Villa', note: 'Scenic wooden safari villa in Tissamaharama near Yala gate', image: './assets/images/villas/yalaway-nature-villa.jpg' }
      ],
      budget: [
        { name: 'Kumbuk Tree House Yala Safari Place', note: 'Riverfront treehouse safari villa surrounded by kumbuk trees', image: './assets/images/villas/kumbuk-tree-house.jpg' }
      ]
    },
    'trinco-jaffna': {
      luxury: [
        { name: 'Ceylon Villa Nilaveli', note: 'Spacious 4-bedroom private pool villa near Nilaveli Beach', image: './assets/images/villas/ceylon-villa-nilaveli.jpg' }
      ],
      semiLuxury: [
        { name: 'Uppuveli Beach by DSK', note: 'Beachfront plunge-pool villas along golden Uppuveli sands', image: './assets/images/villas/uppuveli-beach-dsk.jpg' }
      ],
      budget: [
        { name: 'So-J Beach Villa', note: 'Modern two-story beach villa with pool in Trincomalee', image: './assets/images/villas/so-j-beach-villa.jpg' }
      ]
    },
    'arugam-bay': {
      luxury: [
        { name: 'Jetwing Kottukal Beach House', note: 'Palm-fringed beachfront boutique house villa & pool near Arugam Bay', image: './assets/images/villas/jetwing-kottukal.jpg' }
      ],
      semiLuxury: [
        { name: 'Domestic Villa', note: 'Private 2-bedroom tropical courtyard villa near Arugam Bay surf', image: './assets/images/villas/domestic-villa-arugam.jpg' }
      ],
      budget: [
        { name: 'Ulla Arugam Bay', note: 'Shaded garden cottage villa steps from Arugam Bay beach', image: './assets/images/villas/ulla-arugam-bay.jpg' }
      ]
    },
    colombo: {
      luxury: [
        { name: 'Villa Lagoonscape', note: '4-bedroom waterfront lagoon estate villa with lap pool near Colombo/Negombo', image: './assets/images/villas/villa-lagoonscape.jpg' }
      ],
      semiLuxury: [
        { name: 'Palms Villa', note: 'Stylish villa with saltwater pool & tropical lawn near CMB airport', image: './assets/images/villas/palms-villa-negombo.jpg' }
      ],
      budget: [
        { name: 'Sujeewani Villa', note: 'Popular garden & pool villa minutes from Negombo lagoon', image: './assets/images/villas/sujeewani-villa.jpg' }
      ]
    }
  };

  var VILLA_FALLBACK_MAP = {
    dambulla: 'sigiriya',
    anuradhapura: 'sigiriya',
    riverston: 'kandy',
    pinnawala: 'kandy',
    peradeniya: 'kandy',
    matale: 'kandy',
    kitulgala: 'kandy',
    'sri-pada': 'kandy',
    'horton-plains': 'nuwara-eliya',
    'devon-ella': 'nuwara-eliya',
    ambewela: 'nuwara-eliya',
    hakgala: 'nuwara-eliya',
    nonpareil: 'ella',
    'ravana-ella': 'ella',
    unawatuna: 'galle',
    sinharaja: 'galle',
    kanneliya: 'galle',
    mirissa: 'weligama',
    'rekawa-turtle': 'hiriketiya',
    udawalawe: 'yala',
    kumana: 'yala',
    nilaveli: 'trinco-jaffna',
    panadura: 'colombo',
    ahangama: 'weligama',
    midigama: 'weligama',
    hikkaduwa: 'galle',
    'peanut-farm': 'arugam-bay',
    madiha: 'weligama',
    ambuluwawa: 'kandy'
  };

  function getVillasForDestination(destId) {
    var key = VILLAS_GUIDE[destId] ? destId : (VILLA_FALLBACK_MAP[destId] || 'galle');
    return VILLAS_GUIDE[key] || { luxury: [], semiLuxury: [], budget: [] };
  }

  var HERITAGE_CULTURE = [
    {
      id: 'rice-and-curry',
      category: 'food',
      badge: 'Traditional Cuisine',
      localName: 'Bath & Curry',
      title: 'Clay-Pot Rice & Curry',
      image: './assets/images/culture/rice-and-curry.jpg',
      description: 'Steaming heirloom or red rice served with slow-simmered dhal (parippu), young jackfruit (polos), tempered okra, and freshly ground coconut pol sambol.',
      whereLabel: 'Best in Colombo, Kandy & Galle',
      destId: 'kandy'
    },
    {
      id: 'hoppers',
      category: 'food',
      badge: 'Traditional Cuisine',
      localName: 'Appa & Biththara Appa',
      title: 'Crispy Hoppers & Egg Hoppers',
      image: './assets/images/culture/hoppers.jpg',
      description: 'Bowl-shaped fermented rice-flour and coconut-milk pancakes with lacy edges and a soft-set egg center, paired with sweet caramelized seeni sambol.',
      whereLabel: 'Best in Colombo, Galle & Ella',
      destId: 'colombo'
    },
    {
      id: 'kottu-roti',
      category: 'food',
      badge: 'Traditional Cuisine',
      localName: 'Kottu Roti',
      title: 'Griddle-Chopped Kottu Roti',
      image: './assets/images/culture/kottu-roti.jpg',
      description: 'Sri Lanka\'s favorite evening street dish: flaky godamba roti rhythmically chopped on a hot iron griddle with aromatic curry gravy, vegetables, egg, or roast chicken.',
      whereLabel: 'Best in Colombo, Kandy & Weligama',
      destId: 'colombo'
    },
    {
      id: 'lamprais',
      category: 'food',
      badge: 'Traditional Cuisine',
      localName: 'Lamprais',
      title: 'Banana-Leaf Baked Lamprais',
      image: './assets/images/culture/lamprais.jpg',
      description: 'Dutch-Burgher heritage parcel slow-baked in a scorched banana leaf with stock-infused samba rice, spiced frikkadel meatballs, brinjal pahi, and blachan.',
      whereLabel: 'Best in Colombo & Galle Fort',
      destId: 'galle'
    },
    {
      id: 'kiribath',
      category: 'food',
      badge: 'Traditional Cuisine',
      localName: 'Kiribath & Lunumiris',
      title: 'Ceremonial Milk Rice',
      image: './assets/images/culture/kiribath.jpg',
      description: 'Rich rice cooked in thick coconut milk and cut into auspicious diamonds for dawn breakfasts and Sinhala & Tamil New Year, served with fiery onion-chili lunumiris.',
      whereLabel: 'Best in Kandy & Anuradhapura',
      destId: 'anuradhapura'
    },
    {
      id: 'string-hoppers',
      category: 'food',
      badge: 'Traditional Cuisine',
      localName: 'Idiyappam',
      title: 'String Hoppers & Kiri Hodi',
      image: './assets/images/culture/string-hoppers.jpg',
      description: 'Delicate steamed rice-flour nests woven on bamboo mats and served warm with saffron-tinted coconut milk gravy (kiri hodi) and spicy sambol.',
      whereLabel: 'Best in Galle, Nuwara Eliya & Jaffna',
      destId: 'nuwara-eliya'
    },
    {
      id: 'jaffna-crab',
      category: 'food',
      badge: 'Traditional Cuisine',
      localName: 'Jaffna Kool & Crab',
      title: 'Jaffna Lagoon Crab Curry',
      image: './assets/images/culture/jaffna-crab.jpg',
      description: 'Fiery northern Tamil seafood specialty simmered with roasted Jaffna curry spices, drumstick leaves, tamarind, and palmyrah root flour.',
      whereLabel: 'Best in Jaffna & Trincomalee',
      destId: 'trinco-jaffna'
    },
    {
      id: 'curd-treacle-tea',
      category: 'food',
      badge: 'Traditional Cuisine',
      localName: 'Meekiri, Kithul & Ceylon Tea',
      title: 'Buffalo Curd, Kithul Treacle & Ceylon Tea',
      image: './assets/images/culture/curd-treacle-tea.jpg',
      description: 'Velvety Ruhuna clay-pot curd drizzled with smoky kithul palm treacle, alongside golden king coconut (thambili) and hand-picked high-grown Ceylon tea.',
      whereLabel: 'Best in Nuwara Eliya, Ella & Yala',
      destId: 'ella'
    },
    {
      id: 'watalappan',
      category: 'food',
      badge: 'Traditional Cuisine',
      localName: 'Watalappan',
      title: 'Spiced Coconut Jaggery Watalappan',
      image: './assets/images/culture/watalappan.jpg',
      description: 'Sri Lankan Malay heritage steamed custard rich with dark kithul jaggery, thick coconut milk, crushed green cardamom, nutmeg, and roasted cashews.',
      whereLabel: 'Best in Colombo & Galle',
      destId: 'colombo'
    },
    {
      id: 'konda-kavum',
      category: 'food',
      badge: 'Traditional Cuisine',
      localName: 'Konda Kavum',
      title: 'Traditional Avurudu Konda Kavum',
      image: './assets/images/culture/konda-kavum.jpg',
      description: 'Festive New Year oil cakes crafted from roasted rice flour and warm kithul treacle, shaped with its distinctive topknot in sizzling coconut oil.',
      whereLabel: 'Best in Kandy & Southern Villages',
      destId: 'kandy'
    },
    {
      id: 'kokis',
      category: 'food',
      badge: 'Traditional Cuisine',
      localName: 'Kokis',
      title: 'Crispy Golden Flower Kokis',
      image: './assets/images/culture/kokis.jpg',
      description: 'Delicate wheel-shaped savory-sweet crisps dipped from brass molds in rice-flour, turmeric, and coconut-milk batter for auspicious island celebrations.',
      whereLabel: 'Best in Galle, Kandy & Colombo',
      destId: 'galle'
    },
    {
      id: 'hot-butter-cuttlefish',
      category: 'food',
      badge: 'Traditional Cuisine',
      localName: 'Hot Butter Cuttlefish',
      title: 'Sri Lankan Hot Butter Cuttlefish',
      image: './assets/images/culture/hot-butter-cuttlefish.jpg',
      description: 'Colombo\'s beloved coastal specialty: crisp-battered Indian Ocean cuttlefish tossed in spiced garlic-chili butter with fried curry leaves and spring onions.',
      whereLabel: 'Best in Colombo & West Coast',
      destId: 'colombo'
    },
    {
      id: 'dalada-perahera',
      category: 'heritage',
      badge: 'Living Heritage',
      localName: 'Sri Dalada Esala Perahera',
      title: 'Kandy Sri Dalada Esala Perahera',
      image: './assets/images/culture/dalada-perahera.jpg',
      description: 'Sri Lanka\'s grandest sacred Buddhist festival in Kandy, where the illuminated Maligawa tusker carries the golden Tooth Relic casket on white pawada cloth amid whip-crackers, copra torchbearers, and traditional drummers.',
      whereLabel: 'Experience in Kandy',
      destId: 'kandy'
    },
    {
      id: 'kandyan-dance',
      category: 'heritage',
      badge: 'Living Heritage',
      localName: 'Udarata Ves Natum',
      title: 'Kandyan Ves Dance & Geta Bera',
      image: './assets/images/culture/kandyan-dance.jpg',
      description: 'Centuries-old sacred hill-country court dance originating from the Kohomba Kankariya ritual, performed with silver Ves headdresses, chest ornaments, and thunderous Geta Bera drumming.',
      whereLabel: 'Experience in Kandy',
      destId: 'kandy'
    },
    {
      id: 'kolam-masks',
      category: 'heritage',
      badge: 'Living Heritage',
      localName: 'Raksha & Kolam Wes Muhunu',
      title: 'Ambalangoda Hand-Carved Masks',
      image: './assets/images/culture/kolam-masks.jpg',
      description: 'Lightweight Kaduru wood masks carved by southern coastal guilds and painted with natural mineral pigments for folk theatre and traditional blessings.',
      whereLabel: 'Experience near Galle Coast',
      destId: 'galle'
    },
    {
      id: 'beeralu-lace',
      category: 'heritage',
      badge: 'Living Heritage',
      localName: 'Beeralu Renda',
      title: 'Beeralu Pillow Lace Weaving',
      image: './assets/images/culture/beeralu-lace.jpg',
      description: 'Intricate hand-knotted bobbin lace crafted on cylindrical pillows using dozens of wooden bobbins — a living coastal artisan tradition since the 16th century.',
      whereLabel: 'Experience in Galle Fort & Weligama',
      destId: 'weligama'
    },
    {
      id: 'ceylon-cinnamon',
      category: 'heritage',
      badge: 'Living Heritage',
      localName: 'Kurundu',
      title: 'True Ceylon Cinnamon Peeling',
      image: './assets/images/culture/ceylon-cinnamon.jpg',
      description: 'World-renowned sweet Cinnamomum verum hand-peeled from young shoots with brass rods and rolled into delicate golden quills along southern estates.',
      whereLabel: 'Experience in Galle & Matale',
      destId: 'galle'
    },
    {
      id: 'dumbara-weaving',
      category: 'heritage',
      badge: 'Living Heritage',
      localName: 'Dumbara Rata & Batik',
      title: 'Dumbara Weaving & Ceylon Batik',
      image: './assets/images/culture/dumbara-weaving.jpg',
      description: 'UNESCO-recognized geometric handloom textiles and hemp mats woven in the Dumbara valley, alongside colorful wax-resist batik workshops.',
      whereLabel: 'Experience in Kandy & Matale',
      destId: 'matale'
    },
    {
      id: 'pottery-brass',
      category: 'heritage',
      badge: 'Living Heritage',
      localName: 'Walan & Pittala',
      title: 'Traditional Clay Pottery & Brassware',
      image: './assets/images/culture/pottery-brass.jpg',
      description: 'Wheel-thrown red clay cooking pots (chatti) fired in village kilns and lost-wax cast brass oil lamps (pahana) crafted by central highland guilds.',
      whereLabel: 'Experience in Kandy & Cultural Triangle',
      destId: 'kandy'
    },
    {
      id: 'stilt-fishing',
      category: 'heritage',
      badge: 'Living Heritage',
      localName: 'Ritipanna',
      title: 'Southern Stilt Fishing',
      image: './assets/images/culture/stilt-fishing.jpg',
      description: 'A traditional method where fishermen balance quietly on wooden crossbars (petta) planted in shallow coral surf at sunrise and dusk.',
      whereLabel: 'Experience in Weligama & Ahangama',
      destId: 'weligama'
    },
    {
      id: 'ayurveda-hela',
      category: 'heritage',
      badge: 'Living Heritage',
      localName: 'Hela Wedakama & Ayurveda',
      title: 'Traditional Sri Lankan Ayurveda',
      image: './assets/images/culture/ayurveda-hela.jpg',
      description: 'Over 2,500 years of indigenous herbal healing, warm oil shirodhara therapies, and spice-infused steam baths rooted in Sri Lanka\'s medicinal flora.',
      whereLabel: 'Experience in Bentota, Kandy & Colombo',
      destId: 'colombo'
    },
    {
      id: 'ceylon-gems',
      category: 'heritage',
      badge: 'Living Heritage',
      localName: 'Rathnapura Manik',
      title: 'Ratnapura Blue Sapphires & Gem Craft',
      image: './assets/images/culture/ceylon-gems.jpg',
      description: 'Traditional river-gravel gem panning (illama) and master lapidary faceting of world-renowned Ceylon blue and padparadscha sapphires in the City of Gems.',
      whereLabel: 'Experience in Ratnapura, Galle Fort & Colombo',
      destId: 'colombo'
    },
    {
      id: 'sandakada-pahana',
      category: 'heritage',
      badge: 'Living Heritage',
      localName: 'Sandakada Pahana',
      title: 'Anuradhapura Carved Moonstones',
      image: './assets/images/culture/sandakada-pahana.jpg',
      description: 'Semicircular granite temple thresholds chiseled by ancient master masons with concentric bands of elephants, lions, horses, sacred geese, and lotus petals.',
      whereLabel: 'Experience in Anuradhapura & Polonnaruwa',
      destId: 'anuradhapura'
    },
    {
      id: 'tea-plucking',
      category: 'heritage',
      badge: 'Living Heritage',
      localName: 'Udarata The Dalu',
      title: 'Highland Hand-Plucked Ceylon Tea',
      image: './assets/images/culture/tea-plucking.jpg',
      description: 'Misty mountain estate craft of selectively hand-picking two tender leaves and a bud at dawn before orthodox rolling, withering, and copper-pan firing.',
      whereLabel: 'Experience in Nuwara Eliya & Ella',
      destId: 'nuwara-eliya'
    },
    {
      id: 'temple-murals',
      category: 'heritage',
      badge: 'Living Heritage',
      localName: 'Mahanuwara Sithuvam',
      title: 'Kandyan Temple Murals & Cave Art',
      image: './assets/images/culture/temple-murals.jpg',
      description: 'Sacred cave ceilings and shrine walls painted with natural earth ochre, cinnabar red, and kaolin white depicting Jataka narratives and lotus mandalas.',
      whereLabel: 'Experience in Dambulla & Kandy',
      destId: 'dambulla'
    }
  ];

  window.SERENDIB_DATA = {
    DESTINATIONS_META: DESTINATIONS_META,
    MONSOON_LEVELS: MONSOON_LEVELS,
    MONTH_CODES: MONTH_CODES,
    ITINERARY_PRESETS: ITINERARY_PRESETS,
    ITINERARY_NIGHTS: ITINERARY_NIGHTS,
    ENTRY_RULES: ENTRY_RULES,
    START_HUBS: START_HUBS,
    DEST_GEO: DEST_GEO,
    DINING_GUIDE: DINING_GUIDE,
    HOTELS_GUIDE: HOTELS_GUIDE,
    VILLAS_GUIDE: VILLAS_GUIDE,
    HERITAGE_CULTURE: HERITAGE_CULTURE,
    getHotelsForDestination: getHotelsForDestination,
    getVillasForDestination: getVillasForDestination,
    estimateRouteLeg: estimateRouteLeg
  };
})();
