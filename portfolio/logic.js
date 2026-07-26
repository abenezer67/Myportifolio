document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const siteNav = document.querySelector('.site-nav');

  if (hamburger && siteNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      hamburger.setAttribute('isOpen');
    });

    const navLinks = siteNav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        hamburger.setAttribute( 'false');
      });
    });
  }
});

