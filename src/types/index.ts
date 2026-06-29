export interface WPPost {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  modified: string;
  featured_media: number;
  acf?: Record<string, unknown>;
  yoast_head_json?: YoastSEO;
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url: string;
      alt_text: string;
    }>;
  };
}

export interface YoastSEO {
  title?: string;
  description?: string;
  og_title?: string;
  og_description?: string;
  og_image?: Array<{ url: string }>;
  canonical?: string;
}

export interface Service {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  icon?: string;
  features?: string[];
  image?: string;
}

export interface CaseStudy {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  client?: string;
  industry?: string;
  results?: string[];
  image?: string;
  services?: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating?: number;
  image?: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image?: string;
  skills?: string[];
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  category?: string;
}

export interface HeroData {
  title: string;
  subtitle: string;
  ctaPrimary: { text: string; url: string };
  ctaSecondary: { text: string; url: string };
  badges: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  website?: string;
  service: string;
  message: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
    instagram?: string;
  };
}
