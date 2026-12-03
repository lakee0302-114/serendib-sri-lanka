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
  "brandSub": "Sri Lanka",
  "nav": {
    "atlas": "Miejsca",
    "compass": "Pogoda",
    "itineraries": "Trasy",
    "journal": "Herbata i Sztuka",
    "fieldNotes": "Porady",
    "myRoute": "Moja Trasa",
    "planJourney": "Zaplanuj Podróż",
    "openRouteMobile": "Otwórz Trasę"
  },
  "theme": {
    "toDark": "Tryb nocny",
    "toLight": "Tryb dzienny",
    "darkLabel": "Noc",
    "lightLabel": "Dzień"
  },
  "hero": {
    "titleStart": "Twoja Podróż przez",
    "titleEm": "Sri Lankę.",
    "subtitle": "Prywatni kierowcy-przewodnicy, malownicze pociągi w górach, safari i nadmorskie wille.",
    "ctaPrimary": "Odkryj Miejsca"
  },
  "atlasTitleStart": "Miejsca na",
  "atlasTitleEm": "Sri Lance",
  "compassStart": "Najlepszy czas",
  "compassEm": "miesiąc po miesiącu",
  "itinerariesStart": "Przykładowe trasy",
  "itinerariesEm": "do dostosowania"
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
