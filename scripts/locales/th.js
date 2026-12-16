(function () {
  window.SERENDIB_LOCALES = window.SERENDIB_LOCALES || {};
  var base = window.SERENDIB_LOCALES.en;
  if (!base) return;
  var clone = JSON.parse(JSON.stringify(base));
  var patch = {
  "meta": {
    "code": "th",
    "label": "Thai",
    "native": "ภาษาไทย",
    "dir": "ltr",
    "pageTitle": "Seylom Travels | ทัวร์ศรีลังกาและวางแผนเส้นทาง"
  },
  "ui": {
    "brandSub": "ศรีลังกา",
    "nav": {
      "atlas": "สถานที่",
      "compass": "สภาพอากาศ",
      "itineraries": "เส้นทาง",
      "journal": "ชาและศิลปะ",
      "fieldNotes": "คำแนะนำ",
      "myRoute": "เส้นทางของฉัน",
      "planJourney": "วางแผนทริป",
      "openRouteMobile": "ดูเส้นทางของฉัน",
      "deskCoord": "COLOMBO 03 · GALLE ROAD",
      "hotels": "โรงแรม",
      "villas": "วิลล่า",
      "culture": "อาหารและวัฒนธรรม",
      "backExplorer": "← กลับหน้าหลัก",
      "skipToContent": "ข้ามไปยังเนื้อหาหลัก",
      "travelInfo": "ข้อมูลเดินทาง"
    },
    "theme": {
      "toDark": "โหมดกลางคืน",
      "toLight": "โหมดกลางวัน",
      "darkLabel": "กลางคืน",
      "lightLabel": "กลางวัน"
    },
    "hero": {
      "coord": "SEYLOM TRAVELS · COLOMBO",
      "titleStart": "การเดินทางของคุณใน",
      "titleEm": "ศรีลังกา.",
      "subtitle": "คนขับรถและไกด์ส่วนตัว รถไฟสายภูเขา ซาฟารีสัตว์ป่า และที่พักริมทะเลทั่วเกาะ.",
      "ctaPrimary": "สำรวจสถานที่",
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
      "titleStart": "สถานที่ท่องเที่ยว",
      "titleEm": "ศรีลังกา",
      "subcopy": "Open any destination for drive times, dining notes, and season tips.",
      "filters": {
        "all": "ทั้งหมด (35)",
        "cultural": "เมืองโบราณ",
        "highlands": "ภูเขาและไร่ชา",
        "south": "ชายฝั่งใต้",
        "wildlife": "ซาฟารีสัตว์ป่า",
        "northeast": "เหนือและตะวันออก"
      },
      "dossierBtn": "ดูข้อมูล",
      "addStop": "+ เพิ่ม",
      "savedStop": "✓ เพิ่มแล้ว",
      "nightsUnit": "N",
      "showAllBtn": "แสดงทั้งหมด {count} แห่ง",
      "showLessBtn": "แสดงน้อยลง",
      "subHint": "Tap any place for photos, travel tips & nearby hotels — or add stops to build your custom route.",
      "searchPlaceholder": "ค้นหาสถานที่หรือภูมิภาค...",
      "emptyTitle": "No places matched \"{query}\"",
      "emptySub": "Try another region or reset your filters to view all {count} places.",
      "resetBtn": "Show All Places"
    },
    "compass": {
      "eyebrow": "SEASONS",
      "titleStart": "ฤดูกาลที่ดีที่สุด",
      "titleEm": "รายเดือน",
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
      "titleStart": "ตัวอย่างเส้นทาง",
      "titleEm": "ปรับแต่งได้",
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
      "title": "วางแผนทริปศรีลังกาของคุณ",
      "closeLabel": "Close trip builder",
      "step1Tab": "1. วันเดินทางและสไตล์",
      "step2Tab": "2. สถานที่และเส้นทาง",
      "step3Tab": "3. แผนของคุณ",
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
      "backBtn": "ย้อนกลับ",
      "nextBtn": "ถัดไป",
      "submitBtn": "ส่งแผนการเดินทาง",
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
      "datePlaceholder": "เลือกวันที่",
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
      "paceHeading": "ต้องการจังหวะการเดินทางแบบไหน?",
      "paceRelaxed": "สบายๆ ไม่เร่งรีบ",
      "paceBalanced": "สมดุล",
      "paceExplorer": "เที่ยวคุ้มครบไฮไลต์",
      "paceShortRelaxed": "Relaxed pace",
      "paceShortBalanced": "Balanced pace",
      "paceShortExplorer": "Explorer pace",
      "groupHeading": "เดินทางกับใคร?",
      "groupCouple": "คู่รัก",
      "groupFamily": "ครอบครัว",
      "groupFriends": "กลุ่มเพื่อน",
      "groupSolo": "คนเดียว",
      "suggestKicker": "แนะนำตามคำตอบของคุณ",
      "suggestDefaultInterests": "Best seasonal highlights",
      "suggestSub": "Swap any stop below, adjust nights, remove places, or tap + in the destination grid to add more.",
      "refreshSuggestBtn": "↻ รีเฟรชคำแนะนำ",
      "addPlacesBtn": "+ เพิ่มสถานที่",
      "swapWithLabel": "สลับเป็น:",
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
      "navSignIn": "เข้าสู่ระบบ",
      "navMyTrips": "โปรไฟล์ของฉัน",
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
      "savedPlacesTab": "สถานที่ที่บันทึกไว้",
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
      "privacy": "นโยบายความเป็นส่วนตัว",
      "terms": "ข้อกำหนดการใช้งาน",
      "cookieText": "This site uses a session cookie for account sign-in only. No advertising or tracking cookies are used.",
      "cookieOk": "ตกลง"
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
      "titleStart": "โรงแรมระดับ 3, 4 และ 5 ดาว",
      "titleEm": "ใกล้ทุกจุดหมาย",
      "subHint": "Search by hotel or destination, filter by stars, or check live dates directly on Booking.com & maps.",
      "searchPlaceholder": "ค้นหาโรงแรมหรือสถานที่...",
      "filterAll": "ทั้งหมด",
      "filter5": "5-Star Luxury",
      "filter4": "4-Star Boutique",
      "filter3": "3-Star Comfort",
      "allDestinations": "ทุกจุดหมาย ({count})",
      "star5": "5-Star",
      "star4": "4-Star",
      "star3": "3-Star",
      "nearPlace": "ใกล้ {place}",
      "checkBooking": "ดูบน Booking.com",
      "showAll": "แสดงโรงแรมทั้งหมด {count} แห่ง",
      "showLess": "ย่อ",
      "emptyTitle": "No hotels matched your current filter",
      "emptySub": "Try switching star rating, choosing All Destinations, or clearing your search text.",
      "resetBtn": "Reset Hotel Filters",
      "browseNear": "Browse Hotels Near {place}"
    },
    "villas": {
      "eyebrow": "PRIVATE VILLAS BY TIER",
      "titleStart": "วิลล่าหรู กึ่งหรู และราคาประหยัด",
      "titleEm": "ใกล้ทุกจุดหมาย",
      "subHint": "Handpicked Sri Lankan villas verified on Booking.com — filter by tier or destination, or check live dates.",
      "searchPlaceholder": "ค้นหาวิลล่าหรือสถานที่...",
      "filterAll": "วิลล่าทั้งหมด",
      "filterLuxury": "Luxury",
      "filterSemi": "Semi-Luxury",
      "filterBudget": "Budget",
      "badgeLuxury": "Luxury Villa",
      "badgeSemi": "Semi-Luxury Villa",
      "badgeBudget": "Budget Villa",
      "showAll": "แสดงวิลล่าทั้งหมด {count} แห่ง",
      "showLess": "ย่อ",
      "emptyTitle": "No villas matched your current filter",
      "emptySub": "Try switching villa tier, choosing All Destinations, or clearing your search text.",
      "resetBtn": "Reset Villa Filters"
    },
    "culture": {
      "eyebrow": "CULINARY & CULTURAL HERITAGE",
      "titleStart": "อาหารศรีลังกาต้นตำรับ",
      "titleEm": "และมรดกทางวัฒนธรรม",
      "subHint": "Signature island dishes, centuries-old crafts, and timeless rituals to taste and witness across Sri Lanka.",
      "filterAll": "ทั้งหมด (25)",
      "filterFood": "อาหารพื้นเมือง (12)",
      "filterHeritage": "มรดกและงานช่าง (13)",
      "foodGroupNum": "01 · CULINARY HERITAGE",
      "foodGroupTitle": "อาหารศรีลังกาต้นตำรับ",
      "foodGroupCount": "12 เมนูเอกลักษณ์",
      "heritageGroupNum": "02 · ARTS, CRAFTS & RITUALS",
      "heritageGroupTitle": "มรดกทางวัฒนธรรมและงานฝีมือ",
      "heritageGroupCount": "13 ประเพณีมีชีวิต",
      "badgeFood": "Traditional Cuisine",
      "badgeHeritage": "Living Heritage",
      "explorePlace": "สำรวจ {place}",
      "items": {
        "dalada-perahera": {
          "description": "ขบวนแห่พระเขี้ยวแก้วอันศักดิ์สิทธิ์และยิ่งใหญ่ที่สุดในเมืองแคนดี ช้างทรงประดับไฟอัญเชิญผอบทองคำบนผ้าขาวท่ามกลางคบเพลิงและเสียงกลองโบราณ"
        },
        "rice-and-curry": {
          "description": "ข้าวหุงหม้อดินเสิร์ฟพร้อมแกงถั่วดาล แกงขนุนอ่อน และน้ำพริกมะพร้าวขูดสด Pol Sambol รสจัดจ้าน"
        },
        "hoppers": {
          "description": "แพนเค้กแป้งข้าวเจ้าหมักกะทิอบกรอบทรงถ้วย พร้อมไข่ดาวตรงกลางและหอมผัดพริกหวานเค็ม"
        },
        "kottu-roti": {
          "description": "สตรีทฟู้ดยามเย็นยอดนิยม โรตีสับคลุกเคล้าบนกระทะเหล็กร้อนๆ กับผัก ไข่ ไก่ และน้ำแกงเครื่องเทศ"
        },
        "lamprais": {
          "description": "ข้าวอบใบตองสูตรมรดกดัตช์-เบอร์เกอร์ หุงด้วยน้ำซุปหอมกรุ่น เสิร์ฟคู่ลูกชิ้นทอดและมะเขือม่วงปรุงรส"
        },
        "kiribath": {
          "description": "ข้าวมันกะทิเข้มข้นตัดเป็นรูปสี่เหลี่ยมขนมเปียกปูนสำหรับงานมงคล ทานคู่พริกตำหัวหอมรสเผ็ด"
        },
        "string-hoppers": {
          "description": "เส้นหมี่ข้าวเจ้าอบไอน้ำเนื้อนุ่ม เสิร์ฟคู่แกงกะทิขมิ้นรสนุ่มนวล (Kiri Hodi) และน้ำพริกมะพร้าว"
        },
        "jaffna-crab": {
          "description": "แกงปูทะเลสาบทางเหนือเคี่ยวกับเครื่องเทศคั่วสูตรจาฟนา ใบมะรุม และน้ำมะขามรสเข้มข้น"
        },
        "curd-treacle-tea": {
          "description": "โยเกิร์ตนมควายในหม้อดินเผาราดน้ำหวานตาลคิทุล มะพร้าวน้ำหอมสีทอง และชาซีลอนแท้จากยอดเขา"
        },
        "kandyan-dance": {
          "description": "นาฏศิลป์ราชสำนักโบราณแห่งเมืองแคนดี สวมเครื่องศิราภรณ์เงินและร่ายรำตามจังหวะกลองเกตาเบราอันทรงพลัง"
        },
        "kolam-masks": {
          "description": "หน้ากากไม้แกะสลักมือน้ำหนักเบาจากเมืองอัมบาลังโกดา แต้มสีแร่ธรรมชาติสำหรับละครพื้นบ้าน"
        },
        "beeralu-lace": {
          "description": "งานถักลูกไม้ด้วยกระสวยไม้บนหมอนทรงกระบอก ศิลปะชายฝั่งเมืองกอลล์ที่สืบทอดตั้งแต่ศตวรรษที่ 16"
        },
        "ceylon-cinnamon": {
          "description": "การปอกและม้วนเปลือกอบเชยซีลอนแท้ด้วยมือให้เป็นแท่งบางสีทองหอมละมุนในสวนทางใต้"
        },
        "dumbara-weaving": {
          "description": "ผ้าทอมือลายเรขาคณิตแห่งหุบเขาดุมบาราที่ยูเนสโกยกย่อง และงานผ้าบาติกเขียนเทียนสีสันสดใส"
        },
        "pottery-brass": {
          "description": "เครื่องปั้นดินเผาสีแดงปั้นบนแป้นหมุนและตะเกียงน้ำมันทองเหลืองหล่อแบบโบราณแห่งที่ราบสูง"
        },
        "stilt-fishing": {
          "description": "วิถีประมงพื้นบ้านชายฝั่งใต้ที่ชาวประมงนั่งทรงตัวตกปลาบนเสาไม้กลางเกลียวคลื่นยามเช้าและเย็น"
        },
        "ayurveda-hela": {
          "description": "ศาสตร์สมุนไพรศรีลังกากว่า 2,500 ปี การหยดน้ำมันอุ่นชิโรดารา และการอบไอน้ำสมุนไพรพื้นบ้าน"
        },
        "watalappan": {
          "description": "คัสตาร์ดนึ่งสูตรดั้งเดิมหอมหวานด้วยน้ำตาลปาล์มคิทุล กะทิเข้มข้น กระวานเขียว ลูกจันทน์เทศ และเม็ดมะม่วงหิมพานต์คั่ว"
        },
        "konda-kavum": {
          "description": "ขนมมงคลเทศกาลปีใหม่ทำจากแป้งข้าวเจ้าคั่วและน้ำเชื่อมปาล์มคิทุล ทอดในน้ำมันมะพร้าวเป็นทรงมวยผมสวยงาม"
        },
        "kokis": {
          "description": "ขนมดอกไม้กรอบสีทองจากแม่พิมพ์ทองเหลือง ชุบแป้งข้าวเจ้า ขมิ้น และกะทิ สำหรับงานเฉลิมฉลองมงคลของศรีลังกา"
        },
        "hot-butter-cuttlefish": {
          "description": "เมนูทะเลจานเด็ดแห่งโคลัมโบ หมึกกระดองชุบแป้งทอดกรอบคลุกเคล้าเนยกระเทียมพริกและใบกะหรี่ทอดหอมกรุ่น"
        },
        "ceylon-gems": {
          "description": "ภูมิปัญญาร่อนพลอยจากกรวดแม่น้ำและงานเจียระไนไพลินซีลอนอันเลื่องชื่อระดับโลกแห่งเมืองรัตนปุระ"
        },
        "sandakada-pahana": {
          "description": "หินพระจันทร์ครึ่งวงกลมหน้าธรณีประตูวัดโบราณแห่งอนุราธปุระ แกะสลักลวดลายช้าง สิงโต ม้า หงส์ และกลีบบัวอย่างวิจิตร"
        },
        "tea-plucking": {
          "description": "วิถีการเด็ดยอดอ่อนใบชาสองใบกับหนึ่งตูมด้วยมือยามรุ่งสางท่ามกลางไร่ชาบนที่สูงสายหมอกเพื่อผลิตชาซีลอนชั้นเลิศ"
        },
        "temple-murals": {
          "description": "จิตรกรรมเพดานถ้ำและผนังวิหารด้วยสีแร่ธรรมชาติถ่ายทอดเรื่องราวชาดกและลวดลายดอกบัวในดัมบุลละและแคนดี"
        }
      },
      "showAllFood": "แสดงอาหารพื้นเมืองทั้งหมด {count} รายการ",
      "showLessFood": "แสดงอาหารน้อยลง",
      "showAllHeritage": "แสดงประเพณีทั้งหมด {count} รายการ",
      "showLessHeritage": "แสดงประเพณีน้อยลง"
    },
    "stayNotes": {
      "hotel": {
        "beachPool": "โรงแรมระดับ {tier} ริมทะเลพร้อมสระว่ายน้ำและวิวของมหาสมุทรใกล้ {place}",
        "beach": "ที่พักชายทะเลระดับ {tier} บรรยากาศผ่อนคลายใกล้ชายหาด {place}",
        "safari": "ลอดจ์ธรรมชาติระดับ {tier} ใกล้แหล่งซาฟารีและสัตว์ป่าที่ {place}",
        "tea": "โรงแรมระดับ {tier} ท่ามกลางไร่ชาสีเขียวและวิวขุนเขาแห่ง {place}",
        "heritage": "โรงแรมสไตล์มรดกสถาปัตยกรรมระดับ {tier} ใกล้ {place}",
        "water": "ที่พักเงียบสงบระดับ {tier} พร้อมวิวริมน้ำใกล้ {place}",
        "city": "โรงแรมใจกลางเมืองระดับ {tier} สะดวกสบายทันสมัยใน {place}",
        "pool": "โรงแรมระดับ {tier} พร้อมสระว่ายน้ำและสวนเขตร้อนใกล้ {place}",
        "garden": "ที่พักระดับ {tier} แวดล้อมด้วยสวนสีเขียวร่มรื่นใกล้ {place}"
      },
      "villa": {
        "beachPool": "{tier}ส่วนตัวพร้อมสระว่ายน้ำใกล้ชายฝั่ง {place}",
        "beach": "{tier}ส่วนตัวบรรยากาศสงบใกล้ทะเล {place}",
        "safari": "{tier}ส่วนตัวท่ามกลางธรรมชาติอันร่มรื่นใกล้ {place}",
        "tea": "{tier}ส่วนตัวพร้อมวิวพาโนรามาของเนินเขาไร่ชา {place}",
        "heritage": "{tier}ส่วนตัวดีไซน์คลาสสิกมีเอกลักษณ์ใกล้ {place}",
        "water": "{tier}ส่วนตัวริมน้ำและทุ่งนาอันเงียบสงบใกล้ {place}",
        "city": "{tier}ส่วนตัวพร้อมสวนพักผ่อนใกล้ {place}",
        "pool": "{tier}เขตร้อนพร้อมสระว่ายน้ำส่วนตัวใกล้ {place}",
        "garden": "{tier}ส่วนตัวในสวนสีเขียวเงียบสงบใกล้ {place}"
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
      "short": "ม.ค.",
      "fullName": "มกราคม",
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
      "short": "ก.พ.",
      "fullName": "กุมภาพันธ์",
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
      "short": "มี.ค.",
      "fullName": "มีนาคม",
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
      "short": "เม.ย.",
      "fullName": "เมษายน",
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
      "short": "พ.ค.",
      "fullName": "พฤษภาคม",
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
      "short": "มิ.ย.",
      "fullName": "มิถุนายน",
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
      "short": "ก.ค.",
      "fullName": "กรกฎาคม",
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
      "short": "ส.ค.",
      "fullName": "สิงหาคม",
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
      "short": "ก.ย.",
      "fullName": "กันยายน",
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
      "short": "ต.ค.",
      "fullName": "ตุลาคม",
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
      "short": "พ.ย.",
      "fullName": "พฤศจิกายน",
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
      "short": "ธ.ค.",
      "fullName": "ธันวาคม",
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
      "region": "สามเหลี่ยมวัฒนธรรม",
      "tagline": "ป้อมปราการหินโบราณศตวรรษที่ 5 และสวนน้ำหลวง",
      "summary": "ป้อมปราการหินโบราณศตวรรษที่ 5 และสวนน้ำหลวง"
    },
    "ella": {
      "region": "ที่ราบสูงและไร่ชา",
      "tagline": "หมู่บ้านกลางหุบเขา ไร่ชาสีเขียว และสะพานเก้าโค้ง",
      "summary": "หมู่บ้านกลางหุบเขา ไร่ชาสีเขียว และสะพานเก้าโค้ง"
    },
    "galle": {
      "region": "ชายฝั่งตอนใต้",
      "tagline": "ป้อมปราการริมทะเลสไตล์ดัตช์ยุคปี 1600 และตรอกหินโบราณ",
      "summary": "ป้อมปราการริมทะเลสไตล์ดัตช์ยุคปี 1600 และตรอกหินโบราณ"
    },
    "unawatuna": {
      "region": "ชายฝั่งตอนใต้",
      "tagline": "อ่าวรูปเกือกม้าเรียงรายด้วยต้นปาล์มและน้ำทะเลสงบเหมาะว่ายน้ำ",
      "summary": "อ่าวรูปเกือกม้าเรียงรายด้วยต้นปาล์มและน้ำทะเลสงบเหมาะว่ายน้ำ"
    },
    "yala": {
      "region": "ซาฟารีสัตว์ป่า",
      "tagline": "ซาฟารีชมเสือดาว หมีสลอธ และธรรมชาติชายฝั่ง",
      "summary": "ซาฟารีชมเสือดาว หมีสลอธ และธรรมชาติชายฝั่ง"
    },
    "kumana": {
      "region": "ซาฟารีสัตว์ป่า",
      "tagline": "พื้นที่ชุ่มน้ำลากูนและแหล่งดูนกน้ำอพยพฝั่งตะวันออก",
      "summary": "พื้นที่ชุ่มน้ำลากูนและแหล่งดูนกน้ำอพยพฝั่งตะวันออก"
    },
    "nuwara-eliya": {
      "region": "ที่ราบสูงและไร่ชา",
      "tagline": "ไร่ชาขั้นบันได อากาศเย็นสบายตลอดปี และบังกะโลคลาสสิก",
      "summary": "ไร่ชาขั้นบันได อากาศเย็นสบายตลอดปี และบังกะโลคลาสสิก"
    },
    "trinco-jaffna": {
      "region": "เหนือและตะวันออก",
      "tagline": "อ่าวธรรมชาติระดับน้ำลึก วัดริมหน้าผา และวัฒนธรรมทางเหนือ",
      "summary": "อ่าวธรรมชาติระดับน้ำลึก วัดริมหน้าผา และวัฒนธรรมทางเหนือ"
    },
    "nilaveli": {
      "region": "เหนือและตะวันออก",
      "tagline": "หาดทรายขาวละเอียดและแนวปะการังเกาะพิเจียน",
      "summary": "หาดทรายขาวละเอียดและแนวปะการังเกาะพิเจียน"
    },
    "kandy": {
      "region": "สามเหลี่ยมวัฒนธรรม",
      "tagline": "เมืองหลวงแห่งขุนเขาและวัดพระเขี้ยวแก้วริมทะเลสาบ",
      "summary": "เมืองหลวงแห่งขุนเขาและวัดพระเขี้ยวแก้วริมทะเลสาบ"
    },
    "anuradhapura": {
      "region": "สามเหลี่ยมวัฒนธรรม",
      "tagline": "มหาเจดีย์สีขาวโบราณและต้นพระศรีมหาโพธิ์ศักดิ์สิทธิ์",
      "summary": "มหาเจดีย์สีขาวโบราณและต้นพระศรีมหาโพธิ์ศักดิ์สิทธิ์"
    },
    "dambulla": {
      "region": "สามเหลี่ยมวัฒนธรรม",
      "tagline": "วัดถ้ำหินทองคำประดิษฐานพระพุทธรูป 153 องค์และภาพจิตรกรรม",
      "summary": "วัดถ้ำหินทองคำประดิษฐานพระพุทธรูป 153 องค์และภาพจิตรกรรม"
    },
    "horton-plains": {
      "region": "ที่ราบสูงและไร่ชา",
      "tagline": "ป่าเมฆ ทุ่งหญ้าบนยอดเขา และผาสุดขอบโลก World’s End",
      "summary": "ป่าเมฆ ทุ่งหญ้าบนยอดเขา และผาสุดขอบโลก World’s End"
    },
    "mirissa": {
      "region": "ชายฝั่งตอนใต้",
      "tagline": "ล่องเรือชมวาฬสีน้ำเงิน ชายหาดต้นปาล์ม และจุดชมวิวมิริสสา",
      "summary": "ล่องเรือชมวาฬสีน้ำเงิน ชายหาดต้นปาล์ม และจุดชมวิวมิริสสา"
    },
    "udawalawe": {
      "region": "ซาฟารีสัตว์ป่า",
      "tagline": "ทุ่งหญ้ากว้างที่เป็นบ้านของโขลงช้างป่าธรรมชาติตลอดทั้งปี",
      "summary": "ทุ่งหญ้ากว้างที่เป็นบ้านของโขลงช้างป่าธรรมชาติตลอดทั้งปี"
    },
    "arugam-bay": {
      "region": "เหนือและตะวันออก",
      "tagline": "จุดโต้คลื่นระดับโลกและอ่าวชมพระอาทิตย์ขึ้นฝั่งตะวันออก",
      "summary": "จุดโต้คลื่นระดับโลกและอ่าวชมพระอาทิตย์ขึ้นฝั่งตะวันออก"
    },
    "colombo": {
      "region": "ชายฝั่งตอนใต้",
      "tagline": "ตลาดเมืองหลวง พิพิธภัณฑ์ และทางเดินริมทะเล Galle Face",
      "summary": "ตลาดเมืองหลวง พิพิธภัณฑ์ และทางเดินริมทะเล Galle Face"
    },
    "sri-pada": {
      "region": "ที่ราบสูงและไร่ชา",
      "tagline": "เส้นทางแสวงบุญยามค่ำคืนสู่ยอดเขาศักดิ์สิทธิ์รับแสงแรก",
      "summary": "เส้นทางแสวงบุญยามค่ำคืนสู่ยอดเขาศักดิ์สิทธิ์รับแสงแรก"
    },
    "pinnawala": {
      "region": "ซาฟารีสัตว์ป่า",
      "tagline": "ศูนย์อนุรักษ์ช้างอาบน้ำในแม่น้ำธรรมชาติ Ma Oya",
      "summary": "ศูนย์อนุรักษ์ช้างอาบน้ำในแม่น้ำธรรมชาติ Ma Oya"
    },
    "riverston": {
      "region": "ที่ราบสูงและไร่ชา",
      "tagline": "ช่องเขาสายลม มินิเวิลด์สเอนด์ และน้ำตก Sera Ella",
      "summary": "ช่องเขาสายลม มินิเวิลด์สเอนด์ และน้ำตก Sera Ella"
    },
    "peradeniya": {
      "region": "สามเหลี่ยมวัฒนธรรม",
      "tagline": "สวนพฤกษศาสตร์หลวง ถนนสายต้นปาล์ม และเรือนกล้วยไม้",
      "summary": "สวนพฤกษศาสตร์หลวง ถนนสายต้นปาล์ม และเรือนกล้วยไม้"
    },
    "nonpareil": {
      "region": "ที่ราบสูงและไร่ชา",
      "tagline": "ไร่ชาเก่าแก่ตั้งแต่ปี 1880 และจุดชมวิวทิวเขา 360 องศา",
      "summary": "ไร่ชาเก่าแก่ตั้งแต่ปี 1880 และจุดชมวิวทิวเขา 360 องศา"
    },
    "panadura": {
      "region": "ชายฝั่งตอนใต้",
      "tagline": "ชายฝั่งชมอาทิตย์ตก ทะเลสาบ Bolgoda และวัด Rankoth Viharaya",
      "summary": "ชายฝั่งชมอาทิตย์ตก ทะเลสาบ Bolgoda และวัด Rankoth Viharaya"
    },
    "sinharaja": {
      "region": "ซาฟารีสัตว์ป่า",
      "tagline": "ป่าดิบชื้นมรดกโลกยูเนสโก แหล่งดูนกเฉพาะถิ่นของศรีลังกา",
      "summary": "ป่าดิบชื้นมรดกโลกยูเนสโก แหล่งดูนกเฉพาะถิ่นของศรีลังกา"
    },
    "kanneliya": {
      "region": "ซาฟารีสัตว์ป่า",
      "tagline": "เส้นทางเดินป่าชุ่มชื้น น้ำตก Anagimale และแอ่งน้ำธรรมชาติ",
      "summary": "เส้นทางเดินป่าชุ่มชื้น น้ำตก Anagimale และแอ่งน้ำธรรมชาติ"
    },
    "matale": {
      "region": "สามเหลี่ยมวัฒนธรรม",
      "tagline": "วัดถ้ำโบราณ Aluvihara สวนเครื่องเทศ และทะเลสาบ Sembuwatta",
      "summary": "วัดถ้ำโบราณ Aluvihara สวนเครื่องเทศ และทะเลสาบ Sembuwatta"
    },
    "weligama": {
      "region": "ชายฝั่งตอนใต้",
      "tagline": "หาดคลื่นนุ่มเหมาะฝึกเซิร์ฟ ชาวประมงนั่งไม้ค้ำ และเกาะส่วนตัว",
      "summary": "หาดคลื่นนุ่มเหมาะฝึกเซิร์ฟ ชาวประมงนั่งไม้ค้ำ และเกาะส่วนตัว"
    },
    "thalpe": {
      "region": "ชายฝั่งตอนใต้",
      "tagline": "แอ่งหินปะการังริมชายหาดและวิลล่าริมทะเลบรรยากาศเงียบสงบ",
      "summary": "แอ่งหินปะการังริมชายหาดและวิลล่าริมทะเลบรรยากาศเงียบสงบ"
    },
    "kitulgala": {
      "region": "ที่ราบสูงและไร่ชา",
      "tagline": "ล่องแก่งแม่น้ำ Kelani แคนยอนนิง และหุบเขาป่าฝน",
      "summary": "ล่องแก่งแม่น้ำ Kelani แคนยอนนิง และหุบเขาป่าฝน"
    },
    "ravana-ella": {
      "region": "ที่ราบสูงและไร่ชา",
      "tagline": "น้ำตกหินชั้นสูง 25 เมตรริมช่องเขาเอลลาและถ้ำตำนานทศกัณฐ์",
      "summary": "น้ำตกหินชั้นสูง 25 เมตรริมช่องเขาเอลลาและถ้ำตำนานทศกัณฐ์"
    },
    "devon-ella": {
      "region": "ที่ราบสูงและไร่ชา",
      "tagline": "น้ำตกสูง 97 เมตรกลางหุบเขาไร่ชาสีมรกต",
      "summary": "น้ำตกสูง 97 เมตรกลางหุบเขาไร่ชาสีมรกต"
    },
    "rekawa-turtle": {
      "region": "ชายฝั่งตอนใต้",
      "tagline": "ชายหาดอนุรักษ์เต่าทะเลวางไข่ยามค่ำคืนใกล้ Tangalle",
      "summary": "ชายหาดอนุรักษ์เต่าทะเลวางไข่ยามค่ำคืนใกล้ Tangalle"
    },
    "ambewela": {
      "region": "ที่ราบสูงและไร่ชา",
      "tagline": "ทุ่งหญ้าสีเขียวบนที่ราบสูง ฟาร์มโคนม และสายหมอกเย็นสบาย",
      "summary": "ทุ่งหญ้าสีเขียวบนที่ราบสูง ฟาร์มโคนม และสายหมอกเย็นสบาย"
    },
    "hakgala": {
      "region": "ที่ราบสูงและไร่ชา",
      "tagline": "สวนพฤกษศาสตร์บนเขาปี 1861 เต็มไปด้วยกุหลาบและเฟิร์นเมืองหนาว",
      "summary": "สวนพฤกษศาสตร์บนเขาปี 1861 เต็มไปด้วยกุหลาบและเฟิร์นเมืองหนาว"
    },
    "hiriketiya": {
      "region": "ชายฝั่งตอนใต้",
      "tagline": "อ่าวเซิร์ฟรูปเกือกม้า ล้อมด้วยสวนมะพร้าวและคาเฟ่ริมผา",
      "summary": "อ่าวเซิร์ฟรูปเกือกม้า ล้อมด้วยสวนมะพร้าวและคาเฟ่ริมผา"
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
  window.SERENDIB_LOCALES["th"] = clone;
})();
