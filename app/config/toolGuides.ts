import type { ToolKey } from './tools';

export type Guide = { slug: string; label: string };

export const toolGuides: Partial<Record<ToolKey, Guide[]>> = {
  phone: [
    { slug: 'how-to-generate-random-phone-numbers', label: 'How to generate random phone numbers for any country' },
    { slug: 'understanding-phone-number-formats', label: 'Phone number formats, with examples' },
    { slug: 'is-it-legal-to-use-a-random-phone-number-generator', label: 'Is a random phone number generator legal?' },
  ],
  country: [
    { slug: 'fun-facts-about-mexico', label: '40 fun facts about Mexico' },
    { slug: 'fun-facts-about-colombia', label: '35 fun facts about Colombia' },
    { slug: 'fun-facts-about-chile', label: '35 fun facts about Chile' },
  ],
  team: [{ slug: 'team-building-icebreaker-games', label: '25 team-building icebreaker games' }],
  question: [
    { slug: 'icebreaker-questions', label: '200+ icebreaker questions' },
    { slug: 'would-you-rather-questions', label: '200+ would you rather questions' },
  ],
  wouldyourather: [{ slug: 'would-you-rather-questions', label: '200+ would you rather questions' }],
  truthordare: [{ slug: 'truth-or-dare-questions', label: '150+ truth or dare questions' }],
  animal: [
    { slug: 'funny-animal-facts', label: '50 funny animal facts' },
    { slug: 'list-of-mythical-animals', label: 'List of mythical animals' },
  ],
  moodring: [{ slug: 'mood-ring-color-meanings', label: 'Mood ring color meanings' }],
  colormixer: [{ slug: 'color-mixing-guide', label: 'Color mixing guide' }],
  color: [{ slug: 'color-mixing-guide', label: 'Color mixing guide' }],
  qr: [
    { slug: 'how-to-scan-qr-code', label: 'How to scan a QR code' },
    { slug: 'why-qr-codes-fail-how-to-make-them-work', label: 'Why QR codes fail and how to fix them' },
  ],
  bible: [
    { slug: 'how-many-chapters-in-the-bible', label: 'How many chapters are in the Bible?' },
    { slug: 'how-many-books-are-in-the-bible', label: 'How many books are in the Bible?' },
    { slug: 'jesus-wept-bible-verse-meaning', label: 'Jesus wept: the shortest verse' },
  ],
};
