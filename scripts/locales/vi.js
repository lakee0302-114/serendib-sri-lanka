(function () {
  window.SERENDIB_LOCALES = window.SERENDIB_LOCALES || {};
  var base = window.SERENDIB_LOCALES.en;
  if (!base) return;
  var clone = JSON.parse(JSON.stringify(base));
  var patch = {
  "meta": {
    "code": "vi",
    "label": "Vietnamese",
    "native": "Tiếng Việt",
    "dir": "ltr",
    "pageTitle": "Seylom Travels | Tour & Lập Lịch Trình Sri Lanka"
  },
  "ui": {
    "brandSub": "Sri Lanka",
    "nav": {
      "atlas": "Điểm đến",
      "compass": "Thời tiết",
      "itineraries": "Lịch trình",
      "journal": "Trà & Nghệ thuật",
      "fieldNotes": "Mẹo hay",
      "myRoute": "Lộ trình",
      "planJourney": "Lập Kế Hoạch",
      "openRouteMobile": "Xem Lộ Trình",
      "deskCoord": "COLOMBO 03 · GALLE ROAD",
      "hotels": "Khách sạn",
      "villas": "Biệt thự",
      "culture": "Ẩm thực & Truyền thống",
      "backExplorer": "← Về trang chủ",
      "skipToContent": "Chuyển đến nội dung chính",
      "travelInfo": "Thông tin du lịch"
    },
    "theme": {
      "toDark": "Chế độ tối",
      "toLight": "Chế độ sáng",
      "darkLabel": "Tối",
      "lightLabel": "Sáng"
    },
    "hero": {
      "coord": "SEYLOM TRAVELS · COLOMBO",
      "titleStart": "Hành Trình Khám Phá",
      "titleEm": "Sri Lanka.",
      "subtitle": "Tài xế kiêm hướng dẫn viên riêng, tàu hỏa qua đồi chè, safari động vật hoang dã và khu nghỉ dưỡng biển.",
      "ctaPrimary": "Khám Phá Điểm Đến",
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
      "titleStart": "Điểm đến nổi bật",
      "titleEm": "tại Sri Lanka",
      "subcopy": "Open any destination for drive times, dining notes, and season tips.",
      "filters": {
        "all": "Tất cả (35)",
        "cultural": "Văn hóa",
        "highlands": "Cao nguyên trà",
        "south": "Bờ biển Nam",
        "wildlife": "Safari hoang dã",
        "northeast": "Bắc & Đông"
      },
      "dossierBtn": "Xem",
      "addStop": "+ Thêm",
      "savedStop": "✓ Đã thêm",
      "nightsUnit": "N",
      "showAllBtn": "Xem tất cả {count} điểm đến",
      "showLessBtn": "Thu gọn",
      "subHint": "Tap any place for photos, travel tips & nearby hotels — or add stops to build your custom route.",
      "searchPlaceholder": "Tìm địa điểm hoặc vùng...",
      "emptyTitle": "No places matched \"{query}\"",
      "emptySub": "Try another region or reset your filters to view all {count} places.",
      "resetBtn": "Show All Places"
    },
    "compass": {
      "eyebrow": "SEASONS",
      "titleStart": "Mùa đẹp nhất",
      "titleEm": "theo từng tháng",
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
      "titleStart": "Lịch trình mẫu",
      "titleEm": "dễ dàng tùy chỉnh",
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
      "title": "Lên kế hoạch hành trình Sri Lanka",
      "closeLabel": "Close trip builder",
      "step1Tab": "1. Ngày & Phong cách",
      "step2Tab": "2. Điểm đến & Lộ trình",
      "step3Tab": "3. Kế hoạch của bạn",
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
      "backBtn": "Quay lại",
      "nextBtn": "Tiếp theo",
      "submitBtn": "Gửi yêu cầu",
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
      "datePlaceholder": "Chọn ngày",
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
      "paceHeading": "Bạn muốn nhịp độ chuyến đi thế nào?",
      "paceRelaxed": "Thư thả",
      "paceBalanced": "Cân bằng",
      "paceExplorer": "Khám phá nhiều nơi",
      "paceShortRelaxed": "Relaxed pace",
      "paceShortBalanced": "Balanced pace",
      "paceShortExplorer": "Explorer pace",
      "groupHeading": "Bạn đi cùng ai?",
      "groupCouple": "Cặp đôi",
      "groupFamily": "Gia đình",
      "groupFriends": "Bạn bè",
      "groupSolo": "Một mình",
      "suggestKicker": "GỢI Ý THEO CÂU TRẢ LỜI CỦA BẠN",
      "suggestDefaultInterests": "Best seasonal highlights",
      "suggestSub": "Swap any stop below, adjust nights, remove places, or tap + in the destination grid to add more.",
      "refreshSuggestBtn": "↻ Làm mới gợi ý",
      "addPlacesBtn": "+ Thêm điểm đến",
      "swapWithLabel": "Đổi sang:",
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
      "navSignIn": "Đăng nhập",
      "navMyTrips": "Hồ sơ của tôi",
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
      "savedPlacesTab": "Địa điểm đã lưu",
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
      "privacy": "Chính sách bảo mật",
      "terms": "Điều khoản dịch vụ",
      "cookieText": "This site uses a session cookie for account sign-in only. No advertising or tracking cookies are used.",
      "cookieOk": "Đã hiểu"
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
      "titleStart": "Khách sạn 3, 4 & 5 sao",
      "titleEm": "gần mỗi điểm đến",
      "subHint": "Search by hotel or destination, filter by stars, or check live dates directly on Booking.com & maps.",
      "searchPlaceholder": "Tìm khách sạn hoặc địa điểm...",
      "filterAll": "Tất cả",
      "filter5": "5-Star Luxury",
      "filter4": "4-Star Boutique",
      "filter3": "3-Star Comfort",
      "allDestinations": "Tất cả điểm đến ({count})",
      "star5": "5-Star",
      "star4": "4-Star",
      "star3": "3-Star",
      "nearPlace": "Gần {place}",
      "checkBooking": "Xem trên Booking.com",
      "showAll": "Xem tất cả {count} khách sạn",
      "showLess": "Thu gọn",
      "emptyTitle": "No hotels matched your current filter",
      "emptySub": "Try switching star rating, choosing All Destinations, or clearing your search text.",
      "resetBtn": "Reset Hotel Filters",
      "browseNear": "Browse Hotels Near {place}"
    },
    "villas": {
      "eyebrow": "PRIVATE VILLAS BY TIER",
      "titleStart": "Biệt thự Cao cấp, Bán cao cấp & Tiết kiệm",
      "titleEm": "gần mỗi điểm đến",
      "subHint": "Handpicked Sri Lankan villas verified on Booking.com — filter by tier or destination, or check live dates.",
      "searchPlaceholder": "Tìm biệt thự hoặc địa điểm...",
      "filterAll": "Tất cả biệt thự",
      "filterLuxury": "Luxury",
      "filterSemi": "Semi-Luxury",
      "filterBudget": "Budget",
      "badgeLuxury": "Luxury Villa",
      "badgeSemi": "Semi-Luxury Villa",
      "badgeBudget": "Budget Villa",
      "showAll": "Xem tất cả {count} biệt thự",
      "showLess": "Thu gọn",
      "emptyTitle": "No villas matched your current filter",
      "emptySub": "Try switching villa tier, choosing All Destinations, or clearing your search text.",
      "resetBtn": "Reset Villa Filters"
    },
    "culture": {
      "eyebrow": "CULINARY & CULTURAL HERITAGE",
      "titleStart": "Ẩm thực Sri Lanka đích thực",
      "titleEm": "& Di sản sống",
      "subHint": "Signature island dishes, centuries-old crafts, and timeless rituals to taste and witness across Sri Lanka.",
      "filterAll": "Tất cả (25)",
      "filterFood": "Món ăn truyền thống (12)",
      "filterHeritage": "Di sản & Thủ công (13)",
      "foodGroupNum": "01 · CULINARY HERITAGE",
      "foodGroupTitle": "Món ăn truyền thống Sri Lanka",
      "foodGroupCount": "12 Món ăn đặc trưng",
      "heritageGroupNum": "02 · ARTS, CRAFTS & RITUALS",
      "heritageGroupTitle": "Di sản văn hóa & Thủ công",
      "heritageGroupCount": "13 Truyền thống sống",
      "badgeFood": "Traditional Cuisine",
      "badgeHeritage": "Living Heritage",
      "explorePlace": "Khám phá {place}",
      "items": {
        "dalada-perahera": {
          "description": "Đại lễ rước Xá lợi Răng Phật linh thiêng lớn nhất tại Kandy, nơi voi chúa rực sáng rước tháp vàng giữa đoàn đuốc copra và tiếng trống truyền thống."
        },
        "rice-and-curry": {
          "description": "Cơm nấu nồi đất truyền thống dùng kèm đậu lăng dhal, mít non hầm gia vị và dừa nạo trộn ớt tươi Pol Sambol."
        },
        "hoppers": {
          "description": "Bánh xèo giòn hình chén làm từ bột gạo lên men và nước cốt dừa, thêm trứng lòng đào và hành rim cay ngọt."
        },
        "kottu-roti": {
          "description": "Món ăn đường phố buổi tối trứ danh: bánh roti băm nhịp nhàng trên chảo gang nóng cùng rau, trứng hoặc gà và sốt cà ri."
        },
        "lamprais": {
          "description": "Đặc sản di sản Hà Lan-Burgher gói lá chuối nướng thơm lừng với cơm nấu nước dùng, thịt viên và cà tím."
        },
        "kiribath": {
          "description": "Cơm nấu nước cốt dừa béo ngậy cắt hình thoi cho dịp lễ Tết, ăn kèm sốt hành ớt lunumiris đậm đà."
        },
        "string-hoppers": {
          "description": "Những vắt bún gạo hấp mềm mịn dùng nóng với nước sốt cốt dừa nghệ dịu nhẹ (kiri hodi) và sambol."
        },
        "jaffna-crab": {
          "description": "Cà ri cua đầm phá miền Bắc nấu cay nồng với bột gia vị rang Jaffna, lá chùm ngây và me chua."
        },
        "curd-treacle-tea": {
          "description": "Sữa chua trâu ủ hũ đất rưới mật thốt nốt kithul, dừa xiêm vàng và trà đen Ceylon vùng cao nguyên."
        },
        "kandyan-dance": {
          "description": "Điệu múa cung đình vùng cao nguyên cổ xưa với mũ bạc Ves lộng lẫy cùng nhịp trống Geta Bera rộn ràng."
        },
        "kolam-masks": {
          "description": "Mặt nạ gỗ kaduru nhẹ chạm khắc thủ công và vẽ màu khoáng tự nhiên nổi tiếng vùng biển Ambalangoda."
        },
        "beeralu-lace": {
          "description": "Nghệ thuật đan ren gối thủ công tinh xảo bằng hàng chục suốt gỗ ven biển Galle từ thế kỷ 16."
        },
        "ceylon-cinnamon": {
          "description": "Quế Ceylon chính gốc được bóc vỏ thủ công từ cành non và cuộn thành từng thanh mảnh vàng óng thơm dịu."
        },
        "dumbara-weaving": {
          "description": "Nghề dệt khung cửi hoa văn hình học thung lũng Dumbara được UNESCO vinh danh và nghệ thuật vẽ sáp ong Batik."
        },
        "pottery-brass": {
          "description": "Gốm đất đỏ vuốt tay nung lò truyền thống và đèn dầu đồng đúc thủ công của vùng cao nguyên trung tâm."
        },
        "stilt-fishing": {
          "description": "Hình ảnh ngư dân ngồi thăng bằng trên cọc gỗ giữa sóng biển nông lúc bình minh và hoàng hôn ở bờ Nam."
        },
        "ayurveda-hela": {
          "description": "Hơn 2.500 năm y học thảo dược bản địa Sri Lanka, liệu pháp nhỏ dầu ấm Shirodhara và xông hơi thảo mộc."
        },
        "watalappan": {
          "description": "Bánh trứng hấp di sản Mã Lai Sri Lanka đậm vị đường thốt nốt kithul, nước cốt dừa đặc, bạch đậu khấu, nhục đậu khấu và hạt điều."
        },
        "konda-kavum": {
          "description": "Bánh lễ Năm Mới làm từ bột gạo rang và mật đường kithul ấm, chiên khéo léo trong dầu dừa tạo chóp đặc trưng."
        },
        "kokis": {
          "description": "Bánh hoa vàng giòn rụm nhúng từ khuôn đồng trong bột gạo, nghệ và nước cốt dừa dùng trong các dịp lễ hội."
        },
        "hot-butter-cuttlefish": {
          "description": "Đặc sản ven biển nổi tiếng của Colombo: mực nang chiên giòn xóc bơ tỏi ớt cay thơm cùng lá cà ri và hành lá."
        },
        "ceylon-gems": {
          "description": "Nghề đãi sỏi sông truyền thống và chế tác đá sapphire xanh Ceylon trứ danh thế giới tại thành phố đá quý Ratnapura."
        },
        "sandakada-pahana": {
          "description": "Bậc đá mặt trăng hình bán nguyệt bằng đá hoa cương tại Anuradhapura chạm khắc tinh xảo hình voi, sư tử, ngựa, ngỗng thiêng và hoa sen."
        },
        "tea-plucking": {
          "description": "Nghệ thuật hái thủ công một tôm hai lá non lúc bình minh trên những đồi trà sương phủ vùng cao nguyên Ceylon."
        },
        "temple-murals": {
          "description": "Trần hang động và tường đền cổ tại Dambulla và Kandy vẽ bằng khoáng sắc tự nhiên tái hiện tích truyện Jataka và hoa sen."
        }
      },
      "showAllFood": "Xem tất cả {count} món ăn truyền thống",
      "showLessFood": "Thu gọn món ăn",
      "showAllHeritage": "Xem tất cả {count} truyền thống sống",
      "showLessHeritage": "Thu gọn truyền thống"
    },
    "stayNotes": {
      "hotel": {
        "beachPool": "Khách sạn {tier} ven biển có hồ bơi và tầm nhìn đại dương gần {place}.",
        "beach": "Khách sạn ven biển {tier} yên bình ngay gần bãi biển {place}.",
        "safari": "Khu nghỉ dưỡng sinh thái {tier} gần khu bảo tồn thiên nhiên {place}.",
        "tea": "Khách sạn cao nguyên {tier} giữa đồi trà và sương núi {place}.",
        "heritage": "Khách sạn di sản {tier} mang kiến trúc đặc sắc gần {place}.",
        "water": "Khu nghỉ {tier} thanh bình hướng hồ và vườn nước gần {place}.",
        "city": "Khách sạn thành phố {tier} tiện nghi hiện đại tại {place}.",
        "pool": "Khách sạn {tier} có hồ bơi và vườn nhiệt đới gần {place}.",
        "garden": "Không gian lưu trú {tier} xanh mát yên tĩnh gần {place}."
      },
      "villa": {
        "beachPool": "{tier} riêng tư có hồ bơi gần bờ biển {place}.",
        "beach": "{tier} yên tĩnh nằm sát biển tại {place}.",
        "safari": "{tier} riêng tư hòa mình giữa thiên nhiên xanh gần {place}.",
        "tea": "{tier} có tầm nhìn toàn cảnh đồi trà và thung lũng {place}.",
        "heritage": "{tier} mang nét kiến trúc truyền thống nhiệt đới gần {place}.",
        "water": "{tier} thanh bình bên mặt nước và cánh đồng gần {place}.",
        "city": "{tier} riêng tư có sân vườn thoáng đãng gần {place}.",
        "pool": "{tier} nhiệt đới có hồ bơi riêng gần {place}.",
        "garden": "{tier} yên ả giữa khu vườn xanh mướt gần {place}."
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
      "short": "Tháng 1",
      "fullName": "Tháng 1",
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
      "short": "Tháng 2",
      "fullName": "Tháng 2",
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
      "short": "Tháng 3",
      "fullName": "Tháng 3",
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
      "short": "Tháng 4",
      "fullName": "Tháng 4",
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
      "short": "Tháng 5",
      "fullName": "Tháng 5",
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
      "short": "Tháng 6",
      "fullName": "Tháng 6",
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
      "short": "Tháng 7",
      "fullName": "Tháng 7",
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
      "short": "Tháng 8",
      "fullName": "Tháng 8",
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
      "short": "Tháng 9",
      "fullName": "Tháng 9",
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
      "short": "Tháng 10",
      "fullName": "Tháng 10",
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
      "short": "Tháng 11",
      "fullName": "Tháng 11",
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
      "short": "Tháng 12",
      "fullName": "Tháng 12",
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
      "region": "Tam giác Văn hóa",
      "tagline": "Pháo đài đá cổ thế kỷ thứ 5 và khu vườn nước hoàng gia",
      "summary": "Pháo đài đá cổ thế kỷ thứ 5 và khu vườn nước hoàng gia"
    },
    "ella": {
      "region": "Cao nguyên Trà",
      "tagline": "Thị trấn miền núi, đồi trà xanh mướt & Cầu Chín Nhịp",
      "summary": "Thị trấn miền núi, đồi trà xanh mướt & Cầu Chín Nhịp"
    },
    "galle": {
      "region": "Bờ biển Nam",
      "tagline": "Pháo đài biển Hà Lan thế kỷ 17 & những con hẻm lát đá cổ",
      "summary": "Pháo đài biển Hà Lan thế kỷ 17 & những con hẻm lát đá cổ"
    },
    "unawatuna": {
      "region": "Bờ biển Nam",
      "tagline": "Vịnh biển hình móng ngựa rợp bóng dừa và làn nước êm ả",
      "summary": "Vịnh biển hình móng ngựa rợp bóng dừa và làn nước êm ả"
    },
    "yala": {
      "region": "Thiên nhiên Hoang dã",
      "tagline": "Safari ngắm báo hoa mai, gấu lười và thiên nhiên ven biển",
      "summary": "Safari ngắm báo hoa mai, gấu lười và thiên nhiên ven biển"
    },
    "kumana": {
      "region": "Thiên nhiên Hoang dã",
      "tagline": "Đầm phá ngập nước và thiên đường chim nước di cư phía đông",
      "summary": "Đầm phá ngập nước và thiên đường chim nước di cư phía đông"
    },
    "nuwara-eliya": {
      "region": "Cao nguyên Trà",
      "tagline": "Đồi trà bậc thang xanh ngọc, khí hậu mát lạnh & biệt thự cổ",
      "summary": "Đồi trà bậc thang xanh ngọc, khí hậu mát lạnh & biệt thự cổ"
    },
    "trinco-jaffna": {
      "region": "Bắc & Đông",
      "tagline": "Cảng biển tự nhiên sâu, đền trên vách đá & văn hóa phương Bắc",
      "summary": "Cảng biển tự nhiên sâu, đền trên vách đá & văn hóa phương Bắc"
    },
    "nilaveli": {
      "region": "Bắc & Đông",
      "tagline": "Bãi cát trắng mịn & rạn san hô đảo Pigeon tuyệt đẹp",
      "summary": "Bãi cát trắng mịn & rạn san hô đảo Pigeon tuyệt đẹp"
    },
    "kandy": {
      "region": "Tam giác Văn hóa",
      "tagline": "Cố đô miền núi & Chùa Răng Phật linh thiêng bên hồ",
      "summary": "Cố đô miền núi & Chùa Răng Phật linh thiêng bên hồ"
    },
    "anuradhapura": {
      "region": "Tam giác Văn hóa",
      "tagline": "Những bảo tháp trắng cổ kính & cây Bồ Đề Sri Maha linh thiêng",
      "summary": "Những bảo tháp trắng cổ kính & cây Bồ Đề Sri Maha linh thiêng"
    },
    "dambulla": {
      "region": "Tam giác Văn hóa",
      "tagline": "Chùa hang đá vàng với 153 tượng Phật và bích họa cổ",
      "summary": "Chùa hang đá vàng với 153 tượng Phật và bích họa cổ"
    },
    "horton-plains": {
      "region": "Cao nguyên Trà",
      "tagline": "Rừng mây mù, thảo nguyên núi cao & vách đá Tận cùng Thế giới",
      "summary": "Rừng mây mù, thảo nguyên núi cao & vách đá Tận cùng Thế giới"
    },
    "mirissa": {
      "region": "Bờ biển Nam",
      "tagline": "Ngắm cá voi xanh, bãi biển rợp dừa & Đồi Cây Dừa nổi tiếng",
      "summary": "Ngắm cá voi xanh, bãi biển rợp dừa & Đồi Cây Dừa nổi tiếng"
    },
    "udawalawe": {
      "region": "Thiên nhiên Hoang dã",
      "tagline": "Đồng cỏ rộng lớn nơi những đàn voi hoang dã tự do sinh sống",
      "summary": "Đồng cỏ rộng lớn nơi những đàn voi hoang dã tự do sinh sống"
    },
    "arugam-bay": {
      "region": "Bắc & Đông",
      "tagline": "Điểm lướt sóng nổi tiếng Ấn Độ Dương & vịnh đón bình minh",
      "summary": "Điểm lướt sóng nổi tiếng Ấn Độ Dương & vịnh đón bình minh"
    },
    "colombo": {
      "region": "Bờ biển Nam",
      "tagline": "Thủ đô sôi động với chợ truyền thống, bảo tàng & bờ biển Galle Face",
      "summary": "Thủ đô sôi động với chợ truyền thống, bảo tàng & bờ biển Galle Face"
    },
    "sri-pada": {
      "region": "Cao nguyên Trà",
      "tagline": "Hành hương đêm lên đỉnh núi thiêng đón bình minh rực rỡ",
      "summary": "Hành hương đêm lên đỉnh núi thiêng đón bình minh rực rỡ"
    },
    "pinnawala": {
      "region": "Thiên nhiên Hoang dã",
      "tagline": "Khu bảo tồn đàn voi tắm sông thanh bình bên dòng Ma Oya",
      "summary": "Khu bảo tồn đàn voi tắm sông thanh bình bên dòng Ma Oya"
    },
    "riverston": {
      "region": "Cao nguyên Trà",
      "tagline": "Đèo núi lộng gió, Mini World’s End & thác nước Sera Ella",
      "summary": "Đèo núi lộng gió, Mini World’s End & thác nước Sera Ella"
    },
    "peradeniya": {
      "region": "Tam giác Văn hóa",
      "tagline": "Vườn bách thảo hoàng gia với đại lộ cọ và nhà hoa lan quý",
      "summary": "Vườn bách thảo hoàng gia với đại lộ cọ và nhà hoa lan quý"
    },
    "nonpareil": {
      "region": "Cao nguyên Trà",
      "tagline": "Đồn điền trà lịch sử từ năm 1880 & sườn núi mờ sương",
      "summary": "Đồn điền trà lịch sử từ năm 1880 & sườn núi mờ sương"
    },
    "panadura": {
      "region": "Bờ biển Nam",
      "tagline": "Bờ biển hoàng hôn vàng, hồ Bolgoda & chùa cổ Rankoth Viharaya",
      "summary": "Bờ biển hoàng hôn vàng, hồ Bolgoda & chùa cổ Rankoth Viharaya"
    },
    "sinharaja": {
      "region": "Thiên nhiên Hoang dã",
      "tagline": "Rừng mưa nguyên sinh Di sản UNESCO giàu loài chim đặc hữu",
      "summary": "Rừng mưa nguyên sinh Di sản UNESCO giàu loài chim đặc hữu"
    },
    "kanneliya": {
      "region": "Thiên nhiên Hoang dã",
      "tagline": "Đường mòn rừng nhiệt đới, thác Anagimale & hồ nước tự nhiên",
      "summary": "Đường mòn rừng nhiệt đới, thác Anagimale & hồ nước tự nhiên"
    },
    "matale": {
      "region": "Tam giác Văn hóa",
      "tagline": "Chùa hang cổ Aluvihara, vườn gia vị thơm & hồ Sembuwatta",
      "summary": "Chùa hang cổ Aluvihara, vườn gia vị thơm & hồ Sembuwatta"
    },
    "weligama": {
      "region": "Bờ biển Nam",
      "tagline": "Sóng êm lý tưởng để học lướt ván & ngư dân câu cá trên kheo gỗ",
      "summary": "Sóng êm lý tưởng để học lướt ván & ngư dân câu cá trên kheo gỗ"
    },
    "thalpe": {
      "region": "Bờ biển Nam",
      "tagline": "Hồ đá san hô tự nhiên ven biển & chuỗi biệt thự nghỉ dưỡng",
      "summary": "Hồ đá san hô tự nhiên ven biển & chuỗi biệt thự nghỉ dưỡng"
    },
    "kitulgala": {
      "region": "Cao nguyên Trà",
      "tagline": "Chèo thuyền vượt thác sông Kelani, canyoning & hẻm núi rừng mưa",
      "summary": "Chèo thuyền vượt thác sông Kelani, canyoning & hẻm núi rừng mưa"
    },
    "ravana-ella": {
      "region": "Cao nguyên Trà",
      "tagline": "Thác nước tầng cao 25m bên đèo Ella gắn liền truyền thuyết Ravana",
      "summary": "Thác nước tầng cao 25m bên đèo Ella gắn liền truyền thuyết Ravana"
    },
    "devon-ella": {
      "region": "Cao nguyên Trà",
      "tagline": "Thác nước cao 97m tuyệt đẹp giữa những sườn đồi trà xanh",
      "summary": "Thác nước cao 97m tuyệt đẹp giữa những sườn đồi trà xanh"
    },
    "rekawa-turtle": {
      "region": "Bờ biển Nam",
      "tagline": "Bãi biển bảo tồn rùa biển đẻ trứng ban đêm gần Tangalle",
      "summary": "Bãi biển bảo tồn rùa biển đẻ trứng ban đêm gần Tangalle"
    },
    "ambewela": {
      "region": "Cao nguyên Trà",
      "tagline": "Đồng cỏ cao nguyên xanh mướt, trang trại bò sữa & sương mù",
      "summary": "Đồng cỏ cao nguyên xanh mướt, trang trại bò sữa & sương mù"
    },
    "hakgala": {
      "region": "Cao nguyên Trà",
      "tagline": "Vườn hoa miền núi từ năm 1861 với hoa hồng và dương xỉ dưới chân núi Hakgala",
      "summary": "Vườn hoa miền núi từ năm 1861 với hoa hồng và dương xỉ dưới chân núi Hakgala"
    },
    "hiriketiya": {
      "region": "Bờ biển Nam",
      "tagline": "Vịnh lướt sóng hình móng ngựa giữa rừng dừa và quán cà phê ven vách đá",
      "summary": "Vịnh lướt sóng hình móng ngựa giữa rừng dừa và quán cà phê ven vách đá"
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
  window.SERENDIB_LOCALES["vi"] = clone;
})();
