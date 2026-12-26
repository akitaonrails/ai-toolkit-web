// schema.org structured data. Base.astro builds the site-wide graph; pages add their own objects.
import { site, social } from '@/data/site';

export const AUTHOR_ID = `${new URL('/', site.url).href}#author`;

export interface Faq { q: string; a: string }

/** FAQPage from the same list the page renders. Answers may hold inline HTML; search engines want text. */
export const faqPage = (items: readonly Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })),
});

/** A tool page describes one open source program. */
export const softwareApp = (o: { name: string; description: string; repo: string; os: string; version?: string | null; home?: string }) => ({
  '@type': 'SoftwareApplication', name: o.name, description: o.description, codeRepository: o.repo, url: o.repo,
  applicationCategory: 'DeveloperApplication', operatingSystem: o.os, ...(o.version ? { softwareVersion: o.version } : {}),
  license: 'https://opensource.org/license/mit', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@id': AUTHOR_ID },
});

/** A Book object for /book/ with verified edition metadata and free digital downloads. */
export const bookSchema = (o: {
  name: string;
  description: string;
  url: string;
  isbn: string;
  inLanguage: string;
  pages: number;
  version: string;
  datePublished: string;
  image: string;
  sameAs: string[];
}) => ({
  '@type': 'Book',
  name: o.name,
  description: o.description,
  url: o.url,
  isbn: o.isbn,
  inLanguage: o.inLanguage,
  numberOfPages: o.pages,
  bookEdition: o.version,
  datePublished: o.datePublished,
  image: o.image,
  isAccessibleForFree: true,
  author: { '@id': AUTHOR_ID },
  publisher: { '@id': AUTHOR_ID },
  sameAs: o.sameAs,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: o.url },
});

/** An ItemList of open source web apps or desktop software featured on a pavilion page. */
export const appList = (items: {
  name: string;
  description: string;
  url: string;
  repo: string;
  category: string;
  os: string;
  type?: 'WebApplication' | 'SoftwareApplication';
}[]) => ({
  '@type': 'ItemList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': item.type ?? 'WebApplication',
      name: item.name,
      description: item.description,
      url: item.url,
      codeRepository: item.repo,
      applicationCategory: item.category,
      operatingSystem: item.os,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author: { '@id': AUTHOR_ID },
    },
  })),
});

interface GraphInput {
  home: string;
  canonical: string;
  htmlLang: string;
  tagline: string;
  description: string;
  fullTitle: string;
  pageTitle?: string;
  pageType?: string;
  ogImage: string;
  extra: Record<string, unknown>[];
}

export function siteGraph({ home, canonical, htmlLang, tagline, description, fullTitle, pageTitle, pageType = 'WebPage', ogImage, extra }: GraphInput) {
  const author = { '@id': AUTHOR_ID };
  const isHome = canonical === home;
  const authorUrl = htmlLang === 'pt-BR' ? `${site.blog}/about/` : site.authorUrl;
  // Link bidirectionally with apex akitaonrails.com alongside every social profile.
  const sameAs = [...new Set([`${site.blog}/`, ...social.map((s) => s.url)])];
  const graph: Record<string, unknown>[] = [
    { '@type': 'WebSite', '@id': `${home}#site`, url: home, name: site.name, description: tagline, inLanguage: htmlLang, author, publisher: author },
    { '@type': 'Person', ...author, name: site.author, url: authorUrl, sameAs },
    {
      '@type': pageType,
      '@id': `${canonical}#page`,
      url: canonical,
      name: fullTitle,
      description,
      inLanguage: htmlLang,
      author,
      primaryImageOfPage: { '@type': 'ImageObject', url: ogImage },
      isPartOf: { '@id': `${home}#site` },
    },
  ];
  if (!isHome) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: site.name, item: home },
        { '@type': 'ListItem', position: 2, name: pageTitle || fullTitle, item: canonical },
      ],
    });
  }
  graph.push(...extra);
  return { '@context': 'https://schema.org', '@graph': graph };
}
