(function () {
  window.SERENDIB_LOCALES = window.SERENDIB_LOCALES || {};
  var base = window.SERENDIB_LOCALES.en;
  if (!base) return;
  var clone = JSON.parse(JSON.stringify(base));
  var patch = {
  "meta": {
    "code": "id",
    "label": "Indonesian",
    "native": "Bahasa Indonesia",
    "dir": "ltr",
    "pageTitle": "Seylom Travels | Tur & Perencana Rute Sri Lanka"
  },
  "ui": {
    "brandSub": "Sri Lanka",
    "nav": {
      "atlas": "Destinasi",
      "compass": "Cuaca",
      "itineraries": "Rute",
      "journal": "Teh & Seni",
      "fieldNotes": "Tips",
      "myRoute": "Rute Saya",
      "planJourney": "Rencanakan Perjalanan",
      "openRouteMobile": "Lihat Rute Saya",
      "deskCoord": "COLOMBO 03 · GALLE ROAD",
      "hotels": "Hotel",
      "villas": "Vila",
      "culture": "Kuliner & Tradisi",
      "backExplorer": "← Kembali ke Beranda",
      "skipToContent": "Lewati ke konten utama",
      "travelInfo": "Info Perjalanan"
    },
    "theme": {
      "toDark": "Mode malam",
      "toLight": "Mode siang",
      "darkLabel": "Malam",
      "lightLabel": "Siang"
    },
    "hero": {
      "coord": "SEYLOM TRAVELS · COLOMBO",
      "titleStart": "Perjalanan Anda di",
      "titleEm": "Sri Lanka.",
      "subtitle": "Sopir-pemandu pribadi, kereta pegunungan yang indah, safari satwa liar, dan penginapan pantai.",
      "ctaPrimary": "Jelajahi Destinasi",
      "ctaSecondary": "Weather by Month",
      "plate": "SIGIRIYA",
      "area": "ISLAND ATLAS",
      "calendar": "YEAR-ROUND SUN"
    },
    "finder": {
      "monthLabel": "Month",
      "focusLabel": "Focus",
      "paceLabel": "Route",
      "submit": "Match Places",
      "focusOptions": {
        "all": "Full Island",
        "cultural": "Ancient Cities",
        "highlands": "Tea & Rail",
        "south": "South Coast",
        "wildlife": "Wild Safaris",
        "northeast": "Trincomalee & Nilaveli"
      },
      "paceOptions": {
        "classic-arc": "9 Days · Classic Loop",
        "wild-south": "11 Days · Wild South",
        "east-north-sun": "10 Days · East & North"
      }
    },
    "intro": {
      "eyebrow": "01 / Contrast",
      "titleStart": "Cross climates",
      "titleEm": "before dusk.",
      "lead": "Leave cool 1,800m hill country mist in the morning and reach the south coast by late afternoon.",
      "datums": [
        {
          "key": "CLIMATE",
          "val": "Opposite monsoons keep sunny shores open every month."
        },
        {
          "key": "HERITAGE",
          "val": "Eight UNESCO landmarks woven into village life."
        },
        {
          "key": "DESIGN",
          "val": "Ancient stone tanks beside Bawa tropical pavilions."
        }
      ]
    },
    "atlas": {
      "eyebrow": "DESTINATIONS",
      "titleStart": "Destinasi pilihan",
      "titleEm": "di Sri Lanka",
      "subcopy": "Open any destination for drive times, dining notes, and season tips.",
      "filters": {
        "all": "Semua (35)",
        "cultural": "Budaya",
        "highlands": "Dataran Tinggi",
        "south": "Pantai Selatan",
        "wildlife": "Safari Satwa",
        "northeast": "Utara & Timur"
      },
      "dossierBtn": "Lihat",
      "addStop": "+ Tambah",
      "savedStop": "✓ Tersimpan",
      "nightsUnit": "N",
      "showAllBtn": "Tampilkan semua {count} tempat",
      "showLessBtn": "Lebih sedikit",
      "subHint": "Tap any place for photos, travel tips & nearby hotels — or add stops to build your custom route.",
      "searchPlaceholder": "Cari tempat atau wilayah...",
      "emptyTitle": "No places matched \"{query}\"",
      "emptySub": "Try another region or reset your filters to view all {count} places.",
      "resetBtn": "Show All Places"
    },
    "compass": {
      "eyebrow": "SEASONS",
      "titleStart": "Musim terbaik",
      "titleEm": "bulan ke bulan",
      "subcopy": "Two monsoons hit opposite sides of the island. Pick your month below to see where it's actually sunny.",
      "seasonKey": "WEATHER GUIDE",
      "legendOptimal": "Dry & sunny",
      "legendGood": "Mostly dry",
      "legendCaution": "Monsoon rain",
      "verdictSuffix": "WEATHER",
      "culturalCalendar": "EVENTS",
      "zones": {
        "south": "South & Yala",
        "highlands": "Hills & Tea",
        "cultural": "Ancient Cities",
        "northeast": "North & East"
      },
      "tapHint": "Tap any zone on the map or cards to browse matching places.",
      "exploreJump": "Explore places"
    },
    "itineraries": {
      "eyebrow": "TRIPS",
      "titleStart": "Contoh perjalanan",
      "titleEm": "siap disesuaikan",
      "subcopy": "Load any route into the planner and swap stops as you go.",
      "adoptBtn": "Use This Route"
    },
    "journal": {
      "eyebrow": "05 / Craft",
      "titleStart": "Verandas, rails &",
      "titleEm": "spice kitchens.",
      "subcopy": "Open pavilions, highland trains, and clay-pot curries.",
      "featureTag": "BAWA MODERNISM · LUNUGANGA",
      "featureTitle": "Living rooms open to monsoon rain",
      "featureCopy": "Geoffrey Bawa’s spaces frame frangipani trees, granite boulders, and ocean breeze indoors.",
      "sub1Tag": "TEA HERITAGE",
      "sub1Title": "Picked above 1,800m",
      "sub1Copy": "Cool valley mist gives highland Ceylon Pekoe its bright citrus aroma.",
      "sub2Tag": "HYDRAULIC KINGS",
      "sub2Title": "Stone moonstones & tanks",
      "sub2Copy": "Ancient man-made tanks still water rice fields across the dry zone."
    },
    "fieldNotes": {
      "eyebrow": "TIPS",
      "titleStart": "Travel answers",
      "titleEm": "from Colombo",
      "subcopy": "Straight answers from our drivers and Colombo office."
    },
    "contact": {
      "eyebrow": "PLAN",
      "titleStart": "Build your",
      "titleEm": "Sri Lanka itinerary",
      "subcopy": "Takes about two minutes to send your dates and saved stops.",
      "shortlistLabel": "YOUR PLACES",
      "emptyShortlist": "No places picked yet. Tap + Add above.",
      "nightsSuggested": "nights",
      "nameLabel": "Name",
      "namePlaceholder": "Kavinda Perera",
      "emailLabel": "Email",
      "emailPlaceholder": "you@domain.com",
      "monthLabel": "Month",
      "guestsLabel": "Guests & Nights",
      "guestsPlaceholder": "2 guests · 8 nights",
      "notesLabel": "Notes",
      "notesPlaceholder": "Tea bungalows, wildlife safaris, beach stays...",
      "submitBtn": "Send Brief",
      "copyBtn": "Copy Route",
      "briefReady": "Brief Ready",
      "briefPrefix": "Ayubowan",
      "briefBody": "Your outline for",
      "briefMid": "covering",
      "briefSuffix": "is saved.",
      "launchBtn": "Open Trip Planner"
    },
    "entry": {
      "heading": "Before you fly: visa and entry",
      "etaRule": "You need an approved ETA (Electronic Travel Authorization) before you arrive. A few diplomatic and official passport holders are exempt.",
      "freeRule": "Since {date}, citizens of 40 countries get a 30-day tourist ETA free of charge. You still have to apply.",
      "passport": "Your passport must be valid for at least 6 months from your arrival date.",
      "ticket": "Have a confirmed return ticket and enough money for your stay.",
      "countries": "See the 40 countries",
      "official": "Apply on the official site: eta.gov.lk",
      "checked": "Checked on {date}. Rules can change, so confirm on the official site."
    },
    "planner": {
      "presetHeading": "Start with a ready-made trip",
      "presetHint": "Choose one and change it later, or pick your own places in step 2.",
      "sendIntro": "Add your name and email, then press the button below. No payment is taken on this website.",
      "nextStepsHeading": "What happens next",
      "nextStep1": "You send us your plan: places, dates and contact details.",
      "nextStep2": "We reply to your email to talk through the details.",
      "nextStep3": "Nothing is booked or paid on this website. A booking is confirmed only when you receive our written confirmation by email.",
      "failedBadge": "NOT SENT",
      "failedHeading": "Sorry, {name}. We could not confirm that your request was sent.",
      "failedSub": "Check your internet connection and try again. Your plan is still here, and you can copy it.",
      "retryBtn": "Try again",
      "backToFormBtn": "Back to the form",
      "contactHeading": "Questions? Contact us",
      "emailUsBtn": "Email us",
      "whatsappBtn": "WhatsApp us",
      "nightsMismatch": "Your dates cover {dates} nights, but your places add up to {places} nights. Adjust the nights in step 2, or send the plan as it is.",
      "eyebrow": "SEYLOM TRAVELS",
      "title": "Rencanakan Perjalanan Sri Lanka Anda",
      "closeLabel": "Close trip builder",
      "step1Tab": "1. Tanggal & Gaya",
      "step2Tab": "2. Lokasi & Rute",
      "step3Tab": "3. Rencana Anda",
      "statusHeading": "Your Arrival Status",
      "statusBefore": "Before Arrival",
      "statusInIsland": "Already in Sri Lanka",
      "startHubLabel": "Starting From",
      "hubs": {
        "cmbAirport": "Airport (CMB)",
        "colombo": "Colombo City",
        "negombo": "Negombo Beach",
        "kandy": "Kandy Hills",
        "galle": "Galle / South"
      },
      "otherHubPlaceholder": "e.g. Ella, Sigiriya, Trincomalee...",
      "dateLabel": "Arrival Date",
      "departureDateLabel": "Departure Date",
      "dateAny": "Flexible",
      "clearStops": "Clear",
      "monthHeading": "Travel Month",
      "destinationsHeading": "Pick places, reorder route & adjust nights ({count} picked)",
      "filterAll": "All (20)",
      "travelersLabel": "How many guests?",
      "nightsAutoHint": "Suggested length: {nights} nights",
      "stayHeading": "Where would you like to stay?",
      "stays": {
        "hotels": {
          "title": "Hotels (3★ / 4★ / 5★)",
          "sub": "Curated 3, 4 & 5-star hotels near each place"
        },
        "boutique": {
          "title": "Villas (Luxury / Semi / Budget)",
          "sub": "Curated private pool, semi-luxury & budget villas"
        },
        "teaSanctuary": {
          "title": "Tea & Safari Lodges",
          "sub": "Highland estates & wildlife camps"
        },
        "honest": {
          "title": "Cozy Boutiques",
          "sub": "Charming eco & local stays"
        }
      },
      "transportHeading": "How would you like to travel?",
      "transports": {
        "chauffeur": "Private Car + Driver",
        "rail": "Scenic Train + Car",
        "suv": "4x4 Safari Jeep + Driver"
      },
      "foodHeading": "Where & What to Eat",
      "foodStyles": {
        "local": "Rice & Curry",
        "street": "Hoppers & Street",
        "seafood": "Fresh Seafood",
        "cafe": "Cafés & Veg"
      },
      "interestsHeading": "What do you love most?",
      "routeOrderHeading": "Locations, Stays & Transfers",
      "seeLabel": "Visit",
      "eatLabel": "Eat",
      "transferLabel": "Travel",
      "dayPrefix": "Day",
      "scenicRailBadge": "Scenic Train",
      "roadBadge": "Road",
      "reviewHeading": "Day-by-Day Travel Blueprint",
      "saveConciergeHeading": "Send your trip request",
      "nameLabel": "Your Name",
      "emailLabel": "Email Address",
      "originLabel": "Flying From (Optional)",
      "originPlaceholder": "London / Dubai / Singapore",
      "notesLabel": "Anything else? (Optional)",
      "notesPlaceholder": "Dietary needs, special occasion, room style...",
      "summaryTitle": "Your Trip Summary",
      "summaryStops": "Chosen Places",
      "summaryNoStops": "Tap places in Step 2 to add them.",
      "summaryMonsoon": "Weather",
      "summaryMetaTravelers": "Guests",
      "summaryMetaNights": "Nights",
      "summaryMetaStay": "Stay",
      "backBtn": "Kembali",
      "nextBtn": "Lanjut",
      "submitBtn": "Kirim Rencana",
      "submittingBtn": "Sending...",
      "stepCounter": "Step {step} of 3",
      "confirmedBadge": "REQUEST SENT",
      "confirmedHeading": "Ayubowan, {name}. We have received your trip request.",
      "confirmedSub": "Your reference number is {ref}. Please keep it.",
      "copySummaryBtn": "Copy Plan",
      "printBtn": "Print / PDF",
      "editBtn": "Change Details",
      "doneBtn": "Done",
      "otherOption": "Other",
      "otherStaySub": "Type your custom stay preference",
      "otherStayPlaceholder": "e.g. Homestead, Airbnb, Ayurveda retreat...",
      "otherTransportPlaceholder": "e.g. Private van, tuk-tuk, domestic flight...",
      "otherFoodPlaceholder": "e.g. Halal, gluten-free, vegan, fine dining...",
      "otherInterestPlaceholder": "e.g. Surfing, wellness, photography...",
      "datePlaceholder": "Pilih tanggal",
      "hotelStarLabel": "HOTEL STAR RATING",
      "starAll": "All (3★–5★)",
      "star5": "★ 5-Star",
      "star4": "★ 4-Star",
      "star3": "★ 3-Star",
      "villaTierLabel": "VILLA TIER",
      "villaAll": "All Villas",
      "villaLuxury": "★ Luxury",
      "villaSemi": "★ Semi-Luxury",
      "villaBudget": "★ Budget",
      "paceHeading": "Seberapa santai perjalanan Anda?",
      "paceRelaxed": "Santai",
      "paceBalanced": "Seimbang",
      "paceExplorer": "Penjelajah",
      "paceShortRelaxed": "Relaxed pace",
      "paceShortBalanced": "Balanced pace",
      "paceShortExplorer": "Explorer pace",
      "groupHeading": "Bepergian dengan siapa?",
      "groupCouple": "Pasangan",
      "groupFamily": "Keluarga",
      "groupFriends": "Teman",
      "groupSolo": "Solo",
      "suggestKicker": "DISESUAIKAN DENGAN JAWABAN ANDA",
      "suggestDefaultInterests": "Best seasonal highlights",
      "suggestSub": "Swap any stop below, adjust nights, remove places, or tap + in the destination grid to add more.",
      "refreshSuggestBtn": "↻ Perbarui Saran",
      "addPlacesBtn": "+ Tambah Tempat",
      "swapWithLabel": "Tukar dengan:",
      "bookLabel": "Book",
      "otherNearby": "Other available nearby",
      "reorderHint": "Drag or use ↑ ↓ to reorder",
      "autoOrderBtn": "Auto-Order",
      "dateSuggestKicker": "SUGGESTED FOR {nights} {nightsLabel} · {month}",
      "dateSuggestSub": "Best weather & fit for your dates — tap + Add to choose any place.",
      "stayPickerHotelsHead": "RECOMMENDED HOTELS FOR YOUR STOPS (TAP TO SELECT)",
      "stayPickerVillasHead": "RECOMMENDED VILLAS FOR YOUR STOPS (TAP TO SELECT)",
      "stayPickerTapHotel": "Tap a hotel below",
      "stayPickerTapVilla": "Tap a villa below",
      "stopHotelsPrefix": "HOTELS NEAR ",
      "stopVillasPrefix": "VILLAS NEAR "
    },
    "account": {
      "navSignIn": "Masuk",
      "navMyTrips": "Profil Saya",
      "navAccountMobile": "My Profile & Sign In",
      "kicker": "MY ACCOUNT",
      "authTitle": "Sign in to view your trips",
      "authSub": "Sign in to open trips you saved earlier on any device.",
      "googleBtn": "Continue with Google",
      "orEmailDivider": "or continue with email",
      "tabSignIn": "Sign In",
      "tabSignUp": "Create Account",
      "nameLabel": "Full Name",
      "emailLabel": "Email Address",
      "passwordLabel": "Password (min 6 chars)",
      "forgotBtn": "Forgot password?",
      "signInBtn": "Sign In",
      "createAccountBtn": "Create Account",
      "signOutBtn": "Sign Out",
      "dashboardTitle": "My Profile",
      "editProfileBtn": "Edit Profile",
      "saveProfileBtn": "Save Profile",
      "cancelBtn": "Cancel",
      "phoneLabel": "Phone / WhatsApp",
      "countryLabel": "Country / City",
      "preferencesLabel": "Travel Style / Notes",
      "profileSavedToast": "Profile updated!",
      "tripsSectionTitle": "Plan a Trip",
      "planNewBtn": "Plan a Trip",
      "emptyTitle": "No saved trips yet",
      "emptySub": "Save a trip from the planner to view your stops and schedule here whenever you log back in.",
      "viewTripBtn": "View Full Plan",
      "loadPlannerBtn": "Edit in Planner",
      "deleteTripBtn": "Delete",
      "backListBtn": "All Saved Trips",
      "saveSuccessToast": "Trip saved to your My Trips library!",
      "savePendingBanner": "Sign in or create a free account to save this trip and open it anytime.",
      "savePendingBtn": "Sign In / Save to My Trips",
      "signedInAutoSave": "Signed in as {email}. Saves automatically to My Trips.",
      "viewInMyTripsBtn": "View in My Trips",
      "savedPlacesTab": "Tempat Tersimpan",
      "savedPlacesTitle": "Your Saved Sri Lanka Places",
      "savedPlacesSub": "Places you added to your route shortlist while browsing the explorer.",
      "browsePlacesBtn": "Browse Places",
      "planWithRouteBtn": "Plan Trip with Route",
      "noSavedPlacesTitle": "No saved places yet",
      "noSavedPlacesSub": "Explore Sri Lanka destinations and click \"+ Add\" on any place to build your custom shortlist here.",
      "profileHint": "Your contact details and travel style preferences are pre-filled when planning new trips.",
      "resetEmailBtn": "Send Password Reset Email",
      "showPw": "Show",
      "hidePw": "Hide"
    },
    "footer": {
      "blurb": "Small Sri Lankan tour company off Galle Road in Colombo 03. Private cars with drivers, hill country trains and local guesthouses across the island.",
      "greeting": "ආයුබෝවන් · வணக்கம் · WELCOME",
      "colExplore": "Menu",
      "colRegions": "Regions",
      "colDesk": "Contact",
      "deskNote": "Colombo 03 · Kandy · Galle",
      "copyright": "© 2026 Seylom Travels & Tours. All Rights Reserved.",
      "privacy": "Kebijakan Privasi",
      "terms": "Ketentuan Layanan",
      "cookieText": "This site uses a session cookie for account sign-in only. No advertising or tracking cookies are used.",
      "cookieOk": "Mengerti"
    },
    "dossier": {
      "kickerPrefix": "DOSSIER",
      "elevation": "ELEVATION",
      "fromColombo": "FROM CMB",
      "primeWindow": "BEST SEASON",
      "bestDaylight": "BEST LIGHT",
      "highlightsHeading": "HIGHLIGHTS",
      "atTable": "Table:",
      "etiquette": "Etiquette:",
      "locationHeading": "MAP LOCATION",
      "openGoogleMaps": "Google Maps",
      "openAppleMaps": "Apple Maps",
      "nightsRec": "NIGHTS REC.",
      "addBtn": "+ Add to Route",
      "removeBtn": "✓ Saved (Remove)"
    },
    "routeSheet": {
      "kicker": "ROUTE",
      "title": "Your Sri Lanka Route",
      "recommendedPace": "ESTIMATED PACE",
      "clearBtn": "Clear",
      "sendBtn": "Use in Form",
      "emptyText": "Your route is empty. Save stops from the Atlas above.",
      "browseBtn": "Browse Atlas",
      "introText": "Reorder or trim anytime, then send straight to the planning form.",
      "stopLabel": "STOP",
      "removeStop": "Remove",
      "nightsLabel": "Nights",
      "stopsLabel": "Stops"
    },
    "toasts": {
      "removed": "Removed {name}",
      "added": "Added {name}",
      "matched": "Matched {month} weather",
      "loadedRoute": "Loaded {title}",
      "cleared": "Route cleared",
      "copied": "Copied to clipboard",
      "copyFallback": "Save stops first to copy",
      "compiled": "Brief {ref} ready",
      "langChanged": "Switched to English"
    },
    "hotels": {
      "eyebrow": "STAYS BY CATEGORY",
      "titleStart": "Hotel Bintang 3, 4 & 5",
      "titleEm": "dekat setiap destinasi",
      "subHint": "Search by hotel or destination, filter by stars, or check live dates directly on Booking.com & maps.",
      "searchPlaceholder": "Cari hotel atau tempat...",
      "filterAll": "Semua Hotel",
      "filter5": "5-Star Luxury",
      "filter4": "4-Star Boutique",
      "filter3": "3-Star Comfort",
      "allDestinations": "Semua Destinasi ({count})",
      "star5": "5-Star",
      "star4": "4-Star",
      "star3": "3-Star",
      "nearPlace": "Dekat {place}",
      "checkBooking": "Cek di Booking.com",
      "showAll": "Lihat Semua {count} Hotel",
      "showLess": "Sembunyikan",
      "emptyTitle": "No hotels matched your current filter",
      "emptySub": "Try switching star rating, choosing All Destinations, or clearing your search text.",
      "resetBtn": "Reset Hotel Filters",
      "browseNear": "Browse Hotels Near {place}"
    },
    "villas": {
      "eyebrow": "PRIVATE VILLAS BY TIER",
      "titleStart": "Vila Mewah, Semi-Mewah & Hemat",
      "titleEm": "dekat setiap destinasi",
      "subHint": "Handpicked Sri Lankan villas verified on Booking.com — filter by tier or destination, or check live dates.",
      "searchPlaceholder": "Cari vila atau tempat...",
      "filterAll": "Semua Vila",
      "filterLuxury": "Luxury",
      "filterSemi": "Semi-Luxury",
      "filterBudget": "Budget",
      "badgeLuxury": "Luxury Villa",
      "badgeSemi": "Semi-Luxury Villa",
      "badgeBudget": "Budget Villa",
      "showAll": "Lihat Semua {count} Vila",
      "showLess": "Sembunyikan",
      "emptyTitle": "No villas matched your current filter",
      "emptySub": "Try switching villa tier, choosing All Destinations, or clearing your search text.",
      "resetBtn": "Reset Villa Filters"
    },
    "culture": {
      "eyebrow": "CULINARY & CULTURAL HERITAGE",
      "titleStart": "Kuliner Asli Sri Lanka",
      "titleEm": "& Tradisi Hidup",
      "subHint": "Signature island dishes, centuries-old crafts, and timeless rituals to taste and witness across Sri Lanka.",
      "filterAll": "Semua (25)",
      "filterFood": "Kuliner Tradisional (12)",
      "filterHeritage": "Warisan & Kerajinan (13)",
      "foodGroupNum": "01 · CULINARY HERITAGE",
      "foodGroupTitle": "Hidangan Tradisional Sri Lanka",
      "foodGroupCount": "12 Hidangan Khas",
      "heritageGroupNum": "02 · ARTS, CRAFTS & RITUALS",
      "heritageGroupTitle": "Warisan Budaya & Kerajinan",
      "heritageGroupCount": "13 Tradisi Hidup",
      "badgeFood": "Traditional Cuisine",
      "badgeHeritage": "Living Heritage",
      "explorePlace": "Jelajahi {place}",
      "items": {
        "dalada-perahera": {
          "description": "Prosesi suci terbesar Sri Lanka di Kandy, saat gajah kuil berhias cahaya membawa peti emas Relik Gigi Suci diiringi pembawa obor dan penabuh genderang."
        },
        "rice-and-curry": {
          "description": "Nasi hangat dari periuk tanah liat dengan dhal lentil, sayur nangka muda berbumbu, dan sambol kelapa segar."
        },
        "hoppers": {
          "description": "Panekuk renyah berbentuk mangkuk dari tepung beras fermentasi dan santan dengan telur lembut di tengahnya."
        },
        "kottu-roti": {
          "description": "Hidangan jalanan malam paling ikonik: roti pipih dicincang berirama di wajan panas bersama sayur, telur, atau ayam."
        },
        "lamprais": {
          "description": "Hidangan warisan Belanda-Burgher yang dipanggang dalam daun pisang berisi nasi kaldu harum dan bola daging."
        },
        "kiribath": {
          "description": "Nasi santan kental khas perayaan yang dipotong belah ketupat dan disajikan dengan sambal pedas lunumiris."
        },
        "string-hoppers": {
          "description": "Anyaman bihun beras kukus lembut disajikan hangat dengan kuah santan kunyit gurih (kiri hodi)."
        },
        "jaffna-crab": {
          "description": "Kari kepiting laguna khas utara yang dimasak dengan rempah panggang Jaffna, daun kelor, dan asam jawa."
        },
        "curd-treacle-tea": {
          "description": "Dadih susu kerbau dalam pot tanah liat dengan sirup nira kithul, kelapa raja, dan teh Ceylon dataran tinggi."
        },
        "kandyan-dance": {
          "description": "Tarian sakral dataran tinggi berusia berabad-abad dengan mahkota perak Ves dan tabuhan gendang Geta Bera yang mengentak."
        },
        "kolam-masks": {
          "description": "Topeng kayu kaduru ringan ukiran tangan khas Ambalangoda yang diwarnai dengan pigmen mineral alami."
        },
        "beeralu-lace": {
          "description": "Kerajinan renda bantal rumit yang dirajut tangan dengan puluhan kumparan kayu di pesisir Galle sejak abad ke-16."
        },
        "ceylon-cinnamon": {
          "description": "Kayu manis asli Ceylon yang dikupas dengan tangan dan digulung menjadi batang tipis keemasan yang harum."
        },
        "dumbara-weaving": {
          "description": "Tenun tangan geometris lembah Dumbara yang diakui UNESCO serta lokakarya batik tulis lilin khas Sri Lanka."
        },
        "pottery-brass": {
          "description": "Gerabah tanah liat merah buatan roda putar serta lampu minyak kuningan cor dari dataran tinggi tengah."
        },
        "stilt-fishing": {
          "description": "Tradisi memancing pesisir selatan dengan duduk seimbang di atas galah kayu di perairan dangkal saat fajar."
        },
        "ayurveda-hela": {
          "description": "Lebih dari 2.500 tahun pengobatan herbal asli Sri Lanka, terapi minyak hangat shirodhara, dan mandi uap rempah."
        },
        "watalappan": {
          "description": "Puding kukus warisan Melayu Sri Lanka yang kaya gula aren kithul, santan kental, kapulaga hijau, pala, dan kacang mete panggang."
        },
        "konda-kavum": {
          "description": "Kue Tahun Baru tradisional dari tepung beras sangrai dan sirup kithul hangat yang digoreng dengan minyak kelapa."
        },
        "kokis": {
          "description": "Kembang goyang renyah keemasan dari cetakan kuningan berbahan tepung beras, kunyit, dan santan untuk perayaan khas pulau."
        },
        "hot-butter-cuttlefish": {
          "description": "Hidangan pesisir favorit Kolombo: sotong goreng tepung renyah yang ditumis dengan mentega bawang putih cabai dan daun kari."
        },
        "ceylon-gems": {
          "description": "Pendulangan permata sungai tradisional dan seni pemotongan safir biru Ceylon yang terkenal di dunia di Ratnapura."
        },
        "sandakada-pahana": {
          "description": "Ambang batu granit setengah lingkaran di Anuradhapura yang dipahat dengan barisan gajah, singa, kuda, angsa suci, dan teratai."
        },
        "tea-plucking": {
          "description": "Tradisi memetik dua pucuk daun teh lembut dan satu kuncup dengan tangan saat fajar di perkebunan dataran tinggi Ceylon."
        },
        "temple-murals": {
          "description": "Langit-langit gua suci dan dinding kuil yang dilukis pigmen mineral alami bertema kisah Jataka dan mandala teratai di Dambulla dan Kandy."
        }
      },
      "showAllFood": "Tampilkan Semua {count} Kuliner Tradisional",
      "showLessFood": "Tampilkan Lebih Sedikit Kuliner",
      "showAllHeritage": "Tampilkan Semua {count} Tradisi Hidup",
      "showLessHeritage": "Tampilkan Lebih Sedikit Tradisi"
    },
    "stayNotes": {
      "hotel": {
        "beachPool": "Hotel {tier} tepi pantai dengan kolam renang dan pemandangan samudra dekat {place}.",
        "beach": "Hotel pesisir {tier} yang nyaman dekat pantai {place}.",
        "safari": "Lodge alam {tier} di dekat kawasan satwa liar {place}.",
        "tea": "Hotel dataran tinggi {tier} di tengah perkebunan teh dan bukit {place}.",
        "heritage": "Hotel warisan berarsitektur klasik {tier} di dekat {place}.",
        "water": "Penginapan tenang {tier} menghadap danau dan taman air dekat {place}.",
        "city": "Hotel kota modern {tier} di lokasi strategis {place}.",
        "pool": "Hotel {tier} dengan kolam renang dan taman tropis dekat {place}.",
        "garden": "Penginapan asri {tier} dikelilingi taman hijau dekat {place}."
      },
      "villa": {
        "beachPool": "{tier} pribadi dengan kolam renang dekat pesisir {place}.",
        "beach": "{tier} tenang di dekat pantai {place}.",
        "safari": "{tier} pribadi di tengah keasrian alam dekat {place}.",
        "tea": "{tier} dengan panorama perbukitan teh {place}.",
        "heritage": "{tier} berkarakter arsitektur tradisional tropis dekat {place}.",
        "water": "{tier} damai di tepi perairan dan persawahan dekat {place}.",
        "city": "{tier} pribadi dengan taman nyaman dekat {place}.",
        "pool": "{tier} tropis dengan kolam renang pribadi dekat {place}.",
        "garden": "{tier} tenang di tengah taman rimbun dekat {place}."
      }
    },
    "practicalInfo": {
      "eyebrow": "PRACTICAL TRAVEL HANDBOOK",
      "titleStart": "Sri Lanka Essentials",
      "titleEm": "Before You Fly",
      "subHint": "Visa & ETA entry rules, airport SIM & eSIM cards, LKR cash & tipping, 230V power plugs, trains/PickMe/Uber, and 24/7 emergency helplines.",
      "ctaTitle": "Build Your Custom Sri Lanka Blueprint",
      "ctaSub": "Combine monsoon-matched beaches, scenic hill trains, private villas, and a real-time trip budget estimate.",
      "ctaPlanBtn": "Open Trip Planner →",
      "ctaHomeBtn": "Back to Home",
      "emergencyHeading": "24/7 Emergency & Official Contacts",
      "items": [
        {
          "id": "visa",
          "icon": "",
          "badge": "Required Before Flight",
          "title": "Visa & ETA Entry",
          "points": [
            "Apply online at the official portal eta.gov.lk before departure (30-day tourist ETA).",
            "Passport must have at least 6 months validity from arrival with a confirmed return ticket.",
            "Citizens of 40 eligible countries receive a fee-free 30-day tourist ETA (online approval still required)."
          ]
        },
        {
          "id": "sim",
          "icon": "",
          "badge": "Airport Arrival Hall",
          "title": "SIM Cards & 4G/5G eSIM",
          "points": [
            "Dialog and Mobitel counters inside Bandaranaike Airport (CMB) arrivals lobby are open 24/7.",
            "Tourist SIM / eSIM packs (~$6–$12 USD) include 30–50 GB high-speed data valid for 30 days.",
            "Dialog offers the strongest coverage across Yala, Ella, Sigiriya, and hill-country rail routes."
          ]
        },
        {
          "id": "money",
          "icon": "",
          "badge": "Sri Lankan Rupee (LKR)",
          "title": "Currency, ATMs & Tipping",
          "points": [
            "Visa/Mastercard work widely at hotels & cafés; carry LKR cash for tuk-tuks, local eateries, and temples.",
            "Commercial Bank, Sampath, and HNB ATMs are reliable island-wide.",
            "Tipping: 10% at restaurants if no service charge is included; LKR 1,500–3,000/day for a private chauffeur-guide."
          ]
        },
        {
          "id": "transport",
          "icon": "",
          "badge": "PickMe · Uber · Rail",
          "title": "Getting Around: Trains, Tuk-Tuks & Cars",
          "points": [
            "Use PickMe or Uber in Colombo, Kandy, and Galle for metered tuk-tuk and car fares.",
            "Hill roads average 35–40 km/h: a private A/C car with chauffeur-guide is the fastest way between towns.",
            "Reserve Kandy–Ella train seats 30 days ahead via Sri Lanka Railways or our Colombo desk."
          ]
        },
        {
          "id": "plugs",
          "icon": "",
          "badge": "230V · Type D / M / G",
          "title": "Power Plugs, Water & Dress Code",
          "points": [
            "Sri Lanka uses 230V / 50Hz with Type G (UK 3-pin square) and Type D/M (3-pin round) sockets — pack a universal adapter.",
            "Drink sealed bottled or hotel-filtered water; avoid tap water.",
            "Temples require shoulders and knees covered plus removing shoes & hats (carry light socks for hot stone floors)."
          ]
        },
        {
          "id": "safety",
          "icon": "",
          "badge": "24/7 Tourist Helplines",
          "title": "Safety & Emergency Numbers",
          "points": [
            "Police emergency: 119  |  Tourism hotline 1912 (Sri Lanka Tourism), which can also connect you to the Tourist Police on 011 242 1451.",
            "Free Island-wide Ambulance (Suwa Seriya): 1990.",
            "Heed red flags on beaches during monsoon swells, keep valuables in hotel safes, and use mosquito repellent at dusk."
          ]
        }
      ]
    }
  },
  "months": {
    "JAN": {
      "short": "Jan",
      "fullName": "Januari",
      "headline": "Peak dry weather down south and in the hills",
      "summary": "Great beach month around Galle and Mirissa, plus cool nights up in Nuwara Eliya. Expect showers if you head across to Trinco.",
      "festival": "Duruthu Perahera · Thai Pongal harvest.",
      "verdicts": {
        "south": {
          "status": "Dry & Sunny",
          "note": "Ocean stays flat for swimming right from Unawatuna down to Mirissa."
        },
        "highlands": {
          "status": "Chilly Nights",
          "note": "Sunny days on tea trails, though it drops to around 12 C after sunset."
        },
        "cultural": {
          "status": "Warm",
          "note": "Pleasant until 11 AM around Sigiriya and Polonnaruwa."
        },
        "northeast": {
          "status": "Rainy",
          "note": "East coast gets afternoon rain in January. Better to wait till May."
        }
      }
    },
    "FEB": {
      "short": "Feb",
      "fullName": "Februari",
      "headline": "Dry almost everywhere on the island",
      "summary": "February is easily the safest all-round month if you want beaches, hill country trains and ancient sites in one go.",
      "festival": "Navam Perahera, Colombo · Independence Day.",
      "verdicts": {
        "south": {
          "status": "Dry & Sunny",
          "note": "Calm mornings for blue whale boats out of Mirissa."
        },
        "highlands": {
          "status": "Clear Views",
          "note": "Zero fog at World's End if you reach the gate by 6:30 AM."
        },
        "cultural": {
          "status": "Hot Midday",
          "note": "Start Lion Rock early. Climbing stone steps after noon gets baking hot."
        },
        "northeast": {
          "status": "Clearing Up",
          "note": "Nilaveli starts warming up and Trinco waves start settling down."
        }
      }
    },
    "MAR": {
      "short": "Mar",
      "fullName": "Maret",
      "headline": "Hot lowlands, clear mountains",
      "summary": "Long dry spells down south. Wildlife crowds around waterholes in Yala and Udawalawe.",
      "festival": "Maha Shivaratri vigil at Koneswaram cliff.",
      "verdicts": {
        "south": {
          "status": "Sunny",
          "note": "Warm water all along Unawatuna and Weligama bays."
        },
        "highlands": {
          "status": "Warm Days",
          "note": "Great month for the train from Nanu Oya through Haputale."
        },
        "cultural": {
          "status": "Hot",
          "note": "Go out early morning; midday shade helps a lot."
        },
        "northeast": {
          "status": "Sunny",
          "note": "Pigeon Island snorkeling starts getting clear."
        }
      }
    },
    "APR": {
      "short": "Apr",
      "fullName": "April",
      "headline": "Sinhala & Tamil New Year week",
      "summary": "Half the island closes mid-April to visit family, so book your car well ahead. Warm everywhere with quick afternoon showers.",
      "festival": "Sinhala & Tamil New Year (Apr 13–14).",
      "verdicts": {
        "south": {
          "status": "Warm",
          "note": "Great beach mornings before 3 PM showers roll in."
        },
        "highlands": {
          "status": "Mild",
          "note": "Spring flowers around Victoria Park in Nuwara Eliya."
        },
        "cultural": {
          "status": "Hot",
          "note": "Humid afternoons; carry plenty of water."
        },
        "northeast": {
          "status": "Prime Dry",
          "note": "East coast turns sunny while roads stay quiet."
        }
      }
    },
    "MAY": {
      "short": "Mei",
      "fullName": "Mei",
      "headline": "Monsoon shifts west, east coast opens up",
      "summary": "Time to switch coasts. Colombo and Galle turn windy and wet, while Trincomalee and Arugam Bay stay flat calm.",
      "festival": "Vesak Full Moon lantern festival.",
      "verdicts": {
        "south": {
          "status": "Monsoon",
          "note": "Rough surf and red flags on swimming beaches down south."
        },
        "highlands": {
          "status": "Misty",
          "note": "Heavy mountain rain in pockets, though tea estates look bright green."
        },
        "cultural": {
          "status": "Warm & Dry",
          "note": "Sigiriya and Polonnaruwa usually stay dry."
        },
        "northeast": {
          "status": "Peak Sun",
          "note": "Best beaches in Sri Lanka right now, head to Nilaveli or Arugam Bay."
        }
      }
    },
    "JUN": {
      "short": "Jun",
      "fullName": "Juni",
      "headline": "Sunny beaches in Trinco & Arugam Bay",
      "summary": "Stick to the Cultural Triangle, east coast beaches and Nilaveli.",
      "festival": "Poson Poya pilgrimage at Mihintale.",
      "verdicts": {
        "south": {
          "status": "Rainy",
          "note": "South-west monsoon swells keep most swimmers ashore."
        },
        "highlands": {
          "status": "Mixed",
          "note": "Cool rain showers around Ceylon Green Garden, drier over near Ella."
        },
        "cultural": {
          "status": "Breezy & Dry",
          "note": "Kite season wind cools down the dry plains."
        },
        "northeast": {
          "status": "Peak Sun",
          "note": "Flat reef water for swimming at Nilaveli and Trincomalee."
        }
      }
    },
    "JUL": {
      "short": "Jul",
      "fullName": "Juli",
      "headline": "Esala Perahera & elephant gathering",
      "summary": "Busy month for Kandy's street pageant and big elephant herds at Minneriya tank. East coast weather stays solid.",
      "festival": "Esala pageant preparations in Kandy & Kataragama.",
      "verdicts": {
        "south": {
          "status": "Mixed",
          "note": "Decent sunny breaks between passing coastal squalls."
        },
        "highlands": {
          "status": "Pleasant",
          "note": "Good walking weather in Ella and Knuckles hills."
        },
        "cultural": {
          "status": "Festival Month",
          "note": "Book Kandy rooms months early if Perahera falls in July."
        },
        "northeast": {
          "status": "Peak Sun",
          "note": "Warm seas and right-hand surf breaks in Arugam Bay."
        }
      }
    },
    "AUG": {
      "short": "Agu",
      "fullName": "Agustus",
      "headline": "Sunny dry summer & highland trails",
      "summary": "Peak summer window for families. Elephant herds gather by the hundreds around Minneriya.",
      "festival": "Kandy Esala Perahera · Nilaveli Calm Season.",
      "verdicts": {
        "south": {
          "status": "Okay",
          "note": "Sheltered bays like Jungle Beach stay swimmable on calm days."
        },
        "highlands": {
          "status": "Good",
          "note": "Tea valleys clear out nicely most mornings."
        },
        "cultural": {
          "status": "Dry",
          "note": "Dry dusty tracks around jeep safaris up north-central."
        },
        "northeast": {
          "status": "Peak Sun",
          "note": "Last full month of prime weather in Trinco and Arugam Bay."
        }
      }
    },
    "SEP": {
      "short": "Sep",
      "fullName": "September",
      "headline": "Quiet shoulder weeks",
      "summary": "Smaller crowds almost everywhere. East coast stays warm until late September.",
      "festival": "Binara Poya temple observances.",
      "verdicts": {
        "south": {
          "status": "Unsettled",
          "note": "Occasional heavy rain bursts alternating with sun."
        },
        "highlands": {
          "status": "Good",
          "note": "Quiet train carriages between Kandy and Ella."
        },
        "cultural": {
          "status": "Warm",
          "note": "Easy safari driving with fewer tour vans around."
        },
        "northeast": {
          "status": "Warm",
          "note": "Still good swimming at Nilaveli before October rains."
        }
      }
    },
    "OCT": {
      "short": "Okt",
      "fullName": "Oktober",
      "headline": "Inter-monsoon rain across the island",
      "summary": "October brings unpredictable afternoon downpours nearly everywhere, along with huge discounts at boutique villas.",
      "festival": "Deepavali oil-lamp celebrations.",
      "verdicts": {
        "south": {
          "status": "Wet",
          "note": "Sudden afternoon storms pass fast, leaving wet evenings."
        },
        "highlands": {
          "status": "Misty",
          "note": "Pack waterproof jackets and expect cloudy ridge views."
        },
        "cultural": {
          "status": "Showers",
          "note": "Muddy safari tracks; elephants disperse away from tanks."
        },
        "northeast": {
          "status": "Showers",
          "note": "East coast surf wraps up as northeast winds build."
        }
      }
    },
    "NOV": {
      "short": "Nov",
      "fullName": "November",
      "headline": "South coast wakes back up late month",
      "summary": "Everything turns vivid green after October rain. Early beach seekers start heading back to Weligama.",
      "festival": "Il Poya & Bundala migratory birds arrive.",
      "verdicts": {
        "south": {
          "status": "Improving",
          "note": "Waves calm down week by week around Galle and Unawatuna."
        },
        "highlands": {
          "status": "Cool & Green",
          "note": "Waterfalls run full after the rains."
        },
        "cultural": {
          "status": "Mild",
          "note": "Comfortable morning light over Anuradhapura stupas."
        },
        "northeast": {
          "status": "Monsoon",
          "note": "Wettest season on the east coast, so avoid beach plans here."
        }
      }
    },
    "DEC": {
      "short": "Des",
      "fullName": "Desember",
      "headline": "Holiday season down south",
      "summary": "South beaches fill up fast from December 15 onward. Reserve drivers and hill trains well ahead.",
      "festival": "Coastal Christmas · Unduvap Poya.",
      "verdicts": {
        "south": {
          "status": "Sunny",
          "note": "Blue skies down in Mirissa, Weligama and Galle Fort."
        },
        "highlands": {
          "status": "Crisp",
          "note": "Cool morning air up in Ceylon Green Garden and Nuwara Eliya."
        },
        "cultural": {
          "status": "Mild",
          "note": "Short tropical showers still pop up occasionally."
        },
        "northeast": {
          "status": "Wet",
          "note": "Rainy east coast winds continue through Christmas."
        }
      }
    }
  },
  "destinations": {
    "sigiriya": {
      "region": "Segitiga Budaya",
      "tagline": "Benteng batu kuno abad ke-5 dan taman air kerajaan",
      "summary": "Benteng batu kuno abad ke-5 dan taman air kerajaan"
    },
    "ella": {
      "region": "Dataran Tinggi",
      "tagline": "Desa pegunungan, kebun teh hijau & Jembatan Sembilan Lengkung",
      "summary": "Desa pegunungan, kebun teh hijau & Jembatan Sembilan Lengkung"
    },
    "galle": {
      "region": "Pantai Selatan",
      "tagline": "Benteng laut Belanda abad ke-17 & jalanan batu bersejarah",
      "summary": "Benteng laut Belanda abad ke-17 & jalanan batu bersejarah"
    },
    "unawatuna": {
      "region": "Pantai Selatan",
      "tagline": "Teluk pantai berpasir tenang yang dinaungi pohon kelapa",
      "summary": "Teluk pantai berpasir tenang yang dinaungi pohon kelapa"
    },
    "yala": {
      "region": "Safari Satwa",
      "tagline": "Safari macan tutul, beruang madu & suaka alam pesisir",
      "summary": "Safari macan tutul, beruang madu & suaka alam pesisir"
    },
    "kumana": {
      "region": "Safari Satwa",
      "tagline": "Lahan basah laguna & suaka burung air bermigrasi",
      "summary": "Lahan basah laguna & suaka burung air bermigrasi"
    },
    "nuwara-eliya": {
      "region": "Dataran Tinggi",
      "tagline": "Teras perkebunan teh zamrud, udara sejuk & vila kolonial",
      "summary": "Teras perkebunan teh zamrud, udara sejuk & vila kolonial"
    },
    "trinco-jaffna": {
      "region": "Utara & Timur",
      "tagline": "Pelabuhan alami dalam, kuil tebing & warisan pesisir utara",
      "summary": "Pelabuhan alami dalam, kuil tebing & warisan pesisir utara"
    },
    "nilaveli": {
      "region": "Utara & Timur",
      "tagline": "Pantai pasir putih bersih & terumbu karang Pulau Pigeon",
      "summary": "Pantai pasir putih bersih & terumbu karang Pulau Pigeon"
    },
    "kandy": {
      "region": "Segitiga Budaya",
      "tagline": "Ibu kota pegunungan & Kuil Relik Gigi Buddha di tepi danau",
      "summary": "Ibu kota pegunungan & Kuil Relik Gigi Buddha di tepi danau"
    },
    "anuradhapura": {
      "region": "Segitiga Budaya",
      "tagline": "Stupa putih raksasa kuno & pohon suci Sri Maha Bodhi",
      "summary": "Stupa putih raksasa kuno & pohon suci Sri Maha Bodhi"
    },
    "dambulla": {
      "region": "Segitiga Budaya",
      "tagline": "Kuil gua batu emas dengan 153 patung Buddha & mural kuno",
      "summary": "Kuil gua batu emas dengan 153 patung Buddha & mural kuno"
    },
    "horton-plains": {
      "region": "Dataran Tinggi",
      "tagline": "Hutan awan, padang rumput gunung & tebing World’s End",
      "summary": "Hutan awan, padang rumput gunung & tebing World’s End"
    },
    "mirissa": {
      "region": "Pantai Selatan",
      "tagline": "Wisata paus biru, pantai berpalem & Bukit Pohon Kelapa",
      "summary": "Wisata paus biru, pantai berpalem & Bukit Pohon Kelapa"
    },
    "udawalawe": {
      "region": "Safari Satwa",
      "tagline": "Padang sabana luas tempat kawanan gajah liar berkeliaran bebas",
      "summary": "Padang sabana luas tempat kawanan gajah liar berkeliaran bebas"
    },
    "arugam-bay": {
      "region": "Utara & Timur",
      "tagline": "Ombak selancar kelas dunia & teluk matahari terbit di timur",
      "summary": "Ombak selancar kelas dunia & teluk matahari terbit di timur"
    },
    "colombo": {
      "region": "Pantai Selatan",
      "tagline": "Pasar ibu kota yang semarak, museum & tepi laut Galle Face",
      "summary": "Pasar ibu kota yang semarak, museum & tepi laut Galle Face"
    },
    "sri-pada": {
      "region": "Dataran Tinggi",
      "tagline": "Pendakian ziarah malam menuju puncak suci saat matahari terbit",
      "summary": "Pendakian ziarah malam menuju puncak suci saat matahari terbit"
    },
    "pinnawala": {
      "region": "Safari Satwa",
      "tagline": "Suaka pemandian sungai bagi kawanan gajah di Ma Oya",
      "summary": "Suaka pemandian sungai bagi kawanan gajah di Ma Oya"
    },
    "riverston": {
      "region": "Dataran Tinggi",
      "tagline": "Jalur gunung berangin, Mini World’s End & air terjun Sera Ella",
      "summary": "Jalur gunung berangin, Mini World’s End & air terjun Sera Ella"
    },
    "peradeniya": {
      "region": "Segitiga Budaya",
      "tagline": "Kebun raya kerajaan dengan jalan pohon palem & rumah anggrek",
      "summary": "Kebun raya kerajaan dengan jalan pohon palem & rumah anggrek"
    },
    "nonpareil": {
      "region": "Dataran Tinggi",
      "tagline": "Perkebunan teh bersejarah tahun 1880 & punggung bukit berkabut",
      "summary": "Perkebunan teh bersejarah tahun 1880 & punggung bukit berkabut"
    },
    "panadura": {
      "region": "Pantai Selatan",
      "tagline": "Pantai matahari terbenam keemasan, Danau Bolgoda & Kuil Rankoth",
      "summary": "Pantai matahari terbenam keemasan, Danau Bolgoda & Kuil Rankoth"
    },
    "sinharaja": {
      "region": "Safari Satwa",
      "tagline": "Hutan hujan primer warisan UNESCO yang kaya burung endemik",
      "summary": "Hutan hujan primer warisan UNESCO yang kaya burung endemik"
    },
    "kanneliya": {
      "region": "Safari Satwa",
      "tagline": "Jalur hutan berkabut, Air Terjun Anagimale & kolam alami",
      "summary": "Jalur hutan berkabut, Air Terjun Anagimale & kolam alami"
    },
    "matale": {
      "region": "Segitiga Budaya",
      "tagline": "Kuil gua kuno Aluvihara, kebun rempah & Danau Sembuwatta",
      "summary": "Kuil gua kuno Aluvihara, kebun rempah & Danau Sembuwatta"
    },
    "weligama": {
      "region": "Pantai Selatan",
      "tagline": "Ombak selancar ramah pemula, nelayan galah & pulau pribadi",
      "summary": "Ombak selancar ramah pemula, nelayan galah & pulau pribadi"
    },
    "thalpe": {
      "region": "Pantai Selatan",
      "tagline": "Kolam batu karang alami & deretan vila tepi pantai yang tenang",
      "summary": "Kolam batu karang alami & deretan vila tepi pantai yang tenang"
    },
    "kitulgala": {
      "region": "Dataran Tinggi",
      "tagline": "Arung jeram Sungai Kelani, canyoning & ngarai hutan hujan",
      "summary": "Arung jeram Sungai Kelani, canyoning & ngarai hutan hujan"
    },
    "ravana-ella": {
      "region": "Dataran Tinggi",
      "tagline": "Air terjun bertingkat setinggi 25m & gua legenda Rahwana",
      "summary": "Air terjun bertingkat setinggi 25m & gua legenda Rahwana"
    },
    "devon-ella": {
      "region": "Dataran Tinggi",
      "tagline": "Air terjun megah 97m yang dibingkai hamparan kebun teh",
      "summary": "Air terjun megah 97m yang dibingkai hamparan kebun teh"
    },
    "rekawa-turtle": {
      "region": "Pantai Selatan",
      "tagline": "Pantai konservasi peneluran penyu laut malam hari dekat Tangalle",
      "summary": "Pantai konservasi peneluran penyu laut malam hari dekat Tangalle"
    },
    "ambewela": {
      "region": "Dataran Tinggi",
      "tagline": "Padang rumput pegunungan hijau, peternakan susu & udara sejuk",
      "summary": "Padang rumput pegunungan hijau, peternakan susu & udara sejuk"
    },
    "hakgala": {
      "region": "Dataran Tinggi",
      "tagline": "Kebun raya pegunungan tahun 1861 dengan mawar & pakis di kaki Batu Hakgala",
      "summary": "Kebun raya pegunungan tahun 1861 dengan mawar & pakis di kaki Batu Hakgala"
    },
    "hiriketiya": {
      "region": "Pantai Selatan",
      "tagline": "Teluk selancar tapal kuda berhias pohon kelapa & kafe tepi tebing",
      "summary": "Teluk selancar tapal kuda berhias pohon kelapa & kafe tepi tebing"
    }
  }
};
  function merge(t, s) {
    for (var k in s) {
      if (s[k] && typeof s[k] === 'object' && !Array.isArray(s[k]) && t[k] && typeof t[k] === 'object' && !Array.isArray(t[k])) {
        merge(t[k], s[k]);
      } else {
        t[k] = s[k];
      }
    }
  }
  merge(clone, patch);
  window.SERENDIB_LOCALES["id"] = clone;
})();
