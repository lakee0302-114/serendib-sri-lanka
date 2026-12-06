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
  "ui": {
    "nav": {
      "atlas": "Destinasi",
      "compass": "Cuaca",
      "itineraries": "Rute",
      "journal": "Teh & Seni",
      "fieldNotes": "Tips",
      "myRoute": "Rute Saya",
      "planJourney": "Rencanakan Perjalanan",
      "openRouteMobile": "Lihat Rute Saya",
      "deskCoord": "COLOMBO 03 · GALLE ROAD",
      "hotels": "Hotel",
      "villas": "Vila",
      "culture": "Kuliner & Tradisi",
      "backExplorer": "← Kembali ke Beranda",
      "skipToContent": "Lewati ke konten utama"
    },
    "atlas": {
      "titleStart": "Destinasi pilihan",
      "titleEm": "di Sri Lanka",
      "filters": {
        "all": "Semua (35)",
        "cultural": "Budaya",
        "highlands": "Dataran Tinggi",
        "south": "Pantai Selatan",
        "wildlife": "Safari Satwa",
        "northeast": "Utara & Timur"
      },
      "dossierBtn": "Lihat",
      "addStop": "+ Tambah",
      "savedStop": "✓ Tersimpan",
      "searchPlaceholder": "Cari tempat atau wilayah...",
      "showAllBtn": "Tampilkan semua {count} tempat",
      "showLessBtn": "Lebih sedikit"
    },
    "hotels": {
      "titleStart": "Hotel Bintang 3, 4 & 5",
      "titleEm": "dekat setiap destinasi",
      "searchPlaceholder": "Cari hotel atau tempat...",
      "filterAll": "Semua Hotel",
      "allDestinations": "Semua Destinasi ({count})",
      "nearPlace": "Dekat {place}",
      "checkBooking": "Cek di Booking.com",
      "showAll": "Lihat Semua {count} Hotel",
      "showLess": "Sembunyikan"
    },
    "villas": {
      "titleStart": "Vila Mewah, Semi-Mewah & Hemat",
      "titleEm": "dekat setiap destinasi",
      "searchPlaceholder": "Cari vila atau tempat...",
      "filterAll": "Semua Vila",
      "showAll": "Lihat Semua {count} Vila",
      "showLess": "Sembunyikan"
    },
    "culture": {
      "titleStart": "Kuliner Asli Sri Lanka",
      "titleEm": "& Tradisi Hidup",
      "filterAll": "Semua (16)",
      "filterFood": "Makanan Tradisional (8)",
      "filterHeritage": "Warisan & Kerajinan (8)",
      "foodGroupTitle": "Hidangan Tradisional Sri Lanka",
      "heritageGroupTitle": "Warisan Budaya & Kerajinan"
    },
    "planner": {
      "title": "Rencanakan Perjalanan Sri Lanka Anda",
      "step1Tab": "1. Tanggal & Gaya",
      "step2Tab": "2. Lokasi & Rute",
      "step3Tab": "3. Rencana Anda",
      "datePlaceholder": "Pilih tanggal",
      "paceHeading": "Seberapa santai perjalanan Anda?",
      "paceRelaxed": "Santai",
      "paceBalanced": "Seimbang",
      "paceExplorer": "Penjelajah",
      "groupHeading": "Bepergian dengan siapa?",
      "groupCouple": "Pasangan",
      "groupFamily": "Keluarga",
      "groupFriends": "Teman",
      "groupSolo": "Solo",
      "suggestKicker": "DISESUAIKAN DENGAN JAWABAN ANDA",
      "refreshSuggestBtn": "↻ Perbarui Saran",
      "addPlacesBtn": "+ Tambah Tempat",
      "swapWithLabel": "Tukar dengan:",
      "backBtn": "Kembali",
      "nextBtn": "Lanjut",
      "submitBtn": "Kirim Rencana"
    },
    "account": {
      "navSignIn": "Masuk",
      "navMyTrips": "Profil Saya",
      "savedPlacesTab": "Tempat Tersimpan"
    },
    "footer": {
      "privacy": "Kebijakan Privasi",
      "terms": "Ketentuan Layanan",
      "cookieOk": "Mengerti"
    },
    "brandSub": "Sri Lanka",
    "theme": {
      "toDark": "Mode malam",
      "toLight": "Mode siang",
      "darkLabel": "Malam",
      "lightLabel": "Siang"
    },
    "hero": {
      "coord": "SERENDIB TRAVELS · COLOMBO",
      "titleStart": "Perjalanan Anda di",
      "titleEm": "Sri Lanka.",
      "subtitle": "Sopir-pemandu pribadi, kereta pegunungan yang indah, safari satwa liar, dan penginapan pantai.",
      "ctaPrimary": "Jelajahi Destinasi",
      "ctaSecondary": "Weather by Month",
      "plate": "SIGIRIYA",
      "area": "ISLAND ATLAS",
      "calendar": "YEAR-ROUND SUN"
    },
    "compass": {
      "titleStart": "Musim terbaik",
      "titleEm": "bulan ke bulan"
    },
    "itineraries": {
      "titleStart": "Contoh perjalanan",
      "titleEm": "siap disesuaikan"
    }
  },
  "months": {
    "JAN": {
      "short": "Jan",
      "fullName": "Januari"
    },
    "FEB": {
      "short": "Feb",
      "fullName": "Februari"
    },
    "MAR": {
      "short": "Mar",
      "fullName": "Maret"
    },
    "APR": {
      "short": "Apr",
      "fullName": "April"
    },
    "MAY": {
      "short": "Mei",
      "fullName": "Mei"
    },
    "JUN": {
      "short": "Jun",
      "fullName": "Juni"
    },
    "JUL": {
      "short": "Jul",
      "fullName": "Juli"
    },
    "AUG": {
      "short": "Agu",
      "fullName": "Agustus"
    },
    "SEP": {
      "short": "Sep",
      "fullName": "September"
    },
    "OCT": {
      "short": "Okt",
      "fullName": "Oktober"
    },
    "NOV": {
      "short": "Nov",
      "fullName": "November"
    },
    "DEC": {
      "short": "Des",
      "fullName": "Desember"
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
  window.SERENDIB_LOCALES["id"] = clone;
})();
