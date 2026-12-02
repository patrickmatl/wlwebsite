import { Metadata } from 'next';
import { BUSINESS } from '@/data/business';

// Owner decision D9: this page lists no roles, so it stays out of search results
// (and out of the sitemap). Do not list a position here until the owner confirms
// a real vacancy, and never add benefits or hiring claims that are not confirmed.
export const metadata: Metadata = {
  title: 'Send Us Your Portfolio',
  description:
    'No positions are listed at the moment. If you would like WL CreationX to know about your work, email your CV and portfolio.',
  alternates: {
    canonical: 'https://wlcreationx.co.za/join-our-team-pretoria',
  },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
};

const toSend = [
  'Your name and a way to reach you',
  'Your CV',
  'A link to your portfolio, or a few samples of your work',
  'A few lines on the work you want to do',
];

export default function CareersPage() {
  const email = BUSINESS.careersEmail;

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="relative py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFD700]/10 to-black opacity-30" />
        <div className="relative z-10 container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] to-[#FFA500]">
            Send us your portfolio
          </h1>
          <p className="text-xl text-gray-300 mb-6">
            No positions are listed at the moment. If your work is in graphic design, branding, web design, packaging,
            video or photography and you would like us to know about it, email your CV and a link to your portfolio.
          </p>
          <p className="text-gray-400 mb-12">
            WL CreationX is a studio at {BUSINESS.address.street}, {BUSINESS.address.suburb}, {BUSINESS.address.city},
            founded in {BUSINESS.foundedYear}.
          </p>

          <div className="bg-zinc-900 rounded-xl border border-[#FFD700]/20 p-8">
            <h2 className="text-2xl font-bold mb-4 text-[#FFD700]">What to send</h2>
            <ul className="space-y-3 mb-8">
              {toSend.map((item) => (
                <li key={item} className="flex items-start text-gray-300">
                  <span className="text-[#FFD700] mr-2">•</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-gray-400 mb-2">Email it to</p>
            <a
              href={`mailto:${email}`}
              className="text-2xl text-[#FFD700] hover:text-[#FFA500] transition-colors duration-300"
            >
              {email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
