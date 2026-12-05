(function () {
  window.SERENDIB_LOCALES = window.SERENDIB_LOCALES || {};
  var base = window.SERENDIB_LOCALES.en;
  if (!base) return;
  var clone = JSON.parse(JSON.stringify(base));
  clone.meta = Object.assign({}, clone.meta, {
    code: 'en-gb',
    label: 'English (UK)',
    native: 'English (UK)',
    dir: 'ltr',
    pageTitle: 'Serendib Travels | Private Sri Lanka Tours & Route Planner'
  });
  if (clone.ui && clone.ui.itineraries) {
    clone.ui.itineraries.titleEm = 'built to customise';
  }
  if (clone.destinations && clone.destinations['trinco-jaffna']) {
    clone.destinations['trinco-jaffna'].tagline = 'Deep natural harbour, cliff temple & Dutch bay';
  }
  if (clone.destinations && clone.destinations.nilaveli && Array.isArray(clone.destinations.nilaveli.highlights)) {
    clone.destinations.nilaveli.highlights[1] = 'Stroll kilometres of uncrowded white sand beside wooden outrigger fishing boats.';
  }
  if (Array.isArray(clone.fieldNotes) && clone.fieldNotes[4]) {
    clone.fieldNotes[4].answer = clone.fieldNotes[4].answer.replace('colors', 'colours');
  }
  window.SERENDIB_LOCALES['en-gb'] = clone;
})();
