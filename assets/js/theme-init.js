/* Runs before first paint (classic script in <head>) so a saved light theme never flashes dark. */
(function () {
  try {
    var t = localStorage.getItem('timbal_theme');
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
})();
