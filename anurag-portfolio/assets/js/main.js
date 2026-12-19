// Anurag Gupta – Portfolio
// Small enhancements only: the site works without JavaScript.

(function () {
  // Close the mobile menu after a link is tapped
  document.querySelectorAll('.menu a').forEach(function (link) {
    link.addEventListener('click', function () {
      link.closest('details').removeAttribute('open');
    });
  });

  // Close the mobile menu when tapping outside it
  document.addEventListener('click', function (event) {
    document.querySelectorAll('.menu[open]').forEach(function (menu) {
      if (!menu.contains(event.target)) menu.removeAttribute('open');
    });
  });

  // Keep the footer year current
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
