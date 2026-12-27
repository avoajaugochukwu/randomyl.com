import { sample } from '@/lib/sample';

// One noun per line: "word: short meaning".
const LIST = {
  Concrete: {
    Nature: `river: a wide stream of water that flows to the sea
mountain: land that rises very high
pebble: a small smooth stone
forest: a large area full of trees
glacier: a huge, slow river of ice
feather: one of the light parts that cover a bird
meadow: a field of grass and wild flowers
volcano: a mountain that can throw out hot rock
acorn: the nut of an oak tree
cloud: a mass of tiny water drops in the sky`,
    Food: `apple: a round fruit with a firm, crisp inside
bread: a food baked from flour and water
cheese: a food made from milk
carrot: a long orange root vegetable
soup: a hot liquid food, often with vegetables
honey: the sweet food bees make
lemon: a sour yellow fruit
noodle: a long thin strip of dough
pepper: a spice made from dried berries
walnut: a nut with a hard, wrinkled shell`,
    Technology: `robot: a machine that can do jobs by itself
camera: a device that takes pictures
battery: a part that stores power
cable: a covered wire that carries power or data
screen: the flat part of a device that shows pictures
printer: a machine that puts words and pictures on paper
drone: a small aircraft with no pilot on board
speaker: a device that plays sound
rocket: a craft that flies into space
antenna: a rod or wire that picks up signals`,
    Sports: `ball: a round object used in many games
racket: a bat with strings, used in tennis
helmet: a hard hat that protects the head
whistle: a small object a referee blows
trophy: a cup given to a winner
goal: the frame a player aims the ball into
paddle: a short oar for moving a small boat
medal: a metal disc given as a prize
glove: a cover for the hand
referee: the person who makes sure players follow the rules`,
    Work: `desk: a table for writing or working
stapler: a tool that joins papers with metal pins
folder: a cover that holds papers
invoice: a paper that asks for payment
manager: a person who runs a team
ladder: two poles with steps for climbing
hammer: a tool for hitting nails
envelope: a paper cover for a letter
uniform: clothes that all workers wear
calendar: a chart of days and months`,
    School: `pencil: a thin tool for writing and drawing
teacher: a person who helps others learn
ruler: a straight strip for measuring
globe: a round model of the Earth
eraser: a piece of rubber that removes pencil marks
library: a place full of books to borrow
chalk: a soft white stick for writing on a board
microscope: a tool that makes tiny things look big
crayon: a stick of colored wax
easel: a stand that holds a painting`,
    'Everyday life': `chair: a seat for one person
bridge: a road or path built over water
candle: a stick of wax that burns to give light
umbrella: a cover you hold up in the rain
blanket: a warm cover for a bed
mirror: glass that shows your reflection
kettle: a pot for boiling water
pillow: a soft rest for the head
bucket: a round container with a handle
key: a piece of metal that opens a lock`,
  },
  Abstract: {
    Nature: `beauty: the quality of being lovely to look at
silence: a complete lack of sound
growth: the process of getting bigger
harmony: a state where things fit well together
balance: a state where no side is too strong
danger: the chance of being hurt`,
    Food: `hunger: the feeling of needing food
thirst: the feeling of needing a drink
appetite: the wish to eat
craving: a strong wish for one thing
freshness: the quality of being newly made or picked
sweetness: the quality of tasting like sugar`,
    Technology: `innovation: a new idea or way of doing things
privacy: the state of not being watched
security: safety from harm or attack
progress: movement toward something better
speed: how fast something happens
efficiency: doing a job with little waste`,
    Sports: `teamwork: working well with others
victory: the state of having won
defeat: the state of having lost
stamina: the strength to keep going
rivalry: a contest that goes on between two sides
fairness: treating everyone the same way`,
    Work: `ambition: a strong wish to succeed
success: reaching what you aimed for
leadership: the skill of guiding others
responsibility: a duty to take care of something
profit: money left after costs are paid
experience: skill gained by doing something`,
    School: `knowledge: facts and skills a person has learned
curiosity: the wish to know more
logic: a clear way of reasoning
memory: the power to remember
wisdom: good judgment that comes with time
imagination: the power to picture new things`,
    'Everyday life': `freedom: the power to choose for yourself
courage: the strength to face fear
honesty: the habit of telling the truth
kindness: care for other people
anger: a strong feeling of being upset
childhood: the time of being a child
friendship: the bond between friends
patience: the ability to wait calmly
justice: fair treatment for everyone
hope: the feeling that good things can happen`,
  },
  Collective: {
    Nature: `flock: a group of birds or sheep
herd: a group of cattle, deer or elephants
pack: a group of wolves
swarm: a large group of insects
pride: a group of lions
shoal: a group of fish
grove: a small group of trees
litter: a group of baby animals born together`,
    Food: `bunch: a group of bananas or grapes
batch: an amount baked or made at one time
crop: all the plants grown in one season
feast: a large meal with many dishes`,
    Technology: `network: a group of linked computers
fleet: a group of ships, cars or planes
cluster: a group of things close together
database: a stored collection of facts`,
    Sports: `team: a group that plays together
squad: the players picked for a team
league: a group of teams that play each other
crew: the people who row or sail a boat`,
    Work: `staff: all the people who work in a place
committee: a small group chosen to make decisions
board: the group that directs a company
panel: a group of experts
union: a group of workers who act together`,
    School: `class: a group of students taught together
choir: a group of singers
band: a group of musicians
faculty: all the teachers of a school
cast: all the actors in a play`,
    'Everyday life': `family: a group of related people
crowd: a large group of people in one place
audience: the people who watch a show
jury: the group that decides a court case
deck: a full set of playing cards
bouquet: a bunch of cut flowers`,
  },
  Proper: {
    Nature: `Amazon River: a very long river in South America
Mount Everest: the highest mountain above sea level
Sahara: the largest hot desert, in North Africa
Pacific Ocean: the largest ocean
Great Barrier Reef: the largest coral reef, off Australia
Yellowstone: a national park in the United States`,
    Food: `Thanksgiving: a holiday known for its big meal
Champagne: the region of France the wine is named after
Michelin Guide: a guide that gives stars to restaurants
Parmesan: a hard cheese named after Parma, Italy`,
    Technology: `Wikipedia: a free online encyclopedia
Ada Lovelace: a writer of an early computer program
Hubble Space Telescope: a telescope that orbits the Earth
Bluetooth: a way to link devices without wires
Alan Turing: a British pioneer of computer science`,
    Sports: `Olympic Games: a world sports event held every four years
Wimbledon: a tennis tournament in London
World Cup: a world contest between national teams
Super Bowl: the final game of the NFL season
Tour de France: a long bicycle race in France`,
    Work: `Wall Street: the financial center of New York
Silicon Valley: a home of technology firms in California
Labor Day: a holiday that honors workers
World Bank: a bank that lends to countries`,
    School: `William Shakespeare: the English writer of Hamlet
Albert Einstein: the scientist behind relativity
Oxford University: an old university in England
Marie Curie: a scientist who studied radioactivity
Latin: the language of ancient Rome`,
    'Everyday life': `Paris: the capital of France
Tokyo: the capital of Japan
Monday: the day after Sunday
January: the first month of the year
Eiffel Tower: a tall iron tower in Paris
Canada: the country north of the United States`,
  },
  Compound: {
    Nature: `sunflower: a tall plant with a large yellow flower
rainbow: a curved band of colors in the sky
waterfall: water that drops over a cliff
snowflake: one small piece of snow
earthquake: a sudden shaking of the ground
butterfly: an insect with large colored wings`,
    Food: `cupcake: a small cake baked in a cup shape
popcorn: corn kernels that burst when heated
blueberry: a small round blue fruit
pancake: a thin flat cake cooked in a pan
ice cream: a sweet frozen food made with milk
watermelon: a large green fruit that is red inside`,
    Technology: `keyboard: the set of keys used for typing
laptop: a computer you can carry
password: a secret word that lets you in
smartphone: a phone that runs apps
website: a set of linked pages on the internet
headphones: small speakers worn over the ears`,
    Sports: `basketball: a game where players throw a ball into a hoop
skateboard: a short board with four wheels
goalkeeper: the player who guards the goal
scoreboard: a board that shows the score
swimming pool: a large tank of water for swimming
racetrack: a path made for races`,
    Work: `paycheck: the money a worker is paid
deadline: the time by which work must be done
paperwork: written work such as forms
briefcase: a flat case for carrying papers
coworker: a person you work with
workshop: a room where things are made or fixed`,
    School: `classroom: a room where lessons are taught
notebook: a book of blank pages
homework: school work done at home
textbook: a book used to study a subject
backpack: a bag worn on the back
playground: an outdoor place for children to play`,
    'Everyday life': `toothbrush: a small brush for cleaning teeth
bedroom: a room for sleeping
doorbell: a button by the door that rings
raincoat: a coat that keeps you dry
armchair: a soft chair with arm rests
sunglasses: dark glasses for bright light`,
  },
} satisfies Record<string, Record<string, string>>;

export type Noun = { word: string; type: string; theme: string; definition: string };

const NOUNS: Noun[] = Object.entries(LIST).flatMap(([type, byTheme]) =>
  Object.entries(byTheme).flatMap(([theme, lines]) =>
    lines.split('\n').map((line) => {
      const [word, definition] = line.split(': ');
      return { word, type, theme, definition };
    }),
  ),
);

export const ANY = 'any';
export const MAX_NOUNS = 20;
export const TYPES = Object.keys(LIST);
export const NOUN_THEMES = Object.keys(LIST.Concrete);

export const pickNouns = (type: string, theme: string, count: number) =>
  sample(NOUNS.filter((n) => (type === ANY || n.type === type) && (theme === ANY || n.theme === theme)), Math.min(Math.max(count, 1), MAX_NOUNS));
