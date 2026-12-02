// NAV BAR: hide on scroll down, show on scroll up, frosted once the page has scrolled
let lastScrollPosition = 0;
const navbar = document.querySelector('.smart-nav');

window.addEventListener('scroll', () => {
  const current = window.pageYOffset || document.documentElement.scrollTop;

  navbar.classList.toggle('nav-hidden', current > lastScrollPosition && current > 80);
  navbar.classList.toggle('nav-solid', current > 10);

  // <= 0 check prevents odd behaviour from mobile "bounce" scrolling at the very top
  lastScrollPosition = current <= 0 ? 0 : current;
});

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
