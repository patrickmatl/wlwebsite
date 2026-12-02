'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaSearchPlus } from 'react-icons/fa';
import PortfolioModal from '@/components/PortfolioModal';
import PortfolioSeoContent, { portfolioFaqs } from './PortfolioSeoContent';

/*
  Alt text describes what each image shows, so a visitor who cannot see it can tell the
  marks apart, and it names no client or business. The artwork carries business names, but
  the repo holds no record of which of these logos are client work or whether the client has
  agreed to be named, so no name goes on this page until the owner has written permission
  for it (work item W19). The tiles show no caption text, so the alt text is not repeated in
  the page copy. Position in each list is the file number: the first logo entry is Logo1.webp.
*/
const LOGO_DESCRIPTIONS = [
  'a navy letter Z with a blue water droplet at its base',
  'a yellow lemon slice inside a navy circle with a single leaf',
  'a black city skyline set against an orange sun',
  'a woman’s profile with flowing patterned hair inside a navy circle',
  'a line drawing of a bull standing in front of a rust-red sun',
  'a green frog peering over the roof of a blue house',
  'a thatched rondavel with a solar-panel roof beneath a rising sun',
  'a navy elephant head surrounded by orange cardboard boxes',
  'a geometric face built from bold blocks of red, orange and teal',
  'two patterned masks inside a multicoloured circle',
  'a simple orange sun setting over horizontal lines',
  'a red, yellow and green map of Africa with an aeroplane above a container truck',
  'a golden sun with leaf and wave shapes on a dark navy background',
  'a farmhouse, hills and birds inside a navy circle above ploughed rows',
  'two hands holding a woven nest in front of a gold sun',
  'a navy bee with orange wings in front of a yellow sun, above a bold wordmark',
  'black pipe and fitting shapes with blue details, above a bold wordmark',
  'a white letter Q drawn in concentric lines on dark navy, above a two-line wordmark',
  'a white lotus flower inside a circle on a teal background',
  'a smiling dog and a pink cat on a yellow crescent moon among stars, above a rounded wordmark',
  'an interlocking X inside a teal and navy circle on a navy background, above a spaced wordmark',
  'a pink and sage-green flower with a letter U at its centre on a pale pink background',
  'a lion’s face in black, white and gold inside a circle, above a bold wordmark',
  'a seedling topped by a bulb above green fields inside a teal circle',
  'a green and blue letter A with a curved band across it, above a wordmark',
  'a black seedling rising from stylised fields inside a circle with an orange sky',
  'a small tree, a copper sun and curved field lines inside a white circle on dark navy',
  'a crowned gold swan with spread wings above a spaced serif wordmark on black',
  'a yellow sun rising over green fields inside a circle, above a dark green wordmark',
  'scales of justice above an open hand inside a copper circle on a dark indigo background',
  'a white dove carrying an olive branch inside a green heart-shaped ribbon',
  'a dancer in white, pink and purple with flame shapes on a dark background, above a wordmark',
  'a lilac lotus flower under a white arc on a green background, above a wordmark',
  'an adjustable spanner with a water droplet inside a blue circle on dark navy, above a bold wordmark',
  'a navy whale leaping over waves inside a light blue circle, above a wordmark',
  'a crowned lion in profile inside a gold circle on dark navy, above a gold wordmark',
  'a tree with roots in front of a white letter B inside a blue circle, above a green wordmark',
  'a teal and navy circle of waves with a green leaf, above a navy wordmark',
];

const PACKAGING_DESCRIPTIONS = [
  'a teal takeaway coffee cup with a black lid and a white lotus emblem',
  'a purple resealable pouch of biscuits with a window showing the biscuits',
  'a glass perfume bottle with a silver cap beside a white carton, both marked with a round teal emblem',
  'a white shampoo bottle with a green pump, a strawberry photograph and a black emblem of a woman’s profile',
  'a tilted bottle of golden cooking oil with a maroon label showing a sunflower',
  'a water bottle with a blue sports cap and a green and black diagonal label',
];

const logos = LOGO_DESCRIPTIONS.map((what, i) => ({
  src: `/images/logos/Logo${i + 1}.webp`,
  alt: `Logo: ${what}`,
  category: 'Logo Design',
  description: 'Logo design sample.',
}));

const packages = PACKAGING_DESCRIPTIONS.map((what, i) => ({
  src: `/images/packages/Package${i + 1}.webp`,
  alt: `Packaging: ${what}`,
  category: 'Packaging Design',
  description: 'Packaging design sample.',
  width: 354,
  height: 564
}));

// Combine all portfolio items
const portfolioItems = [...logos, ...packages];

const categories = [
  'All',
  'Logo Design',
  'Packaging Design'
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: portfolioFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer
    }
  }))
};

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [modalImage, setModalImage] = useState({ isOpen: false, src: '', alt: '', description: '' });
  // The tile that opened the picture, so focus can go back to it when the picture closes.
  const openerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const openModal = (opener: HTMLElement, src: string, alt: string, description: string) => {
    openerRef.current = opener;
    setModalImage({ isOpen: true, src, alt, description });
  };

  const closeModal = useCallback(() => {
    setModalImage({ isOpen: false, src: '', alt: '', description: '' });
    if (openerRef.current?.isConnected) openerRef.current.focus();
  }, []);

  // While a picture is open: move focus into it, close it on Escape, and keep Tab inside it.
  // The close button is the only control in PortfolioModal, so Tab stays on that button.
  useEffect(() => {
    if (!modalImage.isOpen) return;
    const closeButton = dialogRef.current?.querySelector<HTMLButtonElement>('button');
    closeButton?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
      } else if (event.key === 'Tab') {
        event.preventDefault();
        closeButton?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [modalImage.isOpen, closeModal]);

  // Filter items based on selected category
  const filteredItems = selectedCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="min-h-screen bg-black text-white">
        {/* Hero Section */}
        <section className="relative py-24 px-4 sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFD700]/10 to-transparent opacity-20" />
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-7xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] to-[#FFA500]">
              Logo and Packaging Design Work from Our Pretoria Studio
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {logos.length} sample logos and {packages.length} packaging sample designs.
              Filter by category, or click an image to see it larger.
            </p>
          </motion.div>
        </section>

        {/* Portfolio Filter */}
        <section className="py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <div
              role="group"
              aria-label="Filter the portfolio by category"
              className="flex flex-wrap justify-center gap-4 mb-12"
            >
              {categories.map(category => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-8 py-3 rounded-full text-lg transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-[#FFD700] text-black font-medium'
                      : 'bg-zinc-800 text-white hover:bg-zinc-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Portfolio Grid */}
            <div className={`grid gap-6 ${
              selectedCategory === 'Packaging Design'
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
            }`}>
              {filteredItems.map((item, index) => (
                // A real button, so the grid works from the keyboard. Its accessible name is the image alt text.
                <button
                  key={`${item.category}-${index}`}
                  type="button"
                  aria-haspopup="dialog"
                  className={`relative group block w-full overflow-hidden rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] ${
                    item.category === 'Packaging Design' ? 'aspect-[354/564]' : 'aspect-square'
                  }`}
                  onClick={(event) => openModal(event.currentTarget, item.src, item.alt, item.description)}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={400}
                    height={300}
                    className={`w-full h-full ${
                      item.category === 'Packaging Design'
                        ? 'object-cover'
                        : 'object-contain bg-zinc-900 p-4'
                    } transition-transform duration-300 group-hover:scale-105`}
                  />
                  {/* Tint and zoom icon only. There is no caption text, so nothing repeats the alt text. */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/40"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 right-2 rounded-full bg-black/70 p-2 text-[#FFD700]"
                  >
                    <FaSearchPlus className="h-4 w-4" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Supporting content and FAQ */}
        <PortfolioSeoContent />

        {/* Portfolio Modal. The wrapper gives it the dialog role, a name and Escape handling (see the effect above). */}
        {modalImage.isOpen && (
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Larger view. ${modalImage.alt}`}
          >
            <PortfolioModal
              src={modalImage.src}
              alt={modalImage.alt}
              description={modalImage.description}
              isOpen={modalImage.isOpen}
              onClose={closeModal}
            />
          </div>
        )}
      </div>
    </>
  );
}
