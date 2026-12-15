/**
 * City hubs (15 Dec 2026). Every area page outside Pretoria carries an "Everything we do for {city}
 * clients" group: the city's own pages first, then the studio page for every other service. This is how
 * each major city in all nine provinces reaches every service without a templated service-by-city page
 * (the domain had a manual action for those; see src/data/area-pages.ts).
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { AREA_PAGES } from '../../data/area-pages';
import { cityHubLinks } from '../../components/AreaLandingPage';

const appDir = path.join(process.cwd(), 'src', 'app');
const exists = (href: string) => fs.existsSync(path.join(appDir, ...href.split('/').filter(Boolean), 'page.tsx'));

describe('city hubs', () => {
  const cities = AREA_PAGES.filter((a) => a.placeName !== 'Pretoria');

  test('every hub link is a real page', () => {
    const bad = cities.flatMap((a) => cityHubLinks(a).filter((l) => !exists(l.href)).map((l) => `${a.slug} -> ${l.href}`));
    assert.deepEqual(bad, []);
  });

  test('no hub links to itself or twice to one page', () => {
    for (const a of cities) {
      const hrefs = cityHubLinks(a).map((l) => l.href);
      assert.ok(!hrefs.includes(`/${a.slug}`), `${a.slug} links to itself`);
      assert.equal(new Set(hrefs).size, hrefs.length, `${a.slug} repeats a link`);
    }
  });

  test('every city reaches all services: its own pages plus the studio pages make 20 or more', () => {
    for (const a of cities) {
      const own = AREA_PAGES.filter((x) => x.placeName === a.placeName).length;
      assert.ok(cityHubLinks(a).length + 1 >= 20, `${a.slug}: ${cityHubLinks(a).length} hub links (${own} own pages)`);
    }
  });

  test('a city page in another city is never in the hub', () => {
    for (const a of cities) {
      const others = new Set(AREA_PAGES.filter((x) => x.placeName !== a.placeName && x.placeName !== 'Pretoria').map((x) => `/${x.slug}`));
      const leaked = cityHubLinks(a).filter((l) => others.has(l.href));
      assert.deepEqual(leaked, [], `${a.slug} hub links another city's page`);
    }
  });
});
