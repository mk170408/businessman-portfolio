/* ==========================================================================
   DEVRAJ KULKARNI — PORTFOLIO INTERACTIVITY SCRIPT
   Vanilla ES6+ JavaScript | No unnecessary dependencies
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Fictional Venture Dossiers (for businesses.html modal) ---------- */
  const BUSINESS_DATA = {
    aurelia: {
      name: 'Aurelia Estates & Infrastructure',
      category: 'Real Estate & Infrastructure',
      logo: './assets/logos/aurelia-estates.svg',
      image: './assets/images/biz-realestate.jpg',
      presence: 'Mumbai · Pune · Bengaluru (Fictional Demo)',
      scale: '14M+ Sq. Ft. (Demo)',
      focus: 'ESG Architecture',
      description:
        'Aurelia Estates & Infrastructure designs, develops, and manages Grade-A commercial offices, architectural residential towers, and mixed-use urban districts. Every flagship asset emphasizes passive solar efficiency, natural stone craftsmanship, and timeless civic design.',
      services: [
        'Grade-A commercial business parks & corporate headquarters',
        'Ultra-luxury residential developments & sky residences',
        'Mixed-use urban infrastructure & green retrofitting'
      ],
      enquiryInterest: 'Business Collaboration'
    },
    vantagecore: {
      name: 'VantageCore Technologies',
      category: 'Technology & IT Solutions',
      logo: './assets/logos/vantagecore.svg',
      image: './assets/images/biz-tech.jpg',
      presence: 'Bengaluru · Mumbai · Dubai (Fictional Demo)',
      scale: '950+ Engineers (Demo)',
      focus: 'Applied Enterprise AI',
      description:
        'VantageCore Technologies partners with high-growth enterprises and global institutions to modernize legacy systems, architect resilient cloud platforms, and deploy responsible AI workflows tailored to real operational KPIs.',
      services: [
        'Custom enterprise software & digital product engineering',
        'Applied AI, workflow automation & predictive analytics',
        'Cloud architecture, cybersecurity & digital transformation'
      ],
      enquiryInterest: 'Strategic Consultation'
    },
    kalaloom: {
      name: 'Kala & Loom Retail',
      category: 'Retail & Lifestyle',
      logo: './assets/logos/kala-loom.svg',
      image: './assets/images/biz-retail.jpg',
      presence: 'New Delhi · Mumbai · Hyderabad (Fictional Demo)',
      scale: '18 Boutiques (Demo)',
      focus: 'Quiet Luxury Craft',
      description:
        'Kala & Loom Retail unites heritage Indian textile craftsmanship with disciplined contemporary tailoring. Operating serene travertine flagship boutiques alongside a curated digital storefront, the house champions slow luxury and artisan continuity.',
      services: [
        'Contemporary fashion & tailored wardrobe collections',
        'Curated consumer lifestyle & artisanal home objects',
        'Flagship concept stores & omnichannel D2C commerce'
      ],
      enquiryInterest: 'Business Collaboration'
    },
    sovereign: {
      name: 'Sovereign Suites Hospitality',
      category: 'Hospitality & Luxury',
      logo: './assets/logos/sovereign-suites.svg',
      image: './assets/images/biz-hospitality.jpg',
      presence: 'Udaipur · South Goa · Mumbai (Fictional Demo)',
      scale: '6 Sanctuaries (Demo)',
      focus: 'Heritage Experiences',
      description:
        'Sovereign Suites Hospitality curates intimate five-star heritage hotels, coastal villa retreats, and signature fine-dining rooms. Every property pairs regional architectural heritage with warm, discreet contemporary service.',
      services: [
        'Five-star boutique hotels & restored heritage retreats',
        'Chef-led fine dining restaurants & private lounges',
        'Executive leadership summits & bespoke event hosting'
      ],
      enquiryInterest: 'Corporate Enquiry'
    },
    meridian: {
      name: 'Meridian Capital Advisory',
      category: 'Finance & Business Consultancy',
      logo: './assets/logos/meridian-capital.svg',
      image: './assets/images/biz-finance.jpg',
      presence: 'Mumbai · Dubai (Fictional Demo)',
      scale: '20+ Years (Demo)',
      focus: 'Boardroom Strategy',
      description:
        'Meridian Capital Advisory serves founders, boards, and family offices with independent corporate strategy, disciplined financial structuring, cross-border M&A advisory, and long-horizon succession planning.',
      services: [
        'Corporate strategy & cross-border market entry planning',
        'Financial planning, structuring & growth capital advisory',
        'M&A advisory & multi-generational governance counsel'
      ],
      enquiryInterest: 'Investment Partnership'
    },
    monolith: {
      name: 'Monolith Media Collective',
      category: 'Digital Marketing & Media',
      logo: './assets/logos/monolith-media.svg',
      image: './assets/images/biz-media.jpg',
      presence: 'Mumbai · Bengaluru · Dubai (Fictional Demo)',
      scale: '45+ Brands (Demo)',
      focus: 'Luxury Storytelling',
      description:
        'Monolith Media Collective builds unmistakable brand identities, performance-led digital campaigns, luxury advertising films, and executive corporate communications across domestic and international markets.',
      services: [
        'Brand architecture, identity design & luxury positioning',
        'Performance marketing & full-funnel digital acquisition',
        'Editorial production, advertising & corporate communications'
      ],
      enquiryInterest: 'Corporate Enquiry'
    }
  };

  /* ---------- Helpers ---------- */
  function initCurrentYear() {
    document.querySelectorAll('#currentYear').forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ---------- Navbar Scroll Transition & Mobile Auto-Collapse ---------- */
  function initNavbar() {
    const nav = document.getElementById('mainNavbar');
    if (!nav) return;

    const isTransparentHome = nav.getAttribute('data-transparent') === 'true';
    const updateNav = () => {
      if (!isTransparentHome || window.scrollY > 56) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    };

    updateNav();
    window.addEventListener('scroll', updateNav, { passive: true });

    // Close mobile menu when a nav link is clicked
    const collapseEl = document.getElementById('primaryNav');
    if (collapseEl && typeof bootstrap !== 'undefined') {
      nav.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', () => {
          if (collapseEl.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(collapseEl);
            bsCollapse.hide();
          }
        });
      });
    }
  }

  /* ---------- Back To Top Button ---------- */
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    const toggle = () => {
      if (window.scrollY > 420) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    };

    toggle();
    window.addEventListener('scroll', toggle, { passive: true });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Scroll Reveal Animations ---------- */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ---------- Animated Counters (Fictional Demo Metrics) ---------- */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    if (Number.isNaN(target)) return;

    const duration = 1400;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = current.toLocaleString('en-IN') + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString('en-IN') + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    if (!('IntersectionObserver' in window)) {
      counters.forEach((el) => {
        const val = parseInt(el.getAttribute('data-count'), 10) || 0;
        el.textContent = val.toLocaleString('en-IN') + (el.getAttribute('data-suffix') || '');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entry.target.dataset.counted) {
            entry.target.dataset.counted = 'true';
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  /* ---------- Business Dossier Modal (businesses.html) ---------- */
  function initBusinessModal() {
    const modalEl = document.getElementById('businessModal');
    const triggers = document.querySelectorAll('.btn-explore-business');
    if (!modalEl || !triggers.length || typeof bootstrap === 'undefined') return;

    const modal = new bootstrap.Modal(modalEl);
    const titleEl = document.getElementById('businessModalTitle');
    const catEl = document.getElementById('modalBizCat');
    const logoEl = document.getElementById('modalBizLogo');
    const imgEl = document.getElementById('modalBizImg');
    const presenceEl = document.getElementById('modalBizPresence');
    const descEl = document.getElementById('modalBizDesc');
    const scaleEl = document.getElementById('modalBizScale');
    const focusEl = document.getElementById('modalBizFocus');
    const servicesEl = document.getElementById('modalBizServices');
    const enquireEl = document.getElementById('modalBizEnquire');

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-business');
        const info = BUSINESS_DATA[key];
        if (!info) return;

        titleEl.textContent = info.name;
        catEl.textContent = info.category;
        logoEl.src = info.logo;
        logoEl.alt = info.name + ' Logo Mark';
        imgEl.src = info.image;
        imgEl.alt = info.name;
        presenceEl.textContent = info.presence;
        descEl.textContent = info.description;
        scaleEl.textContent = info.scale;
        focusEl.textContent = info.focus;

        servicesEl.innerHTML = '';
        info.services.forEach((svc) => {
          const li = document.createElement('li');
          li.innerHTML = `<i class="bi bi-diamond-fill"></i> ${svc}`;
          servicesEl.appendChild(li);
        });

        enquireEl.href = `./contact.html?interest=${encodeURIComponent(info.enquiryInterest)}`;
        modal.show();
      });
    });
  }

  /* ---------- Category Filtering (projects.html & gallery.html) ---------- */
  function initCategoryFilter(barId, containerId, emptyMsgId) {
    const bar = document.getElementById(barId);
    const container = document.getElementById(containerId);
    if (!bar || !container) return;

    const buttons = bar.querySelectorAll('.filter-btn');
    const items = container.querySelectorAll('.filter-item');
    const emptyMsg = emptyMsgId ? document.getElementById(emptyMsgId) : null;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        let visibleCount = 0;
        items.forEach((item) => {
          const cat = item.getAttribute('data-category');
          const matches = filter === 'all' || cat === filter;
          item.classList.toggle('hidden-item', !matches);
          if (matches) {
            item.classList.add('is-visible');
            visibleCount += 1;
          }
        });

        if (emptyMsg) {
          emptyMsg.classList.toggle('d-none', visibleCount > 0);
        }
      });
    });
  }

  /* ---------- Fullscreen Gallery Lightbox (gallery.html) ---------- */
  function initLightbox() {
    const modal = document.getElementById('lightboxModal');
    const gallery = document.getElementById('masonryGallery');
    if (!modal || !gallery) return;

    const imgEl = document.getElementById('lightboxImg');
    const titleEl = document.getElementById('lightboxTitle');
    const captionEl = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    let currentIndex = 0;

    function getVisibleItems() {
      return Array.from(gallery.querySelectorAll('.masonry-item:not(.hidden-item)'));
    }

    function renderFrame(index) {
      const items = getVisibleItems();
      if (!items.length) return;
      currentIndex = (index + items.length) % items.length;
      const item = items[currentIndex];
      imgEl.src = item.getAttribute('data-src');
      imgEl.alt = item.getAttribute('data-title') || 'Gallery Preview';
      titleEl.textContent = item.getAttribute('data-title') || '';
      captionEl.textContent = item.getAttribute('data-caption') || '';
    }

    function openAt(clickedItem) {
      const items = getVisibleItems();
      const idx = items.indexOf(clickedItem);
      if (idx === -1) return;
      renderFrame(idx);
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function close() {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }

    gallery.querySelectorAll('.masonry-item').forEach((item) => {
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.addEventListener('click', () => openAt(item));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openAt(item);
        }
      });
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => renderFrame(currentIndex - 1));
    nextBtn.addEventListener('click', () => renderFrame(currentIndex + 1));

    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') renderFrame(currentIndex - 1);
      if (e.key === 'ArrowRight') renderFrame(currentIndex + 1);
    });
  }

  /* ---------- Contact Form Validation & Pre-selection ---------- */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const enquirySelect = document.getElementById('enquiryType');
    const successAlert = document.getElementById('formSuccessAlert');
    const successText = document.getElementById('formSuccessText');

    // Pre-select category if passed via query string
    const params = new URLSearchParams(window.location.search);
    const interest = params.get('interest');
    if (interest && enquirySelect) {
      Array.from(enquirySelect.options).forEach((opt) => {
        if (opt.value.toLowerCase() === interest.toLowerCase()) {
          opt.selected = true;
        }
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        successAlert.classList.add('d-none');
        return;
      }

      const name = document.getElementById('fullName').value.trim();
      const category = enquirySelect.value;

      if (successText) {
        successText.textContent = `Thank you, ${name}. Your "${category}" enquiry has been validated locally for this demonstration portfolio. No message was sent over the internet.`;
      }
      successAlert.classList.remove('d-none');
      successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });

      form.reset();
      form.classList.remove('was-validated');
    });
  }

  /* ---------- Initialize Everything on DOM Ready ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initCurrentYear();
    initNavbar();
    initBackToTop();
    initScrollReveal();
    initCounters();
    initBusinessModal();
    initCategoryFilter('projectFilters', 'projectsGrid', 'projectEmptyMsg');
    initCategoryFilter('galleryFilters', 'masonryGallery', null);
    initLightbox();
    initContactForm();
  });
})();
