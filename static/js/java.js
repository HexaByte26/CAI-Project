// NAV BAR: hide on scroll down, show on scroll up, frosted once the page has scrolled.
// Also shows the back-to-top button after scrolling a bit.
let lastScrollPosition = 0;
const navbar = document.querySelector('.smart-nav');
const backToTop = document.querySelector('.back-to-top-button');

window.addEventListener('scroll', () => {
  const current = window.scrollY;

  if (navbar) {
    navbar.classList.toggle('nav-hidden', current > lastScrollPosition && current > 80);
    navbar.classList.toggle('nav-solid', current > 10);
  }

  if (backToTop) backToTop.classList.toggle('visible', current > 300);

  // <= 0 check prevents odd behaviour from mobile "bounce" scrolling at the very top
  lastScrollPosition = current <= 0 ? 0 : current;
}, { passive: true });

// TOPICS DROPDOWN: click/tap to open; closes on pick, outside click or Escape
document.querySelectorAll('.dropdown').forEach(dropdown => {
  const toggle = dropdown.querySelector('.dropdown-toggle');

  const setOpen = open => {
    dropdown.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  };

  toggle.addEventListener('click', () => setOpen(!dropdown.classList.contains('open')));

  dropdown.querySelectorAll('.dropdown-menu a').forEach(link =>
    link.addEventListener('click', () => setOpen(false)));

  document.addEventListener('click', e => {
    if (!dropdown.contains(e.target)) setOpen(false);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { setOpen(false); toggle.focus(); }
  });
});
