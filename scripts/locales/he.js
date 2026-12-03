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
  "brandSub": "סרי לנקה",
  "nav": {
    "atlas": "יעדים",
    "compass": "מזג אוויר",
    "itineraries": "מסלולים",
    "journal": "תה ואמנות",
    "fieldNotes": "טיפים",
    "myRoute": "המסלול שלי",
    "planJourney": "תכנון טיול",
    "openRouteMobile": "צפייה במסלול"
  },
  "theme": {
    "toDark": "מצב לילה",
    "toLight": "מצב יום",
    "darkLabel": "לילה",
    "lightLabel": "יום"
  },
  "hero": {
    "titleStart": "המסע שלכם ברחבי",
    "titleEm": "סרי לנקה.",
    "subtitle": "נהגים-מדריכים פרטיים, רכבות הרים ציוריות, ספארי חיות בר וריזורטים על החוף.",
    "ctaPrimary": "גלו יעדים"
  },
  "atlasTitleStart": "יעדים נבחרים",
  "atlasTitleEm": "בסרי לנקה",
  "compassStart": "העונות הטובות ביותר",
  "compassEm": "לפי חודש",
  "itinerariesStart": "מסלולים לדוגמה",
  "itinerariesEm": "להתאמה אישית"
};
  clone.meta = Object.assign({}, clone.meta, patch.meta);
  clone.ui.brandSub = patch.brandSub;
  clone.ui.nav = Object.assign({}, clone.ui.nav, patch.nav);
  clone.ui.theme = Object.assign({}, clone.ui.theme, patch.theme);
  clone.ui.hero = Object.assign({}, clone.ui.hero, patch.hero);
  clone.ui.atlas.titleStart = patch.atlasTitleStart;
  clone.ui.atlas.titleEm = patch.atlasTitleEm;
  clone.ui.compass.titleStart = patch.compassStart;
  clone.ui.compass.titleEm = patch.compassEm;
  clone.ui.itineraries.titleStart = patch.itinerariesStart;
  clone.ui.itineraries.titleEm = patch.itinerariesEm;
  window.SERENDIB_LOCALES[patch.meta.code] = clone;
})();
