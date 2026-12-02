/**
 * robots.txt guard.
 *
 * A Disallow line is a prefix match, so one careless rule can hide a whole
 * family of public pages from every crawler without any error anywhere. The old
 * rule '/studio' would have blocked a future /studio-photography-pretoria page.
 * These checks fail if a page the sitemap lists is ever caught by a rule, and if
 * the private areas stop being blocked.
 *
 *   npm test
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import robots from '@/app/robots';
import { siteRoutes, BLOG_PATH } from '@/lib/site-routes';

type Rule = { userAgent?: string | string[]; allow?: string | string[]; disallow?: string | string[] };

const asList = (v: string | string[] | undefined): string[] => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

const config = robots();
const rules = (Array.isArray(config.rules) ? config.rules : [config.rules]) as Rule[];

/** The way Google reads a path rule: a prefix, or an exact match when the rule ends in $. */
function blockedBy(rule: string, pathname: string): boolean {
  if (rule === '') return false;
  if (rule.endsWith('$')) return pathname === rule.slice(0, -1);
  return pathname.startsWith(rule);
}

describe('robots.txt', () => {
  test('every rule set blocks the same private paths and nothing public', () => {
    const publicPaths = new Set<string>(['/', BLOG_PATH, '/sitemap.xml', '/llms.txt']);
    for (const route of siteRoutes()) publicPaths.add(route.path);
    assert.ok(publicPaths.size > 100, 'the route registry looks empty');

    for (const rule of rules) {
      const agent = asList(rule.userAgent).join(',') || '*';
      for (const pattern of asList(rule.disallow)) {
        for (const pathname of publicPaths) {
          assert.ok(
            !blockedBy(pattern, pathname) && !blockedBy(pattern, `${pathname}/`),
            `robots rule "${pattern}" for ${agent} blocks the public page ${pathname}`,
          );
        }
      }
    }
  });

  test('the CRM, client area, share links and API stay blocked', () => {
    const star = rules.find((r) => asList(r.userAgent).includes('*'));
    assert.ok(star, 'there is no rule set for all crawlers');
    const disallow = asList(star.disallow);
    const blocked = (pathname: string) => disallow.some((pattern) => blockedBy(pattern, pathname));
    for (const pathname of ['/studio', '/studio/', '/studio/quotes/new', '/portal', '/portal/login', '/q/abc123', '/i/abc123', '/api/chat']) {
      assert.ok(blocked(pathname), `${pathname} is no longer blocked`);
    }
    // The prefix trap: a public page that merely starts with the same letters must stay crawlable.
    for (const pathname of ['/studio-photography-pretoria', '/portal-design-pretoria', '/index-design-pretoria']) {
      assert.ok(!blocked(pathname), `${pathname} would be blocked by a prefix rule`);
    }
  });

  test('the sitemap is announced and the host is the live domain', () => {
    assert.equal(config.sitemap, 'https://wlcreationx.co.za/sitemap.xml');
    assert.equal(config.host, 'https://wlcreationx.co.za');
  });
});
