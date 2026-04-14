/* ==========================================================================
   SlabReserve — Main JavaScript
   Handles: nav scroll state, mobile menu, hero entrance animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initMobileMenu();
  initScrollAnimations();
  initTradingFloorCursor();

  const vault = document.getElementById('vault-overlay');
  if (vault) {
    initVaultAnimation(vault);
  } else {
    initHeroAnimations();
  }
});

/* ---------- Nav Scroll Behavior ---------- */
function initNavScroll() {
  const nav = document.getElementById('main-nav');
  let ticking = false;

  function updateNav() {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNav);
      ticking = true;
    }
  }, { passive: true });

  updateNav();
}

/* ---------- Mobile Menu ---------- */
function initMobileMenu() {
  const toggle = document.getElementById('nav-mobile-toggle');
  const menu = document.getElementById('mobile-menu');
  const links = menu.querySelectorAll('.mobile-menu-link');

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
    document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      menu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* ---------- Hero Entrance Animations ---------- */
function initHeroAnimations() {
  const elements = document.querySelectorAll('.animate-in');

  elements.forEach((el) => {
    const delay = parseInt(el.dataset.delay || 0, 10);
    setTimeout(() => {
      el.classList.add('visible');
    }, 200 + delay * 180);
  });
}

/* ---------- Scroll-Triggered Animations ---------- */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = parseInt(entry.target.dataset.delay || 0, 10);
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, delay * 120);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));
  } else {
    elements.forEach((el) => el.classList.add('visible'));
  }
}

/* ---------- Trading Floor Cursor Glow ---------- */
function initTradingFloorCursor() {
  const section = document.getElementById('trading-floor');
  const glow = document.getElementById('tf-cursor-glow');
  if (!section || !glow) return;

  // Collect all slab cards for proximity brightening
  const slabCards = Array.from(section.querySelectorAll('.tf-slab-card'));

  const GLOW_HALF = 190;   // half of the 380px glow diameter
  const PROX_DIST = 260;   // px from glow center within which a slab brightens
  const EASE     = 0.09;   // lerp factor — lower = more lag

  let targetX = 0;
  let targetY = 0;
  let lerpX   = 0;
  let lerpY   = 0;
  let rafId   = null;

  function tick() {
    // Smooth-follow cursor
    lerpX += (targetX - lerpX) * EASE;
    lerpY += (targetY - lerpY) * EASE;

    // Translate glow so its center sits on the lerped position
    glow.style.transform = `translate(${lerpX - GLOW_HALF}px, ${lerpY - GLOW_HALF}px)`;

    // Brighten slab borders based on proximity to glow center
    const sectionRect = section.getBoundingClientRect();
    slabCards.forEach((card) => {
      const r    = card.getBoundingClientRect();
      const cx   = r.left - sectionRect.left + r.width  / 2;
      const cy   = r.top  - sectionRect.top  + r.height / 2;
      const dist = Math.sqrt((lerpX - cx) ** 2 + (lerpY - cy) ** 2);
      const t    = Math.max(0, 1 - dist / PROX_DIST);   // 0–1

      if (t > 0) {
        // Blend from resting 0.32 up to 0.75 at closest point
        const alpha = (0.32 + t * 0.43).toFixed(2);
        card.style.borderColor = `rgba(192, 192, 192, ${alpha})`;
      } else {
        card.style.borderColor = '';
      }
    });

    rafId = requestAnimationFrame(tick);
  }

  section.addEventListener('mousemove', (e) => {
    const rect = section.getBoundingClientRect();
    targetX = e.clientX - rect.left;
    targetY = e.clientY - rect.top;
  });

  section.addEventListener('mouseenter', () => {
    glow.style.opacity = '1';
    if (!rafId) rafId = requestAnimationFrame(tick);
  });

  section.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
    // Reset slab borders immediately on exit
    slabCards.forEach((card) => { card.style.borderColor = ''; });
    cancelAnimationFrame(rafId);
    rafId = null;
  });
}

/* ---------- Vault Door Animation ---------- */
function initVaultAnimation(vault) {
  // Prevent hero/nav display during vault sequence
  document.body.classList.add('vault-pending');
  // Lock scroll while vault is visible
  document.body.style.overflow = 'hidden';

  // Add transitions for smooth reveal of hidden elements
  const nav = document.getElementById('main-nav');
  if (nav) nav.style.transition = 'opacity 0.5s ease-out';

  const heroGlow = document.querySelector('.hero-glow');
  if (heroGlow) heroGlow.style.transition = 'opacity 0.6s ease-out';

  // Brief hold (0.8s), then open doors
  setTimeout(() => {
    vault.classList.add('opening');

    // After door slide completes (0.9s), clean up and reveal
    setTimeout(() => {
      vault.remove();
      document.body.classList.remove('vault-pending');
      document.body.style.overflow = '';
      initHeroAnimations();
    }, 900);
  }, 800);
}
