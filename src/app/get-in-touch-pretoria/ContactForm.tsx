'use client';

import { useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { FaEnvelope, FaPhone, FaWhatsapp } from 'react-icons/fa';
import { BUSINESS } from '@/data/business';

/**
 * The enquiry form on /get-in-touch-pretoria.
 *
 * It posts to /api/leads (src/app/api/leads/route.ts), the same endpoint the package
 * enquiry modal uses. The fields, their names, which of them are required and the body
 * that is sent are exactly what the page has always sent. What changed in the move to
 * this file: the option lists arrive as props from page.tsx (so this client file does not
 * pull the price catalogue into the browser), a failed send now shows the phone and
 * WhatsApp fallback instead of a raw browser error, and the messages are announced to
 * screen readers.
 *
 * The server only requires name, email and details. The service, timeline, budget and
 * "heard about us via" values are free text to it: the first three are stored as they
 * come, and the last is written into the details text as "Heard about us via: <value>".
 * Nothing checks them against a list, so adding an option here needs no other change.
 */

export type FormOption = { value: string; label: string };
export type ServiceGroup = { label: string; services: readonly FormOption[] };

export type ContactFormProps = {
  serviceGroups: readonly ServiceGroup[];
  budgetOptions: readonly FormOption[];
  heardViaOptions: readonly FormOption[];
};

const FIELD =
  'w-full px-3 py-1.5 bg-black border border-zinc-700 rounded text-base sm:text-sm focus:outline-none focus:border-[#FFD700]';

const SEND_FAILED = `We could not send your message. Please try again, or phone or WhatsApp us on ${BUSINESS.phoneDisplay}.`;

const CONTACT_METHODS = [
  { id: 'email', label: 'Email', icon: FaEnvelope },
  { id: 'phone', label: 'Phone', icon: FaPhone },
  { id: 'whatsapp', label: 'WhatsApp', icon: FaWhatsapp },
] as const;

/** A message the visitor can act on, taken from the server's answer. Anything else shows SEND_FAILED. */
class SendError extends Error {}

export default function ContactForm({ serviceGroups, budgetOptions, heardViaOptions }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget as HTMLFormElement);

      // Check honeypot field
      const honeypot = formData.get('website')?.toString();
      if (honeypot) {
        // Silently reject bot submissions
        setSuccess(true); // Fake success to avoid giving feedback to bots
        setTimeout(() => setSuccess(false), 5000);
        return;
      }

      const contactMethod = formData.get('preferred_contact_method')?.toString();

      const referenceLinks = formData.get('reference_links')?.toString();
      const heardVia = formData.get('how_did_you_hear')?.toString();

      // Posted to our own API route (server-side) rather than inserted from the
      // browser: the server holds the service-role key, files the lead, asks the
      // quote agent for a draft and pings the owner. The anon key can no longer
      // write anything, which is the point.
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name')?.toString() || '',
          email: formData.get('email')?.toString() || '',
          phone: formData.get('phone')?.toString() || null,
          service: formData.get('service_interested')?.toString() || null,
          timeline: formData.get('project_timeline')?.toString() || null,
          budget: formData.get('budget_range')?.toString() || null,
          details: [
            formData.get('project_details')?.toString() || '',
            referenceLinks ? `\n\nReference links: ${referenceLinks}` : '',
            heardVia ? `\nHeard about us via: ${heardVia}` : '',
            contactMethod ? `\nPrefers contact by: ${contactMethod}` : '',
          ].join(''),
          source_page: typeof window !== 'undefined' ? window.location.pathname : null,
          website: honeypot ?? '',
        }),
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        // A 4xx says what to fix ("That email address looks invalid."). A 5xx is the studio's
        // problem ("Enquiry system is not configured."), so the visitor gets the fallback instead.
        throw new SendError(res.status < 500 && payload.error ? String(payload.error) : SEND_FAILED);
      }

      setSuccess(true);
      formRef.current?.reset();
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error('Form submission error:', err);
      // A dropped connection reaches here as the browser's own "Failed to fetch", which says nothing useful.
      setError(err instanceof SendError ? err.message : SEND_FAILED);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-zinc-900/50 p-6 rounded-lg relative">
      <h2 className="text-2xl font-bold text-[#FFD700] mb-4">Send Us a Message</h2>

      {error && (
        <div role="alert" className="mb-4 p-3 bg-red-900/50 border border-red-500 rounded text-red-200 text-sm">
          {error}
        </div>
      )}

      {/* Always in the page, so a screen reader hears the change when the message arrives. */}
      <p role="status" className="sr-only">
        {success ? 'Message sent.' : ''}
      </p>

      {success && (
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/95 rounded-lg">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#FFD700] mb-2">Message Sent!</h3>
            <p className="text-zinc-300">
              Thank you for contacting us. We have your message and will reply with a quote or a few questions.
            </p>
          </div>
        </div>
      )}

      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        {/* Honeypot field - hidden from real users but visible to bots */}
        <div className="hidden" aria-hidden="true" style={{ display: 'none' }}>
          <label htmlFor="website">Website</label>
          <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="name" className="block text-xs mb-1">Your Name *</label>
            <input type="text" id="name" name="name" required autoComplete="name" className={FIELD} placeholder="John Doe" />
          </div>
          <div>
            <label htmlFor="email" className="block text-xs mb-1">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              autoComplete="email"
              className={FIELD}
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs mb-1">Phone Number</label>
          <input type="tel" id="phone" name="phone" autoComplete="tel" className={FIELD} placeholder="+27 00 000 0000" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="service_interested" className="block text-xs mb-1">Service *</label>
            <select id="service_interested" name="service_interested" required className={FIELD}>
              <option value="">Select a service</option>
              {serviceGroups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.services.map((service) => (
                    <option key={service.value} value={service.value}>
                      {service.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="project_timeline" className="block text-xs mb-1">Timeline *</label>
            <select id="project_timeline" name="project_timeline" required className={FIELD}>
              <option value="">Select timeline</option>
              <option value="ASAP">As soon as possible</option>
              <option value="1-2 weeks">1-2 weeks</option>
              <option value="2-4 weeks">2-4 weeks</option>
              <option value="1-2 months">1-2 months</option>
              <option value="2+ months">2+ months</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="budget_range" className="block text-xs mb-1">Budget Range *</label>
          <select id="budget_range" name="budget_range" required className={FIELD}>
            <option value="">Select budget range</option>
            {budgetOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="project_details" className="block text-xs mb-1">Project Details *</label>
          <textarea
            id="project_details"
            name="project_details"
            required
            rows={3}
            className={FIELD}
            placeholder="Tell us about your project requirements and goals..."
          ></textarea>
        </div>

        <div>
          <label htmlFor="reference_links" className="block text-xs mb-1">Reference Links</label>
          <input
            type="text"
            id="reference_links"
            name="reference_links"
            className={FIELD}
            placeholder="Share links to any reference work or inspiration (Optional)"
          />
        </div>

        <div>
          <label htmlFor="how_did_you_hear" className="block text-xs mb-1">How did you hear about us?</label>
          <select id="how_did_you_hear" name="how_did_you_hear" className={FIELD}>
            <option value="">Select an option</option>
            {heardViaOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* min-w-0: a fieldset will not shrink below its content unless told to, which pushed the form wider than a phone. */}
        <fieldset className="min-w-0">
          <legend className="block text-xs mb-2">Preferred Contact Method *</legend>
          {/* Three across when there is room (a tablet or a desktop), wrapping on a phone so "WhatsApp" stays inside its box. */}
          <div className="flex flex-wrap gap-2">
            {CONTACT_METHODS.map((method) => (
              <label
                key={method.id}
                className="flex flex-1 basis-28 items-center space-x-1 p-2 bg-black border border-zinc-700 rounded cursor-pointer hover:border-[#FFD700] text-sm"
              >
                <input type="radio" name="preferred_contact_method" value={method.id} required className="text-[#FFD700]" />
                <method.icon className="text-[#FFD700] text-sm" />
                <span className="text-xs">{method.label}</span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-400">If you choose phone or WhatsApp, please add your phone number above.</p>
        </fieldset>

        <div className="flex items-start space-x-2">
          <input type="checkbox" id="terms" name="terms" required className="mt-1" />
          <label htmlFor="terms" className="text-xs">
            I agree to the{' '}
            <Link href="/legal-terms-pretoria" className="text-[#FFD700] hover:text-[#FFA500] underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/data-protection-policy-pretoria" className="text-[#FFD700] hover:text-[#FFA500] underline">
              Privacy Policy
            </Link>
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-2 px-4 bg-[#FFD700] text-black font-semibold rounded text-sm hover:bg-[#FFE44D] transition-colors ${
            isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
}
