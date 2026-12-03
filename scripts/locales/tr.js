(function () {
  window.SERENDIB_LOCALES = window.SERENDIB_LOCALES || {};
  var base = window.SERENDIB_LOCALES.en;
  if (!base) return;
  var clone = JSON.parse(JSON.stringify(base));
  var patch = {
  "meta": {
    "code": "tr",
    "label": "Turkish",
    "native": "Türkçe",
    "dir": "ltr",
    "pageTitle": "Serendib Travels | Sri Lanka Turları ve Rota Planlayıcı"
  },
  "brandSub": "Sri Lanka",
  "nav": {
    "atlas": "Yerler",
    "compass": "Hava Durumu",
    "itineraries": "Rotalar",
    "journal": "Çay ve Sanat",
    "fieldNotes": "İpuçları",
    "myRoute": "Rotam",
    "planJourney": "Gezi Planla",
    "openRouteMobile": "Rotamı Gör"
  },
  "theme": {
    "toDark": "Gece modu",
    "toLight": "Gündüz modu",
    "darkLabel": "Gece",
    "lightLabel": "Gündüz"
  },
  "hero": {
    "titleStart": "Sri Lanka",
    "titleEm": "Yolculuğunuz.",
    "subtitle": "Özel şoför-rehberler, manzaralı dağ trenleri, vahşi yaşam safarileri ve sahil konaklamaları.",
    "ctaPrimary": "Yerleri Keşfet"
  },
  "atlasTitleStart": "Keşfedilecek",
  "atlasTitleEm": "Yerler",
  "compassStart": "En iyi mevsimler",
  "compassEm": "aylara göre",
  "itinerariesStart": "Örnek rotalar",
  "itinerariesEm": "kişiselleştirilebilir"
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
