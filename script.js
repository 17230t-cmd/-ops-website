const header = document.querySelector('[data-header]');
const revealEls = document.querySelectorAll('.reveal');

const setHeaderState = () => {
  header.classList.toggle('is-solid', window.scrollY > 40);
};

setHeaderState();
window.addEventListener('scroll', setHeaderState, { passive: true });

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: '0px 0px -8% 0px' }
);

revealEls.forEach(el => observer.observe(el));

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
