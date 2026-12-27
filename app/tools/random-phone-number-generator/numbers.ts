// Only blocks a phone regulator keeps for film, TV and fiction. Each X becomes a random digit.
// Sources: nanpa.com/numbering/555-line-numbers (US, Canada), Ofcom "Telephone numbers for use in TV and radio drama programmes" (UK),
// ACMA "Phone numbers for use in TV shows, films and creative works" (Australia), Arcep decision 25-2215 §2.4 (France),
// Bundesnetzagentur "Drama Numbers" (Germany).
type Block = { place: string; pattern: string };
export type FakeNumber = { number: string; place: string };

const northAmerica = (codes: [string, string][]): Block[] =>
  codes.map(([code, place]) => ({ place: `${place} (${code})`, pattern: `+1 ${code}-555-01XX` }));

const BLOCKS = {
  'United States': northAmerica([
    ['212', 'New York City'], ['213', 'Los Angeles'], ['312', 'Chicago'], ['713', 'Houston'], ['602', 'Phoenix'],
    ['215', 'Philadelphia'], ['412', 'Pittsburgh'], ['214', 'Dallas'], ['512', 'Austin'], ['415', 'San Francisco'],
    ['206', 'Seattle'], ['303', 'Denver'], ['719', 'Colorado Springs'], ['202', 'Washington, DC'], ['617', 'Boston'],
    ['305', 'Miami'], ['407', 'Orlando'], ['404', 'Atlanta'], ['313', 'Detroit'], ['614', 'Columbus'],
    ['216', 'Cleveland'], ['317', 'Indianapolis'], ['704', 'Charlotte'], ['615', 'Nashville'], ['504', 'New Orleans'],
    ['314', 'St. Louis'], ['612', 'Minneapolis'], ['702', 'Las Vegas'], ['503', 'Portland, Oregon'], ['801', 'Salt Lake City'],
    ['907', 'Alaska'], ['808', 'Hawaii'],
  ]),
  Canada: northAmerica([
    ['416', 'Toronto'], ['514', 'Montreal'], ['604', 'Vancouver'], ['403', 'Calgary'], ['780', 'Edmonton'],
    ['613', 'Ottawa'], ['204', 'Winnipeg'], ['418', 'Quebec City'], ['902', 'Halifax'],
  ]),
  'United Kingdom': [
    { place: 'Mobile', pattern: '+44 7700 900XXX' },
    { place: 'London', pattern: '+44 20 7946 0XXX' },
    { place: 'Birmingham', pattern: '+44 121 496 0XXX' },
    { place: 'Manchester', pattern: '+44 161 496 0XXX' },
    { place: 'Leeds', pattern: '+44 113 496 0XXX' },
    { place: 'Liverpool', pattern: '+44 151 496 0XXX' },
    { place: 'Bristol', pattern: '+44 117 496 0XXX' },
    { place: 'Glasgow', pattern: '+44 141 496 0XXX' },
    { place: 'Edinburgh', pattern: '+44 131 496 0XXX' },
    { place: 'Cardiff', pattern: '+44 29 2018 0XXX' },
  ],
  Australia: [
    { place: 'New South Wales and ACT', pattern: '+61 2 5550 XXXX' },
    { place: 'Victoria and Tasmania', pattern: '+61 3 5550 XXXX' },
    { place: 'Queensland', pattern: '+61 7 5550 XXXX' },
    { place: 'South Australia, WA and NT', pattern: '+61 8 5550 XXXX' },
  ],
  France: [
    { place: 'Mobile', pattern: '+33 6 39 98 XX XX' },
    { place: 'Paris region', pattern: '+33 1 99 00 XX XX' },
    { place: 'Northwest', pattern: '+33 2 61 91 XX XX' },
    { place: 'Northeast', pattern: '+33 3 53 01 XX XX' },
    { place: 'Southeast', pattern: '+33 4 65 71 XX XX' },
    { place: 'Southwest', pattern: '+33 5 36 49 XX XX' },
  ],
  Germany: [
    { place: 'Mobile', pattern: '+49 171 39200XX' },
    { place: 'Berlin', pattern: '+49 30 23125 XXX' },
    { place: 'Hamburg', pattern: '+49 40 66969 XXX' },
    { place: 'Munich', pattern: '+49 89 99998 XXX' },
    { place: 'Cologne', pattern: '+49 221 4710 XXX' },
    { place: 'Frankfurt', pattern: '+49 69 90009 XXX' },
  ],
} satisfies Record<string, Block[]>;

export type Country = keyof typeof BLOCKS;
export const COUNTRIES = Object.keys(BLOCKS) as Country[];
export const ANY_PLACE = 'any';
// Below the 100 numbers in the smallest block, so a list never repeats.
export const MAX_NUMBERS = 50;

export const placesIn = (country: Country): string[] => BLOCKS[country].map((b) => b.place);

export function fakeNumbers(country: Country, place: string, count: number): FakeNumber[] {
  const blocks: Block[] = place === ANY_PLACE ? BLOCKS[country] : BLOCKS[country].filter((b) => b.place === place);
  const picked = new Map<string, FakeNumber>();
  while (picked.size < Math.min(Math.max(count, 1), MAX_NUMBERS)) {
    const block = blocks[Math.floor(Math.random() * blocks.length)];
    const number = block.pattern.replace(/X/g, () => String(Math.floor(Math.random() * 10)));
    picked.set(number, { number, place: block.place });
  }
  return [...picked.values()];
}
