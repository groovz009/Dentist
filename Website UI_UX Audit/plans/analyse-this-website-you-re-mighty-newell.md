# Homepage Redesign Plan — Casa Dental of Santa Ana

## Context
The existing site has critical conversion failures (no hero booking CTA, dual competing booking flows), navigation overload, no social proof, stale maintenance signals (Google+), and accessibility violations. This redesign fixes all P0/P1 audit findings and adds Testimonials, FAQ, Appointment Form, and richer trust sections.

---

## Design Stance

**Minimalist Premium** — One Medical / Forward Health aesthetic. Clean, warm, trustworthy. Not SaaS-modern blue/gray, not brutalist.

**Typography**
- Display: `DM Serif Display` — elegant serif for headings (premium yet human)
- Body: `Outfit` — clean, friendly, modern sans for all UI text

**Palette**
| Token | Value | Use |
|---|---|---|
| `--background` | `#FAF8F5` | Warm cream page ground |
| `--foreground` | `#1C1C1C` | Deep charcoal text |
| `--card` | `#FFFFFF` | Card surfaces |
| `--primary` | `#1A5C52` | Deep forest teal (trust, health) |
| `--primary-foreground` | `#FFFFFF` | Text on primary |
| `--secondary` | `#E8F0EE` | Soft sage surfaces |
| `--secondary-foreground` | `#1A5C52` | Text on sage |
| `--accent` | `#C8933A` | Warm amber — used sparingly for CTAs/highlights |
| `--accent-foreground` | `#1C1C1C` | Text on accent |
| `--muted` | `#F0EDE8` | Subdued surfaces |
| `--muted-foreground` | `#6B6B6B` | Labels, captions |
| `--border` | `rgba(26,92,82,0.12)` | Hairline structure |
| `--radius` | `0.5rem` | Slightly tighter than default |

---

## Sections (top → bottom)

### 1. Sticky Navigation
- Logo (text mark: "Casa Dental" in DM Serif Display)
- Simplified links: Home · Services · About · Patient Info · Contact
- Right side: `(714) 541-0837` phone link + **"Book Appointment"** primary CTA button
- Mobile: hamburger collapses to full-screen overlay menu
- Scrolled state: subtle shadow, slightly compressed

### 2. Hero — Split Composition
- Left: Serif display headline + sub-copy + two CTAs (Book Now / Call Us)
- Right: Full-bleed portrait of a smiling patient (Unsplash)
- Trust chips below headline: "★ 5-Star Rated · Aflac Accepted · Se Habla Español · Same-Day Emergency"
- No carousel — single bold statement

### 3. Trust Bar
Four stat cards in a horizontal row:
- 2,000+ Happy Patients
- 15+ Years Serving Santa Ana
- Aflac & Colonial Life Accepted (only dentist in area)
- 5-Star Google Rating

### 4. Services Grid
6 key services in a 3×2 grid, each with:
- Simple outline icon (lucide-react)
- Service name
- One-line description
- Arrow link to service detail (mocked)

Services: Dental Implants · Teeth Whitening · Invisalign · Emergency Care · Pediatric Dentistry · Veneers & Crowns

### 5. Why Choose Us — Three Differentiators
Asymmetric layout with a large photo on one side, three differentiator callouts on the other:
1. Only Santa Ana dentist accepting Aflac dental insurance
2. Multilingual team (English, Spanish)
3. Same-day emergency appointments available

### 6. Testimonials
Three patient review cards with:
- Star rating (5 stars)
- Quote text
- Patient first name + neighborhood
- Google/Healthgrades source badge
Background: warm sage (`--secondary`)

Patients: Maria G. (Santa Ana) · James T. (Tustin) · Rosa M. (Garden Grove)

### 7. Meet the Team
Brief intro paragraph + two team member cards with Unsplash photo, name, title, and a short bio line. CTA to full About page.

### 8. FAQ Accordion
8 questions, implemented with React `useState` toggle (no Radix dependency needed for this):
1. Do you accept my insurance?
2. Do you offer payment plans?
3. What should I expect at my first visit?
4. Do you see children?
5. Can I get a same-day emergency appointment?
6. How often should I come in for cleanings?
7. Do you offer teeth whitening?
8. Is sedation dentistry available?

### 9. Appointment Request Form
Single-column, clean form:
- Full Name
- Phone Number
- Email
- Preferred Service (select dropdown — 6 options)
- Preferred Date (date input)
- Message / Notes (optional textarea)
- **"Request My Appointment"** submit button (primary teal)
- No CAPTCHA — honeypot field only (hidden)
- Note: "We respond within 1 business hour"

### 10. Hours & Location
Two-column layout:
- Left: Office hours table (styled, with today highlighted), address, phone, SMS link
- Right: Static map image (Google Maps embed via Unsplash placeholder or iframe)

### 11. Footer
- Logo + tagline
- Four slim nav columns: Services · Patient Info · About · Legal
- Address + phone
- Social icons: Google Reviews · Yelp · YouTube (remove Google+)
- Language selector: EN · ES
- Copyright line

---

## Files to Modify

| File | Change |
|---|---|
| `src/styles/fonts.css` | Add Google Fonts import for DM Serif Display + Outfit |
| `src/styles/theme.css` | Update `:root` tokens to warm teal/cream palette above |
| `src/app/App.tsx` | Full homepage implementation (~500-700 lines) |

---

## Verification
- Scan all sections visually in the preview pane
- Confirm sticky nav hides/shows on scroll
- Confirm FAQ accordion opens/closes
- Confirm form inputs are focusable and labeled
- Confirm mobile breakpoint (~768px) collapses grid to single column
- Confirm no Google+ link present
- Confirm primary CTA ("Book Appointment") appears in hero and nav
