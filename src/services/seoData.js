/**
 * NORTHUP STUDIO — Centralized SEO & Social Metadata Registry
 * Single Source of Truth for Canonical URLs, Titles, Descriptions, and Structured Data
 */

export const BASE_PRODUCTION_URL =
  (typeof process !== 'undefined' && process.env?.VITE_SITE_URL) ||
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL) ||
  'https://northupstudio.vercel.app'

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
    title: 'Atelier Estates — Luxury Architectural Web Experience | Northup Studio',
    description:
      'Atelier Estates case study by Northup Studio. Editorial web design, private architectural advisory digital flagship, and high-conversion client intake.',
    ogImage: `${BASE_PRODUCTION_URL}/assets/atelier.jpg`,
    ogType: 'article',
    ogImageAlt: 'Atelier Estates Digital Experience by Northup Studio',
    projectName: 'Atelier Estates',
    category: 'Web Design & Development',
    caseStudyDate: '2026-10-31',
  },
  '/work/arulis-dental-clinic': {
    path: '/work/arulis-dental-clinic',
    canonical: `${BASE_PRODUCTION_URL}/work/arulis-dental-clinic`,
    title: 'Aurelis Dental Clinic — Aesthetic Practice Brand & Web Platform | Northup Studio',
    description:
      'Aurelis case study by Northup Studio. Brand identity, patient intake UI/UX, and editorial digital platform for high-end aesthetic dental healthcare in India and worldwide.',
    ogImage: `${BASE_PRODUCTION_URL}/assets/aurelis.jpg`,
    ogType: 'article',
    ogImageAlt: 'Aurelis Dental Clinic Brand Platform by Northup Studio',
    projectName: 'Aurelis Dental Clinic',
    category: 'Brand Identity & Web Development',
    caseStudyDate: '2026-10-30',
  },
  '/work/maison-de-sucre': {
    path: '/work/maison-de-sucre',
    canonical: `${BASE_PRODUCTION_URL}/work/maison-de-sucre`,
    title: 'Maison de Sucre — Artisan Cake Studio Web Platform | Northup Studio',
    description:
      'Maison de Sucre case study by Northup Studio. Parisian editorial aesthetics, artisanal cake showcase, and high-conversion direct-ordering platform design.',
    ogImage: `${BASE_PRODUCTION_URL}/assets/cake-studio.jpg`,
    ogType: 'article',
    ogImageAlt: 'Maison de Sucre Artisan Cake Studio by Northup Studio',
    projectName: 'Maison de Sucre',
    category: 'Web Design & Development',
    caseStudyDate: '2026-10-31',
  },
  '/work/aurex-performance-club': {
    path: '/work/aurex-performance-club',
    canonical: `${BASE_PRODUCTION_URL}/work/aurex-performance-club`,
    title: 'AUREX Performance Club — Kinetic Fitness Digital Storefront | Northup Studio',
    description:
      'AUREX case study by Northup Studio. Kinetic typography, brutalist dark aesthetics, and high-intensity digital storefront for athletic conditioning.',
    ogImage: `${BASE_PRODUCTION_URL}/assets/aurex.jpg`,
    ogType: 'article',
    ogImageAlt: 'AUREX Performance Club Digital Experience by Northup Studio',
    projectName: 'AUREX Performance Club',
    category: 'Kinetic Web Experience & Development',
    caseStudyDate: '2026-11-01',
  },
  '/work/drop-cult': {
    path: '/work/drop-cult',
    canonical: `${BASE_PRODUCTION_URL}/work/drop-cult`,
    title: 'Drop Cult — Streetwear Digital Storefront & Lookbook | Northup Studio',
    description:
      'Drop Cult case study by Northup Studio. Underground streetwear digital experience featuring limited edition drops, responsive lookbook, and bold typography.',
    ogImage: `${BASE_PRODUCTION_URL}/assets/drop-cult.jpg`,
    ogType: 'article',
    ogImageAlt: 'Drop Cult Digital Storefront & Lookbook by Northup Studio',
    projectName: 'Drop Cult',
    category: 'Streetwear Digital Storefront & Lookbook',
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

  // Case Study Schema (CreativeWork + Breadcrumbs)
  return {
    '@context': 'https://schema.org',
    '@graph': [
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
