import { site, packages, faqs, services } from '../data/site';

const abs = (path: string) => new URL(path, site.url).href;

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${site.url}/#business`,
    name: site.name,
    alternateName: site.legalName,
    description: site.description,
    url: site.url,
    image: abs('/og.png'),
    logo: abs('/logo.png'),
    priceRange: site.priceRange,
    currenciesAccepted: 'THB',
    paymentAccepted: 'Cash, Bank Transfer',
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    areaServed: [
      { '@type': 'City', name: 'Chiang Mai' },
      { '@type': 'AdministrativeArea', name: 'Lamphun' },
      { '@type': 'AdministrativeArea', name: 'Lampang' },
      { '@type': 'AdministrativeArea', name: 'Chiang Rai' },
      { '@type': 'AdministrativeArea', name: 'Mae Hong Son' },
      { '@type': 'AdministrativeArea', name: 'Phayao' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '09:00',
      closes: '22:00',
    },
    sameAs: [site.facebookUrl, site.lineUrl],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5',
      reviewCount: '29',
      bestRating: '5',
      worstRating: '1',
    },
    makesOffer: packages.map((pkg) => ({
      '@type': 'Offer',
      name: `แพ็กเกจ ${pkg.name} ${pkg.hours} ชั่วโมง`,
      price: pkg.price,
      priceCurrency: 'THB',
      availability: 'https://schema.org/InStock',
      url: abs('/packages'),
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'บริการ Photobooth เชียงใหม่',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.description },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.description,
    inLanguage: 'th-TH',
    publisher: { '@id': `${site.url}/#business` },
  };
}

export function faqSchema(items = faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function serviceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Photobooth rental',
    name: 'เช่า Photobooth เชียงใหม่',
    description:
      'บริการเช่าโฟโต้บูธสำหรับงานแต่งงาน งานบริษัท และปาร์ตี้ในเชียงใหม่ พร้อมพร็อพ ฉากหลัง และทีมงานดูแลหน้างาน',
    provider: { '@id': `${site.url}/#business` },
    areaServed: { '@type': 'City', name: 'Chiang Mai' },
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: Math.min(...packages.map((p) => p.price)),
      highPrice: Math.max(...packages.map((p) => p.price)),
      priceCurrency: 'THB',
      offerCount: packages.length,
      url: abs('/packages'),
    },
  };
}

export function blogPostingSchema(post: {
  title: string;
  description: string;
  path: string;
  date: string;
  updated?: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url: abs(post.path),
    mainEntityOfPage: abs(post.path),
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    image: abs(post.image ?? '/og.png'),
    inLanguage: 'th-TH',
    author: { '@type': 'Organization', name: site.name, url: site.url },
    publisher: { '@id': `${site.url}/#business` },
  };
}
