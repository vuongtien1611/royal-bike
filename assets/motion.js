/**
 * ROYAL BIKE - Advanced Frontend Motion & Micro-interactions Engine (V3 - Tuned)
 * Luxurious, fluid choreography with deliberate pacing and 15-20% viewport threshold.
 * GPU-accelerated, zero-dependency, progressive enhancement.
 */
(function() {
  'use strict';

  // Prevent duplicate execution
  if (window.__ROYAL_BIKE_MOTION_V3__) return;
  window.__ROYAL_BIKE_MOTION_V3__ = true;

  // 1. ACCESSIBILITY: Reduced Motion Check
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    document.documentElement.classList.add('reduced-motion');
    return; // Exit cleanly, let CSS display everything static
  }

  // Mark HTML that motion engine is active
  document.documentElement.classList.add('has-reveal');

  // ==========================================================================
  // 2. STICKY HEADER COMPACT & ELEVATION
  // ==========================================================================
  function initHeaderScroll() {
    const header = document.querySelector('header');
    if (!header) return;

    let ticking = false;
    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 24;
          if (scrolled) {
            header.classList.add('header-scrolled');
          } else {
            header.classList.remove('header-scrolled');
          }
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // Check immediately on load
  }

  // ==========================================================================
  // 3. AUTHENTIC SCROLL REVEAL SYSTEM (15-20% VIEWPORT TRIGGER)
  // ==========================================================================
  let observer = null;
  const hasIO = ('IntersectionObserver' in window);

  if (hasIO) {
    observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        // Trigger only when element penetrates at least 15% into viewport
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add('is-revealed');
          obs.unobserve(el);
        }
      });
    }, {
      root: null,
      threshold: 0.15, // 15% of element visible
      rootMargin: '0px 0px -12% 0px' // must penetrate at least 12-15% above viewport bottom
    });
  }

  // Check if an element is strictly within the initial viewing zone on page load
  function isInInitialViewport(el) {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    // Only elements well inside the initial screen (top 82%) trigger immediately on load
    return rect.height > 0 && rect.bottom > 0 && rect.top < (vh * 0.82);
  }

  function revealElement(el, delay = 0) {
    if (delay > 0) {
      setTimeout(() => {
        el.classList.add('is-revealed');
      }, delay);
    } else {
      el.classList.add('is-revealed');
    }
    if (observer) {
      try { observer.unobserve(el); } catch (e) {}
    }
  }

  // Tag and observe elements according to section choreography with tuned timings
  function registerElements(root = document) {
    const isMobile = window.innerWidth < 768;

    // 3.1: Section Headers & Eyebrows (800ms fade-up, desc +120ms)
    const sectionContainers = root.querySelectorAll('div:has(> p.eyebrow), div:has(> h2)');
    sectionContainers.forEach(container => {
      const eyebrow = container.querySelector('p.eyebrow');
      const h2 = container.querySelector('h2');
      const desc = container.querySelector('.max-w-2xl.text-muted-foreground');

      if (eyebrow && !eyebrow.hasAttribute('data-reveal')) {
        eyebrow.setAttribute('data-reveal', 'fade-up');
        if (isInInitialViewport(eyebrow)) revealElement(eyebrow, 40);
        else if (observer) observer.observe(eyebrow);
      }

      if (h2 && !h2.hasAttribute('data-reveal')) {
        h2.setAttribute('data-reveal', 'fade-up');
        h2.style.transitionDelay = '60ms';
        if (isInInitialViewport(h2)) revealElement(h2, 80);
        else if (observer) observer.observe(h2);
      }

      if (desc && !desc.hasAttribute('data-reveal')) {
        desc.setAttribute('data-reveal', 'fade-up');
        desc.style.transitionDelay = '140ms'; // 120ms after title
        if (isInInitialViewport(desc)) revealElement(desc, 140);
        else if (observer) observer.observe(desc);
      }
    });

    // Fallback for standalone headers
    const orphanHeaders = root.querySelectorAll('p.eyebrow:not([data-reveal]), section h2:not([data-reveal])');
    orphanHeaders.forEach(el => {
      el.setAttribute('data-reveal', 'fade-up');
      if (isInInitialViewport(el)) revealElement(el, 50);
      else if (observer) observer.observe(el);
    });

    // 3.2: Category Grid Cards -> Exclude .cat-showcase-card so 4-card grid reveals uniformly at equal size
    const categoryLinks = root.querySelectorAll('main a[href^="/xe-dap-"], .grid a[href^="/xe-dap-"]');
    let catIdx = 0;
    categoryLinks.forEach(link => {
      if (link.querySelector('img') && !link.hasAttribute('data-reveal') && !link.closest('article') && !link.classList.contains('category-thumbnail-link') && !link.classList.contains('cat-showcase-card')) {
        const revealType = (catIdx % 2 === 0) ? 'reveal-left' : 'reveal-right';
        link.setAttribute('data-reveal', revealType);
        const staggerDelay = (catIdx % 6) * 100; // 100ms stagger
        link.style.transitionDelay = `${staggerDelay}ms`;
        catIdx++;

        if (isInInitialViewport(link)) {
          revealElement(link, staggerDelay);
        } else if (observer) {
          observer.observe(link);
        }
      }
    });

    // 3.3: Category Thumbnail Banners (5 banners) -> Mask Reveal / Clip-Path Wipe (1,100ms)
    const thumbnailLinks = root.querySelectorAll('.category-thumbnail-link');
    thumbnailLinks.forEach((thumb, idx) => {
      if (!thumb.hasAttribute('data-reveal')) {
        // Odd: mask-reveal-left (Left to Right wipe)
        // Even: mask-reveal-right (Right to Left wipe)
        const revealType = (idx % 2 === 0) ? 'mask-reveal-left' : 'mask-reveal-right';
        thumb.setAttribute('data-reveal', revealType);

        if (isInInitialViewport(thumb)) {
          revealElement(thumb, 80);
        } else if (observer) {
          observer.observe(thumb);
        }
      }
    });

    // 3.4: Product Cards -> Row-by-row Staggered Elevation (750ms, stagger 120ms)
    const productGrids = root.querySelectorAll('.grid');
    productGrids.forEach(grid => {
      const cards = grid.querySelectorAll('article.group');
      const cols = isMobile ? 2 : 4;
      cards.forEach((card, idx) => {
        if (!card.hasAttribute('data-reveal')) {
          card.setAttribute('data-reveal', 'stagger-card');
          const stagger = (idx % cols) * 120; // 0ms, 120ms, 240ms, 360ms
          card.style.transitionDelay = `${stagger}ms`;

          if (isInInitialViewport(card)) {
            revealElement(card, stagger);
          } else if (observer) {
            observer.observe(card);
          }
        }
      });
    });

    // 3.5: Brand Cards (Thương hiệu) -> Pop & Scale Cascade (750ms, stagger 80ms)
    const brandLinks = root.querySelectorAll('a[href*="brand="]');
    brandLinks.forEach((b, idx) => {
      if (!b.hasAttribute('data-reveal')) {
        b.setAttribute('data-reveal', 'brand-pop');
        const delay = (idx % 6) * 80; // 80ms stagger
        b.style.transitionDelay = `${delay}ms`;

        if (isInInitialViewport(b)) {
          revealElement(b, delay);
        } else if (observer) {
          observer.observe(b);
        }
      }
    });

    // 3.6: Consultation Tool (Công cụ tư vấn chọn xe) -> Subtle Expand (850ms)
    const consultBox = root.querySelector('.bg-\\[\\#101114\\], section[aria-label*="Tư vấn"]');
    if (consultBox && !consultBox.hasAttribute('data-reveal')) {
      consultBox.setAttribute('data-reveal', 'consult-expand');
      if (isInInitialViewport(consultBox)) {
        revealElement(consultBox, 80);
      } else if (observer) {
        observer.observe(consultBox);
      }
    }

    // 3.7: News Article Cards -> Upward Slide (800ms, stagger 120ms)
    const newsLinks = root.querySelectorAll('a[href^="/tin-tuc/"]');
    newsLinks.forEach((n, idx) => {
      const card = n.closest('article') || n;
      if (!card.hasAttribute('data-reveal')) {
        card.setAttribute('data-reveal', 'news-cascade');
        const delay = (idx % 3) * 120; // 120ms stagger
        card.style.transitionDelay = `${delay}ms`;

        if (isInInitialViewport(card)) {
          revealElement(card, delay);
        } else if (observer) {
          observer.observe(card);
        }
      }
    });
  }

  // Fallback Scroll Scanner: triggers when elements enter 15% of viewport
  let scrollTicking = false;
  function onScrollScan() {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        const unrevealed = document.querySelectorAll('[data-reveal]:not(.is-revealed)');
        unrevealed.forEach(el => {
          const rect = el.getBoundingClientRect();
          // Trigger when top is at least 15% into viewport (top < vh * 0.85)
          if (rect.height > 0 && rect.bottom > 0 && rect.top < (vh * 0.85)) {
            revealElement(el);
          }
        });
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }

  window.addEventListener('scroll', onScrollScan, { passive: true });
  window.addEventListener('resize', onScrollScan, { passive: true });

  // ==========================================================================
  // 4. MICRO-INTERACTIONS & FEEDBACK (KEPT FAST: 200-300ms)
  // ==========================================================================
  function initMicroInteractions() {
    document.addEventListener('click', (e) => {
      // 4.1: Add to Cart Button click feedback (fast 250ms press)
      const addBtn = e.target.closest('button[aria-label*="Thêm"], button[aria-label*="giỏ"]');
      if (addBtn) {
        addBtn.classList.remove('btn-cart-press');
        void addBtn.offsetWidth; // Force reflow
        addBtn.classList.add('btn-cart-press');
        setTimeout(() => addBtn.classList.remove('btn-cart-press'), 350);

        // Header Cart Badge Counter Bump
        const cartBadge = document.querySelector('a[href="/gio-hang"] span, header a[href*="gio-hang"] span');
        if (cartBadge) {
          cartBadge.classList.remove('cart-badge-bump');
          void cartBadge.offsetWidth;
          cartBadge.classList.add('cart-badge-bump');
          setTimeout(() => cartBadge.classList.remove('cart-badge-bump'), 450);
        }
      }

      // 4.2: Favorite / Heart Button click feedback (fast 300ms bounce)
      const favBtn = e.target.closest('button[aria-label*="yêu thích"]');
      if (favBtn) {
        favBtn.classList.remove('btn-heart-bounce');
        void favBtn.offsetWidth;
        favBtn.classList.add('btn-heart-bounce');
        setTimeout(() => favBtn.classList.remove('btn-heart-bounce'), 400);
      }

      // 4.3: Compare Button click feedback
      const compBtn = e.target.closest('button[aria-label*="so sánh"]');
      if (compBtn) {
        compBtn.classList.remove('btn-heart-bounce');
        void compBtn.offsetWidth;
        compBtn.classList.add('btn-heart-bounce');
        setTimeout(() => compBtn.classList.remove('btn-heart-bounce'), 400);
      }

      // 4.4: Category Filter Tab Smooth Transition
      const tabBtn = e.target.closest('div:has(> button[type="button"][class*="rounded-full"]) button');
      if (tabBtn) {
        const section = tabBtn.closest('section');
        if (section) {
          const grid = section.querySelector('.grid');
          if (grid) {
            grid.classList.add('tab-transitioning');
            setTimeout(() => {
              grid.classList.remove('tab-transitioning');
            }, 240);
          }
        }
      }
    }, { passive: true });
  }

  // ==========================================================================
  // 5. FLOATING ACTIONS DOCK (CLEAN TOOLTIPS & MICRO-SCALE)
  // ==========================================================================
  function initFloatingDock() {
    function setupDock() {
      const container = document.querySelector('.floating-actions-container');
      if (!container) return;

      const items = container.querySelectorAll('.floating-btn-item');
      items.forEach(item => {
        item.classList.remove('float-shake', 'delay-cta-0', 'delay-cta-1', 'delay-cta-2');

        if (!item.querySelector('.floating-tooltip')) {
          const ariaLabel = item.getAttribute('aria-label') || '';
          let text = 'Liên hệ';
          if (ariaLabel.toLowerCase().includes('mua ngay') || item.innerHTML.includes('mua_ngay')) {
            text = 'Mua ngay hôm nay';
          } else if (ariaLabel.toLowerCase().includes('zalo') || item.innerHTML.includes('zalo')) {
            text = 'Chat Zalo tư vấn';
          } else if (ariaLabel.toLowerCase().includes('gọi') || item.innerHTML.includes('goi_dien')) {
            text = 'Hotline: 0975 555 003';
          }

          const tip = document.createElement('span');
          tip.className = 'floating-tooltip';
          tip.textContent = text;
          item.appendChild(tip);
        }
      });
    }

    setupDock();
    const dockObs = new MutationObserver(setupDock);
    dockObs.observe(document.body, { childList: true, subtree: true });
  }

  // ==========================================================================
  // 6. REACT DYNAMIC RENDERING & ROUTE CHANGE LISTENER
  // ==========================================================================
  function initDynamicObserver() {
    let mutTimer = null;
    const observer = new MutationObserver(() => {
      clearTimeout(mutTimer);
      mutTimer = setTimeout(() => {
        registerElements(document);
      }, 60);
    });

    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('popstate', () => {
      setTimeout(() => registerElements(document), 50);
    });
  }

  // ==========================================================================
  // 7. INITIALIZATION LIFECYCLE
  // ==========================================================================
  function bootstrap() {
    initHeaderScroll();
    registerElements(document);
    initMicroInteractions();
    initFloatingDock();
    initDynamicObserver();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }

})();
