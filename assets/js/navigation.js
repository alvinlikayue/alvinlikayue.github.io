const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');

if (toggle && nav) {
  const closeNav = () => toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeNav();
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!toggle.contains(event.target)) closeNav();
  });
  nav.addEventListener('focusout', (event) => {
    if (!nav.contains(event.relatedTarget) && event.relatedTarget !== toggle) closeNav();
  });
  toggle.hidden = false;
}
