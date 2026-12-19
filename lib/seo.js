import { site } from './site';

export function pageMeta({ title, description, path, type = 'website', publishedTime, modifiedTime, imageAlt, image }) {
  const ogImage = image || { url: `${site.url}/assets/og-image.png`, width: 1200, height: 630, alt: imageAlt || `${title.replace(/ \| Abnova Agency$/, '')}, Abnova Agency, digital marketing agency` };
  const ogAlt = imageAlt || `${title.replace(/ \| Abnova Agency$/, '')}, Abnova Agency, digital marketing agency`;
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: 'en_GB',
      type,
      ...(type === 'article' ? { publishedTime, modifiedTime, authors: [site.name] } : {}),
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: ogImage.url, alt: ogImage.alt }],
    },
  };
}

export const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${site.url}/#organization`,
  name: site.name,
  url: `${site.url}/`,
  logo: { '@type': 'ImageObject', url: `${site.url}/images/abnova-agency-logo.webp`, width: 720, height: 121 },
  image: `${site.url}/assets/og-image.png`,
  email: site.email,
  telephone: site.phoneDisplay,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressRegion: site.address.region,
    postalCode: site.address.postcode,
    addressCountry: site.address.countryCode,
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: site.phoneDisplay,
    email: site.email,
    contactType: 'sales',
    areaServed: 'Worldwide',
    availableLanguage: 'English',
  },
  description: site.description,
  areaServed: 'Worldwide',
};

export const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.name,
  url: `${site.url}/`,
  inLanguage: 'en-GB',
  publisher: { '@id': `${site.url}/#organization` },
};

// items: [[name, path], ...], first is usually ['Home', '/']
export function breadcrumbLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${site.url}${path}`,
    })),
  };
}

export function webPageLd({ type = 'WebPage', name, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name,
    description,
    url: `${site.url}${path}`,
    inLanguage: 'en-GB',
    isPartOf: { '@id': `${site.url}/#website` },
    about: { '@id': `${site.url}/#organization` },
  };
}
