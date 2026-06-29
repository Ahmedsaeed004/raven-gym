// ── Language Toggle ──
function toggleLang() {
  const body = document.body;
  const btn  = document.getElementById('lang-btn');
  if (body.classList.contains('en-mode')) {
    body.classList.remove('en-mode');
    body.setAttribute('dir', 'rtl');
    btn.textContent = 'EN';
    document.documentElement.lang = 'ar';
  } else {
    body.classList.add('en-mode');
    body.setAttribute('dir', 'ltr');
    btn.textContent = 'عربي';
    document.documentElement.lang = 'en';
  }
}

// ── Scroll Reveal ──
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => observer.observe(el));

// ── Navbar scroll class ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });
