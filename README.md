# ALCOVE & ASH — Kitchen, Listening Bar & Boutique Suites
### Premium, Minimalist Landing Page for a Gastro-Hotel & Listening Lounge

Designed with the aesthetic precision, generous whitespace, refined micro-borders, and subtle glassmorphism of leading modern tech brands (Stripe, Linear, Apple), tailored specifically for the 22–50 demographic seeking seamless culinary indulgence and restorative boutique living.

---

## 🌟 Key Features & Architecture

### 1. **Complete Landing Page Structure**
- **Sticky Glass Navbar:** Dynamic scroll-aware navigation with backdrop blur, quick-action reservation pill, mobile drawer, and a live ambient sound toggle.
- **High-Impact Hero Section:** Minimalist editorial typography (*Cormorant Garamond* & *Plus Jakarta Sans*), Michelin accolade badge, and a **Floating Reservation Engine** with pre-fill parameters.
- **Social Proof & Press Acclaim:** Featured endorsements from *Condé Nast Traveler*, *Architectural Digest*, *Wallpaper\**, and the *Michelin Guide*, alongside verified guest metric counters.
- **Four Pillars of Philosophy:** Explaining the *Stay-and-Dine* concept: Ancestral Wood-Fire, Analog Listening Bar, Zero-Friction Rest, and Sunrise Awakening.
- **Interactive Experience Showcase:** 4 switchable spaces (*The Hearth Restaurant*, *The Velvet Vault Bar*, *The Minimalist Suites*, and *The Rooftop Solarium*) with instant photo swap, hours, specs, and features.
- **The Stay & Dine Advantage:** Side-by-side comparison illustrating the pain points of fragmented nightlife (rushed turns, hailing surge-price cabs) vs. seamless elevator living.
- **Guest Chronicles (Testimonials):** Authentic, high-aesthetic review slider representing guests aged 24 to 48 (Design Director, Music Producer/Sommelier, Tech Founders).
- **Curated Residencies & Dynamic Price Calculator:**
  - 3 transparent tiers (*The Evening Epicurean*, *The Overnight Connoisseur*, *The Master Residency*).
  - Single-night vs. Weekend bundle switch (12% savings).
  - Live interactive residency calculator with guest count slider and real-time add-on recalculation (Biodynamic wine pairings, private vinyl masterclass, botanical spa ritual).
- **Interactive FAQ Accordion:** Fluid-transition expandable answers to common questions about reservations, dietary accommodations, hours, and parking/EV charging.
- **High-Conversion Call to Action:** Atmospheric dark-glass card highlighting limited 12-suite availability and direct-booking perks.
- **Comprehensive Editorial Footer:** Brand manifesto, hours of operation, newsletter subscription (*The Dispatch*), contact concierge, and social channels.

---

### 2. **Interactive Micro-Interactions & Ambient Motion**
- **Ambient Vinyl Lounge Synthesizer (Zero-Dependency Web Audio API):**
  - Generates authentic 33 RPM vinyl crackle (pink noise with bandpass filtering) and warm pentatonic Rhodes jazz chords directly in the browser without external audio files.
  - Interactive equalizer animation in the navbar button.
- **Interactive Reservation Drawer / Modal:**
  - Pre-populates selections made in the hero search bar.
  - Collects guest information, room tier, and musical/dietary preferences with validation and instant confirmation state.
- **Interactive Seasonal Menu Modal:**
  - Categorized browsing of Chef's Tasting Courses, Craft Vinyl Bar Cocktails, and Biodynamic Natural Wines.
- **Intersection Observer Scroll Reveals:**
  - Staggered entrances, smooth upward fades, and glowing card elevations on hover.
- **Toast Alert System:**
  - Dynamic user feedback for newsletter subscriptions and booking requests.

---

## 🚀 How to View the Landing Page

You can open the project directly in your browser:

1. **Direct file opening:** Double-click or open `index.html` in Chrome, Safari, Edge, or Firefox.
2. **Local HTTP Server (Optional):**
   ```bash
   # Using Python:
   python -m http.server 3000
   # Then open: http://localhost:3000
   ```
   Or using Node / VS Code Live Server:
   ```bash
   npx serve .
   ```

---

## 📂 File Structure

```text
├── index.html        # Semantic HTML5, accessible ARIA roles, Tailwind classes, and structure
├── styles.css        # Custom animations, glassmorphism, glowing ambient orbs, and slider styling
├── app.js            # Interactive state engine, Web Audio ambient synthesizer, calculator, and modals
└── README.md         # Documentation & feature overview
```
