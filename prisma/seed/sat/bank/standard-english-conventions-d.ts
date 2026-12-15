import type { SatBank } from '../types';

const STEM =
  'Which choice completes the text so that it conforms to the conventions of Standard English?';

/** Extra standard-english-conventions items (part d). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'standard-english-conventions',
  items: {
    boundaries: [
      {
        id: 'q401',
        difficulty: 'EASY',
        passage:
          'The Atacama Desert in northern Chile is one of the driest places on Earth. Its sandy, salt-crusted soil resembles the soil of Mars in several ______ engineers have tested a number of Mars rover prototypes on its barren plains.',
        stem: STEM,
        choices: ['ways, so', 'ways so,', 'ways,', 'ways'],
        correct: 0,
        explanation:
          '"Its sandy, salt-crusted soil resembles the soil of Mars in several ways" is an independent clause, and so is "engineers have tested a number of Mars rover prototypes on its barren plains." Two independent clauses can be joined with a comma followed by a coordinating conjunction, so "ways, so" is correct. "ways," joins the clauses with a comma alone, a comma splice. "ways" has no punctuation, a run-on. "ways so," puts the comma after the conjunction instead of before it.',
        hint: 'There is a complete sentence on each side of the blank. What can join two complete sentences?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'You have the right conjunction, but the comma belongs before "so," not after it.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Both sides of the blank are complete sentences, and a comma alone cannot join them.',
          },
          3: {
            type: 'CONCEPT',
            why: 'With no punctuation and no conjunction, the two complete sentences run together.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        passage:
          'The oldest surviving map of the village of Haldon, drawn by a traveling surveyor in ______ shows only eleven houses clustered around a stone bridge over the river.',
        stem: STEM,
        choices: ['1721,', '1721', '1721;', '1721:'],
        correct: 0,
        explanation:
          'The phrase "drawn by a traveling surveyor in 1721" interrupts the subject "The oldest surviving map of the village of Haldon" and its verb "shows." The phrase opens with a comma after "Haldon," so it must close with a comma: "1721," is correct. "1721" leaves the phrase open. "1721;" and "1721:" would separate the subject from its verb with marks that belong between complete clauses or before lists and explanations.',
        hint: 'Find the subject and verb of the sentence. How did the phrase between them begin?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'The phrase "drawn by a traveling surveyor ..." opened with a comma, so it needs a comma to close it too.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A semicolon joins two complete sentences, but "shows only eleven houses ..." has no subject of its own.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A colon cannot come between a subject and its verb "shows." It must follow a complete clause.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'EASY',
        passage:
          'Although the Marlow Point Bridge was closed for six weeks of ______ still crossed the bay each day by ferry, a trip that added about forty minutes to their commute.',
        stem: STEM,
        choices: [
          'repairs; commuters',
          'repairs. Commuters',
          'repairs, commuters',
          'repairs: commuters',
        ],
        correct: 2,
        explanation:
          '"Although the Marlow Point Bridge was closed for six weeks of repairs" is a dependent clause: the word "Although" keeps it from standing alone. An introductory dependent clause is joined to the main clause "commuters still crossed the bay ..." with a comma, so "repairs, commuters" is correct. "repairs. Commuters" leaves the "Although" clause as a fragment. "repairs; commuters" and "repairs: commuters" fail because a semicolon or colon must follow a complete clause.',
        hint: 'Can the part before the blank stand alone as a sentence? Look at its first word.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence on both sides, but the "Although" clause cannot stand alone.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Ending the sentence after "repairs" leaves "Although the Marlow Point Bridge was closed ..." as a fragment.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A colon must follow a complete clause, and the "Although" clause is dependent.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        passage:
          'Chef Lorna Pike’s best-known dish — a stew of smoked haddock, barley, and winter ______ appears on the menu at her Galway restaurant only during the coldest months of the year, when the leeks are at their sweetest.',
        stem: STEM,
        choices: ['leeks —', 'leeks,', 'leeks;', 'leeks'],
        correct: 0,
        explanation:
          'The description "a stew of smoked haddock, barley, and winter leeks" interrupts the subject "Chef Lorna Pike’s best-known dish" and its verb "appears." The interruption opens with a dash after "dish," so it must close with a dash. The choice that ends in a dash is correct. "leeks," closes a dash interruption with a comma; the commas inside the list may make this tempting, but the opening and closing marks must match. "leeks;" puts a semicolon before "appears on the menu ...," which has no subject of its own. "leeks" never closes the interruption.',
        hint: 'Find the main verb of the sentence. What mark opened the description before it?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The list inside already uses commas, which makes a comma feel natural, but an aside that opens with a dash must close with one.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence after it, but "appears on the menu ..." has no subject.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Without a closing mark, the aside never ends, and "winter leeks appears" reads as if the leeks were the subject.',
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'MEDIUM',
        passage:
          'The team of volunteers that restored the town’s 1912 ______ more than 3,000 hours sanding, repainting, and rewiring its forty-two hand-carved horses before the ride reopened last summer.',
        stem: STEM,
        choices: ['carousel spent', 'carousel, spent', 'carousel; spent', 'carousel — spent'],
        correct: 0,
        explanation:
          'The subject of the sentence is the long phrase "The team of volunteers that restored the town’s 1912 carousel," and its verb is "spent." No punctuation should separate a subject from its verb, however long the subject is, so "carousel spent" is correct. The other choices place a comma, a semicolon, or a single dash between the subject and the verb, which breaks the sentence apart for no reason.',
        hint: 'Who did what? Find the subject and its verb, and ask whether anything should come between them.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The subject is long, so a pause feels natural, but a single comma should not separate a subject from its verb.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A semicolon joins two complete sentences, but "spent more than 3,000 hours ..." has no subject of its own.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A single dash here splits the subject from its verb "spent," and nothing earlier opened a dash aside.',
          },
        },
      },
      {
        id: 'q406',
        difficulty: 'MEDIUM',
        passage:
          'Many desert plants survive long droughts by storing water in thick, fleshy stems or ______ the creosote bush of the American Southwest relies instead on small leaves coated with a waxy resin that slows the loss of moisture.',
        stem: STEM,
        choices: ['leaves; however,', 'leaves, however,', 'leaves however,', 'leaves, however'],
        correct: 0,
        explanation:
          'The text has two independent clauses: "Many desert plants survive long droughts by storing water in thick, fleshy stems or leaves" and "the creosote bush of the American Southwest relies instead on small leaves ...." The word "however" signals the contrast between them, so it belongs with the second clause. "However" is not a conjunction and cannot join clauses by itself, so a semicolon must come before it, with a comma after: "leaves; however," is correct. "leaves, however," and "leaves, however" both join the clauses with only a comma, a comma splice, and "leaves however," has no punctuation between the clauses at all.',
        hint: 'Find where the first complete sentence ends. Which clause does the contrast word belong to?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: '"However" is not a joining word like "but," so commas alone around it create a comma splice.',
          },
          2: {
            type: 'CONCEPT',
            why: 'With no mark after "leaves," the two complete sentences run together.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A comma before "however" cannot join two complete sentences, and "however" also needs a comma after it here.',
          },
        },
      },
      {
        id: 'q407',
        difficulty: 'MEDIUM',
        passage:
          'Volunteers at the Tidewater Marsh Reserve record the same three measurements on every visit to the monitoring ______ water temperature, salinity, and the height of the tide.',
        stem: STEM,
        choices: ['stations;', 'stations:', 'stations, and', 'stations'],
        correct: 1,
        explanation:
          '"Volunteers at the Tidewater Marsh Reserve record the same three measurements on every visit to the monitoring stations" is a complete clause, and what follows is a list naming the three measurements. A colon after a complete clause introduces such a list, so "stations:" is correct. "stations;" fails because a semicolon must be followed by a complete clause, and the list is not one. "stations, and" makes the list look like more places the volunteers visit. "stations" runs the list straight into the clause with no break.',
        hint: 'The words after the blank spell out the "three measurements." Is the part before the blank a complete sentence?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A semicolon must be followed by a complete clause, and "water temperature, salinity, and ..." is just a list.',
          },
          2: {
            type: 'CONCEPT',
            why: 'With "and," you join the list to "stations," as if the volunteers visited water temperature and salinity.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Without a mark, "monitoring stations water temperature" runs together, and nothing signals that a list is starting.',
          },
        },
      },
      {
        id: 'q408',
        difficulty: 'HARD',
        passage:
          'In 1962, the residents of the fishing town of Port Ellery voted to ban cars from their ______ a change that local shopkeepers at first opposed but that now helps draw thousands of visitors to the town each summer.',
        stem: STEM,
        choices: ['waterfront;', 'waterfront,', 'waterfront', 'waterfront, and'],
        correct: 1,
        explanation:
          'What follows the blank, "a change that local shopkeepers at first opposed but that now helps draw thousands of visitors ...," is a long noun phrase, not a clause: its verbs "opposed" and "helps draw" belong to "that" clauses describing "a change." The phrase renames the vote described before it, so a comma should set it off: "waterfront," is correct. "waterfront;" fails because a semicolon needs a complete clause after it. "waterfront" leaves no break before the phrase, and "waterfront, and" adds a conjunction with no matching verb, so "a change" is left hanging.',
        hint: 'Does the part after the blank have its own subject and main verb, or does it describe what came before?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The words after the blank are long and contain verbs, but those verbs sit inside "that" clauses. The phrase is not a complete sentence.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Without a comma, "their waterfront a change" runs the descriptive phrase into the noun before it.',
          },
          3: {
            type: 'CONCEPT',
            why: '"And" needs a second verb or clause to join, but "a change that ..." is a noun phrase with no main verb.',
          },
        },
      },
      {
        id: 'q409',
        difficulty: 'HARD',
        passage:
          'For decades, ornithologists have asked how Arctic terns find their way across thousands of kilometers of open ______ A 2024 tracking study by the Halvorsen Institute suggests that the birds may use the position of the Sun as a compass.',
        stem: STEM,
        choices: ['ocean?', 'ocean.', 'ocean,', 'ocean;'],
        correct: 1,
        explanation:
          'The first sentence reports that ornithologists have asked a question, but the sentence itself does not ask anything: "how Arctic terns find their way ..." is an indirect question, a clause that acts as the object of "have asked." A statement that contains an indirect question ends with a period, so "ocean." is correct. "ocean?" treats the statement as a direct question. "ocean," joins two complete sentences with only a comma. "ocean;" could join two complete sentences, but the next word, "A," is capitalized, showing that a new sentence begins.',
        hint: 'Is the first sentence asking you something, or telling you that someone asked?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The word "how" and "have asked" make it feel like a question, but the sentence only reports a question. It is a statement.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Both sides are complete sentences, and a comma alone cannot join them.',
          },
          3: {
            type: 'MISREAD',
            why: 'A semicolon can join two sentences, but the next word, "A," is capitalized, so a new sentence is starting.',
          },
        },
      },
      {
        id: 'q410',
        difficulty: 'HARD',
        passage:
          'Because the ice on Lake Varna, which usually freezes solid by the middle of January, did not become thick enough to hold a sled team until late ______ the town’s annual sled race was postponed for the first time in fifty years.',
        stem: STEM,
        choices: ['February;', 'February,', 'February', 'February, and'],
        correct: 1,
        explanation:
          'The sentence opens with a long dependent clause, "Because the ice on Lake Varna ... did not become thick enough to hold a sled team until late February," which contains its own "which" clause set off by commas. The main clause is "the town’s annual sled race was postponed for the first time in fifty years." An introductory dependent clause is joined to the main clause with a comma, so "February," is correct. "February;" treats the "Because" clause as a complete sentence. "February" runs the clauses together, and "February, and" places the main clause under "Because," leaving the sentence with no main clause.',
        hint: 'Find the word that starts the sentence. Where does that clause end, and what kind of clause is it?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The opening clause is long, but it starts with "Because," so it cannot stand alone before a semicolon.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A long introductory clause needs a comma before the main clause begins; here the two run together.',
          },
          3: {
            type: 'CONCEPT',
            why: 'With "and," both clauses fall under "Because," and the sentence never gets a main clause of its own.',
          },
        },
      },
    ],
    'form-structure-sense': [
      {
        id: 'q401',
        difficulty: 'EASY',
        passage:
          'Mabel Orr, the first photographer in the town of Wexley, worked from a small studio above the general store. The box of glass-plate negatives found in her studio ______ now kept in the county historical society’s archive in Bridgeport.',
        stem: STEM,
        choices: ['are', 'is', 'were', 'have been'],
        correct: 1,
        explanation:
          'The subject of the second sentence is "The box," which is singular; "of glass-plate negatives found in her studio" is a phrase that describes it. A singular subject takes a singular verb, and "now" calls for the present tense, so "is" is correct. "are," "were," and "have been" are plural forms that agree with "negatives" instead of the true subject.',
        hint: 'Cross out the phrase that starts with "of." What is the subject?',
        traps: {
          0: {
            type: 'TRAP',
            why: '"Negatives" comes before the blank, but the subject is "box," which is singular.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Were" is plural and past tense, but the subject "box" is singular and "now" calls for the present.',
          },
          3: {
            type: 'TRAP',
            why: '"Have been" agrees with "negatives," but the verb must agree with the singular subject "box."',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        passage:
          'When Ada and Grace Okafor opened their bakery in Akron, Ohio, in 2015, the two sisters shaped every loaf by hand. Today ______ employ twelve bakers and supply bread to more than thirty restaurants across the city.',
        stem: STEM,
        choices: ['she', 'it', 'they', 'one'],
        correct: 2,
        explanation:
          'The pronoun in the blank refers to "the two sisters," a plural antecedent, and it is the subject of the plural verbs "employ" and "supply." The plural pronoun "they" is correct. "she" refers to only one sister, "it" would refer to a single thing such as the bakery, and "one" is singular as well; none of these agrees with the sisters or with the verbs "employ" and "supply."',
        hint: 'Who employs the bakers, and how many of them are there?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"She" points to one person, but the business is run by two sisters, and "she employ" does not agree.',
          },
          1: {
            type: 'TRAP',
            why: 'You may be thinking of the bakery, but "it employ" does not agree, and the people doing the employing are the sisters.',
          },
          3: {
            type: 'CONCEPT',
            why: '"One" is singular and vague; the sentence needs a plural pronoun for "the two sisters."',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'EASY',
        passage:
          'Heavy rains in 2008 washed away large sections of the hiking paths in Arroyo Verde Park. Since 2009, a crew of volunteers ______ more than forty kilometers of those paths, often working with only shovels and wheelbarrows.',
        stem: STEM,
        choices: ['rebuilds', 'has rebuilt', 'will rebuild', 'rebuilding'],
        correct: 1,
        explanation:
          'The phrase "Since 2009" describes work that began in the past and continues up to the present. That calls for the present perfect tense, so "has rebuilt" is correct. "rebuilds" is the simple present, which does not pair with "Since 2009." "will rebuild" points to the future, though the work has already been done. "rebuilding" is not a complete verb, so the sentence would have no main verb.',
        hint: 'What tense goes with a phrase like "Since 2009"?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The simple present does not fit "Since 2009," which describes something that started in the past and continues now.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Will rebuild" is future tense, but the forty kilometers have already been rebuilt since 2009.',
          },
          3: {
            type: 'CONCEPT',
            why: 'An "-ing" word alone cannot be the main verb, so "a crew of volunteers rebuilding" leaves the sentence incomplete.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        passage:
          'Working independently, marine biologists Ines Varga and Tomas Lind each spent a year tracking basking sharks off the coast of Ireland. The two ______ findings were strikingly similar: both concluded that the sharks follow blooms of plankton rather than changes in water temperature.',
        stem: STEM,
        choices: ['researchers’', 'researcher’s', 'researchers', 'researchers’s'],
        correct: 0,
        explanation:
          'The findings belong to two people, Varga and Lind, so the blank needs a plural possessive. For a plural noun ending in "s," the possessive adds only an apostrophe: "researchers’" is correct. "researcher’s" is singular possessive, which clashes with "The two." "researchers" is plural but not possessive, so nothing shows that the findings belong to them. "researchers’s" is not a correct form.',
        hint: 'How many people do the findings belong to?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: '"Researcher’s" is singular possessive, but "The two" tells you the findings belong to more than one researcher.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The findings belong to the researchers, so the word needs an apostrophe to show possession.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A plural noun ending in "s" takes only an apostrophe to show possession, never an extra "s."',
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'MEDIUM',
        passage:
          'The statue at the entrance of the Millbrook Public Library shows a girl reading beneath an oak tree, her finger marking her place on the page. Carved from a single block of gray granite, ______',
        stem: STEM,
        choices: [
          'sculptor Ana Reyes spent nearly two years on the statue.',
          'nearly two years of work by sculptor Ana Reyes went into the statue.',
          'the statue took sculptor Ana Reyes nearly two years to complete.',
          'it took sculptor Ana Reyes nearly two years to complete the statue.',
        ],
        correct: 2,
        explanation:
          'The opening phrase "Carved from a single block of gray granite" describes the statue, so the noun that comes right after the comma must be "the statue." Only "the statue took sculptor Ana Reyes nearly two years to complete." places it there, so that choice is correct. The other choices make the sculptor, "nearly two years of work," or the empty word "it" the subject, so they say that the sculptor, the work, or nothing at all was carved from granite.',
        hint: 'What was carved from granite? Make sure that thing comes right after the comma.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'This says the sculptor was carved from granite. The noun after the comma must be what the opening phrase describes.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Here "nearly two years of work" follows the comma, so it is the work that was carved from granite.',
          },
          3: {
            type: 'TRAP',
            why: 'The statue appears in this sentence, but the subject is "it," so the opening phrase does not describe the statue.',
          },
        },
      },
      {
        id: 'q406',
        difficulty: 'MEDIUM',
        passage:
          'In a project for their physics class, students at Carver High School launched a weather balloon carrying a small camera. The balloon rose for nearly two hours before ______ thin latex skin burst at an altitude of about 30 kilometers.',
        stem: STEM,
        choices: ['it’s', 'their', 'its', 'its’'],
        correct: 2,
        explanation:
          'The skin belongs to the balloon, a singular thing, so the blank needs the singular possessive pronoun "its," which is correct. "it’s" is a contraction of "it is" or "it has," which makes no sense before "thin latex skin." "their" is plural and would point to the students, but it was the balloon’s skin that burst. "its’" is never a correct form.',
        hint: 'Whose skin burst? Then pick the possessive that fits.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"It’s" means "it is" or "it has." Possessive pronouns such as "its" never take an apostrophe.',
          },
          1: {
            type: 'TRAP',
            why: '"Students" is a plural noun nearby, but the skin that burst belongs to the balloon, which is singular.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Its’" is not a word. The possessive of "it" is simply "its."',
          },
        },
      },
      {
        id: 'q407',
        difficulty: 'MEDIUM',
        passage:
          'Tarn Cave was sealed by a rockfall for thousands of years and was rediscovered only in 1994. Along its back wall, about forty meters from the entrance, ______ more than sixty stenciled handprints, some so small that archaeologists believe children made them.',
        stem: STEM,
        choices: ['is', 'are', 'has been', 'lies'],
        correct: 1,
        explanation:
          'In this sentence the subject comes after the verb: "Along its back wall ... ______ more than sixty stenciled handprints." The subject is "handprints," which is plural, so the plural verb "are" is correct. "is," "has been," and "lies" are singular and would agree with a singular subject; "wall" and "entrance" are singular, but they sit inside phrases and are not the subject.',
        hint: 'The subject comes after the verb here. What is located along the wall?',
        traps: {
          0: {
            type: 'TRAP',
            why: '"Wall" and "entrance" come before the blank, but the subject is "handprints," which follows the verb and is plural.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Has been" is singular, but the subject "more than sixty stenciled handprints" is plural.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Lies" fits the meaning, but it is singular. The plural subject "handprints" would need "lie."',
          },
        },
      },
      {
        id: 'q408',
        difficulty: 'HARD',
        passage:
          'Woolly mammoths and modern elephants are close relatives, but their tusks differ in shape. The tusks of an adult woolly mammoth curved outward, upward, and back toward each other far more dramatically than ______',
        stem: STEM,
        choices: [
          'modern elephants.',
          'those of modern elephants.',
          'modern elephants do.',
          'a modern elephant.',
        ],
        correct: 1,
        explanation:
          'The sentence compares the tusks of a woolly mammoth with something, and the comparison must be between like things: tusks with tusks. "those of modern elephants." supplies that, because "those" stands for "the tusks," so it is correct. "modern elephants." and "a modern elephant." compare the mammoth’s tusks with whole animals. "modern elephants do." also compares tusks with animals, saying that the elephants themselves curve.',
        hint: 'What exactly is being compared? Make sure both sides of the comparison are the same kind of thing.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'This compares mammoth tusks with whole elephants. The comparison should be tusks with tusks.',
          },
          2: {
            type: 'TRAP',
            why: 'Adding "do" sounds complete, but it still says the elephants curve, comparing tusks with animals.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Changing to the singular does not help: mammoth tusks are still being compared with an entire animal.',
          },
        },
      },
      {
        id: 'q409',
        difficulty: 'HARD',
        passage:
          'Residents of the outer islands of Hollis Bay depend on boats to reach the mainland. The Hollis Bay ferry, along with the two smaller water taxis that serve the most distant islands, ______ suspended whenever winds exceed 60 kilometers per hour.',
        stem: STEM,
        choices: ['are', 'is', 'were', 'have been'],
        correct: 1,
        explanation:
          'The subject of the second sentence is "The Hollis Bay ferry," which is singular. The phrase "along with the two smaller water taxis ..." is set off by commas and does not make the subject plural, the way "and" would. The present-tense "whenever winds exceed" describes a regular rule, so the singular present "is" is correct. "are," "were," and "have been" are plural, agreeing with "water taxis" or "islands" instead of the subject.',
        hint: 'Does "along with" work the same way as "and"?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The ferry and the water taxis seem like a group, but "along with" does not join subjects the way "and" does. The subject is singular.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Were" is plural and past tense; the subject "ferry" is singular, and "whenever winds exceed" describes a present rule.',
          },
          3: {
            type: 'TRAP',
            why: '"Have been" agrees with "water taxis," but the phrase set off by commas is not part of the subject.',
          },
        },
      },
      {
        id: 'q410',
        difficulty: 'HARD',
        passage:
          'The Salt Road, a trade route stretching some 1,500 kilometers from the coastal city of Merren across mountains and desert to the inland markets of Doa, ______ caravans of up to a thousand camels for more than four centuries.',
        stem: STEM,
        choices: ['carrying', 'having carried', 'which carried', 'carried'],
        correct: 3,
        explanation:
          'The subject of the sentence is "The Salt Road," and everything between the commas, "a trade route stretching ... to the inland markets of Doa," describes it. The sentence still needs a main verb, and only "carried" supplies one, so it is correct. "carrying" and "having carried" are participles that cannot serve as a main verb, and "which carried" creates another descriptive clause, so each leaves "The Salt Road" without a verb and the sentence incomplete.',
        hint: 'Skip the description between the commas. What does the Salt Road do?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The "-ing" form cannot be a main verb, so "The Salt Road ... carrying caravans" is a fragment.',
          },
          1: {
            type: 'CONCEPT',
            why: '"Having carried" is a participle, not a main verb, so the sentence never says what the Salt Road did.',
          },
          2: {
            type: 'TRAP',
            why: '"Which carried" contains a verb, but it starts a describing clause, so "The Salt Road" still has no main verb.',
          },
        },
      },
    ],
  },
};
