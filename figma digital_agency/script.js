const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuButton?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});
document.querySelectorAll('.service-card .round-arrow').forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.service-card');
    document.querySelectorAll('.service-card').forEach(item => {
      if (item !== card) item.classList.remove('active');
    });
    card.classList.toggle('active');
  });
});