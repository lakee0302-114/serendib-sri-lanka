(function () {
  window.SERENDIB_LOCALES = window.SERENDIB_LOCALES || {};
  var base = window.SERENDIB_LOCALES.en;
  if (!base) return;
  var clone = JSON.parse(JSON.stringify(base));
  var patch = {
  "meta": {
    "code": "he",
    "label": "Hebrew",
    "native": "עברית",
    "dir": "rtl",
    "pageTitle": "Seylom Travels | טיולים פרטיים בסרי לנקה"
  },
  "ui": {
    "brandSub": "סרי לנקה",
    "nav": {
      "atlas": "יעדים",
      "compass": "מזג אוויר",
      "itineraries": "מסלולים",
      "journal": "תה ואמנות",
      "fieldNotes": "טיפים",
      "myRoute": "המסלול שלי",
      "planJourney": "תכנון טיול",
      "openRouteMobile": "צפייה במסלול",
      "deskCoord": "COLOMBO 03 · GALLE ROAD",
      "hotels": "מלונות",
      "villas": "וילות",
      "culture": "אוכל ומסורת",
      "backExplorer": "→ חזרה לעמוד הראשי",
      "skipToContent": "דלג לתוכן הראשי",
      "travelInfo": "מידע שימושי"
    },
    "theme": {
      "toDark": "מצב לילה",
      "toLight": "מצב יום",
      "darkLabel": "לילה",
      "lightLabel": "יום"
    },
    "hero": {
      "coord": "SEYLOM TRAVELS · COLOMBO",
      "titleStart": "המסע שלכם ברחבי",
      "titleEm": "סרי לנקה.",
      "subtitle": "נהגים-מדריכים פרטיים, רכבות הרים ציוריות, ספארי חיות בר וריזורטים על החוף.",
      "ctaPrimary": "גלו יעדים",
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
      "titleStart": "יעדים נבחרים",
      "titleEm": "בסרי לנקה",
      "subcopy": "Open any destination for drive times, dining notes, and season tips.",
      "filters": {
        "all": "הכל (35)",
        "cultural": "תרבות ועתיקות",
        "highlands": "הרים ותה",
        "south": "החוף הדרומי",
        "wildlife": "ספארי וחיות בר",
        "northeast": "צפון ומזרח"
      },
      "dossierBtn": "פרטים",
      "addStop": "+ הוסף",
      "savedStop": "✓ נוסף",
      "nightsUnit": "N",
      "showAllBtn": "הצג את כל {count} היעדים",
      "showLessBtn": "הצג פחות",
      "subHint": "Tap any place for photos, travel tips & nearby hotels — or add stops to build your custom route.",
      "searchPlaceholder": "חפש יעד או אזור...",
      "emptyTitle": "No places matched \"{query}\"",
      "emptySub": "Try another region or reset your filters to view all {count} places.",
      "resetBtn": "Show All Places"
    },
    "compass": {
      "eyebrow": "SEASONS",
      "titleStart": "העונות הטובות ביותר",
      "titleEm": "לפי חודש",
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
      "titleStart": "מסלולים לדוגמה",
      "titleEm": "להתאמה אישית",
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
      "title": "תכננו את המסע שלכם בסרי לנקה",
      "closeLabel": "Close trip builder",
      "step1Tab": "1. תאריכים וסגנון",
      "step2Tab": "2. יעדים ומסלול",
      "step3Tab": "3. התוכנית שלכם",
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
      "backBtn": "חזרה",
      "nextBtn": "השלב הבא",
      "submitBtn": "שלח בקשה",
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
      "datePlaceholder": "בחר תאריך",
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
      "paceHeading": "באיזה קצב תרצו לטייל?",
      "paceRelaxed": "רגוע",
      "paceBalanced": "מאוזן",
      "paceExplorer": "חוקר",
      "paceShortRelaxed": "Relaxed pace",
      "paceShortBalanced": "Balanced pace",
      "paceShortExplorer": "Explorer pace",
      "groupHeading": "מי מטייל?",
      "groupCouple": "זוג",
      "groupFamily": "משפחה",
      "groupFriends": "חברים",
      "groupSolo": "לבד",
      "suggestKicker": "מותאם לתשובות שלכם",
      "suggestDefaultInterests": "Best seasonal highlights",
      "suggestSub": "Swap any stop below, adjust nights, remove places, or tap + in the destination grid to add more.",
      "refreshSuggestBtn": "↻ רענן הצעות",
      "addPlacesBtn": "+ הוסף יעדים",
      "swapWithLabel": "החלף ב:",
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
      "navSignIn": "התחברות",
      "navMyTrips": "הפרופיל שלי",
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
      "savedPlacesTab": "מקומות שמורים",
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
      "privacy": "מדיניות פרטיות",
      "terms": "תנאי שימוש",
      "cookieText": "This site uses a session cookie for account sign-in only. No advertising or tracking cookies are used.",
      "cookieOk": "הבנתי"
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
      "titleStart": "מלונות 3, 4 ו-5 כוכבים",
      "titleEm": "ליד כל יעד",
      "subHint": "Search by hotel or destination, filter by stars, or check live dates directly on Booking.com & maps.",
      "searchPlaceholder": "חפש מלון או יעד...",
      "filterAll": "כל המלונות",
      "filter5": "5-Star Luxury",
      "filter4": "4-Star Boutique",
      "filter3": "3-Star Comfort",
      "allDestinations": "כל היעדים ({count})",
      "star5": "5-Star",
      "star4": "4-Star",
      "star3": "3-Star",
      "nearPlace": "ליד {place}",
      "checkBooking": "בדיקה ב-Booking.com",
      "showAll": "הצג את כל {count} המלונות",
      "showLess": "הצג פחות",
      "emptyTitle": "No hotels matched your current filter",
      "emptySub": "Try switching star rating, choosing All Destinations, or clearing your search text.",
      "resetBtn": "Reset Hotel Filters",
      "browseNear": "Browse Hotels Near {place}"
    },
    "villas": {
      "eyebrow": "PRIVATE VILLAS BY TIER",
      "titleStart": "וילות יוקרה, חצי-יוקרה ותקציב",
      "titleEm": "ליד כל יעד",
      "subHint": "Handpicked Sri Lankan villas verified on Booking.com — filter by tier or destination, or check live dates.",
      "searchPlaceholder": "חפש וילה או יעד...",
      "filterAll": "כל הווילות",
      "filterLuxury": "Luxury",
      "filterSemi": "Semi-Luxury",
      "filterBudget": "Budget",
      "badgeLuxury": "Luxury Villa",
      "badgeSemi": "Semi-Luxury Villa",
      "badgeBudget": "Budget Villa",
      "showAll": "הצג את כל {count} הווילות",
      "showLess": "הצג פחות",
      "emptyTitle": "No villas matched your current filter",
      "emptySub": "Try switching villa tier, choosing All Destinations, or clearing your search text.",
      "resetBtn": "Reset Villa Filters"
    },
    "culture": {
      "eyebrow": "CULINARY & CULTURAL HERITAGE",
      "titleStart": "המטבח הסרי לנקי האותנטי",
      "titleEm": "ומסורות חיות",
      "subHint": "Signature island dishes, centuries-old crafts, and timeless rituals to taste and witness across Sri Lanka.",
      "filterAll": "הכל (25)",
      "filterFood": "מאכלים מסורתיים (12)",
      "filterHeritage": "מורשת ומלאכות יד (13)",
      "foodGroupNum": "01 · CULINARY HERITAGE",
      "foodGroupTitle": "מאכלים סרי לנקיים מסורתיים",
      "foodGroupCount": "12 מנות דגל",
      "heritageGroupNum": "02 · ARTS, CRAFTS & RITUALS",
      "heritageGroupTitle": "מורשת חיה ואומנויות",
      "heritageGroupCount": "13 מסורות חיות",
      "badgeFood": "Traditional Cuisine",
      "badgeHeritage": "Living Heritage",
      "explorePlace": "גלו את {place}",
      "items": {
        "dalada-perahera": {
          "description": "התהלוכה הקדושה והמפוארת ביותר בקנדי, שבה פיל המקדש המואר נושא את תיבת הזהב של שריד השן לצד נושאי לפידים ומתופפים מסורתיים."
        },
        "rice-and-curry": {
          "description": "אורז מסורתי בסיר חרס המוגש עם עדשים (דאל), תבשיל ג׳קפרוט מתובל וסמבול קוקוס טרי."
        },
        "hoppers": {
          "description": "פנקייקים פריכים בצורת קערה מקמח אורז מותסס וחלב קוקוס, עם ביצה רכה במרכז וסמבול בצל מקורמל."
        },
        "kottu-roti": {
          "description": "מנת הרחוב הלילית האהובה באי: לחם רוטי קצוץ בקצב על משטח לוהט עם ירקות, ביצה או עוף ורוטב קארי."
        },
        "lamprais": {
          "description": "מעדן מורשת הולנדי-בורגרי הנאפה בעלה בננה עם אורז מבושל בציר עשיר, קציצות מתובלות וחצילים."
        },
        "kiribath": {
          "description": "אורז חגיגי מבושל בחלב קוקוס סמיך, חתוך למעוינים ומוגש בבקרים ובחגים לצד ממרח צ׳ילי-בצל חריף."
        },
        "string-hoppers": {
          "description": "פקעות עדינות של אטריות אורז מאודות המוגשות חמות עם רוטב חלב קוקוס עדין (קירי הודי) וסמבול."
        },
        "jaffna-crab": {
          "description": "קארי סרטנים צפוני עשיר וחריף המתבשל עם תבליני ג׳פנה קלויים, עלי מורינגה ותמרהינדי."
        },
        "curd-treacle-tea": {
          "description": "יוגורט באפלו סמיך בקערת חרס עם סירופ דקל קיתול, קוקוס מלכותי ותה ציילון משובח מההרים."
        },
        "kandyan-dance": {
          "description": "ריקוד חצר הררי עתיק יומין המבוצע עם כתרי כסף מסורתיים ומקצבי תופי גטה-ברה עוצמתיים."
        },
        "kolam-masks": {
          "description": "מסכות עץ קלות משקל המגולפות ביד באמבלנגודה ונצבעות בפיגמנטים טבעיים לתיאטרון מסורתי."
        },
        "beeralu-lace": {
          "description": "תחרת כרית עדינה הנארגת ביד בעזרת עשרות סלילי עץ לאורך חופי גאלה מאז המאה ה-16."
        },
        "ceylon-cinnamon": {
          "description": "קינמון ציילון אמיתי המקולף ביד מנצרים צעירים ומגולגל למקלות זהובים עדינים במטעי הדרום."
        },
        "dumbara-weaving": {
          "description": "אריגת נול גיאומטרית מסורתית מעמק דומברה לצד סדנאות באטיק שעווה צבעוניות."
        },
        "pottery-brass": {
          "description": "כלי חרס אדומים בעבודת אובניים ומנורות שמן מפליז יצוק מההרים המרכזיים."
        },
        "stilt-fishing": {
          "description": "דיג חופי מסורתי מרהיב בישיבה על כלונסאות עץ במים הרדודים בזריחה ובשקיעה."
        },
        "ayurveda-hela": {
          "description": "למעלה מ-2,500 שנות רפואת צמחים סרי-לנקית מסורתית, טיפולי שמן חם שירודהארה ואמבטיות אדים."
        },
        "watalappan": {
          "description": "פודינג מאודה עשיר בסוכר דקלים קיתול, חלב קוקוס סמיך, הל ירוק, אגוז מוסקט ואגוזי קשיו קלויים."
        },
        "konda-kavum": {
          "description": "מאפי חג מסורתיים לראש השנה מקמח אורז קלוי וסירופ קיתול חמים, המטוגנים במומחיות בשמן קוקוס."
        },
        "kokis": {
          "description": "עוגיות פרח זהובות ופריכות מתבניות פליז בבלילת קמח אורז, כורכום וחלב קוקוס לחגיגות המסורתיות באי."
        },
        "hot-butter-cuttlefish": {
          "description": "מנת החוף האהובה של קולומבו: דיונון פריך מוקפץ בחמאת שום וצ׳ילי מתובלת עם עלי קארי מטוגנים ובצל ירוק."
        },
        "ceylon-gems": {
          "description": "סינון אבני חן מסורתי בחלוקי נחל וליטוש אומן של אבני ספיר כחולות מפורסמות מציילון בעיר האבנים רטנפורה."
        },
        "sandakada-pahana": {
          "description": "אבני ירח חצי-עגולות מגרניט באנוראדפורה המגולפות ברצועות של פילים, אריות, סוסים, אווזים קדושים ועלי לוטוס."
        },
        "tea-plucking": {
          "description": "קטיף ידני עם שחר של שני עלים רכים וניצן אחד במטעי ההרים הערפיליים של תה ציילון המשובח."
        },
        "temple-murals": {
          "description": "תקרות מערות וקירות מקדשים בדמבולה ובקנדי המצוירים בפיגמנטים טבעיים עם סיפורי ג׳טקה ומנדלות לוטוס."
        }
      },
      "showAllFood": "הצג את כל {count} המאכלים המסורתיים",
      "showLessFood": "הצג פחות מאכלים",
      "showAllHeritage": "הצג את כל {count} המסורות החיות",
      "showLessHeritage": "הצג פחות מסורות"
    },
    "stayNotes": {
      "hotel": {
        "beachPool": "מלון {tier} ליד החוף עם בריכה ונוף לאוקיינוס סמוך ל-{place}.",
        "beach": "מלון חוף נעים ({tier}) במרחק צעדים מהים ליד {place}.",
        "safari": "לודג׳ טבע ({tier}) בסמוך לשמורות חיות הבר של {place}.",
        "tea": "מלון הרים ({tier}) בין מטעי תה ונופים ירוקים ב-{place}.",
        "heritage": "מלון מורשת ({tier}) בעיצוב אדריכלי ייחודי ליד {place}.",
        "water": "מלון שקט ({tier}) מול המים והגנים ליד {place}.",
        "city": "מלון עירוני מודרני ונוח ({tier}) ב-{place}.",
        "pool": "מלון ({tier}) עם בריכת שחייה וגן טרופי ליד {place}.",
        "garden": "אירוח רגוע ({tier}) בלב גינה ירוקה ליד {place}."
      },
      "villa": {
        "beachPool": "{tier} פרטית עם בריכה בקרבת החוף של {place}.",
        "beach": "{tier} שקטה בסמוך לחוף הים של {place}.",
        "safari": "{tier} פרטית מוקפת טבע ירוק ליד {place}.",
        "tea": "{tier} פרטית עם נוף פנורמי לגבעות התה של {place}.",
        "heritage": "{tier} מעוצבת בסגנון טרופי-מסורתי ליד {place}.",
        "water": "{tier} שלווה לצד המים והשדות ליד {place}.",
        "city": "{tier} פרטית עם גינה מטופחת ליד {place}.",
        "pool": "{tier} טרופית עם בריכה פרטית ליד {place}.",
        "garden": "{tier} פרטית ושקטה בגן טרופי עשיר ליד {place}."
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
      "short": "ינו׳",
      "fullName": "ינואר",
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
      "short": "פבר׳",
      "fullName": "פברואר",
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
      "short": "מרץ",
      "fullName": "מרץ",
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
      "short": "אפר׳",
      "fullName": "אפריל",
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
      "short": "מאי",
      "fullName": "מאי",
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
      "short": "יוני",
      "fullName": "יוני",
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
      "short": "יולי",
      "fullName": "יולי",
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
      "short": "אוג׳",
      "fullName": "אוגוסט",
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
      "short": "ספט׳",
      "fullName": "ספטמבר",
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
      "short": "אוק׳",
      "fullName": "אוקטובר",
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
      "short": "נוב׳",
      "fullName": "נובמבר",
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
      "short": "דצמ׳",
      "fullName": "דצמבר",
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
      "region": "משולש התרבות",
      "tagline": "מבצר סלע עתיק מהמאה ה-5 וגני מים מלכותיים",
      "summary": "מבצר סלע עתיק מהמאה ה-5 וגני מים מלכותיים"
    },
    "ella": {
      "region": "ההרים ומטעי התה",
      "tagline": "עיירת הרים ציורית, גבעות תה וגשר תשע הקשתות",
      "summary": "עיירת הרים ציורית, גבעות תה וגשר תשע הקשתות"
    },
    "galle": {
      "region": "החוף הדרומי",
      "tagline": "מבצר ים הולנדי מהמאה ה-17 וסמטאות אבן עתיקות",
      "summary": "מבצר ים הולנדי מהמאה ה-17 וסמטאות אבן עתיקות"
    },
    "unawatuna": {
      "region": "החוף הדרומי",
      "tagline": "מפרץ חולי בצורת פרסה עטור דקלים ומים שקטים לשחייה",
      "summary": "מפרץ חולי בצורת פרסה עטור דקלים ומים שקטים לשחייה"
    },
    "yala": {
      "region": "טבע וספארי",
      "tagline": "ספארי נמרים, דובי שפתן ושמורות טבע חופיות",
      "summary": "ספארי נמרים, דובי שפתן ושמורות טבע חופיות"
    },
    "kumana": {
      "region": "טבע וספארי",
      "tagline": "לגונות שלווה ובית גידול לעופות מים נודדים במזרח",
      "summary": "לגונות שלווה ובית גידול לעופות מים נודדים במזרח"
    },
    "nuwara-eliya": {
      "region": "ההרים ומטעי התה",
      "tagline": "טרסות תה ירוקות, אוויר הרים קריר ובקתות קולוניאליות",
      "summary": "טרסות תה ירוקות, אוויר הרים קריר ובקתות קולוניאליות"
    },
    "trinco-jaffna": {
      "region": "צפון ומזרח",
      "tagline": "נמל טבעי עמוק, מקדש על המצוק ומורשת הצפון",
      "summary": "נמל טבעי עמוק, מקדש על המצוק ומורשת הצפון"
    },
    "nilaveli": {
      "region": "צפון ומזרח",
      "tagline": "חופי חול לבן ושונית האלמוגים של האי פיג׳ן",
      "summary": "חופי חול לבן ושונית האלמוגים של האי פיג׳ן"
    },
    "kandy": {
      "region": "משולש התרבות",
      "tagline": "בירת ההרים התרבותית ומקדש השן הקדוש לצד האגם",
      "summary": "בירת ההרים התרבותית ומקדש השן הקדוש לצד האגם"
    },
    "anuradhapura": {
      "region": "משולש התרבות",
      "tagline": "סטופות לבנות אדירות ועץ הבודהי הקדוש העתיק",
      "summary": "סטופות לבנות אדירות ועץ הבודהי הקדוש העתיק"
    },
    "dambulla": {
      "region": "משולש התרבות",
      "tagline": "מקדש מערות סלע מרהיב עם 153 פסלי בודהה וציורי קיר",
      "summary": "מקדש מערות סלע מרהיב עם 153 פסלי בודהה וציורי קיר"
    },
    "horton-plains": {
      "region": "ההרים ומטעי התה",
      "tagline": "יער עננים, מישורי הרים ומצוק \"סוף העולם\"",
      "summary": "יער עננים, מישורי הרים ומצוק \"סוף העולם\""
    },
    "mirissa": {
      "region": "החוף הדרומי",
      "tagline": "שייט לצפייה בלווייתנים כחולים וגבעת עצי הקוקוס",
      "summary": "שייט לצפייה בלווייתנים כחולים וגבעת עצי הקוקוס"
    },
    "udawalawe": {
      "region": "טבע וספארי",
      "tagline": "מרחבי עשב פתוחים עם עדרי פילים פראיים לאורך כל השנה",
      "summary": "מרחבי עשב פתוחים עם עדרי פילים פראיים לאורך כל השנה"
    },
    "arugam-bay": {
      "region": "צפון ומזרח",
      "tagline": "גלי גלישה מפורסמים באוקיינוס ההודי ומפרצי זריחה",
      "summary": "גלי גלישה מפורסמים באוקיינוס ההודי ומפרצי זריחה"
    },
    "colombo": {
      "region": "החוף הדרומי",
      "tagline": "שווקים תוססים, מוזיאונים וטיילת החוף של עיר הבירה",
      "summary": "שווקים תוססים, מוזיאונים וטיילת החוף של עיר הבירה"
    },
    "sri-pada": {
      "region": "ההרים ומטעי התה",
      "tagline": "טיפוס לילי להר הקדוש לקראת זריחה עוצרת נשימה בפסגה",
      "summary": "טיפוס לילי להר הקדוש לקראת זריחה עוצרת נשימה בפסגה"
    },
    "pinnawala": {
      "region": "טבע וספארי",
      "tagline": "מפגש קרוב עם עדרי פילים המתרחצים בנהר מא אויה",
      "summary": "מפגש קרוב עם עדרי פילים המתרחצים בנהר מא אויה"
    },
    "riverston": {
      "region": "ההרים ומטעי התה",
      "tagline": "מעבר הרים מתפתל ברכס נאקלס, מפלים ותצפיות נוף",
      "summary": "מעבר הרים מתפתל ברכס נאקלס, מפלים ותצפיות נוף"
    },
    "peradeniya": {
      "region": "משולש התרבות",
      "tagline": "הגנים הבוטניים המלכותיים עם שדרות דקלים ובית סחלבים",
      "summary": "הגנים הבוטניים המלכותיים עם שדרות דקלים ובית סחלבים"
    },
    "nonpareil": {
      "region": "ההרים ומטעי התה",
      "tagline": "אחוזת תה היסטורית משנת 1880 ורכסי הרים עטופי ערפל",
      "summary": "אחוזת תה היסטורית משנת 1880 ורכסי הרים עטופי ערפל"
    },
    "panadura": {
      "region": "החוף הדרומי",
      "tagline": "חוף שקיעות זהוב, אגם בולגודה ומקדש רנקות העתיק",
      "summary": "חוף שקיעות זהוב, אגם בולגודה ומקדש רנקות העתיק"
    },
    "sinharaja": {
      "region": "טבע וספארי",
      "tagline": "יער גשם טרופי מוגן אונסק״ו עשיר בציפורים אנדמיות",
      "summary": "יער גשם טרופי מוגן אונסק״ו עשיר בציפורים אנדמיות"
    },
    "kanneliya": {
      "region": "טבע וספארי",
      "tagline": "שבילי ג׳ונגל ירוקים, מפל אנאגימלה ובריכות טבעיות",
      "summary": "שבילי ג׳ונגל ירוקים, מפל אנאגימלה ובריכות טבעיות"
    },
    "matale": {
      "region": "משולש התרבות",
      "tagline": "מערת המקדש אלוביהארה, גני תבלינים ואגם סמבוואטה",
      "summary": "מערת המקדש אלוביהארה, גני תבלינים ואגם סמבוואטה"
    },
    "weligama": {
      "region": "החוף הדרומי",
      "tagline": "מפרץ גלישה נוח למתחילים ודייגי הקלונסאות המפורסמים",
      "summary": "מפרץ גלישה נוח למתחילים ודייגי הקלונסאות המפורסמים"
    },
    "thalpe": {
      "region": "החוף הדרומי",
      "tagline": "בריכות סלע טבעיות בשונית וחופי דקלים שקטים",
      "summary": "בריכות סלע טבעיות בשונית וחופי דקלים שקטים"
    },
    "kitulgala": {
      "region": "ההרים ומטעי התה",
      "tagline": "ראפטינג במים סוערים בנהר קלאני וקניونيנג ביער הגשם",
      "summary": "ראפטינג במים סוערים בנהר קלאני וקניونيנג ביער הגשם"
    },
    "ravana-ella": {
      "region": "ההרים ומטעי התה",
      "tagline": "מפל הרים מדורג בגובה 25 מטר ומערת האגדות של ראוונה",
      "summary": "מפל הרים מדורג בגובה 25 מטר ומערת האגדות של ראוונה"
    },
    "devon-ella": {
      "region": "ההרים ומטעי התה",
      "tagline": "מפל מרהיב בגובה 97 מטר בלב טרסות התה הירוקות",
      "summary": "מפל מרהיב בגובה 97 מטר בלב טרסות התה הירוקות"
    },
    "rekawa-turtle": {
      "region": "החוף הדרומי",
      "tagline": "חוף מוגן להטלת ביצי צבי ים בלילה ליד טנגאלה",
      "summary": "חוף מוגן להטלת ביצי צבי ים בלילה ליד טנגאלה"
    },
    "ambewela": {
      "region": "ההרים ומטעי התה",
      "tagline": "כרי מרעה ירוקים בגובה רב, מחלבות ונופי הרים קרירים",
      "summary": "כרי מרעה ירוקים בגובה רב, מחלבות ונופי הרים קרירים"
    },
    "hakgala": {
      "region": "ההרים ומטעי התה",
      "tagline": "גן בוטני הררי היסטורי משנת 1861 עם ורדים ושרכים",
      "summary": "גן בוטני הררי היסטורי משנת 1861 עם ורדים ושרכים"
    },
    "hiriketiya": {
      "region": "החוף הדרומי",
      "tagline": "מפרץ גלישה קסום בצורת פרסה בין עצי קוקוס ובתי קפה",
      "summary": "מפרץ גלישה קסום בצורת פרסה בין עצי קוקוס ובתי קפה"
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
  window.SERENDIB_LOCALES["he"] = clone;
})();
