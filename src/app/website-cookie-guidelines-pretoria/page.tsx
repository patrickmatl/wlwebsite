import { Metadata } from 'next';
import { BUSINESS, FULL_ADDRESS } from '@/data/business';

export const metadata: Metadata = {
  title: 'Cookie Policy | How This Site Uses Cookies',
  description: 'How WL CreationX uses cookies on wlcreationx.co.za, the cookies the site sets, and how you can manage or disable them.',
  alternates: {
    canonical: 'https://wlcreationx.co.za/website-cookie-guidelines-pretoria',
  },
  openGraph: {
    title: 'Cookie Policy | How This Site Uses Cookies',
    description: 'How WL CreationX uses cookies on wlcreationx.co.za, the cookies the site sets, and how you can manage or disable them.',
    url: 'https://wlcreationx.co.za/website-cookie-guidelines-pretoria',
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: ['/images/og-image.jpg'],
  },
};

/*
  What this page says about cookies is what the site's own code does, and no
  more. The code sets sign-in cookies (src/lib/server/auth.ts and
  src/app/api/studio/route.ts): an httpOnly session cookie that keeps a client
  signed in to the client portal, and the studio's own sign-in cookies. It has
  no analytics, advertising, social media or consent code, and it stores no
  language or theme preference. So the page lists no Google Analytics, no
  marketing or advertising cookies and no preference cookies, and it makes no
  compliance claim (hard rules 5 and 7, owner decision D18).

  One third party is real: src/components/FindUs.tsx embeds a Google Map, which
  appears on the home page, the contact page and the web design page. Google may
  set its own cookies when the map loads, so section 3 says so. The test in
  src/data/faqs/faq-integrity.test.ts fails if code that sets a cookie, loads
  analytics or embeds another third party is added, and the page must then be
  edited in the same change. See the owner inputs in the W14 report.
*/
export default function CookiePolicy() {
  // No visible "last updated" date on this page for now. The old one was out of
  // date, so it was removed. A date comes back from the page dates data, never typed here.

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative pt-28 pb-20">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 to-black" />
        <div className="relative z-10 container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-[#FFD700]">Cookie Policy</h1>
          <p className="text-gray-300">How this website uses cookies, and how you can manage them.</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-invert max-w-none">
            <div className="mb-12">
              <p className="text-lg text-gray-300 leading-relaxed">
                This Cookie Policy explains how WL CreationX (Registration Number: K2016514024) ("we", "us", "our") uses cookies on our website. By using our website, you consent to the use of cookies as described in this policy.
              </p>
            </div>

            <div className="space-y-12">
              {[
                {
                  title: 'What Are Cookies?',
                  content: `Cookies are small text files that a website places on your device. A website uses them to remember something between page visits, such as the fact that you have signed in.`
                },
                {
                  title: 'Cookies We Set',
                  content: `The code of our website sets cookies only when someone signs in, for example a client signing in to the client portal. The sign-in cookie works like this:

• It is set after you open the sign-in link we email you
• It keeps you signed in as you move between pages
• We do not use it for advertising or to follow you across other websites`
                },
                {
                  title: 'Third-Party Cookies',
                  content: `Some pages show an embedded Google Map of our studio. When the map loads, Google may set its own cookies on your device. We do not control those cookies, and Google's own policies explain how it uses them.`
                },
                {
                  title: 'Cookie Duration',
                  content: `The sign-in cookie stays on your device until you sign out or until it expires, whichever comes first. Cookies set by Google follow Google's own rules.`
                },
                {
                  title: 'Managing Cookies',
                  content: `You can control cookies through your browser settings:

• Block all cookies
• Delete existing cookies
• Allow cookies from specific sites
• Set cookie preferences

Note: If you block the sign-in cookie, you cannot stay signed in to the client portal.`
                },
                {
                  title: 'Your Consent',
                  content: `By using our website, you consent to our use of cookies as described in this policy. You can withdraw consent by:

• Changing browser settings
• Deleting cookies
• Using cookie management tools`
                },
                {
                  title: 'Updates to This Policy',
                  content: `We may update this Cookie Policy to reflect:

• Changes in our practices
• New regulatory requirements
• Improved functionality

Changes will be effective when posted on the website.`
                },
                {
                  title: 'Contact Information',
                  content: `For questions about our Cookie Policy, contact:

• Company: WL CreationX
• Registration: K2016514024
• Contact: Tebogo Mazibuko
• Email: tebogo@wlcreationx.co.za
• Phone: ${BUSINESS.phoneDisplay}
• Address: ${FULL_ADDRESS}`
                }
              ].map((section, sectionIndex) => (
                <div key={section.title} className="space-y-4">
                  {/* Numbered from the list position, so the numbers can never skip or repeat. */}
                  <h2 className="text-2xl font-bold text-[#FFD700]">{sectionIndex + 1}. {section.title}</h2>
                  <div className="text-gray-300 space-y-4">
                    {section.content.split('\n\n').map((paragraph, index) => (
                      <div key={index}>
                        {paragraph.startsWith('•') ? (
                          <ul className="list-disc pl-5 space-y-2">
                            {paragraph.split('\n').map((item, i) => (
                              <li key={i} className="text-gray-300">
                                {item.replace('• ', '')}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-gray-300">{paragraph}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
