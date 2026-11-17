/**
 * ALCOVE & ASH — Interactive Engine
 * High-performance, zero-dependency vanilla JS
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveals();
  initStickyNav();
  initMobileMenu();
  initExperienceTabs();
  initPricingCalculator();
  initTestimonialsSlider();
  initFAQAccordion();
  initBookingModal();
  initMenuModal();
  initAmbientAudio();
  initNewsletter();
  initDateDefaults();
});

/* --------------------------------------------------------------------------
   1. Scroll Reveal Animations (Intersection Observer)
   -------------------------------------------------------------------------- */
function initScrollReveals() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   2. Sticky Navbar with Blur & Shrink
   -------------------------------------------------------------------------- */
function initStickyNav() {
  const nav = document.getElementById('main-nav');
  const navAction = document.getElementById('nav-quick-cta');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 40;
    if (scrolled) {
      nav.classList.add('py-3.5', 'glass-nav', 'shadow-xl');
      nav.classList.remove('py-5', 'bg-transparent');
      if (navAction) navAction.classList.remove('opacity-0', 'pointer-events-none');
    } else {
      nav.classList.remove('py-3.5', 'shadow-xl');
      nav.classList.add('py-5');
      if (navAction) navAction.classList.add('opacity-0', 'pointer-events-none');
    }
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   3. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !mobileMenu) return;

  function toggleMenu(open) {
    const isOpen = open !== undefined ? open : mobileMenu.classList.contains('hidden');
    if (isOpen) {
      mobileMenu.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.innerHTML = '<i data-lucide="x" class="w-6 h-6 text-white"></i>';
    } else {
      mobileMenu.classList.add('hidden');
      document.body.style.overflow = '';
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6 text-white"></i>';
    }
    if (window.lucide) window.lucide.createIcons();
  }

  menuBtn.addEventListener('click', () => toggleMenu());
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });
}

/* --------------------------------------------------------------------------
   4. Date Input Defaults (Tomorrow + 2 Days)
   -------------------------------------------------------------------------- */
function initDateDefaults() {
  const checkinInputs = document.querySelectorAll('.checkin-date-input');
  const checkoutInputs = document.querySelectorAll('.checkout-date-input');

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const dayAfter = new Date(today);
  dayAfter.setDate(dayAfter.getDate() + 3);

  const format = d => d.toISOString().split('T')[0];

  checkinInputs.forEach(input => {
    if (!input.value) input.value = format(tomorrow);
    input.min = format(today);
  });

  checkoutInputs.forEach(input => {
    if (!input.value) input.value = format(dayAfter);
    input.min = format(tomorrow);
  });
}

/* --------------------------------------------------------------------------
   5. Interactive Experience Showcase Tabs
   -------------------------------------------------------------------------- */
const experienceData = {
  hearth: {
    title: 'The Hearth Restaurant',
    subtitle: 'Wood-Fired Gastronomy & Seasonal Tasting Counter',
    desc: 'Centred around a bespoke iron and brick hearth, our open kitchen transforms hyper-local ingredients using ancestral fire, fermentation, and Japanese precision. Expect 7 or 9-course seasonal tasting journeys alongside an unrestrained à la carte offering.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    alt: 'Wood-fired kitchen culinary plating at Alcove & Ash',
    tag: 'Dinner 5:30 PM – 11:00 PM',
    stats: [
      { label: 'Courses', value: '7 or 9 Course' },
      { label: 'Chef Counter', value: '14 Seats' },
      { label: 'Wine Cellar', value: '380+ Natural Bottles' }
    ],
    features: ['Live wood-fired open kitchen', 'Hyper-local foraged produce', 'Sommelier biodynamic pairings', 'Secret chef table alcoves']
  },
  vault: {
    title: 'The Velvet Vault & Listening Bar',
    subtitle: 'Low-Lit Analog Soundscape & Bespoke Mixology',
    desc: 'Descend into a subterranean haven dedicated to the art of craft libations and uncompressed sound. Powered by McIntosh tube amplifiers, handmade Japanese Tannoy monitors, and our resident selectors spinning rare soul, Japanese jazz, and deep house on vinyl.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80',
    alt: 'Moody candlelit artisanal cocktail bar',
    tag: '5:00 PM – 2:00 AM Nightly',
    stats: [
      { label: 'Vinyl Library', value: '3,500+ LPs' },
      { label: 'Sound Rig', value: 'McIntosh Tubes' },
      { label: 'Ice Program', value: 'Hand-Carved Crystal' }
    ],
    features: ['Curated analog vinyl selectors', 'Smoked hinoki & rare mezcal infusions', 'Zero-proof botanical lab drinks', 'No reservation walk-in nook']
  },
  suites: {
    title: 'The Minimalist Suites',
    subtitle: 'Japandi Sanctuary, Soaking Tubs & Vinyl Turntable',
    desc: 'Each of our twelve residential suites is an acoustic sanctuary built from raw micro-cement, warm white oak, and textured Belgian linen. Complete with a private Pro-Ject turntable, bespoke minibar curated from our cellar, and custom Aesop apothecary.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    alt: 'Minimalist luxury suite with warm lighting and wooden bed',
    tag: '12 Boutique Residencies Only',
    stats: [
      { label: 'Acoustics', value: 'Studio Soundproofing' },
      { label: 'Linens', value: '100% Organic Linen' },
      { label: 'Bedding', value: 'Custom King Cloud Mattress' }
    ],
    features: ['Private in-room Pro-Ject record player', 'Deep cast-iron soaking tubs & rain shower', 'Complimentary sourdough & coffee bar', 'Elevator ride directly from the bar']
  },
  solarium: {
    title: 'The Rooftop Solarium',
    subtitle: 'Morning Pour-Overs & Sunset Botanical Spritzes',
    desc: 'Ascend to our glass-enclosed rooftop greenhouse overlooking the historic skyline. Mornings bring cold-fermented sourdough pastries and single-origin pour-overs; late afternoons drift into botanical aperitifs, natural pet-nats, and warm golden light.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    alt: 'Boutique solarium dining space with natural greenery',
    tag: '7:30 AM – 6:00 PM Daily',
    stats: [
      { label: 'Coffee Program', value: 'Single-Origin Geisha' },
      { label: 'Skyline View', value: '360° Panoramic' },
      { label: 'Atmosphere', value: 'Sun-Drenched Garden' }
    ],
    features: ['House-fermented pastry kitchen', 'Resident-only sunrise coffee hour', 'Aperitivo spritz & herbal vermouth bar', 'Surrounded by organic herb greenhouse']
  }
};

function initExperienceTabs() {
  const tabs = document.querySelectorAll('.exp-tab-btn');
  const titleEl = document.getElementById('exp-title');
  const subtitleEl = document.getElementById('exp-subtitle');
  const descEl = document.getElementById('exp-desc');
  const imgEl = document.getElementById('exp-image');
  const tagEl = document.getElementById('exp-tag');
  const statsContainer = document.getElementById('exp-stats');
  const featuresContainer = document.getElementById('exp-features');

  if (!tabs.length || !titleEl) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.target;
      const data = experienceData[target];
      if (!data) return;

      // Update active tab styles
      tabs.forEach(t => {
        t.classList.remove('bg-neutral-800', 'text-amber-300', 'border-amber-500/40', 'shadow-md');
        t.classList.add('bg-neutral-900/40', 'text-neutral-400', 'border-white/5');
      });
      tab.classList.add('bg-neutral-800', 'text-amber-300', 'border-amber-500/40', 'shadow-md');
      tab.classList.remove('bg-neutral-900/40', 'text-neutral-400', 'border-white/5');

      // Animate content swap
      const contentCard = document.getElementById('exp-content-card');
      if (contentCard) {
        contentCard.style.opacity = '0';
        contentCard.style.transform = 'translateY(10px)';
      }

      setTimeout(() => {
        titleEl.textContent = data.title;
        subtitleEl.textContent = data.subtitle;
        descEl.textContent = data.desc;
        tagEl.textContent = data.tag;
        imgEl.src = data.image;
        imgEl.alt = data.alt;

        // Render stats
        if (statsContainer) {
          statsContainer.innerHTML = data.stats.map(s => `
            <div class="p-3.5 rounded-xl bg-neutral-900/80 border border-white/5">
              <span class="block text-xs uppercase tracking-wider text-neutral-400 font-medium">${s.label}</span>
              <span class="block text-lg font-semibold text-white mt-1">${s.value}</span>
            </div>
          `).join('');
        }

        // Render features
        if (featuresContainer) {
          featuresContainer.innerHTML = data.features.map(f => `
            <li class="flex items-center gap-2.5 text-sm text-neutral-300">
              <span class="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"></span>
              ${f}
            </li>
          `).join('');
        }

        if (contentCard) {
          contentCard.style.opacity = '1';
          contentCard.style.transform = 'translateY(0)';
          contentCard.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        }
      }, 150);
    });
  });
}

/* --------------------------------------------------------------------------
   6. Dynamic Pricing Calculator & Add-ons
   -------------------------------------------------------------------------- */
function initPricingCalculator() {
  const stayDurationToggle = document.querySelectorAll('.stay-toggle-btn');
  const priceCards = document.querySelectorAll('[data-base-price]');
  const wineAddon = document.getElementById('calc-addon-wine');
  const vinylAddon = document.getElementById('calc-addon-vinyl');
  const spaAddon = document.getElementById('calc-addon-spa');
  const guestsRange = document.getElementById('calc-guests-range');
  const guestsDisplay = document.getElementById('calc-guests-display');
  const totalDisplay = document.getElementById('calc-total-display');
  const breakdownDisplay = document.getElementById('calc-breakdown-display');

  let isWeekend = false;

  stayDurationToggle.forEach(btn => {
    btn.addEventListener('click', () => {
      stayDurationToggle.forEach(b => {
        b.classList.remove('bg-amber-500/20', 'text-amber-300', 'border-amber-500/40');
        b.classList.add('bg-neutral-900', 'text-neutral-400', 'border-white/10');
      });
      btn.classList.add('bg-amber-500/20', 'text-amber-300', 'border-amber-500/40');
      btn.classList.remove('bg-neutral-900', 'text-neutral-400', 'border-white/10');

      isWeekend = btn.dataset.period === 'weekend';
      updatePrices();
    });
  });

  function updatePrices() {
    priceCards.forEach(card => {
      const base = parseInt(card.dataset.basePrice, 10);
      const priceDisplay = card.querySelector('.price-value');
      const periodDisplay = card.querySelector('.price-period');

      if (!priceDisplay) return;

      if (isWeekend) {
        // 2-night bundle with 12% discount
        const weekendTotal = Math.round(base * 2 * 0.88);
        priceDisplay.textContent = `$${weekendTotal}`;
        if (periodDisplay) periodDisplay.textContent = 'for 2 nights (weekend bundle)';
      } else {
        priceDisplay.textContent = `$${base}`;
        if (periodDisplay) periodDisplay.textContent = 'per night';
      }
    });

    calculateCustomEstimate();
  }

  function calculateCustomEstimate() {
    if (!totalDisplay || !guestsRange) return;

    const guests = parseInt(guestsRange.value, 10);
    if (guestsDisplay) guestsDisplay.textContent = `${guests} ${guests === 1 ? 'Guest' : 'Guests'}`;

    // Base rate for the signature Gastronomic Stay
    let roomRate = isWeekend ? 695 : 395;
    let addonsTotal = 0;

    if (wineAddon && wineAddon.checked) addonsTotal += 65 * guests;
    if (vinylAddon && vinylAddon.checked) addonsTotal += 45;
    if (spaAddon && spaAddon.checked) addonsTotal += 90 * guests;

    const grandTotal = roomRate + addonsTotal;
    totalDisplay.textContent = `$${grandTotal}`;

    if (breakdownDisplay) {
      breakdownDisplay.textContent = `Includes 1 Suite (${isWeekend ? '2 Nights' : '1 Night'}), ${guests}x 7-Course Dining & Selected Experiences`;
    }
  }

  if (guestsRange) guestsRange.addEventListener('input', calculateCustomEstimate);
  [wineAddon, vinylAddon, spaAddon].forEach(cb => {
    if (cb) cb.addEventListener('change', calculateCustomEstimate);
  });

  updatePrices();
}

/* --------------------------------------------------------------------------
   7. Testimonials Slider
   -------------------------------------------------------------------------- */
function initTestimonialsSlider() {
  const cards = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  const dots = document.querySelectorAll('.testimonial-dot');

  if (!cards.length) return;

  let currentIndex = 0;
  let autoPlayTimer;

  function showSlide(index) {
    if (index < 0) index = cards.length - 1;
    if (index >= cards.length) index = 0;
    currentIndex = index;

    cards.forEach((card, i) => {
      if (i === currentIndex) {
        card.classList.remove('hidden', 'opacity-0');
        card.classList.add('block', 'opacity-100');
      } else {
        card.classList.add('hidden', 'opacity-0');
        card.classList.remove('block', 'opacity-100');
      }
    });

    dots.forEach((dot, i) => {
      if (i === currentIndex) {
        dot.classList.add('bg-amber-400', 'w-8');
        dot.classList.remove('bg-neutral-700', 'w-2.5');
      } else {
        dot.classList.remove('bg-amber-400', 'w-8');
        dot.classList.add('bg-neutral-700', 'w-2.5');
      }
    });
  }

  function startAutoPlay() {
    autoPlayTimer = setInterval(() => {
      showSlide(currentIndex + 1);
    }, 6500);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    startAutoPlay();
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      showSlide(currentIndex - 1);
      resetAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      showSlide(currentIndex + 1);
      resetAutoPlay();
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      showSlide(i);
      resetAutoPlay();
    });
  });

  showSlide(0);
  startAutoPlay();
}

/* --------------------------------------------------------------------------
   8. FAQ Accordion
   -------------------------------------------------------------------------- */
function initFAQAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const btn = item.querySelector('.faq-btn');
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('.faq-icon');

    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = answer.classList.contains('open');

      // Close all other items
      items.forEach(other => {
        const otherAnswer = other.querySelector('.faq-answer');
        const otherIcon = other.querySelector('.faq-icon');
        const otherBtn = other.querySelector('.faq-btn');
        if (otherAnswer && otherAnswer !== answer) {
          otherAnswer.classList.remove('open');
          otherAnswer.style.maxHeight = '0px';
          if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current
      if (isOpen) {
        answer.classList.remove('open');
        answer.style.maxHeight = '0px';
        if (icon) icon.style.transform = 'rotate(0deg)';
        btn.setAttribute('aria-expanded', 'false');
      } else {
        answer.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        if (icon) icon.style.transform = 'rotate(180deg)';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   9. Booking & Reservation Modal
   -------------------------------------------------------------------------- */
function initBookingModal() {
  const modal = document.getElementById('booking-modal');
  const openButtons = document.querySelectorAll('.open-booking-modal-btn');
  const closeBtn = document.getElementById('close-booking-modal');
  const form = document.getElementById('booking-form');
  const successState = document.getElementById('booking-success-state');

  if (!modal) return;

  function openModal(prefillType) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    if (prefillType) {
      const expSelect = document.getElementById('modal-experience-select');
      if (expSelect) expSelect.value = prefillType;
    }
  }

  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
    if (form && successState) {
      form.classList.remove('hidden');
      successState.classList.add('hidden');
    }
  }

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const expType = btn.dataset.experience || 'stay-and-dine';
      openModal(expType);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  // Close on outside click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Hero Quick Search triggers modal with prefill
  const heroSearchBtn = document.getElementById('hero-check-availability-btn');
  if (heroSearchBtn) {
    heroSearchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const heroExp = document.getElementById('hero-exp-select')?.value;
      const heroCheckin = document.getElementById('hero-checkin')?.value;
      const heroGuests = document.getElementById('hero-guests')?.value;

      openModal(heroExp);

      if (heroCheckin) {
        const modalCheckin = document.getElementById('modal-checkin');
        if (modalCheckin) modalCheckin.value = heroCheckin;
      }
      if (heroGuests) {
        const modalGuests = document.getElementById('modal-guests');
        if (modalGuests) modalGuests.value = heroGuests;
      }
    });
  }

  // Handle form submission
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span class="inline-block animate-spin mr-2">✦</span> Confirming Reservation...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        form.classList.add('hidden');
        if (successState) successState.classList.remove('hidden');
        showToast('Reservation Requested! Confirmation sent to your email.');
      }, 900);
    });
  }
}

/* --------------------------------------------------------------------------
   10. Menu Preview Drawer / Modal
   -------------------------------------------------------------------------- */
const menuItems = {
  tasting: [
    { name: 'Ember-Smoked Maitake Tartlet', desc: 'Fermented black garlic emulsion, crispy sunchoke, spruce oil', price: 'Tasting Course 1' },
    { name: 'Hokkaido Scallop Crudo', desc: 'Finger lime caviar, dashi gelée, compressed shiso leaf', price: 'Tasting Course 2' },
    { name: 'Koji-Dry-Aged Wagyu Strip', desc: 'Ember charred over binchotan, smoked bone marrow glaze, wild ramps', price: 'Tasting Course 5' },
    { name: 'Burnt Honey & Fig Miso Tart', desc: 'Smoked jersey milk gelato, bee pollen crisp, aged balsamic', price: 'Tasting Course 7' }
  ],
  cocktails: [
    { name: 'Hinoki & Smoke Negroni', desc: 'Japanese craft gin, smoked hinoki wood vermouth, bitter gentian, clear block ice', price: '$22' },
    { name: 'Yuzu Shiso Highball', desc: 'Suntory Toki whisky, clarified green apple, salted shiso, effervescent mineral water', price: '$20' },
    { name: 'Oaxaca Nightcap', desc: 'Wild mezcal, roasted cacao nibs, ancho chile liqueur, smoked black salt', price: '$24' },
    { name: 'Midnight Botanical (Zero-Proof)', desc: 'Distilled cedar, juniper berries, roasted genmaicha tea, grapefruit peel', price: '$16' }
  ],
  cellar: [
    { name: 'Domaine des Miroirs 2018', desc: 'Chardonnay, Jura, France — Biodynamic, electric acidity, saline mineral finish', price: '$145 btl' },
    { name: 'Gut Oggau "Theodora" 2022', desc: 'Grüner Veltliner / Welschriesling, Burgenland, Austria — Unfiltered vibrancy', price: '$19 / $88' },
    { name: 'Frank Cornelissen "Munjebel" 2021', desc: 'Nerello Mascalese, Mount Etna, Sicily — Volcanic smoke, blood orange', price: '$24 / $110' },
    { name: 'Bérêche & Fils Brut Réserve Champagne', desc: 'Montagne de Reims, France — Fine brioche, mineral chalk, low dosage', price: '$160 btl' }
  ]
};

function initMenuModal() {
  const modal = document.getElementById('menu-modal');
  const openButtons = document.querySelectorAll('.open-menu-modal-btn');
  const closeBtn = document.getElementById('close-menu-modal');
  const tabs = document.querySelectorAll('.menu-category-btn');
  const listContainer = document.getElementById('menu-items-list');

  if (!modal || !listContainer) return;

  function renderCategory(cat) {
    const items = menuItems[cat] || menuItems.tasting;
    listContainer.innerHTML = items.map(item => `
      <div class="p-4 rounded-xl bg-neutral-900/60 border border-white/5 hover:border-amber-500/30 transition-all flex items-start justify-between gap-4">
        <div>
          <h4 class="text-base font-semibold text-white">${item.name}</h4>
          <p class="text-sm text-neutral-400 mt-1 leading-relaxed">${item.desc}</p>
        </div>
        <span class="text-xs uppercase tracking-wider font-semibold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20 whitespace-nowrap">${item.price}</span>
      </div>
    `).join('');
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('bg-amber-500/20', 'text-amber-300', 'border-amber-500/40');
        t.classList.add('bg-neutral-800/80', 'text-neutral-400', 'border-white/5');
      });
      tab.classList.add('bg-amber-500/20', 'text-amber-300', 'border-amber-500/40');
      tab.classList.remove('bg-neutral-800/80', 'text-neutral-400', 'border-white/5');
      renderCategory(tab.dataset.category);
    });
  });

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
      renderCategory('tasting');
    });
  });

  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

/* --------------------------------------------------------------------------
   11. Ambient Web Audio Vinyl Player (Zero-dependency Synthesizer)
   -------------------------------------------------------------------------- */
function initAmbientAudio() {
  const toggleBtn = document.getElementById('ambient-sound-toggle');
  const eqVisualizer = document.getElementById('audio-eq');
  const soundLabel = document.getElementById('sound-label');

  if (!toggleBtn) return;

  let audioCtx = null;
  let isPlaying = false;
  let noiseNode = null;
  let synthInterval = null;
  let masterGain = null;

  function createAmbientEngine() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return false;

    audioCtx = new AudioContext();

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.28, audioCtx.currentTime + 1.5);
    masterGain.connect(audioCtx.destination);

    // 1. Vinyl Crackle Pink Noise Generator
    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      output[i] *= 0.02; // soft crackle level
      b6 = white * 0.115926;
    }

    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter crackle to mimic warm 33rpm vinyl
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1400;
    filter.Q.value = 1.2;

    whiteNoise.connect(filter);
    filter.connect(masterGain);
    whiteNoise.start();
    noiseNode = whiteNoise;

    // 2. Warm Ambient Rhodes Chord Sequence (Pentatonic Jazz Drone)
    const chordFrequencies = [
      [146.83, 220.00, 293.66, 369.99], // Dm9
      [130.81, 196.00, 261.63, 329.63], // Cmaj9
      [116.54, 174.61, 233.08, 293.66], // Bbmaj7
      [110.00, 164.81, 220.00, 277.18]  // A7sus
    ];

    let chordIdx = 0;

    function playChord() {
      if (!audioCtx || !isPlaying) return;
      const notes = chordFrequencies[chordIdx % chordFrequencies.length];
      chordIdx++;

      notes.forEach((freq) => {
        const osc = audioCtx.createOscillator();
        const noteGain = audioCtx.createGain();
        const lowpass = audioCtx.createBiquadFilter();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

        lowpass.type = 'lowpass';
        lowpass.frequency.setValueAtTime(450, audioCtx.currentTime);

        noteGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
        noteGain.gain.exponentialRampToValueAtTime(0.045, audioCtx.currentTime + 1.2);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 5.5);

        osc.connect(lowpass);
        lowpass.connect(noteGain);
        noteGain.connect(masterGain);

        osc.start();
        osc.stop(audioCtx.currentTime + 5.6);
      });
    }

    playChord();
    synthInterval = setInterval(playChord, 5200);
    return true;
  }

  function stopAmbientEngine() {
    if (synthInterval) clearInterval(synthInterval);
    if (masterGain && audioCtx) {
      masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.8);
      setTimeout(() => {
        if (noiseNode) {
          try { noiseNode.stop(); } catch(e){}
        }
        if (audioCtx) {
          audioCtx.close();
          audioCtx = null;
        }
      }, 900);
    }
  }

  toggleBtn.addEventListener('click', () => {
    if (!isPlaying) {
      const started = createAmbientEngine();
      if (started) {
        isPlaying = true;
        toggleBtn.classList.add('border-amber-400', 'bg-amber-500/20', 'text-amber-300');
        toggleBtn.classList.remove('border-white/10', 'bg-neutral-900/80', 'text-neutral-300');
        if (eqVisualizer) eqVisualizer.classList.remove('opacity-30', 'paused');
        if (soundLabel) soundLabel.textContent = 'Listening Lounge • Playing';
        showToast('Now Playing: Ambient Vinyl Lounge Soundscape');
      }
    } else {
      isPlaying = false;
      stopAmbientEngine();
      toggleBtn.classList.remove('border-amber-400', 'bg-amber-500/20', 'text-amber-300');
      toggleBtn.classList.add('border-white/10', 'bg-neutral-900/80', 'text-neutral-300');
      if (eqVisualizer) eqVisualizer.classList.add('opacity-30', 'paused');
      if (soundLabel) soundLabel.textContent = 'Vinyl Lounge Audio • Off';
    }
  });
}

/* --------------------------------------------------------------------------
   12. Newsletter Form
   -------------------------------------------------------------------------- */
function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if (input && input.value) {
      input.value = '';
      showToast('Welcome to The Alcove Dispatch. Check your inbox for our seasonal cellar guide.');
    }
  });
}

/* --------------------------------------------------------------------------
   13. Toast Notification Helper
   -------------------------------------------------------------------------- */
function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(15px)';
    toast.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    setTimeout(() => toast.remove(), 400);
  }, 4200);
}
