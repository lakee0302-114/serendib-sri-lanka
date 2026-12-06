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
  "ui": {
    "nav": {
      "atlas": "Điểm đến",
      "compass": "Thời tiết",
      "itineraries": "Lịch trình",
      "journal": "Trà & Nghệ thuật",
      "fieldNotes": "Mẹo hay",
      "myRoute": "Lộ trình",
      "planJourney": "Lập Kế Hoạch",
      "openRouteMobile": "Xem Lộ Trình",
      "deskCoord": "COLOMBO 03 · GALLE ROAD",
      "hotels": "Khách sạn",
      "villas": "Biệt thự",
      "culture": "Ẩm thực & Truyền thống",
      "backExplorer": "← Về trang chủ",
      "skipToContent": "Chuyển đến nội dung chính"
    },
    "atlas": {
      "titleStart": "Điểm đến nổi bật",
      "titleEm": "tại Sri Lanka",
      "filters": {
        "all": "Tất cả (35)",
        "cultural": "Văn hóa",
        "highlands": "Cao nguyên trà",
        "south": "Bờ biển Nam",
        "wildlife": "Safari hoang dã",
        "northeast": "Bắc & Đông"
      },
      "dossierBtn": "Xem",
      "addStop": "+ Thêm",
      "savedStop": "✓ Đã thêm",
      "searchPlaceholder": "Tìm địa điểm hoặc vùng...",
      "showAllBtn": "Xem tất cả {count} điểm đến",
      "showLessBtn": "Thu gọn"
    },
    "hotels": {
      "titleStart": "Khách sạn 3, 4 & 5 sao",
      "titleEm": "gần mỗi điểm đến",
      "searchPlaceholder": "Tìm khách sạn hoặc địa điểm...",
      "filterAll": "Tất cả",
      "allDestinations": "Tất cả điểm đến ({count})",
      "nearPlace": "Gần {place}",
      "checkBooking": "Xem trên Booking.com",
      "showAll": "Xem tất cả {count} khách sạn",
      "showLess": "Thu gọn"
    },
    "villas": {
      "titleStart": "Biệt thự Cao cấp, Bán cao cấp & Tiết kiệm",
      "titleEm": "gần mỗi điểm đến",
      "searchPlaceholder": "Tìm biệt thự hoặc địa điểm...",
      "filterAll": "Tất cả biệt thự",
      "showAll": "Xem tất cả {count} biệt thự",
      "showLess": "Thu gọn"
    },
    "culture": {
      "titleStart": "Ẩm thực Sri Lanka đích thực",
      "titleEm": "& Di sản sống",
      "filterAll": "Tất cả (16)",
      "filterFood": "Món ăn truyền thống (8)",
      "filterHeritage": "Di sản & Thủ công (8)",
      "foodGroupTitle": "Món ăn truyền thống Sri Lanka",
      "heritageGroupTitle": "Di sản văn hóa & Thủ công"
    },
    "planner": {
      "title": "Lên kế hoạch hành trình Sri Lanka",
      "step1Tab": "1. Ngày & Phong cách",
      "step2Tab": "2. Điểm đến & Lộ trình",
      "step3Tab": "3. Kế hoạch của bạn",
      "datePlaceholder": "Chọn ngày",
      "paceHeading": "Bạn muốn nhịp độ chuyến đi thế nào?",
      "paceRelaxed": "Thư thả",
      "paceBalanced": "Cân bằng",
      "paceExplorer": "Khám phá nhiều nơi",
      "groupHeading": "Bạn đi cùng ai?",
      "groupCouple": "Cặp đôi",
      "groupFamily": "Gia đình",
      "groupFriends": "Bạn bè",
      "groupSolo": "Một mình",
      "suggestKicker": "GỢI Ý THEO CÂU TRẢ LỜI CỦA BẠN",
      "refreshSuggestBtn": "↻ Làm mới gợi ý",
      "addPlacesBtn": "+ Thêm điểm đến",
      "swapWithLabel": "Đổi sang:",
      "backBtn": "Quay lại",
      "nextBtn": "Tiếp theo",
      "submitBtn": "Gửi yêu cầu"
    },
    "account": {
      "navSignIn": "Đăng nhập",
      "navMyTrips": "Hồ sơ của tôi",
      "savedPlacesTab": "Địa điểm đã lưu"
    },
    "footer": {
      "privacy": "Chính sách bảo mật",
      "terms": "Điều khoản dịch vụ",
      "cookieOk": "Đã hiểu"
    },
    "brandSub": "Sri Lanka",
    "theme": {
      "toDark": "Chế độ tối",
      "toLight": "Chế độ sáng",
      "darkLabel": "Tối",
      "lightLabel": "Sáng"
    },
    "hero": {
      "coord": "SERENDIB TRAVELS · COLOMBO",
      "titleStart": "Hành Trình Khám Phá",
      "titleEm": "Sri Lanka.",
      "subtitle": "Tài xế kiêm hướng dẫn viên riêng, tàu hỏa qua đồi chè, safari động vật hoang dã và khu nghỉ dưỡng biển.",
      "ctaPrimary": "Khám Phá Điểm Đến",
      "ctaSecondary": "Weather by Month",
      "plate": "SIGIRIYA",
      "area": "ISLAND ATLAS",
      "calendar": "YEAR-ROUND SUN"
    },
    "compass": {
      "titleStart": "Mùa đẹp nhất",
      "titleEm": "theo từng tháng"
    },
    "itineraries": {
      "titleStart": "Lịch trình mẫu",
      "titleEm": "dễ dàng tùy chỉnh"
    }
  },
  "months": {
    "JAN": {
      "short": "Tháng 1",
      "fullName": "Tháng 1"
    },
    "FEB": {
      "short": "Tháng 2",
      "fullName": "Tháng 2"
    },
    "MAR": {
      "short": "Tháng 3",
      "fullName": "Tháng 3"
    },
    "APR": {
      "short": "Tháng 4",
      "fullName": "Tháng 4"
    },
    "MAY": {
      "short": "Tháng 5",
      "fullName": "Tháng 5"
    },
    "JUN": {
      "short": "Tháng 6",
      "fullName": "Tháng 6"
    },
    "JUL": {
      "short": "Tháng 7",
      "fullName": "Tháng 7"
    },
    "AUG": {
      "short": "Tháng 8",
      "fullName": "Tháng 8"
    },
    "SEP": {
      "short": "Tháng 9",
      "fullName": "Tháng 9"
    },
    "OCT": {
      "short": "Tháng 10",
      "fullName": "Tháng 10"
    },
    "NOV": {
      "short": "Tháng 11",
      "fullName": "Tháng 11"
    },
    "DEC": {
      "short": "Tháng 12",
      "fullName": "Tháng 12"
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
  window.SERENDIB_LOCALES["vi"] = clone;
})();
