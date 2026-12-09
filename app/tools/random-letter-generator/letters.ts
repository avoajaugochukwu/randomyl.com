export type LetterSet = 'all' | 'vowels' | 'consonants' | 'scattergories';
export type LetterCase = 'upper' | 'lower' | 'pair';

const POOLS: Record<LetterSet, string> = {
  all: 'abcdefghijklmnopqrstuvwxyz',
  vowels: 'aeiou',
  consonants: 'bcdfghjklmnpqrstvwxyz',
  scattergories: 'abcdefghijklmnoprstw',
};

export function buildPool(set: LetterSet, exclude: string): string[] {
  const skip = new Set(exclude.toLowerCase().replace(/[^a-z]/g, ''));
  return POOLS[set].split('').filter((l) => !skip.has(l));
}

export function formatLetter(letter: string, letterCase: LetterCase): string {
  if (letterCase === 'upper') return letter.toUpperCase();
  if (letterCase === 'lower') return letter.toLowerCase();
  return letter.toUpperCase() + letter.toLowerCase();
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pickLetters(pool: string[], count: number, noRepeats: boolean): string[] {
  if (noRepeats) {
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = randInt(0, i);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, count);
  }
  return Array.from({ length: count }, () => pool[randInt(0, pool.length - 1)]);
}
