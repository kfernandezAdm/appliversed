// mobile menu toggle to mirror Next behavior
document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const toggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');

  if (!toggle || !header || !siteNav) return;

  toggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
});
