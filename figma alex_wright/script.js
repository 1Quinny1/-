const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const form = document.querySelector('.contact-card');
form?.addEventListener('submit', event => {
  event.preventDefault();
  form.querySelector('.form-message').textContent = 'Thank you! Your message is ready to be connected to a mail service.';
  form.reset();
});