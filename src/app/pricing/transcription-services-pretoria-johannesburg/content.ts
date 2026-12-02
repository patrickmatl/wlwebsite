import type { PriceListPageProps } from '@/components/PriceListPage';
import { priceItem, rand } from '@/data/faqs/catalogue';
import { cards, lines, startFaq } from '@/data/price-list';

/*
  Everything this page says is read from pricing.ts, so the page, the quote
  agent and the metadata cannot drift apart. The FAQ is the only FAQ on the page:
  PriceListPage hands the same array to the accordion and to generateFAQSchema.

  Not stated here because pricing.ts does not say: turnaround times ("24 to 48
  hours"), priority or express options, "free minor edits", timestamps, accuracy
  figures and confidentiality promises. The old page carried them. None was
  verified (owner decision D5, hard rules 5 and 7).
*/
const PRICE = rand('transcription');
const NOTE = priceItem('transcription').notes;

export const META_DESCRIPTION = `Transcription in Pretoria and Johannesburg at ${PRICE} of audio: ${lines('transcription')}.`;

export const CONTENT: PriceListPageProps = {
  service: 'Transcription',
  h1: 'Transcription Services',
  intro: `Transcription at ${PRICE}: ${lines('transcription')}. ${NOTE}.`,
  sections: [{ heading: 'Transcription', cards: cards(['transcription']) }],
  faqs: [
    {
      question: 'How much does transcription cost?',
      answer: `Transcription is ${PRICE}. ${NOTE}.`,
    },
    {
      question: 'What does transcription include?',
      answer: `It includes ${lines('transcription')}.`,
    },
    {
      question: 'What if the recording is poor?',
      answer: 'Poor recordings are quoted separately.',
    },
    startFaq('Tell us how many minutes of audio you have and what the recording is.'),
  ],
  relatedCurrent: 'Transcription Services',
  related: [
    {
      href: '/video-editing-services-pretoria',
      anchor: 'Video Editing',
      title: 'Video Editing Services',
      description: 'Editing and post production for footage you already have.',
    },
    {
      href: '/pricing/copy-editing-services-pretoria-johannesburg',
      anchor: 'Copy Editing Services',
      title: 'Copy Editing Services',
      description: 'Copy editing and proofreading, priced per page.',
    },
    {
      href: '/pricing/copywriting-services-pretoria-johannesburg',
      anchor: 'Copywriting Services',
      title: 'Copywriting Services',
      description: 'Original copy written to your brief, priced per page.',
    },
  ],
  cta: { heading: 'Start a Transcription Project', text: 'Tell us how many minutes of audio you have, and we will send you a quote.' },
};
