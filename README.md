# ☕ TBC — The Bread Chapter

> **"A chapter worth slowing down for."**  
> Premium artisan café & bakery landing page built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## ✦ About The Bread Chapter

**TBC — The Bread Chapter** is an artisanal café and bakery located on DP Road, Raagdari Society, Aundh, Pune. This web application delivers a luxury editorial experience reflecting the cafe's tranquil garden courtyard, specialty coffee craft, naturally leavened sourdough breads, and handcrafted pastries.

- 📍 **Location:** DP Rd, Raagdari Society, Harmony Society, Aundh, Pune, Maharashtra 411007
- 📞 **Contact:** +91 89510 59156
- 💬 **WhatsApp:** [+91 89510 59156](https://wa.me/918951059156)
- 📸 **Instagram:** [@tbc_aundh](https://www.instagram.com/tbc_aundh/)
- 🗺️ **Google Maps:** [Find Us on Google Maps](https://maps.app.goo.gl/SZxJR5dd9jXqSArw5)

---

## ✦ Key Features

- **Luxury Brand Aesthetics:** Warm espresso, muted gold, and rich ivory palette tailored for a high-end specialty café.
- **Curated Signature Showcase:** Interactive spotlight on signature brews (Tiramisu Tonic, handcrafted tulip latte art, cold brew with flaky croissants).
- **Categorized Digital Menu:** Dynamic filtering across *Sip Slowly*, *Sip Fresh*, *Specialty Signatures*, and artisanal bakery with price display.
- **Interactive Google Maps Embed:** Live location map with instant click-to-directions and Plus Code (`HR64+47 Pune`).
- **Verified Google Reviews:** Genuine guest ratings (4.6 ★) and local guide reviews linked directly to Google Maps.
- **Live Instagram Feed (@tbc_aundh):** Authentic photography grid highlighting fresh sourdough loaves, delicate piping, and evening garden patio seating.
- **Direct WhatsApp & Phone CTA:** Seamless 1-tap customer support, order inquiry, and table reservations.
- **SEO & Schema Markup:** Full `CafeOrCoffeeShop` JSON-LD schema, OpenGraph tags, semantic HTML5, and automated `sitemap.xml` & `robots.txt`.
- **Ultra-Smooth Interactions:** Tastefully orchestrated scroll reveal animations powered by Framer Motion.

---

## ✦ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 15](https://nextjs.org/) (App Router, Server & Client Components) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) with bespoke design tokens |
| **Motion** | [Framer Motion](https://www.framer.com/motion/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Typography** | Cormorant Garamond (Serif) + DM Sans (Sans-serif) |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## ✦ Project Structure

```text
TheBreadChapter/
├── app/
│   ├── globals.css          # Custom theme tokens & design system utilities
│   ├── layout.tsx           # SEO metadata, font definitions & JSON-LD schema
│   ├── page.tsx             # Homepage assembly
│   ├── robots.ts            # Dynamic robots.txt
│   └── sitemap.ts           # Dynamic sitemap.xml
├── components/
│   ├── CoffeeJourney.tsx    # Bean sourcing & roast narrative
│   ├── DigitalMenu.tsx      # Interactive categorized menu
│   ├── Experience.tsx       # Garden patio, work friendly & atmosphere features
│   ├── Footer.tsx           # Contact, location, hours & social profiles
│   ├── Gallery.tsx          # Authentic photo gallery with category filter
│   ├── Hero.tsx             # Hero section with brand monogram crest
│   ├── InstagramStrip.tsx   # @tbc_aundh photography grid & CTA
│   ├── Navbar.tsx           # Sticky luxury navigation with mobile drawer
│   ├── OurStory.tsx         # Aundh café origins & baking philosophy
│   ├── Reviews.tsx          # Google Maps verified reviews & rating badge
│   ├── SignatureCollection.tsx # Featured hero drinks & bakery pairings
│   ├── VisitUs.tsx          # Interactive Google Map, hours & contact cards
│   └── ui/
│       └── brand-elements.tsx # Reusable brand dividers, badges & flourishes
├── lib/
│   ├── analytics.ts         # Lightweight event analytics helper
│   └── menu-data.ts         # Structured café menu items & pricing
└── public/
    └── images/              # High-resolution café, coffee & bakery imagery
```

---

## ✦ Getting Started Locally

### Prerequisites
- Node.js 18.18+ (Node 20+ recommended)
- npm, yarn, or pnpm

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/TheBreadChapter.git
cd TheBreadChapter
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 4. Build for production
```bash
npm run build
npm run start
```

---

## ✦ Deploying to Vercel

The easiest way to deploy this Next.js app is using the **Vercel Platform**:

### Option A: Via GitHub & Vercel Dashboard (Recommended)

1. **Commit and Push your repository to GitHub:**
   ```bash
   git add .
   git commit -m "feat: complete TBC - The Bread Chapter website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/TheBreadChapter.git
   git push -u origin main
   ```

2. **Import into Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new).
   - Sign in with your GitHub account.
   - Select the `TheBreadChapter` repository.
   - Framework Preset will automatically detect **Next.js**.
   - Click **Deploy**.

Vercel will build and deploy the site in seconds with automatic SSL, global CDN edge caching, and preview environments for every push!

### Option B: Via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy directly from your terminal
vercel
```

Follow the interactive prompts to link your project and deploy.

---

## ✦ License

This project is proprietary and crafted for **TBC — The Bread Chapter**. All rights reserved.
