import type {
  Service,
  CaseStudy,
  Testimonial,
  TeamMember,
  FAQ,
  HeroData,
  WPPost,
  SiteSettings,
} from "@/types";

const WP_API = process.env.WORDPRESS_API_URL;
const REVALIDATE = parseInt(process.env.REVALIDATE_TIME || "3600", 10);

async function wpFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T | null> {
  if (!WP_API) return null;

  try {
    const url = `${WP_API}/wp-json/wp/v2/${endpoint}`;
    const res = await fetch(url, {
      ...options,
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

async function wpCustomFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T | null> {
  if (!WP_API) return null;

  try {
    const url = `${WP_API}/wp-json/recentplus/v1/${endpoint}`;
    const res = await fetch(url, {
      ...options,
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}

export async function getServices(): Promise<Service[]> {
  const data = await wpFetch<WPPost[]>(
    "services?per_page=100&_embed"
  );
  if (data) {
    return data.map(mapService);
  }
  return fallbackServices;
}

export async function getService(slug: string): Promise<Service | null> {
  const data = await wpFetch<WPPost[]>(
    `services?slug=${slug}&_embed`
  );
  if (data && data.length > 0) return mapService(data[0]);
  return fallbackServices.find((s) => s.slug === slug) || null;
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  const data = await wpFetch<WPPost[]>(
    "case-studies?per_page=100&_embed"
  );
  if (data) {
    return data.map(mapCaseStudy);
  }
  return fallbackCaseStudies;
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  const data = await wpFetch<WPPost[]>(
    `case-studies?slug=${slug}&_embed`
  );
  if (data && data.length > 0) return mapCaseStudy(data[0]);
  return fallbackCaseStudies.find((c) => c.slug === slug) || null;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const data = await wpCustomFetch<Testimonial[]>("testimonials");
  if (data) return data;
  return fallbackTestimonials;
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  const data = await wpCustomFetch<TeamMember[]>("team");
  if (data) return data;
  return fallbackTeam;
}

export async function getFAQs(): Promise<FAQ[]> {
  const data = await wpCustomFetch<FAQ[]>("faqs");
  if (data) return data;
  return fallbackFAQs;
}

export async function getHeroData(): Promise<HeroData> {
  const data = await wpCustomFetch<HeroData>("hero");
  if (data) return data;
  return fallbackHero;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const data = await wpCustomFetch<SiteSettings>("settings");
  if (data) return data;
  return fallbackSettings;
}

export async function getBlogPosts(): Promise<WPPost[]> {
  const data = await wpFetch<WPPost[]>("posts?per_page=100&_embed");
  if (data) return data;
  return fallbackBlogPosts;
}

export async function getBlogPost(slug: string): Promise<WPPost | null> {
  const data = await wpFetch<WPPost[]>(`posts?slug=${slug}&_embed`);
  if (data && data.length > 0) return data[0];
  return fallbackBlogPosts.find((p) => p.slug === slug) || null;
}

export async function submitContactForm(
  formData: Record<string, string>
): Promise<{ success: boolean; message: string }> {
  if (!WP_API) {
    return { success: true, message: "Thank you! We'll be in touch soon." };
  }

  try {
    const res = await fetch(`${WP_API}/wp-json/recentplus/v1/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    return data;
  } catch {
    return { success: false, message: "Something went wrong. Please try again." };
  }
}

function mapService(post: WPPost): Service {
  const acf = post.acf || {};
  return {
    id: post.id,
    slug: post.slug,
    title: stripHtml(post.title.rendered),
    excerpt: stripHtml(post.excerpt.rendered),
    content: post.content.rendered,
    icon: (acf.icon as string) || undefined,
    features: (acf.features as string[]) || [],
    image: post._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
  };
}

function mapCaseStudy(post: WPPost): CaseStudy {
  const acf = post.acf || {};
  return {
    id: post.id,
    slug: post.slug,
    title: stripHtml(post.title.rendered),
    excerpt: stripHtml(post.excerpt.rendered),
    content: post.content.rendered,
    client: (acf.client as string) || undefined,
    industry: (acf.industry as string) || undefined,
    results: (acf.results as string[]) || [],
    services: (acf.services as string[]) || [],
    image: post._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
  };
}

// ─── Fallback Data (used when WordPress is not connected) ───

export const fallbackHero: HeroData = {
  title: "Websites, SEO, and Digital Systems Built for Growth",
  subtitle:
    "RecentPlus helps businesses build fast, SEO-ready, conversion-focused websites powered by modern frontend technology and a flexible WordPress backend.",
  ctaPrimary: { text: "Get a Free Website Audit", url: "/contact" },
  ctaSecondary: { text: "View Our Services", url: "/services" },
  badges: [
    "20+ Years Experience",
    "WordPress Expert",
    "SEO-Ready Websites",
    "Headless CMS",
    "Server & Migration Support",
  ],
};

export const fallbackSettings: SiteSettings = {
  siteName: "RecentPlus",
  tagline: "Websites, SEO & Digital Systems Built for Growth",
  email: "hello@recentplus.com",
  phone: "(555) 123-4567",
  address: "United States",
  socialLinks: {
    linkedin: "https://linkedin.com/company/recentplus",
    twitter: "https://twitter.com/recentplus",
    facebook: "https://facebook.com/recentplus",
  },
};

export const fallbackServices: Service[] = [
  {
    id: 1,
    slug: "website-design",
    title: "Website Design & Redesign",
    excerpt:
      "Conversion-focused website design that turns visitors into customers with modern layouts and strategic UX.",
    content: "",
    icon: "palette",
    features: [
      "Custom responsive design",
      "Conversion-optimized layouts",
      "Mobile-first approach",
      "Brand-aligned visuals",
      "UX strategy & wireframing",
    ],
  },
  {
    id: 2,
    slug: "wordpress-development",
    title: "WordPress Development",
    excerpt:
      "Expert WordPress development with custom themes, plugins, and ACF-powered flexible content.",
    content: "",
    icon: "code",
    features: [
      "Custom theme development",
      "Plugin development",
      "ACF Pro integration",
      "Elementor customization",
      "WooCommerce setup",
    ],
  },
  {
    id: 3,
    slug: "headless-wordpress",
    title: "Headless WordPress with Next.js",
    excerpt:
      "Modern headless architecture combining WordPress CMS flexibility with Next.js frontend performance.",
    content: "",
    icon: "layers",
    features: [
      "Next.js frontend",
      "WordPress REST/GraphQL API",
      "Static site generation",
      "Edge deployment ready",
      "Superior Core Web Vitals",
    ],
  },
  {
    id: 4,
    slug: "seo-technical-setup",
    title: "SEO Technical Setup",
    excerpt:
      "Complete technical SEO implementation including schema markup, sitemaps, and search console setup.",
    content: "",
    icon: "search",
    features: [
      "On-page SEO optimization",
      "Schema markup",
      "XML sitemap generation",
      "Google Search Console setup",
      "Core Web Vitals optimization",
    ],
  },
  {
    id: 5,
    slug: "local-seo",
    title: "Local SEO",
    excerpt:
      "Dominate local search results with Google Business Profile optimization and local citation management.",
    content: "",
    icon: "map-pin",
    features: [
      "Google Business Profile",
      "Local citation building",
      "Review management",
      "Local schema markup",
      "Geo-targeted content",
    ],
  },
  {
    id: 6,
    slug: "website-speed-optimization",
    title: "Website Speed Optimization",
    excerpt:
      "Dramatically improve page load times and Core Web Vitals scores for better rankings and conversions.",
    content: "",
    icon: "zap",
    features: [
      "Performance auditing",
      "Image optimization",
      "Caching configuration",
      "CDN setup",
      "Code minification",
    ],
  },
  {
    id: 7,
    slug: "website-maintenance",
    title: "Website Maintenance",
    excerpt:
      "Proactive website maintenance keeping your site secure, updated, and performing at its best.",
    content: "",
    icon: "shield",
    features: [
      "Security monitoring",
      "Plugin & theme updates",
      "Backup management",
      "Uptime monitoring",
      "Content updates",
    ],
  },
  {
    id: 8,
    slug: "website-migration",
    title: "Website Migration",
    excerpt:
      "Seamless website migrations with zero downtime, preserving SEO equity and data integrity.",
    content: "",
    icon: "arrow-right-left",
    features: [
      "Platform migrations",
      "Server transfers",
      "DNS management",
      "SEO preservation",
      "Data integrity checks",
    ],
  },
  {
    id: 9,
    slug: "crm-api-integration",
    title: "CRM & API Integration",
    excerpt:
      "Connect your website to CRM systems, marketing tools, and third-party APIs for automated workflows.",
    content: "",
    icon: "plug",
    features: [
      "CRM integration",
      "API development",
      "Webhook setup",
      "Form automation",
      "Data synchronization",
    ],
  },
  {
    id: 10,
    slug: "landing-page-development",
    title: "Landing Page Development",
    excerpt:
      "High-converting landing pages designed to capture leads and drive specific campaign goals.",
    content: "",
    icon: "layout",
    features: [
      "Campaign landing pages",
      "A/B testing ready",
      "Lead capture forms",
      "Conversion tracking",
      "Fast load times",
    ],
  },
  {
    id: 11,
    slug: "analytics-ga4-gsc-setup",
    title: "Analytics / GA4 / GSC Setup",
    excerpt:
      "Complete analytics implementation with GA4, Google Search Console, and conversion tracking.",
    content: "",
    icon: "bar-chart",
    features: [
      "GA4 configuration",
      "GSC verification",
      "Conversion tracking",
      "Custom dashboards",
      "Event tracking setup",
    ],
  },
  {
    id: 12,
    slug: "server-hosting-support",
    title: "Server & Hosting Support",
    excerpt:
      "Expert Linux server administration, cPanel/WHM management, and hosting optimization.",
    content: "",
    icon: "server",
    features: [
      "Linux server admin",
      "cPanel/WHM management",
      "SSL configuration",
      "Server optimization",
      "Security hardening",
    ],
  },
];

export const fallbackCaseStudies: CaseStudy[] = [
  {
    id: 1,
    slug: "ecommerce-migration-headless",
    title: "E-Commerce Platform Migration to Headless WordPress",
    excerpt:
      "Migrated a legacy Magento store to headless WordPress + Next.js, improving page speed by 78% and increasing conversions by 34%.",
    content: "",
    client: "Retail Brand",
    industry: "E-Commerce",
    results: ["78% faster page loads", "34% conversion increase", "95+ Lighthouse score"],
    services: ["Headless WordPress", "Website Migration", "SEO"],
  },
  {
    id: 2,
    slug: "local-seo-growth",
    title: "Local SEO Campaign — 300% Traffic Growth",
    excerpt:
      "Implemented comprehensive local SEO strategy resulting in 300% organic traffic growth and top-3 rankings for 15 target keywords.",
    content: "",
    client: "Service Business",
    industry: "Home Services",
    results: ["300% traffic growth", "Top 3 for 15 keywords", "45 new leads/month"],
    services: ["Local SEO", "Technical SEO", "Analytics"],
  },
  {
    id: 3,
    slug: "wordpress-redesign-conversion",
    title: "WordPress Redesign — 2x Lead Generation",
    excerpt:
      "Complete website redesign with conversion-focused UX, doubling lead generation within 90 days of launch.",
    content: "",
    client: "B2B SaaS Company",
    industry: "Technology",
    results: ["2x lead generation", "60% lower bounce rate", "40% longer session duration"],
    services: ["Website Design", "WordPress Development", "CRM Integration"],
  },
];

export const fallbackTestimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Marketing Director",
    company: "TechFlow Solutions",
    content:
      "RecentPlus transformed our outdated website into a modern, fast-loading platform. Our organic traffic doubled within six months, and the headless architecture gives us incredible flexibility.",
    rating: 5,
  },
  {
    id: 2,
    name: "James Rodriguez",
    role: "CEO",
    company: "Premier Home Services",
    content:
      "Alphy's expertise in WordPress and SEO is unmatched. He migrated our entire site without any downtime and our local rankings improved dramatically. Highly recommended.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Chen",
    role: "Operations Manager",
    company: "GrowthLab Agency",
    content:
      "The CRM integration and API work RecentPlus delivered streamlined our entire sales pipeline. Professional, responsive, and deeply technical — exactly what we needed.",
    rating: 5,
  },
];

export const fallbackTeam: TeamMember[] = [
  {
    id: 1,
    name: "Alphy",
    role: "Founder & Senior Web Developer",
    bio: "Senior Web Developer and Webmaster with 20+ years of experience in WordPress, Drupal, Magento, Laravel, PHP, MySQL, JavaScript, SCSS, Linux server administration, cPanel/WHM, SEO implementation, GA4/GSC setup, web migrations, CRM integrations, Elementor, ACF Pro, custom WordPress themes/plugins, and headless frontend development.",
    skills: [
      "WordPress",
      "Next.js",
      "SEO",
      "Laravel",
      "Linux Admin",
      "Headless CMS",
    ],
  },
];

export const fallbackFAQs: FAQ[] = [
  {
    id: 1,
    question: "What makes RecentPlus different from other web agencies?",
    answer:
      "RecentPlus combines 20+ years of deep technical expertise with modern frontend technology. We don't just build websites — we build conversion-focused digital systems with SEO baked in from day one. Our headless WordPress approach gives you the best of both worlds: easy content management and blazing-fast performance.",
  },
  {
    id: 2,
    question: "How long does a typical website project take?",
    answer:
      "Project timelines vary based on scope. A landing page can be ready in 1-2 weeks, while a full website redesign with headless architecture typically takes 4-8 weeks. We'll provide a detailed timeline during our discovery phase.",
  },
  {
    id: 3,
    question: "Do you offer ongoing website maintenance?",
    answer:
      "Yes! We offer comprehensive maintenance plans that include security monitoring, plugin updates, backups, performance optimization, and content updates. Keeping your site secure and fast is just as important as building it right.",
  },
  {
    id: 4,
    question: "What is headless WordPress and why should I care?",
    answer:
      "Headless WordPress separates your content management (WordPress backend) from your website frontend (Next.js). This means your editors still use familiar WordPress tools, while your visitors get a lightning-fast, modern website with superior SEO and Core Web Vitals scores.",
  },
  {
    id: 5,
    question: "Can you migrate my existing website?",
    answer:
      "Absolutely. We specialize in seamless website migrations — whether you're moving between platforms, servers, or architectures. We preserve your SEO equity, redirects, and data integrity throughout the process.",
  },
  {
    id: 6,
    question: "How much does a website project cost?",
    answer:
      "Every project is unique. We offer free website audits to assess your needs and provide transparent, detailed proposals. Contact us for a no-obligation consultation and quote tailored to your goals.",
  },
];

export const fallbackBlogPosts: WPPost[] = [
  {
    id: 1,
    slug: "why-headless-wordpress-is-the-future",
    title: { rendered: "Why Headless WordPress Is the Future of Web Development" },
    excerpt: {
      rendered:
        "Discover how headless WordPress architecture delivers superior performance, flexibility, and developer experience.",
    },
    content: {
      rendered:
        "<p>The web development landscape is evolving rapidly. Headless WordPress — combining the world's most popular CMS with modern JavaScript frameworks like Next.js — represents the next evolution of website architecture.</p><p>Traditional WordPress themes bundle presentation with content management, creating performance bottlenecks and limiting frontend flexibility. Headless architecture decouples these concerns, allowing developers to build blazing-fast frontends while content editors continue using familiar WordPress tools.</p><h2>Key Benefits</h2><ul><li><strong>Performance:</strong> Static generation and edge caching deliver sub-second load times</li><li><strong>Security:</strong> The WordPress admin is hidden from public-facing infrastructure</li><li><strong>Flexibility:</strong> Use any frontend framework while keeping WordPress as your CMS</li><li><strong>SEO:</strong> Server-side rendering and static generation provide excellent crawlability</li></ul><p>At RecentPlus, we've helped numerous clients migrate to headless WordPress, consistently achieving 90+ Lighthouse scores and significant improvements in Core Web Vitals.</p>",
    },
    date: "2025-06-15T10:00:00",
    modified: "2025-06-15T10:00:00",
    featured_media: 0,
  },
  {
    id: 2,
    slug: "technical-seo-checklist-2025",
    title: { rendered: "The Complete Technical SEO Checklist for 2025" },
    excerpt: {
      rendered:
        "A comprehensive technical SEO checklist covering everything from Core Web Vitals to schema markup.",
    },
    content: {
      rendered:
        "<p>Technical SEO forms the foundation of any successful organic search strategy. Without a solid technical foundation, even the best content won't rank effectively.</p><h2>Essential Technical SEO Elements</h2><ul><li>XML sitemap and robots.txt configuration</li><li>Schema markup (Organization, LocalBusiness, Service, FAQ)</li><li>Core Web Vitals optimization (LCP, FID, CLS)</li><li>Mobile-first responsive design</li><li>HTTPS and security headers</li><li>Canonical URL management</li><li>Internal linking structure</li><li>Image optimization and lazy loading</li></ul><p>RecentPlus implements all of these elements as standard practice in every website we build.</p>",
    },
    date: "2025-06-01T10:00:00",
    modified: "2025-06-01T10:00:00",
    featured_media: 0,
  },
  {
    id: 3,
    slug: "wordpress-speed-optimization-guide",
    title: { rendered: "WordPress Speed Optimization: A Developer's Guide" },
    excerpt: {
      rendered:
        "Practical techniques for dramatically improving WordPress site speed and Core Web Vitals scores.",
    },
    content: {
      rendered:
        "<p>Website speed directly impacts both search rankings and conversion rates. Studies show that a 1-second delay in page load time can reduce conversions by 7%.</p><h2>Optimization Strategies</h2><ul><li><strong>Caching:</strong> Implement object caching, page caching, and CDN distribution</li><li><strong>Images:</strong> Use WebP/AVIF formats, responsive images, and lazy loading</li><li><strong>Code:</strong> Minify CSS/JS, defer non-critical scripts, eliminate render-blocking resources</li><li><strong>Hosting:</strong> Choose performance-optimized hosting with adequate resources</li><li><strong>Database:</strong> Regular cleanup, query optimization, and proper indexing</li></ul><p>For maximum performance, consider migrating to a headless architecture where static generation eliminates most server-side processing.</p>",
    },
    date: "2025-05-20T10:00:00",
    modified: "2025-05-20T10:00:00",
    featured_media: 0,
  },
];

export const processSteps = [
  { step: 1, title: "Discover", description: "We audit your current site, analyze competitors, and identify growth opportunities." },
  { step: 2, title: "Strategy", description: "We develop a tailored plan covering design, development, SEO, and conversion goals." },
  { step: 3, title: "Design", description: "Conversion-focused designs that align with your brand and engage your audience." },
  { step: 4, title: "Development", description: "Clean, performant code built with modern technologies and best practices." },
  { step: 5, title: "SEO Setup", description: "Technical SEO, schema markup, analytics, and search console configuration." },
  { step: 6, title: "Launch", description: "Thorough testing, migration, and a smooth launch with monitoring in place." },
  { step: 7, title: "Support", description: "Ongoing maintenance, optimization, and strategic support for continued growth." },
];

export const techStack = [
  { name: "Next.js", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "WordPress", category: "CMS" },
  { name: "ACF Pro", category: "CMS" },
  { name: "GraphQL", category: "API" },
  { name: "PHP / Laravel", category: "Backend" },
  { name: "MySQL", category: "Database" },
  { name: "Linux / cPanel", category: "Infrastructure" },
  { name: "GA4 / GSC", category: "Analytics" },
  { name: "Vercel / AWS", category: "Deployment" },
];

export const whyChooseUs = [
  {
    title: "20+ Years of Experience",
    description: "Deep expertise across WordPress, Drupal, Magento, Laravel, and modern JavaScript frameworks.",
    icon: "award",
  },
  {
    title: "Conversion-Focused Approach",
    description: "Every design decision and line of code is optimized to turn visitors into customers.",
    icon: "target",
  },
  {
    title: "SEO Built In",
    description: "Technical SEO, schema markup, and analytics are integrated from day one — not bolted on later.",
    icon: "trending-up",
  },
  {
    title: "Modern Technology Stack",
    description: "Headless WordPress with Next.js delivers the best CMS experience with cutting-edge performance.",
    icon: "cpu",
  },
  {
    title: "Full-Stack Capability",
    description: "From server administration to frontend development — one expert team handles everything.",
    icon: "layers",
  },
  {
    title: "Transparent Process",
    description: "Clear communication, detailed proposals, and a proven 7-step process from discovery to support.",
    icon: "check-circle",
  },
];
