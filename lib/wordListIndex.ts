// Which word-list pages are indexed, linked and in the sitemap.
// Only start-with letters that earn Search impressions stay public. The rest stay live but noindex and unlinked.
export const INDEXED_START_LETTERS = ['l', 'm', 'y'];

export const isIndexedStartLetter = (letter: string) => INDEXED_START_LETTERS.includes(letter);
