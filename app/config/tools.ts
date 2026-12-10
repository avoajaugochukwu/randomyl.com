/* eslint-disable @typescript-eslint/no-explicit-any */
import { Phone, Type, Book, Box, QrCode, Hash, WholeWord, Palette, SpellCheck,
  ALargeSmall, Droplet, PawPrint, Users, Flag, Scale, Quote, HelpCircle,
  Lightbulb, Smile, Flame, AtSign, Drama, Split, Gem, Brain, Hand, Blend, UserCheck } from 'lucide-react';

export type ToolKey = 'phone' | 'noun' | 'bible' | 'object' | 'qr' | 'number' | 'word' | 'pictionary' | 'pos'
  | 'letter' | 'color' | 'animal' | 'team' | 'country' | 'decision' | 'sentence' | 'question'
  | 'fact' | 'emoji' | 'truthordare' | 'username' | 'charname' | 'wouldyourather' | 'moodring'
  | 'trivia' | 'neverhaveiever' | 'colormixer' | 'namepicker';

export interface Tool {
  key: ToolKey;
  icon: any;
  iconColor: string;
  label: string;
  description: string;
  route: string;
  comingSoon?: boolean;
}

export const tools: Tool[] = [
  {
    key: 'phone',
    label: 'Random Phone Number Generator',
    icon: Phone,
    iconColor: '#2563eb',
    route: 'random-phone-number-generator',
    description: "Random Phone Number Generator for fake numbers in any country's format. Built for QA tickets and mock data, never for calling anyone.",
    comingSoon: false
  },
  {
    key: 'noun',
    label: 'Random Noun Generator',
    icon: Type,
    iconColor: '#16a34a',
    route: 'random-noun-generator',
    description: 'Random Noun Generator: concrete, abstract, proper or themed nouns, in lists. Handy for writing drills and word games.',
    comingSoon: false
  },
  {
    key: 'bible',
    label: 'Random Bible Verse Generator',
    icon: Book,
    iconColor: '#ca8a04',
    route: 'random-bible-verse-generator',
    description: 'Random Bible Verse Generator: pick a theme or book, get a verse. Good for a morning devotional or a study group warm-up.',
    comingSoon: false
  },
  {
    key: 'object',
    label: 'Random Object Generator',
    icon: Box,
    iconColor: '#9333ea',
    route: 'random-object-generator',
    description: 'Random Object Generator that spits out JavaScript objects with the properties and types you pick. Mock API data without typing it by hand.',
    comingSoon: false
  },
  {
    key: 'qr',
    label: 'QR Code Generator',
    icon: QrCode,
    iconColor: '#f59e0b',
    route: 'random-qr-code-generator',
    description: 'Random QR Code Generator: type a link or some text, get a scannable code. Pick the content type and style, then download.',
    comingSoon: false
  },
  {
    key: 'number',
    label: 'Random Number Generator',
    icon: Hash,
    iconColor: '#0891b2',
    route: 'random-number-generator',
    description: 'Random Number Generator for any range. Roll one or a hundred, skip repeats, sort the pile. Raffles and dice replacements welcome.',
    comingSoon: false
  },
  {
    key: 'word',
    label: 'Random Word Generator',
    icon: WholeWord,
    iconColor: '#db2777',
    route: 'random-word-generator',
    description: 'Random Word Generator: English words by length or first letter. Good for a Scattergories round or a stuck writer.',
    comingSoon: false
  },
  {
    key: 'pictionary',
    label: 'Pictionary Word Generator',
    icon: Palette,
    iconColor: '#7c3aed',
    route: 'pictionary-word-generator',
    description: 'Pictionary Word Generator with easy words for kids and nasty ones for adults. Works for charades too.',
    comingSoon: false
  },
  {
    key: 'pos',
    label: 'Random Adjective Generator',
    icon: SpellCheck,
    iconColor: '#ea580c',
    route: 'random-adjective-generator',
    description: 'Random Adjective Generator, plus verbs, nouns and adverbs. Pick a part of speech and get words for grammar practice or a writing prompt.',
    comingSoon: false
  },
  {
    key: 'letter',
    label: 'Random Letter Generator',
    icon: ALargeSmall,
    iconColor: '#0d9488',
    route: 'random-letter-generator',
    description: 'Random Letter Generator, A to Z. Upper or lower case, vowels or consonants only. Picks the letter for Scattergories or a spelling game.',
    comingSoon: false
  },
  {
    key: 'color',
    label: 'Random Color Generator',
    icon: Droplet,
    iconColor: '#e11d48',
    route: 'random-color-generator',
    description: 'Random Color Generator with hex and RGB codes and a live swatch. For a palette that fights back or a design rut.',
    comingSoon: false
  },
  {
    key: 'animal',
    label: 'Random Animal Generator',
    icon: PawPrint,
    iconColor: '#65a30d',
    route: 'random-animal-generator',
    description: 'Random Animal Generator from all over the world. A quick pick for kids, drawing games and writing prompts.',
    comingSoon: false
  },
  {
    key: 'team',
    label: 'Random Team Generator',
    icon: Users,
    iconColor: '#2563eb',
    route: 'random-team-generator',
    description: 'Random Team Generator: paste your names, set the number of teams, get a fair split. Made for classes and pickup games.',
    comingSoon: false
  },
  {
    key: 'country',
    label: 'Random Country Generator',
    icon: Flag,
    iconColor: '#7c3aed',
    route: 'random-country-generator',
    description: 'Random Country Generator with flags and capitals. Spins up a geography quiz or a pretend holiday.',
    comingSoon: false
  },
  {
    key: 'decision',
    label: 'Decision Maker',
    icon: Scale,
    iconColor: '#ca8a04',
    route: 'decision-maker',
    description: 'Decision Maker: type your options and it picks one. Yes-or-no mode for when dinner is the hard part.',
    comingSoon: false
  },
  {
    key: 'namepicker',
    label: 'Random Name Picker',
    icon: UserCheck,
    iconColor: '#e11d48',
    route: 'random-name-picker',
    description: 'Random Name Picker: paste a list of names and pull one at random. For teachers, giveaways and teams.',
    comingSoon: false
  },
  {
    key: 'sentence',
    label: 'Random Sentence Generator',
    icon: Quote,
    iconColor: '#db2777',
    route: 'random-sentence-generator',
    description: 'Random Sentence Generator for writing prompts and language drills. One click, one odd sentence.',
    comingSoon: false
  },
  {
    key: 'question',
    label: 'Random Question Generator',
    icon: HelpCircle,
    iconColor: '#0891b2',
    route: 'random-question-generator',
    description: 'Random Question Generator for ice-breakers, deep talks and dinner-table silence. Pick fun or serious.',
    comingSoon: false
  },
  {
    key: 'fact',
    label: 'Random Fact Generator',
    icon: Lightbulb,
    iconColor: '#f59e0b',
    route: 'random-fact-generator',
    description: 'Random Fact Generator: true facts about science, space, animals and history. Family-friendly, and good for winning arguments.',
    comingSoon: false
  },
  {
    key: 'emoji',
    label: 'Random Emoji Generator',
    icon: Smile,
    iconColor: '#eab308',
    route: 'random-emoji-generator',
    description: 'Random Emoji Generator by category. Copy one emoji or a whole set in a click.',
    comingSoon: false
  },
  {
    key: 'truthordare',
    label: 'Truth or Dare Generator',
    icon: Flame,
    iconColor: '#dc2626',
    route: 'truth-or-dare-generator',
    description: "Truth or Dare Generator with truths and dares by difficulty. Keeps the party moving when everyone says 'truth'.",
    comingSoon: false
  },
  {
    key: 'username',
    label: 'Random Username Generator',
    icon: AtSign,
    iconColor: '#0d9488',
    route: 'random-username-generator',
    description: 'Random Username Generator for gaming, social and throwaway accounts. Instant handles that look free to claim.',
    comingSoon: false
  },
  {
    key: 'charname',
    label: 'Character Name Generator',
    icon: Drama,
    iconColor: '#7c3aed',
    route: 'character-name-generator',
    description: 'Character Name Generator for stories, games and RPG campaigns. Fantasy or realistic, in the style you pick.',
    comingSoon: false
  },
  {
    key: 'wouldyourather',
    label: 'Would You Rather Generator',
    icon: Split,
    iconColor: '#0ea5e9',
    route: 'would-you-rather-generator',
    description: 'Would You Rather Generator with funny, hard and deep dilemmas by category. Built for parties and road trips.',
    comingSoon: false
  },
  {
    key: 'moodring',
    label: 'Mood Ring Generator',
    icon: Gem,
    iconColor: '#7c3aed',
    route: 'mood-ring-generator',
    description: 'Mood Ring Generator: tap for a random color and what it says about you, from calm blue to stressed black. Just for fun.',
    comingSoon: false
  },
  {
    key: 'trivia',
    label: 'Trivia Questions Generator',
    icon: Brain,
    iconColor: '#0891b2',
    route: 'trivia-questions-generator',
    description: "Trivia Questions Generator with answers, across history, science, movies, sports and more. Quiz night host, you're covered.",
    comingSoon: false
  },
  {
    key: 'neverhaveiever',
    label: 'Never Have I Ever Generator',
    icon: Hand,
    iconColor: '#db2777',
    route: 'never-have-i-ever-generator',
    description: 'Never Have I Ever Generator with prompts by category: classic, funny, party, couples and kid-friendly. Hand over the finger count.',
    comingSoon: false
  },
  {
    key: 'colormixer',
    label: 'Color Mixer',
    icon: Blend,
    iconColor: '#9333ea',
    route: 'color-mixer',
    description: 'Color Mixer: pick two colors and see what they make. Blue and yellow make green, like in paint class.',
    comingSoon: false
  }
];

export const TOOLS_PER_ROW = 4; 