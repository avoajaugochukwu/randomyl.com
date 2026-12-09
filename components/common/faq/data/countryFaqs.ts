import { FAQItemType } from '../types';

export const countryFaqs: FAQItemType[] = [
  {
    id: 1,
    question: 'How does the random country generator work?',
    answer:
      'Pick a continent and a starting letter (or leave both open), choose how many countries you want, then press Generate. The tool draws at random from its list of 195 countries, right in your browser. Every country that matches your filters has the same chance.',
  },
  {
    id: 2,
    question: 'How many countries are in the generator?',
    answer:
      '195: the 193 United Nations member states plus the two UN observer states, Vatican City and Palestine.',
  },
  {
    id: 3,
    question: 'Can I filter countries by continent?',
    answer:
      'Yes. Use the Continent dropdown to limit results to Africa (54), Asia (47), Europe (45), North America (23), South America (12) or Oceania (14). Central America and the Caribbean count as North America.',
  },
  {
    id: 4,
    question: 'Can I get a random country that starts with a certain letter?',
    answer:
      'Yes. Use the Starts with dropdown. It only lists letters that have at least one country on the chosen continent. S starts the most country names. No country name starts with W or X.',
  },
  {
    id: 5,
    question: 'Is there a flag quiz mode?',
    answer:
      'Yes. Tick Quiz mode and each card shows only the flag. Guess the country, then tap Reveal to see the name, capital and continent.',
  },
  {
    id: 6,
    question: 'Does each result include the flag and capital city?',
    answer:
      'Yes. Every card shows the flag, the country name, its capital city and its continent. Some countries split their capital between cities, like South Africa (Pretoria, Cape Town, Bloemfontein) and Bolivia (Sucre, La Paz), so the card lists each one.',
  },
  {
    id: 7,
    question: 'Can I get more than one country at a time?',
    answer:
      'Yes, up to 20 per draw, with no repeats inside a draw. Press Copy to get the names as a comma-separated list.',
  },
  {
    id: 8,
    question: 'Does it include territories like Greenland or Puerto Rico?',
    answer:
      'No. Territories and dependencies are left out, and so are places that are not UN members or observers, such as Taiwan and Kosovo. Every result is one of the 195.',
  },
  {
    id: 9,
    question: 'What can I use a random country picker for?',
    answer: [
      'Flag and capital quizzes for class or game night.',
      'The Atlas word game, using the Starts with filter.',
      'Giving each student a different country for a project.',
      'Picking a dish to cook, a trip to dream about, or a setting for a story.',
    ],
  },
  {
    id: 10,
    question: 'Is the random country generator free?',
    answer:
      'Yes. Free, no sign-up, no limit. It runs in your browser, so results show up right away.',
  },
];
