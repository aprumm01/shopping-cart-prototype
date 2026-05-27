(function () {
  const nav = document.querySelector('.site-nav');
  const hamburger = document.querySelector('.site-nav__hamburger');
  const drawer = document.querySelector('.site-nav__drawer');

  // Scrolled border
  if (nav) {
    window.addEventListener('scroll', function () {
      nav.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  // Hamburger toggle
  if (hamburger && drawer) {
    hamburger.addEventListener('click', function () {
      const isOpen = drawer.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close drawer on link click
    drawer.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // Active link detection
  var path = window.location.pathname;
  document.querySelectorAll('.nav-link[data-page]').forEach(function (link) {
    var page = link.dataset.page;
    var isActive =
      (page === 'home' && (path === '/' || path.endsWith('/index.html'))) ||
      (page === 'work' && path.includes('/work/')) ||
      (page === 'about' && path.includes('about')) ||
      (page === 'contact' && path.includes('contact'));
    if (isActive) link.classList.add('active');
  });
})();
