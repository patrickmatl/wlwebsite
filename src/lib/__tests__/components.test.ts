/**
 * Shared component guards. They protect fixes that came out of the components
 * review, so a later edit cannot quietly undo one:
 *
 *  - the studio and the client portal are found by their first path SEGMENT, so a
 *    marketing slug that merely starts with "studio" or "portal" keeps its
 *    navigation, footer and WhatsApp bubble,
 *  - the hero is at least one screen tall and grows with its content, so its H1
 *    is never clipped or slid under the fixed navigation, and its decorative
 *    motion respects prefers-reduced-motion,
 *  - the FAQ accordion is native details and summary: every answer is in the
 *    HTML, it opens without JavaScript, and nothing is styled out of sight,
 *  - RelatedServices never prints a heading over an empty grid,
 *  - the breadcrumb components do not throw when the pathname is missing, and
 *    the BreadcrumbList JSON-LD cannot close its own script tag.
 *
 * Source checks read the files, render checks render the components, so neither
 * needs a browser or a build.
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FAQAccordion from '@/components/FAQ/FAQAccordion';
import RelatedServices from '@/components/RelatedServices';
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd';
import Breadcrumb from '@/components/Navigation/Breadcrumb';
import { isAppPath, showsBreadcrumb } from '@/lib/schema';

// The components use Next's automatic JSX runtime. tsx compiles them with the
// classic one (the tsconfig says "preserve"), which needs React in scope.
(globalThis as unknown as { React: typeof React }).React = React;

const ROOT = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
/** Source without block and whole-line comments, so notes about history do not trip the checks. */
const strip = (src: string) => src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const count = (src: string, needle: string) => src.split(needle).length - 1;

describe('the studio and the client portal are found by path segment', () => {
  test('isAppPath: the two applications, and nothing that only starts with their names', () => {
    for (const url of ['/studio', '/studio/', '/studio/login', '/studio/contacts/abc', '/portal', '/portal/login']) {
      assert.equal(isAppPath(url), true, url);
    }
    for (const url of [
      '/',
      '/pricing/seo-pretoria',
      '/studio-photography-pretoria',
      '/studio-design',
      '/portal-design-pretoria',
      '/portalling',
      '/q/abc123',
      '/i/abc123',
      '',
      null,
      undefined,
    ]) {
      assert.equal(isAppPath(url), false, String(url));
    }
  });

  test('a studio-themed marketing page still gets a breadcrumb trail', () => {
    assert.equal(showsBreadcrumb('/studio-photography-pretoria', []), true);
    assert.equal(showsBreadcrumb('/studio/contacts/abc', []), false);
  });

  test('ClientRootWrapper and DeferredUI both ask isAppPath, and neither tests a string prefix', () => {
    for (const file of ['src/components/ClientRootWrapper.tsx', 'src/components/DeferredUI.tsx']) {
      const src = strip(read(file));
      assert.ok(/isAppPath\(pathname\)/.test(src), `${file} must call isAppPath(pathname)`);
      assert.ok(!/startsWith\(\s*['"]\/(?:studio|portal)/.test(src), `${file} tests a string prefix for the studio or the portal`);
    }
  });

  test('ClientRootWrapper reads each media query once, with no timer and no mounted flag', () => {
    const src = strip(read('src/components/ClientRootWrapper.tsx'));
    assert.equal(count(src, "matchMedia('(pointer: fine)')"), 1);
    assert.equal(count(src, "matchMedia('(prefers-reduced-motion: reduce)')"), 1);
    assert.ok(!/setTimeout|mounted|setMounted/.test(src), 'a timer or a mounted flag is back');
  });
});

describe('the hero', () => {
  const HERO = read('src/components/HeroSection.tsx');
  const code = strip(HERO);

  test('the section and its content wrapper are min-h-[100svh], never a fixed h-[100svh] that clips the H1', () => {
    assert.ok(!/(?<!min-)\bh-\[100svh\]/.test(code), 'a fixed-height hero clips the headline in short windows');
    assert.equal(count(code, 'min-h-[100svh]'), 2, 'the section and the content wrapper both need min-h-[100svh]');
    assert.ok(!/<div className="[^"]*\bh-full\b[^"]*flex-col/.test(code), 'the content wrapper must not be h-full');
  });

  test('the content wrapper keeps the H1 clear of the hamburger (pt-20) and the nav pill (lg:pt-28)', () => {
    assert.match(code, /min-h-\[100svh\][^"]*\bpt-20\b[^"]*\blg:pt-28\b/);
  });

  test('the background video does not autoplay for visitors who asked for reduced motion', () => {
    assert.ok(!/\bautoPlay\b/.test(code), 'autoPlay starts the video before the reduced-motion check');
    assert.match(code, /matchMedia\('\(prefers-reduced-motion: reduce\)'\)/);
    assert.match(code, /<video[^>]*aria-hidden="true"/);
  });

  test('the scroll cue stops pulsing for visitors who asked for reduced motion', () => {
    assert.match(code, /animate-pulse motion-reduce:animate-none/);
  });

  test('no framer-motion wrapper that mounts in its final state', () => {
    assert.ok(!/framer-motion|<motion\./.test(code));
  });

  test('the H1 is still plain markup in the server HTML', () => {
    assert.equal((code.match(/<h1[\s>]/g) || []).length, 1);
    assert.ok(!/sr-only|opacity-0|opacity:\s*0\b/.test(code), 'the headline must never be hidden');
  });
});

describe('the FAQ accordion is native details and summary', () => {
  const faqs = [
    { question: 'What is in the price?', answer: 'The catalogue lines for the package.' },
    { question: 'Can I use <b> in an answer?', answer: 'An answer with </script> inside is still plain text.' },
    { question: 'How do I start?', answer: 'Send a short brief.' },
  ];
  const html = renderToStaticMarkup(React.createElement(FAQAccordion, { faqs }));

  test('one details per question, each question an h3 inside its summary, each answer in the HTML', () => {
    assert.equal(count(html, '<details'), faqs.length);
    assert.equal(count(html, '<summary'), faqs.length);
    const summaries = [...html.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/g)].map((m) => m[1]);
    assert.equal(summaries.length, faqs.length);
    summaries.forEach((s) => assert.match(s, /^<h3[^>]*>[\s\S]*<\/h3>/, 'the h3 sits inside the summary'));
    assert.deepEqual(
      [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) => m[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>')),
      faqs.map((f) => f.question),
    );
    for (const faq of faqs) {
      assert.ok(html.includes(faq.answer.replace(/</g, '&lt;').replace(/>/g, '&gt;')), `"${faq.question}" has no answer in the HTML`);
    }
  });

  test('nothing is clipped, inert or hidden by our own markup, and no script is needed to open an answer', () => {
    // (?<![\w-]) so the decorative icon's aria-hidden="true" is not mistaken for the hidden attribute.
    assert.ok(!/\binert\b|aria-expanded|aria-controls|grid-rows-\[0fr\]|(?<![\w-])hidden=|opacity-0|max-h-0|display:\s*none/.test(html));
    assert.ok(!/<button/.test(html), 'a button would need JavaScript to open the answer');
  });

  test('each list gets its own group name, so two lists on one page do not close each other', () => {
    const two = renderToStaticMarkup(
      React.createElement('div', null, React.createElement(FAQAccordion, { faqs }), React.createElement(FAQAccordion, { faqs: faqs.slice(0, 1) })),
    );
    const names = [...two.matchAll(/<details name="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(names.length, faqs.length + 1);
    assert.equal(new Set(names.slice(0, faqs.length)).size, 1, 'one name per list');
    assert.notEqual(names[0], names[faqs.length], 'a second list needs a name of its own');
  });

  test('an empty list renders nothing', () => {
    assert.equal(renderToStaticMarkup(React.createElement(FAQAccordion, { faqs: [] })), '');
  });

  test('a server component, with the FAQItem shape declared once in data/faqs/types.ts', () => {
    const src = read('src/components/FAQ/FAQAccordion.tsx');
    assert.ok(!/^\s*['"]use client['"]/m.test(src), 'the accordion needs no client JavaScript');
    assert.ok(!/useState|onClick/.test(strip(src)));
    assert.ok(!/interface FAQItem|type FAQItem\s*=/.test(strip(src)), 'FAQItem is declared in data/faqs/types.ts');
    assert.match(read('src/data/faqs/types.ts'), /export interface FAQItem/);
  });
});

describe('RelatedServices', () => {
  const cards = [
    { title: 'Print design', description: 'Flyers and posters.', href: '/pricing/print-design-pretoria', anchor: 'See print design' },
    { title: 'Packaging design', description: 'Boxes and labels.', href: '/pricing/packaging-design-pretoria', anchor: 'See packaging design' },
  ];
  const render = (props: { currentService: string; currentHref?: string; services?: typeof cards }) =>
    renderToStaticMarkup(React.createElement(RelatedServices, { services: cards, ...props }));

  test('lists the other services and leaves out the current one, by title', () => {
    const html = render({ currentService: 'Print design' });
    assert.ok(!html.includes('/pricing/print-design-pretoria'));
    assert.ok(html.includes('/pricing/packaging-design-pretoria'));
  });

  test('leaves out a card that links to the current page even when its title differs', () => {
    const html = render({ currentService: 'Print and brochure design', currentHref: '/pricing/print-design-pretoria' });
    assert.ok(!html.includes('/pricing/print-design-pretoria'));
    assert.ok(html.includes('/pricing/packaging-design-pretoria'));
  });

  test('prints no heading over an empty grid', () => {
    assert.equal(render({ currentService: 'Print design', services: [cards[0]] }), '');
    assert.equal(render({ currentService: 'Other', currentHref: '/pricing/print-design-pretoria', services: [cards[0]] }), '');
    assert.equal(render({ currentService: 'Other', services: [] }), '');
  });

  test('its H2 differs from the "Related services" H2 that the layout adds to the same <main>', () => {
    const h2 = /<h2[^>]*>([\s\S]*?)<\/h2>/.exec(render({ currentService: 'Other' }))?.[1] ?? '';
    assert.ok(h2.length > 0, 'RelatedServices must render an H2');
    assert.notEqual(h2.trim().toLowerCase(), 'related services');
  });
});

describe('the breadcrumb components', () => {
  test('they render nothing, and do not throw, when the pathname is missing', () => {
    // Outside the App Router, usePathname() returns null. Both components sit in the root layout.
    assert.equal(renderToStaticMarkup(React.createElement(BreadcrumbJsonLd)), '');
    assert.equal(renderToStaticMarkup(React.createElement(Breadcrumb)), '');
  });

  test('the BreadcrumbList JSON-LD cannot close its own script tag', async () => {
    // Next's own context, the one usePathname() reads. If a Next upgrade moves it, update this import.
    const { PathnameContext } = await import('next/dist/shared/lib/hooks-client-context.shared-runtime');
    const html = renderToStaticMarkup(
      React.createElement(PathnameContext.Provider, { value: '/a</script><b>' }, React.createElement(BreadcrumbJsonLd)),
    );
    assert.equal(count(html, '</script>'), 1, 'a path segment closed the script element early');
    const json = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)![1]);
    assert.equal(json['@type'], 'BreadcrumbList');
    assert.equal(json.itemListElement.at(-1).item, 'https://wlcreationx.co.za/a</script><b>');
  });
});
