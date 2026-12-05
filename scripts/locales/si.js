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
  "brandSub": "ශ්‍රී ලංකා",
  "nav": {
    "atlas": "ස්ථාන",
    "compass": "කාලගුණය",
    "itineraries": "ගමන් මාර්ග",
    "journal": "තේ සහ කලා",
    "fieldNotes": "උපදෙස්",
    "myRoute": "මගේ ගමන",
    "planJourney": "ගමන සැලසුම් කරන්න",
    "openRouteMobile": "මගේ ගමන බලන්න"
  },
  "theme": {
    "toDark": "රාත්‍රී තේමාව",
    "toLight": "දිවා තේමාව",
    "darkLabel": "රාත්‍රී",
    "lightLabel": "දිවා"
  },
  "hero": {
    "titleStart": "ශ්‍රී ලංකාවේ ඔබේ",
    "titleEm": "සංචාරය.",
    "subtitle": "පෞද්ගලික රියදුරු-මාර්ගෝපදේශකයන්, කඳුරට දුම්රිය ගමන්, වනජීවී සෆාරි සහ වෙරළ නවාතැන්.",
    "ctaPrimary": "ස්ථාන බලන්න"
  },
  "atlasTitleStart": "සංචාරක ස්ථාන",
  "atlasTitleEm": "35ක්",
  "compassStart": "හොඳම කාලය",
  "compassEm": "මාසය අනුව",
  "itinerariesStart": "නිදසුන් ගමන්",
  "itinerariesEm": "ඔබට ගැලපෙන ලෙස"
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
  clone.ui.planner.step2Tab = '2. ස්ථාන සහ ගමන් මග';
  window.SERENDIB_LOCALES[patch.meta.code] = clone;
})();
