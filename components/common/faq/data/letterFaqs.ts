import { FAQItemType } from '../types';

export const letterFaqs: FAQItemType[] = [
  {
    id: 1,
    question: "How do I generate a random letter?",
    answer: "Choose how many letters you want, pick a letter set (whole alphabet, vowels, consonants or Scattergories letters), set the case, then press Generate. One letter shows as a big card. Several letters show as chips you can copy."
  },
  {
    id: 2,
    question: "Can I get only vowels or only consonants?",
    answer: "Yes. Use the 'Letters' dropdown to draw from vowels only (A, E, I, O, U) or consonants only (the other 21 letters). Leave it on 'Whole alphabet' to draw from all 26."
  },
  {
    id: 3,
    question: "Can I leave out certain letters?",
    answer: "Yes. Type them into 'Exclude letters', for example QXZ, and they will never be drawn. Spaces, commas and case don't matter. It works with every letter set, so you can draw consonants without J and K."
  },
  {
    id: 4,
    question: "What letters does the Scattergories option use?",
    answer: "Twenty letters: A to P, plus R, S, T and W. It leaves out Q, U, V, X, Y and Z, the same letters the Scattergories die leaves out. Turn on 'No repeats' to play up to 20 rounds without a repeat letter."
  },
  {
    id: 5,
    question: "Can I choose uppercase or lowercase?",
    answer: "Yes. The 'Case' dropdown gives uppercase (A), lowercase (a), or both together (Aa), which is handy for phonics and handwriting practice."
  },
  {
    id: 6,
    question: "What does the 'No repeats' option do?",
    answer: "Every letter in the result is unique. If you ask for more letters than the set holds (for example 10 unique vowels when there are only 5), you'll see a message instead of a result."
  },
  {
    id: 7,
    question: "Can I get a random string of letters?",
    answer: "Yes. Set a count, turn on 'Join as one string', and you get something like KQTRB instead of K, Q, T, R, B. Copy puts the joined string on your clipboard. You can draw up to 50 letters at a time."
  },
  {
    id: 8,
    question: "Is the random letter generator truly random?",
    answer: "Each letter in the set has the same chance on every draw. It uses your browser's built-in random number function, which is fine for games and classes. It is not meant for passwords or security codes."
  },
  {
    id: 9,
    question: "Is this a random alphabet generator or letter picker?",
    answer: "Yes. It draws from the 26 letters of the English alphabet, so it works as a random alphabet generator, a letter picker, or a letter wheel without the wait. Pick one letter for Scattergories or Stop, or ten for a spelling drill."
  },
  {
    id: 10,
    question: "Which letters are hardest for word games?",
    answer: "Q, X, Z, J and K start few common English words, so rounds with them are much harder. To keep a game easy, put those letters in the exclude box. For ideas on any letter, see our words that start with pages."
  },
  {
    id: 11,
    question: "Is it free and private?",
    answer: "Free, no sign-up, and it runs in your browser. Your choices and results never leave your device."
  },
];
