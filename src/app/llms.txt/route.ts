/**
 * /llms.txt: a machine-readable site overview for AI assistants and answer engines (the llms.txt
 * convention, llmstxt.org). Everything stated here is also visible on the site itself; this is a map,
 * not a separate content channel.
 *
 * The file is generated. src/lib/site-routes.ts lists every public URL (the same list that builds
 * sitemap.xml) and src/lib/llms.ts turns it into text, so a new page or guide appears here without
 * anyone editing this file. Do not add lines by hand: put the page in the registry instead.
 */
import { buildLlmsTxt } from '@/lib/llms';
import { siteRoutes } from '@/lib/site-routes';

export const dynamic = 'force-static';

export function GET() {
  return new Response(buildLlmsTxt(siteRoutes()), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
