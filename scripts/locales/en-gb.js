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
  window.SERENDIB_LOCALES['en-gb'] = clone;
})();
