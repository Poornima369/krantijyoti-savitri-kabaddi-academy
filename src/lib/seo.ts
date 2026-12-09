import type { AcademyDatabase, Language } from '../types/academy.ts';

export interface RouteSeoMeta {
  title: string;
  description: string;
  image: string;
  robots: string;
  ogType: 'website' | 'article';
  normalizedPath: string;
  lang: Language;
  jsonLd: Record<string, unknown>;
  breadcrumbs: Array<{ name: string; path: string }>;
}

export function normalizePublicRoute(pathname: string): { lang: Language; routePath: string } {
  const clean = (pathname || '/').split('?')[0].split('#')[0];
  if (clean === '/academy-dashboard' || clean === '/academy-dashboard/') {
    return { lang: 'en', routePath: '/academy-dashboard' };
  }
  if (
    clean === '/editor-portal' ||
    clean === '/editor-portal/' ||
    clean === '/editor-dashboard' ||
    clean === '/editor-dashboard/'
  ) {
    return { lang: 'en', routePath: '/editor-portal' };
  }
  if (clean === '/mr' || clean === '/mr/') {
    return { lang: 'mr', routePath: '/' };
  }
  if (clean.startsWith('/mr/')) {
    return { lang: 'mr', routePath: clean.slice(3).replace(/\/+$/, '') || '/' };
  }
  return { lang: 'en', routePath: clean.replace(/\/+$/, '') || '/' };
}

function buildOrgNode(db: AcademyDatabase, origin: string) {
  const s = db.settings;
  return {
    '@type': ['SportsOrganization', 'EducationalOrganization', 'LocalBusiness'],
    '@id': `${origin}/#organization`,
    name: s.academyName.en,
    alternateName: s.academyName.mr,
    url: origin,
    logo: `${origin}/assets/aistudio/file_00000000c154821195d060a8520a38cc_42696599.png`,
    image: `${origin}${s.directorPhotoUrl.startsWith('/') ? s.directorPhotoUrl : '/assets/aistudio/file_000000003f8482118d0011da18312bc2_20f24762.png'}`,
    sport: 'Kabaddi',
    priceRange: 'Free Coaching (Charitable Trust)',
    areaServed: ['Pune', 'Manjri Budruk', 'Haveli', 'Maharashtra', 'India'],
    parentOrganization: {
      '@type': 'NGO',
      name: s.trustName.en,
    },
    founder: {
      '@type': 'Person',
      name: s.directorName.en,
      jobTitle: 'Director & Lead Mentor',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'Plot No. 50, Vintage Vista Society, Pune-Solapur Highway, Manjri Budruk, Tal. Haveli',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      postalCode: '412307',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 18.5018,
      longitude: 73.9665,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '05:30',
        closes: '20:00',
      },
    ],
    telephone: s.phones,
    email: s.enquiryEmail || 'krantijyotisavitri11@gmail.com',
    sameAs: [s.instagramUrl, s.officialWebsiteUrl].filter(Boolean),
  };
}

export function buildRouteSeoMeta(
  db: AcademyDatabase,
  pathname: string,
  origin: string,
  langOverride?: Language
): RouteSeoMeta {
  const parsed = normalizePublicRoute(pathname);
  const lang = langOverride ?? parsed.lang;
  const routePath = parsed.routePath;
  const s = db.settings;

  const defaultImg = `${origin}/assets/aistudio/file_000000003f8482118d0011da18312bc2_20f24762.png`;
  const crestImg = `${origin}/assets/aistudio/file_00000000c154821195d060a8520a38cc_42696599.png`;
  const orgNode = buildOrgNode(db, origin);

  const isPrivatePortal = routePath === '/academy-dashboard' || routePath === '/editor-portal';
  const robots = isPrivatePortal
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const makeUrl = (rp: string) =>
    lang === 'mr' ? `${origin}${rp === '/' ? '/mr' : `/mr${rp}`}` : `${origin}${rp}`;

  let title = s.seoTitle[lang];
  let description = s.seoDescription[lang];
  let image = defaultImg;
  let ogType: 'website' | 'article' = 'website';
  const breadcrumbs: Array<{ name: string; path: string }> = [
    { name: lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home', path: '/' },
  ];
  const extraNodes: Array<Record<string, unknown>> = [];

  if (routePath === '/about') {
    title =
      lang === 'mr'
        ? 'आमच्याबद्दल | क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमी पुणे'
        : "About Us | KrantiJyoti Savitri Women's Kabaddi Academy Pune";
    description =
      lang === 'mr'
        ? 'लता चॅरिटेबल ट्रस्ट पुणे संचलित क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमीचा वारसा, ध्येय, मूल्ये आणि मुलींच्या सक्षमीकरणाचा प्रवास.'
        : 'Discover our Maharashtra cultural heritage, Lata Charitable Trust mission, and free girls kabaddi and education academy in Manjri Budruk, Pune.';
    breadcrumbs.push({ name: lang === 'mr' ? 'आमच्याबद्दल' : 'About', path: '/about' });
  } else if (routePath === '/director') {
    title =
      lang === 'mr'
        ? 'संचालिका वृषाली संतोष झगडे | क्रांतिज्योती सावित्री अकॅडमी'
        : "Director Mrs. Vrushali Santosh Zhagade | KrantiJyoti Savitri Academy";
    description =
      lang === 'mr'
        ? 'अकॅडमीच्या संचालिका सौ. वृषाली संतोष झगडे यांचे मार्गदर्शन, दृष्टिकोन आणि महिला खेळाडूंना घडवण्याचे कार्य.'
        : 'Meet Mrs. Vrushali Santosh Zhagade, Director guiding young women athletes in kabaddi excellence, discipline, and academic confidence in Pune.';
    image = `${origin}${s.directorPhotoUrl.startsWith('/') ? s.directorPhotoUrl : '/assets/aistudio/file_000000003f8482118d0011da18312bc2_20f24762.png'}`;
    breadcrumbs.push({ name: lang === 'mr' ? 'संचालिका' : 'Director', path: '/director' });
    extraNodes.push({
      '@type': 'Person',
      name: s.directorName[lang],
      jobTitle: s.directorHeadline[lang],
      worksFor: { '@id': `${origin}/#organization` },
      image,
    });
  } else if (routePath === '/programmes') {
    title =
      lang === 'mr'
        ? 'प्रशिक्षण व शिक्षण उपक्रम | क्रांतिज्योती सावित्री कबड्डी अकॅडमी'
        : "Training & Education Programmes | Girls Kabaddi Coaching Pune";
    description =
      lang === 'mr'
        ? 'मोफत कबड्डी प्रशिक्षण, मॅट आणि मातीवरील सराव, शालेय-महाविद्यालयीन शिक्षण, क्रीडा कौशल्य आणि स्वसंरक्षण प्रशिक्षण.'
        : 'Professional girls kabaddi mat & mud training, strength conditioning, academic schooling, and leadership programmes in Pune.';
    breadcrumbs.push({
      name: lang === 'mr' ? 'प्रशिक्षण व शिक्षण' : 'Programmes',
      path: '/programmes',
    });
  } else if (routePath === '/timings') {
    title =
      lang === 'mr'
        ? 'सराव वेळा व निवड चाचण्या | क्रांतिज्योती सावित्री अकॅडमी पुणे'
        : "Daily Training Timings & Selection Trials | Manjri Budruk Pune";
    description =
      lang === 'mr'
        ? 'सकाळ-संध्याकाळची दैनंदिन मैदानी दिनचर्या (०५:३० ते २०:००), शालेय अभ्यास वेळ आणि राज्य-राष्ट्रीय निवड चाचणी वेळापत्रक.'
        : 'View daily morning & evening ground training timings (5:30 AM – 8:00 PM) and open girls kabaddi selection trial schedule in Pune.';
    breadcrumbs.push({ name: lang === 'mr' ? 'वेळापत्रक' : 'Timings', path: '/timings' });
  } else if (routePath === '/gallery') {
    title =
      lang === 'mr'
        ? 'छायाचित्रे दालन | क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमी'
        : "Photo Gallery | Training, Matches & Awards – Pune Kabaddi Academy";
    description =
      lang === 'mr'
        ? 'अकॅडमीतील कबड्डी सराव, राज्यस्तरीय स्पर्धा, पारितोषिके आणि सांस्कृतिक उपक्रमांची अस्सल छायाचित्रे पहा.'
        : 'Browse real photographs of girls kabaddi training, state championships, award ceremonies, and education moments in Pune.';
    breadcrumbs.push({ name: lang === 'mr' ? 'छायाचित्रे' : 'Gallery', path: '/gallery' });
  } else if (routePath === '/blog') {
    title =
      lang === 'mr'
        ? 'ब्लॉग आणि बातम्या | क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमी'
        : "Academy News & Kabaddi Stories | KrantiJyoti Savitri Academy Blog";
    description =
      lang === 'mr'
        ? 'कबड्डी खेळाडूंचे यश, निवड चाचण्यांची माहिती, आहार-तंदुरुस्ती आणि महिला सक्षमीकरणावरील लेख वाचा.'
        : 'Read inspiring athlete achievements, kabaddi fitness insights, selection trial updates, and women empowerment stories from Pune.';
    breadcrumbs.push({ name: lang === 'mr' ? 'ब्लॉग' : 'Blog', path: '/blog' });
  } else if (routePath.startsWith('/blog/')) {
    const slug = routePath.slice('/blog/'.length);
    const article = db.blogs.find((b) => b.slug === slug && b.status === 'published');
    if (article) {
      title = `${article.title[lang]} | ${s.academyName[lang]}`;
      description = article.summary[lang].slice(0, 158);
      image = article.featuredImage.startsWith('http')
        ? article.featuredImage
        : `${origin}${article.featuredImage}`;
      ogType = 'article';
      breadcrumbs.push({ name: lang === 'mr' ? 'ब्लॉग' : 'Blog', path: '/blog' });
      breadcrumbs.push({ name: article.title[lang], path: `/blog/${article.slug}` });
      extraNodes.push({
        '@type': 'BlogPosting',
        headline: article.title[lang],
        description: article.summary[lang],
        image,
        datePublished: article.publishedAt,
        author: { '@type': 'Person', name: article.authorName },
        publisher: { '@id': `${origin}/#organization` },
        inLanguage: lang === 'mr' ? 'mr-IN' : 'en-IN',
        mainEntityOfPage: makeUrl(`/blog/${article.slug}`),
      });
    }
  } else if (routePath === '/faq') {
    title =
      lang === 'mr'
        ? 'नेहमीचे प्रश्न (FAQ) | क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमी'
        : "Frequently Asked Questions | Admissions, Fees & Trials – Pune";
    description =
      lang === 'mr'
        ? 'अकॅडमी प्रवेश प्रक्रिया, मोफत प्रशिक्षण, शालेय शिक्षण, राहण्याची व सरावाची वेळ याबद्दलची संपूर्ण माहिती व उत्तरे.'
        : 'Answers on free kabaddi admission, selection trials, academic schooling support, timings, and safety at KrantiJyoti Savitri Academy.';
    breadcrumbs.push({ name: lang === 'mr' ? 'प्रश्नोत्तरे' : 'FAQ', path: '/faq' });
    extraNodes.push({
      '@type': 'FAQPage',
      mainEntity: db.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question[lang],
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer[lang],
        },
      })),
    });
  } else if (routePath === '/donate') {
    title =
      lang === 'mr'
        ? 'देणगी व सहकार्य | लता चॅरिटेबल ट्रस्ट – क्रांतिज्योती अकॅडमी'
        : "Donate & Support Girls Kabaddi | Lata Charitable Trust Pune";
    description =
      lang === 'mr'
        ? 'लता चॅरिटेबल ट्रस्ट पुणेला Bank of Maharashtra UPI द्वारे देणगी द्या आणि ग्रामीण व होतकरू मुलींच्या मोफत कबड्डी शिक्षणाला हातभार लावा.'
        : 'Support free kabaddi coaching, kits, nutrition, and education for young girls via verified Lata Charitable Trust Bank of Maharashtra & UPI.';
    image = `${origin}/assets/lata-trust-bom-qr.jpg`;
    breadcrumbs.push({ name: lang === 'mr' ? 'देणगी' : 'Donate', path: '/donate' });
  } else if (routePath === '/contact') {
    title =
      lang === 'mr'
        ? 'संपर्क आणि निवड चाचणी नोंदणी | मांजरी बुद्रुक, पुणे'
        : "Contact & Selection Trial Enquiry | Manjri Budruk, Pune";
    description =
      lang === 'mr'
        ? 'प्रवेश व निवड चाचण्यांसाठी संपर्क साधा: +91 84214 58383, मांजरी बुद्रुक, पुणे-सोलापूर हायवे किंवा ऑनलाइन चौकशी फॉर्म भरा.'
        : 'Submit a girls kabaddi selection trial enquiry online or contact our Pune academy at +91 84214 58383 (Manjri Budruk, Pune-Solapur Highway).';
    breadcrumbs.push({ name: lang === 'mr' ? 'संपर्क' : 'Contact', path: '/contact' });
  } else if (routePath === '/academy-dashboard') {
    title = "Administrator Dashboard | KrantiJyoti Savitri Women's Kabaddi Academy";
    description = 'Administrator CMS portal for KrantiJyoti Savitri Academy.';
    image = crestImg;
  } else if (routePath === '/editor-portal') {
    title = "Editor Portal | KrantiJyoti Savitri Women's Kabaddi Academy";
    description = 'Dedicated Editor portal for immediate blog and gallery updates.';
    image = crestImg;
  }

  const graphNodes: Array<Record<string, unknown>> = [orgNode, ...extraNodes];
  if (breadcrumbs.length > 1) {
    graphNodes.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: makeUrl(crumb.path),
      })),
    });
  }

  return {
    title,
    description,
    image,
    robots,
    ogType,
    normalizedPath: routePath,
    lang,
    breadcrumbs,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': graphNodes,
    },
  };
}
