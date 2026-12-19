import { ToolKey } from './tools';
import type { NumberPreset } from '../tools/random-number-generator/NumberGenerator';
import type { WordPreset } from '../tools/random-word-generator/WordGenerator';
import { fiveLetterWords } from '../tools/random-word-generator/fiveLetterWords';

export interface VariantGuide {
  heading: string;
  body: string[];
  useCases: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  links?: { href: string; label: string }[];
}

export interface ToolVariant {
  slug: string;        // URL segment under the hub route
  h1: string;
  metaTitle: string;
  description: string; // meta description
  intro: string;       // above-the-tool copy
  guide: VariantGuide; // below-the-tool copy; replaces the parent's description and FAQ
  preset: NumberPreset | WordPreset;
}

export interface VariantHub {
  key: ToolKey;
  hubRoute: string;
  hubLabel: string;
  variantsHeading: string;
  variants: ToolVariant[];
}

const numberVariants: ToolVariant[] = [
  {
    slug: '1-10',
    h1: 'Random Number Generator 1-10',
    metaTitle: 'Random Number Generator 1-10',
    description: 'Generate a random number between 1 and 10, free and instant. Pick one or many, with no-repeat and sorting options.',
    intro: 'Random number generator 1-10: the range is already set, so just hit Generate. Great for quick decisions, simple games, and classroom picks. Change the range anytime below.',
    preset: { min: 1, max: 10 },
    guide: {
      heading: 'Ten options, one fair pick',
      body: [
        'Each number from 1 to 10 has a 1 in 10 chance on every pick. That is the range behind "pick a number between 1 and 10", so it settles small arguments fast.',
        'People are bad at this in their heads. Ask a room to pick a number from 1 to 10 and 7 comes up far more often than it should. A generator has no favorite.',
        'Want every number once, in a random order? Set how many to 10 and turn on no repeats. You get 1 to 10 shuffled.',
      ],
      useCases: [
        { title: 'Guess my number', text: 'Everyone writes a guess on paper. Press Generate. The closest guess goes first, or wins the round.' },
        { title: 'Turn order for up to 10 players', text: 'Six players? Set the range to 1-6, count 6, no repeats. The list is your playing order.' },
        { title: 'Classroom stations', text: 'Ten stations around the room. Each student generates a number and walks to that station.' },
        { title: 'Workout dice', text: 'Roll how many push-ups, squats or laps for the next set. Roll again for the one after.' },
      ],
      faq: [
        { q: 'What are the odds of getting 7?', a: 'One in 10, the same as every other number from 1 to 10.' },
        { q: 'Can I get the numbers 1 to 10 in random order?', a: 'Yes. Set how many to 10 and turn on no repeats. Each number shows up once.' },
        { q: 'Can I include 0?', a: 'Set the minimum to 0. That gives 0 to 10, which is 11 options.' },
        { q: 'Does it remember past picks?', a: 'No. Each press of Generate is a new draw, and nothing is saved.' },
      ],
    },
  },
  {
    slug: '1-100',
    h1: 'Random Number Generator 1-100',
    metaTitle: 'Random Number Generator 1-100',
    description: 'Generate a random number between 1 and 100, free and instant. Single pick or bulk, with no-repeat and sorting.',
    intro: 'Random number generator 1-100: pick a number from 1 to 100 in one click. Perfect for percentages, raffles, and number games. Adjust the range, count, or order below if you need something different.',
    preset: { min: 1, max: 100 },
    guide: {
      heading: 'A range that reads like a percent',
      body: [
        'Each number from 1 to 100 has a 1 in 100 chance, so a result works as a percentage. If something should happen 30% of the time, it happens when you get 30 or less.',
        'Tabletop players know this as a d100, or percentile dice. One press here does the same job as rolling two ten-sided dice.',
        'It is also the classic range for "I am thinking of a number" games. With smart guesses you can always find the number in 7 tries or fewer.',
      ],
      useCases: [
        { title: 'Percent rolls', text: 'Your spell has a 35% chance to work. Generate a number. 1 to 35 means it works, 36 to 100 means it fizzles.' },
        { title: 'Raffle up to 100 tickets', text: 'Sold 80 tickets? Set the maximum to 80 and draw. For three prizes, set how many to 3 and turn on no repeats.' },
        { title: 'Hundred chart practice', text: 'Generate a number and ask the class for 10 more, 10 less, or the nearest ten.' },
        { title: 'Guessing game for kids', text: 'Generate a secret number and answer each guess with higher or lower. Count how many tries it takes.' },
      ],
      faq: [
        { q: 'What are the odds of getting a specific number?', a: 'One in 100, or 1%, on each pick.' },
        { q: 'How do I roll a d100?', a: 'Press Generate once. The number you get is your percentile roll.' },
        { q: 'How many guesses does it take to find a number from 1 to 100?', a: 'At most 7 if you always guess the middle of what is left. Each higher or lower answer cuts the range in half.' },
        { q: 'Can I pick several different numbers from 1 to 100?', a: 'Yes. Set how many you need and turn on no repeats. You can draw all 100 if you want a full shuffle.' },
      ],
    },
  },
  {
    slug: '1-1000',
    h1: 'Random Number Generator 1-1000',
    metaTitle: 'Random Number Generator 1-1000',
    description: 'Generate a random number between 1 and 1000 instantly. Free, with bulk, no-repeat, and sorting options.',
    intro: 'Random number generator 1-1000: the wide range is already set up. Generate a single value or a whole batch with no repeats. Tune the range and count below.',
    preset: { min: 1, max: 1000 },
    guide: {
      heading: 'When you need a wide range',
      body: [
        'Each number from 1 to 1000 has a 1 in 1,000 chance, or 0.1%. Two people picking at random will rarely land on the same number, which makes it good for tie-breakers and draws with lots of entries.',
        'It is also big enough for samples. Draw 20 numbers with no repeats and you have 20 different rows, pages or IDs to check.',
        'Pull up to 10,000 numbers in one go. Sort them low to high if you want to paste them into a spreadsheet in order.',
      ],
      useCases: [
        { title: 'Pick rows to spot-check', text: 'A sheet has 1,000 orders. Draw 25 unique numbers, sorted, and check those rows.' },
        { title: 'Big guessing game', text: 'Hide a number from 1 to 1000 and answer higher or lower. A sharp guesser needs 10 tries at most.' },
        { title: 'Closest number wins', text: 'Everyone picks a number from 1 to 1000. Generate one. The nearest guess wins the prize or the last slice.' },
        { title: 'Test data', text: 'Need fake quantities or IDs for a demo? Generate 100 numbers and copy them with one click.' },
      ],
      faq: [
        { q: 'What are the odds of getting a specific number?', a: 'One in 1,000 on each pick. Draw 10 numbers with no repeats and any one number has a 1 in 100 chance of being in the list.' },
        { q: 'Can I pick from 0 to 999 instead?', a: 'Yes. Set the minimum to 0 and the maximum to 999.' },
        { q: 'How many guesses does it take to find a number from 1 to 1000?', a: 'No more than 10 if you always guess the middle of what is left.' },
        { q: 'How many numbers can I get at once?', a: 'Up to 10,000 per draw. With no repeats on, up to 1,000, since that is how many numbers the range has.' },
      ],
    },
  },
  {
    slug: 'no-repeats',
    h1: 'Random Number Generator with No Repeats',
    metaTitle: 'Random Number Generator with No Repeats',
    description: 'Generate unique random numbers with no repeats. Perfect for draws, lotteries, and picking multiple winners.',
    intro: 'Random number generator with no repeats: every number you get is unique. Ideal for drawing multiple raffle winners or lottery-style picks. Set your range and how many you need, then Generate.',
    preset: { min: 1, max: 100, count: 6, unique: true },
    guide: {
      heading: 'How no-repeat picking works',
      body: [
        'A normal random pick can land on the same number twice. With no repeats on, each number can come up only once per draw, like pulling tickets from a hat and not putting them back.',
        'So you can never ask for more numbers than the range holds. Ask for 10 unique numbers from 1 to 5 and the tool stops and tells you to widen the range.',
        'The preset draws 6 different numbers from 1 to 100. Change the range and the count, and sort the results if you want them in order.',
      ],
      useCases: [
        { title: 'Raffle with several prizes', text: 'You sold 120 tickets and have 3 prizes. Set 1 to 120, count 3. You get three different ticket numbers, so nobody wins twice.' },
        { title: 'Lottery-style picks', text: 'Six numbers from 1 to 49, sorted low to high. Just for fun: no tool can predict a real lottery draw.' },
        { title: 'Shuffle a running order', text: 'Eight people giving talks? Set 1 to 8, count 8. Every number shows up once, in random order. That is your order.' },
        { title: 'Pick quiz questions', text: 'A bank of 40 questions, 10 for today. Draw 10 unique numbers so no question comes up twice.' },
      ],
      faq: [
        { q: 'Can a number come up twice?', a: 'Not in the same draw while no repeats is on. Each press of Generate starts a new draw, so a number can show up again next time.' },
        { q: 'What is the most numbers I can draw?', a: 'Up to 10,000 per draw, and never more than the size of your range when no repeats is on.' },
        { q: 'How do I put a list in random order?', a: 'Number the list from 1 to N, then draw N numbers with no repeats. The result is a full shuffle.' },
        { q: 'Is every number equally likely?', a: 'Yes. Each number still left in the range has the same chance on each pick. It all runs in your browser and nothing is saved.' },
      ],
    },
  },
];

const wordVariants: ToolVariant[] = [
  {
    slug: '5-letter',
    h1: 'Random 5-Letter Word Generator',
    metaTitle: 'Random 5-Letter Word Generator',
    description: 'Generate random 5-letter words instantly: great for Wordle-style games, crosswords, and puzzles. Free.',
    intro: 'Random 5-letter word generator: five-letter words for Wordle-style games, crosswords, and starting-word ideas. Generate one or many and copy them instantly.',
    preset: { letters: 5, count: 5, extraWords: fiveLetterWords },
    guide: {
      heading: 'Random 5 letter words for Wordle',
      body: [
        `This page draws from its own list of ${fiveLetterWords.length} common five-letter words, far more than the main word generator holds. They are everyday English words, so you won't get obscure Scrabble-only picks.`,
        'Wordle gives you six guesses to find one five-letter word a day. Use this tool to practice, to build your own word puzzles, or to find ideas for a first guess. It is not the official Wordle answer list.',
      ],
      useCases: [
        { title: 'Find a starting word', text: 'Generate 10 words. Drop any with a repeated letter. Keep the one with the most common letters, like S, T, R, E and A. Words such as slate or stare work well.' },
        { title: 'Give me 5 random words', text: 'The count is already 5, so one press gives five five-letter words for a writing prompt or a quick vocabulary game.' },
        { title: 'Make your own Wordle', text: 'Generate one word and keep it hidden. A friend guesses, and you mark each letter green, yellow or grey on paper.' },
        { title: 'Spelling and typing drills', text: 'Set how many to 20 and read the list out for a spelling test, or type each one as a warm-up.' },
      ],
      faq: [
        { q: 'How do I generate a random five letter word?', a: 'Press Generate. The length is already set to 5. Change the count to get more words.' },
        { q: 'Can I use these words in Wordle?', a: 'You can use them as guesses or practice words. Wordle picks its own daily answer, and this tool does not know it. Some words here may not be accepted as a guess.' },
        { q: 'Can I get just 2 random 5 letter words?', a: 'Yes. Set how many words to 2. You can ask for up to 50 at a time.' },
        { q: 'Can I get a 5 letter word that starts with a certain letter?', a: 'Yes. Type the letter in the Starts with box, then press Generate.' },
        { q: 'Is this a 5 letter word maker or unscrambler?', a: 'It is a picker. It pulls random words from a list. It does not unscramble letters you type in.' },
      ],
      links: [
        { href: '/words-that-start-with/m', label: 'Words that start with M' },
        { href: '/words-that-start-with/l', label: 'Words that start with L' },
      ],
    },
  },
];

export const variantHubs: VariantHub[] = [
  { key: 'number', hubRoute: 'random-number-generator', hubLabel: 'Number Generator', variantsHeading: 'Popular ranges & modes', variants: numberVariants },
  { key: 'word', hubRoute: 'random-word-generator', hubLabel: 'Word Generator', variantsHeading: 'Five-letter words', variants: wordVariants },
];

export function getHub(hubRoute: string): VariantHub | undefined {
  return variantHubs.find((h) => h.hubRoute === hubRoute);
}

export function getVariant(hubRoute: string, slug: string): ToolVariant | undefined {
  return getHub(hubRoute)?.variants.find((v) => v.slug === slug);
}
