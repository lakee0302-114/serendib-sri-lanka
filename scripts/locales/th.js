(function () {
  window.SERENDIB_LOCALES = window.SERENDIB_LOCALES || {};
  var base = window.SERENDIB_LOCALES.en;
  if (!base) return;
  var clone = JSON.parse(JSON.stringify(base));
  var patch = {
  "meta": {
    "code": "th",
    "label": "Thai",
    "native": "ภาษาไทย",
    "dir": "ltr",
    "pageTitle": "Serendib Travels | ทัวร์ศรีลังกาและวางแผนเส้นทาง"
  },
  "brandSub": "ศรีลังกา",
  "nav": {
    "atlas": "สถานที่",
    "compass": "สภาพอากาศ",
    "itineraries": "เส้นทาง",
    "journal": "ชาและศิลปะ",
    "fieldNotes": "คำแนะนำ",
    "myRoute": "เส้นทางของฉัน",
    "planJourney": "วางแผนทริป",
    "openRouteMobile": "ดูเส้นทางของฉัน"
  },
  "theme": {
    "toDark": "โหมดกลางคืน",
    "toLight": "โหมดกลางวัน",
    "darkLabel": "กลางคืน",
    "lightLabel": "กลางวัน"
  },
  "hero": {
    "titleStart": "การเดินทางของคุณใน",
    "titleEm": "ศรีลังกา.",
    "subtitle": "คนขับรถและไกด์ส่วนตัว รถไฟสายภูเขา ซาฟารีสัตว์ป่า และที่พักริมทะเลทั่วเกาะ.",
    "ctaPrimary": "สำรวจสถานที่"
  },
  "atlasTitleStart": "สถานที่ท่องเที่ยว",
  "atlasTitleEm": "ศรีลังกา",
  "compassStart": "ฤดูกาลที่ดีที่สุด",
  "compassEm": "รายเดือน",
  "itinerariesStart": "ตัวอย่างเส้นทาง",
  "itinerariesEm": "ปรับแต่งได้"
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
