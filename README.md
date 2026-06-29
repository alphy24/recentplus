# RecentPlus Agency Website

A premium digital marketing and web development agency website built with **Next.js 15** (App Router) and **headless WordPress** as the CMS backend.

**Live site:** [recentplus.com](https://recentplus.com)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion |
| CMS | WordPress (headless) + ACF Pro |
| API | WordPress REST API |
| SEO | Dynamic meta, Open Graph, JSON-LD schema, sitemap, robots.txt |
| Deployment | Vercel-ready |

## Pages

- **Home** — Hero, services overview, why choose us, process, case studies, tech stack, testimonials, CTA, contact form
- **About** — Founder profile (Alphy), mission, stats
- **Services** — All 12 services with detail pages
- **Portfolio** — Case studies with detail pages
- **Blog** — Blog listing and individual posts
- **Contact** — Contact form with spam protection

### Dedicated Service Routes

- `/website-design` → `/services/website-design`
- `/seo-services` → `/services/seo-technical-setup`
- `/wordpress-development` → `/services/wordpress-development`
- `/headless-wordpress` → `/services/headless-wordpress`
- `/crm-api-integration` → `/services/crm-api-integration`
- `/website-maintenance` → `/services/website-maintenance`

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- WordPress installation with ACF Pro (optional — site works with fallback data)

### Frontend Setup

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

| Variable | Description |
|----------|-------------|
| `WORDPRESS_API_URL` | WordPress site URL (e.g. `https://cms.recentplus.com`) |
| `NEXT_PUBLIC_SITE_URL` | Public site URL (e.g. `https://recentplus.com`) |
| `CONTACT_NOTIFICATION_EMAIL` | Email for contact form notifications |
| `REVALIDATE_TIME` | ISR revalidation interval in seconds (default: 3600) |

### WordPress Backend Setup

1. Install WordPress on your server
2. Install and activate **ACF Pro**
3. Copy `wordpress/recentplus-headless/` to `wp-content/plugins/`
4. Activate the **RecentPlus Headless CMS** plugin
5. Configure site settings under **RecentPlus** in the WordPress admin
6. Add content: Services, Case Studies, Testimonials, Team Members, FAQs
7. Set `WORDPRESS_API_URL` in `.env.local` to your WordPress URL

### Custom Post Types

| Post Type | Slug | REST Endpoint |
|-----------|------|---------------|
| Services | `services` | `/wp-json/wp/v2/services` |
| Case Studies | `case-studies` | `/wp-json/wp/v2/case-studies` |
| Testimonials | `testimonials` | `/wp-json/recentplus/v1/testimonials` |
| Team Members | `team-members` | `/wp-json/recentplus/v1/team` |
| FAQs | `faqs` | `/wp-json/recentplus/v1/faqs` |
| Contact Submissions | `contact-submissions` | Internal only |

### Custom REST Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/wp-json/recentplus/v1/hero` | GET | Hero section data |
| `/wp-json/recentplus/v1/settings` | GET | Site settings |
| `/wp-json/recentplus/v1/contact` | POST | Contact form submission |
| `/wp-json/recentplus/v1/testimonials` | GET | Testimonials list |
| `/wp-json/recentplus/v1/team` | GET | Team members |
| `/wp-json/recentplus/v1/faqs` | GET | FAQ list |

## Project Structure

```
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Homepage
│   │   ├── about/
│   │   ├── services/
│   │   ├── portfolio/
│   │   ├── blog/
│   │   ├── contact/
│   │   ├── api/contact/        # Contact form API route
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/             # Reusable UI components
│   ├── lib/                    # WordPress API client, SEO utilities
│   └── types/                  # TypeScript interfaces
├── wordpress/
│   └── recentplus-headless/    # WordPress plugin
└── public/                     # Static assets
```

## Components

| Component | Description |
|-----------|-------------|
| `Header` | Sticky navigation with mobile menu |
| `Footer` | Service links, contact info, social links |
| `Hero` | Homepage hero with CTAs and trust badges |
| `ServiceCard` | Service overview card with icon |
| `CaseStudyCard` | Portfolio card with results |
| `CTASection` | Conversion-focused call-to-action banner |
| `TestimonialSlider` | Client testimonial carousel |
| `FAQAccordion` | Expandable FAQ section |
| `ContactForm` | Form with honeypot spam protection |
| `ProcessSection` | 7-step process timeline |
| `TechStackSection` | Technology stack display |
| `WhyChooseSection` | Value proposition cards |
| `AnimateOnScroll` | Framer Motion scroll animations |

## SEO Features

- Dynamic meta titles and descriptions per page
- Open Graph and Twitter Card tags
- JSON-LD schema: Organization, LocalBusiness, Service, FAQ, Article, BreadcrumbList
- XML sitemap (`/sitemap.xml`)
- robots.txt (`/robots.txt`)
- SEO-friendly URLs
- Internal linking strategy
- Static page generation where possible

## Deployment

### Vercel (Recommended)

```bash
npm run build
```

Deploy to Vercel and set environment variables in the Vercel dashboard.

### WordPress

Deploy the WordPress plugin to your CMS server. Ensure CORS is configured for your frontend domain.

## License

Proprietary — RecentPlus © 2025
