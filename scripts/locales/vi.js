(function () {
  window.SERENDIB_LOCALES = window.SERENDIB_LOCALES || {};
  var base = window.SERENDIB_LOCALES.en;
  if (!base) return;
  var clone = JSON.parse(JSON.stringify(base));
  var patch = {
  "meta": {
    "code": "vi",
    "label": "Vietnamese",
    "native": "Tiếng Việt",
    "dir": "ltr",
    "pageTitle": "Serendib Travels | Tour & Lập Lịch Trình Sri Lanka"
  },
  "brandSub": "Sri Lanka",
  "nav": {
    "atlas": "Điểm đến",
    "compass": "Thời tiết",
    "itineraries": "Lịch trình",
    "journal": "Trà & Nghệ thuật",
    "fieldNotes": "Mẹo hay",
    "myRoute": "Lộ trình",
    "planJourney": "Lập Kế Hoạch",
    "openRouteMobile": "Xem Lộ Trình"
  },
  "theme": {
    "toDark": "Chế độ tối",
    "toLight": "Chế độ sáng",
    "darkLabel": "Tối",
    "lightLabel": "Sáng"
  },
  "hero": {
    "titleStart": "Hành Trình Khám Phá",
    "titleEm": "Sri Lanka.",
    "subtitle": "Tài xế kiêm hướng dẫn viên riêng, tàu hỏa qua đồi chè, safari động vật hoang dã và khu nghỉ dưỡng biển.",
    "ctaPrimary": "Khám Phá Điểm Đến"
  },
  "atlasTitleStart": "Điểm đến nổi bật",
  "atlasTitleEm": "tại Sri Lanka",
  "compassStart": "Mùa đẹp nhất",
  "compassEm": "theo từng tháng",
  "itinerariesStart": "Lịch trình mẫu",
  "itinerariesEm": "dễ dàng tùy chỉnh"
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
