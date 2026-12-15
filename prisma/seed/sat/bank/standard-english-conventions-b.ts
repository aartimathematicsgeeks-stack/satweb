import type { SatBank } from '../types';

const STEM =
  'Which choice completes the text so that it conforms to the conventions of Standard English?';

/** Extra standard-english-conventions items (part b). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'standard-english-conventions',
  items: {
    boundaries: [
      {
        id: 'q201',
        difficulty: 'EASY',
        passage:
          'Unlike a solar eclipse, a total lunar eclipse is safe to watch with the naked ______ moon does not vanish during totality but often turns a deep coppery red, because sunlight bent through Earth’s atmosphere still reaches its surface.',
        stem: STEM,
        choices: ['eye, the', 'eye the', 'eye, and, the', 'eye. The'],
        correct: 3,
        explanation:
          '"Unlike a solar eclipse, a total lunar eclipse is safe to watch with the naked eye" is a complete sentence, and so is "The moon does not vanish during totality but often turns a deep coppery red ...." Two complete sentences can be separated by a period, so "eye. The" is correct. "eye, the" joins them with a comma alone, a comma splice. "eye the" has no punctuation, a run-on. "eye, and, the" adds a stray comma after "and," which breaks the joining word away from the second clause.',
        hint: 'Check whether each side of the blank can stand alone as a sentence.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Each side of the blank is a complete sentence, and a comma alone cannot join two complete sentences.',
          },
          1: {
            type: 'CONCEPT',
            why: 'With no punctuation, the two sentences run together, and "naked eye the moon" reads as one phrase.',
          },
          2: {
            type: 'METHOD',
            why: 'A comma before "and" can join two sentences, but the extra comma after "and" separates it from the clause it introduces.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        passage:
          'Mae Jemison, who flew aboard the space shuttle *Endeavour* in ______ later founded a technology consulting company and has spent decades encouraging young people, especially girls, to study science.',
        stem: STEM,
        choices: ['1992', '1992,', '1992;', '1992 and'],
        correct: 1,
        explanation:
          'The clause "who flew aboard the space shuttle *Endeavour* in 1992" adds information about Mae Jemison. It begins with a comma after "Jemison," so it must end with a comma before the main verb "founded": "1992," is correct. "1992" leaves the clause open, so "founded" seems to belong inside it. "1992;" splits the subject "Mae Jemison" from her verb. "1992 and" makes "founded" part of the "who" clause, leaving "Mae Jemison" with no main verb at all.',
        hint: 'The "who" clause opened with a comma. Where does it end, and what marks the end?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The "who" clause opened with a comma after "Jemison" and needs a matching comma to close it before "founded."',
          },
          2: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence on each side; it would cut "Mae Jemison" off from her verb "founded."',
          },
          3: {
            type: 'TRAP',
            why: '"And" makes "later founded" part of the "who" clause, so the sentence never gives "Mae Jemison" a main verb.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        passage:
          'The trail to the summit of Ashcroft Peak is only about three kilometers ______ climbs nearly 600 meters, so hikers should expect a steep, rocky ascent and plan for at least two hours.',
        stem: STEM,
        choices: ['long, but it', 'long, it', 'long it', 'long but, it'],
        correct: 0,
        explanation:
          '"The trail to the summit ... is only about three kilometers long" and "it climbs nearly 600 meters" are both independent clauses. A comma plus the coordinating conjunction "but" can join them, so "long, but it" is correct. "long, it" is a comma splice. "long it" is a run-on with no punctuation. "long but, it" puts the comma after "but" instead of before it, so nothing properly marks the break between the clauses.',
        hint: 'Two complete sentences meet at the blank. What can join them?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'Both sides are complete sentences, so a comma alone creates a comma splice.',
          },
          2: {
            type: 'CONCEPT',
            why: 'With no punctuation and no joining word, two complete sentences run together.',
          },
          3: {
            type: 'METHOD',
            why: 'When "but" joins two sentences, the comma goes before "but," not after it.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'EASY',
        passage:
          'For three weeks, members of the Lakeview High robotics club could not figure out why their robot kept veering to the left. After testing every part, they finally found the cause of the erratic ______ loose wire in the left drive motor.',
        stem: STEM,
        choices: ['steering; a', 'steering, it was a', 'steering: a', 'steering. A'],
        correct: 2,
        explanation:
          'The words before the blank form a complete sentence, "they finally found the cause of the erratic steering," and the phrase after it names what that cause was. A colon after a complete sentence introduces such an explanation, so "steering: a" is correct. "steering; a" fails because a semicolon must be followed by a complete sentence, and "a loose wire in the left drive motor" is only a phrase. "steering, it was a" joins two complete sentences with only a comma. "steering. A" leaves "A loose wire in the left drive motor." as a fragment.',
        hint: 'Is "loose wire in the left drive motor" a complete sentence? Which mark can introduce a phrase that names something?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence after it, but "a loose wire in the left drive motor" has no verb.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Adding "it was" creates a second complete sentence, so the comma becomes a comma splice.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A period would leave "A loose wire in the left drive motor." standing alone as a fragment with no verb.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'EASY',
        passage:
          'After nearly a century of service as a train ______ old brick depot in Millbrook reopened last spring as a year-round public market with space for more than thirty local vendors.',
        stem: STEM,
        choices: ['station; the', 'station. The', 'station: the', 'station, the'],
        correct: 3,
        explanation:
          'The sentence begins with an introductory phrase, "After nearly a century of service as a train station," which cannot stand alone. A comma separates an introductory phrase from the main clause, "the old brick depot in Millbrook reopened ...," so "station, the" is correct. "station. The" leaves the introductory phrase as a fragment. "station; the" makes the same mistake, since a semicolon needs a complete sentence before it. "station: the" also requires a complete sentence before the colon.',
        hint: 'Could "After nearly a century of service as a train station" stand on its own as a sentence?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence on each side, and the introductory phrase before the blank has no subject or verb.',
          },
          1: {
            type: 'CONCEPT',
            why: 'A period would turn the introductory phrase into a fragment. It must stay attached to the main clause.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A colon must follow a complete sentence, and "After nearly a century of service as a train station" is only a phrase.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        passage:
          'Some plants rely on animals to spread their seeds in surprising ______ the seeds of many violets bear small, fatty attachments that ants carry back to their nests; the ants eat the fatty part and discard the seed, which can then sprout far from the parent plant.',
        stem: STEM,
        choices: [
          'ways, for example,',
          'ways; for example,',
          'ways for example,',
          'ways; for example',
        ],
        correct: 1,
        explanation:
          'The blank sits between two independent clauses: "Some plants rely on animals to spread their seeds in surprising ways" and "the seeds of many violets bear small, fatty attachments ...." The phrase "for example" belongs to the second clause, which gives an example of the first. Two independent clauses can be joined with a semicolon, and an introductory "for example" is followed by a comma: "ways; for example," is correct. "ways, for example," joins the clauses with commas alone, a comma splice. "ways for example," has no mark between the clauses. "ways; for example" omits the comma that sets off "for example" from the clause it introduces.',
        hint: 'Is there a complete sentence on each side of "for example"? Then think about the comma after it.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"For example" does not join sentences the way "and" or "but" does, so commas around it leave a comma splice.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Nothing separates the first complete sentence from the second, so they run together.',
          },
          3: {
            type: 'METHOD',
            why: 'The semicolon is right, but an introductory "for example" needs a comma after it before the rest of the clause.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        passage:
          'After reviewing 140 proposals for the new public sculpture in Riverside Plaza, the city’s arts commission narrowed the field to two ______ bronze heron by Mara Lindqvist and a curved steel arch by Tomás Reyes. Residents will vote on the final choice in June.',
        stem: STEM,
        choices: ['designs: a', 'designs; a', 'designs, these were a', 'designs. A'],
        correct: 0,
        explanation:
          'The first part, "the city’s arts commission narrowed the field to two designs," is a complete clause, and what follows names the two designs. A colon after a complete clause introduces such a list, so "designs: a" is correct. "designs; a" puts a semicolon before a phrase, but a semicolon must join two complete sentences. "designs, these were a" adds a subject and verb, creating a second complete sentence joined to the first with only a comma. "designs. A" leaves the list as a fragment with no verb.',
        hint: 'What follows the blank, a sentence or a list? Which mark introduces a list after a complete clause?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'You may treat a semicolon as a stronger comma, but it needs a complete sentence after it, and a list of two designs is not one.',
          },
          2: {
            type: 'CONCEPT',
            why: '"These were" makes the second part a full sentence, so a comma alone between the two sentences is a comma splice.',
          },
          3: {
            type: 'CONCEPT',
            why: 'With a period, "A bronze heron ... and a curved steel arch ..." becomes a fragment with no verb.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'MEDIUM',
        passage:
          'Great Zimbabwe, a city of massive stone walls built without mortar between the eleventh and fifteenth ______ once housed as many as 18,000 people and served as the center of a trading network that reached the Indian Ocean coast.',
        stem: STEM,
        choices: ['centuries;', 'centuries', 'centuries,', 'centuries —'],
        correct: 2,
        explanation:
          'The phrase "a city of massive stone walls built without mortar between the eleventh and fifteenth centuries" renames Great Zimbabwe. It opens with a comma after "Zimbabwe," so it must close with a comma before the main verb "housed": "centuries," is correct. "centuries" leaves the phrase open. "centuries;" splits the subject from its verb and would require a complete sentence on each side. The dash version closes a phrase that a comma opened, so the marks do not match.',
        hint: 'How does the phrase that renames Great Zimbabwe begin? Close it the same way.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A semicolon would separate the subject "Great Zimbabwe" from its verb "housed," and neither side would be a complete sentence.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The renaming phrase opened with a comma after "Zimbabwe" and needs a matching comma before the verb "housed."',
          },
          3: {
            type: 'CONCEPT',
            why: 'Interruptions close with the same mark that opened them. This one opened with a comma, so a dash does not match.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'MEDIUM',
        passage:
          'Alpine mammals face long winters with little food. Several of the region’s small ______ the pika and the hoary marmot, survive the season in very different ways: the pika gathers piles of dried grasses to eat, while the marmot hibernates for up to eight months.',
        stem: STEM,
        choices: ['mammals, such as', 'mammals such as', 'mammals: such as', 'mammals; such as'],
        correct: 0,
        explanation:
          'The phrase "such as the pika and the hoary marmot" gives examples and can be removed without changing the main point, "Several of the region’s small mammals survive the season in very different ways." It closes with a comma after "marmot," so it must open with a comma too: "mammals, such as" is correct. "mammals such as" leaves the closing comma without a partner, so it separates the subject from its verb "survive." "mammals: such as" and "mammals; such as" place a colon or semicolon after an incomplete sentence, splitting the subject in two.',
        hint: 'Notice the comma after "marmot." What does it need earlier in the sentence?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'Without a comma before "such as," the comma after "marmot" stands alone and cuts the subject off from its verb "survive."',
          },
          2: {
            type: 'CONCEPT',
            why: 'A colon must follow a complete sentence, and "Several of the region’s small mammals" has no verb yet.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A semicolon needs complete sentences on both sides, but it would split the subject from its verb.',
          },
        },
      },
      {
        id: 'q210',
        difficulty: 'MEDIUM',
        passage:
          'Under ideal conditions, a stalk of certain bamboo species can grow nearly a meter in a single ______ makes bamboo one of the fastest-growing plants on Earth and a promising source of renewable building material.',
        stem: STEM,
        choices: ['day, this', 'day this', 'day, which', 'day, and which'],
        correct: 2,
        explanation:
          'The words after the blank, "makes bamboo one of the fastest-growing plants on Earth," need a subject that refers back to the whole idea of the first clause. The relative pronoun "which" can do that while making the second part a dependent clause, so "day, which" is correct. "day, this" creates a second independent clause ("this makes bamboo ...") joined with only a comma, a comma splice. "day this" is a run-on. "day, and which" uses "and" to join the "which" clause to something parallel, but there is no earlier "which" clause for it to pair with.',
        hint: 'Which choice lets the second part attach to the first without becoming a separate complete sentence?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"This makes bamboo ..." is a complete sentence, so joining it to the first one with only a comma makes a comma splice.',
          },
          1: {
            type: 'CONCEPT',
            why: 'With no punctuation, two complete sentences run together.',
          },
          3: {
            type: 'TRAP',
            why: '"And which" implies an earlier "which" clause to pair with, but there is none, so "and" has nothing to join.',
          },
        },
      },
      {
        id: 'q211',
        difficulty: 'MEDIUM',
        passage:
          'In a letter to his sister written in 1923, the surveyor Harold Brennan described his first view of the canyon from its northern rim. Struggling to convey its scale, he called the ______ cathedral with no roof and no floor.”',
        stem: STEM,
        choices: ['canyon: “a', 'canyon, “a', 'canyon; “a', 'canyon “a'],
        correct: 3,
        explanation:
          'In "he called the canyon “a cathedral with no roof and no floor,”" the quotation renames the canyon and completes the verb "called," just as a word would in "he called the canyon enormous." Because the quotation is part of the sentence’s structure, no punctuation should separate it from "canyon": "canyon “a" is correct. A comma would interrupt the verb and its complement. A colon requires a complete sentence before it, and "he called the canyon" is incomplete without what he called it. A semicolon requires complete sentences on both sides.',
        hint: 'Imagine the quotation marks were gone. Would you put any punctuation between "called the canyon" and what he called it?',
        traps: {
          0: {
            type: 'METHOD',
            why: 'Colons often introduce quotations, but only after a complete sentence. "He called the canyon" needs the quoted words to finish it.',
          },
          1: {
            type: 'METHOD',
            why: 'A comma often comes before a quotation after "said," but here the quote completes "called the canyon," so no comma belongs.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence after it, and the quoted phrase "a cathedral with no roof and no floor" is not one.',
          },
        },
      },
      {
        id: 'q212',
        difficulty: 'MEDIUM',
        passage:
          'Medical historians often point to one document as an early example of using maps to study disease. The map that physician John Snow drew in 1854, marking each cholera death around a single public water pump in ______ widely cited as a founding work of epidemiology.',
        stem: STEM,
        choices: ['London, is', 'London is', 'London; is', 'London: is'],
        correct: 0,
        explanation:
          'The subject is "The map that physician John Snow drew in 1854," and its verb is "is." Between them sits the phrase "marking each cholera death around a single public water pump in London," which opens with a comma after "1854." That phrase must close with a comma before the verb: "London, is" is correct. "London is" leaves the phrase unclosed. "London; is" and "London: is" put a semicolon or colon between the subject and its verb, and neither side of either mark is a complete sentence.',
        hint: 'Locate the comma after "1854." What does the phrase it opens need before the verb "is"?',
        traps: {
          1: {
            type: 'METHOD',
            why: 'You may know that no punctuation goes between a subject and its verb, but the phrase that opened after "1854" still needs its closing comma.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A semicolon needs complete sentences on both sides; "is widely cited as a founding work" has no subject.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A colon must follow a complete sentence, and the words before it have no main verb.',
          },
        },
      },
      {
        id: 'q213',
        difficulty: 'MEDIUM',
        passage:
          'Bats are often imagined as hunters that navigate entirely by sound. But whereas most bat species locate insects by ______ fruit bats of the Old World tropics rely mainly on keen eyesight and a strong sense of smell to find ripe fruit.',
        stem: STEM,
        choices: [
          'echolocation; many',
          'echolocation. Many',
          'echolocation many',
          'echolocation, many',
        ],
        correct: 3,
        explanation:
          'The clause "whereas most bat species locate insects by echolocation" is dependent: "whereas" makes it unable to stand alone. A comma separates an introductory dependent clause from the main clause, "many fruit bats ... rely mainly on keen eyesight ...," so "echolocation, many" is correct. "echolocation; many" and "echolocation. Many" both cut off the "whereas" clause as if it were a complete sentence, leaving it as a fragment. "echolocation many" runs the two clauses together without the comma that marks where the introductory clause ends.',
        hint: 'The clause before the blank begins with "whereas." Can it stand on its own?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence on each side, but a clause beginning with "whereas" is dependent.',
          },
          1: {
            type: 'CONCEPT',
            why: 'A period leaves the "whereas" clause standing alone as a fragment.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Without a comma, "echolocation many fruit bats" blurs together, and the end of the introductory clause is never marked.',
          },
        },
      },
      {
        id: 'q214',
        difficulty: 'HARD',
        passage:
          'The Hubble Space Telescope’s main mirror is among the most precisely polished objects ever made. Although the mirror had been polished to within about ten nanometers of its target ______ discovered after the 1990 launch that a faulty testing instrument had given the opticians the wrong target, leaving early images blurry until astronauts installed corrective optics in 1993.',
        stem: STEM,
        choices: [
          'shape; engineers',
          'shape, engineers',
          'shape. Engineers',
          'shape, but engineers',
        ],
        correct: 1,
        explanation:
          'The second sentence opens with the dependent clause "Although the mirror had been polished to within about ten nanometers of its target shape," followed by the main clause "engineers discovered after the 1990 launch ...." A comma separates them, so "shape, engineers" is correct. "shape; engineers" and "shape. Engineers" cut the "Although" clause off as a fragment. "shape, but engineers" adds "but," which repeats the contrast that "Although" already signals; with both words, the "Although" clause has no main clause to attach to.',
        hint: 'The sentence starts with "Although." Does it also need "but"?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A semicolon needs complete sentences on both sides, but the "Although" clause is dependent.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A period leaves "Although the mirror had been polished ..." standing alone as a fragment.',
          },
          3: {
            type: 'TRAP',
            why: '"But" seems to fit the contrast, but "Although" already supplies it. Using both leaves the "Although" clause without a main clause.',
          },
        },
      },
      {
        id: 'q215',
        difficulty: 'HARD',
        passage:
          'The Gull Harbor whaling archive is one of the largest collections of its kind. Its holdings, which fill more than two kilometers of ______ hand-drawn charts, crew lists, and over 2,000 logbooks in which sailors recorded weather, sightings, and daily life at sea.',
        stem: STEM,
        choices: [
          'shelving, include:',
          'shelving include',
          'shelving, include',
          'shelving: include',
        ],
        correct: 2,
        explanation:
          'Two things are tested. First, the clause "which fill more than two kilometers of shelving" opens with a comma after "holdings," so it must close with a comma before the verb "include." Second, the list that follows is the object of "include," and a colon never comes between a verb and its object. "shelving, include" handles both and is correct. "shelving, include:" closes the clause correctly but then puts a colon after the verb. "shelving include" leaves the "which" clause unclosed. "shelving: include" places a colon between the subject and its verb.',
        hint: 'First close what the comma after "holdings" opened. Then ask whether a verb can be followed directly by a colon.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Colons do introduce lists, but only after a complete sentence. "Its holdings ... include" needs the list to finish it.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The "which" clause opened with a comma after "holdings," so it needs a closing comma before "include."',
          },
          3: {
            type: 'CONCEPT',
            why: 'A colon here sits between the subject and its verb, and the words before it are not a complete sentence.',
          },
        },
      },
      {
        id: 'q216',
        difficulty: 'HARD',
        passage:
          'In 1974, farmers digging a well near Xi’an, China, struck fragments of a life-size clay ______ led archaeologists to an underground army of more than 8,000 terracotta soldiers buried with the first emperor of the Qin dynasty.',
        stem: STEM,
        choices: [
          'figure, a find that',
          'figure; a find that',
          'figure, this find',
          'figure a find that',
        ],
        correct: 0,
        explanation:
          '"a find that led archaeologists to an underground army ..." is a noun phrase (a "find" described by a "that" clause), not an independent clause, and it sums up what the farmers struck. A comma correctly attaches such a summarizing phrase to the end of the main clause, so "figure, a find that" is correct. "figure; a find that" puts a semicolon before a phrase that cannot stand alone. "figure, this find" makes the second part an independent clause ("this find led archaeologists ..."), so the comma creates a comma splice. "figure a find that" has no punctuation, so the phrase runs into "clay figure" as though it were part of it.',
        hint: 'Is "a find that led archaeologists to ..." a complete sentence, or a phrase describing what came before?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'After a semicolon you need a complete sentence. "A find that led archaeologists ..." is a noun with a describing clause, not a sentence.',
          },
          2: {
            type: 'CONCEPT',
            why: '"This find led archaeologists ..." is a complete sentence, so attaching it with only a comma creates a comma splice.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Without a comma, "clay figure a find" runs together, and the summarizing phrase is never set apart from the main clause.',
          },
        },
      },
      {
        id: 'q217',
        difficulty: 'HARD',
        passage:
          'Kazuo Ishiguro has published eight novels, several of them narrated by characters who misunderstand their own situations. Ishiguro’s ______ is told by Klara, a solar-powered robot companion who studies the family she serves with an outsider’s careful, sometimes mistaken, attention.',
        stem: STEM,
        choices: [
          'novel, *Klara and the Sun*,',
          'novel, *Klara and the Sun*',
          'novel *Klara and the Sun*,',
          'novel *Klara and the Sun*',
        ],
        correct: 3,
        explanation:
          'The passage says Ishiguro has published eight novels, so "Ishiguro’s novel" alone does not tell you which one; the title is essential information and should not be set off with commas. The title is part of the subject, whose verb is "is told," so no punctuation belongs after it either: "novel *Klara and the Sun*" is correct. A pair of commas around the title would mark it as removable, which would be correct only if Ishiguro had written a single novel. A single comma before the title opens a phrase that never closes. A single comma after the title separates the subject from its verb.',
        hint: 'If Ishiguro had written only one novel, the title could be extra information. How many has he written, according to the text?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Commas around a title are right when the writer has only one such work. Ishiguro has eight novels, so the title is essential.',
          },
          1: {
            type: 'CONCEPT',
            why: 'A single comma before the title sets off a phrase that never closes, and the essential title should not be set off at all.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A comma after the title separates the subject "Ishiguro’s novel *Klara and the Sun*" from its verb "is told."',
          },
        },
      },
      {
        id: 'q218',
        difficulty: 'HARD',
        passage:
          'Archaeologists continue to debate how and when people first reached the Americas. The question of whether the earliest arrivals traveled by boat along the Pacific coast or walked through an ice-free corridor east of the Rocky ______ one of the most actively studied problems in the field.',
        stem: STEM,
        choices: [
          'Mountains?, remains',
          'Mountains, remains',
          'Mountains? Remains',
          'Mountains remains',
        ],
        correct: 3,
        explanation:
          'The second sentence is a statement, not a question. Its subject is "The question of whether the earliest arrivals traveled by boat ... or walked through an ice-free corridor east of the Rocky Mountains," and its verb is "remains." The "whether" clause is an indirect question embedded in the subject, so it takes no question mark, and no punctuation belongs between the subject and its verb: "Mountains remains" is correct. Adding a question mark treats the indirect question as a direct one. A comma after "Mountains" separates the subject from its verb.',
        hint: 'Find the main verb. Is the sentence as a whole asking something, or stating something about a question?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The word "question" and the "whether ... or" structure make it feel like a question, but it is an indirect question inside the subject.',
          },
          1: {
            type: 'METHOD',
            why: 'After a long subject, a comma may feel like a breath, but it would separate the subject from its verb "remains."',
          },
          2: {
            type: 'TRAP',
            why: 'A question mark and a new sentence would leave "Remains one of ..." without a subject, and the indirect question needs no question mark.',
          },
        },
      },
      {
        id: 'q219',
        difficulty: 'MEDIUM',
        passage:
          'For thousands of years, farming along the lower Nile depended on the river’s annual cycle. The Nile flooded nearly every late ______ a layer of fertile black silt across the fields that farmers planted as soon as the water receded.',
        stem: STEM,
        choices: [
          'summer, depositing',
          'summer, it deposited',
          'summer; depositing',
          'summer, and depositing',
        ],
        correct: 0,
        explanation:
          '"The Nile flooded nearly every late summer" is a complete clause, and "depositing a layer of fertile black silt across the fields" is a participial phrase describing the result of the flooding. A comma attaches such a phrase to the main clause, so "summer, depositing" is correct. "summer, it deposited" creates a second independent clause joined with only a comma, a comma splice. "summer; depositing" puts a semicolon before a phrase that cannot stand alone. "summer, and depositing" uses "and" to join a clause to a phrase, which are not parallel.',
        hint: 'Does the part after the blank have its own subject and verb, or is it a phrase describing the flood?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: '"It deposited ..." is a complete sentence, so joining it to the first with only a comma makes a comma splice.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence after it, but "depositing a layer of fertile black silt" has no subject.',
          },
          3: {
            type: 'CONCEPT',
            why: '"And" should join matching parts, but here it joins a full clause to an "-ing" phrase, so the two are not parallel.',
          },
        },
      },
      {
        id: 'q220',
        difficulty: 'HARD',
        passage:
          'Microbiologists trying to kill a hardy strain of soil bacteria in the lab tried freezing it, drying it, and soaking it in concentrated salt water. ______ the researchers treated the samples, at least a few cells survived and began dividing again within days.',
        stem: STEM,
        choices: ['However,', 'However;', 'However', 'However:'],
        correct: 2,
        explanation:
          'Here "However" does not mean "on the other hand." It means "in whatever way," and it begins the dependent clause "However the researchers treated the samples," which is followed by a comma and the main clause "at least a few cells survived ...." In this meaning, "However" leads straight into its clause with no punctuation, so "However" is correct. "However," treats the word as a contrast transition, which would make "the researchers treated the samples" a complete clause joined to "at least a few cells survived" by only a comma, a comma splice; it also makes no sense, since nothing is being contrasted. "However;" and "However:" place marks after a single word that is not a complete sentence.',
        hint: 'Read the sentence aloud. Does "However" mean "but," or does it mean "no matter how"?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'You read "However" as a contrast word, but here it means "no matter how," so it begins its clause directly with no comma.',
          },
          1: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence before it, and the single word "However" is not one.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A colon must follow a complete sentence, and "However" alone cannot be one.',
          },
        },
      },
      {
        id: 'q221',
        difficulty: 'HARD',
        passage:
          'Surveying a single limestone cave in northern Spain, a team of biologists counted far more hibernating bats than earlier records suggested. “We expected to find a few dozen,” said lead author Rosa ______ we found more than four hundred, packed so tightly that we had to count them from photographs.”',
        stem: STEM,
        choices: [
          'Ibáñez, “instead,',
          'Ibáñez. “Instead,',
          'Ibáñez “instead,',
          'Ibáñez; “instead,',
        ],
        correct: 1,
        explanation:
          'The speaker says two complete sentences: “We expected to find a few dozen” and “Instead, we found more than four hundred ....” The first sentence ends with the speaker tag "said lead author Rosa Ibáñez," so a period must follow the tag, and the second quoted sentence begins with a capital letter: "Ibáñez. “Instead," is correct. "Ibáñez, “instead," joins the two quoted sentences with a comma, a comma splice hidden by the speaker tag. "Ibáñez “instead," has no punctuation at all. "Ibáñez; “instead," uses a semicolon, which is not used to end a speaker tag and introduce a new quoted sentence.',
        hint: 'Ignore the speaker tag for a moment. Is the quotation one sentence or two?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A comma after a tag works when the quote continues the same sentence. Here the quote starts a new sentence, so a comma makes a splice.',
          },
          2: {
            type: 'CONCEPT',
            why: 'With no punctuation, the speaker tag runs straight into the second quoted sentence.',
          },
          3: {
            type: 'METHOD',
            why: 'A semicolon can join sentences, but not at a speaker tag; when a new quoted sentence begins, end the tag with a period.',
          },
        },
      },
    ],
    'form-structure-sense': [
      {
        id: 'q201',
        difficulty: 'EASY',
        passage:
          'The Corner Hearth bakery in Duluth bakes about two hundred loaves of bread each morning. Its sourdough ______ out by noon most days, so regular customers have learned to arrive early or to call ahead.',
        stem: STEM,
        choices: ['loaves sells', 'loaves has sold', 'loaves is selling', 'loaves sell'],
        correct: 3,
        explanation:
          'The subject is "Its sourdough loaves," which is plural ("sourdough" describes the loaves). A plural subject takes a plural verb, so "loaves sell" is correct; the present tense also matches the habit described by "most days." "loaves sells," "loaves has sold," and "loaves is selling" all use singular verbs, which do not agree with "loaves."',
        hint: 'How many loaves are there? Choose a verb that matches.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '"Sells" is singular, perhaps matching "sourdough." The subject is "loaves," which is plural.',
          },
          1: {
            type: 'MISREAD',
            why: '"Has sold" is singular and does not agree with the plural subject "loaves."',
          },
          2: {
            type: 'MISREAD',
            why: '"Is selling" is singular. The subject "loaves" needs a plural verb.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        passage:
          'In 1699, at age fifty-two, the German-born artist Maria Sibylla Merian sailed to Suriname to study insects in the wild. Maria Sibylla ______ engravings of caterpillars, cocoons, and butterflies on their host plants, published in 1705, helped show that insects transform in distinct stages.',
        stem: STEM,
        choices: ['Merians', 'Merians’', 'Merian’s', 'Merian'],
        correct: 2,
        explanation:
          'The engravings belong to one person, Maria Sibylla Merian, so the blank needs the singular possessive, formed by adding an apostrophe and "s": "Merian’s" is correct. "Merians" is a plural, as if there were several Merians, and shows no possession. "Merians’" is a plural possessive, which would mean the engravings belonged to several people named Merian. "Merian" shows no possession at all.',
        hint: 'Whose engravings are these, and how many people made them?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Merians" is a plural with no apostrophe, so it neither shows ownership nor refers to one person.',
          },
          1: {
            type: 'CONCEPT',
            why: '"Merians’" would mean the engravings belonged to several people named Merian, but one artist made them.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Without an apostrophe and "s," the name does not show that the engravings belong to Merian.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        passage:
          'Snow leopards live in steep, rocky mountain ranges across Central Asia. When they leap between ledges, the cats use ______ long, thick tails for balance, and on cold nights they wrap the same tails around their bodies like scarves.',
        stem: STEM,
        choices: ['its', 'their', 'there', 'they’re'],
        correct: 1,
        explanation:
          'The tails belong to "the cats," which is plural, so the plural possessive pronoun "their" is correct; it also matches "their bodies" later in the sentence. "its" is singular and does not agree with "the cats." "there" refers to a place, and "they’re" means "they are"; neither shows possession.',
        hint: 'Whose tails are these, and is that one animal or several?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Its" is singular, but the tails belong to "the cats," which is plural.',
          },
          2: {
            type: 'CONCEPT',
            why: '"There" points to a place. To show the tails belong to the cats, you need "their."',
          },
          3: {
            type: 'CONCEPT',
            why: '"They’re" means "they are." "The cats use they are long tails" does not make sense.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'EASY',
        passage:
          'The town of Westfield has never had a public swimming pool. That will change soon: next summer, the town ______ an outdoor pool in Hollis Park, paid for by a grant and three years of local fundraising.',
        stem: STEM,
        choices: ['will open', 'opened', 'has opened', 'had opened'],
        correct: 0,
        explanation:
          'The time marker "next summer" places the action in the future, and "That will change soon" confirms it. The future tense "will open" is correct. "opened" and "had opened" are past forms, and "has opened" describes something already completed; none of them fits an event that has not happened yet.',
        hint: 'When will this happen? Look for the time marker.',
        traps: {
          1: {
            type: 'CONCEPT',
            why: '"Opened" is past tense, but "next summer" puts the event in the future.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Has opened" means the pool is already open, but the text says the town has never had one yet.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Had opened" places the event before another past event, but this one is still in the future.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'EASY',
        passage:
          'Last Saturday, about forty volunteers joined the annual cleanup of the Millstone River. Working in small teams, they pulled old tires from the shallows, ______ plastic bottles from the muddy banks, and planted willow cuttings to help hold the soil in place.',
        stem: STEM,
        choices: ['collecting', 'to collect', 'they collected', 'collected'],
        correct: 3,
        explanation:
          'The blank is the second verb in a list of actions: "pulled old tires ..., ______ plastic bottles ..., and planted willow cuttings." The other verbs are simple past ("pulled," "planted"), so the middle one must match: "collected" is correct. "collecting" and "to collect" break the pattern of the list. "they collected" adds a subject that the other items do not have.',
        hint: 'Look at the verbs before and after the blank in the list.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Collecting" is an "-ing" form, but the other actions are past-tense verbs, "pulled" and "planted."',
          },
          1: {
            type: 'CONCEPT',
            why: '"To collect" is an infinitive and breaks the list of past-tense verbs.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The subject "they" already appears before the list. Repeating it for one item makes the list unparallel.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        passage:
          'For her series *Harbor Hours*, painter Lucía Ferrer set up her easel on the same pier for an entire year. Each of the twelve paintings in the series ______ the same fishing harbor at a different hour of the day, from the gray light before dawn to the orange glow of the streetlamps at night.',
        stem: STEM,
        choices: ['show', 'are showing', 'shows', 'have shown'],
        correct: 2,
        explanation:
          'The subject is "Each," which is singular; "of the twelve paintings in the series" describes it. "Each" refers to the paintings one at a time and takes a singular verb, so "shows" is correct. "show," "are showing," and "have shown" are plural and agree with "paintings" rather than with "Each."',
        hint: 'What is the subject: "Each" or "paintings"?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You matched the verb to "paintings." The subject is "Each," which is singular.',
          },
          1: {
            type: 'MISREAD',
            why: '"Are showing" is plural. "Each" means one at a time and needs a singular verb.',
          },
          3: {
            type: 'MISREAD',
            why: '"Have shown" is plural, so it agrees with "paintings," which sits inside a phrase describing "Each."',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        passage:
          'Inspectors found cracks in several of the steel supports beneath the Old Mill Road bridge. In its report to the county board, the engineering firm recommended that the bridge ______ closed to heavy trucks until the supports could be replaced.',
        stem: STEM,
        choices: ['be', 'is', 'was', 'will be'],
        correct: 0,
        explanation:
          'After verbs of recommending, requiring, or insisting, a "that" clause uses the subjunctive mood, which is the base form of the verb no matter the subject: "recommended that the bridge be closed." "be" is correct. "is" and "was" state a fact, as if the bridge already were closed, rather than expressing what the firm recommended. "will be" predicts the closure instead of recommending it.',
        hint: 'The firm is recommending something, not reporting a fact. Which verb form expresses a recommendation?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: '"Is" states a fact, but after "recommended that," the verb should express what ought to happen, using the base form "be."',
          },
          2: {
            type: 'TRAP',
            why: '"Was" may seem to match the past-tense "recommended," but a recommendation uses the base form "be," not the past tense.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Will be" predicts the closure as a certainty; after "recommended that," you need the base form "be."',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'MEDIUM',
        passage:
          'Native to the misty cloud forests of the northern Andes in Colombia and Ecuador, ______',
        stem: STEM,
        choices: [
          'researchers at the Smithsonian formally described the olinguito in 2013, decades after specimens had been mislabeled in museum drawers.',
          'the olinguito became, in 2013, the first new species of carnivore described in the Americas in 35 years.',
          'the 2013 description of the olinguito was the first of a new carnivore species in the Americas in 35 years.',
          'scientists’ 2013 description of the olinguito surprised biologists who thought the region was well studied.',
        ],
        correct: 1,
        explanation:
          'The opening phrase "Native to the misty cloud forests of the northern Andes in Colombia and Ecuador" describes an animal, so the noun right after the comma must be that animal: "the olinguito became, in 2013, the first new species of carnivore described in the Americas in 35 years." is correct. In the other choices, the phrase is followed by "researchers," "the 2013 description," or "scientists’ 2013 description," which would make researchers or a description native to the cloud forests.',
        hint: 'What is native to the cloud forests? Put that right after the comma.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The subject after the comma is "researchers," so the sentence says the researchers are native to the cloud forests.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The subject here is "description," so a written description becomes native to the cloud forests.',
          },
          3: {
            type: 'TRAP',
            why: 'The olinguito is named, but the subject is "description," and "scientists’" is only a possessive, so neither is the animal.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'MEDIUM',
        passage:
          'Small dairy farms in Vermont have struggled with the cost of processing their own milk. This fall, the ______ of three neighboring farms in the Mad River Valley agreed to share a single bottling plant, cutting each family’s equipment costs by more than half.',
        stem: STEM,
        choices: ['owner’s', 'owners’', 'owners’s', 'owners'],
        correct: 3,
        explanation:
          'The blank is the subject of the verb "agreed," and nothing follows it that the owners possess; "of three neighboring farms" uses "of" to show the connection. The sentence needs a simple plural noun: "owners" is correct. "owner’s" and "owners’" are possessive forms, but no noun follows that the owners own, and "owner’s" is also singular, though three farms are involved. "owners’s" is not a correct form.',
        hint: 'Does anything right after the blank belong to the owners? If not, do you need an apostrophe?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Owner’s" is a singular possessive, but nothing after it belongs to the owner, and three farms suggest several owners.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The phrase "of three neighboring farms" already shows the connection. "Owners’" would need a possessed noun right after it.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Owners’s" is never correct; a plural ending in "s" takes only an apostrophe, and this sentence needs no possessive at all.',
          },
        },
      },
      {
        id: 'q210',
        difficulty: 'MEDIUM',
        passage:
          'Rapa Nui, the island also known as Easter Island, lies more than 3,500 kilometers off the coast of Chile. When Dutch sailors became the first Europeans to reach it in 1722, its people ______ hundreds of enormous stone figures, called moai, many of which can still be seen today.',
        stem: STEM,
        choices: [
          'already carve',
          'have already carved',
          'will already have carved',
          'had already carved',
        ],
        correct: 3,
        explanation:
          'Two past events are involved: the arrival of the Dutch sailors in 1722 and the carving of the moai, which happened earlier. An action completed before another past action calls for the past perfect, "had already carved," which is correct. "already carve" is present tense. "have already carved" is present perfect, which connects to the present rather than to 1722. "will already have carved" is future perfect.',
        hint: 'Which happened first: the carving or the sailors’ arrival?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Carve" is present tense, but both the arrival and the carving happened long ago.',
          },
          1: {
            type: 'CONCEPT',
            why: '"Have carved" links to the present, but the carving needs to come before a past moment, the 1722 arrival.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Will have carved" points to the future, but the passage describes events completed by 1722.',
          },
        },
      },
      {
        id: 'q211',
        difficulty: 'MEDIUM',
        passage:
          'The Lantern Hours, a folk band from Asheville, North Carolina, recorded its first album in a converted barn. The band’s lead singer, as well as its two guitarists, ______ raised in the nearby Blue Ridge Mountains, where all three learned to play old-time fiddle tunes.',
        stem: STEM,
        choices: ['were', 'was', 'have been', 'are'],
        correct: 1,
        explanation:
          'The subject is "The band’s lead singer," which is singular. A phrase beginning with "as well as" adds information but does not make the subject plural, and here it is also set off by commas. So the verb must be singular: "was" is correct, and the past tense fits a person’s upbringing. "were," "have been," and "are" are plural forms that treat "as well as its two guitarists" as part of the subject.',
        hint: 'Does "as well as" work like "and"? Find the true subject of the verb.',
        traps: {
          0: {
            type: 'TRAP',
            why: '"As well as" sounds like "and," but it does not combine subjects. The subject is "lead singer," which is singular.',
          },
          2: {
            type: 'TRAP',
            why: '"Have been" is plural, treating the guitarists as part of the subject; a phrase with "as well as" is not.',
          },
          3: {
            type: 'MISREAD',
            why: '"Are" is plural and present tense; the singular subject "lead singer" needs "was," and the upbringing is in the past.',
          },
        },
      },
      {
        id: 'q212',
        difficulty: 'MEDIUM',
        passage:
          'Birds evolved to fly, and their skeletons show it. Many of a bird’s larger bones are hollow and reinforced with thin internal struts, which makes them considerably lighter than ______ of a mammal of similar body size.',
        stem: STEM,
        choices: ['that', 'it', 'those', 'them'],
        correct: 2,
        explanation:
          'The sentence compares a bird’s bones with a mammal’s bones. The pronoun must stand for "bones," which is plural, and must fit before "of a mammal": "those of a mammal" means "the bones of a mammal," so "those" is correct. "that" is singular and does not match "bones." "it" is singular and cannot be followed by "of a mammal" to mean the mammal’s bones. "them of a mammal" is not a grammatical construction; "them" cannot be followed by "of" in this way.',
        hint: 'The bird’s bones are being compared with the mammal’s what? Pick the pronoun that can stand for that.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"That" is singular, but it has to stand for "bones," which is plural.',
          },
          1: {
            type: 'CONCEPT',
            why: '"It of a mammal" is ungrammatical, and "it" is singular while "bones" is plural.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Them" is plural but cannot be followed by "of a mammal" to mean "the bones of a mammal." Use "those."',
          },
        },
      },
      {
        id: 'q213',
        difficulty: 'MEDIUM',
        passage:
          'In 1731, Benjamin Franklin and a group of friends founded the Library Company of Philadelphia, a subscription library. The members ______ their money to buy books from London, which they then shared among themselves at a time when books in the colonies were rare and expensive.',
        stem: STEM,
        choices: ['pooled', 'pooling', 'having pooled', 'who pooled'],
        correct: 0,
        explanation:
          'The second sentence has a subject, "The members," but needs a main verb. "pooled," a past-tense verb, supplies one and fits the 1731 setting, so it is correct. "pooling" and "having pooled" are not finite verbs and cannot serve as the main verb of a sentence. "who pooled" turns the rest of the sentence into a description of the members, leaving "The members" without a main verb, so the sentence becomes a fragment.',
        hint: 'Does the second sentence have a main verb without the blank? What can fill that role?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: '"Pooling" is not a main verb, so "The members pooling their money ..." is a fragment.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Having pooled" is a participle and cannot give the sentence a main verb.',
          },
          3: {
            type: 'TRAP',
            why: '"Who pooled" contains a verb, but it only describes "The members," so the sentence still lacks a main verb.',
          },
        },
      },
      {
        id: 'q214',
        difficulty: 'MEDIUM',
        passage:
          'After a district survey found that many ninth graders struggled with long assignments, Kessler High School redesigned its English curriculum. The new curriculum aims both to strengthen students’ writing and ______ to judge the reliability of online sources.',
        stem: STEM,
        choices: [
          'improving their ability',
          'to improve their ability',
          'their ability improves',
          'it improves their ability',
        ],
        correct: 1,
        explanation:
          'The paired conjunction "both ... and" must join elements with the same form. After "both" comes the infinitive phrase "to strengthen students’ writing," so the element after "and" should also be an infinitive phrase: "to improve their ability" is correct. "improving their ability" is an "-ing" phrase. "their ability improves" and "it improves their ability" are full clauses, which do not match an infinitive phrase.',
        hint: 'What follows "both"? Make what follows "and" match it.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Improving" is an "-ing" form, but the first half after "both" is "to strengthen," an infinitive.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Their ability improves" is a full clause; "both ... and" needs a second infinitive phrase to match "to strengthen."',
          },
          3: {
            type: 'CONCEPT',
            why: 'A clause with "it improves" breaks the "both to ... and to ..." pattern.',
          },
        },
      },
      {
        id: 'q215',
        difficulty: 'HARD',
        passage:
          'Residents of the mountain town of Ridgeway are used to the occasional tremor. A series of small earthquakes, none stronger than magnitude 3 and most too faint for people to ______ the town every few hours throughout last week, prompting geologists to install additional seismometers nearby.',
        stem: STEM,
        choices: [
          'notice, were rattling',
          'notice, have been rattling',
          'notice, was rattling',
          'notice, are rattling',
        ],
        correct: 2,
        explanation:
          'The subject is "A series," which is singular; "of small earthquakes" describes it, and the phrase between the commas adds more detail. A singular subject takes a singular verb, and "last week" calls for the past tense, so "notice, was rattling" is correct. "were rattling" and "are rattling" are plural, agreeing with "earthquakes." "have been rattling" is plural and present perfect, which does not fit an action limited to last week.',
        hint: 'What is the head noun of the subject: "series" or "earthquakes"? Also check the time marker.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You matched the verb to "earthquakes." The subject is "A series," which is singular.',
          },
          1: {
            type: 'MISREAD',
            why: '"Have been" is plural and reaches into the present, but the subject "series" is singular and the shaking was last week.',
          },
          3: {
            type: 'MISREAD',
            why: '"Are rattling" is plural and present tense; "A series" needs a singular verb, and "last week" needs the past.',
          },
        },
      },
      {
        id: 'q216',
        difficulty: 'HARD',
        passage:
          'Few countries have reshaped their landscape as thoroughly as the Netherlands. Over centuries, the country built dikes, pumped water from lakes, and reclaimed land from the sea. Today, about a quarter of the Netherlands lies below sea level, protected by a network of dikes and pumps that keeps ______ farms and cities dry.',
        stem: STEM,
        choices: ['their', 'they’re', 'it’s', 'its'],
        correct: 3,
        explanation:
          'The pronoun refers to "the Netherlands." Although the name ends in "s," it refers to a single country, so it takes the singular possessive "its": "keeps its farms and cities dry" is correct. "their" would treat "the Netherlands" as plural. "it’s" means "it is," and "they’re" means "they are," neither of which shows possession.',
        hint: 'Does "the Netherlands" name one thing or many, despite its spelling?',
        traps: {
          0: {
            type: 'TRAP',
            why: '"Netherlands" ends in "s" and looks plural, but it names one country, which takes the singular "its."',
          },
          1: {
            type: 'CONCEPT',
            why: '"They’re" means "they are." "Keeps they are farms" makes no sense; you need a possessive.',
          },
          2: {
            type: 'CONCEPT',
            why: '"It’s" means "it is." The possessive form of "it" has no apostrophe.',
          },
        },
      },
      {
        id: 'q217',
        difficulty: 'HARD',
        passage:
          'Unlike most orb-weaving spiders, which build large, sticky webs and wait for insects to blunder into them, ______',
        stem: STEM,
        choices: [
          'the bolas spider hunts by swinging a single sticky blob on a silk line at moths it has lured close with a chemical scent.',
          'the bolas spider’s method is to swing a single sticky blob on a silk line at moths it has lured close with a chemical scent.',
          'a single sticky blob swung on a silk line is what the bolas spider uses to catch moths lured close with a chemical scent.',
          'moths lured close with a chemical scent are caught by the bolas spider with a single sticky blob swung on a silk line.',
        ],
        correct: 0,
        explanation:
          'The sentence compares spiders: "most orb-weaving spiders" must be contrasted with another spider, not with a method, a blob, or moths. Only "the bolas spider hunts by swinging a single sticky blob ..." places the bolas spider right after the comma, so the comparison is logical. "the bolas spider’s method" compares spiders with a method; the possessive "spider’s" is not the subject. "a single sticky blob" compares spiders with a blob. "moths lured close ..." compares orb-weaving spiders with moths.',
        hint: 'The sentence starts by talking about spiders. What kind of thing must it be compared with?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The bolas spider is mentioned, but as a possessive. The subject is "method," so spiders are compared with a method.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Here the subject is "a single sticky blob," so the sentence compares spiders with a blob of silk.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The passive voice makes "moths" the subject, so the sentence contrasts orb-weaving spiders with moths.',
          },
        },
      },
      {
        id: 'q218',
        difficulty: 'HARD',
        passage:
          'Construction of a large radio telescope array in the high desert began in 2016, and the final antennas are scheduled to be installed next year. By the time the array is fully operational in 2027, engineers ______ more than a decade building, testing, and calibrating it.',
        stem: STEM,
        choices: ['spent', 'had spent', 'will have spent', 'have spent'],
        correct: 2,
        explanation:
          'The sentence looks ahead to a future moment, "By the time the array is fully operational in 2027," and describes an action that will be complete by then. That calls for the future perfect: "will have spent" is correct. Note that "is" in the "By the time" clause refers to the future; English uses the present tense in such time clauses. "spent" is simple past and "had spent" is past perfect, both of which place the endpoint in the past. "have spent" is present perfect, which measures up to now rather than to 2027.',
        hint: 'Is the endpoint, "By the time the array is fully operational in 2027," in the past or the future?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Spent" is simple past, but the endpoint of the decade of work is a future date, 2027.',
          },
          1: {
            type: 'TRAP',
            why: '"By the time" often pairs with "had," but only when the endpoint is past. Here it is 2027, a future date.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Have spent" measures time up to the present, but the sentence measures it up to 2027.',
          },
        },
      },
      {
        id: 'q219',
        difficulty: 'HARD',
        passage:
          'The village of Ainsley sits in a sheltered valley, but the hills above it catch steady westerly winds. Along the ridge that overlooks the village ______ a row of twelve wind turbines, each taller than the church steeple, that supplies nearly all of the village’s electricity.',
        stem: STEM,
        choices: ['stands', 'stand', 'are standing', 'have stood'],
        correct: 0,
        explanation:
          'This sentence is inverted: the subject comes after the verb. In normal order it reads "A row of twelve wind turbines ... stands along the ridge." The subject is "A row," which is singular; "of twelve wind turbines" describes it. The verb must be singular, so "stands" is correct; the later "supplies" is also singular, agreeing with "row." "stand," "are standing," and "have stood" are plural forms that agree with "turbines" rather than with "row."',
        hint: 'Rearrange the sentence so it starts with its subject. What is the head noun of that subject?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'You matched the verb to "turbines." In this inverted sentence the subject is "A row," which is singular.',
          },
          2: {
            type: 'MISREAD',
            why: '"Are standing" is plural. The subject after the verb, "A row," is singular; the turbines only describe the row.',
          },
          3: {
            type: 'MISREAD',
            why: '"Have stood" is plural, matching "turbines," not the singular subject "A row."',
          },
        },
      },
      {
        id: 'q220',
        difficulty: 'HARD',
        passage:
          'Birdwatchers once relied on notebooks and memory to keep track of the songs they heard in the field. Today, many prefer recording a song with a phone app, which can often identify the singer within seconds, to ______ it from memory in a notebook back at home.',
        stem: STEM,
        choices: ['describe', 'describing', 'having described', 'the description of'],
        correct: 1,
        explanation:
          'The structure is "prefer X to Y," and X is "recording a song with a phone app." The long "which" clause in the middle can hide the pattern, but Y must match X in form, and "to" here is a preposition that needs a noun or "-ing" form. "describing" matches "recording" and is correct. "describe" reads "to" as part of an infinitive, which breaks the "prefer X to Y" pattern. "having described" shifts the time of the action. "the description of" is a noun phrase that does not parallel the "-ing" form "recording."',
        hint: 'Find what birdwatchers prefer. Then match the form of the thing they prefer it to.',
        traps: {
          0: {
            type: 'TRAP',
            why: '"To describe" looks like a normal infinitive, but "to" here belongs to "prefer ... to," so it needs an "-ing" form like "recording."',
          },
          2: {
            type: 'CONCEPT',
            why: '"Having described" makes the action earlier in time and does not match the simple "-ing" form "recording."',
          },
          3: {
            type: 'CONCEPT',
            why: '"The description of" is a noun phrase, which does not parallel "recording a song."',
          },
        },
      },
      {
        id: 'q221',
        difficulty: 'HARD',
        passage:
          'Iceland is one of the few places where a mid-ocean ridge rises above sea level. The island straddles the boundary between the North American and Eurasian plates, two vast slabs of Earth’s crust that ______ apart by roughly two centimeters each year, slowly widening the island.',
        stem: STEM,
        choices: ['drifts', 'is drifting', 'has drifted', 'drift'],
        correct: 3,
        explanation:
          'The verb belongs to the relative clause "that ______ apart by roughly two centimeters each year." The pronoun "that" refers to "two vast slabs of Earth’s crust," which is plural; "crust" is only part of a describing phrase, and "boundary" is farther back. A plural antecedent takes a plural verb, and the present tense fits a yearly, ongoing process: "drift" is correct. "drifts," "is drifting," and "has drifted" are singular, agreeing with "crust" or "boundary" instead of with "slabs."',
        hint: 'What does "that" refer to? Only two things can drift apart.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You matched the verb to "crust," the nearest noun. "That" refers to "two vast slabs," which is plural.',
          },
          1: {
            type: 'MISREAD',
            why: '"Is drifting" is singular, agreeing with "crust" or "boundary." The slabs, which are plural, drift apart.',
          },
          2: {
            type: 'MISREAD',
            why: '"Has drifted" is singular and also suggests a finished change, but the drift happens "each year."',
          },
        },
      },
    ],
  },
};
