(function () {
  var nav = document.querySelector('.opacity-nav');
  var button = document.getElementById('button');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', open);
  }

  button.addEventListener('click', function () {
    setMenu(!nav.classList.contains('is-open'));
  });
  // Click next to the links or press Escape to close
  nav.addEventListener('click', function (e) {
    if (!e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });
  // Coming back with the browser's back button: start with a closed menu
  window.addEventListener('pageshow', function () { setMenu(false); });

  // Every <img> has width and height, so the grid does not wait for the images
  var grid = document.querySelector('.portfolio-grid');
  if (grid && window.Masonry) {
    new Masonry(grid, { itemSelector: 'li', transitionDuration: 0 });
  }
})();
