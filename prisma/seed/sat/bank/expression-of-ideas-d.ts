import type { SatBank } from '../types';

/** Extra expression-of-ideas items (part d). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'expression-of-ideas',
  items: {
    'rhetorical-synthesis': [
      {
        id: 'q401',
        difficulty: 'EASY',
        passage:
          'While researching a topic, a student has taken the following notes:\n• The Brightwater Footbridge is a pedestrian bridge in the city of Marston.\n• It crosses the Tolan River.\n• It is 210 meters long.\n• It opened in 2019 and was designed by engineer Hana Okafor.\n• Its deck is made from recycled plastic panels.',
        stem: 'The student wants to state how long the footbridge is and what it crosses. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'The Brightwater Footbridge, designed by engineer Hana Okafor, opened in 2019.',
          "The Brightwater Footbridge's deck is made from recycled plastic panels.",
          'The 210-meter Brightwater Footbridge crosses the Tolan River in Marston.',
          'The Brightwater Footbridge in Marston is 210 meters long.',
        ],
        correct: 2,
        explanation:
          'The goal asks for two facts: the length and what the bridge crosses. “The 210-meter Brightwater Footbridge crosses the Tolan River in Marston.” gives both. “The Brightwater Footbridge in Marston is 210 meters long.” gives the length but names only the city, not the river. The other two choices give the designer, opening year, and deck material, none of which the goal asks for.',
        hint: 'Check each choice for two things: a length and a river.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You get the designer and the opening year here, but neither the length nor the river.',
          },
          1: {
            type: 'MISREAD',
            why: 'The deck material is an interesting detail, but the goal asks for length and what the bridge crosses.',
          },
          3: {
            type: 'TRAP',
            why: 'The length is right, but Marston is the city the bridge is in. The river it crosses is missing.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        passage:
          'While researching a topic, a student has taken the following notes:\n• *Harbor at Dusk* is a 1931 painting by Ines Morel.\n• It shows fishing boats returning to port under an orange sky.\n• Morel painted it entirely from memory, years after she had left her coastal hometown.\n• It now hangs in the Calder Museum of Art.',
        stem: 'The student wants to emphasize how Morel created the painting. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          '*Harbor at Dusk*, a 1931 painting by Ines Morel, now hangs in the Calder Museum of Art.',
          'Ines Morel painted *Harbor at Dusk* entirely from memory, years after she had left her coastal hometown.',
          'Ines Morel completed *Harbor at Dusk* in 1931.',
          "Morel's *Harbor at Dusk* shows fishing boats returning to port under an orange sky.",
        ],
        correct: 1,
        explanation:
          'The goal is how the painting was made. “Ines Morel painted *Harbor at Dusk* entirely from memory, years after she had left her coastal hometown.” describes her method: she worked from memory, not from the scene in front of her. The sentence about the Calder Museum tells where the painting is now. The sentence giving 1931 tells when it was finished, not how. The sentence about boats under an orange sky describes what the painting shows.',
        hint: 'Look for a choice that tells you something about the act of painting itself.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You learn where the painting hangs today, but nothing about how Morel made it.',
          },
          2: {
            type: 'TRAP',
            why: 'The date says when the painting was finished, which sounds like part of its making, but it says nothing about how she worked.',
          },
          3: {
            type: 'MISREAD',
            why: 'This describes the subject of the painting, not the way Morel went about creating it.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'EASY',
        passage:
          'While researching a topic, a student has taken the following notes:\n• The Varden Library and the Ostrow Library are public libraries in the city of Kelby.\n• The Varden Library opened in 1902.\n• The Ostrow Library opened in 1998.\n• Both libraries lend musical instruments as well as books.\n• The Varden Library has a rooftop reading garden.',
        stem: 'The student wants to emphasize a similarity between the two libraries. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'The Varden Library opened in 1902, while the Ostrow Library opened in 1998.',
          'The Varden Library has a rooftop reading garden.',
          'The Ostrow Library, which opened in 1998, is a public library in Kelby.',
          'The Varden and Ostrow Libraries, both in Kelby, lend musical instruments as well as books.',
        ],
        correct: 3,
        explanation:
          'A similarity needs both libraries and something they share. “The Varden and Ostrow Libraries, both in Kelby, lend musical instruments as well as books.” names both and the service they have in common. The sentence giving the two opening years points out a difference. The other two sentences each describe only one library.',
        hint: 'Look for a choice that mentions both libraries and something true of each.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Both libraries appear, but their opening years differ, so this stresses a difference, not a similarity.',
          },
          1: {
            type: 'MISREAD',
            why: 'Only the Varden Library is described, so there is nothing to compare it with.',
          },
          2: {
            type: 'MISREAD',
            why: 'This describes the Ostrow Library alone. A similarity needs both libraries.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• A sand dam is a concrete wall built across a seasonal riverbed in a dry region.\n• During the rainy season, the river carries sand that piles up behind the wall.\n• Rainwater soaks into this sand and is stored between the grains, where it is protected from evaporation.\n• Long after the river stops flowing, villagers draw the stored water out through pipes or shallow wells.\n• In 2015, a project in the village of Tamu built 12 sand dams.',
        stem: 'The student wants to explain how sand dams supply water to villages. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Rainwater soaks into the sand that piles up behind a sand dam and is stored between the grains, where villagers can draw it out through pipes or wells long after the river stops flowing.',
          'In 2015, a project in the village of Tamu built 12 sand dams.',
          'A sand dam is a concrete wall built across a seasonal riverbed in a dry region.',
          'During the rainy season, a river carries sand that piles up behind a sand dam.',
        ],
        correct: 0,
        explanation:
          'Explaining how the dams supply villages means following the water from the rain all the way to the villagers. The first choice traces each step: water soaks into the sand behind the dam, is stored between the grains, and is drawn out through pipes or wells after the river dries up. The sentence about sand piling up starts the process but stops before any water is stored or reaches anyone. The definition says what a sand dam is, and the Tamu sentence reports one project, not how the dams work.',
        hint: 'Follow the water. Which choice gets it from the rain all the way to the villagers?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'This reports where and when dams were built, not how they get water to anyone.',
          },
          2: {
            type: 'MISREAD',
            why: 'You learn what a sand dam is and where it is built, but not how it stores or supplies water.',
          },
          3: {
            type: 'TRAP',
            why: 'This is the first step of the process, but it stops before any water is stored or reaches the villagers.',
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Ecologist Rhea Mandal wanted to know whether bumblebees prefer flowers that other bees are visiting.\n• She placed artificial flowers in an enclosure; some had model bees attached, and others did not.\n• She then released bees that had never been in the enclosure and recorded where they landed.\n• The bees landed on flowers with model bees about 70 percent of the time.\n• Mandal concluded that bumblebees use the presence of other bees as a cue when choosing flowers.',
        stem: "The student wants to describe the method of Mandal's study. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          'Mandal concluded that bumblebees use the presence of other bees as a cue when choosing flowers.',
          'Bumblebees in Mandal’s study landed on flowers with model bees about 70 percent of the time.',
          'Mandal placed artificial flowers, some with model bees attached and some without, in an enclosure and recorded where newly released bees landed.',
          'Mandal wanted to know whether bumblebees prefer flowers that other bees are visiting.',
        ],
        correct: 2,
        explanation:
          "A method is what the researcher did to answer the question. “Mandal placed artificial flowers, some with model bees attached and some without, in an enclosure and recorded where newly released bees landed.” describes that setup. The other choices give the study's aim (what Mandal wanted to know), its result (about 70 percent), and its conclusion (bees use other bees as a cue). Each is accurate, but none describes how the study was done.",
        hint: 'A method answers "What did the researcher actually do?"',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This is what Mandal concluded at the end, not how she ran the study.',
          },
          1: {
            type: 'MISREAD',
            why: 'The 70 percent figure is a result. It tells you what happened, not how the study was set up.',
          },
          3: {
            type: 'TRAP',
            why: 'This states the question Mandal asked, which is the aim of the study, not its method.',
          },
        },
      },
      {
        id: 'q406',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• In 2010, the city of Ferro Bay had 4 kilometers of protected bike lanes.\n• In 2024, the city had 62 kilometers of protected bike lanes.\n• Over the same period, the share of residents who cycled to work rose from 2 percent to 9 percent.\n• Most of the new lanes were built on streets that had previously had curbside parking.',
        stem: 'The student wants to emphasize how much the length of protected bike lanes in Ferro Bay increased. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Between 2010 and 2024, the share of Ferro Bay residents who cycled to work rose from 2 percent to 9 percent.',
          'Ferro Bay went from just 4 kilometers of protected bike lanes in 2010 to 62 kilometers in 2024.',
          'By 2024, Ferro Bay had 62 kilometers of protected bike lanes.',
          'Most of the protected bike lanes added in Ferro Bay since 2010 were built on streets that had previously had curbside parking.',
        ],
        correct: 1,
        explanation:
          'To show how much something increased, you need the starting and ending amounts. “Ferro Bay went from just 4 kilometers of protected bike lanes in 2010 to 62 kilometers in 2024.” sets 4 against 62. The sentence giving only the 2024 total has no starting point, so the size of the increase cannot be seen. The sentence about cycling to work describes a different increase, and the parking sentence tells where the lanes went, not how much was added.',
        hint: 'An increase is a comparison. What two numbers does it need?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This is an increase, but in how many people cycle to work, not in the length of the bike lanes.',
          },
          2: {
            type: 'TRAP',
            why: 'You get the 2024 total, but without the 2010 figure of 4 kilometers there is no way to see how much it grew.',
          },
          3: {
            type: 'MISREAD',
            why: 'This tells you where the new lanes were built, not how much longer the network became.',
          },
        },
      },
      {
        id: 'q407',
        difficulty: 'MEDIUM',
        passage:
          "While researching a topic, a student has taken the following notes:\n• An abugida is a type of writing system.\n• In an abugida, each basic symbol stands for a consonant followed by a built-in vowel sound.\n• Other vowel sounds are shown by adding marks to the consonant symbol.\n• Devanagari, used to write Hindi, is an abugida.\n• Ge'ez script, used to write Amharic, is also an abugida.",
        stem: 'The student wants to explain what an abugida is to an audience unfamiliar with the term, using an example. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          "Devanagari and Ge'ez script are both abugidas.",
          'In an abugida, vowel sounds other than the built-in one are shown by adding marks to the consonant symbol.',
          "Ge'ez script is used to write Amharic.",
          'An abugida, such as the Devanagari script used to write Hindi, is a writing system in which each basic symbol stands for a consonant followed by a built-in vowel sound.',
        ],
        correct: 3,
        explanation:
          "The goal has two parts: explain the term and give an example. The last choice defines an abugida (each basic symbol stands for a consonant plus a built-in vowel) and names Devanagari as an example. The sentence about adding marks gives one detail of how an abugida works, but it offers no example and never says what the basic symbols stand for. The sentence naming Devanagari and Ge'ez gives examples but assumes the reader already knows the term. The sentence about Amharic does not mention abugidas at all.",
        hint: 'You need a definition and an example in the same sentence.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Two examples are given, but the term is never explained, so an unfamiliar reader learns nothing about it.',
          },
          1: {
            type: 'TRAP',
            why: 'This explains one detail of how an abugida works, but it gives no example and skips the basic definition.',
          },
          2: {
            type: 'MISREAD',
            why: 'This says what language the script writes but never mentions or explains abugidas.',
          },
        },
      },
      {
        id: 'q408',
        difficulty: 'HARD',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Mangrove forests grow along tropical coastlines.\n• Scientists had long assumed that most of the carbon stored by mangroves is held in their trunks and branches.\n• A team led by ecologist Dalia Ferreira measured stored carbon in 40 mangrove forests.\n• The team found that about three-quarters of the carbon was stored in the soil beneath the trees.\n• Mangrove soils can stay waterlogged for centuries, which slows decomposition.',
        stem: "The student wants to emphasize how Ferreira's findings challenge an earlier assumption. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          "Ferreira's team found that about three-quarters of the carbon in 40 mangrove forests was stored in the soil beneath the trees.",
          'Scientists had long assumed that most of the carbon stored by mangroves along tropical coastlines is held in their trunks and branches.',
          "Although scientists had long assumed that mangroves store most of their carbon in their trunks and branches, Ferreira's team found that about three-quarters of the carbon in the 40 forests it studied was in the soil.",
          "Mangrove soils, where Ferreira's team found about three-quarters of the stored carbon, can stay waterlogged for centuries, which slows decomposition.",
        ],
        correct: 2,
        explanation:
          'To show a finding challenging an assumption, a sentence must state both and set them against each other. The choice beginning “Although scientists had long assumed” gives the old belief (carbon mostly in trunks and branches) and contrasts it with the finding (about three-quarters in the soil). The sentence reporting only the three-quarters finding is the strongest trap: it is accurate, but without the old assumption the reader cannot see that anything was challenged. The sentence about the assumption alone gives no finding. The sentence about waterlogged soil adds a detail about decomposition but still omits the assumption.',
        hint: 'A challenge needs two sides: what people believed and what the team found.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The finding is here, but the old assumption is missing, so you cannot see what it challenges.',
          },
          1: {
            type: 'MISREAD',
            why: 'This gives only the old belief. Without Ferreira’s finding, nothing challenges it.',
          },
          3: {
            type: 'TRAP',
            why: 'This mentions the finding and adds a soil detail, but it never states the assumption being challenged.',
          },
        },
      },
      {
        id: 'q409',
        difficulty: 'HARD',
        passage:
          "While researching a topic, a student has taken the following notes:\n• The guzheng is a Chinese plucked string instrument.\n• Modern guzhengs usually have 21 strings.\n• Each string rests on a movable bridge, which the player can shift to change the string's pitch.\n• The instrument has been played in China for more than 2,000 years.\n• Wen Qiaolan is a musician from Chengdu, China.\n• Wen plays the guzheng in a jazz ensemble.",
        stem: 'The student wants to introduce Wen Qiaolan and her approach to the guzheng to an audience already familiar with the instrument. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'The guzheng, a Chinese plucked string instrument, usually has 21 strings, each resting on a movable bridge.',
          'Wen Qiaolan, a musician from Chengdu, China, plays the guzheng in a jazz ensemble.',
          'The guzheng has been played in China for more than 2,000 years.',
          'Wen Qiaolan plays a Chinese plucked string instrument that usually has 21 strings, each resting on a movable bridge.',
        ],
        correct: 1,
        explanation:
          'This audience already knows the guzheng, so the sentence should name it without explaining it and focus on Wen and how she plays it. “Wen Qiaolan, a musician from Chengdu, China, plays the guzheng in a jazz ensemble.” does exactly that. The sentence describing a 21-string instrument with movable bridges introduces Wen but spends its words explaining an instrument the audience already knows, never names it, and leaves out her jazz approach. The other two sentences describe the guzheng and its history without mentioning Wen at all.',
        hint: 'What would a reader who already knows the guzheng still need to learn?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This describes the guzheng for someone who has never seen one and never mentions Wen.',
          },
          2: {
            type: 'MISREAD',
            why: 'The long history is background on the instrument. Wen and her approach are missing.',
          },
          3: {
            type: 'TRAP',
            why: 'Wen is named, but the sentence explains an instrument the audience already knows and leaves out her jazz approach.',
          },
        },
      },
      {
        id: 'q410',
        difficulty: 'HARD',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Biologist Lena Hartmann recorded the songs of great tits, a type of songbird, in 10 cities and 10 nearby forests.\n• City birds sang at higher pitches than forest birds did.\n• Traffic noise is mostly low-pitched.\n• Hartmann suggests that higher-pitched songs are easier to hear over traffic noise.',
        stem: 'The student wants to present the difference Hartmann observed and her explanation for it. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Hartmann found that great tits in cities sang at higher pitches than those in forests, which she suggests is because higher-pitched songs are easier to hear over low-pitched traffic noise.',
          'Hartmann recorded great tit songs in 10 cities and 10 nearby forests and found that the city birds sang at higher pitches.',
          'Higher-pitched songs are easier to hear over traffic noise, which is mostly low-pitched.',
          'Hartmann recorded the songs of great tits, a type of songbird, in 10 cities and 10 nearby forests.',
        ],
        correct: 0,
        explanation:
          'The goal has two parts: the difference (city birds sang higher than forest birds) and Hartmann\'s explanation (higher songs carry better over low-pitched traffic). The first choice gives both and links them with "because." The sentence about recording in 10 cities and 10 forests and finding higher city songs is the strongest trap: it reports the difference but offers no explanation. The sentence about higher songs and traffic noise gives the explanation without the difference it explains or Hartmann\'s name. The last choice describes only where the recordings were made.',
        hint: 'Check for both a "what" (the difference) and a "why" (her explanation).',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The difference is here, but Hartmann’s explanation about traffic noise is missing.',
          },
          2: {
            type: 'TRAP',
            why: 'This is the explanation, but the difference between city and forest birds it explains is missing.',
          },
          3: {
            type: 'MISREAD',
            why: 'This describes where Hartmann made her recordings. It gives neither the difference nor the explanation.',
          },
        },
      },
    ],
    transitions: [
      {
        id: 'q401',
        difficulty: 'EASY',
        passage:
          'The bakery on Pell Street sold out of bread by 9 a.m. nearly every day last spring. ______ its owner, Rosa Imbert, hired a second baker and began opening an hour earlier.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['For example,', 'Likewise,', 'Consequently,', 'Nevertheless,'],
        correct: 2,
        explanation:
          'Imbert hired help and opened earlier because her bread kept selling out. The second sentence is a response to the first, so “Consequently,” fits. “For example,” would make hiring a baker an example of selling out. “Likewise,” would present the hiring as a similar fact rather than a result. “Nevertheless,” would mean she expanded in spite of high demand, which is backward.',
        hint: 'Why would the owner hire another baker?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Hiring a baker is not an example of selling out. It is a response to it.',
          },
          1: {
            type: 'CONCEPT',
            why: '"Likewise" signals a similar point, but the hiring happened because of the sellouts.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Nevertheless" means "despite this," but high demand is the reason she expanded, not an obstacle.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        passage:
          'Several species of birds are known to make and use tools. ______ New Caledonian crows shape twigs into hooks, which they use to pull insect larvae out of holes in dead wood.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['For instance,', 'However,', 'Therefore,', 'In contrast,'],
        correct: 0,
        explanation:
          'The first sentence makes a general claim about tool-using birds; the second describes one species that fits it. A specific case of a general claim calls for “For instance,”. “However,” and “In contrast,” would signal that the second sentence goes against the first, but it supports it. “Therefore,” would mean the first fact causes the crows to make hooks, when the crows are simply an example of it.',
        hint: 'Are the crows a result of the first sentence or a case of it?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'The crows agree with the first sentence. "However" would set them against it.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Other birds using tools does not cause crows to make hooks. The crows are an example of the claim.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Nothing here contrasts. The second sentence describes a bird that fits the first sentence’s claim.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'EASY',
        passage:
          "Lena Ortiz's first two novels were long, slow-paced family histories set over several generations. ______ her third novel, *Red Ferry*, is a brisk thriller that takes place over a single night.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Similarly,', 'By contrast,', 'Thus,', 'In addition,'],
        correct: 1,
        explanation:
          'The first two novels are long and slow and span generations; the third is brisk and covers one night. The sentences describe opposite kinds of books, so “By contrast,” fits. “Similarly,” would say the third novel is like the first two. “Thus,” would mean the earlier novels caused the third to be a thriller. “In addition,” would add another book of the same kind.',
        hint: 'Is *Red Ferry* like Ortiz’s first two novels or different from them?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A one-night thriller is the opposite of a slow, multigeneration family history, not similar to it.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Thus" signals a result, but writing slow novels did not cause the third to be a thriller.',
          },
          3: {
            type: 'CONCEPT',
            why: '"In addition" adds more of the same, but the third novel breaks the pattern.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        passage:
          'Many hikers choose wool socks because wool keeps feet warm even when it is damp. ______ wool resists odors, so a single pair of wool socks can be worn for several days on the trail without becoming unpleasant.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Instead,', 'Moreover,', 'For example,', 'Still,'],
        correct: 1,
        explanation:
          'The first sentence gives one advantage of wool socks (warmth when damp); the second gives a separate advantage (resisting odors). Adding a second point in support of the same idea calls for “Moreover,”. “For example,” would make resisting odors an example of keeping feet warm, which it is not. “Instead,” would mean wool resists odors in place of keeping feet warm. “Still,” would signal a point made despite the first, but both sentences praise wool.',
        hint: 'Is the second sentence a new advantage, an example of the first, or a drawback?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Wool does both things. "Instead" would mean the second advantage replaces the first.',
          },
          2: {
            type: 'TRAP',
            why: 'Resisting odors is a different advantage, not a case of keeping feet warm.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Still" signals a contrast or concession, but both sentences describe advantages.',
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'MEDIUM',
        passage:
          'Built in 1911, the footbridge over the Carvel River is narrow, and its iron railings have rusted badly. ______ engineers who inspected the bridge in 2022 found that its stone foundations were as solid as the day they were laid.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Nonetheless,', 'Therefore,', 'For instance,', 'Likewise,'],
        correct: 0,
        explanation:
          "The first sentence points out the bridge's flaws; the second reports that its foundations are in excellent shape. A positive point that holds despite the flaws calls for “Nonetheless,”. “Therefore,” would mean the rusted railings caused the foundations to be solid. “For instance,” would make solid foundations an example of the flaws. “Likewise,” would mean the foundations are in similarly poor condition.",
        hint: 'Is the news about the foundations good or bad compared with the first sentence?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'Rusted railings do not cause solid foundations. "Therefore" signals a result that is not there.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Solid foundations are not an example of the bridge’s problems. They are a strength.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Likewise" would mean the foundations are also in poor shape, but they are solid.',
          },
        },
      },
      {
        id: 'q406',
        difficulty: 'MEDIUM',
        passage:
          'To make blue dye, weavers in the village of Tamsa first soak indigo leaves in water for several days, until the liquid turns a yellowish green. ______ they beat the liquid with wooden paddles, mixing in air until it turns a deep blue.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Previously,', 'In contrast,', 'For example,', 'Next,'],
        correct: 3,
        explanation:
          'The passage describes the steps of a process. The word "first" marks soaking as the opening step, and beating the liquid follows it, so “Next,” fits. “Previously,” would place the beating before the soaking, which contradicts "first." “In contrast,” would set the two steps against each other, though they are parts of one process. “For example,” would make the beating an example of soaking.',
        hint: 'The first sentence uses the word "first." What does that tell you about the second step?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Soaking comes "first," so the beating cannot have happened before it.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The two steps belong to the same process. Nothing is being contrasted.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Beating the liquid is the following step, not an example of soaking the leaves.',
          },
        },
      },
      {
        id: 'q407',
        difficulty: 'MEDIUM',
        passage:
          'Botanists call some plant species monoecious, meaning that each individual plant produces both male flowers and female flowers. ______ a single monoecious plant, such as a corn plant, can make both the pollen and the flowers that receive it.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Even so,', 'By comparison,', 'In other words,', 'Afterward,'],
        correct: 2,
        explanation:
          'Male flowers make pollen and female flowers receive it, so the second sentence restates the definition of "monoecious" in plainer terms. Restating an idea calls for “In other words,”. “Even so,” would mean the second sentence is true despite the definition, but it follows directly from it. “By comparison,” would set up a different kind of plant to compare with, but the same plant is being described. “Afterward,” would place the second sentence later in time, but it describes the same fact.',
        hint: 'Does the second sentence add something new, or say the same thing another way?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Even so" signals a concession, but the second sentence agrees with the definition.',
          },
          1: {
            type: 'CONCEPT',
            why: 'No second kind of plant is compared. The sentence describes the same monoecious plant.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Nothing happens later in time. The second sentence explains the same fact more plainly.',
          },
        },
      },
      {
        id: 'q408',
        difficulty: 'HARD',
        passage:
          'When the city of Dunmore cut its bus fares in half, economist Paula Reyes predicted that the change would mainly save money for people who already rode the bus. ______ the lower fares drew thousands of new riders, many of whom had previously driven to work.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Instead,', 'For example,', 'Accordingly,', 'Likewise,'],
        correct: 0,
        explanation:
          "Reyes predicted that the lower fares would mostly help existing riders, but what actually happened was different: many new riders arrived. An outcome that replaces what was expected calls for “Instead,”. “Accordingly,” is tempting because the new riders came after the fare cut, but the word would mean the outcome followed from Reyes's prediction, when it went against it. “For example,” would make the new riders an example of savings for existing riders. “Likewise,” would present the new riders as matching the prediction.",
        hint: 'Did the result match Reyes’s prediction?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'New riders are not an example of savings for people who already rode the bus.',
          },
          2: {
            type: 'TRAP',
            why: 'The fare cut did lead to new riders, but "accordingly" would mean the outcome fit Reyes’s prediction. It did not.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Likewise" signals agreement, but the new riders show the prediction missed what happened.',
          },
        },
      },
      {
        id: 'q409',
        difficulty: 'HARD',
        passage:
          'In 1970, the river town of Oster had four bookshops. By 2000, three of them had closed, and the owner of the fourth had moved her business to a city 40 kilometers away. ______ for the next two decades, Oster residents who wanted to browse for books in person had to travel to another town.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Moreover,', 'In comparison,', 'Nonetheless,', 'As a result,'],
        correct: 3,
        explanation:
          'Once all four bookshops had closed or moved, the town had none left, so residents had to go elsewhere. The last sentence is a consequence of the second, which calls for “As a result,”. “Moreover,” is tempting because the last sentence adds more bad news, but it does not simply add a separate fact: it follows from the closings. “In comparison,” would set up a comparison with something else, and “Nonetheless,” would mean residents traveled despite losing their shops, which is backward.',
        hint: 'Why did residents have to travel to another town?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The last sentence does add bad news, but it is caused by the closings, not just another separate fact.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Nothing is being compared. The travel is what followed from the shops closing.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Nonetheless" means "despite this," but losing the shops is the reason residents had to travel.',
          },
        },
      },
      {
        id: 'q410',
        difficulty: 'HARD',
        passage:
          "The main telescope at Mirren Observatory is small by modern standards: its mirror is less than a meter across. ______ the observatory's astronomers have used it to discover more than 40 asteroids, thanks largely to the unusually dark skies above the site.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Consequently,', 'Nevertheless,', 'For instance,', 'In other words,'],
        correct: 1,
        explanation:
          'A small telescope would seem a disadvantage, yet the astronomers have made many discoveries with it. An achievement in spite of a limitation calls for “Nevertheless,”. “Consequently,” is tempting because the sentence names a cause ("thanks largely to the unusually dark skies"), but that cause is the dark sky, not the small mirror; the discoveries did not happen because the telescope is small. “For instance,” would make the discoveries an example of the telescope\'s small size. “In other words,” would make them a restatement of it.',
        hint: 'Is the small mirror a reason for the discoveries or an obstacle to them?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The discoveries do have a cause, the dark skies, but the small mirror is not it. "Consequently" links them to the wrong fact.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Discovering asteroids is not an example of a telescope being small.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The discoveries are new information, not a restatement of the telescope’s size.',
          },
        },
      },
    ],
  },
};
