const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const form = document.querySelector('.contact-form');
const note = document.querySelector('.form-note');
const yearEl = document.getElementById('year');

yearEl.textContent = new Date().getFullYear();

menuToggle?.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  nav?.classList.toggle('open');
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  note.textContent = 'Thanks! Your message has been noted. Replace this demo with your form backend.';
  form.reset();
});
