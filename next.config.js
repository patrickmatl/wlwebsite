/** @type {import('next').NextConfig} */
const nextConfig = {
  // @react-pdf ships ESM subpath exports that Next's bundler mangles. Left
  // external, Node loads it directly and the PDF renderer works in the
  // serverless function.
  serverExternalPackages: ['@react-pdf/renderer'],

  /**
   * Server Actions must be told the public hostname, because the site is
   * served through a Cloudflare Worker that rewrites the Host header.
   *
   * Next guards every Server Action POST against CSRF by comparing the
   * browser's Origin header with the Host (or x-forwarded-host) it received.
   * The browser sends Origin: https://wlcreationx.co.za; the Worker forwards
   * the request to wlwebsite-production.up.railway.app with Host rewritten to
   * that hostname (see DNS.md and the hosting notes). Origin and Host no
   * longer match, and Next throws "Invalid Server Actions request." before the
   * action function is ever entered.
   *
   * That single mismatch was the whole studio sign-in failure: the sign-in
   * form is a Server Action, so every valid link died with an unchanging
   * digest, no try/catch around the action could fire because the action was
   * never called, and the same digest survived every redirect-target change
   * because the failure sat upstream of all of them. Ordinary fetches to
   * /api/* routes are not subject to this check, which is why the "email me a
   * link" form and the lead form kept working and only the button on the
   * confirm page broke. The portal sign-in is the same shape and was broken the
   * same way. It was found by capturing the real production error via
   * onRequestError (src/instrumentation.ts) after the message proved
   * unreachable any other way.
   *
   * Listing the public hostnames here tells Next those Origins are ours. The
   * Railway hostname is deliberately absent: no browser ever sends it as an
   * Origin, and allowing it would only widen the check for no benefit.
   */
  experimental: {
    serverActions: {
      allowedOrigins: ['wlcreationx.co.za', 'www.wlcreationx.co.za'],
    },
  },
  images: {
    // Optimization re-enabled: it was disabled sitewide, serving raw files.
    // The Next server on Railway resizes images to AVIF/WebP and caches them
    // (~62 unique source images).
    formats: ['image/avif', 'image/webp'],
    // Optimised images were answering with max-age=60 (Next's default), so a
    // browser had to go back to the server for every resized image once the
    // first minute was up. 30 days suits files that rarely change. When you
    // replace an image, give the new file a new name instead of overwriting
    // the old one, or the old resize can be served until this runs out.
    minimumCacheTTL: 2592000,
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.(mp4|webm|ogg|mp3|wav|flac|aac)(\?.*)?$/,
      type: 'asset/resource',
      generator: {
        filename: 'static/media/[path][name][ext]'
      }
    });
    return config;
  },
  // Handle static file paths
  // NOT 'standalone'. Next's standalone tracer cannot copy the client-reference
  // manifest for a page that sits directly inside a route group — the brackets
  // in `app/studio/(admin)/page.tsx` break the copy and the whole build fails.
  // Railway runs `next start` directly,
  // so standalone buys nothing here and costs a broken deploy.
  poweredByHeader: false,
  reactStrictMode: true,

  /**
   * Permanent (308) redirects for the retired thin-duplicate pages, served as
   * real HTTP redirects at the edge. The page-level redirect() calls remain as
   * a fallback, but statically prerendered pages express those only as a
   * meta-refresh (HTTP 200) — a weaker signal to Google than a real 308.
   */
  async redirects() {
    return [
      // Short link to send clients after a job: opens Google's "write a review"
      // box for the verified Business Profile (place ID in src/data/business.ts).
      // Temporary (307) so the destination can change without browsers caching it.
      {
        source: '/review',
        destination: 'https://search.google.com/local/writereview?placeid=ChIJXVsSSdLHvx4R1BO6ynL82aE',
        permanent: false,
      },
      { source: '/pricing/event-branding-pretoria', destination: '/pricing/event-branding-design-pretoria', permanent: true },
      { source: '/pricing/infographic-design-pretoria', destination: '/pricing/infographic-data-visualization-design-pretoria', permanent: true },
      { source: '/pricing/interactive-digital-publication-design-pretoria', destination: '/pricing/interactive-digital-publication-interactive-pdf-design-pretoria', permanent: true },
      { source: '/pricing/interactive-digital-publications-pretoria', destination: '/pricing/interactive-digital-publication-interactive-pdf-design-pretoria', permanent: true },
      { source: '/pricing/internal-communications-pretoria', destination: '/pricing/internal-communications-design-pretoria', permanent: true },
      { source: '/pricing/investor-relations-pretoria', destination: '/pricing/investor-relations-material-design-services-pretoria', permanent: true },
      { source: '/pricing/presentation-design-pretoria', destination: '/pricing/presentation-design-services-pretoria', permanent: true },
      { source: '/pricing/sustainability-esg-reports-pretoria', destination: '/pricing/sustainability-esg-report-design-services-pretoria', permanent: true },
      { source: '/annual-report-design-and-print-pretoria', destination: '/pricing/annual-report-design-and-print-pretoria', permanent: true },

      /*
       * THE ONE EDITORIAL LINK THAT LANDED ON A 404.
       *
       * An outside blog post links to /the-history-of-graphic-design-in-south-africa/
       * with a descriptive anchor. That path was never a route: the article lives
       * under the blog. The slash variant already 308s to the slash-less path,
       * which was a 404, so the link passed nothing.
       *
       * Next puts its own trailing-slash rule in front of every rule in this
       * list, so the linked URL (with the slash) takes two permanent hops:
       * slash to no slash, then this rule to the article. Both are 308s and
       * the second one cannot loop, because the destination is a different path
       * that no rule in this file matches.
       */
      { source: '/the-history-of-graphic-design-in-south-africa', destination: '/creative-industry-blog-pretoria/the-history-of-graphic-design-in-south-africa', permanent: true },

      /*
       * LEGACY URL RECOVERY.
       *
       * Search Console still holds URLs from the pre-remediation site — it
       * reported /services/branding and /blog/digital-marketing-south-africa
       * as "Excluded by noindex", and /locations/ekurhuleni/packaging-design-company
       * and /locations/boksburg/website-design-company as 404s. Those are the
       * old cloaked doorway patterns. Any residual links pointing at them
       * currently die on a 404; these 308s route them to the closest real page
       * so the equity lands somewhere useful instead of being lost.
       *
       * Ordering matters: specific rules first, wildcards last.
       */
      /*
       * AREA PAGES (2026-11-27).
       *
       * The real area landing pages are /graphic-design-centurion,
       * /graphic-design-pretoria-east, /graphic-design-midrand and
       * /graphic-design-johannesburg (src/data/area-pages.ts). The templated
       * /[city]/[service] pages for those places were noindexed near-duplicates.
       * They now 301 to the page that actually serves the area, so any link
       * value they hold lands somewhere that can rank.
       *
       * /service-areas-pretoria/pretoria was a second "Pretoria graphic design"
       * page competing with the homepage for the site's main keyword, so it
       * folds into the homepage. /service-areas-pretoria/johannesburg is
       * replaced by the Johannesburg landing page.
       */
      { source: '/service-areas-pretoria/pretoria', destination: '/', permanent: true },
      { source: '/service-areas-pretoria/johannesburg', destination: '/graphic-design-johannesburg', permanent: true },
      // Cape Town and Durban had thin templated pages here; their hand-written
      // pages replace them (2026-11-27).
      { source: '/service-areas-pretoria/cape-town', destination: '/graphic-design-cape-town', permanent: true },
      { source: '/service-areas-pretoria/durban', destination: '/graphic-design-durban', permanent: true },
      /*
       * WEB DESIGN DOORWAY URLS (2026-12-01).
       *
       * These seven used to fall through to the wildcards below and land on a
       * graphic design page, even though a web design page for the same place
       * exists. A search for web design should end on the web design page.
       * Rosebank is a Johannesburg suburb with no page of its own, so it goes to
       * the Johannesburg page, the same as Sandton. (/pretoria/web-design is the
       * eighth. It goes to the Pretoria web design page, a few lines down.)
       *
       * They must stay ABOVE the wildcards: the first matching rule wins.
       */
      { source: '/centurion/web-design', destination: '/web-design-centurion', permanent: true },
      { source: '/menlyn/web-design', destination: '/web-design-pretoria-east', permanent: true },
      { source: '/johannesburg/web-design', destination: '/web-design-johannesburg', permanent: true },
      { source: '/sandton/web-design', destination: '/web-design-johannesburg', permanent: true },
      { source: '/rosebank/web-design', destination: '/web-design-johannesburg', permanent: true },
      { source: '/cape-town/web-design', destination: '/web-design-cape-town', permanent: true },
      { source: '/durban/web-design', destination: '/web-design-durban', permanent: true },
      { source: '/cape-town/:service*', destination: '/graphic-design-cape-town', permanent: true },
      { source: '/durban/:service*', destination: '/graphic-design-durban', permanent: true },
      { source: '/centurion/:service*', destination: '/graphic-design-centurion', permanent: true },
      { source: '/menlyn/:service*', destination: '/graphic-design-pretoria-east', permanent: true },
      { source: '/sandton/:service*', destination: '/graphic-design-johannesburg', permanent: true },
      { source: '/rosebank/:service*', destination: '/graphic-design-johannesburg', permanent: true },
      { source: '/johannesburg/:service*', destination: '/graphic-design-johannesburg', permanent: true },
      { source: '/pretoria/graphic-design', destination: '/pricing/graphic-design-pretoria', permanent: true },
      // A web design URL ends on the web design page. /pricing/website-design-pretoria
      // answers price and package questions and keeps its own URL.
      { source: '/pretoria/web-design', destination: '/web-design-pretoria', permanent: true },
      { source: '/pretoria/branding', destination: '/branding-solutions-pretoria', permanent: true },
      { source: '/pretoria/packaging-design', destination: '/pricing/packaging-design-pretoria', permanent: true },
      { source: '/pretoria/marketing-materials', destination: '/pricing/marketing-materials-pretoria', permanent: true },

      /*
       * RETIRED SERVICE PAGES (2026-12-01).
       *
       * /digital-marketing-services-pretoria/{service} was a dynamic route that
       * rendered five templated pages: about 280 words each, an "Available
       * Locations" block for four cities and the brand name twice in the title.
       * They were indexable and nothing on the site linked to them, and each
       * service already has a hand-written page. The route and its data are
       * deleted, so each old URL now sends visitors and any link value to the
       * page that does the job. Web design goes to the web design page, not to
       * the price page.
       */
      { source: '/digital-marketing-services-pretoria/graphic-design', destination: '/pricing/graphic-design-pretoria', permanent: true },
      { source: '/digital-marketing-services-pretoria/web-design', destination: '/web-design-pretoria', permanent: true },
      { source: '/digital-marketing-services-pretoria/branding', destination: '/branding-solutions-pretoria', permanent: true },
      { source: '/digital-marketing-services-pretoria/packaging-design', destination: '/pricing/packaging-design-pretoria', permanent: true },
      { source: '/digital-marketing-services-pretoria/marketing-materials', destination: '/pricing/marketing-materials-pretoria', permanent: true },

      /*
       * VISUAL COMMUNICATION PAGE (2026-12-01).
       *
       * /visual-communication-services-pretoria is retired. The page file is
       * deleted and the single items it listed now sit on the graphic design
       * price page, so this URL sends visitors and any link value there. The
       * sitemap and internal links should name the new address, not rely on
       * this rule.
       */
      { source: '/visual-communication-services-pretoria', destination: '/pricing/graphic-design-pretoria', permanent: true },

      // Old /services/* pages -> their real equivalents
      { source: '/services/branding', destination: '/branding-solutions-pretoria', permanent: true },
      { source: '/services/logo-design', destination: '/logo-design-pretoria', permanent: true },
      { source: '/services/graphic-design', destination: '/pricing/graphic-design-pretoria', permanent: true },
      { source: '/services/web-design', destination: '/web-design-pretoria', permanent: true },
      { source: '/services/website-design', destination: '/web-design-pretoria', permanent: true },
      { source: '/services/packaging-design', destination: '/pricing/packaging-design-pretoria', permanent: true },
      { source: '/services/photography', destination: '/photography-services-pretoria', permanent: true },
      { source: '/services/video', destination: '/videography-services-pretoria', permanent: true },
      { source: '/services/digital-marketing', destination: '/digital-marketing-services-pretoria', permanent: true },
      { source: '/services/seo', destination: '/pricing/seo-pretoria', permanent: true },
      { source: '/services', destination: '/pricing', permanent: true },
      { source: '/services/:slug*', destination: '/pricing', permanent: true },

      // Old /blog/* -> the real blog route
      { source: '/blog', destination: '/creative-industry-blog-pretoria', permanent: true },
      { source: '/blog/:slug*', destination: '/creative-industry-blog-pretoria', permanent: true },

      // Old cloaked doorway pattern /locations/{city}/{service}-company
      { source: '/locations', destination: '/service-areas-pretoria', permanent: true },
      { source: '/locations/:city', destination: '/service-areas-pretoria', permanent: true },
      { source: '/locations/:city/:service*', destination: '/service-areas-pretoria', permanent: true },

      // Other legacy top-level URLs that were linked across the old site
      { source: '/about', destination: '/about-graphic-design-company-pretoria', permanent: true },
      { source: '/about-us', destination: '/about-graphic-design-company-pretoria', permanent: true },
      { source: '/contact', destination: '/get-in-touch-pretoria', permanent: true },
      { source: '/contact-us', destination: '/get-in-touch-pretoria', permanent: true },
      { source: '/portfolio', destination: '/project-showcase-pretoria', permanent: true },
      { source: '/portfolio/:slug*', destination: '/project-showcase-pretoria', permanent: true },
      { source: '/case-studies', destination: '/project-showcase-pretoria', permanent: true },
      { source: '/case-studies/:slug*', destination: '/project-showcase-pretoria', permanent: true },
      { source: '/privacy-policy', destination: '/data-protection-policy-pretoria', permanent: true },
      { source: '/terms', destination: '/legal-terms-pretoria', permanent: true },
      { source: '/terms-of-service', destination: '/legal-terms-pretoria', permanent: true },
    ];
  },

  /**
   * Browser security headers, on every response (pages, assets, API).
   *
   * Deliberately NOT here:
   *  - Strict-Transport-Security. Cloudflare terminates HTTPS in front of this
   *    app (see src/middleware.ts), so HSTS is switched on there, once, for the
   *    whole domain. Setting it here too would give one policy two sources
   *    with different settings, and the origin cannot tell whether a visitor
   *    came in over HTTPS. The steps are in the off-site checklist.
   *  - Content-Security-Policy. Every page carries inline JSON-LD and Next's
   *    own inline scripts, so a policy that still blocks something useful
   *    needs a fresh nonce per request. That would stop Next prerendering the
   *    pages, which is a bigger cost than the protection is worth here.
   *
   * What these four do:
   *  - nosniff: a file is only ever treated as the type the server declared.
   *  - SAMEORIGIN: other sites cannot put WL pages inside a frame. The only
   *    frame the site uses is its own embed of Google Maps, which this does
   *    not affect.
   *  - Referrer-Policy: other sites receive our origin, not the full path
   *    and query of the page the visitor came from.
   *  - Permissions-Policy: the site never asks for camera, microphone or
   *    location, so the browser is told to refuse them for the page and for
   *    anything embedded in it.
   */
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
