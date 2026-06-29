# Recent Plus Agency Website — Master Build Prompt

Use this prompt with Cursor, Claude, or a development team to build the **Recent Plus** agency website at **https://recentplus.com/**.

---

## Copy-paste prompt (full)

```
Build a production-ready agency marketing website for Recent Plus (Recentplus Website Shop) at https://recentplus.com/.

## Goal
Create a high-converting digital agency website modeled on the structure, UX patterns, and conversion flow of https://www.ocseo.com/, but with Recent Plus branding, copy, and a custom color system of dark-orange, purple, and blue.

## Tech stack (required)
- **Frontend:** Next.js 14+ (App Router), TypeScript, Tailwind CSS, Framer Motion (subtle animations only)
- **Backend / CMS:** WordPress as headless CMS (REST API and/or WPGraphQL)
- **Hosting pattern:** Next.js on Vercel (or similar); WordPress on existing server at recentplus.com/wp or subdomain cms.recentplus.com
- **Forms:** Contact/lead forms POST to WordPress (Contact Form 7 + REST, or Gravity Forms webhook) OR Next.js API route that forwards to WordPress/email/CRM
- **SEO:** next/metadata, JSON-LD schema, sitemap.xml, robots.txt, Open Graph, Core Web Vitals optimized
- **Analytics:** Google Analytics 4 + optional Meta Pixel (config via env vars)

## Architecture
Use a headless WordPress + Next.js decoupled setup:

1. WordPress manages all editable content: pages, services, case studies, blog posts, team members, testimonials, FAQs, global settings (phone, email, social links, CTA text).
2. Next.js fetches content at build time (SSG) and revalidates on publish (ISR with `revalidate: 60` or on-demand revalidation webhook from WordPress).
3. Custom WordPress post types:
   - `service` — SEO, Web Design, WordPress Dev, PPC, etc.
   - `case_study` — client portfolio entries
   - `testimonial` — quotes with author, company, rating, platform
   - `team_member` — name, role, bio, photo
   - `faq` — question/answer, category
4. ACF (Advanced Custom Fields) or native block fields for structured data (hero stats, feature lists, pricing tiers, video URLs).
5. WordPress plugins (minimum): ACF Pro, Yoast SEO (or Rank Math), WPGraphQL (+ WPGraphQL for ACF) OR standard REST with custom endpoints, Redirection, caching plugin.
6. Preserve existing WordPress AI chatbot integration (Gemini) — expose via embed script in Next.js layout OR rebuild as React chat widget calling same WP AJAX endpoint.

## Brand: Recent Plus
**Business name:** Recent Plus (also styled as Recentplus)
**Domain:** https://recentplus.com/
**Positioning:** Full-service digital agency specializing in modern website design, WordPress development, SEO, and conversion-focused marketing for small to mid-size businesses.
**Tagline (draft):** "Modern websites. Measurable growth. Built to perform."
**Voice:** Confident, results-driven, transparent — similar conversion tone to OCSEO but friendlier and more boutique.
**Founder / principal:** [INSERT NAME] — [INSERT 1–2 sentence bio with years of experience]
**Location:** [INSERT CITY, COUNTRY]
**Phone:** [INSERT PHONE]
**Email:** [INSERT EMAIL]
**Primary CTA:** "Get a Free Website & SEO Analysis"
**Secondary CTA:** "View Our Work"

### Services to feature (align with OCSEO categories, customized for Recent Plus)
1. **Website Design & Development** — custom, mobile-first, conversion-optimized sites (not templates)
2. **WordPress Development** — headless and traditional WordPress builds, theme customization, plugin integration
3. **Search Engine Optimization (SEO)** — local, national, and e-commerce SEO
4. **AI SEO / GEO** — optimization for AI search answers and overviews
5. **Paid Advertising (PPC)** — Google Ads, Meta Ads management
6. **Reputation Management** — reviews, brand SERP protection
7. **Conversion Rate Optimization (CRO)** — landing pages, A/B testing, funnel optimization
8. **Digital Marketing Strategy** — full-funnel planning and reporting

## Design direction (OCSEO-inspired, Recent Plus colors)

### Reference site patterns to replicate (from ocseo.com)
Mirror these sections and UX behaviors — do NOT copy OCSEO copy or assets:

| Section | OCSEO behavior | Recent Plus adaptation |
|---------|----------------|------------------------|
| Top promo bar | Sticky announcement with link | "Get featured in AI search results — SEO Services" |
| Header | Logo + promo badge + phone + CTA button | Same 3-zone header layout |
| Main nav | Multi-level dropdowns (Services, Working With Us, Clients, Learn, About, Contact) | Same IA structure, Recent Plus labels |
| Hero | H1 + subcopy + bullet features + primary CTA + video + testimonial quote card | Two-column hero with embedded YouTube/Vimeo |
| Logo carousel | Swiper infinite scroll of client logos | Trusted-by strip with 8–12 client logos |
| Founder section | Left image + "From the Founder" personal letter | Principal/founder story with photo |
| Review badges | Grid of Google, Trustpilot, Yelp, etc. with star counts | Platform review summary cards |
| Featured testimonial | Large quote with headshot | One hero testimonial block |
| Service grid | 6 icon cards (Local SEO, Small Business, Ecommerce, etc.) | 6 service cards with Font Awesome-style icons |
| Client portal / software | Screenshot + "unfair advantage" copy | Recent Plus client dashboard or reporting preview |
| Industry mastery | Horizontal swiper of industry categories | Slider: Legal, Medical, E-commerce, SaaS, Real Estate, etc. |
| Content + video block | Long-form SEO copy with embedded video | Educational content section |
| Differentiators | 6-icon grid (Expertise, Ethos, Services, Software, Process, Relationships) | "The Recent Plus Difference" 6-pillar grid |
| Alternating image/text | 3 rows, image left/right alternating | Proof of work, easy billing, results focus |
| Lead form CTA | Full-width background image + form + benefit bullets | "Free strategy" form section |
| FAQ accordion | Expandable questions | 5–8 FAQs |
| Tabbed services | Tabs: SEO, PPC, Social, Web Design, ROI, CRO | Interactive service tabs with illustrations |
| Certifications | Logo grid of Google/partner badges | Certification and partner logos |
| Footer | Awards image, links, contact, social | Multi-column footer with awards strip |

### Color system (dark-orange + purple + blue)
Build a cohesive dark-first theme with vibrant accents:

```css
/* Primary palette */
--color-dark-orange: #D35400;      /* Primary CTA, highlights, active states */
--color-dark-orange-deep: #A84300; /* Hover, darker accents */
--color-purple: #7C3AED;           /* Secondary accent, gradients, badges */
--color-purple-deep: #5B21B6;      /* Headings on light sections, links */
--color-blue: #2563EB;             /* Tertiary accent, trust elements, links */
--color-blue-deep: #1E40AF;        /* Footer, dark section backgrounds */

/* Neutrals */
--color-bg-dark: #0F172A;          /* Slate-900 — main dark background */
--color-bg-card: #1E293B;          /* Slate-800 — cards on dark */
--color-bg-light: #F8FAFC;         /* Light section alternate */
--color-text-primary: #F1F5F9;
--color-text-muted: #94A3B8;
--color-text-dark: #0F172A;

/* Gradients (use on hero, CTA bands, buttons) */
--gradient-hero: linear-gradient(135deg, #A84300 0%, #7C3AED 50%, #2563EB 100%);
--gradient-cta: linear-gradient(90deg, #D35400, #7C3AED);
--gradient-subtle: linear-gradient(180deg, #0F172A 0%, #1E293B 100%);
```

**Typography:**
- Headings: `Plus Jakarta Sans` or `DM Sans` (bold, modern — OCSEO uses Open Sans; differentiate)
- Body: `Inter`
- Scale: Hero H1 clamp(2.5rem, 5vw, 3.75rem); section titles 2rem–2.5rem

**UI components:**
- Rounded buttons (8px radius), primary = dark-orange fill, secondary = purple outline
- Cards with subtle border `border-white/10` on dark backgrounds
- Section alternation: dark → light → dark for visual rhythm (like OCSEO)
- Sticky header with shrink on scroll
- Mobile: hamburger nav with full-screen overlay menu

## Pages to build

### Phase 1 (MVP — launch)
1. **Home** (`/`) — all sections listed above
2. **Services hub** (`/services`) — overview + links to individual services
3. **Service detail** (`/services/[slug]`) — template for each service (hero, benefits, process, pricing CTA, FAQ)
4. **About** (`/about`) — team, mission, founder story, stats
5. **Portfolio / Clients** (`/work`) — case studies grid + featured clients
6. **Contact** (`/contact`) — form, map, phone, hours
7. **Blog** (`/blog`) + **Blog post** (`/blog/[slug]`) — WordPress posts

### Phase 2
8. **Working With Us** (`/process`) — onboarding, reporting, billing, communication
9. **Pricing / Packages** (`/pricing`) — tier cards (modeled on OCSEO SEO packages page)
10. **FAQ** (`/faq`) — full FAQ page
11. **Privacy Policy** + **Terms** — legal pages from WordPress

## WordPress content model

### Global options (ACF Options Page)
- `site_phone`, `site_email`, `site_address`
- `header_cta_text`, `header_cta_url`
- `promo_bar_text`, `promo_bar_link`
- `hero_video_url`, `hero_headline`, `hero_subheadline`
- `social_facebook`, `social_instagram`, `social_linkedin`, `social_twitter`
- `google_analytics_id`, `meta_pixel_id`
- `footer_awards_image`

### Sample homepage stats (customize with real numbers)
- `150+` websites delivered
- `10+` industries served
- `98%` client satisfaction
- `24/7` support availability

## Next.js project structure

```
recentplus-frontend/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # Home
│   ├── services/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── about/page.tsx
│   ├── work/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── contact/page.tsx
│   └── api/
│       ├── contact/route.ts
│       └── revalidate/route.ts     # WP webhook
├── components/
│   ├── layout/Header.tsx, Footer.tsx, PromoBar.tsx
│   ├── home/Hero.tsx, ClientLogos.tsx, ServiceGrid.tsx, ...
│   ├── ui/Button.tsx, Card.tsx, Accordion.tsx
│   └── forms/ContactForm.tsx
├── lib/
│   ├── wordpress.ts                # fetch helpers
│   ├── types.ts
│   └── constants.ts
└── styles/globals.css
```

## WordPress API integration

```typescript
// lib/wordpress.ts — example pattern
const WP_API = process.env.WORDPRESS_API_URL; // https://cms.recentplus.com/wp-json

export async function getPageBySlug(slug: string) {
  const res = await fetch(`${WP_API}/wp/v2/pages?slug=${slug}`, {
    next: { revalidate: 60, tags: [`page-${slug}`] },
  });
  return res.json();
}

export async function getServices() {
  const res = await fetch(`${WP_API}/wp/v2/service?per_page=100`, {
    next: { revalidate: 60, tags: ['services'] },
  });
  return res.json();
}
```

Enable CORS on WordPress for the Next.js domain. Use application passwords or JWT for authenticated endpoints.

## Performance & SEO requirements
- Lighthouse: 90+ Performance, 100 Accessibility, 100 SEO, 100 Best Practices
- Images: next/image, WebP/AVIF, explicit width/height
- Fonts: next/font with `display: swap`
- Lazy load below-fold sections and videos
- Schema.org: `Organization`, `LocalBusiness`, `WebSite`, `FAQPage`, `Service`
- Canonical URLs, meta descriptions per page from WordPress Yoast fields

## Accessibility
- WCAG 2.1 AA compliance
- Keyboard-navigable menus and FAQ accordions
- Skip-to-content link
- Proper heading hierarchy (one H1 per page)
- Alt text on all images from WordPress media

## Deliverables
1. Next.js frontend repo with all Phase 1 pages
2. WordPress theme/functions.php with custom post types, REST fields, revalidation webhook
3. `.env.example` with all required variables
4. README with local dev setup, deployment steps, and WordPress configuration guide
5. Seed content in WordPress matching Recent Plus (replace all current Twenty Twenty-Four placeholder "Études" demo content)
6. Responsive design: mobile-first, tested at 375px, 768px, 1024px, 1440px

## Content migration note
The current site at https://recentplus.com/ runs WordPress 7.0 with placeholder theme content ("Études" demo). Replace entirely with Recent Plus agency content. Preserve:
- Domain and hosting
- Gemini AI chatbot (optional enhancement)
- WordPress as the content authority

## Do NOT
- Copy OCSEO text, images, client logos, or proprietary assets
- Use generic template agency copy
- Build a single-page-only site (OCSEO is multi-section homepage + deep inner pages)
- Hardcode content in Next.js components (all marketing copy from WordPress)

## Acceptance criteria
- [ ] Homepage visually and structurally mirrors OCSEO conversion flow with Recent Plus branding
- [ ] Dark-orange, purple, and blue palette applied consistently across all components
- [ ] All Phase 1 pages render from WordPress content
- [ ] Contact form submits successfully and sends notification email
- [ ] Blog posts publish from WordPress and appear on frontend within 60 seconds (ISR)
- [ ] Mobile navigation works with all dropdown items accessible
- [ ] Site passes Lighthouse 90+ and validates schema markup
```

---

## Quick-start variant (shorter prompt)

If you need a condensed version for a single agent session:

```
Build Recent Plus agency site (recentplus.com) using Next.js 14 App Router + headless WordPress.

Model UX/sections after https://www.ocseo.com/ (hero + video + logo carousel + founder letter + review badges + 6 service cards + testimonial + differentiators + alternating content blocks + lead form + FAQ + service tabs + certifications + footer).

Colors: dark-orange (#D35400), purple (#7C3AED), blue (#2563EB) on dark slate backgrounds.

Agency: Recent Plus — web design, WordPress dev, SEO, PPC, CRO for SMBs.

WordPress = CMS (custom post types: services, case studies, testimonials, team, FAQ). Next.js = frontend with ISR.

Deliver Phase 1: Home, Services, About, Work, Blog, Contact. Lighthouse 90+. No OCSEO copy/assets.
```

---

## Profile fields to fill before building

Replace these placeholders in the prompt with your real details:

| Field | Your value |
|-------|------------|
| Founder name | _____________ |
| Years of experience | _____________ |
| City / country | _____________ |
| Phone | _____________ |
| Email | _____________ |
| Client count stat | _____________ |
| Industries served | _____________ |
| YouTube intro video URL | _____________ |
| Top 3 client logos | _____________ |
| Google Business / review links | _____________ |

---

## Suggested WordPress setup path

1. Install WordPress at `cms.recentplus.com` (or keep at `recentplus.com` and point Next.js to `www.recentplus.com`)
2. Install ACF Pro, Yoast SEO, WPGraphQL (optional)
3. Create custom post types and ACF field groups
4. Enter all Recent Plus content; delete Études demo content
5. Scaffold Next.js app; connect to WP REST API
6. Deploy Next.js to Vercel; configure `recentplus.com` DNS
7. Set up on-demand revalidation webhook on post publish
8. QA, Lighthouse audit, launch
