import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { BUSINESS } from '@/data/business';
import FaqSection from '@/components/FaqSection';
import { Inline } from '@/lib/inline-links';
import {
  BYLINE,
  CLOSING,
  CLOSING_HEADING,
  DESCRIPTION,
  FAQ_HEADING,
  H1,
  HISTORY_FAQS,
  LEAD,
  MODIFIED_ON,
  PAGE_URL,
  PUBLISHED_AT,
  SECTIONS,
  SOURCES,
  SOURCES_HEADING,
} from './content';

const TITLE = `History of Graphic Design in South Africa | ${BUSINESS.name}`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BUSINESS.name,
    locale: 'en_ZA',
    type: 'article',
    publishedTime: PUBLISHED_AT,
    modifiedTime: MODIFIED_ON,
    images: ['/images/og-image.jpg'],
  },
};

// datePublished is the day the article first went up. dateModified is the day its facts were last
// checked against the sources below. Both come from the registry in src/data/page-meta.ts (see content.ts),
// and neither is shown to the reader (owner decision D3).
//
// The studio and the site are nodes the root layout already publishes, so the Article points at them by @id
// (author, publisher, isPartOf) and carries no second copy, the way the guides and the hub do. The author is
// the studio itself: the byline above the lead names it, with no person (owner decision D4).
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${PAGE_URL}#article`,
  headline: H1,
  description: DESCRIPTION,
  image: BUSINESS.ogImage,
  datePublished: PUBLISHED_AT,
  dateModified: MODIFIED_ON,
  inLanguage: 'en-ZA',
  author: { '@id': `${BUSINESS.url}/#business` },
  publisher: { '@id': `${BUSINESS.url}/#business` },
  isPartOf: { '@id': `${BUSINESS.url}/#website` },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': PAGE_URL,
  },
  citation: SOURCES.map((source) => ({
    '@type': 'CreativeWork',
    name: source.title,
    url: source.url,
  })),
};

/** The number a reader sees for a source: its place in the list. An unknown key fails the build. */
function numberFor(key: string): number {
  const index = SOURCES.findIndex((source) => source.key === key);
  if (index < 0) throw new Error(`history article: no source with the key "${key}"`);
  return index + 1;
}

/** One or more numbered links to the Sources list, set as a superscript after a sentence. */
function Cite({ keys }: { keys: string[] }) {
  const numbers = keys.map(numberFor).sort((a, b) => a - b);
  return (
    <sup className="ml-0.5 text-xs">
      {numbers.map((n, index) => (
        <span key={n}>
          {index > 0 ? ' ' : ''}
          <a href={`#source-${n}`} aria-label={`Source ${n}`} className="text-[#FFD700] hover:underline">
            [{n}]
          </a>
        </span>
      ))}
    </sup>
  );
}

const CITE_TOKEN = /\{\{cite:([a-z0-9,-]+)\}\}/g;

/** Plain text with [label](/path) links, and {{cite:key}} tokens turned into numbered source links. */
function Text({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(CITE_TOKEN)) {
    const at = match.index ?? 0;
    if (at > last) nodes.push(<Inline key={`text-${at}`} text={text.slice(last, at)} />);
    nodes.push(<Cite key={`cite-${at}`} keys={match[1].split(',')} />);
    last = at + match[0].length;
  }
  if (last < text.length) nodes.push(<Inline key={`text-${last}`} text={text.slice(last)} />);
  return <>{nodes}</>;
}

const h2Cls = 'mt-14 mb-4 scroll-mt-24 font-syne text-2xl font-bold text-white md:text-3xl';
const pCls = 'mb-5 text-lg leading-relaxed text-neutral-300';

export default function BlogPost() {
  return (
    <article className="mx-auto max-w-4xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />
      <header className="mb-10">
        <h1 className="mb-6 font-syne text-4xl font-bold text-white sm:text-5xl lg:text-6xl">{H1}</h1>
        <p className="text-neutral-400">{BYLINE}</p>
      </header>

      <p className="mb-6 text-xl font-semibold leading-relaxed text-white">{LEAD}</p>

      {SECTIONS.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`}>
          <h2 id={`${section.id}-heading`} className={h2Cls}>
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className={pCls}>
              <Text text={paragraph} />
            </p>
          ))}
        </section>
      ))}

      <FaqSection
        heading={FAQ_HEADING}
        faqs={HISTORY_FAQS}
        variant="list"
        className="mt-14"
      />

      <section aria-labelledby="studio-heading">
        <h2 id="studio-heading" className={h2Cls}>
          {CLOSING_HEADING}
        </h2>
        <p className={pCls}>
          <Inline text={CLOSING} />
        </p>
      </section>

      <section id="sources" aria-labelledby="sources-heading">
        <h2 id="sources-heading" className={h2Cls}>
          {SOURCES_HEADING}
        </h2>
        <ol className="list-decimal space-y-3 pl-6 text-neutral-300">
          {SOURCES.map((source, index) => (
            <li key={source.key} id={`source-${index + 1}`} className="scroll-mt-24 pl-1">
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]"
              >
                {source.title}
              </a>
              . {source.publisher}.
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
