// Everything search engines, AI assistants and link previews read about the site.
import { APPS, CONTACT_EMAIL, SITE_URL, SOCIALS, WEBSITES } from './siteConfig';
import type { Language } from './translations';

// Proves to Google Search Console that Kevin owns the site. Must stay, or the verification is lost.
const GOOGLE_SITE_VERIFICATION = 'FrroJk9q4UE73mjAFhVIYyNYUnP4dqhjjjcM2r6WEx0';

export const LANGUAGES: Language[] = ['sl', 'en'];

export const LANGUAGE_PATH: Record<Language, string> = { sl: '/', en: '/en/' };

export const languageFromPath = (pathname: string): Language => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'sl');

export const SEO: Record<Language, { title: string; description: string; locale: string }> = {
  sl: {
    title: 'Keti Studios | Kevin Kralj: spletne strani, DTF tisk, slike/video',
    description:
      'Keti Studios je ustvarjalna znamka Kevina Kralja iz Slovenije: izdelava spletnih strani, DTF tisk na tekstil ter fotografija in video. Piši za ponudbo.',
    locale: 'sl_SI',
  },
  en: {
    title: 'Keti Studios | Kevin Kralj: websites, DTF printing, photo/video',
    description:
      'Keti Studios is the creative brand of Kevin Kralj from Slovenia: websites, DTF printing on fabric, photography and video. Get in touch for a quote.',
    locale: 'en_US',
  },
};

const SERVICES: Record<Language, Array<{ name: string; description: string }>> = {
  sl: [
    { name: 'Izdelava spletnih strani', description: 'Predstavitvene spletne strani, zahtevnejši projekti in spletne trgovine v Reactu in WordPressu.' },
    { name: 'DTF tisk na tekstil', description: 'Tisk motivov, logotipov in napisov na majice, puloverje, kape, torbe in delovna oblačila.' },
    { name: 'Fotografija in videografija', description: 'Fotografije izdelkov, ljudi in prostorov ter kratki in daljši videi z montažo.' },
  ],
  en: [
    { name: 'Website development', description: 'Presentation websites, more complex projects and online stores in React and WordPress.' },
    { name: 'DTF printing on fabric', description: 'Designs, logos and text printed on t-shirts, hoodies, caps, bags and workwear.' },
    { name: 'Photography and videography', description: 'Photos of products, people and spaces, plus short and longer videos with editing.' },
  ],
};

const structuredData = (lang: Language) => {
  const url = SITE_URL + LANGUAGE_PATH[lang];
  const org = { '@id': `${SITE_URL}/#organization` };
  const person = { '@id': `${SITE_URL}/#kevin-kralj` };
  const profiles = [SOCIALS.instagram, SOCIALS.tiktok, SOCIALS.facebook, SOCIALS.youtube];
  const slovenia = { '@type': 'Country', name: lang === 'sl' ? 'Slovenija' : 'Slovenia' };
  // The work in the showcase, so search engines connect it to Kevin and Keti Studios.
  const works = [
    ...WEBSITES.map((site) => ({
      // A client publishes their own site; demos and apps are published by Keti Studios.
      ...(!site.client && { publisher: org }),
      name: site.title,
      url: lang === 'en' && site.urlEn ? site.urlEn : site.url,
      description: lang === 'sl' ? site.descriptionSl : site.descriptionEn,
      ...(site.image && { image: SITE_URL + site.image }),
    })),
    ...APPS.map((app) => ({
      name: app.name,
      publisher: org,
      url: SITE_URL + app.path,
      description: lang === 'sl' ? app.descriptionSl : app.descriptionEn,
    })),
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'Keti Studios',
        alternateName: ['KetiStudios', 'ketistudios.com'],
        inLanguage: LANGUAGES,
        publisher: org,
      },
      {
        '@type': 'Organization',
        ...org,
        name: 'Keti Studios',
        url: `${SITE_URL}/`,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
        image: `${SITE_URL}/og-image.png`,
        description: SEO[lang].description,
        email: CONTACT_EMAIL,
        founder: person,
        address: { '@type': 'PostalAddress', addressCountry: 'SI' },
        areaServed: slovenia,
        knowsLanguage: LANGUAGES,
        contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: CONTACT_EMAIL, availableLanguage: ['sl', 'en'] },
        sameAs: profiles,
        makesOffer: SERVICES[lang].map((service) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', ...service, provider: org, areaServed: slovenia },
        })),
      },
      {
        '@type': 'Person',
        ...person,
        name: 'Kevin Kralj',
        givenName: 'Kevin',
        familyName: 'Kralj',
        alternateName: 'Keti',
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/kevin-kralj.webp`,
        jobTitle: lang === 'sl' ? 'Ustanovitelj znamke Keti Studios' : 'Founder of Keti Studios',
        worksFor: org,
        knowsAbout: SERVICES[lang].map((service) => service.name),
        knowsLanguage: LANGUAGES,
        sameAs: profiles,
      },
      ...works.map((work) => ({ '@type': 'WebSite', ...work, creator: person })),
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: SEO[lang].title,
        description: SEO[lang].description,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: [org, person],
        primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 },
      },
    ],
  };
};

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const renderHead = (lang: Language): string => {
  const { title, description, locale } = SEO[lang];
  const url = SITE_URL + LANGUAGE_PATH[lang];
  const image = `${SITE_URL}/og-image.png`;
  const otherLocales = LANGUAGES.filter((l) => l !== lang).map((l) => SEO[l].locale);
  const property = (name: string, content: string) => `<meta property="${name}" content="${escapeHtml(content)}" />`;

  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    '<meta name="author" content="Kevin Kralj" />',
    `<meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION}" />`,
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    `<link rel="canonical" href="${url}" />`,
    ...LANGUAGES.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE_URL}${LANGUAGE_PATH[l]}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
    property('og:type', 'website'),
    property('og:site_name', 'Keti Studios'),
    property('og:title', title),
    property('og:description', description),
    property('og:url', url),
    property('og:locale', locale),
    ...otherLocales.map((l) => property('og:locale:alternate', l)),
    property('og:image', image),
    property('og:image:width', '1200'),
    property('og:image:height', '630'),
    property('og:image:alt', 'Keti Studios'),
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${JSON.stringify(structuredData(lang)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
};

export const renderSitemap = (lastmod: string): string => {
  const alternates = [
    ...LANGUAGES.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${LANGUAGE_PATH[l]}" />`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
  ].join('\n');
  const pages = LANGUAGES.map(
    (l) => `  <url>\n    <loc>${SITE_URL}${LANGUAGE_PATH[l]}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`,
  );
  const apps = ['/erasmusgo/', '/ajde/'].map((path) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...pages, ...apps].join('\n')}
</urlset>
`;
};

export const renderRobots = (): string => `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
