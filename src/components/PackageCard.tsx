import Link from 'next/link';
import GetStartedButton from './GetStartedButton';

interface PackageCardProps {
  name: string;
  price: string;
  period?: string;
  features: string[];
  /**
   * Gives the card a gold border. It prints no label. Nothing in the repo
   * records which package clients choose, so a "Most Popular" badge would be an
   * invented statistic (hard rule 5). The prop stays so callers that still pass
   * it keep compiling.
   */
  popular?: boolean;
  /**
   * The service this card belongs to, e.g. "Corporate video".
   *
   * Supplying it turns the button into the package enquiry form, which carries
   * the chosen package through to the quote. Without it the card falls back to
   * the generic contact page — kept so an unconverted caller degrades to the
   * old behaviour rather than to a form that cannot say what it is for.
   */
  service?: string;
  /**
   * Button label. Defaults to "Get Started". Every button opens an enquiry form or the contact
   * page, so none says "Subscribe": nobody subscribes through it.
   */
  cta?: string;
}

/*
  A server component: the card has no state and nothing animates, so it ships
  no framer-motion. The old motion wrapper started and ended in the same state
  (initial={false}), which made its transition props dead code. The price and
  the feature list are plain markup in the first HTML.
*/
const PackageCard = ({
  name,
  price,
  period,
  features,
  popular = false,
  service,
  cta = 'Get Started',
}: PackageCardProps) => {
  return (
    <div
      className={`bg-zinc-900/50 backdrop-blur-sm rounded-xl p-8 ${
        popular
          ? 'border-2 border-[#FFD700]'
          : 'border border-[#FFD700]/20 hover:border-[#FFD700]/40'
      } transition-all duration-300`}
    >
      <h3 className="text-2xl font-bold mb-4 text-white">{name}</h3>
      <div className="text-3xl font-bold text-[#FFD700] mb-1">
        {price}
        {period && <span className="text-lg text-white/60">{period}</span>}
      </div>
      <div className="mb-8 h-1 w-12 bg-[#FFD700]/40"></div>
      <ul className="space-y-4 mb-8">
        {features.map((feature) => (
          <li key={feature} className="flex items-start">
            <svg
              aria-hidden="true"
              className="w-6 h-6 text-[#FFD700] mr-2 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-white/80">{feature}</span>
          </li>
        ))}
      </ul>
      {service ? (
        <GetStartedButton
          packageName={name}
          packagePrice={price}
          service={service}
          label={cta}
          className="w-full rounded-lg hover:bg-[#FFC000]"
        />
      ) : (
        // A link styled as a button. A <button> nested inside an <a> is invalid HTML.
        <Link
          href="/get-in-touch-pretoria"
          className="block w-full py-3 px-6 bg-[#FFD700] text-black text-center font-bold rounded-lg hover:bg-[#FFC000] transition-colors duration-300"
        >
          {cta}
        </Link>
      )}
    </div>
  );
};

export default PackageCard;
