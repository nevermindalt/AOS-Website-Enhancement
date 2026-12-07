/* =========================================================
   AOS AFRICA — INTERACTIVE MOTION, PARALLAX & UX ENGINE
   ========================================================= */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  /* ---------------------------------------------------------
     1. CASE STUDIES DATA (Extracted from AOS Africa Archive)
     --------------------------------------------------------- */
  const CASE_STUDIES = [
    {
      id: 'afera',
      title: 'Campagne Institutionnelle AFERA',
      service: 'Campagne Institutionnelle',
      client: 'FER CI (Fonds d’Entretien Routier)',
      country: 'Côte d’Ivoire (35 pays)',
      year: '2024',
      image: './website-download/wp-content/uploads/2024/09/95a475205689137.66bf4913bcbfb-min-1024x682.jpg',
      description:
        'AOS Africa a géré la communication institutionnelle de la 21ème Assemblée Générale de l’Association des Fonds d’Entretien Routier Africains (AFERA) à Abidjan, réunissant plus de 250 décideurs de 35 pays autour du financement durable des infrastructures routières.'
    },
    {
      id: 'roch',
      title: 'Campagne Présidentielle – Roch Kaboré',
      service: 'Campagne Présidentielle & Branding',
      client: 'Roch Marc Christian Kaboré',
      country: 'Burkina Faso',
      year: '2020',
      image: './website-download/wp-content/uploads/2024/03/26ad9b109786169.5fdb86faa3745-1024x576.png',
      description:
        'Création d’une identité visuelle et d’un univers graphique percutant autour du thème de la résilience : « En Mouvement avec Roch ». Déploiement multi-supports (affichage, imprimés, bannières et social media) pour mobiliser l’électorat à l’échelle nationale.'
    },
    {
      id: 'yoomee',
      title: 'Campagne – Yoomee Mobile',
      service: 'Stratégie de Marque & Campagne 360°',
      client: 'Yoomee Mobile',
      country: 'Cameroun',
      year: '2017',
      image: './website-download/wp-content/uploads/2024/03/0adc06101506347.5f205fec66b3a-1024x435.jpg',
      description:
        'Développement d’un cadre de marque complet et d’une stratégie audacieuse positionnant Yoomee Mobile comme premier opérateur mobile d’origine camerounaise disruptif, alliant fierté culturelle et innovation technologique.'
    },
    {
      id: 'terresiliente',
      title: 'Identité Visuelle – Côte d’Ivoire Terrésiliente',
      service: 'Identité Visuelle',
      client: 'Far Post Media (Ascending Africa)',
      country: 'Côte d’Ivoire / États-Unis',
      year: '2023',
      image: './website-download/wp-content/uploads/2024/03/0d7898189994087.65b3b4e454cd2-1024x1024.png',
      description:
        'Dans le cadre de la campagne internationale Ascending Africa menée par Far Post Media, création de l’identité visuelle « Côte d’Ivoire, Terrésilliente », inspirée des valeurs ivoiriennes : travail, force, partage, hospitalité et résilience.'
    },
    {
      id: 'vases',
      title: 'Branding Vases d’honneur',
      service: 'Branding & Architecture Visuelle',
      client: 'Vases d’Honneur',
      country: 'Côte d’Ivoire',
      year: '2021',
      image: './website-download/wp-content/uploads/2024/03/79de00113233407.6023ba28da4a5-1024x904.jpg',
      description:
        'Harmonisation de l’architecture visuelle de l’identité principale et de ses sous-marques pour renforcer l’attrait, matérialiser l’ancrage spirituel et projeter une image contemporaine en Afrique et dans le monde.'
    },
    {
      id: 'francophonie',
      title: 'Identité Graphique CIV Un Rêve de Francophonie',
      service: 'Identité Graphique',
      client: 'Délégation Ivoirienne — Francophonie',
      country: 'Côte d’Ivoire',
      year: '2022',
      image: './website-download/wp-content/uploads/2024/03/ba51d5159522917.63c95a2f2ab0b-1-min-1024x747.png',
      description:
        'Icône inspirée de l’eau offerte en signe d’Akwaba dans une calebasse dont les ondulations dessinent la Côte d’Ivoire, avec un traité graphique ponctué évoquant la technologie et le digital pour la 18e édition de la Francophonie.'
    },
    {
      id: 'laposte',
      title: 'Rebranding – La Poste de Côte d’Ivoire',
      service: 'Campagne Rebranding',
      client: 'La Poste Côte d’Ivoire',
      country: 'Côte d’Ivoire',
      year: '2017',
      image: './website-download/wp-content/uploads/2024/03/af31c553829073.594281d84f0ee-2-min-1024x769.png',
      description:
        'Refonte et modernisation de l’image institutionnelle et grand public de La Poste de Côte d’Ivoire pour accompagner sa transformation digitale et ses nouveaux services de proximité.'
    },
    {
      id: 'nivea',
      title: 'Campagne Lancement – Nivea',
      service: 'Campagne Lancement & Terrain',
      client: 'Nivea',
      country: 'Côte d’Ivoire · Ghana · Nigeria',
      year: '2020',
      image: './website-download/wp-content/uploads/2024/03/1b80b996477081.5eafb4528a649-1-min-1024x768.jpg',
      description:
        'Déploiement d’une campagne de lancement multi-pays en Afrique de l’Ouest associant affichage, activation points de vente et expérience consommateur immersive.'
    },
    {
      id: 'ferci',
      title: 'Campagne Affichage – FER CI',
      service: 'Campagne Affichage',
      client: 'Fonds d’Entretien Routier (FER)',
      country: 'Côte d’Ivoire',
      year: '2024',
      image: './website-download/wp-content/uploads/2024/03/Capture-decran-2024-03-11-a-23.59.54-1024x766.png',
      description:
        'Conception et déploiement d’une campagne d’affichage urbain et national valorisant les actions d’entretien et de modernisation du réseau routier ivoirien.'
    },
    {
      id: 'pathe',
      title: 'Campagne – Pathé Cap Sud',
      service: 'Activation & Digital',
      client: 'Pathé Cap Sud',
      country: 'Côte d’Ivoire',
      year: '2024',
      image: './website-download/wp-content/uploads/2024/05/Snapinsta.app_440156145_122135114384233195_116956857833617954_n_1080-1024x1024.jpg',
      description:
        'Campagne de communication digitale et événementielle accompagnant la programmation culturelle et cinématographique de Pathé Cap Sud à Abidjan.'
    }
  ];

  /* ---------------------------------------------------------
     2. HEADER STATE, SCROLL PROGRESS & SMOOTH PARALLAX
     --------------------------------------------------------- */
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const parallaxNodes = Array.from(document.querySelectorAll('[data-parallax]'));
  let ticking = false;

  const updateScrollEffects = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${progress.toFixed(2)}%`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 40);
    }

    if (!prefersReducedMotion) {
      const vh = window.innerHeight;
      parallaxNodes.forEach((node) => {
        const speed = parseFloat(node.dataset.parallax) || 0;
        const rect = node.getBoundingClientRect();
        // Only transform elements near or inside the viewport
        if (rect.bottom < -200 || rect.top > vh + 200) return;

        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const translateY = centerOffset * speed;
        const isFramedImg = node.tagName === 'IMG' && node.closest('.parallax-frame');
        node.style.transform = isFramedImg
          ? `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(1.12)`
          : `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      });
    }

    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  /* ---------------------------------------------------------
     3. REVEAL ON SCROLL & ACTIVE NAVIGATION SPY
     --------------------------------------------------------- */
  const revealNodes = document.querySelectorAll('[data-reveal]');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    revealNodes.forEach((el) => revealObserver.observe(el));
  } else {
    revealNodes.forEach((el) => el.classList.add('is-revealed'));
  }

  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const sectionIds = navLinks.map((link) => link.getAttribute('href')?.replace('#', '')).filter(Boolean);
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ---------------------------------------------------------
     4. ANIMATED KPI COUNTERS
     --------------------------------------------------------- */
  const counters = document.querySelectorAll('.counter');
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = target * eased;
      el.textContent = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
      if (elapsed < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = decimals > 0 ? target.toFixed(decimals) : target.toString();
      }
    };

    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && counters.length) {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  } else {
    counters.forEach((c) => {
      c.textContent = c.dataset.target || '0';
    });
  }

  /* ---------------------------------------------------------
     5. VISION / MISSION / APPROCHE TABS
     --------------------------------------------------------- */
  const tabButtons = document.querySelectorAll('.pillar-tab');
  const tabPanels = document.querySelectorAll('.pillar-panel');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetKey = btn.dataset.tab;
      tabButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle('active', panel.id === `panel-${targetKey}`);
      });
    });
  });

  /* ---------------------------------------------------------
     6. DESKTOP MICRO-INTERACTIONS (CURSOR, MAGNETIC, TILT)
     --------------------------------------------------------- */
  if (!isTouchDevice && !prefersReducedMotion) {
    const cursor = document.getElementById('customCursor');
    const cursorLabel = document.getElementById('cursorLabel');

    if (cursor) {
      window.addEventListener('mousemove', (e) => {
        cursor.classList.add('is-visible');
        cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      });

      document.querySelectorAll('[data-cursor]').forEach((el) => {
        el.addEventListener('mouseenter', () => {
          if (cursorLabel) cursorLabel.textContent = el.dataset.cursor || '';
          cursor.classList.add('is-expanded');
        });
        el.addEventListener('mouseleave', () => {
          cursor.classList.remove('is-expanded');
        });
      });

      document.addEventListener('mouseleave', () => cursor.classList.remove('is-visible'));
    }

    // Subtle magnetic buttons
    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });

    // Subtle 3D tilt on Pôles cards
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ---------------------------------------------------------
     7. PORTFOLIO FILTER & CASE STUDY MODAL
     --------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      projectCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !matches);
        if (matches) {
          card.classList.add('is-revealed');
        }
      });
    });
  });

  const caseModal = document.getElementById('caseModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalImg = document.getElementById('modalImg');
  const modalService = document.getElementById('modalService');
  const modalTitle = document.getElementById('modalTitle');
  const modalClient = document.getElementById('modalClient');
  const modalCountry = document.getElementById('modalCountry');
  const modalYear = document.getElementById('modalYear');
  const modalDesc = document.getElementById('modalDesc');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');
  const modalContactBtn = document.getElementById('modalContactBtn');

  let activeProjectIndex = 0;

  const renderProjectModal = (index) => {
    const project = CASE_STUDIES[index];
    if (!project) return;
    activeProjectIndex = index;
    modalImg.src = project.image;
    modalImg.alt = project.title;
    modalService.textContent = project.service;
    modalTitle.textContent = project.title;
    modalClient.textContent = project.client;
    modalCountry.textContent = project.country;
    modalYear.textContent = project.year;
    modalDesc.textContent = project.description;
  };

  const openModal = (projectId) => {
    const idx = CASE_STUDIES.findIndex((p) => p.id === projectId);
    renderProjectModal(idx >= 0 ? idx : 0);
    caseModal.classList.add('is-open');
    caseModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  };

  const closeModal = () => {
    caseModal.classList.remove('is-open');
    caseModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  };

  projectCards.forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.projectId));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  if (modalContactBtn) modalContactBtn.addEventListener('click', closeModal);

  if (modalPrev) {
    modalPrev.addEventListener('click', () => {
      const nextIdx = (activeProjectIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
      renderProjectModal(nextIdx);
    });
  }

  if (modalNext) {
    modalNext.addEventListener('click', () => {
      const nextIdx = (activeProjectIndex + 1) % CASE_STUDIES.length;
      renderProjectModal(nextIdx);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!caseModal.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft' && modalPrev) modalPrev.click();
    if (e.key === 'ArrowRight' && modalNext) modalNext.click();
  });

  /* ---------------------------------------------------------
     8. TESTIMONIALS CAROUSEL
     --------------------------------------------------------- */
  const testimonialCards = Array.from(document.querySelectorAll('.testimonial-card'));
  const dots = Array.from(document.querySelectorAll('.testimonial-dots .dot'));
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  const slider = document.getElementById('testimonialSlider');

  let currentTestimonial = 0;
  let testimonialTimer = null;

  const showTestimonial = (index) => {
    if (!testimonialCards.length) return;
    currentTestimonial = (index + testimonialCards.length) % testimonialCards.length;
    testimonialCards.forEach((card, i) => card.classList.toggle('active', i === currentTestimonial));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentTestimonial));
  };

  const startCarousel = () => {
    if (prefersReducedMotion) return;
    clearInterval(testimonialTimer);
    testimonialTimer = setInterval(() => showTestimonial(currentTestimonial + 1), 6500);
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      showTestimonial(currentTestimonial - 1);
      startCarousel();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      showTestimonial(currentTestimonial + 1);
      startCarousel();
    });
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showTestimonial(idx);
      startCarousel();
    });
  });

  if (slider) {
    slider.addEventListener('mouseenter', () => clearInterval(testimonialTimer));
    slider.addEventListener('mouseleave', startCarousel);
  }
  startCarousel();

  /* ---------------------------------------------------------
     9. FAQ ACCORDION
     --------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const btn = other.querySelector('.faq-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------------------------------------------------------
     10. MOBILE NAVIGATION DRAWER
     --------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const toggleDrawer = (open) => {
    if (!mobileDrawer || !navToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('modal-open', open);
  };

  if (navToggle) navToggle.addEventListener('click', () => toggleDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => toggleDrawer(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => toggleDrawer(false));
  drawerLinks.forEach((link) => link.addEventListener('click', () => toggleDrawer(false)));

  /* ---------------------------------------------------------
     11. CONTACT FORM VALIDATION & FOOTER YEAR
     --------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = 'Merci de renseigner votre nom, votre email et votre message.';
        formStatus.className = 'form-status error';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.textContent = 'Veuillez saisir une adresse email valide.';
        formStatus.className = 'form-status error';
        return;
      }

      formStatus.textContent = `Merci ${name} ! Votre demande a bien été prise en compte. Notre équipe d’Abidjan vous répondra sous 24h (abidjan@aos.africa).`;
      formStatus.className = 'form-status success';
      contactForm.reset();
    });
  }
})();
