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
    "pageTitle": "Serendib Travels | Wycieczki po Sri Lance"
  },
  "ui": {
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
      "skipToContent": "Przejdź do treści"
    },
    "atlas": {
      "titleStart": "Miejsca na",
      "titleEm": "Sri Lance",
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
      "searchPlaceholder": "Szukaj miejsca lub regionu...",
      "showAllBtn": "Pokaż wszystkie ({count})",
      "showLessBtn": "Pokaż mniej"
    },
    "hotels": {
      "titleStart": "Hotele 3-, 4- i 5-gwiazdkowe",
      "titleEm": "blisko każdego miejsca",
      "searchPlaceholder": "Szukaj hotelu lub miejsca...",
      "filterAll": "Wszystkie",
      "allDestinations": "Wszystkie miejsca ({count})",
      "nearPlace": "Blisko {place}",
      "checkBooking": "Sprawdź na Booking.com",
      "showAll": "Pokaż wszystkie hotele ({count})",
      "showLess": "Pokaż mniej"
    },
    "villas": {
      "titleStart": "Wille Luksusowe, Semi-Luxury i Budżetowe",
      "titleEm": "blisko każdego miejsca",
      "searchPlaceholder": "Szukaj willi lub miejsca...",
      "filterAll": "Wszystkie wille",
      "showAll": "Pokaż wszystkie wille ({count})",
      "showLess": "Pokaż mniej"
    },
    "culture": {
      "titleStart": "Autentyczna kuchnia Sri Lanki",
      "titleEm": "i żywe tradycje",
      "filterAll": "Wszystkie (16)",
      "filterFood": "Tradycyjne potrawy (8)",
      "filterHeritage": "Dziedzictwo i rzemiosło (8)",
      "foodGroupTitle": "Tradycyjne potrawy Sri Lanki",
      "heritageGroupTitle": "Żywe dziedzictwo i rzemiosło"
    },
    "planner": {
      "title": "Zaplanuj podróż po Sri Lance",
      "step1Tab": "1. Daty i styl",
      "step2Tab": "2. Miejsca i trasa",
      "step3Tab": "3. Twój plan",
      "datePlaceholder": "Wybierz datę",
      "paceHeading": "Jakie tempo podróży wybierasz?",
      "paceRelaxed": "Spokojne",
      "paceBalanced": "Zrównoważone",
      "paceExplorer": "Intensywne",
      "groupHeading": "Kto podróżuje?",
      "groupCouple": "Para",
      "groupFamily": "Rodzina",
      "groupFriends": "Znajomi",
      "groupSolo": "Solo",
      "suggestKicker": "DOPASOWANE DO TWOICH ODPOWIEDZI",
      "refreshSuggestBtn": "↻ Odśwież propozycje",
      "addPlacesBtn": "+ Dodaj miejsca",
      "swapWithLabel": "Zamień na:",
      "backBtn": "Wstecz",
      "nextBtn": "Dalej",
      "submitBtn": "Wyślij zapytanie"
    },
    "account": {
      "navSignIn": "Zaloguj się",
      "navMyTrips": "Mój profil",
      "savedPlacesTab": "Zapisane miejsca"
    },
    "footer": {
      "privacy": "Polityka prywatności",
      "terms": "Regulamin",
      "cookieOk": "Rozumiem"
    },
    "brandSub": "Sri Lanka",
    "theme": {
      "toDark": "Tryb nocny",
      "toLight": "Tryb dzienny",
      "darkLabel": "Noc",
      "lightLabel": "Dzień"
    },
    "hero": {
      "coord": "SERENDIB TRAVELS · COLOMBO",
      "titleStart": "Twoja Podróż przez",
      "titleEm": "Sri Lankę.",
      "subtitle": "Prywatni kierowcy-przewodnicy, malownicze pociągi w górach, safari i nadmorskie wille.",
      "ctaPrimary": "Odkryj Miejsca",
      "ctaSecondary": "Weather by Month",
      "plate": "SIGIRIYA",
      "area": "ISLAND ATLAS",
      "calendar": "YEAR-ROUND SUN"
    },
    "compass": {
      "titleStart": "Najlepszy czas",
      "titleEm": "miesiąc po miesiącu"
    },
    "itineraries": {
      "titleStart": "Przykładowe trasy",
      "titleEm": "do dostosowania"
    }
  },
  "months": {
    "JAN": {
      "short": "sty",
      "fullName": "styczeń"
    },
    "FEB": {
      "short": "lut",
      "fullName": "luty"
    },
    "MAR": {
      "short": "mar",
      "fullName": "marzec"
    },
    "APR": {
      "short": "kwi",
      "fullName": "kwiecień"
    },
    "MAY": {
      "short": "maj",
      "fullName": "maj"
    },
    "JUN": {
      "short": "cze",
      "fullName": "czerwiec"
    },
    "JUL": {
      "short": "lip",
      "fullName": "lipiec"
    },
    "AUG": {
      "short": "sie",
      "fullName": "sierpień"
    },
    "SEP": {
      "short": "wrz",
      "fullName": "wrzesień"
    },
    "OCT": {
      "short": "paź",
      "fullName": "październik"
    },
    "NOV": {
      "short": "lis",
      "fullName": "listopad"
    },
    "DEC": {
      "short": "gru",
      "fullName": "grudzień"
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
