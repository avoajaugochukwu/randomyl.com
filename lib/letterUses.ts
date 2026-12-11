export type LetterUses = { intent: string; uses: string[] };

const list = (w: string[]) => w.join(', ');

export function letterUses(words: string[], U: string, relation: 'start with' | 'end in'): LetterUses {
  const byLen = (n: number) => words.filter((w) => w.length === n);
  const five = byLen(5).slice(0, 3);
  const short = words.filter((w) => w.length <= 4).slice(0, 3);
  const longest = [...words].sort((a, b) => b.length - a.length || a.localeCompare(b))[0];
  const mid = words.filter((w) => w.length >= 6 && w.length <= 7).slice(0, 3);

  const intent = `Use this list when a game, class or puzzle needs a word that ${relation === 'start with' ? 'starts with' : 'ends in'} ${U} and you want it fast: ${words.length} to scan, no digging through a dictionary.`;

  const uses: string[] = [];
  if (five.length) uses.push(`Wordle: ${list(five)} are 5-letter words that ${relation} ${U} to test as a guess.`);
  if (short.length) uses.push(`Spelling practice: ${list(short)} are short enough for early readers.`);
  if (longest.length >= 6) uses.push(`Scrabble and crosswords: ${longest} is the longest word here at ${longest.length} letters.`);
  else if (mid.length) uses.push(`Word games: ${list(mid)} give you longer plays.`);
  if (uses.length < 2) uses.push(`Quick rounds: tap the random button for one ${U} word at a time.`);
  return { intent, uses: uses.slice(0, 3) };
}
