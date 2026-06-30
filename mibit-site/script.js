const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.product-card');

menuToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    const selected = button.dataset.filter;
    cards.forEach((card) => {
      const categories = card.dataset.category || '';
      card.classList.toggle('hidden', selected !== 'all' && !categories.includes(selected));
    });
  });
});
