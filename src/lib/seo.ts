const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://recentplus.com";

export function getSiteUrl(): string {
  return SITE_URL;
}

export function buildMetadata({
  title,
  description,
  path = "",
  image,
  type = "website",
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: string;
}) {
  const url = `${SITE_URL}${path}`;
  const ogImage = image || `${SITE_URL}/og-default.png`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: "RecentPlus",
      images: [{ url: ogImage, width: 1200, height: 630 }],
      type,
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [ogImage],
    },
    alternates: {
      canonical: url,
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "RecentPlus",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description:
      "RecentPlus helps businesses build fast, SEO-ready, conversion-focused websites powered by modern frontend technology and a flexible WordPress backend.",
    email: "hello@recentplus.com",
    sameAs: [
      "https://linkedin.com/company/recentplus",
      "https://twitter.com/recentplus",
      "https://facebook.com/recentplus",
    ],
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "RecentPlus",
    url: SITE_URL,
    description:
      "Digital marketing and web development agency specializing in Traffic + Conversion, SEO, website design, paid ads, and technical web solutions.",
    email: "hello@recentplus.com",
    priceRange: "$$",
    areaServed: "Worldwide",
    serviceType: [
      "Website Design",
      "WordPress Development",
      "SEO Services",
      "Headless CMS Development",
      "CRM Integration",
      "Website Maintenance",
    ],
  };
}

export function serviceSchema(service: {
  title: string;
  description: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: `${SITE_URL}/services/${service.slug}`,
    provider: {
      "@type": "Organization",
      name: "RecentPlus",
      url: SITE_URL,
    },
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

export function articleSchema(article: {
  title: string;
  description: string;
  slug: string;
  date: string;
  modified: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: `${SITE_URL}/blog/${article.slug}`,
    datePublished: article.date,
    dateModified: article.modified,
    author: {
      "@type": "Person",
      name: "Alphy",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "RecentPlus",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
  };
}
