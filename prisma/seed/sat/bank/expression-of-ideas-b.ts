import type { SatBank } from '../types';

/** Extra expression-of-ideas items (part b). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'expression-of-ideas',
  items: {
    'rhetorical-synthesis': [
      {
        id: 'q201',
        difficulty: 'EASY',
        passage:
          'While researching a topic, a student has taken the following notes:\n• *Turritopsis dohrnii* is a jellyfish about 4.5 millimeters wide.\n• When injured or stressed, it can revert to an earlier life stage called a polyp.\n• From the polyp, it can grow into an adult again.\n• Because of this ability, it is sometimes called the "immortal jellyfish."',
        stem: 'The student wants to explain why *Turritopsis dohrnii* is called the "immortal jellyfish." Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          '*Turritopsis dohrnii*, sometimes called the "immortal jellyfish," is about 4.5 millimeters wide.',
          '*Turritopsis dohrnii* is called the "immortal jellyfish" because, when injured or stressed, it can revert to an earlier life stage and then grow into an adult again.',
          '*Turritopsis dohrnii* is a tiny jellyfish, only about 4.5 millimeters wide.',
          'One life stage of *Turritopsis dohrnii* is called a polyp.',
        ],
        correct: 1,
        explanation:
          'To explain a nickname, the sentence must give the reason for it. The choice with "because" connects the name to the jellyfish\'s ability to revert to a polyp and grow up again. The first choice mentions the nickname but pairs it with the animal\'s size, which does not explain it. The other two choices give its size and the name of one life stage without saying why it is called immortal.',
        hint: 'Look for a choice that gives a reason, not just the nickname.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The nickname appears, but the size of the jellyfish does not explain why it is called immortal.',
          },
          2: {
            type: 'MISREAD',
            why: 'This tells you how big the jellyfish is, not why it has its nickname.',
          },
          3: {
            type: 'TRAP',
            why: 'Naming the polyp stage is not enough. You need the reverting and regrowing to explain "immortal."',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        passage:
          'While researching a topic, a student has taken the following notes:\n• The Pony Express was a mail service that began operating in April 1860.\n• Riders on horseback carried mail about 3,000 kilometers between St. Joseph, Missouri, and Sacramento, California.\n• A delivery took roughly ten days.\n• In October 1861, the first transcontinental telegraph line was completed, allowing messages to cross the country almost instantly.\n• The Pony Express shut down two days later.',
        stem: 'The student wants to explain why the Pony Express ended. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'The Pony Express carried mail between St. Joseph, Missouri, and Sacramento, California.',
          'Pony Express riders carried mail about 3,000 kilometers in roughly ten days.',
          'The Pony Express shut down in October 1861, just after the first transcontinental telegraph line made it possible to send messages across the country almost instantly.',
          'The Pony Express began operating in April 1860.',
        ],
        correct: 2,
        explanation:
          'The goal asks why the service ended. Only the choice about October 1861 mentions its end and connects it to the telegraph, which could send messages almost instantly instead of in ten days. The other choices describe the route, the speed of deliveries, and the starting date, none of which explains the shutdown.',
        hint: 'Which choice mentions the end of the service at all?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This gives the route the riders followed. It says nothing about why the service ended.',
          },
          1: {
            type: 'TRAP',
            why: 'Ten days was slow next to the telegraph, but this never mentions the telegraph or the shutdown.',
          },
          3: {
            type: 'MISREAD',
            why: 'This is when the service began. The goal asks why it ended.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Chess developed from chaturanga, a game that originated in India.\n• Shogi, a Japanese board game, also descends from chaturanga.\n• In chess, captured pieces are removed from the game.\n• In shogi, a player can return captured pieces to the board as their own.',
        stem: 'The student wants to emphasize a similarity between chess and shogi. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'In chess, captured pieces are removed from the game, but in shogi they can be returned to the board.',
          'Shogi is a Japanese board game in which a player can return captured pieces to the board.',
          'Chess developed from chaturanga, a game that originated in India.',
          'Chess and shogi both descend from chaturanga, a game that originated in India.',
        ],
        correct: 3,
        explanation:
          'A similarity needs both games and something they share. “Chess and shogi both descend from chaturanga, a game that originated in India.” names both games and their common ancestor. The sentence about captured pieces mentions both games but shows a difference. The other two sentences describe only one game each.',
        hint: 'Look for both games and the word "both."',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Both games appear, but "but" introduces a difference in how captured pieces work.',
          },
          1: {
            type: 'MISREAD',
            why: 'This describes only shogi, so no similarity with chess is shown.',
          },
          2: {
            type: 'TRAP',
            why: 'Chaturanga is the shared ancestor, but this sentence names only chess, so the similarity is hidden.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'EASY',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Mosquito Bay is located on Vieques, an island off the coast of Puerto Rico.\n• Its water contains huge numbers of microscopic organisms called dinoflagellates.\n• When disturbed, dinoflagellates give off a blue-green glow.\n• In 2008, Mosquito Bay was named the brightest bioluminescent bay in the world.',
        stem: "The student wants to explain why Mosquito Bay's water glows. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          "Mosquito Bay's water glows because it contains huge numbers of dinoflagellates, microscopic organisms that give off a blue-green light when disturbed.",
          'Mosquito Bay is located on Vieques, an island off the coast of Puerto Rico.',
          'In 2008, Mosquito Bay was named the brightest bioluminescent bay in the world.',
          'Mosquito Bay, on the island of Vieques, is known for its glowing water.',
        ],
        correct: 0,
        explanation:
          'To explain why the water glows, the sentence must name the cause. The first choice identifies the dinoflagellates and says they give off light when disturbed. The other choices tell where the bay is or that it is famous for glowing, but none explains what makes the glow happen.',
        hint: 'What is actually producing the light?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'This tells you where the bay is, not why its water glows.',
          },
          2: {
            type: 'TRAP',
            why: 'Being named the brightest bay shows the glow is impressive, but it does not explain its cause.',
          },
          3: {
            type: 'TRAP',
            why: 'This says the water glows but never says why. The dinoflagellates are missing.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Animal behaviorist Ruth Adeyemi studied whether dogs "catch" yawns from people.\n• She had 25 dogs watch either a familiar person or a stranger yawn.\n• She expected the dogs to yawn more in response to strangers, since strangers might make them anxious.\n• Instead, the dogs yawned more often after watching familiar people yawn.',
        stem: "The student wants to emphasize that the study's result was unexpected. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          'Adeyemi had 25 dogs watch either a familiar person or a stranger yawn.',
          'Adeyemi expected dogs to yawn more in response to strangers, but the dogs yawned more often after watching familiar people yawn.',
          "In Adeyemi's study, dogs yawned more often after watching familiar people yawn than after watching strangers yawn.",
          'Adeyemi studied whether dogs catch yawns from people.',
        ],
        correct: 1,
        explanation:
          'A result can only be "unexpected" in relation to an expectation, so the sentence needs both. The choice beginning "Adeyemi expected" states her prediction and then, with "but," the opposite result. The choice reporting that dogs yawned more after familiar people is accurate and tempting, but without the prediction a reader cannot tell the result was surprising. The other two choices describe the method and the research question.',
        hint: 'How would a reader know a result was surprising? What else must the sentence include?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This describes how the study was set up. No result, expected or unexpected, is given.',
          },
          2: {
            type: 'TRAP',
            why: 'This is the result, but without Adeyemi’s opposite prediction, nothing shows it was unexpected.',
          },
          3: {
            type: 'MISREAD',
            why: 'This states the research question. It gives neither the expectation nor the result.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• An urban heat island is a city area that is significantly warmer than the surrounding countryside.\n• Heat islands form largely because pavement and buildings absorb sunlight during the day and release the heat at night.\n• In one city, researchers found that the densest neighborhoods were up to 7°C warmer at night than nearby farmland.\n• Planting trees and installing light-colored roofs can reduce the effect.',
        stem: 'The student wants to explain what causes urban heat islands. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'An urban heat island is a city area that is significantly warmer than the surrounding countryside.',
          'Planting trees and installing light-colored roofs can reduce the urban heat island effect.',
          'Urban heat islands form largely because pavement and buildings absorb sunlight during the day and release the heat at night.',
          'In one city, researchers found that the densest neighborhoods were up to 7°C warmer at night than nearby farmland.',
        ],
        correct: 2,
        explanation:
          'The goal asks for a cause. The choice stating that heat islands form "because pavement and buildings absorb sunlight" and release the heat at night gives that cause. The definition is tempting because it explains what a heat island is, but defining something is not explaining why it happens. The other choices give a solution and an example measurement.',
        hint: 'Defining a heat island and explaining why it forms are different goals. Which choice says why?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This defines a heat island, which sounds like an explanation, but it never says what causes one.',
          },
          1: {
            type: 'MISREAD',
            why: 'These are ways to reduce heat islands. The goal asks what causes them.',
          },
          3: {
            type: 'MISREAD',
            why: 'This measures how strong one heat island is, not what causes it.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Refracting telescopes use lenses to gather and focus light.\n• Reflecting telescopes use curved mirrors to gather and focus light.\n• Large lenses sag under their own weight, which limits how big refracting telescopes can be.\n• Mirrors can be supported from behind, so reflecting telescopes can be built much larger.\n• The largest refracting telescope has a lens about 1 meter across; some reflecting telescopes have mirrors more than 10 meters across.',
        stem: 'The student wants to explain why reflecting telescopes can be built larger than refracting telescopes. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Refracting telescopes use lenses to gather and focus light, while reflecting telescopes use curved mirrors.',
          'The largest refracting telescope has a lens about 1 meter across, while some reflecting telescopes have mirrors more than 10 meters across.',
          'Reflecting telescopes, which use curved mirrors to gather and focus light, can be built much larger than refracting telescopes.',
          'Because mirrors can be supported from behind while large lenses sag under their own weight, reflecting telescopes can be built much larger than refracting ones.',
        ],
        correct: 3,
        explanation:
          'The goal asks "why," so the sentence must give a reason. The choice beginning "Because mirrors can be supported from behind" explains the size difference with the physical reason. The size comparison (1 meter versus more than 10) shows that reflecting telescopes are larger but not why. The sentence saying reflecting telescopes "can be built much larger" states the fact without a cause. The sentence contrasting lenses and mirrors names the difference in design but does not connect it to size.',
        hint: 'Several choices show that reflectors are bigger. Which one explains the reason?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Lenses versus mirrors is the key difference, but nothing here explains how it affects size.',
          },
          1: {
            type: 'TRAP',
            why: 'The numbers show that reflectors are larger, but not why they can be built that way.',
          },
          2: {
            type: 'TRAP',
            why: 'This states that reflectors can be larger but gives no reason, such as lenses sagging under their weight.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• The Ishango bone is a baboon bone marked with groups of notches.\n• It was found in 1950 near the Semliki River, in what is now the Democratic Republic of the Congo.\n• It is estimated to be about 20,000 years old.\n• Some researchers believe the notches record a counting system or a lunar calendar.',
        stem: 'The student wants to introduce the Ishango bone and a theory about its purpose to an audience unfamiliar with the object. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'The Ishango bone, a roughly 20,000-year-old baboon bone marked with groups of notches, may record a counting system or a lunar calendar, according to some researchers.',
          'Some researchers believe that the notches on the Ishango bone record a counting system or a lunar calendar.',
          'The Ishango bone, a baboon bone marked with groups of notches, was found in 1950 near the Semliki River.',
          'Found in what is now the Democratic Republic of the Congo, the Ishango bone is estimated to be about 20,000 years old.',
        ],
        correct: 0,
        explanation:
          'The goal has two parts: identify the object for unfamiliar readers, and present a theory about its purpose. The first choice describes what the Ishango bone is (an ancient baboon bone with notches) and gives the counting or calendar theory. The choice beginning "Some researchers believe" presents the theory, but an unfamiliar reader would not know what the Ishango bone is. The other two choices identify the bone but offer no theory about its purpose.',
        hint: 'Check for both an explanation of what the object is and an idea about what it was for.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The theory is here, but a reader who has never heard of the Ishango bone is not told what it is.',
          },
          2: {
            type: 'TRAP',
            why: 'This identifies the bone and where it was found, but gives no theory about its purpose.',
          },
          3: {
            type: 'MISREAD',
            why: 'Its location and age are accurate, but the theory about its purpose is missing.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Engineer Nadia Haddad designed a low-cost device that collects drinking water from fog.\n• The device is a mesh net stretched between two poles.\n• Fog droplets collect on the mesh and drip into a trough.\n• In a coastal village in Morocco, a set of the nets collects about 6,000 liters of water on a foggy day.\n• Before the nets were installed, villagers walked up to three hours a day to fetch water.',
        stem: "The student wants to emphasize the impact of Haddad's nets on the villagers' daily lives. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          "Haddad's low-cost device, a mesh net stretched between two poles, collects drinking water from fog.",
          'Villagers in coastal Morocco who once walked up to three hours a day to fetch water now have nets that collect about 6,000 liters of water on a foggy day.',
          "As fog droplets collect on Haddad's mesh nets, they drip into a trough.",
          "A set of Haddad's nets in a coastal Moroccan village collects about 6,000 liters of water on a foggy day.",
        ],
        correct: 1,
        explanation:
          "Impact on daily lives means showing how life changed for the villagers. The choice contrasting the three-hour walks with the nets' 6,000 liters does that. The choice giving only the 6,000-liter figure is tempting because it is impressive, but it says nothing about the villagers' lives before or after. The other two choices explain how the device works.",
        hint: 'To show an impact on people, a sentence needs a sense of what their lives were like before.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This describes what the device is. It does not show any change in the villagers’ lives.',
          },
          2: {
            type: 'MISREAD',
            why: 'This explains how the nets work, not how they changed daily life in the village.',
          },
          3: {
            type: 'TRAP',
            why: 'An impressive amount, but nothing about the villagers’ lives, such as the long walks they no longer need.',
          },
        },
      },
      {
        id: 'q210',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• The bee hummingbird, found in Cuba, is the smallest bird in the world.\n• It weighs about 2 grams.\n• The giant hummingbird lives in the Andes Mountains of South America.\n• It weighs about 20 grams, roughly ten times as much as the bee hummingbird.\n• Both species can hover in place by beating their wings rapidly.',
        stem: 'The student wants to emphasize a difference in size between the two species. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Both the bee hummingbird and the giant hummingbird can hover in place by beating their wings rapidly.',
          'The bee hummingbird, which lives in Cuba, weighs only about 2 grams.',
          'At about 20 grams, the giant hummingbird weighs roughly ten times as much as the bee hummingbird.',
          'The bee hummingbird lives in Cuba, while the giant hummingbird lives in the Andes Mountains.',
        ],
        correct: 2,
        explanation:
          "A difference in size must compare the two birds' sizes. “At about 20 grams, the giant hummingbird weighs roughly ten times as much as the bee hummingbird.” does that directly. The sentence about Cuba and the Andes compares the species but on location, not size. The sentence about the bee hummingbird's weight gives one size with nothing to compare it to. The sentence about hovering states a similarity.",
        hint: 'Which choice compares how big the two birds are?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This is a similarity, hovering, not a difference in size.',
          },
          1: {
            type: 'TRAP',
            why: 'One bird’s weight is given, but there is nothing to compare it with, so no difference is shown.',
          },
          3: {
            type: 'TRAP',
            why: 'This is a difference, but in where they live, not in how big they are.',
          },
        },
      },
      {
        id: 'q211',
        difficulty: 'HARD',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Archaeologists excavated a 9,000-year-old village at a site called Tell Qarmun.\n• In storage pits, they found charred grains of wild barley.\n• Chemical analysis of stone basins from the village revealed residues of fermented grain.\n• Based on these residues, the team concluded that villagers brewed a beer-like drink.\n• Earlier studies had dated the oldest evidence of brewing in the region to about 7,000 years ago.',
        stem: "The student wants to present the team's conclusion and the evidence on which it was based. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          'At Tell Qarmun, a 9,000-year-old village, archaeologists found charred grains of wild barley in storage pits.',
          'The team that excavated Tell Qarmun concluded that its residents brewed a beer-like drink about 9,000 years ago, about 2,000 years earlier than the previous oldest evidence of brewing in the region.',
          'Chemical analysis of stone basins from Tell Qarmun, a 9,000-year-old village, revealed residues of fermented grain.',
          'Based on residues of fermented grain found in stone basins, archaeologists concluded that residents of the 9,000-year-old village of Tell Qarmun brewed a beer-like drink.',
        ],
        correct: 3,
        explanation:
          'The goal has two parts: the conclusion (villagers brewed a beer-like drink) and its basis (residues of fermented grain in stone basins). The choice beginning "Based on residues" includes both. The choice comparing Tell Qarmun with earlier evidence is the strongest trap: it states the conclusion and why it matters, but not the evidence behind it. The basin-analysis sentence gives the evidence without the conclusion. The barley sentence gives a finding that the notes do not connect to the conclusion.',
        hint: 'You need a "what they concluded" and a "how they knew." Check every choice for both.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Barley grains are a find from the site, but the notes base the conclusion on basin residues, and no conclusion is stated here.',
          },
          1: {
            type: 'TRAP',
            why: 'This gives the conclusion and its importance, but the evidence (fermented residues in basins) is missing.',
          },
          2: {
            type: 'TRAP',
            why: 'This is the evidence, but it stops before the conclusion that villagers brewed a beer-like drink.',
          },
        },
      },
      {
        id: 'q212',
        difficulty: 'HARD',
        passage:
          "While researching a topic, a student has taken the following notes:\n• Bioengineer Leila Farahani developed a microscope made mostly of folded paper.\n• It can magnify objects up to 140 times.\n• It costs about USD 1.50 to produce.\n• Conventional laboratory microscopes typically cost hundreds or thousands of dollars.\n• Field researchers have used Farahani's microscope to identify disease-carrying parasites in blood samples.",
        stem: "The student wants to emphasize that Farahani's microscope is inexpensive yet useful in real-world research. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          "Although it costs only about USD 1.50 to produce, Farahani's paper microscope has been used by field researchers to identify disease-carrying parasites in blood samples.",
          "Farahani's microscope costs about USD 1.50 to produce, while conventional laboratory microscopes typically cost hundreds or thousands of dollars.",
          "Made mostly of folded paper, Farahani's microscope can magnify objects up to 140 times.",
          'Field researchers have identified disease-carrying parasites in blood samples using a microscope made mostly of folded paper.',
        ],
        correct: 0,
        explanation:
          'The goal has two parts: low cost and real-world usefulness. The choice beginning "Although it costs only about USD 1.50" states the price and then the actual field use. The cost comparison with conventional microscopes proves cheapness but says nothing about use. The 140-times magnification is a technical capability, not evidence of use in real research. The sentence about field researchers shows use, and "folded paper" hints at low cost, but the cost itself is never stated.',
        hint: 'Two boxes to check: Does the sentence state the cost? Does it show the microscope being used in actual research?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'This proves the microscope is cheap, but it never shows the microscope being used in real research.',
          },
          2: {
            type: 'TRAP',
            why: 'Magnification is a specification, not a real-world use, and the low cost is not stated.',
          },
          3: {
            type: 'TRAP',
            why: '"Folded paper" only hints at cheapness. The goal needs the low cost stated, and it is not.',
          },
        },
      },
      {
        id: 'q213',
        difficulty: 'HARD',
        passage:
          "While researching a topic, a student has taken the following notes:\n• Norse settlers lived in Greenland from about 985 CE until the mid-1400s.\n• Historian Astrid Lund argues that a cooling climate made farming impossible, forcing the settlers to leave.\n• Historian Martin Okafor argues that falling European demand for walrus ivory, the colony's main export, undermined its economy.\n• Both historians agree that the settlements were abandoned gradually rather than all at once.",
        stem: "The student wants to present both historians' explanations and emphasize a point on which they agree. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          'Historians Astrid Lund and Martin Okafor agree that the Norse settlements in Greenland were abandoned gradually rather than all at once.',
          'Although Lund attributes the abandonment of Norse Greenland to a cooling climate and Okafor to falling European demand for walrus ivory, the two historians agree that the settlements were abandoned gradually.',
          "Lund argues that a cooling climate made farming impossible in Norse Greenland, whereas Okafor argues that falling demand for walrus ivory undermined the colony's economy.",
          "Okafor, who agrees with Lund that Norse Greenland was abandoned gradually, argues that falling European demand for walrus ivory undermined the colony's economy.",
        ],
        correct: 1,
        explanation:
          'The goal has three parts: Lund\'s explanation, Okafor\'s explanation, and their point of agreement. The choice beginning "Although Lund attributes" includes all three. The sentence beginning "Lund argues… whereas Okafor argues" gives both explanations but no agreement. The sentence about both historians agreeing gives the agreement but neither explanation. The sentence about Okafor gives his explanation and the agreement, but Lund\'s cooling-climate explanation is missing.',
        hint: 'Count the parts of the goal: two explanations and one agreement. Which choice has all three?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The agreement is here, but neither historian’s explanation for the abandonment is given.',
          },
          2: {
            type: 'TRAP',
            why: 'Both explanations are here, but the point they agree on (a gradual abandonment) is missing.',
          },
          3: {
            type: 'TRAP',
            why: 'Okafor’s view and the agreement appear, but Lund’s own explanation, the cooling climate, is left out.',
          },
        },
      },
      {
        id: 'q214',
        difficulty: 'HARD',
        passage:
          'While researching a topic, a student has taken the following notes:\n• In the 1830s, Charles Babbage designed the Analytical Engine, a mechanical general-purpose computer.\n• The machine was never completed.\n• In 1843, Ada Lovelace published notes on the Analytical Engine.\n• Her notes included a step-by-step method for the machine to calculate a sequence called the Bernoulli numbers.\n• This method is often described as the first published computer program.',
        stem: "The student wants to emphasize Lovelace's contribution for an audience already familiar with Babbage's Analytical Engine. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          'In the 1830s, Charles Babbage designed the Analytical Engine, a mechanical general-purpose computer, but the machine was never completed.',
          'In 1843, Ada Lovelace published notes on the Analytical Engine, a mechanical general-purpose computer designed by Charles Babbage.',
          "Lovelace's 1843 notes on the Analytical Engine included a step-by-step method for calculating the Bernoulli numbers, often described as the first published computer program.",
          'In 1843, Ada Lovelace published notes on a mechanical general-purpose computer that had been designed in the 1830s but never completed.',
        ],
        correct: 2,
        explanation:
          'Two requirements: highlight what Lovelace contributed, and skip explanations the audience does not need. The choice describing her method for the Bernoulli numbers, "often described as the first published computer program," states her specific contribution and refers to the Analytical Engine by name without explaining it. The two choices that describe the machine as "a mechanical general-purpose computer" spend words on background this audience already knows and never say what her notes contained. The Babbage sentence does not mention Lovelace at all.',
        hint: 'This audience already knows the machine. What would they want to learn about Lovelace?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This is all about Babbage and his machine. Lovelace’s contribution is not mentioned.',
          },
          1: {
            type: 'TRAP',
            why: 'This explains the machine to readers who already know it and never says what her notes contributed.',
          },
          3: {
            type: 'TRAP',
            why: 'Describing the machine is unneeded background here, and the program that made her notes important is missing.',
          },
        },
      },
      {
        id: 'q215',
        difficulty: 'HARD',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Many English words for foods were borrowed from other languages.\n• "Avocado" comes from *ahuacatl*, a word in the Nahuatl language.\n• "Yogurt" comes from Turkish.\n• "Ketchup" probably comes from a Hokkien Chinese word for a fermented fish sauce.\n• Today, "ketchup" usually refers to a sweet tomato sauce.\n• Borrowed words often change in meaning or form after entering English.',
        stem: "The student wants to use a specific example to show how a borrowed word's meaning can change after it enters English. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          'Many English words for foods, such as "avocado" and "yogurt," were borrowed from other languages.',
          'Borrowed words often change in meaning or form after entering English.',
          'The English word "avocado" comes from *ahuacatl*, a word in the Nahuatl language.',
          '"Ketchup," which today usually refers to a sweet tomato sauce, probably comes from a Hokkien Chinese word for a fermented fish sauce.',
        ],
        correct: 3,
        explanation:
          'The goal needs a specific word whose meaning shifted. The "ketchup" sentence shows a word that once referred to a fermented fish sauce and now refers to a tomato sauce: a clear change in meaning. The "avocado" sentence is the closest trap: *ahuacatl* became "avocado," which is a change in form (spelling and sound), not in meaning. The general statement about borrowed words makes the claim without an example, and the sentence about "avocado" and "yogurt" shows borrowing but no change of any kind.',
        hint: 'Distinguish a change in how a word looks or sounds from a change in what it refers to.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'These examples show borrowing, but nothing about either word’s meaning changing.',
          },
          1: {
            type: 'MISREAD',
            why: 'This states the general idea but gives no specific example, which the goal requires.',
          },
          2: {
            type: 'TRAP',
            why: 'Ahuacatl becoming "avocado" is a change in form. The word still names the same fruit, so its meaning did not change.',
          },
        },
      },
      {
        id: 'q216',
        difficulty: 'HARD',
        passage:
          'While researching a topic, a student has taken the following notes:\n• In 2022, the city of Eastbrook introduced curbside compost collection.\n• In 2021, Eastbrook households sent an average of 18 kilograms of trash to landfills per week.\n• In 2023, the average was 12 kilograms per week.\n• Over the same period, the average in the neighboring city of Ridgeway, which has no compost program, stayed at about 17 kilograms per week.',
        stem: "The student wants to suggest that the compost program, rather than a region-wide trend, explains the drop in Eastbrook's landfill trash. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          "After Eastbrook introduced curbside compost collection in 2022, its households' average weekly landfill trash fell from 18 to 12 kilograms, while in neighboring Ridgeway, which has no such program, the average stayed at about 17 kilograms.",
          'Eastbrook households sent an average of 18 kilograms of trash to landfills per week in 2021 but only 12 kilograms in 2023, after the city introduced curbside compost collection.',
          'In 2023, Eastbrook households sent an average of 12 kilograms of trash to landfills per week, compared with about 17 kilograms in neighboring Ridgeway.',
          'Neighboring Ridgeway, which has no compost program, saw its average weekly landfill trash stay at about 17 kilograms from 2021 to 2023.',
        ],
        correct: 0,
        explanation:
          "To rule out a region-wide trend, the sentence must show the drop in Eastbrook and a comparison city without the program where no drop occurred. The first choice gives Eastbrook's fall from 18 to 12 kilograms after the program began and Ridgeway's steady 17 kilograms. The choice giving only Eastbrook's before-and-after numbers is tempting, but trash might have fallen everywhere. The 2023 comparison with Ridgeway shows no drop over time and never mentions the program. The Ridgeway-only sentence never shows Eastbrook's change.",
        hint: 'To show the program, and not something affecting the whole region, made the difference, what kind of comparison do you need?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'This shows the drop, but without the neighboring city you cannot rule out a drop that happened everywhere.',
          },
          2: {
            type: 'TRAP',
            why: 'One year’s comparison shows no change over time and never mentions the compost program.',
          },
          3: {
            type: 'MISREAD',
            why: 'Ridgeway is the comparison, but Eastbrook’s drop and its program are left out entirely.',
          },
        },
      },
    ],
    transitions: [
      {
        id: 'q201',
        difficulty: 'EASY',
        passage:
          'Mercury is the planet closest to the sun. ______ it is not the hottest planet; that distinction belongs to Venus, whose thick atmosphere traps heat.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['For example,', 'However,', 'Therefore,', 'Similarly,'],
        correct: 1,
        explanation:
          'A reader would expect the planet closest to the sun to be the hottest, and the second sentence says it is not. That contrast with an expectation calls for “However,”. “Therefore,” would mean being closest to the sun causes Mercury not to be the hottest, which makes no sense. “For example,” and “Similarly,” would present the second sentence as an illustration of or a parallel to the first, but it goes against what the first sentence suggests.',
        hint: 'What would you expect about the planet closest to the sun? Does the second sentence match that?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Not being the hottest is not an example of being closest to the sun. It goes against what you would expect.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Being closest to the sun would make Mercury hotter, not cooler, so "Therefore" sets up false logic.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Similarly" marks a parallel idea, but the second sentence breaks the expectation set by the first.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        passage:
          'Some animals use tools to get food. ______ sea otters float on their backs and crack open clams by striking them against rocks balanced on their chests.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Nevertheless,', 'In contrast,', 'For instance,', 'Finally,'],
        correct: 2,
        explanation:
          'The first sentence makes a general claim (some animals use tools); the second gives a specific case (sea otters using rocks). “For instance,” introduces an example. “Nevertheless,” and “In contrast,” signal opposition, but the otters support the claim. “Finally,” marks the last step in a sequence or list, and there is no sequence here.',
        hint: 'How do sea otters relate to the claim about animals using tools?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Otters using rocks supports the first sentence, so "despite that" does not fit.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Nothing about the otters contrasts with tool use. They are a case of it.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Finally" signals the last item in a sequence, but there are no earlier steps here.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        passage:
          "Heavy spring rains left the region's fields flooded for weeks. ______ many farmers had to delay planting their corn until early summer.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['For example,', 'Likewise,', 'Nonetheless,', 'Consequently,'],
        correct: 3,
        explanation:
          'Farmers delayed planting because their fields were flooded, so the second sentence is a result of the first. “Consequently,” signals that cause-and-effect relationship. “Nonetheless,” would mean the farmers delayed planting despite the flooding, which reverses the logic. “For example,” would make the delay an example of the rain, and “Likewise,” would make it a parallel event rather than a result.',
        hint: 'Why did the farmers have to wait?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Delayed planting is not an example of rain. It is what the flooding caused.',
          },
          1: {
            type: 'CONCEPT',
            why: '"Likewise" signals a similar event, but the delay is a result of the flooding.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Nonetheless" means "despite that," but the farmers waited because of the flooding.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'EASY',
        passage:
          'The new train line will cut travel time between the two cities from three hours to ninety minutes. ______ the trains will run every half hour, giving riders far more flexibility than the current schedule of four trips a day.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Additionally,', 'However,', 'For example,', 'Previously,'],
        correct: 0,
        explanation:
          'The first sentence gives one benefit of the new line (shorter trips); the second gives another (more frequent trains). “Additionally,” adds a further point in the same direction. “However,” signals a contrast, but both sentences are positive. “For example,” would make frequent trains an example of shorter trips, which they are not. “Previously,” would place the new schedule in the past, but the text describes the future line.',
        hint: 'Does the second sentence give another benefit or go against the first?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'Both sentences describe advantages of the new line, so there is no contrast.',
          },
          2: {
            type: 'CONCEPT',
            why: 'More frequent trains are a separate benefit, not an example of shorter travel time.',
          },
          3: {
            type: 'MISREAD',
            why: 'The text describes what the new line "will" do, so a word pointing to the past does not fit.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        passage:
          'In 2015, the museum moved its collection of ancient textiles to a new gallery where temperature and humidity are held constant. ______ the textiles had been stored in an attic that grew hot in summer and damp in winter, conditions that weakened many of the fibers.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Furthermore,', 'Previously,', 'For instance,', 'As a result,'],
        correct: 1,
        explanation:
          'The second sentence describes where the textiles were kept before the 2015 move, so it steps back in time. “Previously,” signals that earlier period. “As a result,” would mean the move to a new gallery caused the textiles to be stored in a hot, damp attic, reversing the actual order of events. “Furthermore,” would add a further point about the new gallery, and “For instance,” would make the attic an example of the new gallery.',
        hint: 'Notice the verb "had been." When were the textiles in the attic?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The attic is not another feature of the new gallery. It is where the textiles were before.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A hot, damp attic cannot be an example of a climate-controlled gallery.',
          },
          3: {
            type: 'TRAP',
            why: 'The attic came before the move, so it cannot be a result of it. The real link is time order.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        passage:
          'Some of the bacteria in the hot springs of Yellowstone National Park are thermophiles. ______ they thrive at temperatures that would kill most other organisms, often above 45°C.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['However,', 'For example,', 'That is,', 'Accordingly,'],
        correct: 2,
        explanation:
          'The first sentence uses a technical term, "thermophiles," and the second explains what it means. “That is,” introduces a clarification or definition. “For example,” is tempting, but the second sentence does not give one particular case; it describes all thermophiles. “However,” signals contrast where there is none. “Accordingly,” would mean thriving in heat is a result of being called thermophiles, which reverses the relationship.',
        hint: 'Does the second sentence add something new or explain the word "thermophiles"?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The second sentence explains the first rather than opposing it, so a contrast word is wrong.',
          },
          1: {
            type: 'TRAP',
            why: 'This is a definition of thermophiles, not one example of them.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Thriving in heat is what the word means, not a result of having the name.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        passage:
          "The 1913 Paris premiere of Igor Stravinsky's ballet *The Rite of Spring* provoked shouting in the audience, and many critics condemned the music as noise. ______ the work soon came to be regarded as one of the most important compositions of the twentieth century.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Therefore,', 'For instance,', 'In other words,', 'Nevertheless,'],
        correct: 3,
        explanation:
          "The first sentence describes a hostile reception, and the second says the work became highly respected anyway. A result that happens despite the previous situation calls for “Nevertheless,”. “Therefore,” would mean the shouting and harsh reviews caused the work's high reputation. “For instance,” would make the later praise an example of the criticism. “In other words,” would present praise as a restatement of condemnation.",
        hint: 'Is the later reputation what you would expect after shouting and bad reviews?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The bad reception did not cause the work’s later fame. The fame came despite it.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Later praise cannot be an example of the hostile reception. It is the opposite.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Being regarded as important does not restate being condemned as noise.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'MEDIUM',
        passage:
          'Several of the oldest businesses in the world that are still operating are located in Japan. Nishiyama Onsen Keiunkan, ______ a hot-spring inn in Yamanashi Prefecture, has been run by the same family since the year 705.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['for example,', 'however,', 'therefore,', 'meanwhile,'],
        correct: 0,
        explanation:
          'The first sentence makes a general claim about old businesses in Japan; the second names one such business. “for example,” introduces a specific case. “however,” would set the inn against the claim, but it supports it. “therefore,” would mean the claim causes the inn to be old. “meanwhile,” signals something happening at the same time, missing the example relationship.',
        hint: 'How does the inn relate to the claim about Japanese businesses?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'The inn supports the claim about old Japanese businesses, so a contrast word sends the wrong signal.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The general claim does not cause the inn’s long history. The inn is evidence for the claim.',
          },
          3: {
            type: 'METHOD',
            why: '"meanwhile" means "at the same time," but the inn is a case that illustrates the first sentence.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'MEDIUM',
        passage:
          "Chile's Atacama Desert combines high altitude, extremely dry air, and almost no light pollution, making it one of the best places on Earth for observing the night sky. ______ more than a dozen major observatories have been built there, including some of the largest telescopes in the world.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['In contrast,', 'As a result,', 'For example,', 'Similarly,'],
        correct: 1,
        explanation:
          'The observatories were built in the Atacama because it is such a good place to observe the sky, so the second sentence is a result of the first. “As a result,” signals cause and effect. “In contrast,” suggests opposition where there is none. “For example,” would make the observatories an example of dry air or altitude. “Similarly,” would present the observatories as a parallel fact rather than a consequence.',
        hint: 'Why would so many observatories be built in this desert?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Building observatories in a great viewing spot is expected, not a contrast.',
          },
          2: {
            type: 'TRAP',
            why: 'The observatories are not an example of dry air or altitude. They were built because of those conditions.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Similarly" marks a parallel point, but the observatories follow from the desert’s conditions.',
          },
        },
      },
      {
        id: 'q210',
        difficulty: 'MEDIUM',
        passage:
          'Electric buses produce no exhaust, which improves air quality along their routes. ______ they are much quieter than diesel buses, reducing noise in busy neighborhoods.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Instead,', 'For example,', 'Furthermore,', 'Nonetheless,'],
        correct: 2,
        explanation:
          'The text lists two separate advantages of electric buses: cleaner air and less noise. “Furthermore,” adds a second point that supports the same idea. “Instead,” would mean quietness replaces clean air. “Nonetheless,” signals that the second point holds despite the first, but both are benefits. “For example,” would make quietness an example of producing no exhaust, which it is not.',
        hint: 'Is quietness a second benefit, an example of the first, or a contrast?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Quieter buses do not replace cleaner air. Both benefits apply at once.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Being quiet is a separate advantage, not an example of producing no exhaust.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Both sentences praise the buses, so "despite that" makes no sense.',
          },
        },
      },
      {
        id: 'q211',
        difficulty: 'HARD',
        passage:
          "Historian Ama Boateng argues that the decline of the medieval Mali Empire has been wrongly blamed on outside invasions. ______ invading armies did capture several of Mali's cities in the fifteenth century. Boateng contends, however, that these defeats were possible only because disputes over who would rule had already weakened the empire from within.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Consequently,', 'For instance,', 'In other words,', 'Admittedly,'],
        correct: 3,
        explanation:
          'The sentence at the blank grants a fact that seems to support the view Boateng opposes (invaders did capture cities), and the next sentence pushes back with "however." Acknowledging a point before countering it is a concession, so “Admittedly,” fits. “For instance,” is tempting because the captured cities are specific, but they are not an example of Boateng\'s claim; they seem to cut against it. “Consequently,” would make the invasions a result of Boateng\'s argument. “In other words,” would mean the invasions restate her argument, which they do not.',
        hint: 'Does the sentence at the blank support Boateng or grant something to the other side before she responds?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Boateng’s argument did not cause cities to be captured. "Consequently" reverses the logic.',
          },
          1: {
            type: 'TRAP',
            why: 'The captured cities seem to support the view Boateng rejects, so they are not an example of her claim.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Invaders capturing cities does not restate the claim that invasions were wrongly blamed.',
          },
        },
      },
      {
        id: 'q212',
        difficulty: 'HARD',
        passage:
          'Wildlife managers at one grassland reserve first tried to help the endangered black-footed ferret by releasing captive-bred ferrets in areas with few predators. Those releases largely failed, because the ferrets depend almost entirely on prairie dogs for food, and many of the chosen areas had few prairie dogs. ______ the managers now focus on protecting prairie dog colonies, reasoning that ferret populations can recover wherever their prey is abundant.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Thus,', 'Even so,', 'Likewise,', 'For instance,'],
        correct: 0,
        explanation:
          'The second sentence explains why the old strategy failed (ferrets need prairie dogs), and the third describes the new strategy built on that lesson (protect prairie dogs). The new focus follows from the explanation, so “Thus,” fits. “Even so,” is tempting because the passage mentions failure, but the new approach does not go against the lesson; it applies it. “Likewise,” would make the new strategy a parallel to the failed one, and “For instance,” would make it an example of the failure.',
        hint: 'Does the new strategy go against what the managers learned, or follow from it?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The word "failed" invites a contrast, but protecting prairie dogs follows directly from the reason for that failure.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The new strategy is not like the old one. It replaces it, based on what went wrong.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Protecting prairie dog colonies is not an example of the failed releases.',
          },
        },
      },
      {
        id: 'q213',
        difficulty: 'HARD',
        passage:
          "In a typical year, the Okavango River carries about 10 cubic kilometers of water into Botswana's Kalahari Desert. None of it reaches the sea: roughly 95 percent evaporates or is taken up by plants, and the rest seeps into the ground. ______ the river ends not in an ocean or a lake but in the desert itself.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Moreover,', 'In other words,', 'Nevertheless,', 'For example,'],
        correct: 1,
        explanation:
          'The final sentence restates the previous one in a simpler, more striking way: if all the water evaporates, is absorbed by plants, or seeps into the ground, then the river ends in the desert. “In other words,” signals a restatement. “Moreover,” is tempting, but the final sentence adds no new fact; it rephrases what was just said. “Nevertheless,” would signal a contrast, yet the final sentence agrees with the one before it. “For example,” would make it a specific case of a general claim, but it is a summary.',
        hint: 'Does the last sentence tell you anything that the second sentence did not already show?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The last sentence adds no new fact. It rephrases the point that the water never reaches the sea.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Ending in the desert agrees with the water evaporating and seeping away. Nothing is contrasted.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The final sentence sums up the facts before it rather than giving a specific case of them.',
          },
        },
      },
      {
        id: 'q214',
        difficulty: 'HARD',
        passage:
          "The first commercial television broadcasts in the United States, in the early 1940s, reached only a few thousand households, since sets were expensive and programs aired just a few hours a day. ______ advertisers were quick to recognize the new medium's potential, and by 1955 more than half of American homes had a television.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Thus,', 'Specifically,', 'Even so,', 'Similarly,'],
        correct: 2,
        explanation:
          "The first sentence stresses television's weak start (few viewers, expensive sets, little programming); the second describes advertisers' enthusiasm and rapid growth anyway. Success despite unpromising conditions calls for “Even so,”. “Thus,” would mean the tiny audience and high prices caused advertisers' interest and the boom. “Specifically,” would introduce details of the weak start, but the sentence describes the opposite. “Similarly,” would present rapid growth as parallel to a slow beginning.",
        hint: "Given how small TV's early audience was, is rapid growth expected or surprising?",
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Expensive sets and few viewers did not cause the boom. Growth happened in spite of them.',
          },
          1: {
            type: 'CONCEPT',
            why: '"Specifically" would add detail to the weak start, but this sentence turns to rapid growth.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A boom is not similar to a slow start. The two sentences pull in opposite directions.',
          },
        },
      },
      {
        id: 'q215',
        difficulty: 'MEDIUM',
        passage:
          "During the 1960s, NASA's center in Houston oversaw the design of the spacecraft that would carry astronauts to the Moon. ______ in Virginia, mathematicians at NASA's Langley Research Center, among them Katherine Johnson, calculated the flight paths those spacecraft would follow.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['As a result,', 'In other words,', 'By contrast,', 'Meanwhile,'],
        correct: 3,
        explanation:
          'The text describes two efforts carried out at the same time in different places: spacecraft design in Houston and trajectory calculations in Virginia. “Meanwhile,” signals that events happen during the same period. “By contrast,” is tempting because the places differ, but the two efforts work together toward the same goal rather than opposing each other. “As a result,” would mean the design work caused the calculations, and “In other words,” would mean the calculations restate the design work.',
        hint: 'The two sentences describe different teams during the same years. How are they connected in time?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The text never says the Houston work caused the Virginia calculations. They happened side by side.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Calculating flight paths is different work from designing spacecraft, not a restatement of it.',
          },
          2: {
            type: 'TRAP',
            why: 'The places differ, but the two efforts cooperate toward one mission. Nothing is set in opposition.',
          },
        },
      },
      {
        id: 'q216',
        difficulty: 'HARD',
        passage:
          "Novelist Imogen Achebe-Ross's early books were praised for their tightly built plots, in which every scene moves the story toward a carefully planned ending. Her latest novel abandons this approach, drifting from one character's memories to another's with no clear destination. ______ the looser structure has its own rewards: freed from the demands of plot, Achebe-Ross lingers over quiet moments that her earlier books would have rushed past.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['That said,', 'Accordingly,', 'For example,', 'In addition,'],
        correct: 0,
        explanation:
          'The second sentence sounds critical (the novel "abandons" its strength and "drifts" with "no clear destination"), and the third turns to a positive view of the same feature. “That said,” signals a shift that qualifies what came before. “In addition,” is tempting because the last sentence adds information, but it reverses the negative tone instead of continuing it. “Accordingly,” would mean the drifting structure leads logically to rewards, missing the turn in attitude. “For example,” would make the rewards an example of drifting without a destination.',
        hint: 'Is the tone of the last sentence the same as the sentence before it?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: '"Accordingly" treats the rewards as the expected result of drifting, but the author is turning from criticism to praise.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The rewards are not an example of drifting without direction. They are a counterpoint to that complaint.',
          },
          3: {
            type: 'TRAP',
            why: 'The sentence does add information, but it reverses the critical tone rather than adding to it.',
          },
        },
      },
    ],
  },
};
