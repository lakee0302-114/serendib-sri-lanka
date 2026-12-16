(function () {
  window.SERENDIB_LOCALES = window.SERENDIB_LOCALES || {};
  var base = window.SERENDIB_LOCALES.en;
  if (!base) return;
  var clone = JSON.parse(JSON.stringify(base));
  var patch = {
  "meta": {
    "code": "sv",
    "label": "Swedish",
    "native": "Svenska",
    "dir": "ltr",
    "pageTitle": "Seylom Travels | Privata Resor på Sri Lanka"
  },
  "ui": {
    "brandSub": "Sri Lanka",
    "nav": {
      "atlas": "Platser",
      "compass": "Väder",
      "itineraries": "Rutter",
      "journal": "Te & Konst",
      "fieldNotes": "Tips",
      "myRoute": "Min Rutt",
      "planJourney": "Planera Resa",
      "openRouteMobile": "Visa Min Rutt",
      "deskCoord": "COLOMBO 03 · GALLE ROAD",
      "hotels": "Hotell",
      "villas": "Villor",
      "culture": "Mat & Traditioner",
      "backExplorer": "← Tillbaka till startsidan",
      "skipToContent": "Hoppa till innehåll",
      "travelInfo": "Reseinfo"
    },
    "theme": {
      "toDark": "Nattläge",
      "toLight": "Dagläge",
      "darkLabel": "Natt",
      "lightLabel": "Dag"
    },
    "hero": {
      "coord": "SEYLOM TRAVELS · COLOMBO",
      "titleStart": "Din Resa Genom",
      "titleEm": "Sri Lanka.",
      "subtitle": "Privata chaufför-guider, natursköna bergståg, safari och strandboenden över hela ön.",
      "ctaPrimary": "Utforska Platser",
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
      "titleStart": "Utvalda platser",
      "titleEm": "på Sri Lanka",
      "subcopy": "Open any destination for drive times, dining notes, and season tips.",
      "filters": {
        "all": "Alla (35)",
        "cultural": "Kultur",
        "highlands": "Höglandet",
        "south": "Sydkusten",
        "wildlife": "Safari",
        "northeast": "Nord & Öst"
      },
      "dossierBtn": "Visa",
      "addStop": "+ Lägg till",
      "savedStop": "✓ Tillagd",
      "nightsUnit": "N",
      "showAllBtn": "Visa alla {count} platser",
      "showLessBtn": "Visa färre",
      "subHint": "Tap any place for photos, travel tips & nearby hotels — or add stops to build your custom route.",
      "searchPlaceholder": "Sök plats eller region...",
      "emptyTitle": "No places matched \"{query}\"",
      "emptySub": "Try another region or reset your filters to view all {count} places.",
      "resetBtn": "Show All Places"
    },
    "compass": {
      "eyebrow": "SEASONS",
      "titleStart": "Bästa säsong",
      "titleEm": "månad för månad",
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
      "titleStart": "Exempelresor",
      "titleEm": "att anpassa",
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
      "title": "Planera din resa till Sri Lanka",
      "closeLabel": "Close trip builder",
      "step1Tab": "1. Datum & Stil",
      "step2Tab": "2. Platser & Rutt",
      "step3Tab": "3. Din plan",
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
      "backBtn": "Tillbaka",
      "nextBtn": "Nästa steg",
      "submitBtn": "Skicka förfrågan",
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
      "datePlaceholder": "Välj datum",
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
      "paceHeading": "Vilket restempo föredrar du?",
      "paceRelaxed": "Lugnt",
      "paceBalanced": "Balanserat",
      "paceExplorer": "Upptäckare",
      "paceShortRelaxed": "Relaxed pace",
      "paceShortBalanced": "Balanced pace",
      "paceShortExplorer": "Explorer pace",
      "groupHeading": "Vem reser?",
      "groupCouple": "Par",
      "groupFamily": "Familj",
      "groupFriends": "Vänner",
      "groupSolo": "Solo",
      "suggestKicker": "ANPASSAT EFTER DINA SVAR",
      "suggestDefaultInterests": "Best seasonal highlights",
      "suggestSub": "Swap any stop below, adjust nights, remove places, or tap + in the destination grid to add more.",
      "refreshSuggestBtn": "↻ Uppdatera förslag",
      "addPlacesBtn": "+ Lägg till platser",
      "swapWithLabel": "Byt mot:",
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
      "navSignIn": "Logga in",
      "navMyTrips": "Min profil",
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
      "savedPlacesTab": "Sparade platser",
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
      "privacy": "Integritetspolicy",
      "terms": "Villkor",
      "cookieText": "This site uses a session cookie for account sign-in only. No advertising or tracking cookies are used.",
      "cookieOk": "OK"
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
      "titleStart": "3-, 4- och 5-stjärniga hotell",
      "titleEm": "nära varje resmål",
      "subHint": "Search by hotel or destination, filter by stars, or check live dates directly on Booking.com & maps.",
      "searchPlaceholder": "Sök hotell eller plats...",
      "filterAll": "Alla hotell",
      "filter5": "5-Star Luxury",
      "filter4": "4-Star Boutique",
      "filter3": "3-Star Comfort",
      "allDestinations": "Alla resmål ({count})",
      "star5": "5-Star",
      "star4": "4-Star",
      "star3": "3-Star",
      "nearPlace": "Nära {place}",
      "checkBooking": "Se på Booking.com",
      "showAll": "Visa alla {count} hotell",
      "showLess": "Visa färre",
      "emptyTitle": "No hotels matched your current filter",
      "emptySub": "Try switching star rating, choosing All Destinations, or clearing your search text.",
      "resetBtn": "Reset Hotel Filters",
      "browseNear": "Browse Hotels Near {place}"
    },
    "villas": {
      "eyebrow": "PRIVATE VILLAS BY TIER",
      "titleStart": "Lyx-, Semi-Lyx- & Budgetvillor",
      "titleEm": "nära varje resmål",
      "subHint": "Handpicked Sri Lankan villas verified on Booking.com — filter by tier or destination, or check live dates.",
      "searchPlaceholder": "Sök villa eller plats...",
      "filterAll": "Alla villor",
      "filterLuxury": "Luxury",
      "filterSemi": "Semi-Luxury",
      "filterBudget": "Budget",
      "badgeLuxury": "Luxury Villa",
      "badgeSemi": "Semi-Luxury Villa",
      "badgeBudget": "Budget Villa",
      "showAll": "Visa alla {count} villor",
      "showLess": "Visa färre",
      "emptyTitle": "No villas matched your current filter",
      "emptySub": "Try switching villa tier, choosing All Destinations, or clearing your search text.",
      "resetBtn": "Reset Villa Filters"
    },
    "culture": {
      "eyebrow": "CULINARY & CULTURAL HERITAGE",
      "titleStart": "Autentisk lankesisk mat",
      "titleEm": "& levande traditioner",
      "subHint": "Signature island dishes, centuries-old crafts, and timeless rituals to taste and witness across Sri Lanka.",
      "filterAll": "Alla (25)",
      "filterFood": "Traditionell mat (12)",
      "filterHeritage": "Kulturarv & hantverk (13)",
      "foodGroupNum": "01 · CULINARY HERITAGE",
      "foodGroupTitle": "Traditionella rätter från Sri Lanka",
      "foodGroupCount": "12 signaturrätter",
      "heritageGroupNum": "02 · ARTS, CRAFTS & RITUALS",
      "heritageGroupTitle": "Levande kulturarv & hantverk",
      "heritageGroupCount": "13 levande traditioner",
      "badgeFood": "Traditional Cuisine",
      "badgeHeritage": "Living Heritage",
      "explorePlace": "Utforska {place}",
      "items": {
        "dalada-perahera": {
          "description": "Sri Lankas mest storslagna heliga procession i Kandy där den upplysta tempelelefanten bär det gyllene tandrelikskrinet bland fackelbärare och trummor."
        },
        "rice-and-curry": {
          "description": "Ångande rött eller traditionellt ris ur lergryta med linsdhal, ung jackfrukt och färsk kokossambol."
        },
        "hoppers": {
          "description": "Krispiga skålformade pannkakor av fermenterat rismjöl och kokosmjölk med mjukt ägg och seeni sambol."
        },
        "kottu-roti": {
          "description": "Öns mest älskade streetfood: rotibröd som hackas rytmiskt på het häll med grönsaker, ägg, kyckling och curry."
        },
        "lamprais": {
          "description": "Holländsk-burghersk festrätt bakad i bananblad med buljongkokt ris, frikadeller och aubergine."
        },
        "kiribath": {
          "description": "Festligt ris kokt i krämig kokosmjölk, skuret i rutor och serverat med het chili- och lökpasta."
        },
        "string-hoppers": {
          "description": "Skira ångade risnudelnystan serverade med mild gurkmejdoftande kokosmjölkssås (kiri hodi)."
        },
        "jaffna-crab": {
          "description": "Eldig nordlig lagunkrabbcurry sjuden med rostade Jaffna-kryddor, moringablad och tamarind."
        },
        "curd-treacle-tea": {
          "description": "Krämig buffelyoghurt i lerkruka med kithul-palmsirap, kungskokosnöt och höglandsodlat Ceylonte."
        },
        "kandyan-dance": {
          "description": "Sekelgammal ceremoniell höglandsdans med silverprydda Ves-huvudbonader och kraftfulla Geta Bera-trummor."
        },
        "kolam-masks": {
          "description": "Handsnidna lätta trämasker från Ambalangoda målade med naturliga mineralpigment."
        },
        "beeralu-lace": {
          "description": "Fin knypplad spets handvävd med träpinnar på kudde längs Galles kust sedan 1500-talet."
        },
        "ceylon-cinnamon": {
          "description": "Äkta Ceylonkanel som skalas för hand och rullas till tunna gyllene stänger på sydliga gårdar."
        },
        "dumbara-weaving": {
          "description": "UNESCO-uppmärksammad geometrisk handvävnad från Dumbaradalen samt färgrik vaxbatik."
        },
        "pottery-brass": {
          "description": "Drejade röda lerkärl och gjutna oljelampor i mässing från det centrala höglandet."
        },
        "stilt-fishing": {
          "description": "Ikoniskt kustfiske där fiskare balanserar på trästyltor i bränningarna i gryning och skymning."
        },
        "ayurveda-hela": {
          "description": "Över 2 500 år av lankesisk örtmedicin, varma shirodhara-oljebehandlingar och örtångbad."
        },
        "watalappan": {
          "description": "Ångad kokospudding smaksatt med mörkt kithul-palmsocker, grön kardemumma, muskot och rostade cashewnötter."
        },
        "konda-kavum": {
          "description": "Festliga nyårskakor av rostat rismjöl och varm kithulsirap som friteras gyllene i kokosolja."
        },
        "kokis": {
          "description": "Krispiga gyllene blomformade flarn av rismjöl, gurkmeja och kokosmjölk gräddade med traditionella mässingsjärn."
        },
        "hot-butter-cuttlefish": {
          "description": "Colombos älskade kustspecialitet: krispigt friterad bläckfisk slungad i kryddigt vitlöks- och chilismör med curryblad."
        },
        "ceylon-gems": {
          "description": "Traditionell ädelstensvaskning i flodgrus och mästerlig slipning av världsberömda blå Ceylonsafirer i Ratnapura."
        },
        "sandakada-pahana": {
          "description": "Halvcirkelformade månstenar i granit från Anuradhapura huggna med band av elefanter, lejon, hästar, gäss och lotusblad."
        },
        "tea-plucking": {
          "description": "Handplockning i gryningen av två späda blad och en knopp i dimhöljda höglandsträdgårdar för äkta Ceylonte."
        },
        "temple-murals": {
          "description": "Heliga grottak och tempelväggar i Dambulla och Kandy målade med naturliga mineralpigment och lotusmandalor."
        }
      },
      "showAllFood": "Visa alla {count} traditionella rätter",
      "showLessFood": "Visa färre rätter",
      "showAllHeritage": "Visa alla {count} levande traditioner",
      "showLessHeritage": "Visa färre traditioner"
    },
    "stayNotes": {
      "hotel": {
        "beachPool": "{tier} strandhotell med pool och havsutsikt nära {place}.",
        "beach": "Trivsamt {tier} kusthotell strax vid stranden i {place}.",
        "safari": "Naturnära {tier} safarilodge intill vildmarken vid {place}.",
        "tea": "{tier} höglandshotell omgivet av teodlingar och berg vid {place}.",
        "heritage": "Karaktärsfullt {tier} arvshotell med klassisk arkitektur nära {place}.",
        "water": "Rofyllt {tier} boende vid vattnet nära {place}.",
        "city": "Bekvämt {tier} stadshotell med centralt läge i {place}.",
        "pool": "{tier} hotell med pool och tropisk trädgård nära {place}.",
        "garden": "Avkopplande {tier} boende i grönskande trädgård nära {place}."
      },
      "villa": {
        "beachPool": "Privat {tier} med egen pool nära kusten i {place}.",
        "beach": "Lugn strandnära {tier} vid {place}.",
        "safari": "Privat natur-{tier} omgiven av grönska nära {place}.",
        "tea": "Stilfull {tier} med utsikt över tekullarna i {place}.",
        "heritage": "Charmig {tier} i tropisk arvsarkitektur nära {place}.",
        "water": "Fridfull {tier} vid vattnet nära {place}.",
        "city": "Privat {tier} med egen trädgård nära {place}.",
        "pool": "Tropisk {tier} med privat pool nära {place}.",
        "garden": "Harmonisk trädgårds-{tier} i lummig miljö nära {place}."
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
      "short": "jan.",
      "fullName": "januari",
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
      "short": "feb.",
      "fullName": "februari",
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
      "short": "mars",
      "fullName": "mars",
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
      "short": "apr.",
      "fullName": "april",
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
      "short": "juni",
      "fullName": "juni",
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
      "short": "juli",
      "fullName": "juli",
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
      "short": "aug.",
      "fullName": "augusti",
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
      "short": "sep.",
      "fullName": "september",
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
      "short": "okt.",
      "fullName": "oktober",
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
      "short": "nov.",
      "fullName": "november",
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
      "short": "dec.",
      "fullName": "december",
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
      "region": "Kulturtriangeln",
      "tagline": "Uråldrig klippfästning från 400-talet och kungliga vattenträdgårdar",
      "summary": "Uråldrig klippfästning från 400-talet och kungliga vattenträdgårdar"
    },
    "ella": {
      "region": "Höglandet",
      "tagline": "Bergsby, grönskandeodlingar av te och Nine Arch Bridge",
      "summary": "Bergsby, grönskandeodlingar av te och Nine Arch Bridge"
    },
    "galle": {
      "region": "Sydkusten",
      "tagline": "Holländskt sjöfort från 1600-talet och kullerstensgränder",
      "summary": "Holländskt sjöfort från 1600-talet och kullerstensgränder"
    },
    "unawatuna": {
      "region": "Sydkusten",
      "tagline": "Palmkantad hästskovik med lugnt badvatten",
      "summary": "Palmkantad hästskovik med lugnt badvatten"
    },
    "yala": {
      "region": "Natursafari",
      "tagline": "Leoparder, läppbjörnar och kustnära vildmarkssafari",
      "summary": "Leoparder, läppbjörnar och kustnära vildmarkssafari"
    },
    "kumana": {
      "region": "Natursafari",
      "tagline": "Lagunvåtmarker och ett rikt fågelliv i öster",
      "summary": "Lagunvåtmarker och ett rikt fågelliv i öster"
    },
    "nuwara-eliya": {
      "region": "Höglandet",
      "tagline": "Smaragdgröna teterrasser, sval bergsluft och klassiska bungalows",
      "summary": "Smaragdgröna teterrasser, sval bergsluft och klassiska bungalows"
    },
    "trinco-jaffna": {
      "region": "Nord & Öst",
      "tagline": "Djup naturhamn, klipptempel och nordlig kustkultur",
      "summary": "Djup naturhamn, klipptempel och nordlig kustkultur"
    },
    "nilaveli": {
      "region": "Nord & Öst",
      "tagline": "Vita sandstränder och snorkling vid Pigeon Islands korallrev",
      "summary": "Vita sandstränder och snorkling vid Pigeon Islands korallrev"
    },
    "kandy": {
      "region": "Kulturtriangeln",
      "tagline": "Kulturhuvudstad i bergen med Tandtemplet vid sjön",
      "summary": "Kulturhuvudstad i bergen med Tandtemplet vid sjön"
    },
    "anuradhapura": {
      "region": "Kulturtriangeln",
      "tagline": "Vita jättestupor och det heliga trädet Sri Maha Bodhi",
      "summary": "Vita jättestupor och det heliga trädet Sri Maha Bodhi"
    },
    "dambulla": {
      "region": "Kulturtriangeln",
      "tagline": "Gyllene grottempel med 153 Buddhastatyer och väggmålningar",
      "summary": "Gyllene grottempel med 153 Buddhastatyer och väggmålningar"
    },
    "horton-plains": {
      "region": "Höglandet",
      "tagline": "Molnskog, höglandsängar och stupet World’s End",
      "summary": "Molnskog, höglandsängar och stupet World’s End"
    },
    "mirissa": {
      "region": "Sydkusten",
      "tagline": "Blåvalsutflykter, palmstränder och Coconut Tree Hill",
      "summary": "Blåvalsutflykter, palmstränder och Coconut Tree Hill"
    },
    "udawalawe": {
      "region": "Natursafari",
      "tagline": "Öppna grässlätter kända för stora hjordar av vilda elefanter",
      "summary": "Öppna grässlätter kända för stora hjordar av vilda elefanter"
    },
    "arugam-bay": {
      "region": "Nord & Öst",
      "tagline": "Världsberömda surfvågor och soluppgångsvikar på östkusten",
      "summary": "Världsberömda surfvågor och soluppgångsvikar på östkusten"
    },
    "colombo": {
      "region": "Sydkusten",
      "tagline": "Livliga marknader, museer och solnedgång vid Galle Face i huvudstaden",
      "summary": "Livliga marknader, museer och solnedgång vid Galle Face i huvudstaden"
    },
    "sri-pada": {
      "region": "Höglandet",
      "tagline": "Nattlig pilgrimsvandring till helig bergstopp i gryningen",
      "summary": "Nattlig pilgrimsvandring till helig bergstopp i gryningen"
    },
    "pinnawala": {
      "region": "Natursafari",
      "tagline": "Flodbad för räddade elefanter i natursköna Ma Oya",
      "summary": "Flodbad för räddade elefanter i natursköna Ma Oya"
    },
    "riverston": {
      "region": "Höglandet",
      "tagline": "Vindpinat bergspass i Knuckles, Mini World’s End och vattenfall",
      "summary": "Vindpinat bergspass i Knuckles, Mini World’s End och vattenfall"
    },
    "peradeniya": {
      "region": "Kulturtriangeln",
      "tagline": "Kunglig botanisk trädgård med palmalléer och orkidéhus",
      "summary": "Kunglig botanisk trädgård med palmalléer och orkidéhus"
    },
    "nonpareil": {
      "region": "Höglandet",
      "tagline": "Historisk teplantage från 1880 med milsvida bergsvyer",
      "summary": "Historisk teplantage från 1880 med milsvida bergsvyer"
    },
    "panadura": {
      "region": "Sydkusten",
      "tagline": "Gyllene solnedgångskust, Bolgodasjön och Rankoth-templet",
      "summary": "Gyllene solnedgångskust, Bolgodasjön och Rankoth-templet"
    },
    "sinharaja": {
      "region": "Natursafari",
      "tagline": "UNESCO-skyddad urskogsregnskog rik på endemiska fåglar",
      "summary": "UNESCO-skyddad urskogsregnskog rik på endemiska fåglar"
    },
    "kanneliya": {
      "region": "Natursafari",
      "tagline": "Dimmiga djungelstigar, Anagimale-fallet och klara naturpooler",
      "summary": "Dimmiga djungelstigar, Anagimale-fallet och klara naturpooler"
    },
    "matale": {
      "region": "Kulturtriangeln",
      "tagline": "Historiska Aluvihara-grottor, kryddträdgårdar och Sembuwattasjön",
      "summary": "Historiska Aluvihara-grottor, kryddträdgårdar och Sembuwattasjön"
    },
    "weligama": {
      "region": "Sydkusten",
      "tagline": "Mjuka surfvågor för nybörjare och klassiska styltfiskare",
      "summary": "Mjuka surfvågor för nybörjare och klassiska styltfiskare"
    },
    "thalpe": {
      "region": "Sydkusten",
      "tagline": "Naturliga klippbassänger i revet och lugna palmstränder",
      "summary": "Naturliga klippbassänger i revet och lugna palmstränder"
    },
    "kitulgala": {
      "region": "Höglandet",
      "tagline": "Forsränning på Kelanifloden, canyoning och regnskogskanjoner",
      "summary": "Forsränning på Kelanifloden, canyoning och regnskogskanjoner"
    },
    "ravana-ella": {
      "region": "Höglandet",
      "tagline": "25 meter högt terrasserat vattenfall i Ella-passet",
      "summary": "25 meter högt terrasserat vattenfall i Ella-passet"
    },
    "devon-ella": {
      "region": "Höglandet",
      "tagline": "97 meter högt vattenfall omgivet av gröna tesluttningar",
      "summary": "97 meter högt vattenfall omgivet av gröna tesluttningar"
    },
    "rekawa-turtle": {
      "region": "Sydkusten",
      "tagline": "Skyddad strand för havssköldpaddor nära Tangalle",
      "summary": "Skyddad strand för havssköldpaddor nära Tangalle"
    },
    "ambewela": {
      "region": "Höglandet",
      "tagline": "Gröna höglandsbeten, mejerier och svala bergskammar",
      "summary": "Gröna höglandsbeten, mejerier och svala bergskammar"
    },
    "hakgala": {
      "region": "Höglandet",
      "tagline": "Historisk bergsträdgård från 1861 med rosor och ormbunkar",
      "summary": "Historisk bergsträdgård från 1861 med rosor och ormbunkar"
    },
    "hiriketiya": {
      "region": "Sydkusten",
      "tagline": "Hästskoformad surfvik kantad av kokospalmer och kaféer",
      "summary": "Hästskoformad surfvik kantad av kokospalmer och kaféer"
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
  window.SERENDIB_LOCALES["sv"] = clone;
})();
