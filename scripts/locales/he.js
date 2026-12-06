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
    "pageTitle": "Serendib Travels | טיולים פרטיים בסרי לנקה"
  },
  "ui": {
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
      "skipToContent": "דלג לתוכן הראשי"
    },
    "atlas": {
      "titleStart": "יעדים נבחרים",
      "titleEm": "בסרי לנקה",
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
      "searchPlaceholder": "חפש יעד או אזור...",
      "showAllBtn": "הצג את כל {count} היעדים",
      "showLessBtn": "הצג פחות"
    },
    "hotels": {
      "titleStart": "מלונות 3, 4 ו-5 כוכבים",
      "titleEm": "ליד כל יעד",
      "searchPlaceholder": "חפש מלון או יעד...",
      "filterAll": "כל המלונות",
      "allDestinations": "כל היעדים ({count})",
      "nearPlace": "ליד {place}",
      "checkBooking": "בדיקה ב-Booking.com",
      "showAll": "הצג את כל {count} המלונות",
      "showLess": "הצג פחות"
    },
    "villas": {
      "titleStart": "וילות יוקרה, חצי-יוקרה ותקציב",
      "titleEm": "ליד כל יעד",
      "searchPlaceholder": "חפש וילה או יעד...",
      "filterAll": "כל הווילות",
      "showAll": "הצג את כל {count} הווילות",
      "showLess": "הצג פחות"
    },
    "culture": {
      "titleStart": "המטבח הסרי לנקי האותנטי",
      "titleEm": "ומסורות חיות",
      "filterAll": "הכל (16)",
      "filterFood": "מאכלים מסורתיים (8)",
      "filterHeritage": "מורשת ואומנות (8)",
      "foodGroupTitle": "מאכלים סרי לנקיים מסורתיים",
      "heritageGroupTitle": "מורשת חיה ואומנויות"
    },
    "planner": {
      "title": "תכננו את המסע שלכם בסרי לנקה",
      "step1Tab": "1. תאריכים וסגנון",
      "step2Tab": "2. יעדים ומסלול",
      "step3Tab": "3. התוכנית שלכם",
      "datePlaceholder": "בחר תאריך",
      "paceHeading": "באיזה קצב תרצו לטייל?",
      "paceRelaxed": "רגוע",
      "paceBalanced": "מאוזן",
      "paceExplorer": "חוקר",
      "groupHeading": "מי מטייל?",
      "groupCouple": "זוג",
      "groupFamily": "משפחה",
      "groupFriends": "חברים",
      "groupSolo": "לבד",
      "suggestKicker": "מותאם לתשובות שלכם",
      "refreshSuggestBtn": "↻ רענן הצעות",
      "addPlacesBtn": "+ הוסף יעדים",
      "swapWithLabel": "החלף ב:",
      "backBtn": "חזרה",
      "nextBtn": "השלב הבא",
      "submitBtn": "שלח בקשה"
    },
    "account": {
      "navSignIn": "התחברות",
      "navMyTrips": "הפרופיל שלי",
      "savedPlacesTab": "מקומות שמורים"
    },
    "footer": {
      "privacy": "מדיניות פרטיות",
      "terms": "תנאי שימוש",
      "cookieOk": "הבנתי"
    },
    "brandSub": "סרי לנקה",
    "theme": {
      "toDark": "מצב לילה",
      "toLight": "מצב יום",
      "darkLabel": "לילה",
      "lightLabel": "יום"
    },
    "hero": {
      "coord": "SERENDIB TRAVELS · COLOMBO",
      "titleStart": "המסע שלכם ברחבי",
      "titleEm": "סרי לנקה.",
      "subtitle": "נהגים-מדריכים פרטיים, רכבות הרים ציוריות, ספארי חיות בר וריזורטים על החוף.",
      "ctaPrimary": "גלו יעדים",
      "ctaSecondary": "Weather by Month",
      "plate": "SIGIRIYA",
      "area": "ISLAND ATLAS",
      "calendar": "YEAR-ROUND SUN"
    },
    "compass": {
      "titleStart": "העונות הטובות ביותר",
      "titleEm": "לפי חודש"
    },
    "itineraries": {
      "titleStart": "מסלולים לדוגמה",
      "titleEm": "להתאמה אישית"
    }
  },
  "months": {
    "JAN": {
      "short": "ינו׳",
      "fullName": "ינואר"
    },
    "FEB": {
      "short": "פבר׳",
      "fullName": "פברואר"
    },
    "MAR": {
      "short": "מרץ",
      "fullName": "מרץ"
    },
    "APR": {
      "short": "אפר׳",
      "fullName": "אפריל"
    },
    "MAY": {
      "short": "מאי",
      "fullName": "מאי"
    },
    "JUN": {
      "short": "יוני",
      "fullName": "יוני"
    },
    "JUL": {
      "short": "יולי",
      "fullName": "יולי"
    },
    "AUG": {
      "short": "אוג׳",
      "fullName": "אוגוסט"
    },
    "SEP": {
      "short": "ספט׳",
      "fullName": "ספטמבר"
    },
    "OCT": {
      "short": "אוק׳",
      "fullName": "אוקטובר"
    },
    "NOV": {
      "short": "נוב׳",
      "fullName": "נובמבר"
    },
    "DEC": {
      "short": "דצמ׳",
      "fullName": "דצמבר"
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
