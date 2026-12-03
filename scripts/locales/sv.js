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
  "brandSub": "Sri Lanka",
  "nav": {
    "atlas": "Platser",
    "compass": "Väder",
    "itineraries": "Rutter",
    "journal": "Te & Konst",
    "fieldNotes": "Tips",
    "myRoute": "Min Rutt",
    "planJourney": "Planera Resa",
    "openRouteMobile": "Visa Min Rutt"
  },
  "theme": {
    "toDark": "Nattläge",
    "toLight": "Dagläge",
    "darkLabel": "Natt",
    "lightLabel": "Dag"
  },
  "hero": {
    "titleStart": "Din Resa Genom",
    "titleEm": "Sri Lanka.",
    "subtitle": "Privata chaufför-guider, natursköna bergståg, safari och strandboenden över hela ön.",
    "ctaPrimary": "Utforska Platser"
  },
  "atlasTitleStart": "Utvalda platser",
  "atlasTitleEm": "på Sri Lanka",
  "compassStart": "Bästa säsong",
  "compassEm": "månad för månad",
  "itinerariesStart": "Exempelresor",
  "itinerariesEm": "att anpassa"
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
