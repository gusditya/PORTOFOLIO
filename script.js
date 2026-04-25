/* ============================================
   AGUS ADITYA — BRUTALIST PORTFOLIO SCRIPTS
   Motion-Driven + Parallax + Brutalism
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Scroll Reveal (IntersectionObserver) ─────────
  const revealEls = document.querySelectorAll(
    '.reveal, .reveal-clip, .reveal-left, .reveal-right'
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // ─── Animated Counters ─────────────────────────────
  const counters = document.querySelectorAll('.counter');
  let countersRun = false;

  function runCounters() {
    if (countersRun) return;
    countersRun = true;

    counters.forEach((el) => {
      const target = parseFloat(el.dataset.target);
      const isDecimal = el.dataset.decimal === 'true';
      const duration = 1200;
      const start = performance.now();

      function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = eased * target;

        if (isDecimal) {
          el.textContent = current.toFixed(1);
        } else if (target >= 1000) {
          el.textContent = (current / 1000).toFixed(1) + 'k';
        } else {
          el.textContent = Math.floor(current);
        }

        if (progress < 1) requestAnimationFrame(tick);
        else {
          if (isDecimal) el.textContent = target.toFixed(1);
          else if (target >= 1000) el.textContent = (target / 1000).toFixed(1) + 'k';
          else el.textContent = target;
        }
      }

      requestAnimationFrame(tick);
    });
  }

  const statsSection = document.getElementById('stats');
  if (statsSection) {
    const statsObs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          runCounters();
          statsObs.unobserve(statsSection);
        }
      },
      { threshold: 0.3 }
    );
    statsObs.observe(statsSection);
  }

  // ─── Parallax — Hero blocks ───────────────────────
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  let ticking = false;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function updateParallax() {
    const scrollY = window.scrollY;
    parallaxEls.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax);
      el.style.transform = `translateY(${scrollY * speed}px)`;
    });
    ticking = false;
  }

  if (!prefersReduced && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  // ─── Navbar — Hide on scroll down, show on scroll up ──
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta-link)');
  const sections = document.querySelectorAll('section[id]');
  let lastScrollY = 0;

  function handleNavbar() {
    const scrollY = window.scrollY;

    // Hide/show
    if (scrollY > lastScrollY && scrollY > 200) {
      navbar.classList.add('hidden');
    } else {
      navbar.classList.remove('hidden');
    }
    lastScrollY = scrollY;

    // Active section
    let current = '';
    sections.forEach((sec) => {
      if (scrollY >= sec.offsetTop - 120) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', handleNavbar, { passive: true });

  // ─── Mobile Nav Toggle ─────────────────────────────
  const navToggle = document.getElementById('navToggle');
  const navLinksContainer = document.getElementById('navLinks');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinksContainer.classList.toggle('open');
      document.body.style.overflow = navLinksContainer.classList.contains('open')
        ? 'hidden' : '';
    });

    navLinksContainer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinksContainer.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ─── Smooth Scroll ─────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offset = 60;
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - offset,
          behavior: 'smooth'
        });
      }
    });
  });

  // ─── Skill Tag brutalist hover sound-like effect ───
  document.querySelectorAll('.skill-tag').forEach((tag) => {
    tag.addEventListener('mouseenter', () => {
      tag.style.transform = 'translate(-2px, -2px)';
      tag.style.boxShadow = '2px 2px 0 var(--text-black)';
    });
    tag.addEventListener('mouseleave', () => {
      tag.style.transform = '';
      tag.style.boxShadow = '';
    });
  });

  // ─── Stat cells — hover class for color transition ─
  document.querySelectorAll('.stat-cell').forEach((cell) => {
    cell.addEventListener('mouseenter', () => {
      cell.style.cursor = 'default';
    });
  });

});
