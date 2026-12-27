import { sample } from '@/lib/sample';
import data from './verses.json';

// verses.json is made by scripts/bible-verses.mjs from the public-domain texts. Do not edit it by hand.
export type Verse = (typeof data)[number];

export const TRANSLATIONS = { kjv: 'King James Version', web: 'World English Bible' } as const;
export type Translation = keyof typeof TRANSLATIONS;

const GOSPELS = ['Matthew', 'Mark', 'Luke', 'John'];
const PAULS_LETTERS = [
  'Romans', '1 Corinthians', '2 Corinthians', 'Galatians', 'Ephesians', 'Philippians', 'Colossians',
  '1 Thessalonians', '2 Thessalonians', '1 Timothy', '2 Timothy', 'Titus', 'Philemon',
];
const NEW_TESTAMENT = [
  ...GOSPELS, 'Acts', ...PAULS_LETTERS, 'Hebrews', 'James', '1 Peter', '2 Peter', '1 John', '2 John', '3 John', 'Jude', 'Revelation',
];

const SECTIONS: Record<string, (book: string) => boolean> = {
  'Old Testament': (book) => !NEW_TESTAMENT.includes(book),
  'New Testament': (book) => NEW_TESTAMENT.includes(book),
  Psalms: (book) => book === 'Psalm',
  Proverbs: (book) => book === 'Proverbs',
  'The Gospels': (book) => GOSPELS.includes(book),
  "Paul's letters": (book) => PAULS_LETTERS.includes(book),
};

export const ANY = 'any';
export const MAX_VERSES = 5;
export const themes = [...new Set(data.flatMap((v) => v.themes))].sort();
export const reference = (v: Verse) => `${v.book} ${v.place}`;

const pool = (theme: string, section: string) =>
  data.filter((v) => (theme === ANY || v.themes.includes(theme)) && (section === ANY || SECTIONS[section](v.book)));

/** The parts of the Bible that have a verse on this theme. */
export const sectionsWith = (theme: string) => Object.keys(SECTIONS).filter((section) => pool(theme, section).length > 0);

export const pickVerses = (theme: string, section: string, count: number) => sample(pool(theme, section), count);
