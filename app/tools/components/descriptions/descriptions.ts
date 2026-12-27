import { ToolKey } from "@/app/config/tools";

interface ToolDescription {
  about: {
    title: string;
    description: string;
  };
  features: string[];
  useCases: string[];
}

const toolDescriptions: Record<ToolKey, ToolDescription> = {
  noun: {
    about: {
      title: "Noun Generator",
      description: "This noun generator picks from a list of more than 200 nouns, sorted by type and theme. Take concrete nouns for a drawing game, abstract nouns for a grammar lesson, or a mix for a story."
    },
    features: [
      "Generate multiple nouns at once",
      "Five types: concrete, abstract, collective, proper and compound",
      "A short meaning with every noun",
      "Copy in different formats (comma-separated or line-by-line)",
      "Themes such as nature, food, sports and school"
    ],
    useCases: [
      "Creative writing and storytelling",
      "Educational materials and worksheets",
      "Language learning exercises",
      "Content generation for websites",
      "Testing and development data"
    ]
  },
  object: {
    about: {
      title: "Random Object Generator",
      description: "This random object generator picks everyday things from a list of more than 200: a whisk, a hammer, a yo-yo. Narrow it to kitchen, office, outdoors, toys and more, or draw from all of them. The objects are simple enough to sketch in a minute or act out without props."
    },
    features: [
      "200+ everyday objects",
      "Eight categories, or all at once",
      "Get 1 to 20 objects per click",
      "No repeats in a batch",
      "Copy the list in one tap",
      "Free, instant, no sign-up"
    ],
    useCases: [
      "Drawing prompts and sketch challenges",
      "Pictionary rounds",
      "Charades and acting games",
      "Story and writing prompts",
      "Scavenger hunt lists",
      "Classroom warm-ups"
    ]
  },
  phone: {
    about: {
      title: "Phone Number Generator",
      description: "Pick a country, an area and how many you want, and get a list in the right format. Every number comes from a block that phone regulators keep for film, TV and fiction, like 555-0100 to 555-0199 in the US. Nobody owns them, so they are safe in screenshots, demos and test data."
    },
    features: [
      "Numbers reserved for fiction, so no real person gets the call",
      "US, Canada, UK, Australia, France and Germany",
      "US and Canadian area codes, such as New York (212) and Toronto (416)",
      "Up to 50 different numbers at once",
      "Copy as one line or one per row"
    ],
    useCases: [
      "Application testing",
      "CRM system development",
      "User interface mockups",
      "Database population",
      "Form validation testing"
    ]
  },
  bible: {
    about: {
      title: "Bible Verse Generator",
      description: "This Bible verse generator picks from more than 200 verses sorted into 30 themes, from hope to patience. Read each one in the King James Version or the World English Bible, with its reference. Good for a daily devotional, a study group or a hard day."
    },
    features: [
      "30 themes to choose from",
      "King James Version and World English Bible",
      "Pick from Psalms, Proverbs, the Gospels or Paul's letters",
      "Easy copy and share functionality",
      "Categorized verse browsing"
    ],
    useCases: [
      "Daily devotionals",
      "Bible study preparation",
      "Sermon preparation",
      "Social media sharing",
      "Personal reflection"
    ]
  },
  qr: {
    about: {
      title: "QR Code Generator",
      description: "Type a link, text or contact details and get a QR code that holds exactly that, made in your browser. Or take a ready-made sample for testing."
    },
    features: [
      "Multiple content type support",
      "Ready-made samples for testing",
      "Custom size and colors",
      "Error correction options",
      "Multiple download formats",
      "Your details stay in your browser"
    ],
    useCases: [
      "Marketing materials",
      "Business cards",
      "Product packaging",
      "Website links",
      "Contact sharing",
      "WiFi sharing",
      "Testing and development"
    ]
  },
  number: {
    about: {
      title: "Random Number Generator",
      description: "Our random number generator picks numbers in any range you set, instantly and right in your browser. Generate a single number or thousands at once, force unique results with no repeats, and sort them however you like, no sign-up and no limits."
    },
    features: [
      "Any minimum and maximum range",
      "Single pick or bulk generation (up to 10,000)",
      "No-repeat (unique) mode",
      "Sort low-to-high, high-to-low, or random order",
      "One-click copy",
      "Runs fully in your browser, fast and private"
    ],
    useCases: [
      "Raffles and giveaway draws",
      "Lottery and bingo numbers",
      "Picking a random winner",
      "Classroom and games",
      "Sampling and research",
      "Software testing and mock data"
    ]
  },
  word: {
    about: {
      title: "Random Word Generator",
      description: "Our random word generator produces real English words on demand. Filter by exact length or starting letter, generate one word or a whole list, and copy your results in a click: perfect for games, brainstorming, and beating writer's block."
    },
    features: [
      "Filter by word length",
      "Filter by starting letter",
      "Generate up to 50 words at once",
      "Copy as a list or comma-separated",
      "Family-friendly word bank",
      "Instant, no sign-up, works offline"
    ],
    useCases: [
      "Word games and puzzles",
      "Brainstorming and ideation",
      "Creative writing prompts",
      "Vocabulary practice",
      "Password inspiration",
      "Improv and party games"
    ]
  },
  pictionary: {
    about: {
      title: "Pictionary Word Generator",
      description: "Our Pictionary and charades word generator serves up random prompts sorted by difficulty, so game night runs itself. Switch between draw-it (Pictionary) and act-it (charades) modes, choose easy, medium, or hard, and generate a single word or a full round."
    },
    features: [
      "Pictionary (draw) and charades (act) modes",
      "Easy, medium, and hard difficulty levels",
      "Kid-friendly and adult-friendly words",
      "Generate one word or a whole round",
      "Copy the full list",
      "No sign-up: start playing instantly"
    ],
    useCases: [
      "Family game night",
      "Classroom and ESL activities",
      "Office team-building",
      "Parties and ice-breakers",
      "Birthday and holiday games",
      "Drama and improv warm-ups"
    ]
  },
  pos: {
    about: {
      title: "Random Adjective Generator",
      description: "Our part-of-speech generator gives you random adjectives, verbs, nouns, and adverbs at the tap of a button. Pick the word type you need and generate a list instantly: ideal for writing exercises, grammar lessons, and word games."
    },
    features: [
      "Adjectives, verbs, nouns, and adverbs",
      "Switch part of speech instantly",
      "Generate up to 30 words at once",
      "Copy as a list or comma-separated",
      "Curated, family-friendly word banks",
      "Free, instant, no sign-up"
    ],
    useCases: [
      "Creative writing prompts",
      "Grammar and ESL lessons",
      "Mad Libs-style games",
      "Describing-word exercises",
      "Brainstorming and naming",
      "Vocabulary building"
    ]
  },
  letter: {
    about: {
      title: "Random Letter Generator",
      description: "Our random letter generator picks letters of the alphabet at random, right in your browser. Choose uppercase or lowercase, the whole alphabet or just vowels or consonants, and generate one letter or a whole set instantly."
    },
    features: [
      "Pick from A–Z, vowels, consonants, or Scattergories letters",
      "Exclude any letters you don't want",
      "Uppercase, lowercase, or both (Aa)",
      "Up to 50 letters, with an optional no-repeat mode",
      "Join letters into one string, copy in one click",
      "Free, no sign-up"
    ],
    useCases: [
      "Word and alphabet games",
      "Classroom and early-reading activities",
      "Picking a random starting letter",
      "Name and brainstorming prompts",
      "Drawing prompts and challenges",
      "Scattergories-style games"
    ]
  },
  color: {
    about: {
      title: "Random Color Generator",
      description: "Our random color generator creates colors at random and shows each one as a live swatch with its hex and RGB codes. Generate a single color or a full palette and copy the codes in one click, perfect for design and inspiration."
    },
    features: [
      "Live color swatches",
      "Hex and RGB codes for every color",
      "Generate one color or a whole palette",
      "Click to copy any code",
      "Endless fresh combinations",
      "Free, instant, no sign-up"
    ],
    useCases: [
      "Web and graphic design",
      "Brand and palette inspiration",
      "Art and illustration",
      "UI and theme prototyping",
      "Beating creative block",
      "Color games and learning"
    ]
  },
  animal: {
    about: {
      title: "Random Animal Generator",
      description: "Our random animal generator picks animals at random from a big, family-friendly list spanning mammals, birds, reptiles, sea life, and more. Generate one animal or a whole list for games, writing, and learning."
    },
    features: [
      "Wide range of animals from around the world",
      "Generate one or many at once",
      "Family-friendly and kid-safe",
      "Copy your list in a click",
      "Great for prompts and games",
      "Free, instant, no sign-up"
    ],
    useCases: [
      "Kids' games and learning",
      "Writing and drawing prompts",
      "Charades and guessing games",
      "Classroom activities",
      "Creative brainstorming",
      "Trivia and quizzes"
    ]
  },
  team: {
    about: {
      title: "Random Team Generator",
      description: "Our random team generator takes your list of names and splits them into fair, random teams or groups. Just paste names, choose how many teams you want, and shuffle: perfect for class, sports, and game night."
    },
    features: [
      "Paste any list of names",
      "Split by number of teams or people per team",
      "Optional skill balancing with team totals",
      "Even head counts on every shuffle",
      "Copy the results in a click",
      "Free, no sign-up"
    ],
    useCases: [
      "PE class and sports teams",
      "Classroom group work",
      "Game night and parties",
      "Office workshops and breakouts",
      "Tournaments and brackets",
      "Any time you need fair teams"
    ]
  },
  country: {
    about: {
      title: "Random Country Generator",
      description: "Our random country generator picks from all 195 countries, complete with flags and capital cities. Generate one country or a list for geography practice, games, and travel inspiration."
    },
    features: [
      "All 195 countries (UN members and observers)",
      "Flag and capital city for each",
      "Filter by continent or first letter",
      "Flag quiz mode with tap to reveal",
      "Up to 20 at once, copy in one click",
      "Free, no sign-up"
    ],
    useCases: [
      "Geography lessons and quizzes",
      "Travel and bucket-list ideas",
      "Trivia and guessing games",
      "Writing and project prompts",
      "Language and culture learning",
      "Classroom activities"
    ]
  },
  decision: {
    about: {
      title: "Decision Maker",
      description: "Our decision maker takes the options you type and picks one at random, so you can settle choices fast and fairly. There's also a one-tap yes-or-no mode for the quickest decisions of all."
    },
    features: [
      "Enter any list of options",
      "Picks one fairly at random",
      "Pick several winners with no repeats",
      "Remove the winner and pick again",
      "Presets: yes/no/maybe, left/right, heads/tails",
      "Quick yes-or-no mode",
      "Re-decide as many times as you like",
      "No bias, no overthinking",
      "Free, instant, no sign-up"
    ],
    useCases: [
      "Settling group choices",
      "Picking where to eat",
      "Breaking a tie",
      "Yes-or-no questions",
      "Choosing chores or turns",
      "Beating decision paralysis"
    ]
  },
  sentence: {
    about: {
      title: "Random Sentence Generator",
      description: "Our random sentence generator builds complete, varied sentences from curated word banks. Generate one sentence or a batch to spark writing, warm up, or practice a language, fresh every time."
    },
    features: [
      "Complete, grammatical sentences",
      "Fresh combinations every time",
      "Generate one or several at once",
      "Family-friendly word banks",
      "Copy your sentences in a click",
      "Free, instant, no sign-up"
    ],
    useCases: [
      "Creative writing prompts",
      "Beating writer's block",
      "Typing and handwriting practice",
      "Language learning and ESL",
      "Warm-up exercises",
      "Testing fonts and layouts"
    ]
  },
  question: {
    about: {
      title: "Random Question Generator",
      description: "Our random question generator serves up conversation starters, ice-breakers, and thought-provoking questions at random. Pick a vibe and generate questions for groups, dates, classrooms, and games."
    },
    features: [
      "Fun, deep, and ice-breaker questions",
      "Generate one or a whole set",
      "Family-friendly options",
      "Great for groups and pairs",
      "Copy your questions in a click",
      "Free, instant, no sign-up"
    ],
    useCases: [
      "Ice-breakers and team-building",
      "Conversation starters",
      "Classroom discussion",
      "Date-night and friends",
      "Journaling prompts",
      "Party and road-trip games"
    ]
  },
  fact: {
    about: {
      title: "Random Fact Generator",
      description: "Our random fact generator surfaces fascinating, verified true facts across science, space, animals, history, the human body, geography, and food. Every fact is human-reviewed and evergreen, generate one or a whole batch to learn something new."
    },
    features: [
      "Hand-verified, accurate facts",
      "Seven categories to choose from",
      "Generate one or many at once",
      "Family-friendly and evergreen",
      "Copy your facts in a click",
      "Free, instant, no sign-up"
    ],
    useCases: [
      "Trivia and quizzes",
      "Classroom warm-ups",
      "Conversation starters",
      "Social media posts",
      "Beating boredom",
      "Learning something new daily"
    ]
  },
  emoji: {
    about: {
      title: "Random Emoji Generator",
      description: "Our random emoji generator picks emojis at random from categories like faces, animals, food, and symbols. Generate a single emoji or a whole string and copy them in a tap: fun for chats, captions, and games."
    },
    features: [
      "Pick by category or all emojis",
      "Generate one or a whole set",
      "Tap any emoji to copy it",
      "Copy the whole string at once",
      "Works on mobile and desktop",
      "Free, instant, no sign-up"
    ],
    useCases: [
      "Chats and messaging",
      "Social media captions",
      "Emoji guessing games",
      "Passwords and nicknames",
      "Creative prompts",
      "Just for fun"
    ]
  },
  truthordare: {
    about: {
      title: "Truth or Dare Generator",
      description: "Our truth or dare generator delivers random truth questions and dare challenges by difficulty, so the game never stalls. Choose truths, dares, or a mix and keep the laughs coming, no cards needed."
    },
    features: [
      "Random truths and dares",
      "Easy, medium, and bold levels",
      "Truths-only, dares-only, or mixed",
      "Generate one or a list",
      "Family-friendly options",
      "Free, instant, no sign-up"
    ],
    useCases: [
      "Parties and game night",
      "Sleepovers",
      "Road trips",
      "Ice-breakers",
      "Team-building",
      "Group hangouts"
    ]
  },
  username: {
    about: {
      title: "Random Username Generator",
      description: "Our random username generator combines words, styles, and numbers into unique, memorable handles. Generate a batch of ideas for gaming, social media, and new accounts, then copy your favorite in a click."
    },
    features: [
      "Unique, memorable username ideas",
      "Different styles and patterns",
      "Optional numbers and separators",
      "Generate a batch at once",
      "Copy any username in a click",
      "Free, instant, no sign-up"
    ],
    useCases: [
      "Gaming and gamertags",
      "Social media handles",
      "New account sign-ups",
      "Forums and communities",
      "Streaming and content",
      "Burner and alt accounts"
    ]
  },
  charname: {
    about: {
      title: "Character Name Generator",
      description: "Our character name generator creates names for stories, games, and worlds: fantasy or realistic, in a range of styles. Generate a list of options to name heroes, villains, NPCs, and everyone in between."
    },
    features: [
      "Fantasy and realistic styles",
      "Male, female, and neutral options",
      "First and last name combinations",
      "Generate a batch of ideas",
      "Copy any name in a click",
      "Free, instant, no sign-up"
    ],
    useCases: [
      "Novels and short stories",
      "Tabletop RPGs and D&D",
      "Video game characters",
      "Screenwriting and worldbuilding",
      "Role-play and fan fiction",
      "Naming NPCs and avatars"
    ]
  },
  wouldyourather: {
    about: {
      title: "Would You Rather Generator",
      description: "Our would-you-rather generator serves up random either-or questions across categories: funny, hard, deep, food, gross, and kid-friendly. Pick a category or mix them all for an endless supply of dilemmas to debate."
    },
    features: [
      "Seven categories, from funny to deep",
      "Generate one question or a whole batch",
      "Family-friendly and kid-safe options",
      "Copy questions in a click",
      "Works on any device, instantly",
      "Free, no sign-up, no ads in the way"
    ],
    useCases: [
      "Parties and game night",
      "Road trips and long car rides",
      "Classroom warm-ups and ice-breakers",
      "Dinner-table conversation",
      "Team-building and group bonding",
      "Date night and getting to know someone"
    ]
  },
  moodring: {
    about: {
      title: "Mood Ring Generator",
      description: "Our mood ring generator gives you a random mood-ring color and what it traditionally means, from calm blue to stressed black. It is a playful nod to classic mood rings, which change color with skin temperature rather than reading real emotions."
    },
    features: [
      "Tap for a random mood-ring color",
      "See the classic meaning behind each color",
      "Realistic ring color swatch",
      "Read again as many times as you like",
      "Works on any device, instantly",
      "Free, just for fun, no sign-up"
    ],
    useCases: [
      "Fun party and sleepover game",
      "Ice-breakers and check-ins",
      "Classroom mood check activities",
      "A playful daily 'how am I feeling'",
      "Inspiration for journaling prompts",
      "Pairing with the mood ring color guide"
    ]
  },
  trivia: {
    about: {
      title: "Trivia Questions Generator",
      description: "Our trivia questions generator serves up random questions with answers across eight categories: general knowledge, geography, history, science, movies, music, sports, and animals. Generate a quick set for a quiz round, then reveal each answer when you are ready."
    },
    features: [
      "Eight categories plus an all-mixed mode",
      "Every question comes with its answer",
      "Reveal answers one at a time",
      "Generate up to 20 questions at once",
      "Works on any device, instantly",
      "Free, no sign-up, no ads in the way"
    ],
    useCases: [
      "Quiz night with friends or family",
      "Classroom warm-ups and review games",
      "Pub and bar trivia rounds",
      "Road trips and long car rides",
      "Team-building and office breaks",
      "Solo practice and learning"
    ]
  },
  neverhaveiever: {
    about: {
      title: "Never Have I Ever Generator",
      description: "Our Never Have I Ever generator gives you random prompts across categories: classic, funny, party, couples, and kid-friendly. Pick a category or mix them all for an endless stream of statements to play with."
    },
    features: [
      "Five categories, from classic to couples",
      "Generate one prompt or a whole batch",
      "Family-friendly and kid-safe options",
      "Copy prompts in a click",
      "Works on any device, instantly",
      "Free, no sign-up required"
    ],
    useCases: [
      "Parties and game night",
      "Sleepovers and hangouts",
      "Road trips and long car rides",
      "Ice-breakers for new groups",
      "Date night and getting to know someone",
      "Team-building and group bonding"
    ]
  },
  colormixer: {
    about: {
      title: "Color Mixer",
      description: "Our color mixer shows you what two colors make when you blend them, based on paint and pigment (subtractive) mixing: the kind you do with paints, markers, and dyes. Pick any two colors and instantly see the result with a live swatch."
    },
    features: [
      "Mix any two of ten common colors",
      "Instant result with a live color swatch",
      "Based on real paint / pigment mixing",
      "Plain-language answer for each pair",
      "Works on any device, no sign-up",
      "Free and ad-light"
    ],
    useCases: [
      "Painting, crafts, and art class",
      "Answering 'what does X and Y make?'",
      "Mixing custom paint or icing colors",
      "Design and color-theory learning",
      "Kids' color experiments",
      "Planning a palette before you buy paint"
    ]
  }
};

export const getToolDescription = (key: ToolKey): ToolDescription => {
  switch (key) {
    case 'qr':
      return toolDescriptions[key];
    default:
      return toolDescriptions[key];
  }
};