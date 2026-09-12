# The Bread Chapter — Premium Café Landing Page
### Project Plan & Phased Build Roadmap

**Scope note:** This plan covers the **public landing page only** (Discover → Explore → Desire → Order/Visit → Return). Login, customer accounts, loyalty, and reservations are documented in the reference file as Phase 3/4 of the larger system and are treated here as **future/out-of-scope**, with the landing page built to leave room for them later.

---

## 1. Brand & Theme System (derived from the menu card)

The menu card ("THE BREAD CHAPTER") sets the visual language the landing page must match. Every phase below inherits this system — no phase should introduce colors, fonts, or motifs outside it.

### 1.1 Identity
- **Name:** The Bread Chapter (TBC)
- **Logo mark:** Monogram (T/B/C interlaced) topped with a small crown, wrapped in a wheat sprig — signals bakery + café + premium/heritage positioning
- **Tagline direction:** heritage, artisanal, "slow down" café-bakery — not a generic coffee shop

### 1.2 Color Palette (extracted from menu card)
| Role | Color | Hex (approx) | Usage |
|---|---|---|---|
| Base / paper | Warm Ivory | `#F6F1E9` | Page background |
| Primary accent | Antique Gold | `#B08D45` | Headings, dividers, icons, borders, prices |
| Secondary accent | Deep Gold / Bronze | `#8A6A2F` | Hover states, emphasis text |
| Ink | Espresso / Near-black | `#2A2118` | Body text, footer background |
| Supporting | Soft Beige | `#E4D9C6` | Card backgrounds, section alternation |

*(These align with — and slightly refine — the "Recommended Palette" in the reference doc, Espresso Black / Warm Cream / Coffee Brown / Muted Gold / Soft Beige, to match the menu exactly.)*

### 1.3 Typography
- **Headings:** Elegant serif — Playfair Display or Cormorant Garamond (matches the menu's engraved serif caps + small-caps treatment)
- **Body:** Clean sans — Inter or DM Sans, generous letter-spacing for the small-caps/label style seen on the menu (e.g. section labels like "SIP SLOWLY")
- **Motifs to reuse:** ornate corner flourishes, thin gold rule dividers with a small diamond/quatrefoil center mark, all-caps tracked labels for section eyebrows

### 1.4 Design Mood
Minimal, cinematic, editorial, warm, heritage-premium — never "admin dashboard" or generic restaurant template (per reference doc §4).

---

## 2. Phased Build Plan

### **Phase 0 — Foundation & Design System Setup**
Goal: lock the system so every later phase is consistent.
- [ ] Set up project (Next.js + TypeScript + Tailwind CSS + Framer Motion, per reference doc §29)
- [ ] Configure Tailwind theme tokens: colors, font families, spacing, radii from §1 above
- [ ] Build the reusable style kit: buttons (primary gold outline / filled), section eyebrow label component, gold divider-with-mark component, corner-flourish SVG asset
- [ ] Import and optimize logo asset (SVG/transparent PNG)
- [ ] Set up image pipeline (WebP/AVIF, lazy loading, responsive `srcset`)
- [ ] Define grid/breakpoints: mobile-first, tablet, desktop

**Deliverable:** a working style-guide page showing type scale, colors, buttons, dividers, cards.

---

### **Phase 1 — Navigation & Hero**
- [ ] Sticky navbar: transparent over hero → blurred/solid on scroll; logo left, links center/right, prominent "Order Now" button; hamburger + cart icon on mobile
- [ ] Full-screen cinematic hero: real café/bakery photography (no stock), café name, short brand statement, location line ("Pune"), primary CTA "Explore Menu" + secondary CTA "Order Now"
- [ ] Load animation: logo fade-in → hero image slow zoom → text slide-up

**Deliverable:** navbar + hero fully responsive and animated.

---

### **Phase 2 — Signature Collection & Digital Menu (menu-card accurate)**
This is the highest-priority content phase — menu content must exactly mirror the uploaded menu card.
- [ ] **Signature Collection** section: 4–6 curated bestsellers as cards (image, name, short description, price, badge, Order button) — pull from "SIP SLOWLY" / "TBC SIGNATURE" standouts (e.g. Tiramisu Tonic, Mocha)
- [ ] **Digital Menu** (full HTML menu, not a PDF/image embed):
  - Category filters: All / Sip Slowly / Sip Fresh / Signature (matches actual card categories — adjust from doc's generic Coffee/Tea/Food list to the real menu's sections)
  - Product cards with name, description, price in ₹, and attribute badges (Signature, Bestseller, Seasonal) where applicable
  - Full item set transcribed from the menu card:
    - **Sip Slowly:** Espresso ₹196, Americano ₹236, Latte ₹276, Cappuccino ₹256, Mocha ₹296
    - **Sip Fresh:** Café Ginger Fizz ₹296, Espresso Tonique ₹280, Coke Espresso ₹350, Iced Americano ₹246, Honeyed Americano ₹276, Iced Latte ₹286
    - **The Bread Chapter Signature:** Tiramisu Tonic ₹335
  - Hover interaction: image zoom + highlight (per reference doc §24)
- [ ] "+ Add" button wired to a placeholder cart state (real ordering logic comes in the separate ordering-integration project phase, out of scope here)

**Deliverable:** fully populated, filterable, on-brand digital menu matching the source PDF 1:1.

---

### **Phase 3 — Story, Experience & Craft Sections**
- [ ] **Café Experience** ("More Than Coffee") — 4 feature tiles: Specialty Coffee, Work Friendly, Fresh Every Day, The Atmosphere
- [ ] **Our Story** — origin/mission narrative section with large image + pull-quote styling matching menu typography
- [ ] **Coffee/Ingredient Story** — "From Bean → Selected → Roasted → Brewed → Your Cup" process strip, optionally tied to The Bread Chapter's bakery angle (bread + coffee craft)

**Deliverable:** three emotionally-driven brand sections, gold-rule dividers between each.

---

### **Phase 4 — Gallery, Reviews, Events, Social**
- [ ] **Gallery**: editorial/masonry layout (Coffee / Food / Interior / People / Events categories), hover zoom + dark overlay + "Explore →"
- [ ] **Customer Reviews**: star rating, trust indicator (e.g. "4.8/5, 1,200+ Reviews"), 3–4 real testimonials (placeholder until client supplies genuine reviews — do not fabricate per reference doc §15)
- [ ] **Events** ("What's Happening"): card list (Live Acoustic Evening, Coffee Tasting, Sunday Brunch style), "View Events" CTA
- [ ] **Instagram/Social strip**: image grid + "Follow Us" CTA (placeholder grid until live feed is connected)

**Deliverable:** trust + engagement sections complete.

---

### **Phase 5 — Visit Us & Final CTA & Footer**
- [ ] **Visit Us**: embedded Google Map, full address, hours, phone, WhatsApp, parking/Wi-Fi notes, "Get Directions" CTA
- [ ] **Final CTA**: full-width image band, "Your Table Is Waiting" headline, Order Now + Visit Us buttons
- [ ] **Footer**: logo, tagline, nav links, social icons, address/hours/contact repeat, copyright, Privacy/Terms links

**Deliverable:** page fully complete top to bottom, matching the flow in reference doc §34.

---

### **Phase 6 — Responsiveness, Accessibility & Performance Pass**
- [ ] Mobile-first QA: single-column layout, large touch targets, sticky Order button, horizontal-scroll menu categories
- [ ] Tablet 2-column pass
- [ ] Accessibility: contrast check, keyboard nav, alt text on every image, semantic HTML/ARIA, visible focus states, reduced-motion support
- [ ] Performance: image compression/lazy-load audit, code splitting, Lighthouse pass (target 90+ mobile)

**Deliverable:** production-ready responsive, accessible, fast page.

---

### **Phase 7 — SEO & Launch Readiness**
- [ ] Meta title/description (e.g. "Premium Café in Pune | The Bread Chapter")
- [ ] Open Graph + Twitter card tags with hero image
- [ ] Structured data: LocalBusiness/Restaurant schema (name, address, hours, menu link, phone)
- [ ] Sitemap.xml + robots.txt
- [ ] Proper H1–H3 hierarchy across all sections
- [ ] Analytics/event tracking hooks for the metrics in reference doc §33 (Order Now clicks, menu scroll depth, directions clicks, WhatsApp clicks, gallery interaction)

**Deliverable:** page indexed-ready and instrumented for success metrics.

---

## 3. Explicitly Out of Scope (future phases, per reference doc §32)
- Cart / Checkout / Payment integration with the café's existing automation system
- Customer login, account, order history
- Loyalty points, rewards, offers
- Table reservations, push notifications, personalized recommendations

These are noted only so the landing page's markup/data structure (e.g. product IDs, cart button hooks) is built in a way that won't need to be reworked when those phases begin.

---

## 4. Section-to-Reference Traceability
Every section in this plan maps directly to the structure defined in the reference doc (§5, §34): Navbar → Hero → Signature Collection → Digital Menu → Experience → Our Story → Coffee Story → Gallery → Reviews → Events → Instagram → Visit Us → Final CTA → Footer. Loyalty/Membership (§17) is acknowledged but deferred, as it depends on the account system.

## 5. Tech Stack Summary
- **Frontend:** Next.js, React, TypeScript, Tailwind CSS, Framer Motion
- **Assets:** real café/bakery photography (no stock), SVG for logo/flourishes
- **Backend:** none required for landing page phase (static/CMS-driven content); future phases connect to the existing café management backend
