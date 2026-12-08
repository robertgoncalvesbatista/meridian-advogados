// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Back to top
const btn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) btn.classList.add('visible');
  else btn.classList.remove('visible');
});
btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Parallax hero wordmark subtle
const wordmark = document.querySelector('.hero__wordmark');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y < window.innerHeight) {
    wordmark.style.transform = `translateY(${y * 0.15}px)`;
  }
});

// Stagger cards
document.querySelectorAll('.card').forEach((c, i) => {
  c.style.transitionDelay = `${i * 0.12}s`;
});
document.querySelectorAll('.team-card').forEach((c, i) => {
  c.style.transitionDelay = `${i * 0.12}s`;
});
