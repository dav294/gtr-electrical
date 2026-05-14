import { initScene } from './scene.js';

// ── Lenis smooth scroll ───────────────────────────────────────────
const lenis = new Lenis({ lerp: 0.1 });

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => { lenis.raf(time * 1000); });
gsap.ticker.lagSmoothing(0);

// ── GSAP plugin registration ──────────────────────────────────────
gsap.registerPlugin(ScrollTrigger);

// ── Three.js hero scene ───────────────────────────────────────────
initScene();

// ── Nav: scroll state ─────────────────────────────────────────────
const navbar = document.getElementById('navbar');

ScrollTrigger.create({
  start: 'top -60',
  onUpdate: (self) => {
    navbar.classList.toggle('scrolled', self.scroll() > 60);
  },
});

// ── Nav: mobile toggle ────────────────────────────────────────────
const toggle    = document.querySelector('.nav-toggle');
const mobileNav = document.getElementById('navMobile');

toggle.addEventListener('click', () => {
  toggle.classList.toggle('active');
  mobileNav.classList.toggle('open');
});

document.querySelectorAll('.nav-mobile a').forEach((link) => {
  link.addEventListener('click', () => {
    toggle.classList.remove('active');
    mobileNav.classList.remove('open');
  });
});

// ── Smooth anchor scroll with Lenis ──────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      lenis.scrollTo(target, { offset: -80, duration: 1.4 });
    }
  });
});

// ── Hero entrance ─────────────────────────────────────────────────
const heroTl = gsap.timeline({ delay: 0.25 });

heroTl
  .from('.hero-badges .badge', {
    opacity: 0,
    y: 18,
    duration: 0.55,
    stagger: 0.08,
    ease: 'power2.out',
  })
  .from(
    '.hero-heading .line',
    {
      yPercent: 115,
      duration: 0.95,
      ease: 'power4.out',
      stagger: 0.13,
    },
    '-=0.25'
  )
  .from(
    '.hero-sub',
    { opacity: 0, y: 22, duration: 0.7, ease: 'power2.out' },
    '-=0.45'
  )
  .from(
    '.hero-ctas > *',
    { opacity: 0, y: 18, duration: 0.6, stagger: 0.12, ease: 'power2.out' },
    '-=0.35'
  );

// ── Problem section ───────────────────────────────────────────────
gsap.from('#problem .section-label', {
  scrollTrigger: { trigger: '#problem', start: 'top 82%' },
  opacity: 0, x: -28, duration: 0.6, ease: 'power2.out',
});

gsap.from('#problem .section-heading, #problem .section-sub', {
  scrollTrigger: { trigger: '#problem', start: 'top 78%' },
  opacity: 0, y: 36, duration: 0.75, stagger: 0.1, ease: 'power3.out',
});

gsap.from('.problem-card', {
  scrollTrigger: { trigger: '.problem-grid', start: 'top 82%' },
  opacity: 0, y: 55, duration: 0.65, stagger: 0.1, ease: 'power3.out',
});

// ── Solution bridge ───────────────────────────────────────────────
const bridgeTl = gsap.timeline({
  scrollTrigger: { trigger: '#solution-bridge', start: 'top 72%' },
});

bridgeTl
  .from('.bridge-text .section-label', { opacity: 0, x: -24, duration: 0.55 })
  .from('.bridge-text h2',             { opacity: 0, y: 30,  duration: 0.65, ease: 'power3.out' }, '-=0.3')
  .from('.bridge-text p',              { opacity: 0, y: 20,  duration: 0.55 }, '-=0.35')
  .from('.bridge-point',               { opacity: 0, x: -20, duration: 0.5, stagger: 0.09 }, '-=0.3')
  .from('.bridge-text .btn',           { opacity: 0, y: 16,  duration: 0.5 }, '-=0.2');

gsap.from('.bridge-visual', {
  scrollTrigger: { trigger: '#solution-bridge', start: 'top 72%' },
  opacity: 0, scale: 0.65, duration: 1.1, ease: 'elastic.out(1, 0.55)',
});

// ── Stats ─────────────────────────────────────────────────────────
gsap.from('.stat-item', {
  scrollTrigger: { trigger: '#stats', start: 'top 80%' },
  opacity: 0, y: 30, duration: 0.6, stagger: 0.1, ease: 'power2.out',
});

document.querySelectorAll('.count').forEach((el) => {
  const target = +el.dataset.target;
  ScrollTrigger.create({
    trigger: '#stats',
    start: 'top 80%',
    once: true,
    onEnter: () => {
      gsap.to({ val: 0 }, {
        val: target,
        duration: 2,
        ease: 'power2.out',
        onUpdate: function () {
          el.textContent = Math.round(this.targets()[0].val);
        },
      });
    },
  });
});

// ── Services ──────────────────────────────────────────────────────
gsap.from('#services .section-label, #services .section-heading, #services .section-sub', {
  scrollTrigger: { trigger: '#services', start: 'top 80%' },
  opacity: 0, y: 30, duration: 0.7, stagger: 0.1, ease: 'power2.out',
});

gsap.from('.service-card', {
  scrollTrigger: { trigger: '.services-grid', start: 'top 82%' },
  opacity: 0,
  y: 65,
  scale: 0.96,
  duration: 0.6,
  stagger: { amount: 0.8, from: 'start' },
  ease: 'power3.out',
});

// ── Why GTR ───────────────────────────────────────────────────────
gsap.from('.why-left > *', {
  scrollTrigger: { trigger: '#about', start: 'top 72%' },
  opacity: 0, x: -45, duration: 0.7, stagger: 0.1, ease: 'power3.out',
});

gsap.from('.why-item', {
  scrollTrigger: { trigger: '.why-right', start: 'top 82%' },
  opacity: 0, x: 45, duration: 0.65, stagger: 0.1, ease: 'power3.out',
});

// ── Testimonials ──────────────────────────────────────────────────
gsap.from('#testimonials .section-label, #testimonials .section-heading', {
  scrollTrigger: { trigger: '#testimonials', start: 'top 80%' },
  opacity: 0, y: 30, duration: 0.7, stagger: 0.1, ease: 'power2.out',
});

gsap.from('.testimonial-card', {
  scrollTrigger: { trigger: '.testimonials-grid', start: 'top 82%' },
  opacity: 0, x: 55, duration: 0.7, stagger: 0.14, ease: 'power3.out',
});

// ── Emergency CTA ─────────────────────────────────────────────────
gsap.from('.emergency-badge', {
  scrollTrigger: { trigger: '#emergency-cta', start: 'top 80%' },
  opacity: 0, scale: 0.85, duration: 0.6, ease: 'back.out(1.5)',
});

gsap.from('#emergency-cta h2, #emergency-cta p, .btn-emergency', {
  scrollTrigger: { trigger: '#emergency-cta', start: 'top 78%' },
  opacity: 0, y: 30, duration: 0.65, stagger: 0.12, ease: 'power3.out',
});

// ── Contact ───────────────────────────────────────────────────────
gsap.from('#contact .section-label, #contact .section-heading, #contact .section-sub', {
  scrollTrigger: { trigger: '#contact', start: 'top 80%' },
  opacity: 0, y: 30, duration: 0.7, stagger: 0.1, ease: 'power2.out',
});

gsap.from('.contact-form-wrapper', {
  scrollTrigger: { trigger: '.contact-inner', start: 'top 80%' },
  opacity: 0, y: 45, duration: 0.8, ease: 'power3.out',
});

gsap.from('.contact-info', {
  scrollTrigger: { trigger: '.contact-inner', start: 'top 80%' },
  opacity: 0, y: 45, duration: 0.8, delay: 0.15, ease: 'power3.out',
});

// ── Contact form submit feedback ──────────────────────────────────
const form      = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  submitBtn.textContent = 'Enquiry Sent!';
  submitBtn.style.background    = '#22c55e';
  submitBtn.style.borderColor   = '#22c55e';
  submitBtn.disabled            = true;

  setTimeout(() => {
    submitBtn.textContent        = 'Send Enquiry';
    submitBtn.style.background   = '';
    submitBtn.style.borderColor  = '';
    submitBtn.disabled           = false;
    form.reset();
  }, 3500);
});
