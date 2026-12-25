(function () {
  window.SERENDIB_LOCALES = window.SERENDIB_LOCALES || {};
  var base = window.SERENDIB_LOCALES.en;
  if (!base) return;
  var clone = JSON.parse(JSON.stringify(base));
  var patch = {
  "meta": {
    "code": "si",
    "label": "Sinhala",
    "native": "සිංහල",
    "dir": "ltr",
    "pageTitle": "Seylom Travels | ශ්‍රී ලංකා සංචාර සහ ගමන් සැලසුම්"
  },
  "ui": {
    "brandSub": "ශ්‍රී ලංකා",
    "nav": {
      "atlas": "ස්ථාන",
      "compass": "කාලගුණය",
      "itineraries": "නිදසුන් ගමන්",
      "journal": "කතාන්දර",
      "fieldNotes": "උපදෙස්",
      "myRoute": "තෝරාගත්",
      "planJourney": "ගමන සැලසුම් කරන්න",
      "openRouteMobile": "තෝරාගත් ස්ථාන බලන්න",
      "deskCoord": "COLOMBO 03 · GALLE ROAD",
      "hotels": "හෝටල්",
      "villas": "විලා",
      "culture": "ආහාර සහ උරුමයන්",
      "backExplorer": "← මුල් පිටුවට",
      "skipToContent": "ප්‍රධාන අන්තර්ගතයට යන්න",
      "travelInfo": "සංචාරක තොරතුරු"
    },
    "theme": {
      "toDark": "රාත්‍රී තේමාවට මාරු වන්න",
      "toLight": "දිවා තේමාවට මාරු වන්න",
      "darkLabel": "රාත්‍රී",
      "lightLabel": "දිවා"
    },
    "hero": {
      "coord": "SEYLOM TRAVELS · කොළඹ",
      "titleStart": "ශ්‍රී ලංකාව පුරා ඔබේ",
      "titleEm": "සුන්දර සංචාරය.",
      "subtitle": "පෞද්ගලික රියදුරු-මාර්ගෝපදේශකයන්, කඳුරට දුම්රිය ගමන්, වනජීවී සෆාරි සහ වෙරළබඩ නවාතැන්.",
      "ctaPrimary": "ස්ථාන ගවේෂණය කරන්න",
      "ctaSecondary": "මාසය අනුව කාලගුණය",
      "plate": "SIGIRIYA",
      "area": "ISLAND ATLAS",
      "calendar": "YEAR-ROUND SUN"
    },
    "finder": {
      "monthLabel": "මාසය",
      "focusLabel": "කලාපය",
      "paceLabel": "ගමන් මග",
      "submit": "ස්ථාන සොයන්න",
      "focusOptions": {
        "all": "මුළු දිවයිනම",
        "cultural": "පෞරාණික නගර",
        "highlands": "තේ වතු සහ දුම්රිය",
        "south": "දකුණු වෙරළ",
        "wildlife": "වනජීවී සෆාරි",
        "northeast": "ත්‍රිකුණාමලය සහ නිලාවේලි"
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
      "eyebrow": "සංචාරක ස්ථාන",
      "titleStart": "දිවයින පුරා සුවිශේෂී",
      "titleEm": "ස්ථාන 35ක්",
      "subcopy": "ගමන් කාලය, ආහාර සහ හොඳම කාලගුණය බැලීමට ඕනෑම ස්ථානයක් විවෘත කරන්න.",
      "filters": {
        "all": "සියල්ල (40)",
        "surf": "සර්ෆින්",
        "cultural": "සංස්කෘතික",
        "highlands": "කඳුරට",
        "south": "දකුණු සහ බස්නාහිර",
        "wildlife": "වනජීවී",
        "northeast": "උතුරු සහ නැගෙනහිර"
      },
      "dossierBtn": "විස්තර",
      "addStop": "+ එක් කරන්න",
      "savedStop": "✓ එක් කළා",
      "nightsUnit": "රා",
      "showAllBtn": "ස්ථාන {count}ම පෙන්වන්න",
      "showLessBtn": "අඩුවෙන් පෙන්වන්න",
      "subHint": "ඡායාරූප, විස්තර සහ අවට හෝටල් බැලීමට ඕනෑම ස්ථානයක් ඔබන්න — නැතහොත් ඔබේ ගමනට එක් කරන්න.",
      "searchPlaceholder": "ස්ථානය හෝ පළාත සොයන්න...",
      "emptyTitle": "\"{query}\" සඳහා ස්ථාන හමු නොවීය",
      "emptySub": "වෙනත් පළාතක් තෝරන්න නැතහොත් සියලු ස්ථාන {count} බැලීමට පෙරහන් ඉවත් කරන්න.",
      "resetBtn": "සියලු ස්ථාන පෙන්වන්න"
    },
    "compass": {
      "eyebrow": "කාලගුණය",
      "titleStart": "හොඳම සංචාරක කාලය",
      "titleEm": "මාසය අනුව",
      "subcopy": "මෝසම් දෙක නිසා වසරේ සෑම මාසයකම දිවයිනේ එක් පැත්තක් හෝ හොඳින් හිරු එළිය සහිතයි. ඔබේ මාසය තෝරා බලන්න.",
      "seasonKey": "කාලගුණ මාර්ගෝපදේශය",
      "legendOptimal": "වියළි සහ හිරු එළිය",
      "legendGood": "බොහෝ දුරට වියළි",
      "legendCaution": "මෝසම් වැසි",
      "verdictSuffix": "WEATHER",
      "culturalCalendar": "EVENTS",
      "zones": {
        "south": "දකුණ සහ යාල",
        "highlands": "කඳුරට සහ තේ",
        "cultural": "පෞරාණික නගර",
        "northeast": "උතුරු සහ නැගෙනහිර"
      },
      "tapHint": "ගැළපෙන ස්ථාන බැලීමට සිතියමේ හෝ කාඩ්පත්වල ඕනෑම කලාපයක් ඔබන්න.",
      "exploreJump": "ස්ථාන බලන්න"
    },
    "itineraries": {
      "eyebrow": "ගමන් මාර්ග",
      "titleStart": "නිදසුන් සංචාර",
      "titleEm": "ඔබට ගැළපෙන ලෙස වෙනස් කරන්න",
      "subcopy": "ඕනෑම ගමන් මාර්ගයක් Planner වෙත ගෙන ඔබට කැමති පරිදි ස්ථාන වෙනස් කරගන්න.",
      "adoptBtn": "මෙම ගමන් මග ගන්න"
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
      "eyebrow": "උපදෙස්",
      "titleStart": "සංචාරක තොරතුරු",
      "titleEm": "කොළඹ කාර්යාලයෙන්",
      "subcopy": "අපගේ පළපුරුදු රියදුරන් සහ සංචාරක උපදේශකයන්ගෙන් වැදගත් උපදෙස්."
    },
    "contact": {
      "eyebrow": "සැලසුම් කරන්න",
      "titleStart": "ඔබේ ශ්‍රී ලංකා ගමන",
      "titleEm": "සැලසුම් කරන්න",
      "subcopy": "ඔබේ දින සහ තෝරාගත් ස්ථාන යොමු කිරීමට මිනිත්තු දෙකක් පමණි.",
      "shortlistLabel": "තෝරාගත් ස්ථාන",
      "emptyShortlist": "තවම ස්ථාන තෝරා නැත. ඉහතින් + එක් කරන්න ඔබන්න.",
      "nightsSuggested": "රාත්‍රී",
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
      "copyBtn": "ගමන් මග පිටපත් කරන්න",
      "briefReady": "Brief Ready",
      "briefPrefix": "Ayubowan",
      "briefBody": "Your outline for",
      "briefMid": "covering",
      "briefSuffix": "is saved.",
      "launchBtn": "Trip Planner විවෘත කරන්න"
    },
    "entry": {
      "heading": "පැමිණීමට පෙර: වීසා සහ ඇතුළුවීමේ තොරතුරු",
      "etaRule": "ශ්‍රී ලංකාවට පැමිණීමට පෙර අනුමත ETA (විද්‍යුත් ගමන් අවසරය) ලබාගත යුතුය.",
      "freeRule": "{date} සිට රටවල් 40ක පුරවැසියන්ට දින 30ක සංචාරක ETA ගාස්තුවකින් තොරව හිමිවේ (අයදුම් කිරීම අනිවාර්ය වේ).",
      "passport": "ඔබේ ගමන් බලපත්‍රය පැමිණෙන දින සිට අවම වශයෙන් මාස 6ක් වලංගු විය යුතුය.",
      "ticket": "ආපසු යාමේ ගුවන් ටිකට්පතක් සහ ප්‍රමාණවත් මුදල් තිබිය යුතුය.",
      "countries": "රටවල් 40 බලන්න",
      "official": "නිල වෙබ් අඩවියෙන් අයදුම් කරන්න: eta.gov.lk",
      "checked": "පරීක්ෂා කළ දිනය: {date}. නවතම නීති සඳහා නිල වෙබ් අඩවිය බලන්න."
    },
    "planner": {
      "presetHeading": "සූදානම් කළ ගමන් මාර්ගයකින් අරඹන්න",
      "presetHint": "එකක් තෝරා පසුව වෙනස් කරන්න, නැතහොත් පියවර 2 හි ඔබට කැමති ස්ථාන තෝරන්න.",
      "sendIntro": "ඔබේ නම සහ විද්‍යුත් තැපෑල ඇතුළත් කර යොමු කරන්න. මෙම වෙබ් අඩවියෙන් මුදල් අය නොකෙරේ.",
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
      "title": "ඔබේ ශ්‍රී ලංකා සංචාරය සැලසුම් කරන්න",
      "closeLabel": "Close trip builder",
      "step1Tab": "1. දින සහ විලාසය",
      "step2Tab": "2. ස්ථාන සහ ගමන් මග",
      "step3Tab": "3. ඔබේ සැලැස්ම",
      "statusHeading": "ඔබ දැනට සිටින තත්ත්වය",
      "statusBefore": "පැමිණීමට පෙර",
      "statusInIsland": "දැනටමත් ශ්‍රී ලංකාවේ",
      "startHubLabel": "ගමන ආරම්භ කරන්නේ",
      "hubs": {
        "cmbAirport": "ගුවන්තොටුපළ (CMB)",
        "colombo": "කොළඹ නගරය",
        "negombo": "මීගමුව වෙරළ",
        "kandy": "මහනුවර",
        "galle": "ගාල්ල / දකුණ"
      },
      "otherHubPlaceholder": "උදා: ඇල්ල, සීගිරිය, ත්‍රිකුණාමලය...",
      "dateLabel": "පැමිණෙන දිනය",
      "departureDateLabel": "පිටත්වන දිනය",
      "dateAny": "නම්‍යශීලී",
      "clearStops": "මකන්න",
      "monthHeading": "සංචාරය කිරීමට බලාපොරොත්තු වන මාසය",
      "destinationsHeading": "ස්ථාන තෝරන්න, අනුපිළිවෙළ සහ රාත්‍රී ගණන සකසන්න ({count}ක් තෝරා ඇත)",
      "filterAll": "All (20)",
      "travelersLabel": "සංචාරකයන් ගණන",
      "nightsAutoHint": "යෝජිත කාලය: රාත්‍රී {nights}",
      "stayHeading": "නවාතැන් ගැනීමට කැමති කොහේද?",
      "stays": {
        "hotels": {
          "title": "හෝටල් (තරු 3 / 4 / 5)",
          "sub": "සෑම ස්ථානයක් අසලම තෝරාගත් තරු හෝටල්"
        },
        "boutique": {
          "title": "විලා (සුඛෝපභෝගී / අර්ධ / අයවැය)",
          "sub": "පෞද්ගලික තටාක සහිත සහ සුවපහසු විලා"
        },
        "teaSanctuary": {
          "title": "තේ බංගලා සහ සෆාරි ලොජ්",
          "sub": "කඳුරට වතු බංගලා සහ වනජීවී කඳවුරු"
        },
        "honest": {
          "title": "සුවපහසු බුටික් නවාතැන්",
          "sub": "පරිසර හිතකාමී සහ දේශීය නවාතැන්"
        }
      },
      "transportHeading": "ගමන් කිරීමට කැමති ආකාරය?",
      "transports": {
        "chauffeur": "පෞද්ගලික මෝටර් රථය + රියදුරු",
        "rail": "කඳුරට දුම්රිය + මෝටර් රථය",
        "suv": "4x4 සෆාරි ජීප් + රියදුරු"
      },
      "foodHeading": "ආහාර රුචිකත්වය",
      "foodStyles": {
        "local": "බත් සහ කරි",
        "street": "ආප්ප සහ වීදි ආහාර",
        "seafood": "නැවුම් මුහුදු ආහාර",
        "cafe": "කැෆේ සහ නිර්මාංශ"
      },
      "interestsHeading": "ඔබ වඩාත්ම කැමති මොනවාටද?",
      "routeOrderHeading": "තෝරාගත් ස්ථාන, නවාතැන් සහ ප්‍රවාහනය",
      "seeLabel": "බලන්න",
      "eatLabel": "ආහාර",
      "transferLabel": "ගමන",
      "dayPrefix": "දින",
      "scenicRailBadge": "Scenic Train",
      "roadBadge": "Road",
      "reviewHeading": "දිනෙන් දින ගමන් සැලැස්ම",
      "saveConciergeHeading": "ඔබේ ගමන් සැලැස්ම යොමු කරන්න",
      "nameLabel": "ඔබේ නම",
      "emailLabel": "විද්‍යුත් තැපෑල (Email)",
      "originLabel": "පැමිණෙන රට / නගරය (අත්‍යවශ්‍ය නොවේ)",
      "originPlaceholder": "London / Dubai / Singapore",
      "notesLabel": "වෙනත් විශේෂ ඉල්ලීම් (අත්‍යවශ්‍ය නොවේ)",
      "notesPlaceholder": "Dietary needs, special occasion, room style...",
      "summaryTitle": "ඔබේ ගමන් සාරාංශය",
      "summaryStops": "තෝරාගත් ස්ථාන",
      "summaryNoStops": "පියවර 2 හි ස්ථාන තෝරා එක් කරන්න.",
      "summaryMonsoon": "කාලගුණය",
      "summaryMetaTravelers": "අමුත්තන්",
      "summaryMetaNights": "රාත්‍රී",
      "summaryMetaStay": "නවාතැන",
      "backBtn": "ආපසු",
      "nextBtn": "ඊළඟ පියවර",
      "submitBtn": "මගේ ගමන් සැලැස්ම යවන්න",
      "submittingBtn": "යවමින් පවතී...",
      "stepCounter": "පියවර 3න් {step}",
      "confirmedBadge": "REQUEST SENT",
      "confirmedHeading": "Ayubowan, {name}. We have received your trip request.",
      "confirmedSub": "Your reference number is {ref}. Please keep it.",
      "copySummaryBtn": "සැලැස්ම පිටපත් කරන්න",
      "printBtn": "මුද්‍රණය / PDF",
      "editBtn": "වෙනස් කරන්න",
      "doneBtn": "අවසන්",
      "otherOption": "වෙනත්",
      "otherStaySub": "Type your custom stay preference",
      "otherStayPlaceholder": "e.g. Homestead, Airbnb, Ayurveda retreat...",
      "otherTransportPlaceholder": "e.g. Private van, tuk-tuk, domestic flight...",
      "otherFoodPlaceholder": "e.g. Halal, gluten-free, vegan, fine dining...",
      "otherInterestPlaceholder": "e.g. Surfing, wellness, photography...",
      "datePlaceholder": "දිනය තෝරන්න",
      "hotelStarLabel": "හෝටල් තරු මට්ටම",
      "starAll": "සියල්ල (3★–5★)",
      "star5": "★ තරු 5",
      "star4": "★ තරු 4",
      "star3": "★ තරු 3",
      "villaTierLabel": "විලා මට්ටම",
      "villaAll": "සියලු විලා",
      "villaLuxury": "★ සුඛෝපභෝගී",
      "villaSemi": "★ අර්ධ-සුඛෝපභෝගී",
      "villaBudget": "★ අයවැය",
      "paceHeading": "ගමනේ වේගය කෙසේ විය යුතුද?",
      "paceRelaxed": "විවේකී (ස්ථාන අඩු, නිදහස් උදෑසන)",
      "paceBalanced": "සමබර (සංචාරය සහ විවේකය)",
      "paceExplorer": "ගවේෂණශීලී (වැඩි ස්ථාන ගණනක්)",
      "paceShortRelaxed": "විවේකී ගමනක්",
      "paceShortBalanced": "සමබර ගමනක්",
      "paceShortExplorer": "ගවේෂණශීලී ගමනක්",
      "groupHeading": "සංචාරය කරන්නේ කවුරුන් සමඟද?",
      "groupCouple": "යුවළක්",
      "groupFamily": "පවුලේ අය",
      "groupFriends": "මිතුරන්",
      "groupSolo": "තනිවම",
      "suggestKicker": "ඔබේ පිළිතුරුවලට ගැළපෙන යෝජනා",
      "suggestDefaultInterests": "කාලගුණයට ගැළපෙන හොඳම ස්ථාන",
      "suggestSub": "පහත ඕනෑම ස්ථානයක් මාරු කරන්න, රාත්‍රී ගණන වෙනස් කරන්න, හෝ පහළ ලැයිස්තුවෙන් + ඔබා තවත් ස්ථාන එක් කරන්න.",
      "refreshSuggestBtn": "↻ නව යෝජනා ලබාගන්න",
      "addPlacesBtn": "+ තවත් ස්ථාන එක් කරන්න",
      "swapWithLabel": "මාරු කරන්න:",
      "bookLabel": "වෙන් කරන්න",
      "otherNearby": "අවට වෙනත් නවාතැන්",
      "reorderHint": "අනුපිළිවෙළ වෙනස් කිරීමට ↑ ↓ භාවිතා කරන්න",
      "autoOrderBtn": "කෙටිම මගට සකසන්න",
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
      "navSignIn": "පිවිසෙන්න",
      "navMyTrips": "මගේ ගිණුම",
      "navAccountMobile": "මගේ ගිණුම සහ පිවිසුම",
      "kicker": "මගේ ගිණුම",
      "authTitle": "ඔබේ ගමන් බැලීමට පිවිසෙන්න",
      "authSub": "ඕනෑම උපාංගයකින් ඔබ සුරැකි ගමන් සැලසුම් බැලීමට පිවිසෙන්න.",
      "googleBtn": "Google මඟින් පිවිසෙන්න",
      "orEmailDivider": "නැතහොත් විද්‍යුත් තැපෑලෙන්",
      "tabSignIn": "පිවිසෙන්න",
      "tabSignUp": "ගිණුමක් සාදන්න",
      "nameLabel": "සම්පූර්ණ නම",
      "emailLabel": "විද්‍යුත් තැපෑල",
      "passwordLabel": "මුරපදය (අවම අකුරු 6)",
      "forgotBtn": "මුරපදය අමතකද?",
      "signInBtn": "පිවිසෙන්න",
      "createAccountBtn": "ගිණුම සාදන්න",
      "signOutBtn": "ඉවත් වන්න",
      "dashboardTitle": "මගේ ගිණුම",
      "editProfileBtn": "තොරතුරු වෙනස් කරන්න",
      "saveProfileBtn": "සුරකින්න",
      "cancelBtn": "අවලංගු කරන්න",
      "phoneLabel": "Phone / WhatsApp",
      "countryLabel": "Country / City",
      "preferencesLabel": "Travel Style / Notes",
      "profileSavedToast": "Profile updated!",
      "tripsSectionTitle": "සංචාර සැලසුම්",
      "planNewBtn": "නව ගමනක් සැලසුම් කරන්න",
      "emptyTitle": "තවම සුරැකි ගමන් නැත",
      "emptySub": "Trip Planner මඟින් ගමනක් සැලසුම් කර සුරකින්න.",
      "viewTripBtn": "සම්පූර්ණ සැලැස්ම",
      "loadPlannerBtn": "Planner හි වෙනස් කරන්න",
      "deleteTripBtn": "මකන්න",
      "backListBtn": "All Saved Trips",
      "saveSuccessToast": "Trip saved to your My Trips library!",
      "savePendingBanner": "Sign in or create a free account to save this trip and open it anytime.",
      "savePendingBtn": "Sign In / Save to My Trips",
      "signedInAutoSave": "Signed in as {email}. Saves automatically to My Trips.",
      "viewInMyTripsBtn": "View in My Trips",
      "savedPlacesTab": "තෝරාගත් ස්ථාන",
      "savedPlacesTitle": "ඔබ තෝරාගත් ශ්‍රී ලංකාවේ ස්ථාන",
      "savedPlacesSub": "ගවේෂණය කරන අතරතුර ඔබේ ගමන් ලැයිස්තුවට එක් කළ ස්ථාන.",
      "browsePlacesBtn": "ස්ථාන බලන්න",
      "planWithRouteBtn": "මෙම ස්ථාන සමඟ සැලසුම් කරන්න",
      "noSavedPlacesTitle": "තවම තෝරාගත් ස්ථාන නැත",
      "noSavedPlacesSub": "ඕනෑම ස්ථානයක \"+ එක් කරන්න\" ඔබා ඔබේ ලැයිස්තුව සාදාගන්න.",
      "profileHint": "Your contact details and travel style preferences are pre-filled when planning new trips.",
      "resetEmailBtn": "Send Password Reset Email",
      "showPw": "පෙන්වන්න",
      "hidePw": "සඟවන්න"
    },
    "footer": {
      "blurb": "කොළඹ 03 ගාලු පාරේ පිහිටි ශ්‍රී ලාංකික සංචාරක ආයතනය. පෞද්ගලික මෝටර් රථ, කඳුරට දුම්රිය ගමන් සහ තෝරාගත් නවාතැන්.",
      "greeting": "ආයුබෝවන් · வணக்கம் · WELCOME",
      "colExplore": "මෙනුව",
      "colRegions": "ප්‍රධාන කලාප",
      "colDesk": "සම්බන්ධ වන්න",
      "deskNote": "Colombo 03 · Kandy · Galle",
      "copyright": "© 2026 Seylom Travels & Tours. All Rights Reserved.",
      "privacy": "පෞද්ගලිකත්ව ප්‍රතිපත්තිය",
      "terms": "සේවා කොන්දේසි",
      "cookieText": "මෙම වෙබ් අඩවිය ගිණුම් පිවිසුම සඳහා පමණක් කුකියක් භාවිතා කරයි. වෙළඳ දැන්වීම් කුකීස් භාවිතා නොකෙරේ.",
      "cookieOk": "හරි"
    },
    "dossier": {
      "kickerPrefix": "ස්ථාන තොරතුරු",
      "elevation": "උස",
      "fromColombo": "කොළඹ සිට",
      "primeWindow": "හොඳම කාලය",
      "bestDaylight": "හොඳම වේලාව",
      "highlightsHeading": "විශේෂාංග",
      "atTable": "Table:",
      "etiquette": "Etiquette:",
      "locationHeading": "සිතියම් පිහිටීම",
      "openGoogleMaps": "Google සිතියම",
      "openAppleMaps": "Apple සිතියම",
      "nightsRec": "යෝජිත රාත්‍රී",
      "addBtn": "+ ගමනට එක් කරන්න",
      "removeBtn": "✓ එක් කළා (ඉවත් කරන්න)"
    },
    "routeSheet": {
      "kicker": "තෝරාගත් මග",
      "title": "ඔබේ ශ්‍රී ලංකා ගමන් මග",
      "recommendedPace": "ESTIMATED PACE",
      "clearBtn": "මකන්න",
      "sendBtn": "සැලසුම් කරන්න",
      "emptyText": "ඔබේ ගමන් මග හිස්ය. ඉහත ස්ථාන වලින් තෝරා එක් කරන්න.",
      "browseBtn": "ස්ථාන බලන්න",
      "introText": "Reorder or trim anytime, then send straight to the planning form.",
      "stopLabel": "STOP",
      "removeStop": "ඉවත් කරන්න",
      "nightsLabel": "රාත්‍රී",
      "stopsLabel": "ස්ථාන"
    },
    "toasts": {
      "removed": "{name} ඉවත් කළා",
      "added": "{name} එක් කළා",
      "matched": "Matched {month} weather",
      "loadedRoute": "Loaded {title}",
      "cleared": "ගමන් මග මැකුවා",
      "copied": "පිටපත් කළා",
      "copyFallback": "Save stops first to copy",
      "compiled": "Brief {ref} ready",
      "langChanged": "සිංහල භාෂාවට මාරු විය"
    },
    "hotels": {
      "eyebrow": "නවාතැන් වර්ගීකරණය",
      "titleStart": "තරු 3, තරු 4 සහ තරු 5 හෝටල්",
      "titleEm": "සෑම ස්ථානයක් අසලම",
      "subHint": "හෝටලය හෝ ස්ථානය අනුව සොයන්න, තරු මට්ටම අනුව තෝරන්න, හෝ Booking.com හි දින පරීක්ෂා කරන්න.",
      "searchPlaceholder": "හෝටලය හෝ ස්ථානය සොයන්න...",
      "filterAll": "සියලු හෝටල්",
      "filter5": "තරු 5 සුඛෝපභෝගී",
      "filter4": "තරු 4 බුටික්",
      "filter3": "තරු 3 පහසුකම්",
      "allDestinations": "සියලු ස්ථාන ({count})",
      "star5": "තරු 5",
      "star4": "තරු 4",
      "star3": "තරු 3",
      "nearPlace": "{place} අසල",
      "checkBooking": "Booking.com හි බලන්න",
      "showAll": "හෝටල් {count}ම පෙන්වන්න",
      "showLess": "හෝටල් අඩුවෙන් පෙන්වන්න",
      "emptyTitle": "ගැළපෙන හෝටල් හමු නොවීය",
      "emptySub": "තරු මට්ටම වෙනස් කරන්න හෝ සියලු ස්ථාන තෝරන්න.",
      "resetBtn": "හෝටල් පෙරහන් ඉවත් කරන්න",
      "browseNear": "{place} අසල හෝටල් බලන්න"
    },
    "villas": {
      "eyebrow": "පෞද්ගලික විලා නවාතැන්",
      "titleStart": "සුඛෝපභෝගී, අර්ධ-සුඛෝපභෝගී සහ අයවැය විලා",
      "titleEm": "සෑම ස්ථානයක් අසලම",
      "subHint": "Booking.com හි තහවුරු කළ තෝරාගත් ශ්‍රී ලාංකික විලා — මට්ටම හෝ ස්ථානය අනුව පෙරහන් කරන්න.",
      "searchPlaceholder": "විලා හෝ ස්ථානය සොයන්න...",
      "filterAll": "සියලු විලා",
      "filterLuxury": "සුඛෝපභෝගී",
      "filterSemi": "අර්ධ-සුඛෝපභෝගී",
      "filterBudget": "අයවැය (Budget)",
      "badgeLuxury": "සුඛෝපභෝගී විලා",
      "badgeSemi": "අර්ධ-සුඛෝපභෝගී විලා",
      "badgeBudget": "අයවැය විලා",
      "showAll": "විලා {count}ම පෙන්වන්න",
      "showLess": "විලා අඩුවෙන් පෙන්වන්න",
      "emptyTitle": "ගැළපෙන විලා හමු නොවීය",
      "emptySub": "විලා මට්ටම වෙනස් කරන්න හෝ සියලු ස්ථාන තෝරන්න.",
      "resetBtn": "විලා පෙරහන් ඉවත් කරන්න"
    },
    "culture": {
      "eyebrow": "දේශීය ආහාර සහ සංස්කෘතික උරුමය",
      "titleStart": "ලංකාවට ආවේණික කෑම ජාති",
      "titleEm": "සහ පාරම්පරික උරුමයන්",
      "subHint": "ශ්‍රී ලංකාව පුරා රසවිඳිය හැකි සාම්ප්‍රදායික ආහාර පාන, හස්ත කර්මාන්ත සහ සජීවී සංස්කෘතික සම්ප්‍රදායන්.",
      "filterAll": "සියල්ල (25)",
      "filterFood": "දේශීය ආහාර (12)",
      "filterHeritage": "පාරම්පරික උරුමයන් (13)",
      "foodGroupNum": "01 · ආහාර උරුමය",
      "foodGroupTitle": "ලංකාවට ආවේණික සාම්ප්‍රදායික ආහාර",
      "foodGroupCount": "සුවිශේෂී ආහාර 12ක්",
      "heritageGroupNum": "02 · කලා, ශිල්ප සහ සම්ප්‍රදායන්",
      "heritageGroupTitle": "ප්‍රසිද්ධ පාරම්පරික උරුමයන්",
      "heritageGroupCount": "සජීවී සම්ප්‍රදායන් 13ක්",
      "badgeFood": "දේශීය ආහාර",
      "badgeHeritage": "පාරම්පරික උරුමය",
      "explorePlace": "{place} ගවේෂණය කරන්න",
      "items": {
        "dalada-perahera": {
          "description": "කසකරුවන්, ගිනිබෝල ශිල්පීන්, හේවිසි හඬ සහ පාවඩ මතින් රන් කරඬුව වැඩමවන මංගල හස්තිරාජයා සහිත ඓතිහාසික මහනුවර ශ්‍රී දළදා ඇසළ මහා පෙරහැර.",
          "whereLabel": "මහනුවරදී අත්විඳින්න"
        },
        "rice-and-curry": {
          "title": "මැටි වළඳේ බත් සහ ව්‍යංජන",
          "description": "රතු හෝ සම්බා බත් සමඟ පරිප්පු, පොළොස් ඇඹුල, බණ්ඩක්කා සහ නැවුම් පොල් සම්බෝල.",
          "whereLabel": "කොළඹ, මහනුවර සහ ගාල්ල"
        },
        "hoppers": {
          "title": "ආප්ප සහ බිත්තර ආප්ප",
          "description": "හාල් පිටි සහ පොල් කිරෙන් සාදන ලද රසවත් ආප්ප සහ බිත්තර ආප්ප, සීනි සම්බෝල සහ ලුණුමිරිස් සමඟ.",
          "whereLabel": "කොළඹ, ගාල්ල සහ ඇල්ල"
        },
        "kottu-roti": {
          "title": "කොත්තු රොටි",
          "description": "රත් වූ තැටියක ගොදම්බ රොටි, එළවළු, බිත්තර හෝ කුකුළු මස් සහ හොදි මිශ්‍ර කර සාදන ජනප්‍රියම රාත්‍රී ආහාරය.",
          "whereLabel": "කොළඹ, මහනුවර සහ වැලිගම"
        },
        "lamprais": {
          "title": "කෙසෙල් කොළයේ බේක් කළ ලම්ප්‍රයිස්",
          "description": "ලන්දේසි-බර්ගර් සම්ප්‍රදායට අනුව කෙසෙල් කොළයක ඔතා පුළුස්සන ලද සුවඳැති බත්, ෆ්‍රිකඩෙල් සහ බටු පහි.",
          "whereLabel": "කොළඹ සහ ගාලු කොටුව"
        },
        "kiribath": {
          "title": "කිරිබත් සහ ලුණුමිරිස්",
          "description": "උකු පොල් කිරෙන් පිසූ සුබ මංගල කිරිබත් සහ සැර ලුණුමිරිස් හෝ කිතුල් හකුරු.",
          "whereLabel": "මහනුවර සහ අනුරාධපුරය"
        },
        "string-hoppers": {
          "title": "ඉඳිආප්ප සහ කිරි හොදි",
          "description": "තම්බාගත් සියුම් ඉඳිආප්ප සමඟ උණුසුම් කිරි හොදි සහ පොල් සම්බෝල.",
          "whereLabel": "ගාල්ල, නුවරඑළිය සහ යාපනය"
        },
        "jaffna-crab": {
          "title": "යාපනය කකුළු කරිය",
          "description": "බැදපු යාපනය තුනපහ, මුරුංගා කොළ සහ සියඹලා මිශ්‍ර කර පිසූ උතුරුකරයේ ප්‍රණීත කකුළු ව්‍යංජනය.",
          "whereLabel": "යාපනය සහ ත්‍රිකුණාමලය"
        },
        "curd-treacle-tea": {
          "title": "මී කිරි, කිතුල් පැණි සහ සිලෝන් තේ",
          "description": "රුහුණේ මැටි හට්ටි මී කිරි සහ කිතුල් පැණි, තැඹිලි සහ නුවරඑළියේ උසස්ම සිලෝන් තේ.",
          "whereLabel": "නුවරඑළිය, ඇල්ල සහ යාල"
        },
        "kandyan-dance": {
          "title": "උඩරට නැටුම් සහ ඇසළ පෙරහැර",
          "description": "කොහොඹා කංකාරිය ශාන්තිකර්මයෙන් පැවත එන, රිදී වෙස් තට්ටුව සහ ගැටබෙර නාදයෙන් හැඩවූ පාරම්පරික උඩරට වෙස් නර්තන සම්ප්‍රදාය.",
          "whereLabel": "මහනුවරදී අත්විඳින්න"
        },
        "kolam-masks": {
          "title": "අම්බලන්ගොඩ රාක්ෂ සහ කෝලම් වෙස්මුහුණු",
          "description": "කදුරු ලීයෙන් කැටයම් කර ස්වභාවික වර්ණක වලින් හැඩගැන්වූ දකුණු ලක සාම්ප්‍රදායික වෙස්මුහුණු කලාව.",
          "whereLabel": "ගාල්ල / අම්බලන්ගොඩ අවට"
        },
        "beeralu-lace": {
          "title": "බීරළු රේන්ද කලාව",
          "description": "ලී බීරළු භාවිතයෙන් කොට්ටයක් මත අතින් වියන සියුම් දකුණු වෙරළබඩ පාරම්පරික රේන්ද කලාව.",
          "whereLabel": "ගාලු කොටුව සහ වැලිගම"
        },
        "ceylon-cinnamon": {
          "title": "සැබෑ සිලෝන් කුරුඳු තැලීම",
          "description": "ලොව උසස්ම ශ්‍රී ලංකා කුරුඳු පාරම්පරික ශිල්පීය ක්‍රමයට සියුම්ව පොතු ගලවා කූරු ලෙස සකස් කිරීම.",
          "whereLabel": "ගාල්ල සහ මාතලේ"
        },
        "dumbara-weaving": {
          "title": "දුම්බර රටා වියමන් සහ බතික් කලාව",
          "description": "දුම්බර මිටියාවතේ පාරම්පරික අත්යන්ත්‍ර රෙදිපිළි කලාව සහ වර්ණවත් ශ්‍රී ලාංකික බතික් නිර්මාණ.",
          "whereLabel": "මහනුවර සහ මාතලේ"
        },
        "pottery-brass": {
          "title": "සාම්ප්‍රදායික මැටි වළං සහ පිත්තල කර්මාන්තය",
          "description": "සකපෝරුවෙන් හැඩගැන්වූ රතු මැටි වළං සහ කඳුරට පාරම්පරික පිත්තල පහන් හා කැටයම්.",
          "whereLabel": "මහනුවර සහ සංස්කෘතික ත්‍රිකෝණය"
        },
        "stilt-fishing": {
          "title": "දකුණු මුහුදේ රිටිපන්න ධීවර ක්‍රමය",
          "description": "හිරු උදාවන සහ බැසයන මොහොතේ නොගැඹුරු මුහුදේ රිටි මත හිඳ මසුන් ඇල්ලීමේ අපූරු සම්ප්‍රදාය.",
          "whereLabel": "වැලිගම සහ අහංගම"
        },
        "ayurveda-hela": {
          "title": "හෙළ වෙදකම සහ දේශීය ආයුර්වේදය",
          "description": "වසර 2,500කට වැඩි ඉතිහාසයක් ඇති දේශීය ඖෂධීය තෙල් ප්‍රතිකාර, ශිරෝධාරා සහ හෙළ ඔසු සත්කාර.",
          "whereLabel": "බෙන්තොට, මහනුවර සහ කොළඹ"
        },
        "watalappan": {
          "description": "කිතුල් හකුරු, උකු පොල් කිරි, කරදමුංගු, සාදික්කා සහ කජු එක් කර වාෂ්පයෙන් පිසූ ප්‍රණීත ශ්‍රී ලාංකික වටලප්පන්.",
          "whereLabel": "කොළඹ සහ ගාල්ල"
        },
        "konda-kavum": {
          "description": "බැදපු හාල් පිටි සහ උණුසුම් කිතුල් පැණියෙන් සාදා පොල් තෙලෙන් බැදගන්නා සිංහල හා දෙමළ අලුත් අවුරුදු කොණ්ඩ කැවුම්.",
          "whereLabel": "මහනුවර සහ දකුණු ලක ගම්මාන"
        },
        "kokis": {
          "description": "හාල් පිටි, කහ සහ පොල් කිරි මිශ්‍රණයෙන් පිත්තල අච්චුවකින් රන්වන් පැහැයට බැදගන්නා හැපෙනසුළු අවුරුදු කොකිස්.",
          "whereLabel": "ගාල්ල, මහනුවර සහ කොළඹ"
        },
        "hot-butter-cuttlefish": {
          "description": "සුදුළූණු, මිරිස් බටර්, බැදපු කරපිංචා සහ ලූණු කොළ මිශ්‍ර කර සාදන ලංකාවේ අතිශය ජනප්‍රිය හොට් බටර් කට්ල්ෆිෂ් (දැල්ලෝ).",
          "whereLabel": "කොළඹ සහ බටහිර වෙරළ"
        },
        "ceylon-gems": {
          "description": "රත්නපුර මැණික් ඉල්ලම් ගැරීම සහ ලොව ප්‍රසිද්ධ ශ්‍රී ලංකා නිල් මැණික් හා පද්මරාග සියුම්ව කපා ඔප දැමීමේ පාරම්පරික ශිල්පය.",
          "whereLabel": "රත්නපුර, ගාලු කොටුව සහ කොළඹ"
        },
        "sandakada-pahana": {
          "description": "ඇත්, අස්, සිංහ, හංස පෙළ සහ නෙළුම් පෙති කැටයම් කළ අනුරාධපුර යුගයේ අසමසම ගල් කැටයම් නිර්මාණයක් වන සඳකඩ පහණ.",
          "whereLabel": "අනුරාධපුරය සහ පොළොන්නරුව"
        },
        "tea-plucking": {
          "description": "මීදුමෙන් වැසුණු කඳුකර තේ වතුවල හිමිදිරියේ අතින් තේ දළු නෙළා ලොව උසස්ම සිලෝන් තේ නිෂ්පාදනය කිරීමේ සජීවී සම්ප්‍රදාය.",
          "whereLabel": "නුවරඑළිය සහ ඇල්ල"
        },
        "temple-murals": {
          "description": "ස්වභාවික පාෂාණ හා ශාක වර්ණක භාවිතයෙන් ජාතක කතා සහ නෙළුම් මල් රටා සිතුවම් කළ ඓතිහාසික දඹුලු හා මහනුවර විහාර චිත්‍ර කලාව.",
          "whereLabel": "දඹුල්ල සහ මහනුවර"
        }
      },
      "showAllFood": "දේශීය ආහාර {count}ම පෙන්වන්න",
      "showLessFood": "ආහාර අඩුවෙන් පෙන්වන්න",
      "showAllHeritage": "පාරම්පරික උරුමයන් {count}ම පෙන්වන්න",
      "showLessHeritage": "උරුමයන් අඩුවෙන් පෙන්වන්න"
    },
    "stayNotes": {
      "hotel": {
        "beachPool": "{place} වෙරළ තීරයට මුහුණලා පිහිනුම් තටාකයක් සහ සාගර දර්ශන සහිත {tier} හෝටලයකි.",
        "beach": "{place} අසල මුහුදු වෙරළට සමීප සුවපහසු {tier} වෙරළබඩ නවාතැනකි.",
        "safari": "{place} වනාන්තර හා වනජීවී පරිසරයට සමීප ස්වභාවික {tier} සෆාරි හෝටලයකි.",
        "tea": "{place} සිසිල් කඳුකර තේ වතු සහ මිටියාවත් දර්ශන සහිත {tier} හෝටලයකි.",
        "heritage": "{place} හි සාම්ප්‍රදායික ගෘහ නිර්මාණ ශිල්පය සහ උරුමය රැගත් සුවිශේෂී {tier} හෝටලයකි.",
        "water": "{place} අසල වැව් සහ ජල උද්‍යාන දර්ශන සහිත නිසල {tier} නවාතැනකි.",
        "city": "{place} නගර මධ්‍යයේ නවීන පහසුකම් සහිත {tier} හෝටලයකි.",
        "pool": "{place} අසල නිවර්තන උද්‍යානයක් සහ පිහිනුම් තටාකයක් සහිත {tier} හෝටලයකි.",
        "garden": "{place} අසල නිදහස් හරිත වටපිටාවක පිහිටි සුවපහසු {tier} නවාතැනකි."
      },
      "villa": {
        "beachPool": "{place} වෙරළ අසල පෞද්ගලික පිහිනුම් තටාකයක් සහ සාගර දර්ශන සහිත {tier}කි.",
        "beach": "{place} මුහුදු තීරයට ඉතා සමීප නිදහස් පෞද්ගලික {tier}කි.",
        "safari": "{place} ස්වභාවික වන පරිසරය මැද පිහිටි නිසල පෞද්ගලික {tier}කි.",
        "tea": "{place} කඳුකර සහ තේ වතු දර්ශන සහිත සුවපහසු පෞද්ගලික {tier}කි.",
        "heritage": "{place} හි ඓතිහාසික වාස්තු විද්‍යාත්මක සුන්දරත්වය රැගත් පෞද්ගලික {tier}කි.",
        "water": "{place} ජල තලයකට හෝ කෙත්යායකට මුහුණලා පිහිටි නිසල පෞද්ගලික {tier}කි.",
        "city": "{place} අසල පෞද්ගලික උද්‍යානයක් සහ නවීන පහසුකම් සහිත {tier}කි.",
        "pool": "{place} අසල පෞද්ගලික පිහිනුම් තටාකයක් සහිත නිවර්තන {tier}කි.",
        "garden": "{place} හරිත උද්‍යානයක පිහිටි නිස්කලංක පෞද්ගලික {tier}කි."
      }
    },
    "practicalInfo": {
      "eyebrow": "ප්‍රායෝගික සංචාරක අත්පොත",
      "titleStart": "ශ්‍රී ලංකා සංචාරයට පෙර",
      "titleEm": "දැනගත යුතු කරුණු",
      "subHint": "වීසා/ETA, ගුවන්තොටුපළ SIM/eSIM, LKR මුදල් සහ tipping, 230V විදුලි පේනු, දුම්රිය/PickMe/Uber, ආරක්ෂාව සහ හදිසි දුරකථන අංක.",
      "ctaTitle": "ඔබේ ශ්‍රී ලංකා සංචාරය දැන්ම සැලසුම් කරන්න",
      "ctaSub": "සෘතුමය වෙරළ තීර, කඳුරට දුම්රිය ගමන්, පෞද්ගලික විලා සහ සජීවී වියදම් ඇස්තමේන්තුව සමඟින්.",
      "ctaPlanBtn": "Trip Planner විවෘත කරන්න →",
      "ctaHomeBtn": "මුල් පිටුවට",
      "emergencyHeading": "පැය 24 හදිසි සහ නිල දුරකථන අංක",
      "items": [
        {
          "id": "visa",
          "icon": "",
          "badge": "පැමිණීමට පෙර අවශ්‍යයි",
          "title": "වීසා සහ ETA අනුමැතිය",
          "points": [
            "පැමිණීමට පෙර eta.gov.lk නිල වෙබ් අඩවිය හරහා දින 30 සංචාරක ETA බලපත්‍රය සඳහා අයදුම් කරන්න.",
            "ගමන් බලපත්‍රය පැමිණෙන දින සිට අවම වශයෙන් මාස 6ක් වලංගු විය යුතු අතර ආපසු යන ගුවන් ටිකට්පත තිබිය යුතුය.",
            "සුදුසුකම් ලත් රටවල් 40ක පුරවැසියන්ට ගාස්තු රහිතව දින 30 ETA හිමිවේ (ඔන්ලයින් අනුමැතිය අවශ්‍යයි)."
          ]
        },
        {
          "id": "sim",
          "icon": "",
          "badge": "ගුවන්තොටුපළ පැමිණීමේ පර්යන්තය",
          "title": "SIM කාඩ්පත් සහ 4G/5G eSIM",
          "points": [
            "කටුනායක ගුවන්තොටුපළ (CMB) පැමිණීමේ ශාලාවේ Dialog සහ Mobitel කවුන්ටර පැය 24ම විවෘතයි.",
            "සංචාරක SIM / eSIM පැකේජ (~$6–$12) මගින් දින 30කට 30–50 GB අධිවේගී ඩේටා ලැබේ.",
            "යාල, ඇල්ල, සීගිරිය සහ කඳුරට දුම්රිය මාර්ගවල හොඳම ආවරණය Dialog සතුවේ."
          ]
        },
        {
          "id": "money",
          "icon": "",
          "badge": "ශ්‍රී ලංකා රුපියල් (LKR)",
          "title": "මුදල්, ATM සහ Tipping",
          "points": [
            "හෝටල් සහ අවන්හල්වල Visa/Mastercard භාවිත කළ හැකි අතර ත්‍රිරෝද රථ, කඩසාප්පු සහ පන්සල් සඳහා LKR මුදල් ළඟ තබාගන්න.",
            "Commercial Bank, Sampath සහ HNB ATM යන්ත්‍ර දිවයින පුරා පහසුවෙන් ඇත.",
            "Tipping: සේවා ගාස්තු නොමැති නම් අවන්හල්වල 10%; පෞද්ගලික රියදුරු-මගපෙන්වන්නෙකුට දිනකට රු. 1,500–3,000 පමණ."
          ]
        },
        {
          "id": "transport",
          "icon": "",
          "badge": "PickMe · Uber · දුම්රිය",
          "title": "ගමන් බිමන්: දුම්රිය, ත්‍රිරෝද රථ සහ මෝටර් රථ",
          "points": [
            "කොළඹ, මහනුවර සහ ගාල්ලේදී නිවැරදි මීටර් ගාස්තු සඳහා PickMe හෝ Uber යෙදුම් භාවිත කරන්න.",
            "කඳුකර මාර්ගවල සාමාන්‍ය වේගය පැ.කි.මී 35–40 බැවින් නගර අතර ගමනට වායුසමනය කළ මෝටර් රථයක් සහ රියදුරෙකු වඩාත් පහසුය.",
            "මහනුවර–ඇල්ල දර්ශනීය දුම්රිය ආසන දින 30කට පෙර වෙන්කරවා ගන්න."
          ]
        },
        {
          "id": "plugs",
          "icon": "",
          "badge": "230V · Type D / M / G",
          "title": "විදුලි පේනු (Plug Type), ජලය සහ ඇඳුම් පැළඳුම්",
          "points": [
            "ශ්‍රී ලංකාවේ 230V / 50Hz විදුලිය සහ Type G (UK හතරැස් පින් 3) හා Type D/M (රවුම් පින් 3) ප්ලග් භාවිතා වේ — Universal adapter එකක් රැගෙන එන්න.",
            "සීල් කළ බෝතල් කළ ජලය හෝ පෙරූ ජලය පමණක් පානය කරන්න.",
            "විහාරස්ථාන සහ කෝවිල්වලදී උරහිස් සහ දණහිස් වැසෙන ඇඳුම් අඳින්න, පාවහන් හා හිස්වැසුම් ගලවන්න."
          ]
        },
        {
          "id": "safety",
          "icon": "",
          "badge": "පැය 24 ආරක්ෂක සේවා",
          "title": "ආරක්ෂාව සහ හදිසි දුරකථන අංක",
          "points": [
            "පොලිස් හදිසි ඇමතුම්: 119  |  සංචාරක තොරතුරු ඇමතුම් අංකය 1912 (සංචාරක පොලිසියටත් සම්බන්ධ කරයි: 011 242 1451).",
            "සුව සැරිය නොමිලේ ගිලන් රථ සේවය: 1990.",
            "මෝසම් රළ අධික වෙරළ තීරවල රතු කොඩි අනතුරු ඇඟවීම් පිළිපදින්න; සවස් කාලයේ මදුරු විකර්ෂක භාවිත කරන්න."
          ]
        }
      ]
    }
  },
  "months": {
    "JAN": {
      "short": "ජන",
      "fullName": "ජනවාරි",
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
      "short": "පෙබ",
      "fullName": "පෙබරවාරි",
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
      "short": "මාර්",
      "fullName": "මාර්තු",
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
      "short": "අප්‍රේ",
      "fullName": "අප්‍රේල්",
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
      "short": "මැයි",
      "fullName": "මැයි",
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
      "short": "ජූනි",
      "fullName": "ජූනි",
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
      "short": "ජූලි",
      "fullName": "ජූලි",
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
      "short": "අගෝ",
      "fullName": "අගෝස්තු",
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
      "short": "සැප්",
      "fullName": "සැප්තැම්බර්",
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
      "short": "ඔක්",
      "fullName": "ඔක්තෝබර්",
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
      "short": "නොවැ",
      "fullName": "නොවැම්බර්",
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
      "short": "දෙසැ",
      "fullName": "දෙසැම්බර්",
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
      "region": "සංස්කෘතික",
      "tagline": "පෞරාණික පර්වත බලකොටුව සහ ජල උද්‍යාන",
      "summary": "කාශ්‍යප රජුගේ 5 වන සියවසේ සීගිරි පර්වත බලකොටුව, බිතුසිතුවම් සහ පෞරාණික ජල උද්‍යාන."
    },
    "ella": {
      "region": "කඳුරට",
      "tagline": "කඳුකර ගම්මානය, තේ වතු සහ ආරුක්කු නවයේ පාලම",
      "summary": "මීදුමෙන් වැසුණු තේ වතු, ආරුක්කු නවයේ පාලම සහ පුංචි සිරිපාදය සහිත සුන්දර කඳුකර නගරය."
    },
    "galle": {
      "region": "දකුණු වෙරළ",
      "tagline": "1600 ගණන්වල ලන්දේසි මුහුදු බලකොටුව සහ පැරණි වීදි",
      "summary": "යුනෙස්කෝ ලෝක උරුමයක් වන ගාලු කොටුවේ පැරණි වීදි, ප්‍රදීපාගාරය සහ සාගර දර්ශන."
    },
    "unawatuna": {
      "region": "දකුණු වෙරළ",
      "tagline": "පොල් ගස් සෙවණැති අර්ධ කව හැඩැති සන්සුන් වෙරළ තීරය",
      "summary": "පිහිනීමට ඉතා සුදුසු නිසල නිල් දියවර සහ කොරල් පර සහිත දකුණු වෙරළේ සුන්දර බොක්ක."
    },
    "yala": {
      "region": "වනජීවී",
      "tagline": "දිවියන්, වලසුන් සහ වෙරළබඩ වනාන්තර සෆාරි",
      "summary": "ලොව වැඩිම දිවි ඝනත්වයක් සහිත ජාතික වනෝද්‍යානයක අලි ඇතුන්, වලසුන් සහ පක්ෂීන් නැරඹීම."
    },
    "kumana": {
      "region": "වනජීවී",
      "tagline": "කලපු තෙත්බිම් සහ සංක්‍රමණික ජලජ පක්ෂීන්ගේ අභයභූමිය",
      "summary": "නැගෙනහිර වනාන්තරයේ නිසල කලපු ආශ්‍රිතව දහස් ගණනක් ජලජ පක්ෂීන් කැදලි තනන වනෝද්‍යානය."
    },
    "nuwara-eliya": {
      "region": "කඳුරට",
      "tagline": "හරිත තේ වතු, සිසිල් දේශගුණය සහ පැරණි බංගලා",
      "summary": "මුහුදු මට්ටමේ සිට මීටර් 1,868ක් ඉහළින් පිහිටි සිසිල් කඳුරට තේ වතු සහ මල් උද්‍යාන."
    },
    "trinco-jaffna": {
      "region": "උතුරු සහ නැගෙනහිර",
      "tagline": "ගැඹුරු ස්වභාවික වරාය, කෝනේශ්වරම් කෝවිල සහ උතුරු උරුමය",
      "summary": "ස්වාමි පර්වතයේ කෝනේශ්වරම් කෝවිල, නිල්වන් නැගෙනහිර මුහුද සහ යාපනයේ සංස්කෘතික උරුමය."
    },
    "nilaveli": {
      "region": "උතුරු සහ නැගෙනහිර",
      "tagline": "සුදු වැලි වෙරළ තීරය සහ පරෙවි දූපතේ කොරල් පර",
      "summary": "පැහැදිලි නිසල මුහුද සහ පරෙවි දූපත් සමුද්‍ර අභයභූමියේ ස්නෝකලින් අත්දැකීම්."
    },
    "kandy": {
      "region": "සංස්කෘතික",
      "tagline": "කඳුරට අගනගරය සහ ඓතිහාසික ශ්‍රී දළදා මාලිගාව",
      "summary": "නුවර වැව අද්දර පිහිටි ශ්‍රී දළදා මාලිගාව, උඩරට නැටුම් සහ සාම්ප්‍රදායික කලා උරුමය."
    },
    "anuradhapura": {
      "region": "සංස්කෘතික",
      "tagline": "පෞරාණික මහා දාගැබ් සහ ජය ශ්‍රී මහා බෝධිය",
      "summary": "වසර දෙදහසකට වඩා පැරණි ශ්‍රී ලංකාවේ පළමු රාජධානියේ ස්තූප, වැව් සහ ශුද්ධ භූමිය."
    },
    "dambulla": {
      "region": "සංස්කෘතික",
      "tagline": "බුද්ධ ප්‍රතිමා 153ක් සහිත ඓතිහාසික රජමහා ලෙන් විහාරය",
      "summary": "පර්වත ලෙන් පහක් පුරා විහිදුණු පෞරාණික බිතුසිතුවම් සහ බුද්ධ ප්‍රතිමා සහිත ලෝක උරුම විහාරය."
    },
    "horton-plains": {
      "region": "කඳුරට",
      "tagline": "වළාකුළු වනාන්තරය, ලෝකාන්තය සහ බේකර්ස් ඇල්ල",
      "summary": "උස් කඳුකර තණබිම් හරහා ලෝකාන්තය සහ බේකර්ස් දිය ඇල්ල වෙත උදෑසන පාගමන."
    },
    "mirissa": {
      "region": "දකුණු සහ බස්නාහිර",
      "tagline": "නිල් තල්මසුන් නැරඹීම සහ පොල් ගස් කන්ද වෙරළ",
      "summary": "උදෑසන මුහුදේ නිල් තල්මසුන් නැරඹීම, සන්සුන් වෙරළ තීරය සහ Coconut Tree Hill දර්ශනය."
    },
    "udawalawe": {
      "region": "වනජීවී",
      "tagline": "විවෘත තණබිම් පුරා සැරිසරන වන අලි රංචු",
      "summary": "වසර පුරාම ස්වභාවික පරිසරයේ වන අලි රංචු පහසුවෙන් දැකගත හැකි ජාතික වනෝද්‍යානය."
    },
    "arugam-bay": {
      "region": "උතුරු සහ නැගෙනහිර",
      "tagline": "ලොව ප්‍රසිද්ධ සර්ෆින් වෙරළ සහ නැගෙනහිර හිරු උදාව",
      "summary": "මැයි සිට සැප්තැම්බර් දක්වා ලොව හොඳම රළ පැදීමේ (surfing) අත්දැකීම සහ නිදහස් වෙරළ ජීවිතය."
    },
    "colombo": {
      "region": "දකුණු සහ බස්නාහිර",
      "tagline": "අගනුවර වෙළඳපොළවල්, කෞතුකාගාර සහ ගාලු මුවදොර",
      "summary": "පැරණි ගෘහ නිර්මාණ ශිල්පය, නවීන අවන්හල්, කෞතුකාගාර සහ ඉන්දියන් සාගරයේ හිරු බැසීම."
    },
    "sri-pada": {
      "region": "කඳුරට",
      "tagline": "හිරු උදාව නැරඹීමට ශුද්ධ වූ ශ්‍රී පාද කඳු තරණය",
      "summary": "තරු පිරි රාත්‍රියේ පියගැටපෙළ නැග අලුයම කඳු මුදුනේ අසිරිමත් හිරු උදාව දැකගැනීම."
    },
    "pinnawala": {
      "region": "වනජීවී",
      "tagline": "මා ඔයේ දිය නාන අලි ඇතුන්ගේ අභයභූමිය",
      "summary": "බේරාගත් අලි ඇතුන් රංචු වශයෙන් ගංගාවේ දිය නාන ආකාරය සමීපව දැකගත හැකි ස්ථානය."
    },
    "riverston": {
      "region": "කඳුරට",
      "tagline": "මීදුම් කඳු දුර්ගය, පිටවල පතන සහ සේර ඇල්ල",
      "summary": "නකල්ස් කඳු වැටියේ සුළං කපොල්ල, මිනි ලෝකාන්තය සහ සේර ඇල්ල දිය ඇල්ල."
    },
    "peradeniya": {
      "region": "සංස්කෘතික",
      "tagline": "රාජකීය උද්භිද උද්‍යානය සහ ඕකිඩ් මල් ගෘහය",
      "summary": "මහවැලි ගඟෙන් වටවූ අක්කර 147ක පැරණි රාජකීය උද්‍යානය, තල් මාවත් සහ දුර්ලභ ශාක එකතුව."
    },
    "nonpareil": {
      "region": "කඳුරට",
      "tagline": "ඓතිහාසික 1880 තේ වතුයාය සහ බේකර්ස් බෙන්ඩ් කඳු වැටිය",
      "summary": "හෝර්ටන් තැන්නට මායිම්ව පිහිටි පැරණි තේ වතු මාවත් සහ අංශක 360 කඳුකර දර්ශන."
    },
    "panadura": {
      "region": "දකුණු වෙරළ",
      "tagline": "රන්වන් හිරු බැසයන වෙරළ, බොල්ගොඩ වැව සහ රන්කොත් විහාරය",
      "summary": "කොළඹට ආසන්න නිසල වෙරළ තීරය, බොල්ගොඩ ජල ක්‍රීඩා සහ ඓතිහාසික රන්කොත් විහාරය."
    },
    "sinharaja": {
      "region": "වනජීවී",
      "tagline": "යුනෙස්කෝ ලෝක උරුම වැසි වනාන්තරය සහ ආවේණික පක්ෂීන්",
      "summary": "ශ්‍රී ලංකාවට පමණක් ආවේණික පක්ෂීන් සහ ශාක විශේෂ රැසක් වෙසෙන ප්‍රාථමික නිවර්තන වැසි වනාන්තරය."
    },
    "kanneliya": {
      "region": "වනජීවී",
      "tagline": "වැසි වනාන්තර මංපෙත් සහ අනගිමලේ දිය ඇල්ල",
      "summary": "ගාල්ලට නුදුරින් පිහිටි ජෛවගෝල රක්ෂිතයේ දිය ඇලි, ස්වභාවික දිය තටාක සහ වන මංපෙත්."
    },
    "matale": {
      "region": "සංස්කෘතික",
      "tagline": "ඓතිහාසික අලුවිහාර ලෙන් විහාරය, කුළුබඩු වතු සහ සෙම්බුවත්ත",
      "summary": "ත්‍රිපිටකය ග්‍රන්ථාරූඪ කළ අලුවිහාරය, සුවඳැති කුළුබඩු වතු සහ හරිත සෙම්බුවත්ත වැව."
    },
    "weligama": {
      "region": "දකුණු වෙරළ",
      "tagline": "සර්ෆින් පුහුණු වීමට හොඳම වෙරළ සහ තප්‍රොබේන් දූපත",
      "summary": "මෘදු මුහුදු රළ, රිටිපන්න ධීවරයන් සහ වෙරළට නුදුරින් පිහිටි පෞද්ගලික දූපත."
    },
    "thalpe": {
      "region": "දකුණු වෙරළ",
      "tagline": "කොරල් ගල් තටාක සහ සුඛෝපභෝගී වෙරළබඩ විලා",
      "summary": "ගාල්ලට දකුණින් පිහිටි ස්වභාවික ගල් තටාක සහ නිදහස් පොල් ගස් සෙවණැති වෙරළ."
    },
    "kitulgala": {
      "region": "කඳුරට",
      "tagline": "කැලණි ගඟේ වයිට්-වෝටර් රාෆ්ටින් සහ වනාන්තර අත්දැකීම්",
      "summary": "ත්‍රාසජනක ජල ක්‍රීඩා (rafting & canyoning), දිය ඇලි සහ කුරුල්ලන් නැරඹීමේ තෝතැන්න."
    },
    "ravana-ella": {
      "region": "කඳුරට",
      "tagline": "මීටර් 25ක් උස රාවණා දිය ඇල්ල සහ පුරාවෘත්ත ලෙන",
      "summary": "ඇල්ල කපොල්ලේ ගල් තලාවන් මතින් කඩා හැලෙන ප්‍රසිද්ධ දිය ඇල්ල සහ රාවණා ගුහාව."
    },
    "devon-ella": {
      "region": "කඳුරට",
      "tagline": "තේ වතු මැදින් ඇද හැලෙන මීටර් 97ක් උස ඩෙවෝන් දිය ඇල්ල",
      "summary": "\"මිටියාවතේ මනාලියගේ වේලය\" ලෙස හැඳින්වෙන තලවකැලේ අසල සුන්දර කඳුකර දිය ඇල්ල."
    },
    "rekawa-turtle": {
      "region": "දකුණු වෙරළ",
      "tagline": "මුහුදු කැස්බෑවුන් බිත්තර දමන ආරක්ෂිත රාත්‍රී වෙරළ",
      "summary": "ස්වභාවික පරිසරයේ මුහුදු කැස්බෑවුන් ආරක්ෂිතව නැරඹිය හැකි තංගල්ල අසල වෙරළ තීරය."
    },
    "ambewela": {
      "region": "කඳුරට",
      "tagline": "හරිත තණබිම්, මීදුම් සහිත කිරි ගොවිපළවල් සහ කඳු වැටි",
      "summary": "\"පුංචි නවසීලන්තය\" ලෙස ප්‍රකට මීටර් 1,800ක් උස සිසිල් තණබිම් සහ සුන්දර කඳුකර දර්ශන."
    },
    "hakgala": {
      "region": "කඳුරට",
      "tagline": "හක්ගල පර්වතය පාමුල 1861 ඓතිහාසික උද්භිද උද්‍යානය",
      "summary": "රෝස මල්, මීවන සහ දුර්ලභ කඳුකර ශාකවලින් පිරි මීදුම් සහිත සුන්දර මල් උද්‍යානය."
    },
    "hiriketiya": {
      "region": "දකුණු වෙරළ · සර්ෆින්",
      "tagline": "අශ්ව ලාඩම් හැඩැති සුන්දර සර්ෆින් බොක්ක සහ කැෆේ",
      "summary": "පොල් ගස් වලින් වටවූ නිල්වන් මුහුදු බොක්ක, පිහිනීම, සර්ෆින් සහ නිදහස් වෙරළ අවන්හල්."
    },
    "ahangama": {
      "region": "දකුණු වෙරළ · සර්ෆින්",
      "tagline": "කබලාන 'ද රොක්' සර්ෆින් රළ, බුටික් විලා සහ කැෆේ සංස්කෘතිය",
      "summary": "දකුණු වෙරළේ වඩාත් ජනප්‍රිය සර්ෆින් කලාපයක් වන අහංගම සහ කබලාන වෙරළ තීරය."
    },
    "midigama": {
      "region": "දකුණු වෙරළ · සර්ෆින්",
      "tagline": "Lazy Left, Plantations සහ Rams සුප්‍රසිද්ධ කොරල් පර සර්ෆින් රළ",
      "summary": "අහංගම සහ වැලිගම අතර පිහිටි ලොව පුරා සර්ෆින් ක්‍රීඩකයන් අතර ප්‍රසිද්ධ මිදිගම වෙරළ."
    },
    "hikkaduwa": {
      "region": "දකුණු-බස්නාහිර වෙරළ · සර්ෆින්",
      "tagline": "ශ්‍රී ලංකාවේ පැරණිතම සර්ෆින් පුරවරය, නාරිගම වෙරළ සහ කොරල් උද්‍යානය",
      "summary": "හික්කඩුව ප්‍රධාන සර්ෆින් පරය, නාරිගම රන්වන් වෙරළ සහ මුහුදු කැස්බෑවන් සහිත කොරල් පරය."
    },
    "peanut-farm": {
      "region": "නැගෙනහිර වෙරළ · සර්ෆින්",
      "tagline": "පොතුවිල් සහ ආරුගම් බොක්ක ආසන්නයේ පීනට් ෆාම් සහ විස්කි පොයින්ට් සර්ෆින් රළ",
      "summary": "මැයි සිට ඔක්තෝබර් දක්වා දිගු සර්ෆින් රළ සඳහා ලෝක ප්‍රසිද්ධ නැගෙනහිර වෙරළ තීරය."
    },
    "madiha": {
      "region": "දකුණු වෙරළ · සර්ෆින්",
      "tagline": "පැහැදිලි නිල්වන් මදිහ සර්ෆින් පරය සහ පොල්හේන සන්සුන් කලපුව",
      "summary": "මාතර ආසන්නයේ නිස්කලංක සර්ෆින් රළ සහ ආරක්ෂිතව පිහිනිය හැකි පොල්හේන වෙරළ."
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
  window.SERENDIB_LOCALES["si"] = clone;
})();
