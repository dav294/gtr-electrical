// ── GTR Electrical — app.js ───────────────────────────────────────
// Native scroll. No Lenis. Simple GSAP fade-ins only.

gsap.registerPlugin(ScrollTrigger);

// ── Nav: solid on scroll ──────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ── Hero entrance ─────────────────────────────────────────────────
gsap.from('.hero-award', { opacity: 0, y: 12, duration: 0.5, delay: 0.2, ease: 'power2.out' });

gsap.from('.hero-badges .badge', {
  opacity: 0, y: 12, duration: 0.45, stagger: 0.08, delay: 0.35, ease: 'power2.out'
});

gsap.from('.hero-heading .line', {
  opacity: 0, y: 20, duration: 0.55, stagger: 0.1, delay: 0.55, ease: 'power2.out'
});

gsap.from('.hero-sub', { opacity: 0, y: 12, duration: 0.45, delay: 0.85, ease: 'power2.out' });

gsap.from('.hero-ctas > *', {
  opacity: 0, y: 12, duration: 0.4, stagger: 0.1, delay: 1, ease: 'power2.out'
});

// ── Generic scroll fade-up ────────────────────────────────────────
const fadeTargets = [
  '.section-label',
  '.section-heading',
  '.section-sub',
  '.problem-card',
  '.bridge-text > *',
  '.bridge-visual',
  '.service-card',
  '.why-left > *',
  '.why-item',
  '.testimonial-card',
  '.emergency-badge',
  '#emergency-cta h2',
  '#emergency-cta p',
  '.btn-emergency',
  '.contact-form-wrapper',
  '.contact-info',
];

fadeTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach(el => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      opacity: 0,
      y: 18,
      duration: 0.5,
      ease: 'power2.out',
    });
  });
});

// ── Stat items ────────────────────────────────────────────────────
document.querySelectorAll('.stat-item').forEach((el, i) => {
  gsap.from(el, {
    scrollTrigger: { trigger: '#stats', start: 'top 85%', once: true },
    opacity: 0, y: 16, duration: 0.45, delay: i * 0.08, ease: 'power2.out',
  });
});

// ── Count-up ──────────────────────────────────────────────────────
document.querySelectorAll('.count').forEach(el => {
  const target = +el.dataset.target;
  ScrollTrigger.create({
    trigger: '#stats',
    start: 'top 85%',
    once: true,
    onEnter: () => {
      gsap.to({ val: 0 }, {
        val: target,
        duration: 1.8,
        ease: 'power2.out',
        onUpdate: function () {
          el.textContent = Math.round(this.targets()[0].val);
        },
      });
    },
  });
});

// ── Award badge: remove white background via canvas ───────────────
function removeWhiteBg(img) {
  // Wait for image to be loaded
  const process = () => {
    const canvas  = document.createElement('canvas');
    const ctx     = canvas.getContext('2d');
    canvas.width  = img.naturalWidth;
    canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);

    try {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const d = imageData.data;

      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2];
        const brightness = (r + g + b) / 3;
        // Smoothly fade pixels from 210-255 brightness (near-white → pure white)
        if (brightness > 210) {
          d[i + 3] = Math.round(((255 - brightness) / (255 - 210)) * 255);
        }
      }

      ctx.putImageData(imageData, 0, 0);
      img.src = canvas.toDataURL('image/png');
    } catch (e) {
      // CORS or tainted canvas — silently skip
    }
  };

  if (img.complete && img.naturalWidth) {
    process();
  } else {
    img.addEventListener('load', process);
  }
}

document.querySelectorAll('.award-badge-img, .stat-award-img').forEach(removeWhiteBg);

// ── Mobile nav ────────────────────────────────────────────────────
const toggle    = document.querySelector('.nav-toggle');
const mobileNav = document.getElementById('navMobile');

toggle.addEventListener('click', () => {
  toggle.classList.toggle('active');
  mobileNav.classList.toggle('open');
});

document.querySelectorAll('.nav-mobile a').forEach(link => {
  link.addEventListener('click', () => {
    toggle.classList.remove('active');
    mobileNav.classList.remove('open');
  });
});

// ── Anchor scroll (native smooth) ────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── Contact form ──────────────────────────────────────────────────
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  btn.textContent  = 'Enquiry Sent!';
  btn.style.background   = '#22c55e';
  btn.style.borderColor  = '#22c55e';
  btn.disabled           = true;
  setTimeout(() => {
    btn.textContent        = 'Send Enquiry';
    btn.style.background   = '';
    btn.style.borderColor  = '';
    btn.disabled           = false;
    e.target.reset();
  }, 3500);
});
