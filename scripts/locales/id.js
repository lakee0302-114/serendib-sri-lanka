(function () {
  window.SERENDIB_LOCALES = window.SERENDIB_LOCALES || {};
  var base = window.SERENDIB_LOCALES.en;
  if (!base) return;
  var clone = JSON.parse(JSON.stringify(base));
  var patch = {
  "meta": {
    "code": "id",
    "label": "Indonesian",
    "native": "Bahasa Indonesia",
    "dir": "ltr",
    "pageTitle": "Serendib Travels | Tur & Perencana Rute Sri Lanka"
  },
  "brandSub": "Sri Lanka",
  "nav": {
    "atlas": "Destinasi",
    "compass": "Cuaca",
    "itineraries": "Rute",
    "journal": "Teh & Seni",
    "fieldNotes": "Tips",
    "myRoute": "Rute Saya",
    "planJourney": "Rencanakan Perjalanan",
    "openRouteMobile": "Lihat Rute Saya"
  },
  "theme": {
    "toDark": "Mode malam",
    "toLight": "Mode siang",
    "darkLabel": "Malam",
    "lightLabel": "Siang"
  },
  "hero": {
    "titleStart": "Perjalanan Anda di",
    "titleEm": "Sri Lanka.",
    "subtitle": "Sopir-pemandu pribadi, kereta pegunungan yang indah, safari satwa liar, dan penginapan pantai.",
    "ctaPrimary": "Jelajahi Destinasi"
  },
  "atlasTitleStart": "Destinasi pilihan",
  "atlasTitleEm": "di Sri Lanka",
  "compassStart": "Musim terbaik",
  "compassEm": "bulan ke bulan",
  "itinerariesStart": "Contoh perjalanan",
  "itinerariesEm": "siap disesuaikan"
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
