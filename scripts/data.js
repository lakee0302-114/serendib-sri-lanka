/* Serendib Travels - Sri Lanka Destinations & Seasonal Weather Data */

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
      imageAlt: 'Colourful mixed flower beds and feathery grasses at Hakgala Botanical Garden'
    },
    {
      id: 'hiriketiya',
      number: '35',
      sinhala: 'හිරිකැටිය',
      regionKey: 'south',
      coords: "05°58'16\"N · 80°42'56\"E",
      idealNights: 2,
      image: './assets/images/hiriketiya-bay.jpg',
      imageAlt: 'Palm-fringed turquoise horseshoe bay of Hiriketiya near Dikwella'
    }
  ];

  var MONSOON_LEVELS = {
    JAN: { south: 'optimal', highlands: 'optimal', cultural: 'optimal', northeast: 'caution' },
    FEB: { south: 'optimal', highlands: 'optimal', cultural: 'optimal', northeast: 'good' },
    MAR: { south: 'optimal', highlands: 'optimal', cultural: 'good', northeast: 'optimal' },
    APR: { south: 'good', highlands: 'good', cultural: 'good', northeast: 'optimal' },
    MAY: { south: 'caution', highlands: 'caution', cultural: 'optimal', northeast: 'optimal' },
    JUN: { south: 'caution', highlands: 'good', cultural: 'optimal', northeast: 'optimal' },
    JUL: { south: 'good', highlands: 'optimal', cultural: 'optimal', northeast: 'optimal' },
    AUG: { south: 'good', highlands: 'optimal', cultural: 'optimal', northeast: 'optimal' },
    SEP: { south: 'good', highlands: 'optimal', cultural: 'optimal', northeast: 'optimal' },
    OCT: { south: 'caution', highlands: 'caution', cultural: 'good', northeast: 'caution' },
    NOV: { south: 'optimal', highlands: 'good', cultural: 'good', northeast: 'caution' },
    DEC: { south: 'optimal', highlands: 'optimal', cultural: 'good', northeast: 'caution' }
  };

  var MONTH_CODES = Object.keys(MONSOON_LEVELS);

  var ITINERARY_PRESETS = {
    'classic-arc': ['sigiriya', 'kandy', 'nuwara-eliya', 'ella', 'galle'],
    'wild-south': ['colombo', 'nuwara-eliya', 'yala', 'rekawa-turtle', 'galle'],
    'east-north-sun': ['anuradhapura', 'trinco-jaffna', 'nilaveli', 'sigiriya']
  };

  // Nights per stop, so each preset adds up to the length shown in its title.
  var ITINERARY_NIGHTS = {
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
    hiriketiya: { coords: [5.9712, 80.7156], rail: false, highland: false }
  };

  var DINING_GUIDE = {
    sigiriya: [
      { style: 'local', spot: 'Kamatha Village Rice & Curry · Habarana', detail: 'Heirloom clay-pot feast cooked over open wood fires' },
      { style: 'cafe', spot: 'Priyamali Gedara Treehouse Lunch', detail: 'Lakeside lotus-root curries & fresh tropical fruits' }
    ],
    kandy: [
      { style: 'local', spot: 'Hela Bojun Traditional Kitchen', detail: 'Women-run heritage stalls with fresh milk-rice & sweets' },
      { style: 'cafe', spot: 'Empire Café Veranda', detail: 'Colonial courtyard spot beside the Sacred Temple' }
    ],
    ella: [
      { style: 'street', spot: 'Ella Town Courtyards & Kurakkan Roti', detail: 'Wood-fired millet roti, kottu & scenic rail-view cafés' },
      { style: 'cafe', spot: 'Halpewatte Tea Tasting Terrace', detail: 'High-grown Ceylon Orange Pekoe over mountain mist' }
    ],
    galle: [
      { style: 'seafood', spot: 'Fort Bastion Sea-Breeze Grills', detail: 'Black-pepper ambul thiyal tuna & crisp egg hoppers' },
      { style: 'cafe', spot: "Pedlar's Inn Courtyard & Cafés", detail: 'Historic Fort cobblestones, cinnamon gelato & espresso' }
    ],
    unawatuna: [
      { style: 'seafood', spot: 'Unawatuna Horseshoe Bay Beach Grills', detail: 'Whole red snapper, calamari & buttered garlic prawns served right beside calm surf' },
      { style: 'cafe', spot: 'Jungle Beach & Thalpe Terrace Smoothie Bowls', detail: 'Chilled king coconut, wood-fired flatbreads & morning coffee under swaying palms' }
    ],
    mirissa: [
      { style: 'seafood', spot: 'Mirissa Candlelit Sand Seafood Grills', detail: 'Fresh red snapper, calamari & tiger prawns on the beach' },
      { style: 'cafe', spot: 'Coconut Hill & Secret Beach Smoothie Cafés', detail: 'Cold Ceylon king coconut & ocean-view breakfast bowls' }
    ],
    weligama: [
      { style: 'seafood', spot: 'Weligama Bay Grilled Yellowfin & Calamari', detail: 'Line-caught bay tuna grilled fresh beside colorful outrigger boats' },
      { style: 'cafe', spot: 'Taprobane-View Surf Espresso & Smoothie Shacks', detail: 'Iced Ceylon lattes, tropical smoothie bowls & banana pancakes after morning surf' }
    ],
    'nuwara-eliya': [
      { style: 'cafe', spot: 'Grand Hotel Veranda High Tea', detail: 'Crisp upland Dimbula tea, scones & colonial lawns' },
      { style: 'local', spot: 'Planter Bungalow Fireside Dinner', detail: 'Warm pepper broth, roast paan & upland spice curries' }
    ],
    yala: [
      { style: 'local', spot: 'Tissamaharama Clay-Pot Curd & Honey', detail: 'Chilled lake-side buffalo curd with wild forest honey' },
      { style: 'seafood', spot: 'Safari Campfire & Dune Barbeque', detail: 'Open-fire coastal seafood served beneath southern stars' }
    ],
    kumana: [
      { style: 'local', spot: 'Okanda & Kudumbigala Lagoon Rice Parcels', detail: 'Traditional red rice & village vegetable curries after birding dawn drives' },
      { style: 'seafood', spot: 'Panama Coastal Bay Fresh Grill', detail: 'Line-caught eastern lagoon barramundi & lime sambol near Arugam' }
    ],
    udawalawe: [
      { style: 'street', spot: 'Park-Gate Hot Hoppers & Thambili', detail: 'Early-morning egg hoppers & sweet king coconut stops' },
      { style: 'local', spot: 'Reservoir Bank Rice & Jackfruit Curry', detail: 'Hearty rustic southern village buffet near safari exit' }
    ],
    anuradhapura: [
      { style: 'local', spot: 'Nuwara Wewa Lotus-Leaf Lunch', detail: 'Traditional red rice & lotus-seed curry near sacred stupas' },
      { style: 'street', spot: 'Morning Kurakkan & Mung Kiribath Stalls', detail: 'Authentic dry-zone temple town snacks & herbal porridge' }
    ],
    dambulla: [
      { style: 'street', spot: 'Matale Chili-Salt Pineapple & Spice Market', detail: 'Sun-ripened highland mango, jackfruit & roasted cashews' },
      { style: 'local', spot: 'Cliffside Vegetable & Tamarind Curry Table', detail: 'Bright home-style rice & pickled brinjal moju' }
    ],
    'horton-plains': [
      { style: 'street', spot: 'Ohiya / Park Gate Dawn Ginger Tea', detail: 'Steaming sweet ginger tea & hot toast at 2,100m chill' },
      { style: 'cafe', spot: 'Ambewela Upland Dairy Creamery', detail: 'Fresh mountain cheeses, hot chocolate & strawberry bowls' }
    ],
    'rekawa-turtle': [
      { style: 'seafood', spot: 'Tangalle Bay & Rekawa Lagoon Prawn Grills', detail: 'Fresh southern lagoon mud crab & garlic-chilli tiger prawns before dusk walks' },
      { style: 'local', spot: 'Rekawa Coastal Coconut & Curd Pavilion', detail: 'Chilled king coconut, buffalo curd with kithul treacle & warm hoppers' }
    ],
    'trinco-jaffna': [
      { style: 'seafood', spot: 'Uppuveli Beach & Harbour Seafood Grills', detail: 'Fresh line-caught red snapper, crab & eastern rice plates' },
      { style: 'cafe', spot: 'Dutch Bay Veranda & Thambili Stalls', detail: 'Chilled king coconut & spiced Ceylon tea beside Fort Frederick' }
    ],
    nilaveli: [
      { style: 'seafood', spot: 'Nilaveli Sandbar Crab & Prawn Grills', detail: 'Wood-fired lagoon mud crab & fresh reef catch along open white sands' },
      { style: 'local', spot: 'Kuchchaveli Palm-Coast Rice & Curry', detail: 'Fragrant northern spiced village curries after Pigeon Island snorkelling' }
    ],
    'arugam-bay': [
      { style: 'seafood', spot: 'Main Point Flame-Grilled Surf-Coast Catch', detail: 'Line-caught seer fish & smoky sambol steps from the break' },
      { style: 'cafe', spot: 'Sandy Lane Surfer Espresso & Fruit Bowls', detail: 'Laid-back morning smoothie cafés & wood-fired flatbreads' }
    ],
    colombo: [
      { style: 'seafood', spot: 'Ministry of Crab (Dutch Hospital)', detail: 'Iconic garlic-pepper Sri Lankan lagoon crab in heritage square' },
      { style: 'cafe', spot: "The Gallery Café (Geoffrey Bawa's Studio)", detail: 'Architectural candlelit courtyard & black-pork / kithul desserts' },
      { style: 'street', spot: 'Galle Face Green Sunset Kottu & Isso Wadei', detail: 'Sizzling beach-promenade prawn fritters & ocean-breeze street food' }
    ],
    'sri-pada': [
      { style: 'street', spot: 'Candlelit Trailside Ginger Tea & Vadai Stalls', detail: 'Hot sweet mountain tea & crispy lentil fritters on pilgrim steps' },
      { style: 'local', spot: 'Nallathanniya Morning Kiribath', detail: 'Spiced onion sambol & hot milk-rice after dawn descent' }
    ],
    riverston: [
      { style: 'local', spot: 'Illukkumbura & Pitawala Village Kitchen', detail: 'Wood-fired red rice, brinjal moju & highland spice curries after misty trails' },
      { style: 'cafe', spot: 'Riverston Gap Tea & Ginger Veranda', detail: 'Hot sweet Ceylon tea overlooking cloud-swept Matale valleys' }
    ],
    pinnawala: [
      { style: 'local', spot: 'Maha Oya Riverside Veranda Rice & Curry', detail: 'Open-air river deck overlooking bathing elephants with clay-pot curries' },
      { style: 'cafe', spot: 'Rambukkana Spice & King Coconut Pavilion', detail: 'Chilled thambili, fresh jaggery sweets & sunlit river breeze' }
    ],
    peradeniya: [
      { style: 'cafe', spot: 'Royal Garden Courtyard & Spice Tea Pavilion', detail: 'Chilled Ceylon iced tea, fresh tropical fruits & colonial veranda cakes beneath giant fig trees' },
      { style: 'local', spot: 'Mahaweli Riverbank Kandyan Rice & Curry', detail: 'Traditional clay-pot mountain curries & jackfruit mallung beside Peradeniya bridge' }
    ],
    nonpareil: [
      { style: 'cafe', spot: 'Nagrak Ridge & Colonial Tea Veranda', detail: 'High-altitude estate Ceylon tea & hot toast overlooking southern mountain drops' },
      { style: 'local', spot: 'Belihuloya Riverside Village Kitchen', detail: 'Wood-fired red rice, hill-country jackfruit curry & kithul treacle curd' }
    ],
    panadura: [
      { style: 'seafood', spot: 'Bolgoda Lagoon Waterfront Seafood Decks', detail: 'Chilled lagoon mud crab, pan-seared prawns & sunset lakeside tables' },
      { style: 'street', spot: 'Panadura Coastal Walk Isso Wadei & Hoppers', detail: 'Crisp evening prawn fritters & warm Sri Lankan string hoppers by the sea breeze' }
    ],
    sinharaja: [
      { style: 'local', spot: 'Kudawa Forest-Edge Clay-Pot Village Table', detail: 'Fragrant red rice, wild fern mallung & kithul jaggery served after rainforest treks' },
      { style: 'cafe', spot: 'Rainforest Eco-Lodge Cinnamon Tea Veranda', detail: 'Freshly brewed lowland ginger tea overlooking misty emerald canopy ridges' }
    ],
    kanneliya: [
      { style: 'local', spot: 'Hiniduma & Udugama Riverside Village Kitchen', detail: 'Authentic southern cinnamon-spiced curries & jakfruit plates near the forest gate' },
      { style: 'cafe', spot: 'Tea-Slope Valley Café overlooking Kanneliya', detail: 'Fresh king coconut, wood-fired banana leaf parcels & sweet kithul buffalo curd' }
    ],
    matale: [
      { style: 'local', spot: 'Matale Heritage Spice-Garden Rice & Curry', detail: 'Aromatic nutmeg, clove & black-pepper curries prepared inside shady spice groves' },
      { style: 'street', spot: 'Knuckles-Foot Honey Pineapple & Tea Stalls', detail: 'Sun-ripened chili-salt pineapple slices & hot mountain ginger tea' }
    ],
    thalpe: [
      { style: 'seafood', spot: 'Thalpe Reef-Pool Ocean Veranda Grills', detail: 'Grilled lobster, garlic tiger prawns & lime snapper steps from the rock pools' },
      { style: 'cafe', spot: 'Wijeya & Coastal Palm Wood-Fired Terrace', detail: 'Sunset tropical spritzers, wood-fired seafood pizza & chilled Ceylon tea' }
    ],
    kitulgala: [
      { style: 'local', spot: 'Kelani Riverside Clay-Pot Curry Deck', detail: 'Steaming mountain village chicken curry, pol sambol & wild ferns after rafting rapids' },
      { style: 'cafe', spot: 'Gorge Veranda Hot Ginger Tea & Kithul', detail: 'Hot Ceylon mountain tea with sweet palm treacle curd overlooking the rapids' }
    ],
    'ravana-ella': [
      { style: 'street', spot: 'Ravana Gorge Steamed Corn & Ginger Tea', detail: 'Roasted highland corn dusted with chili-lime salt & steaming ginger tea beside the cascade' },
      { style: 'local', spot: 'Wellawaya Pass Clay-Pot Village Table', detail: 'Hearty hill-to-lowland rice & curry stops along the Ella valley descent' }
    ],
    'devon-ella': [
      { style: 'cafe', spot: 'Talawakele & Mlesna Falls-View Tea Lounge', detail: 'Single-origin Dimbula Orange Pekoe, warm butter scones & cascade views' },
      { style: 'local', spot: 'Kotmale Tea-Ridge Planter Kitchen', detail: 'Spiced estate chicken curry, pol roti & warming cardamom mountain broth' }
    ],
    ambewela: [
      { style: 'cafe', spot: 'Ambewela Dairy Milk-Bar & Cheese Toast', detail: 'Warm grilled alpine cheddar toast, hot farm cocoa & fresh strawberries' },
      { style: 'local', spot: 'Pattipola Station Highland Vegetable Broth', detail: 'Hot steamed root vegetables, roast paan & upland spiced curry in misty hills' }
    ],
    hakgala: [
      { style: 'cafe', spot: 'Hakgala Rose-Terrace High Tea & Scones', detail: 'Single-estate Nuwara Eliya Pekoe with whipped cream & mountain strawberry preserve' },
      { style: 'local', spot: 'Seetha Eliya Mountain Carrot & Leek Curries', detail: 'Fresh upcountry garden greens, warm kiribath & pepper curry across the valley' }
    ],
    hiriketiya: [
      { style: 'cafe', spot: 'Malu Pokuna & Cliffside Cove Espresso Shacks', detail: 'Iced oat flat whites, tropical acai bowls & wood-fired sourdough beneath swaying palms' },
      { style: 'seafood', spot: 'Horseshoe Bay Lantern-Lit Mahi-Mahi Grills', detail: 'Line-caught mahi-mahi & calamari grilled barefoot right on the bay sands' }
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
        { name: 'Jetwing Vil Uyana', note: 'Elevated wetland & paddy-field eco dwellings near Sigiriya' },
        { name: 'Camellia Resort & Spa', note: 'Spacious chalets & pool 10 minutes from the Lion Rock' }
      ],
      threeStar: [
        { name: 'Hotel Sigiriya', note: 'Eco-lodge beside the fortress & bird sanctuary' },
        { name: 'Sigiriya Village', note: 'Cottage-style retreat set in lush tropical gardens' }
      ]
    },
    kandy: {
      fiveStar: [
        { name: 'Theva Residency', note: 'Boutique hilltop sanctuary with panoramic Kandy views' },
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
        { name: '98 Acres Resort & Spa', note: "Iconic tea-estate chalets facing Little Adam's Peak" },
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
        { name: 'C-World Hotel Nilaveli', note: 'Ocean-view suites & pool along Nilaveli beach' },
        { name: 'Nilaveli Crystal Blue', note: 'Boutique beachfront rooms facing Pigeon Island' }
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
        { name: 'The Grand Hotel', note: 'Iconic colonial 5-star heritage estate & gardens' },
        { name: 'Heritance Tea Factory', note: 'Converted 19th-century tea factory in Kandapola' }
      ],
      fourStar: [
        { name: 'Araliya Green Hills', note: 'Heated indoor pool & highland views near town' },
        { name: 'The Golden Ridge Hotel', note: 'Elevated mountain-ridge suites overlooking the valley' }
      ],
      threeStar: [
        { name: "Jetwing St. Andrew's", note: 'Tudor-style country house near Victoria Park' },
        { name: 'Araliya Red', note: 'Warm highland comfort near Gregory Lake' }
      ]
    },
    yala: {
      fiveStar: [
        { name: 'Wild Coast Tented Lodge', note: 'Iconic cocoon tents beside Yala beach & dunes' },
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
        { name: "Kalu's Hideaway", note: 'Serene riverside sanctuary in Udawalawe' }
      ],
      fourStar: [
        { name: 'Centauria Lake Resort', note: 'Lakeside rooms & pool near Udawalawe Reservoir' },
        { name: 'Walawa River Resort', note: 'Quiet riverside boutique rooms for dawn safaris' }
      ],
      threeStar: [
        { name: 'Centauria Wild', note: 'Comfortable safari base near the reservoir' },
        { name: 'Athgira River Camp', note: 'Riverside cottages & glamping near the park' }
      ]
    },
    anuradhapura: {
      fiveStar: [
        { name: 'Ulagalla by Uga Escapes', note: '150-year-old mansion & private pool villas' },
        { name: 'Forest Rock Garden Resort', note: 'Elevated jungle suites near the heritage zone' }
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
        { name: 'Heritance Kandalama', note: "Geoffrey Bawa's iconic cliffside eco-hotel" },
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
        { name: 'Galle Face Hotel', note: 'Iconic 1864 oceanfront heritage hotel' },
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
        { name: 'Kelani Valley Retreat', note: 'Boutique riverside cottages overlooking the rapids' },
        { name: 'Borderlands Kitulgala', note: 'Adventure eco-lodge nestled above the Kelani River' }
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
        { name: 'Cantala Beach Club', note: 'Boutique reef-front suites & infinity pool in Thalpe' },
        { name: 'Ishq Talpe', note: 'Intimate coastal villa-hotel on Thalpe golden beach' }
      ],
      threeStar: [
        { name: 'Wijaya Beach', note: 'Iconic reef-pool beachfront rooms & dining' },
        { name: 'Thalpe Beach Club', note: 'Relaxed coastal rooms by the coral rock pools' }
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
    hakgala: 'nuwara-eliya'
  };

  function getHotelsForDestination(destId) {
    var key = HOTELS_GUIDE[destId] ? destId : (HOTEL_FALLBACK_MAP[destId] || 'colombo');
    return HOTELS_GUIDE[key] || { fiveStar: [], threeStar: [] };
  }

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
    getHotelsForDestination: getHotelsForDestination,
    estimateRouteLeg: estimateRouteLeg
  };
})();
