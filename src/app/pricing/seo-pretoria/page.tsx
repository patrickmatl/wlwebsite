import Link from 'next/link';
import FaqSection from '@/components/FaqSection';
import GetInTouchButton from '@/components/GetInTouchButton';
import GetStartedButton from '@/components/GetStartedButton';
import PackageCard from '@/components/PackageCard';
import RelatedServices from '@/components/RelatedServices';
import { ADD_ONS, FAQS, INTRO, PACKAGES, PRICES, RELATED_SERVICES, seoServiceSchema } from './content';

const BLOG = '/creative-industry-blog-pretoria';
const LINK = 'text-[#FFD700] underline underline-offset-2 hover:text-white';

export default function SEOPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-4 md:p-24">
      {/* The Service node. The FAQPage node comes from the FaqSection below, built from the visible FAQS array. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: seoServiceSchema() }} />
      <div className="z-10 w-full max-w-5xl items-center justify-between text-sm">
        {/* The breadcrumb comes from the site layout; a second one here would duplicate it. */}
        <h1 className="text-4xl md:text-6xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] via-[#FFC000] to-[#FFB000] mt-8 mb-4">
          SEO Services in Pretoria
        </h1>

        <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
          {INTRO.map((paragraph) => (
            <p key={paragraph} className="text-xl text-white/80">
              {paragraph}
            </p>
          ))}
        </div>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-[#FFD700]">SEO packages and prices</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.name} {...pkg} service="SEO" cta="Enquire" />
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-[#FFD700]">SEO services you can buy on their own</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ADD_ONS.map((service) => (
              <div
                key={service.name}
                className="bg-zinc-900/50 backdrop-blur-sm rounded-xl p-6 border border-[#FFD700]/20 hover:border-[#FFD700]/40 transition-colors"
              >
                <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
                <p className="text-[#FFD700] font-bold mb-2">{service.price}</p>
                <ul className="list-disc list-inside space-y-1 text-white/60">
                  {service.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {/* The visible label is short. GetStartedButton adds the service name to the accessible name
                    ("Enquire: Technical SEO audit"), so four buttons are not all just "Enquire" in a list of buttons. */}
                <GetStartedButton
                  packageName={service.name}
                  packagePrice={service.price}
                  service="SEO"
                  label="Enquire"
                  className="mt-4 w-full"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-[#FFD700]">Where to start</h2>
          <div className="max-w-3xl mx-auto space-y-4 text-lg text-white/80">
            <p>
              If you are not sure what is wrong with your site, a technical SEO audit starts at {PRICES.audit} and can be bought on
              its own, so you can see what needs fixing before you start a monthly package.
            </p>
            <p>
              If customers find you by searching for something near them, look at local SEO setup, which starts at {PRICES.local}. Our{' '}
              <Link href={`${BLOG}/google-business-profile-guide-south-africa`} className={LINK}>
                Google Business Profile guide
              </Link>{' '}
              shows what you can do yourself first.
            </p>
            <p>
              Online shops have their own item, e-commerce SEO, which starts at {PRICES.ecommerce}. If only a few pages need work,
              content optimisation starts at {PRICES.contentPerPage}.
            </p>
            <p>
              If you would rather try the basics first, our{' '}
              <Link href={`${BLOG}/seo-tips-for-small-businesses-south-africa`} className={LINK}>
                SEO tips for small businesses
              </Link>{' '}
              walk through them.
            </p>
            <p>
              Before you compare quotes, our guide to{' '}
              <Link href={`${BLOG}/seo-cost-south-africa`} className={LINK}>
                what SEO costs in South Africa
              </Link>{' '}
              explains what each package includes and what a proposal should list.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-[#FFD700]">SEO for businesses outside Pretoria</h2>
          <div className="max-w-3xl mx-auto text-lg text-white/80">
            <p>
              SEO work is done online, so you do not need to be in Pretoria to hire us. You can work with us by video call from
              anywhere in South Africa. If you are in the Pretoria area, including Centurion and Pretoria East, you are also welcome
              to meet us at the studio in Waterkloof Glen. If you need us at your premises outside Pretoria, that is by
              arrangement. We cost the travel and agree it with you before anything is booked.
            </p>
          </div>
        </section>

        {/* Every answer is open. FaqSection writes the one FAQPage JSON-LD node from the same FAQS array. */}
        <FaqSection
          heading="Questions about SEO in Pretoria"
          faqs={FAQS}
          variant="list"
          className="mb-16 [&>h2]:font-space-grotesk [&>h2]:text-center"
        />

        <RelatedServices currentService="SEO services" services={RELATED_SERVICES} />

        <div className="text-center mt-12">
          <GetInTouchButton />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center mt-6">
          <p className="text-neutral-400 text-sm">
            See everything WL CreationX does on the{' '}
            <Link href="/" className="text-[#FFD700] underline underline-offset-2 hover:text-white">
              homepage
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
