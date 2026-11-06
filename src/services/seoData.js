/**
 * NORTHUP STUDIO — Centralized SEO & Social Metadata Registry
 * Single Source of Truth for Canonical URLs, Titles, Descriptions, and Structured Data
 */

export const BASE_PRODUCTION_URL =
  ((typeof process !== 'undefined' && process.env?.VITE_SITE_URL) ||
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL) ||
  'https://northupstudio.vercel.app').replace(/\/+$/, '')

export const SEO_PAGES = {
  '/': {
    path: '/',
    canonical: `${BASE_PRODUCTION_URL}/`,
    title: 'Northup Studio | Web Design Agency & Brand Identity Studio India',
    description:
      'Northup Studio is an independent creative web design, web development, and brand identity agency in India. We engineer bespoke websites, modern web apps, and strategic branding for businesses across India and worldwide.',
    ogImage: `${BASE_PRODUCTION_URL}/og-image.png`,
    ogType: 'website',
    ogImageAlt: 'Northup Studio — Web Design & Brand Identity Agency India',
  },
  '/work/atelier-estates': {
    path: '/work/atelier-estates',
    canonical: `${BASE_PRODUCTION_URL}/work/atelier-estates`,
    title: 'Atelier Estates — Luxury Real Estate Website Design & Architectural Branding | Northup Studio',
    description:
      'Explore the Atelier Estates case study by Northup Studio: bespoke luxury real estate website design, architectural monograph art direction, and private property advisory platform.',
    ogImage: `${BASE_PRODUCTION_URL}/assets/atelier.jpg`,
    ogType: 'article',
    ogImageAlt: 'Atelier Estates Luxury Real Estate Web Design by Northup Studio',
    projectName: 'Atelier Estates',
    category: 'Luxury Real Estate Website Design & Architectural Branding',
    primaryKeyword: 'Luxury real estate website design',
    secondaryKeywords: [
      'architectural branding',
      'private real estate advisory digital experience',
      'high-end property web development',
      'bespoke architectural portfolio design',
    ],
    keywords:
      'luxury real estate website design, architectural branding, private real estate advisory digital experience, high-end property web development, bespoke architectural portfolio design, editorial UI UX design',
    caseStudyDate: '2026-10-31',
  },
  '/work/arulis-dental-clinic': {
    path: '/work/arulis-dental-clinic',
    canonical: `${BASE_PRODUCTION_URL}/work/arulis-dental-clinic`,
    title: 'Arulis Dental Clinic — Dental Clinic Branding & Web Design | Northup Studio',
    description:
      'Case study of Arulis Dental Clinic by Northup Studio: comprehensive healthcare brand identity, tactile stationery design, and serene patient-first website development.',
    ogImage: `${BASE_PRODUCTION_URL}/assets/aurelis.jpg`,
    ogType: 'article',
    ogImageAlt: 'Arulis Dental Clinic Healthcare Brand Identity and Web Design by Northup Studio',
    projectName: 'Arulis Dental Clinic',
    category: 'Dental Clinic Branding & Website Design',
    primaryKeyword: 'Dental clinic branding and website design',
    secondaryKeywords: [
      'aesthetic dental practice web development',
      'healthcare brand identity design',
      'luxury dental clinic digital experience',
      'private medical practice UI UX',
    ],
    keywords:
      'dental clinic branding and website design, aesthetic dental practice web development, healthcare brand identity design, luxury dental clinic digital experience, private medical practice UI UX, clinic booking platform',
    caseStudyDate: '2026-10-30',
  },
  '/work/maison-de-sucre': {
    path: '/work/maison-de-sucre',
    canonical: `${BASE_PRODUCTION_URL}/work/maison-de-sucre`,
    title: 'Maison de Sucre — Artisan Bakery & Patisserie Website Design | Northup Studio',
    description:
      'Discover how Northup Studio designed and engineered the Maison de Sucre digital experience: Parisian pastry aesthetic, bespoke cake showcases, and direct order UX.',
    ogImage: `${BASE_PRODUCTION_URL}/assets/cake-studio.jpg`,
    ogType: 'article',
    ogImageAlt: 'Maison de Sucre Artisan Cake Studio Website Design by Northup Studio',
    projectName: 'Maison de Sucre',
    category: 'Artisan Bakery & Patisserie Website Design',
    primaryKeyword: 'Bakery and patisserie website design',
    secondaryKeywords: [
      'artisan cake studio branding',
      'editorial bakery digital experience',
      'boutique confectionery web design',
      'pastry shop ordering interface',
    ],
    keywords:
      'bakery and patisserie website design, artisan cake studio branding, editorial bakery digital experience, boutique confectionery web design, pastry shop ordering interface, gourmet cake portfolio',
    caseStudyDate: '2026-10-31',
  },
  '/work/aurex-performance-club': {
    path: '/work/aurex-performance-club',
    canonical: `${BASE_PRODUCTION_URL}/work/aurex-performance-club`,
    title: 'AUREX Performance Club — Gym & Athletic Fitness Website Design | Northup Studio',
    description:
      'Case study of AUREX Performance Club by Northup Studio: brutalist dark aesthetic, kinetic typography, and high-impact digital storefront for athletic conditioning.',
    ogImage: `${BASE_PRODUCTION_URL}/assets/aurex.jpg`,
    ogType: 'article',
    ogImageAlt: 'AUREX Performance Club Gym and Fitness Web Design by Northup Studio',
    projectName: 'AUREX Performance Club',
    category: 'Gym & Athletic Fitness Website Design',
    primaryKeyword: 'Gym and fitness website design',
    secondaryKeywords: [
      'athletic performance web development',
      'brutalist fitness branding',
      'high-intensity training studio digital experience',
      'kinetic typography gym web design',
    ],
    keywords:
      'gym and fitness website design, athletic performance web development, brutalist fitness branding, high-intensity training studio digital experience, kinetic typography gym web design, fitness club digital storefront',
    caseStudyDate: '2026-11-01',
  },
  '/work/drop-cult': {
    path: '/work/drop-cult',
    canonical: `${BASE_PRODUCTION_URL}/work/drop-cult`,
    title: 'Drop Cult — Streetwear Brand Website Design & Digital Lookbook | Northup Studio',
    description:
      'Inside Drop Cult by Northup Studio: underground streetwear digital storefront, editorial lookbook layout, and high-energy limited edition drop experience.',
    ogImage: `${BASE_PRODUCTION_URL}/assets/drop-cult.jpg`,
    ogType: 'article',
    ogImageAlt: 'Drop Cult Streetwear Brand Website Design and Lookbook by Northup Studio',
    projectName: 'Drop Cult',
    category: 'Streetwear Brand Website Design & Digital Lookbook',
    primaryKeyword: 'Streetwear brand website design',
    secondaryKeywords: [
      'underground fashion ecommerce UI UX',
      'streetwear lookbook web development',
      'limited edition drop digital experience',
      'apparel brand digital design',
    ],
    keywords:
      'streetwear brand website design, underground fashion ecommerce UI UX, streetwear lookbook web development, limited edition drop digital experience, apparel brand digital design, streetwear digital storefront',
    caseStudyDate: '2026-11-01',
  },
  '/services/web-design-development': {
    path: '/services/web-design-development',
    canonical: `${BASE_PRODUCTION_URL}/services/web-design-development`,
    title: 'Web Design Agency India | Custom Website Development | Northup Studio',
    description:
      'Premier web design and custom website development agency in India. We engineer bespoke React & Next.js websites, editorial UI/UX, and high-performance digital experiences for ambitious businesses across India.',
    ogImage: `${BASE_PRODUCTION_URL}/og-image.png`,
    ogType: 'website',
    ogImageAlt: 'Web Design & Website Development Agency India — Northup Studio',
    isService: true,
    serviceName: 'Custom Web Design & High-Performance Web Development in India',
    serviceType: 'Web Design Agency & Custom Web Development',
  },
  '/services/brand-identity-design': {
    path: '/services/brand-identity-design',
    canonical: `${BASE_PRODUCTION_URL}/services/brand-identity-design`,
    title: 'Brand Identity Design Agency India | Strategic Branding Studio | Northup Studio',
    description:
      'Strategic brand identity design agency in India. We craft distinctive logo systems, curated typography hierarchies, chromatic color systems, and comprehensive brand books for visionary brands across India.',
    ogImage: `${BASE_PRODUCTION_URL}/og-image.png`,
    ogType: 'website',
    ogImageAlt: 'Brand Identity Design Agency & Branding Studio India — Northup Studio',
    isService: true,
    serviceName: 'Strategic Brand Identity Design & Visual Systems in India',
    serviceType: 'Brand Identity Design & Creative Direction',
  },
  '/admin': {
    path: '/admin',
    canonical: `${BASE_PRODUCTION_URL}/admin`,
    title: 'Admin Console | Northup Studio',
    description: 'Internal administrative operations console for Northup Studio project leads.',
    ogImage: `${BASE_PRODUCTION_URL}/og-image.png`,
    ogType: 'website',
    noindex: true,
  },
}

/**
 * Generates JSON-LD structured data for a specific page.
 */
export function getPageJsonLd(routeKey) {
  const page = SEO_PAGES[routeKey] || SEO_PAGES['/']

  if (routeKey === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['Organization', 'ProfessionalService'],
          '@id': `${BASE_PRODUCTION_URL}/#organization`,
          name: 'Northup Studio',
          alternateName: 'Northup Design Studio',
          url: `${BASE_PRODUCTION_URL}/`,
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_PRODUCTION_URL}/assets/logo.png`,
          },
          image: `${BASE_PRODUCTION_URL}/og-image.png`,
          description:
            'Independent creative web design, web development, and brand identity studio serving businesses across India and worldwide.',
          email: 'northup4work@gmail.com',
          areaServed: [
            {
              '@type': 'Country',
              name: 'India',
            },
            {
              '@type': 'AdministrativeArea',
              name: 'Worldwide',
            },
          ],
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Pune',
            addressRegion: 'Maharashtra',
            addressCountry: 'IN',
          },
          founder: {
            '@type': 'Person',
            name: 'Tanay Deshmukh',
            jobTitle: 'Creative Director & Lead Designer',
          },
          knowsAbout: [
            'Web Design',
            'Web Development',
            'Brand Identity Design',
            'UI/UX Design',
            'React Development',
            'Next.js Development',
            'Technical SEO',
          ],
          sameAs: [
            'https://www.instagram.com/northup.studio/',
            'https://github.com/tanaydeshmukh7/northup.studio',
          ],
        },
        {
          '@type': 'WebSite',
          '@id': `${BASE_PRODUCTION_URL}/#website`,
          url: `${BASE_PRODUCTION_URL}/`,
          name: 'Northup Studio',
          description:
            'Web design, custom development, and brand identity design agency in India.',
          publisher: {
            '@id': `${BASE_PRODUCTION_URL}/#organization`,
          },
          inLanguage: 'en-US',
        },
      ],
    }
  }

  // Service Landing Pages Schema (Service + Breadcrumbs)
  if (page.isService) {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${page.canonical}#service`,
          name: page.serviceName,
          headline: page.title,
          description: page.description,
          url: page.canonical,
          provider: {
            '@type': ['Organization', 'ProfessionalService'],
            name: 'Northup Studio',
            url: `${BASE_PRODUCTION_URL}/`,
            logo: {
              '@type': 'ImageObject',
              url: `${BASE_PRODUCTION_URL}/assets/logo.png`,
            },
          },
          serviceType: page.serviceType,
          areaServed: [
            {
              '@type': 'Country',
              name: 'India',
            },
            {
              '@type': 'AdministrativeArea',
              name: 'Worldwide',
            },
          ],
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${page.canonical}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${BASE_PRODUCTION_URL}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Services',
              item: `${BASE_PRODUCTION_URL}/#services`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: page.serviceName,
              item: page.canonical,
            },
          ],
        },
      ],
    }
  }

  // Case Study Schema (WebPage + CreativeWork + BreadcrumbList)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${page.canonical}#webpage`,
        url: page.canonical,
        name: page.title,
        description: page.description,
        isPartOf: {
          '@id': `${BASE_PRODUCTION_URL}/#website`,
        },
        breadcrumb: {
          '@id': `${page.canonical}#breadcrumb`,
        },
        mainEntity: {
          '@id': `${page.canonical}#work`,
        },
      },
      {
        '@type': 'CreativeWork',
        '@id': `${page.canonical}#work`,
        name: page.projectName,
        headline: page.title,
        description: page.description,
        url: page.canonical,
        image: page.ogImage,
        datePublished: page.caseStudyDate || '2026-10-31',
        inLanguage: 'en-US',
        keywords: page.keywords,
        creator: {
          '@type': 'Organization',
          name: 'Northup Studio',
          url: `${BASE_PRODUCTION_URL}/`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Northup Studio',
          url: `${BASE_PRODUCTION_URL}/`,
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_PRODUCTION_URL}/assets/logo.png`,
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${page.canonical}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${BASE_PRODUCTION_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Work',
            item: `${BASE_PRODUCTION_URL}/#work`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: page.projectName,
            item: page.canonical,
          },
        ],
      },
    ],
  }
}
