import Link from 'next/link';
import {
  FaEnvelope,
  FaFacebookSquare,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaWhatsapp,
} from 'react-icons/fa';
import FaqSection from '@/components/FaqSection';
import VisitStudio from '@/components/VisitStudio';
import { BUSINESS, FULL_ADDRESS } from '@/data/business';
import ContactForm, { type FormOption } from './ContactForm';
import { FAQS, HEARD_VIA_OPTIONS, HOURS_ROWS, SERVICE_GROUPS } from './content';

/*
  A server component. The form is the only client code on the page (ContactForm.tsx),
  and the page's copy lives in content.ts, so the price catalogue that the FAQ reads
  stays on the server.

  The title and description are in layout.tsx. The FAQ and its FAQPage JSON-LD both come
  from the one FAQS array through FaqSection, and the page adds no other structured data:
  the studio's LocalBusiness node comes from the root layout.
*/

/* How big the visitor thinks the project is. Non-numeric on purpose: no rand amount is typed here. */
const BUDGET_OPTIONS: FormOption[] = [
  { value: 'small', label: 'Small project' },
  { value: 'medium', label: 'Medium project' },
  { value: 'large', label: 'Large project' },
  { value: 'not-sure', label: 'Not sure yet' },
];

const linkClass = 'text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]';

export default function Contact() {
  const [linkedinUrl, instagramUrl, facebookUrl] = [
    BUSINESS.sameAs.find((url) => url.includes('linkedin')),
    BUSINESS.sameAs.find((url) => url.includes('instagram')),
    BUSINESS.sameAs.find((url) => url.includes('facebook')),
  ];

  return (
    <div className="min-h-screen bg-black text-white py-8">
      <div className="max-w-5xl mx-auto px-4 pt-10 md:pt-20 pb-6 text-center">
        <h1 className="font-syne text-4xl md:text-5xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] via-[#FFC000] to-[#FFB000]">
          Contact WL CreationX in Pretoria
        </h1>
        <p className="text-lg text-neutral-300 max-w-2xl mx-auto">
          Tell us what you need. We reply with a quote, or with a few questions if we need to pin the scope down first.
          Prices are published on the{' '}
          <Link href="/pricing" className={linkClass}>
            pricing page
          </Link>
          .
        </p>
      </div>
      <div className="max-w-5xl mx-auto px-4 bg-zinc-900/30 rounded-lg shadow-2xl backdrop-blur-sm">
        <div className="p-6 space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Information section */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-[#FFD700] mb-3">Contact Information</h2>
                <p className="text-gray-300 text-sm mb-4">Call, WhatsApp or email us, or send the form.</p>
              </div>

              {/* Contact Methods */}
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center space-x-2">
                  <FaPhone className="text-[#FFD700] text-lg" />
                  <div>
                    <h3 className="font-semibold text-sm">Call Us</h3>
                    <p className="text-gray-300 text-sm">
                      <a href={`tel:${BUSINESS.phoneE164}`} className="hover:text-[#FFD700] transition-colors">
                        {BUSINESS.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <FaEnvelope className="text-[#FFD700] text-lg" />
                  <div>
                    <h3 className="font-semibold text-sm">Email Us</h3>
                    <p className="text-gray-300 text-sm">
                      <a href={`mailto:${BUSINESS.email}`} className="hover:text-[#FFD700] transition-colors">
                        {BUSINESS.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <FaWhatsapp className="text-[#FFD700] text-lg" />
                  <div>
                    <h3 className="font-semibold text-sm">WhatsApp</h3>
                    <p className="text-gray-300 text-sm">
                      <a
                        href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#FFD700] transition-colors"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <FaMapMarkerAlt className="text-[#FFD700] text-lg" />
                  <div>
                    <h3 className="font-semibold text-sm">Studio</h3>
                    <p className="text-gray-300 text-sm">{FULL_ADDRESS}</p>
                  </div>
                </div>
              </div>

              {/* Business Hours: built from BUSINESS.openingHours, the one source of the hours */}
              <div>
                <h3 className="text-lg font-bold mb-2">Business Hours</h3>
                <dl className="space-y-1 text-sm">
                  {HOURS_ROWS.map((row) => (
                    <div key={row.label} className="flex justify-between">
                      <dt>{row.label}</dt>
                      <dd className="text-[#FFD700]">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-lg font-bold mb-2">Connect With Us</h3>
                <div className="flex space-x-4">
                  {linkedinUrl && (
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WL CreationX on LinkedIn"
                      className="text-[#FFD700] hover:text-[#FFA500] transition-colors"
                    >
                      <FaLinkedin size={20} />
                    </a>
                  )}
                  {instagramUrl && (
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WL CreationX on Instagram"
                      className="text-[#FFD700] hover:text-[#FFA500] transition-colors"
                    >
                      <FaInstagram size={20} />
                    </a>
                  )}
                  {facebookUrl && (
                    <a
                      href={facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WL CreationX on Facebook"
                      className="text-[#FFD700] hover:text-[#FFA500] transition-colors"
                    >
                      <FaFacebookSquare size={20} />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <ContactForm
              serviceGroups={SERVICE_GROUPS}
              budgetOptions={BUDGET_OPTIONS}
              heardViaOptions={HEARD_VIA_OPTIONS}
            />
          </div>

          {/* Visit the studio: address, hours, visits by arrangement, directions and the map */}
          <VisitStudio />

          {/* FAQ: the same array renders the questions and builds the FAQPage JSON-LD */}
          <FaqSection
            heading="Frequently Asked Questions"
            faqs={FAQS}
            variant="list"
            className="border-t border-zinc-800 pt-8"
          />
        </div>
      </div>
    </div>
  );
}
