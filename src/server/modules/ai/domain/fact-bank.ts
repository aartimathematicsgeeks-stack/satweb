/**
 * A small bank of ORIGINAL, verified, age-appropriate facts used by the offline mock AI provider
 * for non-maths subjects. The mock never invents facts: every generated item is built from
 * these entries. (A live provider is expected to produce far richer content.)
 */
export interface Fact {
  subject: 'SCI' | 'ENG' | 'GK';
  keywords: string[];
  question: string;
  answer: string;
  distractors: [string, string, string];
  trueStatement: string;
  falseStatement: string;
  blank: { text: string; accepted: string[] };
  term: string;
  match: string;
  explanation: string;
  numeric?: { question: string; value: number; unit?: string };
}

export const FACTS: Fact[] = [
  {
    subject: 'SCI',
    keywords: ['plant', 'leaf', 'leaves', 'photosynthesis', 'food', 'living'],
    question: 'Which part of a plant usually makes food using sunlight?',
    answer: 'Leaves',
    distractors: ['Roots', 'Flowers', 'Seeds'],
    trueStatement: 'Green plants make their own food using sunlight, water and carbon dioxide.',
    falseStatement: 'Green plants get all of their food ready-made from the soil.',
    blank: {
      text: 'Green plants make their food by a process called ____.',
      accepted: ['photosynthesis'],
    },
    term: 'Leaves',
    match: 'Make food using sunlight',
    explanation:
      'Leaves contain chlorophyll, which traps sunlight so the plant can make food (photosynthesis).',
  },
  {
    subject: 'SCI',
    keywords: ['plant', 'root', 'roots', 'soil', 'parts'],
    question: 'What is the main job of the roots of a plant?',
    answer: 'To absorb water and minerals from the soil',
    distractors: ['To make seeds', 'To catch sunlight', 'To produce flowers'],
    trueStatement: 'Roots hold a plant firmly in the soil.',
    falseStatement: 'Roots make most of the food for a plant.',
    blank: { text: 'The ____ of a plant absorb water from the soil.', accepted: ['roots', 'root'] },
    term: 'Roots',
    match: 'Absorb water from the soil',
    explanation: 'Roots anchor the plant and take in water and minerals from the soil.',
  },
  {
    subject: 'SCI',
    keywords: ['water', 'matter', 'state', 'states', 'solid', 'liquid', 'gas', 'ice', 'material'],
    question: 'What is water called when it is in its solid state?',
    answer: 'Ice',
    distractors: ['Steam', 'Dew', 'Rain'],
    trueStatement: 'Pure water freezes at 0 °C at normal air pressure.',
    falseStatement: 'Pure water boils at 50 °C at normal air pressure.',
    blank: { text: 'Water in its solid state is called ____.', accepted: ['ice'] },
    term: 'Ice',
    match: 'Solid form of water',
    explanation: 'Water can be a solid (ice), a liquid (water) or a gas (water vapour).',
    numeric: {
      question: 'At what temperature (in °C) does pure water boil at normal air pressure?',
      value: 100,
      unit: '°C',
    },
  },
  {
    subject: 'SCI',
    keywords: ['water', 'cycle', 'evaporation', 'condensation', 'weather', 'rain', 'matter'],
    question: 'What is the change of liquid water into water vapour called?',
    answer: 'Evaporation',
    distractors: ['Condensation', 'Freezing', 'Melting'],
    trueStatement: 'Wet clothes usually dry faster on a sunny, windy day.',
    falseStatement: 'Water can evaporate only at night.',
    blank: {
      text: 'The change of water vapour into liquid water is called ____.',
      accepted: ['condensation'],
    },
    term: 'Evaporation',
    match: 'Liquid water changing into vapour',
    explanation: 'Heat makes liquid water turn into water vapour; this is evaporation.',
  },
  {
    subject: 'SCI',
    keywords: ['magnet', 'magnets', 'magnetic', 'pole', 'poles'],
    question: 'Which of these is attracted by a magnet?',
    answer: 'An iron nail',
    distractors: ['A wooden spoon', 'A plastic ruler', 'A rubber eraser'],
    trueStatement: 'Like poles of two magnets repel each other.',
    falseStatement: 'A magnet attracts all metals, including copper and aluminium.',
    blank: {
      text: 'A freely hanging bar magnet comes to rest pointing in the ____-south direction.',
      accepted: ['north'],
    },
    term: 'Magnet',
    match: 'Attracts objects made of iron',
    explanation:
      'Magnets attract iron, nickel and cobalt, but not wood, plastic, rubber, copper or aluminium.',
  },
  {
    subject: 'SCI',
    keywords: ['light', 'shadow', 'shadows', 'opaque', 'transparent', 'mirror'],
    question: 'Which of these is a natural source of light?',
    answer: 'The Sun',
    distractors: ['The Moon', 'A mirror', 'A wooden door'],
    trueStatement: 'Light travels in straight lines.',
    falseStatement: 'A shadow forms when light passes through an object.',
    blank: {
      text: 'An object that does not let any light pass through it is called ____.',
      accepted: ['opaque'],
    },
    term: 'Opaque object',
    match: 'Does not let light pass through',
    explanation:
      'The Sun makes its own light. The Moon only reflects sunlight, and mirrors reflect light too.',
  },
  {
    subject: 'SCI',
    keywords: ['sun', 'planet', 'planets', 'earth', 'space', 'solar', 'moon', 'universe', 'sky'],
    question: 'Which planet is closest to the Sun?',
    answer: 'Mercury',
    distractors: ['Venus', 'Earth', 'Mars'],
    trueStatement: 'The Earth goes around the Sun once in about 365 days.',
    falseStatement: 'The Moon is a star that makes its own light.',
    blank: { text: 'The Earth spins on its ____, which causes day and night.', accepted: ['axis'] },
    term: "Earth's rotation",
    match: 'Causes day and night',
    explanation:
      'Mercury is the first planet from the Sun. The Moon reflects sunlight; it does not make light.',
    numeric: { question: 'How many planets are there in our Solar System?', value: 8 },
  },
  {
    subject: 'SCI',
    keywords: ['body', 'bone', 'bones', 'skeleton', 'organ', 'organs', 'human', 'heart'],
    question: 'Which organ pumps blood around the human body?',
    answer: 'The heart',
    distractors: ['The lungs', 'The stomach', 'The brain'],
    trueStatement: 'The skull protects the brain.',
    falseStatement: 'The heart is part of the digestive system.',
    blank: { text: 'The ____ pumps blood around the body.', accepted: ['heart'] },
    term: 'Heart',
    match: 'Pumps blood around the body',
    explanation:
      'The heart is a muscular organ that pumps blood through blood vessels to every part of the body.',
    numeric: {
      question: 'How many bones are there in the body of a typical adult human?',
      value: 206,
    },
  },
  {
    subject: 'SCI',
    keywords: ['food', 'nutrition', 'nutrient', 'nutrients', 'health', 'diet', 'healthy'],
    question: 'Which nutrient in food helps our body to grow and repair itself?',
    answer: 'Proteins',
    distractors: ['Water', 'Fibre', 'Sugar'],
    trueStatement: 'Fruits and vegetables give us vitamins and minerals.',
    falseStatement: 'Our body does not need water to stay healthy.',
    blank: {
      text: 'Food rich in ____ helps build and repair our muscles.',
      accepted: ['protein', 'proteins'],
    },
    term: 'Proteins',
    match: 'Build and repair the body',
    explanation: 'Proteins (from pulses, eggs, milk, nuts) are body-building foods.',
  },
  {
    subject: 'SCI',
    keywords: [
      'animal',
      'animals',
      'mammal',
      'mammals',
      'living',
      'habitat',
      'herbivore',
      'insect',
    ],
    question: 'Which of these animals is a mammal?',
    answer: 'Dolphin',
    distractors: ['Shark', 'Frog', 'Eagle'],
    trueStatement: 'Mammals feed their young ones with milk.',
    falseStatement: 'Every animal that lives in water is a fish.',
    blank: {
      text: 'Animals that eat only plants are called ____.',
      accepted: ['herbivores', 'herbivore'],
    },
    term: 'Herbivore',
    match: 'Eats only plants',
    explanation:
      'Dolphins breathe air with lungs and feed their young with milk, so they are mammals.',
    numeric: { question: 'How many legs does an insect have?', value: 6 },
  },
  {
    subject: 'SCI',
    keywords: ['air', 'gas', 'gases', 'breathing', 'respiration', 'oxygen'],
    question: 'Which gas do we need to take in when we breathe to stay alive?',
    answer: 'Oxygen',
    distractors: ['Carbon dioxide', 'Helium', 'Neon'],
    trueStatement: 'Air takes up space.',
    falseStatement: 'Air is made of only one gas.',
    blank: { text: 'Plants take in ____ dioxide from the air to make food.', accepted: ['carbon'] },
    term: 'Oxygen',
    match: 'Needed by us for breathing',
    explanation: 'Our body uses oxygen from the air we breathe in; we breathe out carbon dioxide.',
  },
  {
    subject: 'SCI',
    keywords: ['force', 'forces', 'motion', 'gravity', 'friction', 'push', 'pull', 'movement'],
    question: 'What is the force that pulls objects towards the Earth called?',
    answer: 'Gravity',
    distractors: ['Friction', 'Magnetism', 'Buoyancy'],
    trueStatement: 'Friction slows down a ball rolling on the ground.',
    falseStatement:
      'A ball rolls farther on a rough carpet than on a smooth floor when pushed equally hard.',
    blank: {
      text: 'The force that opposes motion between two surfaces in contact is called ____.',
      accepted: ['friction'],
    },
    term: 'Gravity',
    match: 'Pulls objects towards the Earth',
    explanation:
      'Gravity pulls everything towards the Earth; that is why things fall when we drop them.',
  },
  {
    subject: 'SCI',
    keywords: ['sound', 'vibration', 'vibrations', 'hearing', 'music'],
    question: 'What kind of movement produces sound?',
    answer: 'Vibration',
    distractors: ['Reflection', 'Evaporation', 'Rotation'],
    trueStatement: 'Sound cannot travel through empty space (a vacuum).',
    falseStatement: 'Sound travels faster than light.',
    blank: { text: 'Sound is produced when objects ____.', accepted: ['vibrate'] },
    term: 'Vibration',
    match: 'Quick to-and-fro movement that makes sound',
    explanation:
      'A vibrating object (like a guitar string) makes the air vibrate, and we hear sound.',
  },
  {
    subject: 'ENG',
    keywords: ['grammar', 'noun', 'nouns', 'plural', 'singular', 'english', 'word', 'words'],
    question: "What is the plural of 'child'?",
    answer: 'children',
    distractors: ['childs', 'childes', 'childrens'],
    trueStatement: 'A noun is a naming word.',
    falseStatement: 'An adjective is an action word.',
    blank: { text: "The past tense of 'go' is ____.", accepted: ['went'] },
    term: 'Noun',
    match: 'A naming word',
    explanation: "'Child' has an irregular plural: 'children'.",
  },
  {
    subject: 'ENG',
    keywords: ['verb', 'verbs', 'sentence', 'grammar', 'tense', 'opposite', 'antonym', 'english'],
    question: "Which word is the verb in the sentence 'The cat jumps over the wall'?",
    answer: 'jumps',
    distractors: ['cat', 'wall', 'over'],
    trueStatement: 'A verb tells us about an action or a state.',
    falseStatement: 'Every sentence must end with a comma.',
    blank: { text: "The opposite of 'hot' is ____.", accepted: ['cold'] },
    term: 'Verb',
    match: 'An action word',
    explanation: "'Jumps' tells us what the cat does, so it is the verb.",
  },
  {
    subject: 'GK',
    keywords: ['calendar', 'time', 'day', 'days', 'week', 'month', 'year', 'general'],
    question: 'How many days are there in a leap year?',
    answer: '366',
    distractors: ['365', '364', '360'],
    trueStatement: 'A week has seven days.',
    falseStatement: 'A year has thirteen months.',
    blank: { text: 'There are ____ hours in one day.', accepted: ['24', 'twenty-four'] },
    term: 'Leap year',
    match: 'Has 366 days',
    explanation: 'A leap year has one extra day, 29 February, so it has 366 days.',
    numeric: { question: 'How many hours are there in one day?', value: 24 },
  },
  {
    subject: 'GK',
    keywords: ['geography', 'earth', 'ocean', 'oceans', 'continent', 'continents', 'world', 'map'],
    question: 'Which is the largest ocean on Earth?',
    answer: 'Pacific Ocean',
    distractors: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'],
    trueStatement: 'Asia is the largest continent by area.',
    falseStatement: 'Australia is the largest continent by area.',
    blank: { text: 'The largest ocean on Earth is the ____ Ocean.', accepted: ['pacific'] },
    term: 'Pacific Ocean',
    match: 'The largest ocean',
    explanation: 'The Pacific Ocean is the largest and deepest of Earth’s oceans.',
    numeric: { question: 'How many continents are there on Earth?', value: 7 },
  },
];

/** Picks facts relevant to the subject/topic: keyword matches first, then the rest of the subject. */
export function relevantFacts(subjectCode: string, subjectName: string, text: string): Fact[] {
  const code = subjectCode.toUpperCase();
  const name = subjectName.toLowerCase();
  const subject: Fact['subject'] | null =
    code.startsWith('SCI') || name.includes('science')
      ? 'SCI'
      : code.startsWith('ENG') || name.includes('english')
        ? 'ENG'
        : code.startsWith('GK') || name.includes('general')
          ? 'GK'
          : null;
  const pool = subject ? FACTS.filter((f) => f.subject === subject) : FACTS;
  const words = new Set(
    text
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter(Boolean),
  );
  const score = (f: Fact) => f.keywords.filter((k) => words.has(k)).length;
  return pool
    .map((f, i) => ({ f, i, s: score(f) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((x) => x.f);
}
