# CLAUDE.md — Medwaste Solutions Website

## Project Overview

Build a professional, responsive website for **Medwaste Solutions** — a medical waste management company. The site should faithfully translate the brand identity from the provided poster into a full multi-section web experience.

---

## Brand Identity

### Company Name & Tagline
- **Name:** Medwaste Solutions
- **Tagline:** *Protecting health. Protecting people. Protecting our environment.*
- **Brand Promise Badge:** "Safe Today. Healthier Tomorrow."


### Typography
- **Headings:** Bold, uppercase or semi-uppercase sans-serif (e.g. `Inter`, `Montserrat`, or `Poppins`)
- **Body:** Clean sans-serif, readable at small sizes
- **Accent text:** Italic for taglines (e.g. the "Protecting health..." line)

### Logo
- Medical cross icon in teal with green leaf/plant details on top
- Use an SVG recreation or placeholder until a real asset is provided
- Always place logo top-left in the navbar

---

## Site Structure

### Pages / Sections (Single Page preferred)

1. **Hero / Header**
   - Full-width section with the logo, nav, and a strong headline
   - Headline: "We Are Open For Business!"
   - Subtext: "Medwaste Solutions is here to support healthcare facilities with safe, responsible and compliant medical waste management."
   - CTA button: "Sign Up Now" → scrolls to contact/CTA section
   - Optional: background image of a healthcare/lab setting (use a free stock photo or gradient)

2. **Trust Banner**
   - Full-width green bar
   - Text: "A trusted partner in protecting **health**, **people** and our **environment**." 🍃

3. **Our Services** (5 cards in a grid)
   | Icon | Title | Description |
   |---|---|---|
   | Shield + checkmark | Safe & Compliant | We follow national and international standards to ensure safe handling and disposal. |
   | Recycle arrows | Environmentally Responsible | Sustainable practices that protect our environment for a better tomorrow. |
   | Biohazard bin | Complete Waste Management | From collection and transport to treatment and final disposal – we handle it all. |
   | Person + checkmark | Trained & Professional | Our team is highly trained, equipped and committed to your safety. |
   | Truck + biohazard | Reliable & On-Time Service | Dependable collection schedules and timely service you can count on. |

4. **Call to Action (Sign Up)**
   - Dark green background section
   - Left side: "Sign Up Now!" with sub-text "Partner with Medwaste Solutions today for a cleaner, safer and healthier future."
   - Right side: "For hospitals, clinics, laboratories and all healthcare facilities."
   - CTA button: "Partner With Us"

5. **Contact Footer**
   - Phone numbers: `+211 927 252 571` / `+211 987 252 571`
   - Tagline: "Let's work together for a safer, healthier tomorrow."
   - Phone icon (green circle)
   - Optional: Social media links placeholders

---

## Tech Stack

- **Framework:** Next.js 14+ (App Router) with TypeScript
- **Styling:** Tailwind CSS
- **Icons:** `lucide-react` or inline SVGs
- **Animations:** Framer Motion (subtle scroll-in effects)
- **Fonts:** Google Fonts — `Poppins` (headings) + `Inter` (body)
- **Deployment-ready:** Static export or Vercel-ready

---

## File Structure

```
medwaste-solutions/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main single-page site
│   └── globals.css         # Tailwind base + custom CSS variables
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── TrustBanner.tsx
│   ├── Services.tsx
│   ├── CallToAction.tsx
│   └── Footer.tsx
├── public/
│   └── logo.svg            # Medwaste Solutions logo (recreate as SVG)
├── tailwind.config.ts      # Extended with brand colors
├── package.json
└── CLAUDE.md               # This file
```

---

## Tailwind Config Extensions

```ts
// tailwind.config.ts
theme: {
  extend: {
    colors: {
      brand: {
        teal:        '#0A5C52',
        green:       '#3AAA35',
        'green-light': '#6CC24A',
        bg:          '#F4FAF4',
      }
    },
    fontFamily: {
      heading: ['Poppins', 'sans-serif'],
      body:    ['Inter', 'sans-serif'],
    }
  }
}
```

---

## Component Guidelines

### Navbar
- Sticky on scroll
- Logo left, nav links right: Home, Services, About, Contact
- "Sign Up" button in brand green with white text
- Mobile: hamburger menu

### Hero Section
- Split layout on desktop: text left, medical image right
- Large bold headline with green highlighted word ("OPEN")
- Subtle background leaf/cross watermark
- Scroll-down indicator

### Services Cards
- 5 cards in a responsive grid (1 col mobile → 3 col tablet → 5 col desktop)
- Each card: icon in teal circle, bold title, short description
- Hover: subtle lift shadow effect

### CTA Section
- Dark green (`#0A5C52`) background
- Large white "SIGN UP NOW!" text
- Split layout with clipboard icon left, building icon right
- Prominent white or light-green button

### Footer
- White or very light background
- Phone icon in green circle
- Bold phone numbers
- Divider line and tagline

---

## Accessibility & SEO

- All images must have descriptive `alt` text
- Use semantic HTML: `<header>`, `<main>`, `<section>`, `<footer>`
- Color contrast must pass WCAG AA
- Meta tags: title, description, og:image
- Page title: "Medwaste Solutions | Safe Medical Waste Management"
- Meta description: "Medwaste Solutions provides safe, compliant, and environmentally responsible medical waste management for hospitals, clinics, and laboratories."

---

## Development Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

---

## Key Design Principles

1. **Trust-first** — The design must feel clean, clinical, and professional
2. **Green = life & safety** — Use green intentionally to reinforce environmental care
3. **Bold CTAs** — Every section should guide visitors toward signing up or calling
4. **Mobile-first** — Healthcare admin staff often browse on phones
5. **Fast & accessible** — Optimized images, semantic markup, keyboard navigable

---

## Do Not

- Do not use red or orange (associated with hazard/danger — opposite of the brand message)
- Do not use generic stock-photo doctor imagery that looks AI-generated
- Do not add features not present in this spec without confirmation
- Do not use `<form>` HTML tags — use controlled React components for any forms