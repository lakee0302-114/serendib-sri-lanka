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
  "ui": {
    "nav": {
      "atlas": "สถานที่",
      "compass": "สภาพอากาศ",
      "itineraries": "เส้นทาง",
      "journal": "ชาและศิลปะ",
      "fieldNotes": "คำแนะนำ",
      "myRoute": "เส้นทางของฉัน",
      "planJourney": "วางแผนทริป",
      "openRouteMobile": "ดูเส้นทางของฉัน",
      "deskCoord": "COLOMBO 03 · GALLE ROAD",
      "hotels": "โรงแรม",
      "villas": "วิลล่า",
      "culture": "อาหารและวัฒนธรรม",
      "backExplorer": "← กลับหน้าหลัก",
      "skipToContent": "ข้ามไปยังเนื้อหาหลัก"
    },
    "atlas": {
      "titleStart": "สถานที่ท่องเที่ยว",
      "titleEm": "ศรีลังกา",
      "filters": {
        "all": "ทั้งหมด (35)",
        "cultural": "เมืองโบราณ",
        "highlands": "ภูเขาและไร่ชา",
        "south": "ชายฝั่งใต้",
        "wildlife": "ซาฟารีสัตว์ป่า",
        "northeast": "เหนือและตะวันออก"
      },
      "dossierBtn": "ดูข้อมูล",
      "addStop": "+ เพิ่ม",
      "savedStop": "✓ เพิ่มแล้ว",
      "searchPlaceholder": "ค้นหาสถานที่หรือภูมิภาค...",
      "showAllBtn": "แสดงทั้งหมด {count} แห่ง",
      "showLessBtn": "แสดงน้อยลง"
    },
    "hotels": {
      "titleStart": "โรงแรมระดับ 3, 4 และ 5 ดาว",
      "titleEm": "ใกล้ทุกจุดหมาย",
      "searchPlaceholder": "ค้นหาโรงแรมหรือสถานที่...",
      "filterAll": "ทั้งหมด",
      "allDestinations": "ทุกจุดหมาย ({count})",
      "nearPlace": "ใกล้ {place}",
      "checkBooking": "ดูบน Booking.com",
      "showAll": "แสดงโรงแรมทั้งหมด {count} แห่ง",
      "showLess": "ย่อ"
    },
    "villas": {
      "titleStart": "วิลล่าหรู กึ่งหรู และราคาประหยัด",
      "titleEm": "ใกล้ทุกจุดหมาย",
      "searchPlaceholder": "ค้นหาวิลล่าหรือสถานที่...",
      "filterAll": "วิลล่าทั้งหมด",
      "showAll": "แสดงวิลล่าทั้งหมด {count} แห่ง",
      "showLess": "ย่อ"
    },
    "culture": {
      "titleStart": "อาหารศรีลังกาต้นตำรับ",
      "titleEm": "และมรดกทางวัฒนธรรม",
      "filterAll": "ทั้งหมด (16)",
      "filterFood": "อาหารท้องถิ่น (8)",
      "filterHeritage": "ศิลปะและหัตถกรรม (8)",
      "foodGroupTitle": "อาหารศรีลังกาต้นตำรับ",
      "heritageGroupTitle": "มรดกทางวัฒนธรรมและงานฝีมือ"
    },
    "planner": {
      "title": "วางแผนทริปศรีลังกาของคุณ",
      "step1Tab": "1. วันเดินทางและสไตล์",
      "step2Tab": "2. สถานที่และเส้นทาง",
      "step3Tab": "3. แผนของคุณ",
      "datePlaceholder": "เลือกวันที่",
      "paceHeading": "ต้องการจังหวะการเดินทางแบบไหน?",
      "paceRelaxed": "สบายๆ ไม่เร่งรีบ",
      "paceBalanced": "สมดุล",
      "paceExplorer": "เที่ยวคุ้มครบไฮไลต์",
      "groupHeading": "เดินทางกับใคร?",
      "groupCouple": "คู่รัก",
      "groupFamily": "ครอบครัว",
      "groupFriends": "กลุ่มเพื่อน",
      "groupSolo": "คนเดียว",
      "suggestKicker": "แนะนำตามคำตอบของคุณ",
      "refreshSuggestBtn": "↻ รีเฟรชคำแนะนำ",
      "addPlacesBtn": "+ เพิ่มสถานที่",
      "swapWithLabel": "สลับเป็น:",
      "backBtn": "ย้อนกลับ",
      "nextBtn": "ถัดไป",
      "submitBtn": "ส่งแผนการเดินทาง"
    },
    "account": {
      "navSignIn": "เข้าสู่ระบบ",
      "navMyTrips": "โปรไฟล์ของฉัน",
      "savedPlacesTab": "สถานที่ที่บันทึกไว้"
    },
    "footer": {
      "privacy": "นโยบายความเป็นส่วนตัว",
      "terms": "ข้อกำหนดการใช้งาน",
      "cookieOk": "ตกลง"
    },
    "brandSub": "ศรีลังกา",
    "theme": {
      "toDark": "โหมดกลางคืน",
      "toLight": "โหมดกลางวัน",
      "darkLabel": "กลางคืน",
      "lightLabel": "กลางวัน"
    },
    "hero": {
      "coord": "SERENDIB TRAVELS · COLOMBO",
      "titleStart": "การเดินทางของคุณใน",
      "titleEm": "ศรีลังกา.",
      "subtitle": "คนขับรถและไกด์ส่วนตัว รถไฟสายภูเขา ซาฟารีสัตว์ป่า และที่พักริมทะเลทั่วเกาะ.",
      "ctaPrimary": "สำรวจสถานที่",
      "ctaSecondary": "Weather by Month",
      "plate": "SIGIRIYA",
      "area": "ISLAND ATLAS",
      "calendar": "YEAR-ROUND SUN"
    },
    "compass": {
      "titleStart": "ฤดูกาลที่ดีที่สุด",
      "titleEm": "รายเดือน"
    },
    "itineraries": {
      "titleStart": "ตัวอย่างเส้นทาง",
      "titleEm": "ปรับแต่งได้"
    }
  },
  "months": {
    "JAN": {
      "short": "ม.ค.",
      "fullName": "มกราคม"
    },
    "FEB": {
      "short": "ก.พ.",
      "fullName": "กุมภาพันธ์"
    },
    "MAR": {
      "short": "มี.ค.",
      "fullName": "มีนาคม"
    },
    "APR": {
      "short": "เม.ย.",
      "fullName": "เมษายน"
    },
    "MAY": {
      "short": "พ.ค.",
      "fullName": "พฤษภาคม"
    },
    "JUN": {
      "short": "มิ.ย.",
      "fullName": "มิถุนายน"
    },
    "JUL": {
      "short": "ก.ค.",
      "fullName": "กรกฎาคม"
    },
    "AUG": {
      "short": "ส.ค.",
      "fullName": "สิงหาคม"
    },
    "SEP": {
      "short": "ก.ย.",
      "fullName": "กันยายน"
    },
    "OCT": {
      "short": "ต.ค.",
      "fullName": "ตุลาคม"
    },
    "NOV": {
      "short": "พ.ย.",
      "fullName": "พฤศจิกายน"
    },
    "DEC": {
      "short": "ธ.ค.",
      "fullName": "ธันวาคม"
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
  window.SERENDIB_LOCALES["th"] = clone;
})();
