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
    "pageTitle": "Serendib Travels | ශ්‍රී ලංකා සංචාර සහ ගමන් සැලසුම්"
  },
  "ui": {
    "brandSub": "ශ්‍රී ලංකා",
    "nav": {
      "atlas": "ස්ථාන",
      "hotels": "හෝටල්",
      "villas": "විලා",
      "culture": "ආහාර සහ උරුමයන්",
      "compass": "කාලගුණය",
      "itineraries": "නිදසුන් ගමන්",
      "journal": "කතාන්දර",
      "fieldNotes": "උපදෙස්",
      "myRoute": "තෝරාගත්",
      "planJourney": "ගමන සැලසුම් කරන්න",
      "openRouteMobile": "තෝරාගත් ස්ථාන බලන්න",
      "backExplorer": "← මුල් පිටුවට",
      "skipToContent": "ප්‍රධාන අන්තර්ගතයට යන්න"
    },
    "theme": {
      "toDark": "රාත්‍රී තේමාවට මාරු වන්න",
      "toLight": "දිවා තේමාවට මාරු වන්න",
      "darkLabel": "රාත්‍රී",
      "lightLabel": "දිවා"
    },
    "hero": {
      "coord": "SERENDIB TRAVELS · කොළඹ",
      "titleStart": "ශ්‍රී ලංකාව පුරා ඔබේ",
      "titleEm": "සුන්දර සංචාරය.",
      "subtitle": "පෞද්ගලික රියදුරු-මාර්ගෝපදේශකයන්, කඳුරට දුම්රිය ගමන්, වනජීවී සෆාරි සහ වෙරළබඩ නවාතැන්.",
      "ctaPrimary": "ස්ථාන ගවේෂණය කරන්න",
      "ctaSecondary": "මාසය අනුව කාලගුණය"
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
      }
    },
    "atlas": {
      "eyebrow": "සංචාරක ස්ථාන",
      "titleStart": "දිවයින පුරා සුවිශේෂී",
      "titleEm": "ස්ථාන 35ක්",
      "subcopy": "ගමන් කාලය, ආහාර සහ හොඳම කාලගුණය බැලීමට ඕනෑම ස්ථානයක් විවෘත කරන්න.",
      "subHint": "ඡායාරූප, විස්තර සහ අවට හෝටල් බැලීමට ඕනෑම ස්ථානයක් ඔබන්න — නැතහොත් ඔබේ ගමනට එක් කරන්න.",
      "searchPlaceholder": "ස්ථානය හෝ පළාත සොයන්න...",
      "filters": {
        "all": "සියල්ල (35)",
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
      "emptyTitle": "\"{query}\" සඳහා ස්ථාන හමු නොවීය",
      "emptySub": "වෙනත් පළාතක් තෝරන්න නැතහොත් සියලු ස්ථාන {count} බැලීමට පෙරහන් ඉවත් කරන්න.",
      "resetBtn": "සියලු ස්ථාන පෙන්වන්න"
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
      "filterAll": "සියල්ල (16)",
      "filterFood": "දේශීය ආහාර (8)",
      "filterHeritage": "පාරම්පරික උරුමයන් (8)",
      "foodGroupNum": "01 · ආහාර උරුමය",
      "foodGroupTitle": "ලංකාවට ආවේණික සාම්ප්‍රදායික ආහාර",
      "foodGroupCount": "සුවිශේෂී ආහාර 8ක්",
      "heritageGroupNum": "02 · කලා, ශිල්ප සහ සම්ප්‍රදායන්",
      "heritageGroupTitle": "ප්‍රසිද්ධ පාරම්පරික උරුමයන්",
      "heritageGroupCount": "සජීවී සම්ප්‍රදායන් 8ක්",
      "badgeFood": "දේශීය ආහාර",
      "badgeHeritage": "පාරම්පරික උරුමය",
      "explorePlace": "{place} ගවේෂණය කරන්න",
      "items": {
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
          "description": "ගැටබෙර නාදය, වෙස් තට්ටුව සහ ඓතිහාසික මහනුවර ශ්‍රී දළදා ඇසළ පෙරහැර සම්ප්‍රදාය.",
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
        }
      }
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
      "tapHint": "ගැළපෙන ස්ථාන බැලීමට සිතියමේ හෝ කාඩ්පත්වල ඕනෑම කලාපයක් ඔබන්න.",
      "exploreJump": "ස්ථාන බලන්න",
      "zones": {
        "south": "දකුණ සහ යාල",
        "highlands": "කඳුරට සහ තේ",
        "cultural": "පෞරාණික නගර",
        "northeast": "උතුරු සහ නැගෙනහිර"
      }
    },
    "itineraries": {
      "eyebrow": "ගමන් මාර්ග",
      "titleStart": "නිදසුන් සංචාර",
      "titleEm": "ඔබට ගැළපෙන ලෙස වෙනස් කරන්න",
      "subcopy": "ඕනෑම ගමන් මාර්ගයක් Planner වෙත ගෙන ඔබට කැමති පරිදි ස්ථාන වෙනස් කරගන්න.",
      "adoptBtn": "මෙම ගමන් මග ගන්න"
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
      "copyBtn": "ගමන් මග පිටපත් කරන්න",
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
      "eyebrow": "SERENDIB TRAVELS",
      "title": "ඔබේ ශ්‍රී ලංකා සංචාරය සැලසුම් කරන්න",
      "step1Tab": "1. දින සහ විලාසය",
      "step2Tab": "2. ස්ථාන සහ ගමන් මග",
      "step3Tab": "3. ඔබේ සැලැස්ම",
      "presetHeading": "සූදානම් කළ ගමන් මාර්ගයකින් අරඹන්න",
      "presetHint": "එකක් තෝරා පසුව වෙනස් කරන්න, නැතහොත් පියවර 2 හි ඔබට කැමති ස්ථාන තෝරන්න.",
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
      "monthHeading": "සංචාරය කිරීමට බලාපොරොත්තු වන මාසය",
      "dateLabel": "පැමිණෙන දිනය",
      "departureDateLabel": "පිටත්වන දිනය",
      "datePlaceholder": "දිනය තෝරන්න",
      "dateAny": "නම්‍යශීලී",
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
      "destinationsHeading": "ස්ථාන තෝරන්න, අනුපිළිවෙළ සහ රාත්‍රී ගණන සකසන්න ({count}ක් තෝරා ඇත)",
      "clearStops": "මකන්න",
      "routeOrderHeading": "තෝරාගත් ස්ථාන, නවාතැන් සහ ප්‍රවාහනය",
      "seeLabel": "බලන්න",
      "eatLabel": "ආහාර",
      "transferLabel": "ගමන",
      "dayPrefix": "දින",
      "reviewHeading": "දිනෙන් දින ගමන් සැලැස්ම",
      "saveConciergeHeading": "ඔබේ ගමන් සැලැස්ම යොමු කරන්න",
      "sendIntro": "ඔබේ නම සහ විද්‍යුත් තැපෑල ඇතුළත් කර යොමු කරන්න. මෙම වෙබ් අඩවියෙන් මුදල් අය නොකෙරේ.",
      "nameLabel": "ඔබේ නම",
      "emailLabel": "විද්‍යුත් තැපෑල (Email)",
      "originLabel": "පැමිණෙන රට / නගරය (අත්‍යවශ්‍ය නොවේ)",
      "notesLabel": "වෙනත් විශේෂ ඉල්ලීම් (අත්‍යවශ්‍ය නොවේ)",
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
      "otherOption": "වෙනත්",
      "copySummaryBtn": "සැලැස්ම පිටපත් කරන්න",
      "printBtn": "මුද්‍රණය / PDF",
      "editBtn": "වෙනස් කරන්න",
      "doneBtn": "අවසන්"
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
      "tripsSectionTitle": "සංචාර සැලසුම්",
      "planNewBtn": "නව ගමනක් සැලසුම් කරන්න",
      "emptyTitle": "තවම සුරැකි ගමන් නැත",
      "emptySub": "Trip Planner මඟින් ගමනක් සැලසුම් කර සුරකින්න.",
      "viewTripBtn": "සම්පූර්ණ සැලැස්ම",
      "loadPlannerBtn": "Planner හි වෙනස් කරන්න",
      "deleteTripBtn": "මකන්න",
      "savedPlacesTab": "තෝරාගත් ස්ථාන",
      "savedPlacesTitle": "ඔබ තෝරාගත් ශ්‍රී ලංකාවේ ස්ථාන",
      "savedPlacesSub": "ගවේෂණය කරන අතරතුර ඔබේ ගමන් ලැයිස්තුවට එක් කළ ස්ථාන.",
      "browsePlacesBtn": "ස්ථාන බලන්න",
      "planWithRouteBtn": "මෙම ස්ථාන සමඟ සැලසුම් කරන්න",
      "noSavedPlacesTitle": "තවම තෝරාගත් ස්ථාන නැත",
      "noSavedPlacesSub": "ඕනෑම ස්ථානයක \"+ එක් කරන්න\" ඔබා ඔබේ ලැයිස්තුව සාදාගන්න.",
      "showPw": "පෙන්වන්න",
      "hidePw": "සඟවන්න"
    },
    "footer": {
      "blurb": "කොළඹ 03 ගාලු පාරේ පිහිටි ශ්‍රී ලාංකික සංචාරක ආයතනය. පෞද්ගලික මෝටර් රථ, කඳුරට දුම්රිය ගමන් සහ තෝරාගත් නවාතැන්.",
      "colExplore": "මෙනුව",
      "colRegions": "ප්‍රධාන කලාප",
      "colDesk": "සම්බන්ධ වන්න",
      "privacy": "පෞද්ගලිකත්ව ප්‍රතිපත්තිය",
      "terms": "සේවා කොන්දේසි",
      "cookieText": "මෙම වෙබ් අඩවිය Firebase පිවිසුම සඳහා පමණක් කුකියක් භාවිතා කරයි. වෙළඳ දැන්වීම් කුකීස් භාවිතා නොකෙරේ.",
      "cookieOk": "හරි"
    },
    "dossier": {
      "kickerPrefix": "ස්ථාන තොරතුරු",
      "elevation": "උස",
      "fromColombo": "කොළඹ සිට",
      "primeWindow": "හොඳම කාලය",
      "bestDaylight": "හොඳම වේලාව",
      "highlightsHeading": "විශේෂාංග",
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
      "clearBtn": "මකන්න",
      "sendBtn": "සැලසුම් කරන්න",
      "emptyText": "ඔබේ ගමන් මග හිස්ය. ඉහත ස්ථාන වලින් තෝරා එක් කරන්න.",
      "browseBtn": "ස්ථාන බලන්න",
      "removeStop": "ඉවත් කරන්න",
      "nightsLabel": "රාත්‍රී",
      "stopsLabel": "ස්ථාන"
    },
    "toasts": {
      "removed": "{name} ඉවත් කළා",
      "added": "{name} එක් කළා",
      "cleared": "ගමන් මග මැකුවා",
      "copied": "පිටපත් කළා",
      "langChanged": "සිංහල භාෂාවට මාරු විය"
    }
  },
  "months": {
    "JAN": {
      "short": "ජන",
      "fullName": "ජනවාරි"
    },
    "FEB": {
      "short": "පෙබ",
      "fullName": "පෙබරවාරි"
    },
    "MAR": {
      "short": "මාර්",
      "fullName": "මාර්තු"
    },
    "APR": {
      "short": "අප්‍රේ",
      "fullName": "අප්‍රේල්"
    },
    "MAY": {
      "short": "මැයි",
      "fullName": "මැයි"
    },
    "JUN": {
      "short": "ජූනි",
      "fullName": "ජූනි"
    },
    "JUL": {
      "short": "ජූලි",
      "fullName": "ජූලි"
    },
    "AUG": {
      "short": "අගෝ",
      "fullName": "අගෝස්තු"
    },
    "SEP": {
      "short": "සැප්",
      "fullName": "සැප්තැම්බර්"
    },
    "OCT": {
      "short": "ඔක්",
      "fullName": "ඔක්තෝබර්"
    },
    "NOV": {
      "short": "නොවැ",
      "fullName": "නොවැම්බර්"
    },
    "DEC": {
      "short": "දෙසැ",
      "fullName": "දෙසැම්බර්"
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
