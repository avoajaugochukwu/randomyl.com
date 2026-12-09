import { FAQItemType } from '../types';

export const teamFaqs: FAQItemType[] = [
  {
    id: 1,
    question: "How does the random team generator work?",
    answer: "Paste your list of names, choose how many teams you want (or how many people per team), and press Generate. The tool shuffles everyone and deals them out one by one, like dealing cards. It all runs in your browser, so nothing is sent to a server."
  },
  {
    id: 2,
    question: "How do I enter the names?",
    answer: "Type or paste names into the box. One per line works best, but commas work too. Blank lines and extra spaces are ignored, so you don't have to tidy up your list first."
  },
  {
    id: 3,
    question: "Can I set the number of people per team instead?",
    answer: "Yes. Change 'Split by' to 'People per team' and enter the size you want. No team goes over that size. If the numbers don't divide evenly, some teams get one fewer person. For example, 10 people in teams of 3 gives teams of 3, 3, 2 and 2."
  },
  {
    id: 4,
    question: "Can I balance teams by skill level?",
    answer: "Yes. Tick 'Balance by skill' and write a number after each name, like 'Sam 4' or 'Sam: 4'. Higher means stronger. The strongest players are spread out first, and each player goes to the team with the lowest total so far. Every team card shows its skill total so you can check the split."
  },
  {
    id: 5,
    question: "Are the teams even and fair?",
    answer: "Head counts are always as even as possible: no two teams differ by more than one person. Without skill balancing the split is pure chance. With it, the skill totals end up close, and ties are broken at random so you still get a new draw each time."
  },
  {
    id: 6,
    question: "How many teams can I split people into?",
    answer: "Two or more. If you ask for more teams than you have names, the tool caps it so every team has at least one person."
  },
  {
    id: 7,
    question: "Can I re-shuffle the teams?",
    answer: "Yes. Press Generate again for a new random split. Re-shuffle as often as you like."
  },
  {
    id: 8,
    question: "What's the difference between teams and groups?",
    answer: "Only the label. Use the team version for sports and games, or the group version for class and project breakouts. Both have the same options and split names the same way."
  },
  {
    id: 9,
    question: "Can I use it as a team randomizer or team picker?",
    answer: "Yes. Paste the names, pick the number of teams, and press Generate. Teachers use it for class groups, coaches for scrimmages, and hosts for quiz night."
  },
  {
    id: 10,
    question: "How do I make random groups of 2, 3 or 4?",
    answer: "Set 'Split by' to 'People per team' and enter 2, 3 or 4. For 24 students in pairs, that gives 12 pairs. If the count doesn't divide evenly, a few groups have one person fewer."
  },
  {
    id: 11,
    question: "Is the team generator free to use?",
    answer: "Yes. It's free, with no sign-up and no limit on how many times you shuffle."
  },
];
