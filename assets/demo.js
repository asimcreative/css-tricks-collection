// Keep demo pages in the same theme as the main page. They share the
// localStorage key, and the storage event updates a demo that is already open
// in an iframe when the theme is switched on the main page.
(function () {
  var KEY = 'css-tricks-theme';

  function apply() {
    try {
      var theme = localStorage.getItem(KEY);
      if (theme === 'light' || theme === 'dark') document.documentElement.setAttribute('data-theme', theme);
      else document.documentElement.removeAttribute('data-theme');
    } catch (e) {
      // Storage can be blocked; the demo then follows the system theme.
    }
  }

  apply();
  window.addEventListener('storage', function (event) {
    if (event.key === KEY) apply();
  });
})();
