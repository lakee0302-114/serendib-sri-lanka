(function () {
  window.SERENDIB_LOCALES = window.SERENDIB_LOCALES || {};
  var base = window.SERENDIB_LOCALES.en;
  if (!base) return;
  var clone = JSON.parse(JSON.stringify(base));
  var patch = {
  "meta": {
    "code": "pl",
    "label": "Polish",
    "native": "Polski",
    "dir": "ltr",
    "pageTitle": "Seylom Travels | Wycieczki po Sri Lance"
  },
  "ui": {
    "brandSub": "Sri Lanka",
    "nav": {
      "atlas": "Miejsca",
      "compass": "Pogoda",
      "itineraries": "Trasy",
      "journal": "Herbata i Sztuka",
      "fieldNotes": "Porady",
      "myRoute": "Moja Trasa",
      "planJourney": "Zaplanuj Podróż",
      "openRouteMobile": "Otwórz Trasę",
      "deskCoord": "COLOMBO 03 · GALLE ROAD",
      "hotels": "Hotele",
      "villas": "Wille",
      "culture": "Kuchnia i Tradycje",
      "backExplorer": "← Powrót do strony głównej",
      "skipToContent": "Przejdź do treści",
      "travelInfo": "Informacje"
    },
    "theme": {
      "toDark": "Tryb nocny",
      "toLight": "Tryb dzienny",
      "darkLabel": "Noc",
      "lightLabel": "Dzień"
    },
    "hero": {
      "coord": "SEYLOM TRAVELS · COLOMBO",
      "titleStart": "Twoja Podróż przez",
      "titleEm": "Sri Lankę.",
      "subtitle": "Prywatni kierowcy-przewodnicy, malownicze pociągi w górach, safari i nadmorskie wille.",
      "ctaPrimary": "Odkryj Miejsca",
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
      "titleStart": "Miejsca na",
      "titleEm": "Sri Lance",
      "subcopy": "Open any destination for drive times, dining notes, and season tips.",
      "filters": {
        "all": "Wszystkie (35)",
        "cultural": "Kultura",
        "highlands": "Góry i Herbata",
        "south": "Południe",
        "wildlife": "Safari",
        "northeast": "Północ i Wschód"
      },
      "dossierBtn": "Zobacz",
      "addStop": "+ Dodaj",
      "savedStop": "✓ Dodano",
      "nightsUnit": "N",
      "showAllBtn": "Pokaż wszystkie ({count})",
      "showLessBtn": "Pokaż mniej",
      "subHint": "Tap any place for photos, travel tips & nearby hotels — or add stops to build your custom route.",
      "searchPlaceholder": "Szukaj miejsca lub regionu...",
      "emptyTitle": "No places matched \"{query}\"",
      "emptySub": "Try another region or reset your filters to view all {count} places.",
      "resetBtn": "Show All Places"
    },
    "compass": {
      "eyebrow": "SEASONS",
      "titleStart": "Najlepszy czas",
      "titleEm": "miesiąc po miesiącu",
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
      "titleStart": "Przykładowe trasy",
      "titleEm": "do dostosowania",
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
      "title": "Zaplanuj podróż po Sri Lance",
      "closeLabel": "Close trip builder",
      "step1Tab": "1. Daty i styl",
      "step2Tab": "2. Miejsca i trasa",
      "step3Tab": "3. Twój plan",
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
      "backBtn": "Wstecz",
      "nextBtn": "Dalej",
      "submitBtn": "Wyślij zapytanie",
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
      "datePlaceholder": "Wybierz datę",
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
      "paceHeading": "Jakie tempo podróży wybierasz?",
      "paceRelaxed": "Spokojne",
      "paceBalanced": "Zrównoważone",
      "paceExplorer": "Intensywne",
      "paceShortRelaxed": "Relaxed pace",
      "paceShortBalanced": "Balanced pace",
      "paceShortExplorer": "Explorer pace",
      "groupHeading": "Kto podróżuje?",
      "groupCouple": "Para",
      "groupFamily": "Rodzina",
      "groupFriends": "Znajomi",
      "groupSolo": "Solo",
      "suggestKicker": "DOPASOWANE DO TWOICH ODPOWIEDZI",
      "suggestDefaultInterests": "Best seasonal highlights",
      "suggestSub": "Swap any stop below, adjust nights, remove places, or tap + in the destination grid to add more.",
      "refreshSuggestBtn": "↻ Odśwież propozycje",
      "addPlacesBtn": "+ Dodaj miejsca",
      "swapWithLabel": "Zamień na:",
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
      "navSignIn": "Zaloguj się",
      "navMyTrips": "Mój profil",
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
      "savedPlacesTab": "Zapisane miejsca",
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
      "privacy": "Polityka prywatności",
      "terms": "Regulamin",
      "cookieText": "This site uses a session cookie for account sign-in only. No advertising or tracking cookies are used.",
      "cookieOk": "Rozumiem"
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
      "titleStart": "Hotele 3-, 4- i 5-gwiazdkowe",
      "titleEm": "blisko każdego miejsca",
      "subHint": "Search by hotel or destination, filter by stars, or check live dates directly on Booking.com & maps.",
      "searchPlaceholder": "Szukaj hotelu lub miejsca...",
      "filterAll": "Wszystkie",
      "filter5": "5-Star Luxury",
      "filter4": "4-Star Boutique",
      "filter3": "3-Star Comfort",
      "allDestinations": "Wszystkie miejsca ({count})",
      "star5": "5-Star",
      "star4": "4-Star",
      "star3": "3-Star",
      "nearPlace": "Blisko {place}",
      "checkBooking": "Sprawdź na Booking.com",
      "showAll": "Pokaż wszystkie hotele ({count})",
      "showLess": "Pokaż mniej",
      "emptyTitle": "No hotels matched your current filter",
      "emptySub": "Try switching star rating, choosing All Destinations, or clearing your search text.",
      "resetBtn": "Reset Hotel Filters",
      "browseNear": "Browse Hotels Near {place}"
    },
    "villas": {
      "eyebrow": "PRIVATE VILLAS BY TIER",
      "titleStart": "Wille Luksusowe, Semi-Luxury i Budżetowe",
      "titleEm": "blisko każdego miejsca",
      "subHint": "Handpicked Sri Lankan villas verified on Booking.com — filter by tier or destination, or check live dates.",
      "searchPlaceholder": "Szukaj willi lub miejsca...",
      "filterAll": "Wszystkie wille",
      "filterLuxury": "Luxury",
      "filterSemi": "Semi-Luxury",
      "filterBudget": "Budget",
      "badgeLuxury": "Luxury Villa",
      "badgeSemi": "Semi-Luxury Villa",
      "badgeBudget": "Budget Villa",
      "showAll": "Pokaż wszystkie wille ({count})",
      "showLess": "Pokaż mniej",
      "emptyTitle": "No villas matched your current filter",
      "emptySub": "Try switching villa tier, choosing All Destinations, or clearing your search text.",
      "resetBtn": "Reset Villa Filters"
    },
    "culture": {
      "eyebrow": "CULINARY & CULTURAL HERITAGE",
      "titleStart": "Autentyczna kuchnia Sri Lanki",
      "titleEm": "i żywe tradycje",
      "subHint": "Signature island dishes, centuries-old crafts, and timeless rituals to taste and witness across Sri Lanka.",
      "filterAll": "Wszystko (25)",
      "filterFood": "Tradycyjne potrawy (12)",
      "filterHeritage": "Dziedzictwo i rzemiosło (13)",
      "foodGroupNum": "01 · CULINARY HERITAGE",
      "foodGroupTitle": "Tradycyjne potrawy Sri Lanki",
      "foodGroupCount": "12 popisowych dań",
      "heritageGroupNum": "02 · ARTS, CRAFTS & RITUALS",
      "heritageGroupTitle": "Żywe dziedzictwo i rzemiosło",
      "heritageGroupCount": "13 żywych tradycji",
      "badgeFood": "Traditional Cuisine",
      "badgeHeritage": "Living Heritage",
      "explorePlace": "Odkryj {place}",
      "items": {
        "dalada-perahera": {
          "description": "Największa święta procesja w Kandy, podczas której rozświetlony słoń świątynny niesie złoty relikwiarz Zęba Buddy wśród pochodni i bębnów."
        },
        "rice-and-curry": {
          "description": "Tradycyjny ryż z glinianego garnka podawany z soczewicą dhal, młodym chlebowcem i świeżym kokosowym sambolem."
        },
        "hoppers": {
          "description": "Chrupiące naleśniki w kształcie miseczki ze sfermentowanej mąki ryżowej i mleka kokosowego z jajkiem."
        },
        "kottu-roti": {
          "description": "Kultowy wieczorny street food: placek roti siekany na gorącej płycie z warzywami, jajkiem lub kurczakiem i curry."
        },
        "lamprais": {
          "description": "Holendersko-burgherski specjał pieczony w liściu bananowca z aromatycznym ryżem i klopsikami."
        },
        "kiribath": {
          "description": "Świąteczny ryż gotowany w gęstym mleku kokosowym, krojony w romby i podawany z ostrą pastą lunumiris."
        },
        "string-hoppers": {
          "description": "Delikatne gniazda makaronu ryżowego gotowane na parze z łagodnym sosem kokosowym kiri hodi."
        },
        "jaffna-crab": {
          "description": "Aromatyczne północne curry z kraba lagunowego z prażonymi przyprawami z Dżafny i tamaryndowcem."
        },
        "curd-treacle-tea": {
          "description": "Gęsty jogurt bawoli w glinianym naczyniu z syropem palmowym kithul, królewskim kokosem i herbatą cejlońską."
        },
        "kandyan-dance": {
          "description": "Wielowiekowy rytualny taniec dworski z gór wykonywany w srebrnych nakryciach głowy Ves przy rytmie bębnów Geta Bera."
        },
        "kolam-masks": {
          "description": "Ręcznie rzeźbione lekkie drewniane maski z Ambalangody malowane naturalnymi pigmentami."
        },
        "beeralu-lace": {
          "description": "Misterna koronka klockowa wyplatana ręcznie na wałku wzdłuż wybrzeża Galle od XVI wieku."
        },
        "ceylon-cinnamon": {
          "description": "Prawdziwy cynamon cejloński ręcznie obierany i zwijany w cienkie złociste laski."
        },
        "dumbara-weaving": {
          "description": "Tradycyjne geometryczne tkactwo ręczne z doliny Dumbara oraz barwny woskowy batik cejloński."
        },
        "pottery-brass": {
          "description": "Czerwona ceramika toczona na kole oraz odlewane mosiężne lampy oliwne z centralnych wyżyn."
        },
        "stilt-fishing": {
          "description": "Słynny połów ryb z drewnianych szczudeł wbitych w płytką rafę o świcie i o zmierzchu."
        },
        "ayurveda-hela": {
          "description": "Ponad 2500 lat lankijskiej medycyny ziołowej, ciepłe zabiegi olejowe shirodhara i kąpiele parowe."
        },
        "watalappan": {
          "description": "Gotowany na parze deser budyniowy z cukrem palmowym kithul, gęstym mlekiem kokosowym, kardamonem, gałką muszkatołową i nerkowcami."
        },
        "konda-kavum": {
          "description": "Świąteczne noworoczne ciastka z prażonej mąki ryżowej i syropu kithul, smażone na złoto w oleju kokosowym."
        },
        "kokis": {
          "description": "Chrupiące złociste rozetki z mąki ryżowej, kurkumy i mleka kokosowego wypiekane przy użyciu mosiężnych foremek."
        },
        "hot-butter-cuttlefish": {
          "description": "Słynny przysmak z Kolombo: chrupiąca mątwa w pikantnym maśle czosnkowo-chili ze smażonymi liśćmi curry."
        },
        "ceylon-gems": {
          "description": "Tradycyjne płukanie żwiru rzecznego i mistrzowski szlif słynnych niebieskich szafirów cejlońskich w Ratnapurze."
        },
        "sandakada-pahana": {
          "description": "Półokrągłe granitowe kamienie księżycowe z Anuradhapury rzeźbione w pasy słoni, lwów, koni, gęsi i płatków lotosu."
        },
        "tea-plucking": {
          "description": "Ręczne zbieranie o świcie dwóch delikatnych listków i pączka na mglistych górskich plantacjach herbaty cejlońskiej."
        },
        "temple-murals": {
          "description": "Sklepienia jaskiń i ściany świątyń w Dambulli i Kandy malowane naturalnymi pigmentami w sceny Dżataka i mandale lotosu."
        }
      },
      "showAllFood": "Pokaż wszystkie tradycyjne potrawy ({count})",
      "showLessFood": "Pokaż mniej potraw",
      "showAllHeritage": "Pokaż wszystkie żywe tradycje ({count})",
      "showLessHeritage": "Pokaż mniej tradycji"
    },
    "stayNotes": {
      "hotel": {
        "beachPool": "Nadmorski hotel ({tier}) z basenem i widokiem na ocean blisko {place}.",
        "beach": "Kameralny hotel ({tier}) tuż przy plaży w pobliżu {place}.",
        "safari": "Przyrodniczy lodge ({tier}) blisko parków safari w {place}.",
        "tea": "Górski hotel ({tier}) wśród pól herbacianych w okolicy {place}.",
        "heritage": "Stylowy hotel historyczny ({tier}) blisko {place}.",
        "water": "Spokojny hotel ({tier}) nad wodą w pobliżu {place}.",
        "city": "Komfortowy hotel miejski ({tier}) w {place}.",
        "pool": "Hotel ({tier}) z basenem i tropikalnym ogrodem blisko {place}.",
        "garden": "Kameralny pobyt ({tier}) w zielonym ogrodzie blisko {place}."
      },
      "villa": {
        "beachPool": "Prywatna willa ({tier}) z basenem blisko wybrzeża {place}.",
        "beach": "Spokojna nadmorska willa ({tier}) blisko plaży {place}.",
        "safari": "Prywatna willa ({tier}) w otoczeniu przyrody blisko {place}.",
        "tea": "Willa ({tier}) z panoramą wzgórz herbacianych {place}.",
        "heritage": "Stylowa willa ({tier}) o tradycyjnej architekturze blisko {place}.",
        "water": "Zaciszna willa ({tier}) nad wodą blisko {place}.",
        "city": "Prywatna willa ({tier}) z ogrodem blisko {place}.",
        "pool": "Tropikalna willa ({tier}) z prywatnym basenem blisko {place}.",
        "garden": "Cicha willa ({tier}) w bujnym ogrodzie blisko {place}."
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
      "short": "sty",
      "fullName": "styczeń",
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
      "short": "lut",
      "fullName": "luty",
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
      "short": "mar",
      "fullName": "marzec",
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
      "short": "kwi",
      "fullName": "kwiecień",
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
      "short": "maj",
      "fullName": "maj",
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
      "short": "cze",
      "fullName": "czerwiec",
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
      "short": "lip",
      "fullName": "lipiec",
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
      "short": "sie",
      "fullName": "sierpień",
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
      "short": "wrz",
      "fullName": "wrzesień",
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
      "short": "paź",
      "fullName": "październik",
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
      "short": "lis",
      "fullName": "listopad",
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
      "short": "gru",
      "fullName": "grudzień",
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
      "region": "Trójkąt Kulturowy",
      "tagline": "Starożytna forteca skalna z V wieku i królewskie ogrody wodne",
      "summary": "Starożytna forteca skalna z V wieku i królewskie ogrody wodne"
    },
    "ella": {
      "region": "Góry i Herbata",
      "tagline": "Górskie miasteczko, wzgórza herbaciane i Most Dziewięciu Łuków",
      "summary": "Górskie miasteczko, wzgórza herbaciane i Most Dziewięciu Łuków"
    },
    "galle": {
      "region": "Południowe Wybrzeże",
      "tagline": " XVII-wieczny holenderski fort morski i brukowane uliczki",
      "summary": " XVII-wieczny holenderski fort morski i brukowane uliczki"
    },
    "unawatuna": {
      "region": "Południowe Wybrzeże",
      "tagline": "Zatoka w kształcie podkowy otoczona palmami i spokojną wodą",
      "summary": "Zatoka w kształcie podkowy otoczona palmami i spokojną wodą"
    },
    "yala": {
      "region": "Dzika Przyroda",
      "tagline": "Lamparty, wargacze i nadmorskie rezerwaty safari",
      "summary": "Lamparty, wargacze i nadmorskie rezerwaty safari"
    },
    "kumana": {
      "region": "Dzika Przyroda",
      "tagline": "Laguny, mokradła i ostoja ptactwa wodnego na wschodzie",
      "summary": "Laguny, mokradła i ostoja ptactwa wodnego na wschodzie"
    },
    "nuwara-eliya": {
      "region": "Góry i Herbata",
      "tagline": "Szmaragdowe tarasy herbaciane, chłodny klimat i kolonialne bungalowy",
      "summary": "Szmaragdowe tarasy herbaciane, chłodny klimat i kolonialne bungalowy"
    },
    "trinco-jaffna": {
      "region": "Północ i Wschód",
      "tagline": "Naturalny głęboki port, świątynia na klifie i kultura północy",
      "summary": "Naturalny głęboki port, świątynia na klifie i kultura północy"
    },
    "nilaveli": {
      "region": "Północ i Wschód",
      "tagline": "Białe piaszczyste plaże i rafa koralowa wyspy Pigeon",
      "summary": "Białe piaszczyste plaże i rafa koralowa wyspy Pigeon"
    },
    "kandy": {
      "region": "Trójkąt Kulturowy",
      "tagline": "Górska stolica kultury i Świątynia Zęba Buddy nad jeziorem",
      "summary": "Górska stolica kultury i Świątynia Zęba Buddy nad jeziorem"
    },
    "anuradhapura": {
      "region": "Trójkąt Kulturowy",
      "tagline": "Monumentalne białe stupy i święte drzewo Sri Maha Bodhi",
      "summary": "Monumentalne białe stupy i święte drzewo Sri Maha Bodhi"
    },
    "dambulla": {
      "region": "Trójkąt Kulturowy",
      "tagline": "Złota świątynia jaskiniowa ze 153 posągami Buddy i freskami",
      "summary": "Złota świątynia jaskiniowa ze 153 posągami Buddy i freskami"
    },
    "horton-plains": {
      "region": "Góry i Herbata",
      "tagline": "Las mglisty, górskie łąki i urwisko Koniec Świata",
      "summary": "Las mglisty, górskie łąki i urwisko Koniec Świata"
    },
    "mirissa": {
      "region": "Południowe Wybrzeże",
      "tagline": "Rejsy na obserwację płetwali błękitnych i wzgórze palm kokosowych",
      "summary": "Rejsy na obserwację płetwali błękitnych i wzgórze palm kokosowych"
    },
    "udawalawe": {
      "region": "Dzika Przyroda",
      "tagline": "Otwarte sawanny słynące ze stad dzikich słoni przez cały rok",
      "summary": "Otwarte sawanny słynące ze stad dzikich słoni przez cały rok"
    },
    "arugam-bay": {
      "region": "Północ i Wschód",
      "tagline": "Słynne fale surfingowe Oceanu Indyjskiego i słoneczne zatoki",
      "summary": "Słynne fale surfingowe Oceanu Indyjskiego i słoneczne zatoki"
    },
    "colombo": {
      "region": "Południowe Wybrzeże",
      "tagline": "Tętniąca życiem stolica, targi, muzea i promenada Galle Face",
      "summary": "Tętniąca życiem stolica, targi, muzea i promenada Galle Face"
    },
    "sri-pada": {
      "region": "Góry i Herbata",
      "tagline": "Nocna pielgrzymka na święty szczyt po niezapomniany wschód słońca",
      "summary": "Nocna pielgrzymka na święty szczyt po niezapomniany wschód słońca"
    },
    "pinnawala": {
      "region": "Dzika Przyroda",
      "tagline": "Rzeczne kąpiele uratowanych stad słoni w Ma Oya",
      "summary": "Rzeczne kąpiele uratowanych stad słoni w Ma Oya"
    },
    "riverston": {
      "region": "Góry i Herbata",
      "tagline": "Wietrzna przełęcz w paśmie Knuckles, Mini World’s End i wodospady",
      "summary": "Wietrzna przełęcz w paśmie Knuckles, Mini World’s End i wodospady"
    },
    "peradeniya": {
      "region": "Trójkąt Kulturowy",
      "tagline": "Królewski ogród botaniczny z alejami palm i domem orchidei",
      "summary": "Królewski ogród botaniczny z alejami palm i domem orchidei"
    },
    "nonpareil": {
      "region": "Góry i Herbata",
      "tagline": "Zabytkowa posiadłość herbaciana z 1880 roku i górskie panoramy",
      "summary": "Zabytkowa posiadłość herbaciana z 1880 roku i górskie panoramy"
    },
    "panadura": {
      "region": "Południowe Wybrzeże",
      "tagline": "Złote zachody słońca nad oceanem, jezioro Bolgoda i świątynia Rankoth",
      "summary": "Złote zachody słońca nad oceanem, jezioro Bolgoda i świątynia Rankoth"
    },
    "sinharaja": {
      "region": "Dzika Przyroda",
      "tagline": "Pierwotny las deszczowy UNESCO pełen endemicznych ptaków",
      "summary": "Pierwotny las deszczowy UNESCO pełen endemicznych ptaków"
    },
    "kanneliya": {
      "region": "Dzika Przyroda",
      "tagline": "Mgliste szlaki dżungli, wodospad Anagimale i naturalne baseny",
      "summary": "Mgliste szlaki dżungli, wodospad Anagimale i naturalne baseny"
    },
    "matale": {
      "region": "Trójkąt Kulturowy",
      "tagline": "Starożytny klasztor skalny Aluvihara, ogrody przypraw i jezioro Sembuwatta",
      "summary": "Starożytny klasztor skalny Aluvihara, ogrody przypraw i jezioro Sembuwatta"
    },
    "weligama": {
      "region": "Południowe Wybrzeże",
      "tagline": "Łagodne fale idealne do nauki surfingu i rybacy na szczudłach",
      "summary": "Łagodne fale idealne do nauki surfingu i rybacy na szczudłach"
    },
    "thalpe": {
      "region": "Południowe Wybrzeże",
      "tagline": "Naturalne baseny w rafie koralowej i kameralne plaże palmowe",
      "summary": "Naturalne baseny w rafie koralowej i kameralne plaże palmowe"
    },
    "kitulgala": {
      "region": "Góry i Herbata",
      "tagline": "Spływy pontonowe po rzece Kelani, kanioning i wąwozy lasu deszczowego",
      "summary": "Spływy pontonowe po rzece Kelani, kanioning i wąwozy lasu deszczowego"
    },
    "ravana-ella": {
      "region": "Góry i Herbata",
      "tagline": "Kaskadowy 25-metrowy wodospad górski owiany legendą o Rawanie",
      "summary": "Kaskadowy 25-metrowy wodospad górski owiany legendą o Rawanie"
    },
    "devon-ella": {
      "region": "Góry i Herbata",
      "tagline": "97-metrowy wodospad pośród zielonych tarasów herbacianych",
      "summary": "97-metrowy wodospad pośród zielonych tarasów herbacianych"
    },
    "rekawa-turtle": {
      "region": "Południowe Wybrzeże",
      "tagline": "Chroniona plaża nocnego lęgu żółwi morskich koło Tangalle",
      "summary": "Chroniona plaża nocnego lęgu żółwi morskich koło Tangalle"
    },
    "ambewela": {
      "region": "Góry i Herbata",
      "tagline": "Zielone górskie pastwiska, farmy mleczne i mgliste grzbiety",
      "summary": "Zielone górskie pastwiska, farmy mleczne i mgliste grzbiety"
    },
    "hakgala": {
      "region": "Góry i Herbata",
      "tagline": "Zabytkowy ogród górski z 1861 roku z różami i paprociami pod skałą Hakgala",
      "summary": "Zabytkowy ogród górski z 1861 roku z różami i paprociami pod skałą Hakgala"
    },
    "hiriketiya": {
      "region": "Południowe Wybrzeże",
      "tagline": "Malownicza zatoka surfingowa otoczona palmami i kawiarniami na klifie",
      "summary": "Malownicza zatoka surfingowa otoczona palmami i kawiarniami na klifie"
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
  window.SERENDIB_LOCALES["pl"] = clone;
})();
