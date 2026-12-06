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
  "ui": {
    "nav": {
      "atlas": "Yerler",
      "compass": "Hava Durumu",
      "itineraries": "Rotalar",
      "journal": "Çay ve Sanat",
      "fieldNotes": "İpuçları",
      "myRoute": "Rotam",
      "planJourney": "Gezi Planla",
      "openRouteMobile": "Rotamı Gör",
      "deskCoord": "COLOMBO 03 · GALLE ROAD",
      "hotels": "Oteller",
      "villas": "Villalar",
      "culture": "Mutfak ve Gelenekler",
      "backExplorer": "← Ana Sayfaya Dön",
      "skipToContent": "İçeriğe geç"
    },
    "atlas": {
      "titleStart": "Keşfedilecek",
      "titleEm": "Yerler",
      "filters": {
        "all": "Tümü (35)",
        "cultural": "Kültürel",
        "highlands": "Yaylalar",
        "south": "Güney Sahili",
        "wildlife": "Vahşi Yaşam",
        "northeast": "Kuzey ve Doğu"
      },
      "dossierBtn": "İncele",
      "addStop": "+ Ekle",
      "savedStop": "✓ Eklendi",
      "searchPlaceholder": "Yer veya bölge ara...",
      "showAllBtn": "Tüm {count} yeri göster",
      "showLessBtn": "Daha az göster"
    },
    "hotels": {
      "titleStart": "3, 4 ve 5 Yıldızlı Oteller",
      "titleEm": "her durağın yakınında",
      "searchPlaceholder": "Otel veya yer ara...",
      "filterAll": "Tüm Oteller",
      "allDestinations": "Tüm Bölgeler ({count})",
      "nearPlace": "{place} yakınında",
      "checkBooking": "Booking.com’da İncele",
      "showAll": "Tüm {count} Oteli Göster",
      "showLess": "Daha Az Göster"
    },
    "villas": {
      "titleStart": "Lüks, Yarı Lüks ve Ekonomik Villalar",
      "titleEm": "her durağın yakınında",
      "searchPlaceholder": "Villa veya yer ara...",
      "filterAll": "Tüm Villalar",
      "showAll": "Tüm {count} Villayı Göster",
      "showLess": "Daha Az Göster"
    },
    "culture": {
      "titleStart": "Otantik Sri Lanka Lezzetleri",
      "titleEm": "ve Yaşayan Gelenekler",
      "filterAll": "Tümü (16)",
      "filterFood": "Geleneksel Yemekler (8)",
      "filterHeritage": "Miras ve El Sanatları (8)",
      "foodGroupTitle": "Geleneksel Sri Lanka Yemekleri",
      "heritageGroupTitle": "Yaşayan Kültür ve El Sanatları"
    },
    "planner": {
      "title": "Sri Lanka Rotanızı Planlayın",
      "step1Tab": "1. Tarih ve Stil",
      "step2Tab": "2. Duraklar ve Rota",
      "step3Tab": "3. Planınız",
      "datePlaceholder": "Tarih seçin",
      "paceHeading": "Nasıl bir seyahat temposu istersiniz?",
      "paceRelaxed": "Rahat",
      "paceBalanced": "Dengeli",
      "paceExplorer": "Keşif Odaklı",
      "groupHeading": "Kimler seyahat ediyor?",
      "groupCouple": "Çift",
      "groupFamily": "Aile",
      "groupFriends": "Arkadaşlar",
      "groupSolo": "Yalnız",
      "suggestKicker": "YANITLARINIZA ÖZEL ÖNERİ",
      "refreshSuggestBtn": "↻ Önerileri Yenile",
      "addPlacesBtn": "+ Durak Ekle",
      "swapWithLabel": "Bununla değiştir:",
      "backBtn": "Geri",
      "nextBtn": "Sonraki Adım",
      "submitBtn": "Planımı Gönder"
    },
    "account": {
      "navSignIn": "Giriş Yap",
      "navMyTrips": "Profilim",
      "savedPlacesTab": "Kaydedilen Yerler"
    },
    "footer": {
      "privacy": "Gizlilik Politikası",
      "terms": "Kullanım Koşulları",
      "cookieOk": "Tamam"
    },
    "brandSub": "Sri Lanka",
    "theme": {
      "toDark": "Gece modu",
      "toLight": "Gündüz modu",
      "darkLabel": "Gece",
      "lightLabel": "Gündüz"
    },
    "hero": {
      "coord": "SERENDIB TRAVELS · COLOMBO",
      "titleStart": "Sri Lanka",
      "titleEm": "Yolculuğunuz.",
      "subtitle": "Özel şoför-rehberler, manzaralı dağ trenleri, vahşi yaşam safarileri ve sahil konaklamaları.",
      "ctaPrimary": "Yerleri Keşfet",
      "ctaSecondary": "Weather by Month",
      "plate": "SIGIRIYA",
      "area": "ISLAND ATLAS",
      "calendar": "YEAR-ROUND SUN"
    },
    "compass": {
      "titleStart": "En iyi mevsimler",
      "titleEm": "aylara göre"
    },
    "itineraries": {
      "titleStart": "Örnek rotalar",
      "titleEm": "kişiselleştirilebilir"
    }
  },
  "months": {
    "JAN": {
      "short": "Oca",
      "fullName": "Ocak"
    },
    "FEB": {
      "short": "Şub",
      "fullName": "Şubat"
    },
    "MAR": {
      "short": "Mar",
      "fullName": "Mart"
    },
    "APR": {
      "short": "Nis",
      "fullName": "Nisan"
    },
    "MAY": {
      "short": "May",
      "fullName": "Mayıs"
    },
    "JUN": {
      "short": "Haz",
      "fullName": "Haziran"
    },
    "JUL": {
      "short": "Tem",
      "fullName": "Temmuz"
    },
    "AUG": {
      "short": "Ağu",
      "fullName": "Ağustos"
    },
    "SEP": {
      "short": "Eyl",
      "fullName": "Eylül"
    },
    "OCT": {
      "short": "Eki",
      "fullName": "Ekim"
    },
    "NOV": {
      "short": "Kas",
      "fullName": "Kasım"
    },
    "DEC": {
      "short": "Ara",
      "fullName": "Aralık"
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
  window.SERENDIB_LOCALES["tr"] = clone;
})();
