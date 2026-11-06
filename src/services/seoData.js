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
  '/services/creative-technology': {
    path: '/services/creative-technology',
    canonical: `${BASE_PRODUCTION_URL}/services/creative-technology`,
    title: 'Creative Technology Studio India | 3D WebGL & Motion Engineering | Northup Studio',
    description:
      'Independent creative technology studio in India. We engineer interactive 3D WebGL experiences, Three.js environments, kinetic motion architectures, and bespoke creative code for visionary brands.',
    ogImage: `${BASE_PRODUCTION_URL}/og-image.png`,
    ogType: 'website',
    ogImageAlt: 'Creative Technology & Interactive Web Engineering Studio India — Northup Studio',
    isService: true,
    serviceName: 'Creative Technology & Interactive Web Engineering in India',
    serviceType: 'Creative Technology & Interactive Web Engineering',
  },
  '/services/digital-experiences': {
    path: '/services/digital-experiences',
    canonical: `${BASE_PRODUCTION_URL}/services/digital-experiences`,
    title: 'Digital Experience Design Studio India | UI/UX & Digital Journeys | Northup Studio',
    description:
      'Independent digital experience design studio in India. We design end-to-end digital journeys, editorial UI/UX, and immersive interactive brand experiences for businesses across India.',
    ogImage: `${BASE_PRODUCTION_URL}/og-image.png`,
    ogType: 'website',
    ogImageAlt: 'Digital Experience Design & End-to-End Interface Studio India — Northup Studio',
    isService: true,
    serviceName: 'Digital Experiences & End-to-End Interface Design in India',
    serviceType: 'Digital Experience Design & Interface Engineering',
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

export const HOMEPAGE_FAQS = [
  {
    question: "Who owns the website, source code and brand assets after delivery?",
    answer: "Once the project is fully paid for, ownership of the agreed custom deliverables transfers to the client. We provide the source code, design files and relevant assets as outlined in the project agreement. Third-party tools, fonts and licensed assets remain subject to their respective licences."
  },
  {
    question: "How does your pricing and payment structure work?",
    answer: "Every project is scoped individually. We typically work with an upfront deposit to begin, milestone-based payments during development and a final payment before handover. The complete payment schedule is agreed upon before work starts."
  },
  {
    question: "How long does a typical project take?",
    answer: "Most website and brand identity projects take around 4–8 weeks, depending on scope, complexity, feedback and content availability. We establish a project timeline before starting."
  },
  {
    question: "How many revisions are included?",
    answer: "Each project includes agreed revision rounds at key design and development stages. Additional revisions or changes outside the approved scope can be quoted separately."
  },
  {
    question: "Will I be able to update and manage my website myself?",
    answer: "Yes. Where applicable, we can integrate a CMS or provide an appropriate admin interface so your team can manage content, images and other supported website information without editing code."
  },
  {
    question: "Who handles domain, hosting and ongoing maintenance?",
    answer: "We can help configure your domain, hosting and deployment. After launch, maintenance can be handled by your team or through a separate ongoing support arrangement with Northup Studio."
  },
  {
    question: "What happens if I need changes after the website goes live?",
    answer: "We offer post-launch support for agreed fixes and can discuss additional improvements, new features and ongoing development through a separate scope or maintenance plan."
  },
  {
    question: "Will my website be optimised for SEO, speed and mobile devices?",
    answer: "Yes. Our development process considers responsive layouts, technical SEO foundations, performance optimisation and accessibility. Search rankings and business results depend on several factors beyond website development, so we don't promise guaranteed rankings."
  },
  {
    question: "Can you work with my existing brand, website or business systems?",
    answer: "Absolutely. We can work with existing brand assets, websites, APIs and business tools. We'll first review your current setup and recommend whether to improve, integrate or rebuild specific parts."
  },
  {
    question: "What happens if the project scope changes after we begin?",
    answer: "We'll review the requested changes, explain their impact on cost and timeline, and get your approval before proceeding. No unexpected scope changes should be treated as automatically included."
  },
  {
    question: "Do you sign contracts or project agreements?",
    answer: "Yes. We define project scope, deliverables, timelines, payment milestones, revision terms and ownership arrangements in writing before work begins."
  },
  {
    question: "Do you provide support after project handover?",
    answer: "Yes. We provide a structured handover with the agreed files, access credentials and relevant documentation. Ongoing support and maintenance can be arranged separately."
  }
]

export const WEB_DESIGN_FAQS = [
  {
    question: "Do you collaborate with clients across India remotely?",
    answer: "Yes. Headquartered in Pune, Northup Studio operates as a remote design and engineering partner for businesses and founders across India—including Mumbai, Bengaluru, Delhi NCR, Hyderabad, Chennai, Kolkata, and tier-1/2 innovation hubs. Our structured process uses collaborative Figma files, milestone video reviews, private Vercel staging environments, and scheduled checkpoint calls, ensuring a frictionless design and development experience without geographical boundaries."
  },
  {
    question: "What frameworks and modern web technologies do you build with?",
    answer: "We engineer websites primarily with React 18, Next.js, and Vite, paired with modern Tailwind CSS for maintainable styling, Framer Motion for kinetic micro-interactions, Three.js for interactive WebGL 3D elements, and Lenis for smooth inertia scrolling. For serverless operations, lead storage, and transactional notifications, we integrate Supabase and Resend, deployed globally across Vercel’s Edge Network."
  },
  {
    question: "How long does a bespoke web design and development project take?",
    answer: "A typical custom studio engagement spans 3 to 6 weeks depending on project scope. A targeted conversion landing page typically takes 1 to 2 weeks, while a comprehensive multi-page digital platform with custom CMS integration and complex kinetic animations spans 4 to 6 weeks. We adhere strictly to scheduled milestone dates."
  },
  {
    question: "Can our internal team edit text, case studies, and imagery after launch?",
    answer: "Yes. Where requested, we integrate clean headless CMS architectures (such as Sanity, Strapi, or Supabase Content Tables) allowing non-technical marketing and operations teams to publish blog articles, edit project copy, and upload imagery without risking layout shifts or broken code."
  },
  {
    question: "How do you guarantee high performance and sub-second page loads?",
    answer: "We avoid bloated page builders and unnecessary third-party scripts. Every component is hand-coded with modern standards: responsive WebP image pipelines with explicit layout dimensions to prevent layout shifts (CLS), tree-shaken CSS, deferred JavaScript execution, and static pre-rendering (SSG) so pages load instantly from edge server caches."
  },
  {
    question: "Who owns the intellectual property and code upon project completion?",
    answer: "You do. Upon receipt of final payment, full intellectual property rights, source code repositories, design assets, and production deployment credentials transfer entirely to you. We do not enforce proprietary vendor lock-in or recurring platform licensing fees."
  },
  {
    question: "How do you approach Technical SEO during the build?",
    answer: "Technical SEO is baked into the codebase from the first commit: single clear H1 headings with logical H2/H3 nesting, semantic HTML5 tags (<nav>, <article>, <main>, <section>, <footer>), pre-rendered static HTML routes, Schema.org JSON-LD structured data, dynamic Open Graph social cards, XML sitemaps, and strict canonical tags."
  }
]

export const BRAND_IDENTITY_FAQS = [
  {
    question: "How does the remote branding process work for clients across India?",
    answer: "Headquartered in Pune, Northup Studio partners remotely with brands across India—from Mumbai, Bengaluru, and Delhi NCR to Hyderabad, Chennai, and tier-1/2 metros. We conduct discovery interviews, visual territory explorations, and real-world mockup reviews via collaborative digital workspaces and scheduled video sessions. Every vector asset, color specification, and brand guideline is delivered in full production-ready formats with complete commercial copyright assignment."
  },
  {
    question: "What is included in a complete Northup Studio brand identity engagement?",
    answer: "A full engagement delivers: Primary wordmark and logotype, secondary marks and responsive lockups, monograms and favicons, complete typographic pairing hierarchy, digital and print color systems with WCAG contrast specs, brand application mockups, social media avatar and banner kit, and a comprehensive 40+ page Master Brand Guidelines PDF."
  },
  {
    question: "How long does a brand identity project take from kickoff to delivery?",
    answer: "A comprehensive brand identity engagement typically spans 4 to 5 weeks. This allows sufficient time for rigorous research, multiple conceptual explorations, real-world mockup testing, refinement cycles, and asset production."
  },
  {
    question: "Do you design for both digital and print applications?",
    answer: "Yes. Every brand system we build is calibrated for dual fidelity: RGB and Hex values optimized for OLED displays and web platforms, alongside CMYK and Pantone matching codes for luxury print, architectural signage, and packaging."
  },
  {
    question: "How many initial visual concepts will we explore?",
    answer: "We present 2 to 3 thoroughly developed conceptual directions during Phase 2. Each direction represents a distinct strategic viewpoint and is demonstrated across real-world collateral (such as website heroes, stationery, mobile apps, and packaging) so you can evaluate the identity in practice."
  },
  {
    question: "Can Northup Studio design and build our website following the brand identity?",
    answer: "Yes. In fact, many of our most successful client engagements begin with brand identity and transition directly into digital engineering. Because we already understand the brand archetype and typographic rules intimately, the web design and development phase proceeds with exceptional speed and coherence."
  },
  {
    question: "Who owns the copyright and trademarks for the brand assets?",
    answer: "Upon completion and settlement of the final invoice, 100% full, exclusive, worldwide commercial copyright and trademark ownership rights transfer to your organization. We deliver all open vector source files (AI, EPS, SVG, PDF)."
  }
]

export const CREATIVE_TECHNOLOGY_FAQS = [
  {
    question: "What is the difference between web development and creative technology at Northup Studio?",
    answer: "Web development focuses on structural frontend engineering, responsive page layouts, CMS integration, and technical SEO. Creative technology sits at the intersection of creative art direction and engineering, introducing interactive 3D WebGL environments, custom Three.js shaders, GSAP kinetic motion choreographies, and hardware-accelerated visual experiments that transform standard websites into memorable interactive digital flagships."
  },
  {
    question: "Will 3D WebGL and kinetic motion slow down my website or harm Core Web Vitals?",
    answer: "No. We engineer all 3D assets and motion pipelines with strict performance budgets. We use low-draw-call geometry, compressed Draco GLTF/GLB models, lazy-loading with React Suspense, responsive texture sizing, and GPU-accelerated CSS transforms. By separating canvas rendering from the document layout flow, we maintain sub-second load times and zero layout shifts (CLS)."
  },
  {
    question: "What 3D and creative coding frameworks do you use?",
    answer: "Our creative engineering stack centers on Three.js and React Three Fiber (@react-three/fiber, @react-three/drei) for browser 3D graphics, paired with GSAP (GreenSock) and Framer Motion for kinetic animation timelines. We build with React 18, Vite 6, and Tailwind CSS, accompanied by Lenis for silky inertia scrolling."
  },
  {
    question: "Do your interactive 3D experiences work smoothly on mobile smartphones?",
    answer: "Yes. Every 3D scene and kinetic interaction is engineered with mobile touchscreens as a primary consideration. We optimize polycounts, reduce shader complexity on mobile GPUs, adapt camera focal distances for vertical screens, and replace mouse hover states with thumb-friendly tap and swipe gestures."
  },
  {
    question: "Can our internal marketing team update content on a creative technology website?",
    answer: "Yes. We decouple interactive 3D canvases and visual layers from editorial copy. Your team can update text, project case studies, and photography through headless CMS platforms (such as Sanity, Strapi, or Supabase Content Tables) without touching the underlying 3D code or shader logic."
  },
  {
    question: "Who owns the 3D models, shader code, and repository after completion?",
    answer: "You own 100% of the custom source code, 3D assets, shader pipelines, and production repositories upon final payment settlement. We deliver complete Git repositories, design files, and deployment credentials with zero recurring vendor licensing fees."
  }
]

export const DIGITAL_EXPERIENCES_FAQS = [
  {
    question: "How is Digital Experiences different from Web Design & Development at Northup Studio?",
    answer: "Web Design & Development focuses on building and coding high-performance websites with clean architecture and CMS capabilities. Digital Experiences takes a broader, journey-centric view: architecting end-to-end customer pathways, sensory brand translation across digital touchpoints, editorial narrative pacing, and ergonomic conversion flows that turn casual visitors into loyal clients."
  },
  {
    question: "How do you translate our physical brand atmosphere into a digital experience?",
    answer: "We analyze the tangible details that define your real-world presence—such as interior architecture, tactile materials, spatial lighting, and customer service tone. We then translate these physical characteristics into digital equivalents through calibrated color palettes, typography scale, purposeful motion transitions, and high-fidelity photography art direction."
  },
  {
    question: "How do you optimize digital experiences for mobile smartphone users?",
    answer: "Over 70% of digital brand interactions take place on mobile devices. We design with touch-first ergonomics: critical navigation controls and CTAs sit within comfortable thumb reach, typography scales fluidly without horizontal overflow, form inputs are streamlined for fast mobile entry, and pages load in under a second on cellular networks."
  },
  {
    question: "Can our digital experience connect with our existing booking or CRM tools?",
    answer: "Yes. We build modern, API-first frontend architectures that seamlessly integrate with your existing scheduling platforms, CRM systems, email marketing software, or serverless databases (such as Supabase, Resend, Calendly, or custom REST/GraphQL endpoints)."
  },
  {
    question: "How long does a full digital experience design and development engagement take?",
    answer: "A typical digital experience project spans 4 to 6 weeks from initial journey mapping to production launch. We work in structured milestone sprints with weekly video reviews and interactive staging previews, ensuring complete transparency and alignment throughout."
  },
  {
    question: "Do we receive full ownership of the design assets and codebase?",
    answer: "Yes. Upon project completion and final payment, your organization receives complete intellectual property ownership, open Figma design system files, Git source code repositories, and deployment configurations without any recurring studio licensing fees."
  }
]

function createFaqSchema(canonicalUrl, faqList) {
  return {
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: faqList.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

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
            'Creative Technology',
            'Digital Experiences',
            'UI/UX Design',
            'React Development',
            'Next.js Development',
            'Three.js',
            'WebGL',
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
        createFaqSchema(page.canonical, HOMEPAGE_FAQS),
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
        createFaqSchema(
          page.canonical,
          routeKey === '/services/web-design-development'
            ? WEB_DESIGN_FAQS
            : routeKey === '/services/brand-identity-design'
            ? BRAND_IDENTITY_FAQS
            : routeKey === '/services/creative-technology'
            ? CREATIVE_TECHNOLOGY_FAQS
            : DIGITAL_EXPERIENCES_FAQS
        ),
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
