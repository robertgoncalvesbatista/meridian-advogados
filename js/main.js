// GSAP Premium Law Firm Website
gsap.registerPlugin(ScrollTrigger);

// ============================================
// CURSOR CUSTOM
// ============================================
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
let mouseX = 0, mouseY = 0;
let dotX = 0, dotY = 0;
let outlineX = 0, outlineY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  dotX += (mouseX - dotX) * 0.3;
  dotY += (mouseY - dotY) * 0.3;
  outlineX += (mouseX - outlineX) * 0.1;
  outlineY += (mouseY - outlineY) * 0.1;
  
  cursorDot.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`;
  cursorOutline.style.transform = `translate(${outlineX - 20}px, ${outlineY - 20}px)`;
  
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor interactions
document.querySelectorAll('a, button, .area-card, .team-card, .journal-card, .caso-card, .card, .btn, input, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorOutline.style.width = '60px';
    cursorOutline.style.height = '60px';
    cursorOutline.style.borderColor = 'var(--gold)';
  });
  el.addEventListener('mouseleave', () => {
    cursorOutline.style.width = '40px';
    cursorOutline.style.height = '40px';
    cursorOutline.style.borderColor = 'var(--obsidian)';
  });
});

// ============================================
// NAV HIDE ON SCROLL
// ============================================
const nav = document.querySelector('.nav');
let lastScroll = 0;
let ticking = false;

function handleNavScroll() {
  const currentScroll = window.scrollY;
  
  if (currentScroll > lastScroll && currentScroll > 120) {
    nav.classList.add('nav--hidden');
  } else {
    nav.classList.remove('nav--hidden');
  }
  lastScroll = currentScroll;
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(handleNavScroll);
    ticking = true;
  }
}, { passive: true });

// ============================================
// MOBILE MENU
// ============================================
const navMenu = document.querySelector('.nav__menu');
const navOverlay = document.querySelector('.nav__overlay');
const navLinks = navOverlay.querySelectorAll('a');

navMenu.addEventListener('click', () => {
  const isOpen = navOverlay.classList.toggle('active');
  navMenu.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
  
  // Animate hamburger
  const lines = navMenu.querySelectorAll('.line');
  if (isOpen) {
    lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    lines[1].style.opacity = '0';
    lines[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    lines[0].style.transform = 'none';
    lines[1].style.opacity = '1';
    lines[2].style.transform = 'none';
  }
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navOverlay.classList.remove('active');
    navMenu.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    const lines = navMenu.querySelectorAll('.line');
    lines[0].style.transform = 'none';
    lines[1].style.opacity = '1';
    lines[2].style.transform = 'none';
  });
});

// ============================================
// HERO ANIMATIONS
// ============================================
const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

heroTl
  .to('.hero__badge', { opacity: 1, y: 0, duration: 0.8, delay: 0.2 })
  .to('.hero__word', { opacity: 1, y: 0, duration: 1, stagger: 0.15 }, '-=0.4')
  .to('.hero__desc', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
  .to('.hero__cta', { opacity: 1, y: 0, duration: 0.8 }, '-=0.4')
  .to('.hero__stats', { opacity: 1, y: 0, duration: 0.8 }, '-=0.3')
  .to('.decor-line', { scaleX: 1, duration: 0.8, stagger: 0.1, transformOrigin: 'center' }, '-=0.4');

// Counter animation for stats
gsap.utils.toArray('.stat__number').forEach(el => {
  const target = parseInt(el.dataset.target);
  gsap.to(el, {
    innerText: target,
    duration: 2,
    ease: 'power2.out',
    snap: { innerText: 1 },
    scrollTrigger: {
      trigger: '.hero__stats',
      start: 'top 80%',
      onEnter: () => gsap.to(el, { innerText: target, duration: 2, ease: 'power2.out', snap: { innerText: 1 } })
    }
  });
});

// Hero parallax
gsap.to('.hero__content', {
  yPercent: 30,
  ease: 'none',
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1
  }
});

// Hero mouse scroll hint fade
gsap.to('.hero__mouse', {
  opacity: 0,
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: '100px top',
    scrub: true
  }
});

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
// Section kicker + heading
gsap.utils.toArray('.section__kicker').forEach(el => {
  gsap.fromTo(el, 
    { opacity: 0, x: -30 },
    { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    }
  );
});

gsap.utils.toArray('.heading-lg').forEach(el => {
  gsap.fromTo(el,
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    }
  );
});

// Body paragraphs
gsap.utils.toArray('.body-para').forEach(el => {
  gsap.fromTo(el,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    }
  );
});

// ============================================
// SOBRE SECTION
// ============================================
gsap.fromTo('.benefits-list li',
  { opacity: 0, x: -20 },
  { opacity: 1, x: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.benefits-list', start: 'top 85%' }
  }
);

gsap.fromTo('.sobre__quote',
  { opacity: 0, y: 40, scale: 0.95 },
  { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '.sobre__quote', start: 'top 90%' }
  }
);

gsap.fromTo('.image-wrap',
  { opacity: 0, y: 50, scale: 1.02 },
  { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out',
    scrollTrigger: { trigger: '.sobre__visual', start: 'top 85%' }
  }
);

// ============================================
// ÁREAS DE ATUAÇÃO
// ============================================
gsap.utils.toArray('.area-card').forEach((card, i) => {
  gsap.fromTo(card,
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 85%' },
      delay: i * 0.08
    }
  );
});

// ============================================
// CASOS
// ============================================
gsap.utils.toArray('.caso-card').forEach((card, i) => {
  gsap.fromTo(card,
    { opacity: 0, y: 60 },
    { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 85%' },
      delay: i * 0.1
    }
  );
});

// ============================================
// EQUIPE
// ============================================
gsap.utils.toArray('.team-card').forEach((card, i) => {
  gsap.fromTo(card,
    { opacity: 0, y: 60 },
    { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 85%' },
      delay: i * 0.1
    }
  );
});

// Team image parallax on hover
document.querySelectorAll('.team-card').forEach(card => {
  const img = card.querySelector('img');
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(img, { x: x * 20, y: y * 20, duration: 0.5, ease: 'power2.out' });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(img, { x: 0, y: 0, duration: 0.8, ease: 'power3.out' });
  });
});

// ============================================
// JOURNAL
// ============================================
gsap.utils.toArray('.journal-card').forEach((card, i) => {
  gsap.fromTo(card,
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 85%' },
      delay: i * 0.08
    }
  );
});

// ============================================
// CONTATO
// ============================================
gsap.fromTo('.contact__info',
  { opacity: 0, x: -60 },
  { opacity: 1, x: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '.contact__info', start: 'top 85%' }
  }
);

gsap.fromTo('.contact__form-wrap',
  { opacity: 0, x: 60 },
  { opacity: 1, x: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '.contact__form-wrap', start: 'top 85%' }
  }
);

gsap.utils.toArray('.contact__item').forEach((item, i) => {
  gsap.fromTo(item,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
      scrollTrigger: { trigger: '.contact__details', start: 'top 85%' },
      delay: i * 0.1
    }
  );
});

// Form submission
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  const originalText = btn.textContent;
  
  btn.textContent = 'ENVIANDO...';
  btn.disabled = true;
  
  // Simulate form submission
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  contactForm.style.display = 'none';
  formSuccess.classList.add('visible');
  
  // Reset after 5 seconds
  setTimeout(() => {
    contactForm.reset();
    contactForm.style.display = 'flex';
    formSuccess.classList.remove('visible');
    btn.textContent = originalText;
    btn.disabled = false;
  }, 5000);
});

// ============================================
// BACK TO TOP
// ============================================
const backToTop = document.getElementById('backToTop');

ScrollTrigger.create({
  trigger: 'body',
  start: 'top -300',
  onToggle: self => {
    backToTop.classList.toggle('visible', self.isActive);
  }
});

backToTop.addEventListener('click', () => {
  gsap.to(window, { scrollTo: { y: 0, autoKill: false }, duration: 1.5, ease: 'power3.inOut' });
});

// ============================================
// SCROLLTRIGGER REFRESH ON RESIZE
// ============================================
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    ScrollTrigger.refresh();
  }, 250);
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = 80; // nav height
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
      
      gsap.to(window, {
        scrollTo: { y: targetPosition, autoKill: false },
        duration: 1.2,
        ease: 'power3.inOut'
      });
    }
  });
});

// ============================================
// REDUCED MOTION SUPPORT
// ============================================
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.globalTimeline.timeScale(0);
  document.querySelectorAll('.cursor-dot, .cursor-outline').forEach(el => el.style.display = 'none');
}

// ============================================
// INIT COMPLETE
// ============================================
console.log('Meridian Advocacia — GSAP Premium initialized');