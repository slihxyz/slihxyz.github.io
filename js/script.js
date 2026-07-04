// =========================================================
// TAHUN OTOMATIS DI FOOTER
// =========================================================
document.getElementById('year').textContent = new Date().getFullYear();

// =========================================================
// EFEK MENGETIK DI HERO
// =========================================================
const typeTarget = document.getElementById('typeTarget');
const roles = ['Network Engineer'];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop(){
  if(!typeTarget) return;
  const current = roles[roleIndex];

  if(isDeleting){
    charIndex--;
  } else {
    charIndex++;
  }

  typeTarget.textContent = current.slice(0, charIndex);

  let delay = isDeleting ? 45 : 85;

  if(!isDeleting && charIndex === current.length){
    delay = 1400;
    isDeleting = true;
  } else if(isDeleting && charIndex === 0){
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 300;
  }

  setTimeout(typeLoop, delay);
}

if(typeTarget){
  if(prefersReducedMotion){
    typeTarget.textContent = roles[0];
  } else {
    typeLoop();
  }
}

// =========================================================
// MENU MOBILE
// =========================================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  navToggle.classList.toggle('is-open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// =========================================================
// STATUS AKTIF DI NAVIGASI SAAT SCROLL
// =========================================================
const sections = document.querySelectorAll('main section[id]');
const navItems = document.querySelectorAll('.nav__links a[data-nav]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const id = entry.target.getAttribute('id');
      navItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

sections.forEach(section => sectionObserver.observe(section));

// =========================================================
// REVEAL SAAT DI-SCROLL
// =========================================================
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// =========================================================
// TOMBOL KEMBALI KE ATAS
// =========================================================
document.getElementById('toTop')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});
