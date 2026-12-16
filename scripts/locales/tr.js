(function () {
  window.SERENDIB_LOCALES = window.SERENDIB_LOCALES || {};
  var base = window.SERENDIB_LOCALES.en;
  if (!base) return;
  var clone = JSON.parse(JSON.stringify(base));
  var patch = {
  "meta": {
    "code": "tr",
    "label": "Turkish",
    "native": "Türkçe",
    "dir": "ltr",
    "pageTitle": "Seylom Travels | Sri Lanka Turları ve Rota Planlayıcı"
  },
  "ui": {
    "brandSub": "Sri Lanka",
    "nav": {
      "atlas": "Yerler",
      "compass": "Hava Durumu",
      "itineraries": "Rotalar",
      "journal": "Çay ve Sanat",
      "fieldNotes": "İpuçları",
      "myRoute": "Rotam",
      "planJourney": "Gezi Planla",
      "openRouteMobile": "Rotamı Gör",
      "deskCoord": "COLOMBO 03 · GALLE ROAD",
      "hotels": "Oteller",
      "villas": "Villalar",
      "culture": "Mutfak ve Gelenekler",
      "backExplorer": "← Ana Sayfaya Dön",
      "skipToContent": "İçeriğe geç",
      "travelInfo": "Seyahat Bilgisi"
    },
    "theme": {
      "toDark": "Gece modu",
      "toLight": "Gündüz modu",
      "darkLabel": "Gece",
      "lightLabel": "Gündüz"
    },
    "hero": {
      "coord": "SEYLOM TRAVELS · COLOMBO",
      "titleStart": "Sri Lanka",
      "titleEm": "Yolculuğunuz.",
      "subtitle": "Özel şoför-rehberler, manzaralı dağ trenleri, vahşi yaşam safarileri ve sahil konaklamaları.",
      "ctaPrimary": "Yerleri Keşfet",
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
      "titleStart": "Keşfedilecek",
      "titleEm": "Yerler",
      "subcopy": "Open any destination for drive times, dining notes, and season tips.",
      "filters": {
        "all": "Tümü (35)",
        "cultural": "Kültürel",
        "highlands": "Yaylalar",
        "south": "Güney Sahili",
        "wildlife": "Vahşi Yaşam",
        "northeast": "Kuzey ve Doğu"
      },
      "dossierBtn": "İncele",
      "addStop": "+ Ekle",
      "savedStop": "✓ Eklendi",
      "nightsUnit": "N",
      "showAllBtn": "Tüm {count} yeri göster",
      "showLessBtn": "Daha az göster",
      "subHint": "Tap any place for photos, travel tips & nearby hotels — or add stops to build your custom route.",
      "searchPlaceholder": "Yer veya bölge ara...",
      "emptyTitle": "No places matched \"{query}\"",
      "emptySub": "Try another region or reset your filters to view all {count} places.",
      "resetBtn": "Show All Places"
    },
    "compass": {
      "eyebrow": "SEASONS",
      "titleStart": "En iyi mevsimler",
      "titleEm": "aylara göre",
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
      "titleStart": "Örnek rotalar",
      "titleEm": "kişiselleştirilebilir",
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
      "title": "Sri Lanka Rotanızı Planlayın",
      "closeLabel": "Close trip builder",
      "step1Tab": "1. Tarih ve Stil",
      "step2Tab": "2. Duraklar ve Rota",
      "step3Tab": "3. Planınız",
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
      "backBtn": "Geri",
      "nextBtn": "Sonraki Adım",
      "submitBtn": "Planımı Gönder",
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
      "datePlaceholder": "Tarih seçin",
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
      "paceHeading": "Nasıl bir seyahat temposu istersiniz?",
      "paceRelaxed": "Rahat",
      "paceBalanced": "Dengeli",
      "paceExplorer": "Keşif Odaklı",
      "paceShortRelaxed": "Relaxed pace",
      "paceShortBalanced": "Balanced pace",
      "paceShortExplorer": "Explorer pace",
      "groupHeading": "Kimler seyahat ediyor?",
      "groupCouple": "Çift",
      "groupFamily": "Aile",
      "groupFriends": "Arkadaşlar",
      "groupSolo": "Yalnız",
      "suggestKicker": "YANITLARINIZA ÖZEL ÖNERİ",
      "suggestDefaultInterests": "Best seasonal highlights",
      "suggestSub": "Swap any stop below, adjust nights, remove places, or tap + in the destination grid to add more.",
      "refreshSuggestBtn": "↻ Önerileri Yenile",
      "addPlacesBtn": "+ Durak Ekle",
      "swapWithLabel": "Bununla değiştir:",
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
      "navSignIn": "Giriş Yap",
      "navMyTrips": "Profilim",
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
      "savedPlacesTab": "Kaydedilen Yerler",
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
      "privacy": "Gizlilik Politikası",
      "terms": "Kullanım Koşulları",
      "cookieText": "This site uses a session cookie for account sign-in only. No advertising or tracking cookies are used.",
      "cookieOk": "Tamam"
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
      "titleStart": "3, 4 ve 5 Yıldızlı Oteller",
      "titleEm": "her durağın yakınında",
      "subHint": "Search by hotel or destination, filter by stars, or check live dates directly on Booking.com & maps.",
      "searchPlaceholder": "Otel veya yer ara...",
      "filterAll": "Tüm Oteller",
      "filter5": "5-Star Luxury",
      "filter4": "4-Star Boutique",
      "filter3": "3-Star Comfort",
      "allDestinations": "Tüm Bölgeler ({count})",
      "star5": "5-Star",
      "star4": "4-Star",
      "star3": "3-Star",
      "nearPlace": "{place} yakınında",
      "checkBooking": "Booking.com’da İncele",
      "showAll": "Tüm {count} Oteli Göster",
      "showLess": "Daha Az Göster",
      "emptyTitle": "No hotels matched your current filter",
      "emptySub": "Try switching star rating, choosing All Destinations, or clearing your search text.",
      "resetBtn": "Reset Hotel Filters",
      "browseNear": "Browse Hotels Near {place}"
    },
    "villas": {
      "eyebrow": "PRIVATE VILLAS BY TIER",
      "titleStart": "Lüks, Yarı Lüks ve Ekonomik Villalar",
      "titleEm": "her durağın yakınında",
      "subHint": "Handpicked Sri Lankan villas verified on Booking.com — filter by tier or destination, or check live dates.",
      "searchPlaceholder": "Villa veya yer ara...",
      "filterAll": "Tüm Villalar",
      "filterLuxury": "Luxury",
      "filterSemi": "Semi-Luxury",
      "filterBudget": "Budget",
      "badgeLuxury": "Luxury Villa",
      "badgeSemi": "Semi-Luxury Villa",
      "badgeBudget": "Budget Villa",
      "showAll": "Tüm {count} Villayı Göster",
      "showLess": "Daha Az Göster",
      "emptyTitle": "No villas matched your current filter",
      "emptySub": "Try switching villa tier, choosing All Destinations, or clearing your search text.",
      "resetBtn": "Reset Villa Filters"
    },
    "culture": {
      "eyebrow": "CULINARY & CULTURAL HERITAGE",
      "titleStart": "Otantik Sri Lanka Lezzetleri",
      "titleEm": "ve Yaşayan Gelenekler",
      "subHint": "Signature island dishes, centuries-old crafts, and timeless rituals to taste and witness across Sri Lanka.",
      "filterAll": "Tümü (25)",
      "filterFood": "Geleneksel Yemekler (12)",
      "filterHeritage": "Miras ve El Sanatları (13)",
      "foodGroupNum": "01 · CULINARY HERITAGE",
      "foodGroupTitle": "Geleneksel Sri Lanka Yemekleri",
      "foodGroupCount": "12 Özgün Lezzet",
      "heritageGroupNum": "02 · ARTS, CRAFTS & RITUALS",
      "heritageGroupTitle": "Yaşayan Kültür ve El Sanatları",
      "heritageGroupCount": "13 Yaşayan Gelenek",
      "badgeFood": "Traditional Cuisine",
      "badgeHeritage": "Living Heritage",
      "explorePlace": "{place} bölgesini keşfet",
      "items": {
        "dalada-perahera": {
          "description": "Kandy’de ışıklarla süslenmiş tapınak filinin meşaleler ve geleneksel davullar eşliğinde altın Kutsal Diş Emaneti muhafazasını taşıdığı görkemli geçit töreni."
        },
        "rice-and-curry": {
          "description": "Toprak güveçte pişmiş pilav, mercimek dhal, genç jak meyvesi köri ve taze hindistancevizi sambolü."
        },
        "hoppers": {
          "description": "Fermente pirinç unu ve hindistancevizi sütünden yapılan kâse şeklinde çıtır krep ve yumurtalı hopper."
        },
        "kottu-roti": {
          "description": "Sıcak sac üzerinde roti ekmeği, sebze, yumurta veya tavuk ve köri sosunun ritmikçe kıyılmasıyla yapılan sokak lezzeti."
        },
        "lamprais": {
          "description": "Muz yaprağına sarılarak fırınlanan Hollanda-Burgher mirası baharatlı pilav ve köfte paketi."
        },
        "kiribath": {
          "description": "Yoğun hindistancevizi sütüyle pişirilip baklava dilimi kesilen törensel sütlü pilav ve acılı lunumiris."
        },
        "string-hoppers": {
          "description": "Buharda pişmiş ince pirinç eriştesi yuvaları, zerdeçallı hindistancevizi sosu (kiri hodi) ile."
        },
        "jaffna-crab": {
          "description": "Kavrulmuş Jaffna baharatları, moringa yaprakları ve demirhindi ile pişirilen acılı lagün yengeci körisi."
        },
        "curd-treacle-tea": {
          "description": "Toprak kapta manda yoğurdu, kithul palmiye pekmezi, kral hindistancevizi ve yüksek rakım Seylan çayı."
        },
        "kandyan-dance": {
          "description": "Gümüş Ves başlıkları ve güçlü Geta Bera davulları eşliğinde icra edilen yüzyıllık kutsal Kandy saray dansı."
        },
        "kolam-masks": {
          "description": "Ambalangoda’da hafif kaduru ağacından elde oyulup doğal boyalarla renklendirilen geleneksel maskeler."
        },
        "beeralu-lace": {
          "description": "16. yüzyıldan beri Galle sahilinde silindirik yastık üzerinde tahta bobinlerle elde örülen zarif dantel."
        },
        "ceylon-cinnamon": {
          "description": "Güney bahçelerinde genç sürgünlerden elde soyulup ince altın çubuklar halinde sarılan gerçek Seylan tarçını."
        },
        "dumbara-weaving": {
          "description": "Dumbara Vadisi’nin UNESCO tescilli el tezgâhı dokumaları ve canlı balmumu Seylan batik sanatı."
        },
        "pottery-brass": {
          "description": "Çarkta şekillendirilen kırmızı toprak çömlekler ve yayla ustalarının döküm pirinç kandilleri."
        },
        "stilt-fishing": {
          "description": "Gün doğumu ve batımında sığ mercan sularına dikilen tahta sırıklar üzerinde yapılan geleneksel balıkçılık."
        },
        "ayurveda-hela": {
          "description": "2.500 yılı aşkın Sri Lanka bitkisel şifa geleneği, ılık yağlı shirodhara terapisi ve buhar banyoları."
        },
        "watalappan": {
          "description": "Koyu kithul palmiye şekeri, yoğun Hindistan cevizi sütü, kakule, muskat ve kavrulmuş kaju ile buharda pişirilen geleneksel tatlı."
        },
        "konda-kavum": {
          "description": "Kavrulmuş pirinç unu ve ılık kithul pekmeziyle hazırlanan, Hindistan cevizi yağında kızartılan geleneksel Yeni Yıl kekleri."
        },
        "kokis": {
          "description": "Pirinç unu, zerdeçal ve Hindistan cevizi sütlü hamurun pirinç kalıplarla altın renginde kızartıldığı çıtır çiçek kurabiyeler."
        },
        "hot-butter-cuttlefish": {
          "description": "Kolombo’nun sevilen kıyı lezzeti: baharatlı sarımsaklı-biberli tereyağı ve köri yapraklarıyla harmanlanan çıtır mürekkep balığı."
        },
        "ceylon-gems": {
          "description": "Mücevherler Şehri Ratnapura’da nehir çakıllarından değerli taş eleme ve dünyaca ünlü Seylan mavi safirlerini işleme sanatı."
        },
        "sandakada-pahana": {
          "description": "Anuradhapura tapınak girişlerinde fil, aslan, at, kutsal kaz ve nilüfer motifleriyle oyulmuş yarım daire granit ay taşları."
        },
        "tea-plucking": {
          "description": "Sisli yayla bahçelerinde şafak vakti iki körpe yaprak ve bir tomurcuğun elle toplanmasıyla başlayan Seylan çayı geleneği."
        },
        "temple-murals": {
          "description": "Dambulla ve Kandy’de doğal toprak ve mineral boyalarla mağara tavanlarına işlenen Jataka öyküleri ve nilüfer duvar resimleri."
        }
      },
      "showAllFood": "{count} Geleneksel Yemeğin Tümünü Göster",
      "showLessFood": "Daha Az Yemek Göster",
      "showAllHeritage": "{count} Yaşayan Geleneğin Tümünü Göster",
      "showLessHeritage": "Daha Az Gelenek Göster"
    },
    "stayNotes": {
      "hotel": {
        "beachPool": "{place} sahiline yakın, havuzlu ve okyanus manzaralı {tier} otel.",
        "beach": "{place} plajına birkaç adım mesafede keyifli {tier} sahil oteli.",
        "safari": "{place} vahşi yaşam ve doğa alanlarına yakın {tier} safari tesisi.",
        "tea": "{place} çay bahçeleri ve dağ manzaralarıyla çevrili {tier} otel.",
        "heritage": "{place} yakınında tarihi ve özgün mimariye sahip {tier} otel.",
        "water": "{place} yakınında göl ve su bahçesi manzaralı huzurlu {tier} otel.",
        "city": "{place} merkezinde modern konfor sunan {tier} şehir oteli.",
        "pool": "{place} yakınında tropikal bahçe ve yüzme havuzlu {tier} otel.",
        "garden": "{place} yakınında yemyeşil bahçe içinde sakin {tier} konaklama."
      },
      "villa": {
        "beachPool": "{place} kıyısına yakın özel havuzlu {tier}.",
        "beach": "{place} deniz kıyısına yakın sakin özel {tier}.",
        "safari": "{place} doğası içinde huzurlu özel {tier}.",
        "tea": "{place} çay tepeleri ve vadi manzaralı özel {tier}.",
        "heritage": "{place} yakınında geleneksel mimarili şık özel {tier}.",
        "water": "{place} yakınında su kıyısında dingin özel {tier}.",
        "city": "{place} yakınında özel bahçeli konforlu {tier}.",
        "pool": "{place} yakınında özel yüzme havuzlu tropikal {tier}.",
        "garden": "{place} yemyeşil bahçeler içinde huzurlu özel {tier}."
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
      "short": "Oca",
      "fullName": "Ocak",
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
      "short": "Şub",
      "fullName": "Şubat",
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
      "fullName": "Mart",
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
      "short": "Nis",
      "fullName": "Nisan",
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
      "short": "May",
      "fullName": "Mayıs",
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
      "short": "Haz",
      "fullName": "Haziran",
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
      "short": "Tem",
      "fullName": "Temmuz",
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
      "short": "Ağu",
      "fullName": "Ağustos",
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
      "short": "Eyl",
      "fullName": "Eylül",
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
      "short": "Eki",
      "fullName": "Ekim",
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
      "short": "Kas",
      "fullName": "Kasım",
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
      "short": "Ara",
      "fullName": "Aralık",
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
      "region": "Kültür Üçgeni",
      "tagline": "5. yüzyıldan kalma antik kaya kalesi ve kraliyet su bahçeleri",
      "summary": "5. yüzyıldan kalma antik kaya kalesi ve kraliyet su bahçeleri"
    },
    "ella": {
      "region": "Yaylalar ve Çay",
      "tagline": "Dağ kasabası, yemyeşil çay tepeleri ve Dokuz Kemerli Köprü",
      "summary": "Dağ kasabası, yemyeşil çay tepeleri ve Dokuz Kemerli Köprü"
    },
    "galle": {
      "region": "Güney Sahili",
      "tagline": "1600’lerden kalma Hollanda deniz kalesi ve Arnavut kaldırımlı sokaklar",
      "summary": "1600’lerden kalma Hollanda deniz kalesi ve Arnavut kaldırımlı sokaklar"
    },
    "unawatuna": {
      "region": "Güney Sahili",
      "tagline": "Palmiyelerle çevrili sakin yüzme koyu ve altın kumsal",
      "summary": "Palmiyelerle çevrili sakin yüzme koyu ve altın kumsal"
    },
    "yala": {
      "region": "Vahşi Yaşam",
      "tagline": "Leoparlar, tembel ayılar ve kıyı safarisi milli parkı",
      "summary": "Leoparlar, tembel ayılar ve kıyı safarisi milli parkı"
    },
    "kumana": {
      "region": "Vahşi Yaşam",
      "tagline": "Lagün sulak alanları ve zengin göçmen su kuşları cenneti",
      "summary": "Lagün sulak alanları ve zengin göçmen su kuşları cenneti"
    },
    "nuwara-eliya": {
      "region": "Yaylalar ve Çay",
      "tagline": "Zümrüt çay terasları, serin yayla havası ve tarihi bungalovlar",
      "summary": "Zümrüt çay terasları, serin yayla havası ve tarihi bungalovlar"
    },
    "trinco-jaffna": {
      "region": "Kuzey ve Doğu",
      "tagline": "Doğal derin liman, uçurum tapınağı ve kuzey kültürü",
      "summary": "Doğal derin liman, uçurum tapınağı ve kuzey kültürü"
    },
    "nilaveli": {
      "region": "Kuzey ve Doğu",
      "tagline": "Beyaz kumlu koylar ve Güvercin Adası mercan resifi",
      "summary": "Beyaz kumlu koylar ve Güvercin Adası mercan resifi"
    },
    "kandy": {
      "region": "Kültür Üçgeni",
      "tagline": "Yayla başkenti ve göl kıyısındaki Kutsal Diş Tapınağı",
      "summary": "Yayla başkenti ve göl kıyısındaki Kutsal Diş Tapınağı"
    },
    "anuradhapura": {
      "region": "Kültür Üçgeni",
      "tagline": "Anıtsal beyaz stupalar ve kutsal Sri Maha Bodhi ağacı",
      "summary": "Anıtsal beyaz stupalar ve kutsal Sri Maha Bodhi ağacı"
    },
    "dambulla": {
      "region": "Kültür Üçgeni",
      "tagline": "153 Buda heykeli ve duvar resimlerine sahip kaya mağara tapınağı",
      "summary": "153 Buda heykeli ve duvar resimlerine sahip kaya mağara tapınağı"
    },
    "horton-plains": {
      "region": "Yaylalar ve Çay",
      "tagline": "Bulut ormanı, yayla çayırları ve Dünyanın Sonu uçurumu",
      "summary": "Bulut ormanı, yayla çayırları ve Dünyanın Sonu uçurumu"
    },
    "mirissa": {
      "region": "Güney Sahili",
      "tagline": "Mavi balina gözlem turları ve palmiyeli sahil tepesi",
      "summary": "Mavi balina gözlem turları ve palmiyeli sahil tepesi"
    },
    "udawalawe": {
      "region": "Vahşi Yaşam",
      "tagline": "Yıl boyu özgürce dolaşan vahşi fil sürüleriyle ünlü çayırlar",
      "summary": "Yıl boyu özgürce dolaşan vahşi fil sürüleriyle ünlü çayırlar"
    },
    "arugam-bay": {
      "region": "Kuzey ve Doğu",
      "tagline": "Hint Okyanusu sörf dalgaları ve gün doğumu koyları",
      "summary": "Hint Okyanusu sörf dalgaları ve gün doğumu koyları"
    },
    "colombo": {
      "region": "Güney Sahili",
      "tagline": "Canlı başkent pazarları, müzeler ve Galle Face sahili",
      "summary": "Canlı başkent pazarları, müzeler ve Galle Face sahili"
    },
    "sri-pada": {
      "region": "Yaylalar ve Çay",
      "tagline": "Gün doğumunu izlemek için kutsal dağ zirvesine gece yürüyüşü",
      "summary": "Gün doğumunu izlemek için kutsal dağ zirvesine gece yürüyüşü"
    },
    "pinnawala": {
      "region": "Vahşi Yaşam",
      "tagline": "Kurtarılmış fillerin nehirde yıkandığı doğal sığınak",
      "summary": "Kurtarılmış fillerin nehirde yıkandığı doğal sığınak"
    },
    "riverston": {
      "region": "Yaylalar ve Çay",
      "tagline": "Rüzgârlı dağ geçidi, Mini World’s End ve Sera Ella şelalesi",
      "summary": "Rüzgârlı dağ geçidi, Mini World’s End ve Sera Ella şelalesi"
    },
    "peradeniya": {
      "region": "Kültür Üçgeni",
      "tagline": "Palmiye bulvarları ve orkide eviyle ünlü kraliyet botanik bahçesi",
      "summary": "Palmiye bulvarları ve orkide eviyle ünlü kraliyet botanik bahçesi"
    },
    "nonpareil": {
      "region": "Yaylalar ve Çay",
      "tagline": "1880’den kalma tarihi çay malikânesi ve sisli dağ sırtları",
      "summary": "1880’den kalma tarihi çay malikânesi ve sisli dağ sırtları"
    },
    "panadura": {
      "region": "Güney Sahili",
      "tagline": "Altın gün batımı sahili, Bolgoda Gölü ve Rankoth Viharaya",
      "summary": "Altın gün batımı sahili, Bolgoda Gölü ve Rankoth Viharaya"
    },
    "sinharaja": {
      "region": "Vahşi Yaşam",
      "tagline": "Endemik kuşlarla dolu UNESCO korumalı yağmur ormanı",
      "summary": "Endemik kuşlarla dolu UNESCO korumalı yağmur ormanı"
    },
    "kanneliya": {
      "region": "Vahşi Yaşam",
      "tagline": "Sisli orman patikaları, Anagimale Şelalesi ve doğal havuzlar",
      "summary": "Sisli orman patikaları, Anagimale Şelalesi ve doğal havuzlar"
    },
    "matale": {
      "region": "Kültür Üçgeni",
      "tagline": "Tarihi Aluvihara mağara tapınağı, baharat bahçeleri ve Sembuwatta Gölü",
      "summary": "Tarihi Aluvihara mağara tapınağı, baharat bahçeleri ve Sembuwatta Gölü"
    },
    "weligama": {
      "region": "Güney Sahili",
      "tagline": "Başlangıç seviyesine uygun sörf koyu ve sırık balıkçıları",
      "summary": "Başlangıç seviyesine uygun sörf koyu ve sırık balıkçıları"
    },
    "thalpe": {
      "region": "Güney Sahili",
      "tagline": "Doğal mercan kaya havuzları ve palmiyeli butik sahil",
      "summary": "Doğal mercan kaya havuzları ve palmiyeli butik sahil"
    },
    "kitulgala": {
      "region": "Yaylalar ve Çay",
      "tagline": "Kelani Nehri’nde rafting, kanyoning ve yağmur ormanı vadileri",
      "summary": "Kelani Nehri’nde rafting, kanyoning ve yağmur ormanı vadileri"
    },
    "ravana-ella": {
      "region": "Yaylalar ve Çay",
      "tagline": "Efsanelere konu olan 25 metrelik katmanlı dağ şelalesi",
      "summary": "Efsanelere konu olan 25 metrelik katmanlı dağ şelalesi"
    },
    "devon-ella": {
      "region": "Yaylalar ve Çay",
      "tagline": "Çay terasları arasından dökülen 97 metrelik görkemli şelale",
      "summary": "Çay terasları arasından dökülen 97 metrelik görkemli şelale"
    },
    "rekawa-turtle": {
      "region": "Güney Sahili",
      "tagline": "Tangalle yakınlarında koruma altındaki gece deniz kaplumbağası sahili",
      "summary": "Tangalle yakınlarında koruma altındaki gece deniz kaplumbağası sahili"
    },
    "ambewela": {
      "region": "Yaylalar ve Çay",
      "tagline": "Yemyeşil yayla meraları, süt çiftlikleri ve serin tepeler",
      "summary": "Yemyeşil yayla meraları, süt çiftlikleri ve serin tepeler"
    },
    "hakgala": {
      "region": "Yaylalar ve Çay",
      "tagline": "Hakgala Kayası eteklerinde güller ve eğrelti otlarıyla dolu 1861 bahçesi",
      "summary": "Hakgala Kayası eteklerinde güller ve eğrelti otlarıyla dolu 1861 bahçesi"
    },
    "hiriketiya": {
      "region": "Güney Sahili",
      "tagline": "At nalı biçimli sörf koyu, hindistancevizi ağaçları ve sahil kafeleri",
      "summary": "At nalı biçimli sörf koyu, hindistancevizi ağaçları ve sahil kafeleri"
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
  window.SERENDIB_LOCALES["tr"] = clone;
})();
