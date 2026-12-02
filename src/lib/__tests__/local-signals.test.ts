/**
 * On-site local signals (W20): the contact page, the "Visit the studio" block, the map and the mobile bar.
 *
 * npm test picks this file up from src/lib/__tests__.
 *
 * What this keeps true:
 *   - the opening hours are written once, in src/data/business.ts, and every display reads them
 *     (no 12-hour time such as "8:00 AM" anywhere in the source), and the closed days are worked out from
 *     those hours too (src/components/studio-hours.ts), not typed
 *   - the mobile bar has WhatsApp, Call and Directions, and Directions is the map link from business.ts
 *   - the map block loads Google's frame by itself only where the page asks for that (the default), and loads
 *     nothing from Google before the visitor presses the button where it asks for "click"; FindUs is a server
 *     component and the button is the only client code in the block (MapOnDemand.tsx)
 *   - every block that lists the hours also says visits are by arrangement (owner decision D13)
 *   - remote work is worded as an offer, not as a claim that the studio has clients across the country
 *     (OWNER-DECISIONS row 14 is open)
 *   - "How did you hear about us?" has the four sources added for the Business Profile work, and the
 *     service list still sends the six values it always sent, with a value for every service that has a price page
 *   - the form's contact fields carry autocomplete tokens, and its "Other" option reads inside the acknowledgement
 *     email's sentence
 *   - the quote answer carries clause 1 of the quote terms, qualifiers included
 *   - the unused ContactCTA component stays deleted
 *
 * Node's built-in runner, through tsx:
 *
 *   npm test
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { BUSINESS, FULL_ADDRESS, MAP_LINKS, OPENING_HOURS_TEXT } from '@/data/business';
import FindUs from '@/components/FindUs';
import MobileContactBar from '@/components/MobileContactBar';
import VisitStudio from '@/components/VisitStudio';
import { CLOSED_DAYS_TEXT, HOURS_LINE, closedDaysOf, closedDaysText } from '@/components/studio-hours';
import { clause } from '@/data/faqs/terms-clauses';
import ContactForm from '@/app/get-in-touch-pretoria/ContactForm';
import { FAQS, HEARD_VIA_OPTIONS, HOURS_ROWS, SERVICE_GROUPS } from '@/app/get-in-touch-pretoria/content';
import { metadata as contactMetadata } from '@/app/get-in-touch-pretoria/layout';

// The components in this repo are written for the automatic JSX runtime. tsx compiles them with the
// classic one, so React has to be in scope to render them here (the other suites do the same).
(globalThis as unknown as { React: typeof React }).React = React;

const ROOT = process.cwd();
const html = (element: React.ReactElement) => renderToString(element);
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
/** The same escaping React uses in an attribute, so a link can be looked for in the markup. */
const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
/** Source without its comments, so a rule about the code is not tripped by a sentence in a comment. */
const code = (rel: string) => read(rel).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

describe('the opening hours come from business.ts', () => {
  test('the hours list on the contact page is built from BUSINESS.openingHours, in the 24-hour format', () => {
    for (const entry of BUSINESS.openingHours) {
      const row = HOURS_ROWS.find((r) => r.label.startsWith(entry.days[0]));
      assert.ok(row, `no row for ${entry.days[0]}`);
      assert.equal(row.value, `${entry.opens}–${entry.closes}`);
    }
    assert.deepEqual(
      HOURS_ROWS.filter((r) => r.value === 'Closed').map((r) => r.label),
      ['Sunday'],
      'every day that business.ts does not list is shown as closed, and only Sunday is not listed',
    );
  });

  test('the FAQ answer about opening hours reads OPENING_HOURS_TEXT', () => {
    const answer = FAQS.find((f) => /opening hours/i.test(f.question))?.answer ?? '';
    assert.ok(answer.includes(OPENING_HOURS_TEXT), answer);
  });

  test('no 12-hour time is typed anywhere in the pages, components, data or guides', () => {
    const walk = (dir: string): string[] =>
      fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
        const rel = `${dir}/${e.name}`;
        if (e.isDirectory()) return walk(rel);
        return /\.(tsx?|mdx?)$/.test(e.name) && !/\.test\./.test(e.name) ? [rel] : [];
      });
    const twelveHour = /\b\d{1,2}(?::\d{2})?\s?(?:AM|PM)\b/;
    const bad = ['src/app', 'src/components', 'src/data', 'src/content']
      .flatMap(walk)
      .filter((f) => twelveHour.test(fs.readFileSync(path.join(ROOT, f), 'utf8')));
    assert.deepEqual(bad, [], `Write the hours once, in business.ts: ${bad.join(', ')}`);
  });
});

describe('the closed days are worked out from the opening hours', () => {
  const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  test('with the hours in business.ts only Sunday is closed, and the hours line says so', () => {
    assert.equal(CLOSED_DAYS_TEXT, 'Sundays');
    assert.ok(HOURS_LINE.startsWith(OPENING_HOURS_TEXT));
    assert.ok(HOURS_LINE.endsWith('Closed on Sundays.'), HOURS_LINE);
  });

  test('a day with hours is open and a day without hours is closed, whatever the hours are', () => {
    assert.deepEqual(closedDaysOf([{ days: WEEK }]), []);
    assert.deepEqual(closedDaysOf([{ days: WEEK.slice(0, 5) }, { days: ['Sunday'] }]), ['Saturday']);
    assert.deepEqual(closedDaysOf([{ days: WEEK.slice(0, 5) }]), ['Saturday', 'Sunday']);
    assert.equal(closedDaysText([]), '');
    assert.equal(closedDaysText(['Sunday']), 'Sundays');
    assert.equal(closedDaysText(['Saturday', 'Sunday']), 'Saturdays and Sundays');
    assert.equal(closedDaysText(['Wednesday', 'Saturday', 'Sunday']), 'Wednesdays, Saturdays and Sundays');
  });

  test('the studio block and the contact page never type a closed day by name', () => {
    for (const file of [
      'src/components/FindUs.tsx',
      'src/components/VisitStudio.tsx',
      'src/app/get-in-touch-pretoria/content.ts',
      'src/app/get-in-touch-pretoria/page.tsx',
    ]) {
      assert.ok(!/Sunday/.test(code(file)), `${file} types "Sunday": read it from studio-hours.ts`);
    }
  });

  test('the FAQ answer names the same closed days as the hours list', () => {
    const answer = FAQS.find((f) => /opening hours/i.test(f.question))?.answer ?? '';
    assert.ok(answer.includes(`closed on ${CLOSED_DAYS_TEXT}`), answer);
  });
});

describe('the mobile contact bar', () => {
  const bar = html(React.createElement(MobileContactBar));

  test('has WhatsApp, Call and Directions', () => {
    for (const label of ['>WhatsApp<', '>Call<', '>Directions<']) assert.ok(bar.includes(label), `${label} is missing`);
    assert.ok(bar.includes(`https://wa.me/${BUSINESS.whatsappNumber}`));
    assert.ok(bar.includes(`tel:${BUSINESS.phoneE164}`));
  });

  test('Directions opens the map link from business.ts, not a copy of it', () => {
    assert.ok(bar.includes(`href="${attr(MAP_LINKS.google)}"`));
  });

  test('the links that leave the site cannot reach back into it', () => {
    const external = [...bar.matchAll(/<a [^>]*target="_blank"[^>]*>/g)].map((m) => m[0]);
    assert.equal(external.length, 2, 'WhatsApp and Directions open a new tab');
    for (const tag of external) assert.ok(/rel="noopener noreferrer"/.test(tag), tag);
  });
});

describe('the map block', () => {
  test('by default the map frame is in the page and the browser loads it lazily', () => {
    const out = html(React.createElement(FindUs));
    assert.ok(/<iframe[^>]*loading="lazy"/.test(out));
    assert.ok(out.includes('id="find-us-heading"'), 'the web design page test reads this id');
  });

  test('in click mode there is no frame, and no request to Google, until the button is pressed', () => {
    const out = html(React.createElement(FindUs, { mapLoad: 'click' }));
    assert.ok(!/<iframe/.test(out));
    assert.ok(!out.includes('output=embed'), 'the embed address is not in the markup');
    assert.ok(out.includes('Show the map'));
  });

  test('the three directions links come from business.ts', () => {
    const out = html(React.createElement(FindUs));
    for (const url of [MAP_LINKS.google, MAP_LINKS.apple, MAP_LINKS.waze]) assert.ok(out.includes(`href="${attr(url)}"`), url);
  });

  test('FindUs is a server component, and the button is the only client code in the block', () => {
    const useClient = /^\s*['"]use client['"]/m;
    assert.ok(!useClient.test(read('src/components/FindUs.tsx')), 'the home page and the web design page would hydrate it');
    assert.ok(useClient.test(read('src/components/MapOnDemand.tsx')), 'the button needs state');
    assert.ok(!/<iframe/.test(read('src/components/MapOnDemand.tsx')), 'the cookie policy test wants the one embed in FindUs.tsx');
  });

  test('when the map appears it is a named group that takes focus, so keyboard and screen reader users keep their place', () => {
    const gate = code('src/components/MapOnDemand.tsx');
    assert.ok(/role="group"/.test(gate) && /aria-label=\{label\}/.test(gate) && /tabIndex=\{-1\}/.test(gate));
    assert.ok(/\.focus\(\)/.test(gate));
    assert.ok(/focus-visible:outline/.test(gate), 'a visible ring when focus arrives from the keyboard');
  });
});

describe('the "Visit the studio" block', () => {
  for (const variant of ['full', 'compact'] as const) {
    test(`${variant}: address with the building, hours, Closed on Sundays, and visits by arrangement`, () => {
      const out = html(React.createElement(VisitStudio, { variant }));
      for (const fact of [FULL_ADDRESS, OPENING_HOURS_TEXT, 'Closed on Sundays', 'By arrangement. Please arrange a time first.']) {
        assert.ok(out.includes(fact), `${variant} is missing "${fact}"`);
      }
    });
  }

  test('the home page and web design page block (FindUs on its own) says visits are by arrangement too', () => {
    assert.ok(html(React.createElement(FindUs)).includes('By arrangement. Please arrange a time first.'));
  });

  test('only the full variant explains remote work, and it does not state parking, an entrance or drive times', () => {
    const full = html(React.createElement(VisitStudio, { variant: 'full' }));
    const compact = html(React.createElement(VisitStudio, { variant: 'compact' }));
    assert.ok(full.includes('Not in Pretoria?') && !compact.includes('Not in Pretoria?'));
    for (const out of [full, compact]) {
      assert.ok(!/parking|entrance|floor|suite|minutes|landmark|turn-?off/i.test(out.replace(/<[^>]+>/g, ' ')), 'the owner has not supplied these facts');
    }
  });

  test('remote work is an offer, not a claim that the studio has clients across South Africa (OWNER-DECISIONS row 14)', () => {
    const full = html(React.createElement(VisitStudio, { variant: 'full' })).replace(/<[^>]+>/g, ' ');
    assert.ok(/elsewhere in South Africa, you can work with us/.test(full));
    assert.ok(!/clients across South Africa/i.test(full));
    for (const f of FAQS) assert.ok(!/clients across South Africa/i.test(f.answer), f.question);
  });
});

describe('the enquiry form', () => {
  const heard = HEARD_VIA_OPTIONS.map((o) => o.label);
  const services = SERVICE_GROUPS.flatMap((g) => g.services);
  const form = html(
    React.createElement(ContactForm, {
      serviceGroups: SERVICE_GROUPS,
      budgetOptions: [{ value: 'x', label: 'x' }],
      heardViaOptions: HEARD_VIA_OPTIONS,
    }),
  );

  test('"How did you hear about us?" has the four sources the Business Profile work added', () => {
    for (const label of ['Google Maps or Business Profile', 'Directory or listing site', 'ChatGPT or another AI assistant', 'WhatsApp message']) {
      assert.ok(heard.includes(label), label);
    }
  });

  test('the original sources keep the values they have always sent', () => {
    for (const value of ['google', 'social', 'referral', 'portfolio', 'event', 'other']) {
      assert.ok(HEARD_VIA_OPTIONS.some((o) => o.value === value), value);
    }
  });

  test('the six original services keep their values, and the services the site sells are on the list', () => {
    for (const value of ['Logo Design', 'Brand Identity', 'Website Design', 'Print Design', 'Packaging Design', 'Social Media Design']) {
      assert.ok(services.some((s) => s.value === value), value);
    }
    for (const value of ['Photography', 'Videography', 'Video Editing', 'Digital Marketing', 'Company Profile Design', 'Mobile App Development']) {
      assert.ok(services.some((s) => s.value === value), value);
    }
    assert.equal(new Set(services.map((s) => s.value)).size, services.length, 'a value appears twice');
  });

  test('online shops, website maintenance and the other services with a price page of their own are on the list', () => {
    for (const value of [
      'E-commerce Website',
      'Website Maintenance',
      'Custom Development',
      'Online Advertising',
      'Email Marketing',
      'Content Marketing',
      'Copy Editing and Proofreading',
      'Transcription',
      'Event Branding Design',
    ]) {
      assert.ok(services.some((s) => s.value === value), value);
    }
  });

  test('no value starts with an acronym, because the acknowledgement email lowercases it into a sentence', () => {
    for (const s of services) assert.ok(!/^[A-Z]{2,}\b/.test(s.value), `${s.value} would be sent as "${s.value.toLowerCase()}"`);
  });

  test('"Other" keeps its label but sends "Something else", so the email reads "about something else"', () => {
    const last = SERVICE_GROUPS[SERVICE_GROUPS.length - 1];
    assert.deepEqual(last.services, [{ value: 'Something else', label: 'Other' }]);
    assert.ok(!services.some((s) => s.value === 'Other'), 'a bare "Other" would read "about other"');
    assert.ok(form.includes('<option value="Something else">Other</option>'));
  });

  test('the name, email and phone fields carry autocomplete tokens (WCAG 1.3.5)', () => {
    for (const [id, token] of [['name', 'name'], ['email', 'email'], ['phone', 'tel']]) {
      const tag = form.match(new RegExp(`<input[^>]*id="${id}"[^>]*>`))?.[0] ?? '';
      assert.ok(tag.includes(`autoComplete="${token}"`), `${id}: ${tag}`);
    }
  });

  test('the success message does not promise a reply channel the visitor did not choose', () => {
    assert.ok(!/reply by email/i.test(read('src/app/get-in-touch-pretoria/ContactForm.tsx')));
  });
});

describe('the contact page copy', () => {
  test('the quote answer carries clause 1 of the quote terms, qualifiers included, and does not repeat the hero sentence', () => {
    const answer = FAQS.find((f) => /get a quote/i.test(f.question))?.answer ?? '';
    assert.ok(answer.includes(clause(1)), answer);
    assert.ok(answer.includes('within that period') && answer.includes('changes only if the scope changes'));
    assert.ok(!answer.includes('pin the scope down'), 'the hero already says this');
  });

  test('the hero sentence about the reply appears once on the page, not again in a FAQ', () => {
    const sentence = 'We reply with a quote, or with a few questions if we need to pin the scope down first.';
    const hero = read('src/app/get-in-touch-pretoria/page.tsx');
    assert.equal(hero.split(sentence).length - 1, 1, 'the hero says it once');
    for (const f of FAQS) assert.ok(!f.answer.includes(sentence), f.question);
  });

  test('the title names the place, stays under 60 characters with the suffix, and does not go after the home page head term', () => {
    const title = String(contactMetadata.title);
    assert.ok(/Waterkloof Glen/.test(title), title);
    assert.ok(!/graphic design/i.test(title), 'the head term belongs to the home page (CRITIC section 2)');
    assert.ok(!/2026/.test(title));
    assert.ok(`${title} | WL CreationX`.length <= 60, `${title} | WL CreationX`);
  });
});

describe('the unused ContactCTA component', () => {
  test('stays deleted', () => {
    assert.ok(!fs.existsSync(path.join(ROOT, 'src/components/ContactCTA.tsx')));
  });
});
