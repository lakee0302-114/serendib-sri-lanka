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
    "pageTitle": "Serendib Travels | Privata Resor på Sri Lanka"
  },
  "ui": {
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
      "skipToContent": "Hoppa till innehåll"
    },
    "atlas": {
      "titleStart": "Utvalda platser",
      "titleEm": "på Sri Lanka",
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
      "searchPlaceholder": "Sök plats eller region...",
      "showAllBtn": "Visa alla {count} platser",
      "showLessBtn": "Visa färre"
    },
    "hotels": {
      "titleStart": "3-, 4- och 5-stjärniga hotell",
      "titleEm": "nära varje resmål",
      "searchPlaceholder": "Sök hotell eller plats...",
      "filterAll": "Alla hotell",
      "allDestinations": "Alla resmål ({count})",
      "nearPlace": "Nära {place}",
      "checkBooking": "Se på Booking.com",
      "showAll": "Visa alla {count} hotell",
      "showLess": "Visa färre"
    },
    "villas": {
      "titleStart": "Lyx-, Semi-Lyx- & Budgetvillor",
      "titleEm": "nära varje resmål",
      "searchPlaceholder": "Sök villa eller plats...",
      "filterAll": "Alla villor",
      "showAll": "Visa alla {count} villor",
      "showLess": "Visa färre"
    },
    "culture": {
      "titleStart": "Autentisk lankesisk mat",
      "titleEm": "& levande traditioner",
      "filterAll": "Alla (16)",
      "filterFood": "Traditionell mat (8)",
      "filterHeritage": "Kulturarv & Hantverk (8)",
      "foodGroupTitle": "Traditionella rätter från Sri Lanka",
      "heritageGroupTitle": "Levande kulturarv & hantverk"
    },
    "planner": {
      "title": "Planera din resa till Sri Lanka",
      "step1Tab": "1. Datum & Stil",
      "step2Tab": "2. Platser & Rutt",
      "step3Tab": "3. Din plan",
      "datePlaceholder": "Välj datum",
      "paceHeading": "Vilket restempo föredrar du?",
      "paceRelaxed": "Lugnt",
      "paceBalanced": "Balanserat",
      "paceExplorer": "Upptäckare",
      "groupHeading": "Vem reser?",
      "groupCouple": "Par",
      "groupFamily": "Familj",
      "groupFriends": "Vänner",
      "groupSolo": "Solo",
      "suggestKicker": "ANPASSAT EFTER DINA SVAR",
      "refreshSuggestBtn": "↻ Uppdatera förslag",
      "addPlacesBtn": "+ Lägg till platser",
      "swapWithLabel": "Byt mot:",
      "backBtn": "Tillbaka",
      "nextBtn": "Nästa steg",
      "submitBtn": "Skicka förfrågan"
    },
    "account": {
      "navSignIn": "Logga in",
      "navMyTrips": "Min profil",
      "savedPlacesTab": "Sparade platser"
    },
    "footer": {
      "privacy": "Integritetspolicy",
      "terms": "Villkor",
      "cookieOk": "OK"
    },
    "brandSub": "Sri Lanka",
    "theme": {
      "toDark": "Nattläge",
      "toLight": "Dagläge",
      "darkLabel": "Natt",
      "lightLabel": "Dag"
    },
    "hero": {
      "coord": "SERENDIB TRAVELS · COLOMBO",
      "titleStart": "Din Resa Genom",
      "titleEm": "Sri Lanka.",
      "subtitle": "Privata chaufför-guider, natursköna bergståg, safari och strandboenden över hela ön.",
      "ctaPrimary": "Utforska Platser",
      "ctaSecondary": "Weather by Month",
      "plate": "SIGIRIYA",
      "area": "ISLAND ATLAS",
      "calendar": "YEAR-ROUND SUN"
    },
    "compass": {
      "titleStart": "Bästa säsong",
      "titleEm": "månad för månad"
    },
    "itineraries": {
      "titleStart": "Exempelresor",
      "titleEm": "att anpassa"
    }
  },
  "months": {
    "JAN": {
      "short": "jan.",
      "fullName": "januari"
    },
    "FEB": {
      "short": "feb.",
      "fullName": "februari"
    },
    "MAR": {
      "short": "mars",
      "fullName": "mars"
    },
    "APR": {
      "short": "apr.",
      "fullName": "april"
    },
    "MAY": {
      "short": "maj",
      "fullName": "maj"
    },
    "JUN": {
      "short": "juni",
      "fullName": "juni"
    },
    "JUL": {
      "short": "juli",
      "fullName": "juli"
    },
    "AUG": {
      "short": "aug.",
      "fullName": "augusti"
    },
    "SEP": {
      "short": "sep.",
      "fullName": "september"
    },
    "OCT": {
      "short": "okt.",
      "fullName": "oktober"
    },
    "NOV": {
      "short": "nov.",
      "fullName": "november"
    },
    "DEC": {
      "short": "dec.",
      "fullName": "december"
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
