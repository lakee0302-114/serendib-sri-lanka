/* ==========================================================================
   SEYLOM TRAVELS — Extended Travel Suite Data
   Covers: Currency Converter, Live Weather Hubs, Practical Info, Reviews,
   Travel Guides, Festival Calendar, Activities, Wildlife Safari & Gallery
   ========================================================================== */
(function () {
  'use strict';

  var CURRENCIES = {
    USD: { code: 'USD', symbol: '$', name: 'US Dollar', rate: 1, decimals: 0 },
    LKR: { code: 'LKR', symbol: 'Rs ', name: 'Sri Lankan Rupee', rate: 298, decimals: 0 },
    EUR: { code: 'EUR', symbol: '€', name: 'Euro', rate: 0.92, decimals: 0 },
    GBP: { code: 'GBP', symbol: '£', name: 'British Pound', rate: 0.79, decimals: 0 },
    AUD: { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', rate: 1.53, decimals: 0 },
    INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee', rate: 84, decimals: 0 },
    JPY: { code: 'JPY', symbol: '¥', name: 'Japanese Yen', rate: 154, decimals: 0 },
    AED: { code: 'AED', symbol: 'AED ', name: 'UAE Dirham', rate: 3.67, decimals: 0 }
  };

  var WEATHER_HUBS = [
    { id: 'colombo', name: 'Colombo', region: 'West Coast', lat: 6.9271, lon: 79.8612, best: 'Dec – Mar' },
    { id: 'kandy', name: 'Kandy', region: 'Hill Capital', lat: 7.2906, lon: 80.6337, best: 'Jan – Apr' },
    { id: 'sigiriya', name: 'Sigiriya', region: 'Cultural Triangle', lat: 7.9570, lon: 80.7603, best: 'Jan – Apr & Jul – Sep' },
    { id: 'ella', name: 'Ella', region: 'Central Highlands', lat: 6.8667, lon: 81.0466, best: 'Jan – May' },
    { id: 'nuwara-eliya', name: 'Nuwara Eliya', region: 'Tea Country', lat: 6.9497, lon: 80.7891, best: 'Feb – Apr' },
    { id: 'galle', name: 'Galle', region: 'South Coast', lat: 6.0535, lon: 80.2210, best: 'Dec – Apr' },
    { id: 'yala', name: 'Yala', region: 'Deep South Safari', lat: 6.3728, lon: 81.5169, best: 'Feb – Jul' },
    { id: 'trincomalee', name: 'Trincomalee', region: 'East Coast', lat: 8.5874, lon: 81.2152, best: 'May – Sep' }
  ];

  var FESTIVALS = [
    {
      id: 'duruthu-perahera',
      monthIndex: 0,
      monthLabel: 'January',
      dateHint: 'Full Moon (Duruthu Poya)',
      title: 'Kelaniya Duruthu Maha Perahera',
      location: 'Kelaniya & Colombo',
      destId: 'colombo',
      tag: 'Buddhist Pageant',
      description: 'Colombo’s grandest night procession celebrating the Buddha’s first visit to Sri Lanka with whip-crackers, fire dancers, and caparisoned elephants.'
    },
    {
      id: 'thai-pongal',
      monthIndex: 0,
      monthLabel: 'January',
      dateHint: 'Jan 14–15',
      title: 'Thai Pongal Harvest Festival',
      location: 'Jaffna, Trincomalee & Hill Estates',
      destId: 'trinco-jaffna',
      tag: 'Tamil Harvest',
      description: 'Joyous sun-gratitude celebration where sweet milk rice (pongal) boils over clay pots at dawn amid colorful kolam rice-flour threshold art.'
    },
    {
      id: 'avurudu',
      monthIndex: 3,
      monthLabel: 'April',
      dateHint: 'Apr 13–14',
      title: 'Sinhala & Tamil New Year (Avurudu)',
      location: 'Island-wide',
      destId: 'kandy',
      tag: 'National Festival',
      description: 'Auspicious hearth-lighting, boiling milk, traditional sweet tables of kavum and kokis, and lively village games across every town and valley.'
    },
    {
      id: 'vesak',
      monthIndex: 4,
      monthLabel: 'May',
      dateHint: 'May Full Moon (Vesak Poya)',
      title: 'Vesak Festival of Lanterns',
      location: 'Colombo, Kandy & Island-wide',
      destId: 'colombo',
      tag: 'Lanterns & Dansal',
      description: 'Streets glow with bamboo Vesak lanterns, towering illuminated pandols (thorana), and free community food stalls (dansal) welcoming everyone.'
    },
    {
      id: 'poson',
      monthIndex: 5,
      monthLabel: 'June',
      dateHint: 'June Full Moon (Poson Poya)',
      title: 'Mihintale & Anuradhapura Poson Poya',
      location: 'Anuradhapura & Mihintale',
      destId: 'anuradhapura',
      tag: 'Sacred Pilgrimage',
      description: 'Thousands of white-clad pilgrims ascend the 1,840 granite steps of Mihintale at dawn to honor the arrival of Buddhism in Sri Lanka.'
    },
    {
      id: 'esala-perahera',
      monthIndex: 7,
      monthLabel: 'August',
      dateHint: 'Late Jul – Aug (10 Nights)',
      title: 'Kandy Sri Dalada Esala Perahera',
      location: 'Kandy (Temple of the Tooth)',
      destId: 'kandy',
      tag: 'World-Famous',
      description: 'One of Asia’s oldest Buddhist processions, with the illuminated Maligawa tusker carrying the golden relic casket, Kandyan Ves dancers, and torchbearers.'
    },
    {
      id: 'nallur',
      monthIndex: 7,
      monthLabel: 'August',
      dateHint: 'Aug (25 Days)',
      title: 'Nallur Kandaswamy Kovil Festival',
      location: 'Jaffna',
      destId: 'trinco-jaffna',
      tag: 'Hindu Chariot Festival',
      description: 'Devotional 25-day festival culminating in the golden Ther chariot procession pulled by thousands through the ochre-striped streets of Nallur.'
    },
    {
      id: 'deepavali',
      monthIndex: 10,
      monthLabel: 'November',
      dateHint: 'Oct – Nov (New Moon)',
      title: 'Deepavali Festival of Lights',
      location: 'Colombo, Jaffna & Nuwara Eliya',
      destId: 'nuwara-eliya',
      tag: 'Festival of Lights',
      description: 'Homes and kovils shimmer with rows of clay oil lamps (pahana), festive sweets, and fireworks celebrating light triumphing over darkness.'
    }
  ];

  var ACTIVITIES = [
    {
      id: 'whale-watching',
      category: 'ocean',
      badge: 'Ocean Safari',
      title: 'Mirissa Blue Whale & Dolphin Cruise',
      location: 'Mirissa & Weligama',
      destId: 'mirissa',
      duration: '3.5 – 4 hrs (Dawn)',
      bestSeason: 'Nov – Apr',
      priceUsd: 55,
      image: './assets/images/mirissa-bay.jpg',
      description: 'Board a licensed eco-compliant boat off Sri Lanka’s deep continental shelf to spot blue whales, sperm whales, and pods of spinner dolphins.'
    },
    {
      id: 'leopard-safari',
      category: 'wildlife',
      badge: 'Wildlife Safari',
      title: 'Yala & Udawalawe Private 4x4 Safari',
      location: 'Yala & Udawalawe',
      destId: 'yala',
      duration: 'Half / Full Day',
      bestSeason: 'Feb – Jul',
      priceUsd: 85,
      image: './assets/images/yala-leopard.jpg',
      description: 'Enter national park gates at 6:00 AM with an experienced tracker-driver in an open-sided 4x4 to track Sri Lankan leopards, elephants, and sloth bears.'
    },
    {
      id: 'scenic-train',
      category: 'highlands',
      badge: 'Scenic Rail',
      title: 'Kandy to Ella Blue Mountain Train',
      location: 'Nanu Oya → Ella',
      destId: 'ella',
      duration: '3 – 4 hrs (Best Leg)',
      bestSeason: 'Year-round',
      priceUsd: 22,
      image: './assets/images/ella-train.jpg',
      description: 'Glide past emerald tea estates, misty waterfalls, and the Nine Arch Bridge while your private driver transfers your luggage directly to your hotel.'
    },
    {
      id: 'kitulgala-rafting',
      category: 'adventure',
      badge: 'River Adventure',
      title: 'Kitulgala Kelani White-Water Rafting',
      location: 'Kitulgala Rainforest',
      destId: 'kitulgala',
      duration: '2.5 hrs (Grade 2–3)',
      bestSeason: 'May – Nov',
      priceUsd: 40,
      image: './assets/images/kitulgala-rafting.jpg',
      description: 'Paddle five thrilling rapids along the jungle-lined Kelani River with certified guides, followed by rainforest canyoning and waterfall jumps.'
    },
    {
      id: 'surf-lesson',
      category: 'ocean',
      badge: 'Surf Culture',
      title: 'Weligama & Arugam Bay Surf Coaching',
      location: 'Weligama / Arugam Bay',
      destId: 'weligama',
      duration: '2 hrs (Board Included)',
      bestSeason: 'Dec–Apr (S) · May–Sep (E)',
      priceUsd: 35,
      image: './assets/images/arugam-passikudah.jpg',
      description: 'Warm tropical beach breaks in Weligama for beginners or Arugam Bay’s well-known right-hand point break with ISA-certified local instructors.'
    },
    {
      id: 'south-reef-surf',
      category: 'ocean',
      badge: 'Reef Surfing',
      title: 'Ahangama, Kabalana & Midigama Reef Sessions',
      location: 'Ahangama / Midigama / Hikkaduwa',
      destId: 'ahangama',
      duration: 'Half Day (Dawn Patrol)',
      bestSeason: 'Nov – Apr',
      priceUsd: 45,
      image: './assets/images/ahangama-kabalana.jpg',
      description: 'Guided morning surf transfers across Kabalana The Rock, Midigama Lazy Left & Plantations, Madiha Reef, and Hikkaduwa Main Reef matched to swell direction.'
    },
    {
      id: 'east-point-surf',
      category: 'ocean',
      badge: 'Point Breaks',
      title: 'Peanut Farm & Whiskey Point Surf Safari',
      location: 'Pottuvil & Arugam Bay',
      destId: 'peanut-farm',
      duration: 'Half Day (4x4 Tuk-Tuk Transfer)',
      bestSeason: 'May – Oct',
      priceUsd: 42,
      image: './assets/images/pottuvil-whiskey-point.jpg',
      description: 'Ride Sri Lanka’s longest golden-sand right-hand point breaks at Peanut Farm and Whiskey Point with board rack transport along Pottuvil’s wild coast.'
    },
    {
      id: 'tea-estate-tour',
      category: 'highlands',
      badge: 'Tea Heritage',
      title: 'Highland Tea Plucking & Tasting Tour',
      location: 'Nuwara Eliya & Haputale',
      destId: 'nuwara-eliya',
      duration: '2.5 hrs',
      bestSeason: 'Jan – May',
      priceUsd: 30,
      image: './assets/images/culture/tea-plucking.jpg',
      description: 'Walk misty 1,800m estates, learn traditional leaf-picking, tour a colonial 19th-century tea factory, and taste Silver Tips and Orange Pekoe.'
    },
    {
      id: 'cooking-class',
      category: 'culture',
      badge: 'Culinary Craft',
      title: 'Village Clay-Pot Curry Cooking Class',
      location: 'Galle, Kandy & Sigiriya',
      destId: 'galle',
      duration: '3 hrs + Market Walk',
      bestSeason: 'Year-round',
      priceUsd: 45,
      image: './assets/images/culture/rice-and-curry.jpg',
      description: 'Shop local spice markets, scrape fresh coconut, and slow-cook six authentic Sri Lankan curries in earthen pots over a cinnamon-wood hearth.'
    },
    {
      id: 'pigeon-snorkel',
      category: 'ocean',
      badge: 'Coral Reef',
      title: 'Pigeon Island Marine Park Snorkeling',
      location: 'Nilaveli, Trincomalee',
      destId: 'trinco-jaffna',
      duration: '3 hrs (Boat + Gear)',
      bestSeason: 'May – Sep',
      priceUsd: 48,
      image: './assets/images/east-coast-trinco.jpg',
      description: 'Short boat hop from Nilaveli beach to swim alongside hawksbill turtles and harmless blacktip reef sharks over shallow coral gardens.'
    }
  ];

  var WILDLIFE_PARKS = [
    {
      id: 'park-yala',
      name: 'Yala National Park',
      region: 'Deep South · Block I & V',
      destId: 'yala',
      peakSeason: 'Feb – Jul (Dry Season)',
      closedNote: 'Usually closed Sep for annual drought rest',
      signatureSpecies: ['Sri Lankan Leopard', 'Sloth Bear', 'Asian Elephant', 'Painted Stork'],
      tip: 'Book a 5:45 AM departure for the 6:00 AM gate opening; Block V offers quieter leopard trails.',
      image: './assets/images/yala-leopard.jpg'
    },
    {
      id: 'park-udawalawe',
      name: 'Udawalawe National Park',
      region: 'Southern Plains',
      destId: 'udawalawe',
      peakSeason: 'Year-round (Best Dec – Apr)',
      closedNote: 'Open all 12 months',
      signatureSpecies: ['Large Elephant Herds', 'Water Buffalo', 'Changeable Hawk-Eagle', 'Jackal'],
      tip: 'Unmatched for guaranteed wild elephant herds against open reservoir grasslands — combine with the Elephant Transit Home.',
      image: './assets/images/udawalawe-elephants.jpg'
    },
    {
      id: 'park-minneriya',
      name: 'Minneriya & Kaudulla',
      region: 'Cultural Triangle (Near Sigiriya)',
      destId: 'sigiriya',
      peakSeason: 'Jul – Oct ("The Gathering")',
      closedNote: 'Elephants shift between Minneriya & Kaudulla',
      signatureSpecies: ['200+ Gathering Elephants', 'Toque Macaque', 'Sambar Deer', 'Cormorants'],
      tip: 'Go for the 2:30 PM afternoon safari when herds emerge from the forest to drink at the ancient Minneriya tank.',
      image: './assets/images/hero-sigiriya.jpg'
    },
    {
      id: 'park-mirissa',
      name: 'Mirissa & Trinco Marine Corridor',
      region: 'South & East Indian Ocean',
      destId: 'mirissa',
      peakSeason: 'Nov – Apr (South) · May – Sep (East)',
      closedNote: 'Weather-dependent sea conditions',
      signatureSpecies: ['Blue Whale', 'Sperm Whale', 'Spinner Dolphins', 'Green Sea Turtles'],
      tip: 'Choose an ethical operator that maintains a 100m buffer and never chases pods; take motion-sickness tablets 45 min prior.',
      image: './assets/images/mirissa-bay.jpg'
    }
  ];

  var TRAVEL_GUIDES = [
    {
      id: 'guide-ella-3-days',
      tag: 'Hill Country Guide',
      readTime: '5 min read',
      title: 'Ella in 3 Days: Nine Arch Bridge, Tea Trails & Sunrise Peaks',
      excerpt: 'How to time the blue train crossing, beat the crowds on Little Adam’s Peak, and discover quiet estate viewpoints beyond the main street.',
      image: './assets/images/ella-train.jpg',
      destIds: ['ella', 'nuwara-eliya'],
      sections: [
        { heading: 'Day 1: Nine Arch Bridge & Demodara Loop', body: 'Arrive by the scenic Kandy–Ella train into Ella station. Walk the shaded forest shortcut to Nine Arch Bridge around 9:15 AM or 3:30 PM to photograph the blue mountain train curving across the nine stone arches.' },
        { heading: 'Day 2: Little Adam’s Peak at Dawn & Tea Factory', body: 'Start at 6:00 AM before valley mist clears for a gentle 40-minute ridge walk to Little Adam’s Peak. Pair the afternoon with a guided tasting at Halpewatte Tea Factory and sunset over Ella Gap.' },
        { heading: 'Day 3: Ravana Falls, Diyaluma or Lipton’s Seat', body: 'Drive 45 minutes toward Haputale for Lipton’s Seat panoramic morning views over five provinces, or head down to Upper Diyaluma’s natural infinity rock pools.' }
      ]
    },
    {
      id: 'guide-train-tickets',
      tag: 'Rail Logistics',
      readTime: '4 min read',
      title: 'Sri Lanka Scenic Train Guide: Kandy to Ella Seats & Booking',
      excerpt: 'Which stretch is actually worth riding, how 30-day advance reserved tickets work, and the smart driver-baggage trick that saves 5 hours.',
      image: './assets/images/tea-highlands.jpg',
      destIds: ['kandy', 'nuwara-eliya', 'ella'],
      sections: [
        { heading: 'Skip Colombo–Kandy; Ride Nanu Oya to Ella', body: 'The full Colombo to Ella ride takes 9+ hours. Instead, have your chauffeur drive you to Nanu Oya (or Kandy) and ride the 3-hour highland stretch from Nanu Oya to Ella while your bags travel comfortably in the car.' },
        { heading: 'Choosing the Best Class & Side', body: 'Second Class Reserved offers openable windows for breeze and photography; First Class offers air-conditioned panoramic glass. Sit on the right side from Kandy to Nanu Oya, and the left side from Nanu Oya into Ella.' },
        { heading: 'When to Book Tickets', body: 'Sri Lanka Railways opens reserved seats 30 days ahead at 10:00 AM Sri Lanka time. High-season tickets (Dec–Apr & Jul–Aug) sell out within minutes — book early or let our Colombo desk secure them.' }
      ]
    },
    {
      id: 'guide-monsoon-coasts',
      tag: 'Weather Strategy',
      readTime: '4 min read',
      title: 'South Coast vs East Coast: Picking the Right Beach Any Month',
      excerpt: 'Sri Lanka’s twin monsoons mean one coastline is always sunny and swimmable. Here is the exact month-by-month beach cheat sheet.',
      image: './assets/images/galle-fort.jpg',
      destIds: ['galle', 'mirissa', 'trinco-jaffna'],
      sections: [
        { heading: 'December to April: Galle, Weligama, Mirissa & Hiriketiya', body: 'The southwest coast enjoys glassy turquoise seas, ideal beginner surf, and prime blue whale watching off Mirissa. Easy to combine with Yala safaris and Ella.' },
        { heading: 'May to September: Trincomalee, Nilaveli & Arugam Bay', body: 'When southwest swells rise, the northeast turns calm and dry. Snorkel Pigeon Island off Nilaveli or surf the point break at Arugam Bay.' },
        { heading: 'October & November: Cultural Triangle & Flexible Days', body: 'Inter-monsoon months bring sunny mornings and brief afternoon showers — ideal for Sigiriya, Polonnaruwa, Kandy, and boutique tea bungalows with fewer crowds.' }
      ]
    },
    {
      id: 'guide-first-timer-10d',
      tag: 'Sample Route',
      readTime: '6 min read',
      title: 'First-Timer’s 10-Day Sri Lanka Itinerary: Culture, Tea & Coast',
      excerpt: 'The balanced classic loop linking Sigiriya Rock, Kandy’s Temple of the Tooth, highland tea estates, Yala wildlife, and Galle Fort without rushing.',
      image: './assets/images/hero-sigiriya.jpg',
      destIds: ['sigiriya', 'kandy', 'ella', 'yala', 'galle'],
      sections: [
        { heading: 'Days 1–3: Cultural Triangle Base (Sigiriya & Dambulla)', body: 'Recover from your flight near Sigiriya. Climb Lion Rock at 7:00 AM, explore Dambulla’s painted cave temples, and enjoy an afternoon Minneriya elephant safari.' },
        { heading: 'Days 4–6: Kandy & Misty Tea Country (Nuwara Eliya / Ella)', body: 'Visit the Temple of the Sacred Tooth Relic during evening drumming, then ascend into cool tea plantations and take the scenic blue train into Ella.' },
        { heading: 'Days 7–10: Yala Leopard Safari & Galle Fort Coast', body: 'Descend to Yala for a dawn jeep safari, then finish with three unhurried nights exploring Galle Fort’s Dutch ramparts and southern beaches before the expressway back to CMB airport.' }
      ]
    }
  ];

  var REVIEWS = [
    {
      id: 'rev-1',
      name: 'Hannah & Oliver Reid',
      origin: 'London, UK',
      flag: '',
      rating: 5,
      trip: '11-Day Classic Arc & South Coast',
      month: 'February 2026',
      quote: 'Having our driver handle all luggage while we rode the Nanu Oya to Ella train was seamless. Every boutique villa and 6 AM Yala safari gate entry ran like clockwork.'
    },
    {
      id: 'rev-2',
      name: 'Lukas & Clara Weber',
      origin: 'Munich, Germany',
      flag: '',
      rating: 5,
      trip: '14-Day Family Wildlife & Beach',
      month: 'January 2026',
      quote: 'Traveling with two kids across Sigiriya, Kandy, Udawalawe, and Weligama felt effortless. Our chauffeur knew every quiet rice-and-curry spot and kept drive legs relaxed.'
    },
    {
      id: 'rev-3',
      name: 'Kenji Takahashi',
      origin: 'Tokyo, Japan',
      flag: '',
      rating: 5,
      trip: '9-Day Heritage, Tea & Photography',
      month: 'August 2026',
      quote: 'Timing our route for the Kandy Esala Perahera and calm Nilaveli beaches in August was unforgettable. The monsoon guide saved us from booking the rainy coast.'
    },
    {
      id: 'rev-4',
      name: 'Priya & Arjun Mehta',
      origin: 'Mumbai, India',
      flag: '',
      rating: 5,
      trip: '7-Day Luxury Tea & Galle Escape',
      month: 'March 2026',
      quote: 'From clay-pot hoppers in Colombo to private tea bungalows in Hatton and sunset walks on Galle Fort ramparts — authentic Sri Lankan hospitality at every stop.'
    }
  ];

  var GALLERY_ITEMS = [
    { id: 'gal-1', cat: 'heritage', title: 'Sigiriya Rock Fortress at Dawn', place: 'Sigiriya', image: './assets/images/hero-sigiriya.jpg' },
    { id: 'gal-2', cat: 'culture', title: 'Kandy Sri Dalada Esala Perahera', place: 'Kandy', image: './assets/images/culture/dalada-perahera.jpg' },
    { id: 'gal-3', cat: 'highlands', title: 'Nine Arch Bridge & Tea Hills', place: 'Ella', image: './assets/images/ella-train.jpg' },
    { id: 'gal-4', cat: 'coast', title: 'Galle Fort Dutch Ramparts', place: 'Galle', image: './assets/images/galle-fort.jpg' },
    { id: 'gal-5', cat: 'wildlife', title: 'Yala Wild Leopard Territory', place: 'Yala', image: './assets/images/yala-leopard.jpg' },
    { id: 'gal-6', cat: 'coast', title: 'Mirissa Palm Cove & Indian Ocean', place: 'Mirissa', image: './assets/images/mirissa-bay.jpg' },
    { id: 'gal-7', cat: 'highlands', title: 'Highland Hand-Plucked Ceylon Tea', place: 'Nuwara Eliya', image: './assets/images/culture/tea-plucking.jpg' },
    { id: 'gal-8', cat: 'culture', title: 'Southern Stilt Fishermen at Dusk', place: 'Weligama', image: './assets/images/culture/stilt-fishing.jpg' },
    { id: 'gal-9', cat: 'heritage', title: 'Dambulla Painted Cave Murals', place: 'Dambulla', image: './assets/images/culture/temple-murals.jpg' },
    { id: 'gal-10', cat: 'wildlife', title: 'Udawalawe Elephant Herds', place: 'Udawalawe', image: './assets/images/udawalawe-elephants.jpg' },
    { id: 'gal-11', cat: 'coast', title: 'Nilaveli & Trincomalee Bay', place: 'Trincomalee', image: './assets/images/east-coast-trinco.jpg' },
    { id: 'gal-12', cat: 'culture', title: 'Authentic Clay-Pot Rice & Curry', place: 'Colombo & Kandy', image: './assets/images/culture/rice-and-curry.jpg' },
    { id: 'gal-13', cat: 'coast', title: 'Kabalana & Ahangama Surf Lineup', place: 'Ahangama', image: './assets/images/ahangama-kabalana.jpg' },
    { id: 'gal-14', cat: 'coast', title: 'Midigama Turquoise Reef Coast', place: 'Midigama', image: './assets/images/midigama-reef.jpg' },
    { id: 'gal-15', cat: 'coast', title: 'Hikkaduwa & Narigama Surf Bay', place: 'Hikkaduwa', image: './assets/images/hikkaduwa-surf.jpg' },
    { id: 'gal-16', cat: 'coast', title: 'Pottuvil & Whiskey Point Break', place: 'Pottuvil', image: './assets/images/pottuvil-whiskey-point.jpg' },
    { id: 'gal-17', cat: 'coast', title: 'Madiha Coral Reef at Twilight', place: 'Madiha, Matara', image: './assets/images/madiha-surf.jpg' }
  ];

  // Facts and links verified against the official sources on 8 Dec 2026.
  // Re-check them (especially ETA fees and SIM prices) before changing.
  var PRACTICAL_INFO_CHECKED_ON = 'December 2026';

  var PRACTICAL_INFO = [
    {
      id: 'visa',
      title: 'Visa & ETA Entry',
      badge: 'Required before you fly',
      points: [
        'Every visitor needs an Electronic Travel Authorization (ETA). Apply only on the government portal, eta.gov.lk.',
        'Since 25 May 2026, nationals of 40 listed countries (including the UK, USA, Australia, India and Japan) get a free 30-day, double-entry tourist ETA. You still have to apply.',
        'Your passport must be valid for at least 6 months from arrival, and you need an onward or return ticket.'
      ],
      links: [
        { label: 'Apply for an ETA', url: 'https://eta.gov.lk/slvisa/' },
        { label: 'ETA rules & free-ETA countries', url: 'https://eta.gov.lk/slvisa/visainfo/center.jsp?locale=en_US' },
        { label: 'Department of Immigration & Emigration', url: 'https://www.immigration.gov.lk/' }
      ]
    },
    {
      id: 'sim',
      title: 'SIM Cards & eSIM',
      badge: 'Airport arrival lobby',
      points: [
        'Dialog and SLT-Mobitel sell tourist SIMs and eSIMs in the Bandaranaike Airport (CMB) arrival lobby, just past customs. Bring your passport.',
        'Tourist data plans cost about LKR 1,400–2,500 (roughly US$5–8) for 20–50 GB, valid for 30 days.',
        'Both networks cover the main touring routes. Dialog is generally stronger in rural areas such as Yala and the hill country.'
      ],
      links: [
        { label: 'Dialog tourist SIM & eSIM', url: 'https://dialog.lk/buy-best-tourist-sim-plan-in-sri-lanka' },
        { label: 'SLT-Mobitel for visitors', url: 'https://www.sltmobitel.lk/visiting-sri-lanka' }
      ]
    },
    {
      id: 'money',
      title: 'Currency, ATMs & Tipping',
      badge: 'Sri Lankan Rupee (LKR)',
      points: [
        'Visa and Mastercard are widely accepted at hotels and cafés. Carry LKR cash for tuk-tuks, local eateries and temple donations.',
        'Commercial Bank, Sampath and HNB ATMs are reliable island-wide.',
        'Tipping: 10% at restaurants if no service charge is added; LKR 1,500–3,000 a day for a private chauffeur-guide.'
      ],
      links: [
        { label: 'Official exchange rates (Central Bank)', url: 'https://www.cbsl.gov.lk/en/rates-and-indicators/exchange-rates' }
      ]
    },
    {
      id: 'transport',
      title: 'Private Vehicles, Guides & Scenic Trains',
      badge: 'Private Fleet · Licensed Guides · Rail',
      points: [
        'Every Seylom trip includes your own private air-conditioned vehicle (Sedan, SUV, High-Roof KDH Van, or Mini-Coach) and licensed personal guide from airport pickup to departure.',
        'On the Kandy–Ella scenic hill train, we secure your seats while your driver carries your luggage by road and meets you right at the arrival station.',
        'For optional short evening rides inside Colombo, Kandy, or Galle, your driver is on hand — or metered PickMe and Uber apps are also available.'
      ],
      links: [
        { label: 'Sri Lanka Railways Seat Portal', url: 'https://seatreservation.railway.gov.lk/' },
        { label: 'PickMe App', url: 'https://pickme.lk/' }
      ]
    },
    {
      id: 'plugs',
      title: 'Power, Water & Dress Code',
      badge: '230 V · Type D / G / M',
      points: [
        'Mains power is 230 V / 50 Hz. Sockets are Type G (UK square 3-pin) and Type D/M (round 3-pin), so pack a universal adapter.',
        'Drink sealed bottled or hotel-filtered water, not tap water.',
        'At temples, cover shoulders and knees and remove shoes and hats. Light socks help on hot stone floors.'
      ],
      links: [
        { label: 'Plug & voltage guide', url: 'https://www.worldstandards.eu/electricity/plug-voltage-by-country/sri-lanka/' },
        { label: 'Temple of the Tooth visitor FAQ', url: 'https://sridaladamaligawa.lk/faq/' }
      ]
    },
    {
      id: 'safety',
      title: 'Safety & Emergency Numbers',
      badge: 'Emergency & helplines',
      points: [
        'Police emergency: 119. Ambulance (1990 Suwa Seriya, free and 24/7): 1990.',
        'Tourism hotline 1912 (Sri Lanka Tourism) gives travel information and can connect you to the Tourist Police, who are also on 011 242 1451.',
        'Keep valuables in the hotel safe, respect red flags on beaches during monsoon swells, and use mosquito repellent at dusk.'
      ],
      links: [
        { label: 'Tourism hotline 1912', url: 'https://sltda.gov.lk/en/dial-1912' },
        { label: 'Tourist Police', url: 'https://www.sltda.gov.lk/tourist-police' },
        { label: '1990 Suwa Seriya ambulance', url: 'https://www.1990.lk/' }
      ]
    }
  ];

  // Property-specific nightly starting rates (USD base, converted in real-time via live FX)
  var HOTEL_PRICES_USD = {
    // Sigiriya
    'Water Garden Sigiriya': 395,
    'Aliya Resort & Spa': 185,
    'Jetwing Vil Uyana': 360,
    'Camellia Resort & Spa': 115,
    'Hotel Sigiriya': 105,
    'Sigiriya Village': 82,
    // Kandy
    'Theva Residency': 195,
    "Earl's Regency": 168,
    'Cinnamon Citadel Kandy': 132,
    'Mahaweli Reach Hotel': 138,
    "Queen's Hotel Kandy": 78,
    'Hotel Suisse': 72,
    // Ella
    '98 Acres Resort & Spa': 310,
    'EKHO Ella': 190,
    'Mountain Heavens Ella': 125,
    'Ella Jungle Resort': 110,
    'Ella Mount Heaven': 76,
    'Zion View Ella': 64,
    // Trincomalee & Jaffna
    'Trinco Blu by Cinnamon': 175,
    'Amaranthe Bay Resort': 160,
    'Anantamaa Hotel': 118,
    'Jetwing Jaffna': 128,
    'JKAB Beach Resort': 74,
    'Pigeon Island Beach Resort': 82,
    // Nilaveli
    'Uga Jungle Beach': 340,
    'Nilaveli Beach Resort': 142,
    'Cardamon Hotel Nilaveli': 108,
    'Nilaveli Beach Hotel': 86,
    'Sea Lotus Park': 58,
    // Galle
    'Amangalla': 780,
    'Jetwing Lighthouse': 225,
    'Tamarind Hill': 165,
    'Le Grand Galle': 210,
    'The Fort Printers': 155,
    'Deco on 44': 112,
    // Unawatuna
    'Araliya Beach Resort & Spa': 195,
    'Thaproban Pavilion Waves': 178,
    'Cantaloupe Aqua': 128,
    'Coco Bay Unawatuna': 148,
    'Thaproban Beach House': 88,
    'Flower Garden Hotel': 66,
    // Mirissa
    'Sri Sharavi Beach Villas & Spa': 275,
    'Lantern Boutique Hotel': 245,
    'Mandara Resort Mirissa': 145,
    'Triple O Six': 132,
    'Paradise Beach Club': 84,
    'Somerset Mirissa Blue': 68,
    // Weligama
    'Cape Weligama': 640,
    'Weligama Bay Marriott Resort': 235,
    'W15 Weligama': 165,
    'Twenty-Two Weligambay': 124,
    'Weligama Bay Resort': 96,
    'Hangtime Hostel & Rooms': 42,
    // Nuwara Eliya
    'The Grand Hotel': 215,
    'Heritance Tea Factory': 228,
    'Araliya Green Hills': 138,
    'The Golden Ridge Hotel': 152,
    "Jetwing St. Andrew's": 122,
    'Araliya Red': 78,
    // Yala
    'Wild Coast Tented Lodge': 890,
    'Cinnamon Wild Yala': 235,
    'DoubleTree by Hilton Weerawila': 155,
    'EKHO Safari Tissa': 118,
    'Jetwing Yala': 198,
    'Chaarya Resort & Spa': 82,
    // Udawalawe
    'Grand Udawalawe Safari Resort': 158,
    "Kalu's Hideaway": 142,
    'Centauria Lake Resort': 96,
    'Kottawatta River Bank Resort': 108,
    'Centauria Wild': 78,
    'Athgira River Camp': 85,
    // Anuradhapura
    'Ulagalla by Uga Escapes': 460,
    'Forest Rock Garden Resort': 195,
    'Rajarata Hotel': 88,
    'Miridiya Lake Resort': 84,
    'Heritage Hotel Anuradhapura': 68,
    'Palm Garden Village': 64,
    // Dambulla
    'Heritance Kandalama': 220,
    'Jetwing Lake': 185,
    'Amaya Lake Dambulla': 138,
    'Occidental Paradise Dambulla': 122,
    'Sundaras Resort & Spa': 74,
    'Pelwehera Village Resort': 62,
    // Arugam Bay
    'Jetwing Surf': 245,
    'Karpaha Sands': 295,
    'The Spice Trail': 135,
    'Paper Moon Kudils': 118,
    'Stardust Beach Hotel': 76,
    'Bay Vista Hotel': 58,
    // Colombo
    'Galle Face Hotel': 175,
    'Shangri-La Colombo': 235,
    'Cinnamon Red Colombo': 92,
    'Jetwing Colombo Seven': 118,
    'Fairway Colombo': 68,
    'ME Colombo': 76,
    // Kitulgala
    'Palmstone Retreat': 245,
    'Moksha at Kitulgala': 265,
    'Aramya Riverfront Boutique Resort Kitulgala': 128,
    'Wanakaset Forest Glamping': 112,
    'Kitulgala Rest House': 64,
    "Rafter's Retreat": 54,
    // Thalpe
    'Owl and the Pussycat': 295,
    'Eraeliya Villas & Gardens': 340,
    'Sielen Diva': 210,
    'Ishq Talpe': 380,
    'Wijaya Beach': 92,
    'Talpe Paradise': 68,
    // Hiriketiya
    'Anantara Peace Haven Tangalle': 430,
    'Halcyon Mawella': 315,
    'La Playa Hiriketiya': 158,
    'Dickwella Resort & Spa': 132,
    'Salt House Hiriketiya': 95,
    'Dots Bay House': 62
  };

  var VILLA_PRICES_USD = {
    'Aarawild Luxury Villas Sigiriya': 320,
    'Vainika Wild Sigiriya': 142,
    'Sigiri Dilu Villa': 48,
    'Sati Wellness Kandy': 265,
    'Hebron Gardens House': 128,
    'Ranthilaka Villas': 46,
    'O2 Villas Ella': 245,
    'Harmony Hills Boutique Villa': 135,
    'Shambala Retreat Ella': 54,
    'Stafford Bungalow': 365,
    'The Edgware Cabana': 138,
    'C I Residence': 52,
    'The Merchant': 275,
    'Villa de Jojo': 148,
    'Southern Bless Inn': 45,
    'Ivory House Talpe': 460,
    'Woradi Solitude Bungalow': 155,
    'Coco Breeze Villa': 58,
    'The Six Weligama': 390,
    'The Castle by Scenic Weligama': 145,
    'Foozoo Mantra Weligama': 52,
    'Kadju House Tangalle': 490,
    'South Coast Villas by Mandala': 168,
    'Sunbeam Villa': 49,
    'Mayur Lodge by Nyne Hotels': 385,
    'YalaWay Nature Villa': 132,
    'Kumbuk Tree House Yala Safari Place': 56,
    'Ceylon Villa Nilaveli': 260,
    'Uppuveli Beach by DSK': 126,
    'So-J Beach Villa': 48,
    'Jetwing Kottukal Beach House': 310,
    'Domestic Villa': 118,
    'Ulla Arugam Bay': 54,
    'Villa Lagoonscape': 410,
    'Palms Villa': 128,
    'Sujeewani Villa': 46
  };

  // Authentic Sri Lankan dish prices in LKR [min, max] (local eatery to heritage restaurant), converted live via real-time FX
  var FOOD_PRICES_LKR = {
    'rice-and-curry': [950, 2400],
    'hoppers': [450, 1200],
    'kottu-roti': [850, 1950],
    'lamprais': [1650, 3200],
    'kiribath': [550, 1350],
    'string-hoppers': [500, 1250],
    'jaffna-crab': [3800, 7500],
    'curd-treacle-tea': [650, 1500],
    'watalappan': [550, 1300],
    'konda-kavum': [350, 900],
    'kokis': [300, 800],
    'hot-butter-cuttlefish': [2200, 4200]
  };

  // Pricing baselines (USD) for the live Plan Page Price Estimator
  var PRICE_RATES_USD = {
    staysPerNightPerRoom: {
      hotels: { all: 135, '3': 74, '4': 136, '5': 275 },
      boutique: { all: 145, budget: 50, semi: 138, luxury: 345 },
      teaSanctuary: { all: 240 },
      other: { all: 120 }
    },
    transportPerDay: {
      chauffeur: 68,
      suv: 95,
      trainCar: 75,
      seaplane: 290,
      other: 70
    },
    experiencePerPersonPerDay: 24
  };

  window.SERENDIB_EXTRAS = Object.freeze({
    CURRENCIES: CURRENCIES,
    WEATHER_HUBS: WEATHER_HUBS,
    FESTIVALS: FESTIVALS,
    ACTIVITIES: ACTIVITIES,
    WILDLIFE_PARKS: WILDLIFE_PARKS,
    TRAVEL_GUIDES: TRAVEL_GUIDES,
    REVIEWS: REVIEWS,
    GALLERY_ITEMS: GALLERY_ITEMS,
    PRACTICAL_INFO: PRACTICAL_INFO,
    PRACTICAL_INFO_CHECKED_ON: PRACTICAL_INFO_CHECKED_ON,
    HOTEL_PRICES_USD: HOTEL_PRICES_USD,
    VILLA_PRICES_USD: VILLA_PRICES_USD,
    FOOD_PRICES_LKR: FOOD_PRICES_LKR,
    PRICE_RATES_USD: PRICE_RATES_USD
  });
})();
