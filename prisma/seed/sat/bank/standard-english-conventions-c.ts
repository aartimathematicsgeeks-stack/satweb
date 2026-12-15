import type { SatBank } from '../types';

const STEM =
  'Which choice completes the text so that it conforms to the conventions of Standard English?';

/** Extra standard-english-conventions items (part c). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'standard-english-conventions',
  items: {
    boundaries: [
      {
        id: 'q301',
        difficulty: 'EASY',
        passage:
          'Venus has one of the strangest calendars in the solar system. Measured by one full rotation, a day on Venus lasts longer than its ______ planet takes about 243 Earth days to spin once on its axis but only about 225 Earth days to travel once around the Sun.',
        stem: STEM,
        choices: ['year, the', 'year; the', 'year the', 'year, which the'],
        correct: 1,
        explanation:
          '"Measured by one full rotation, a day on Venus lasts longer than its year" is an independent clause, and so is "the planet takes about 243 Earth days to spin once on its axis ...." A semicolon joins two independent clauses, so "year; the" is correct. "year, the" joins them with only a comma, a comma splice. "year the" has no punctuation, a run-on. "year, which the" turns the second part into a garbled relative clause ("which the planet takes ...") that does not fit the rest of the sentence.',
        hint: 'Is there a complete sentence before the blank and another after it?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Both sides of the blank are complete sentences, so a comma alone cannot join them.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Without punctuation, two complete sentences run together into a run-on.',
          },
          3: {
            type: 'TRAP',
            why: '"Which" seems to link the ideas, but "which the planet takes about 243 Earth days to spin" does not form a grammatical clause.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        passage:
          'What makes a tune get stuck in a listener’s ______ Music psychologist Hannah Webb surveyed 3,000 people about the songs they could not stop hearing and found that most of those songs had fast tempos and simple, repetitive melodies.',
        stem: STEM,
        choices: ['head.', 'head,', 'head', 'head?'],
        correct: 3,
        explanation:
          'The first sentence, "What makes a tune get stuck in a listener’s head," is a direct question: it begins with the question word "What" and asks something outright. A direct question ends with a question mark, so "head?" is correct. "head." treats the question as a statement. "head," and "head" fail to end the first sentence at all, running it into "Music psychologist Hannah Webb surveyed ...," which is a separate complete sentence.',
        hint: 'Read the first sentence aloud. Is it asking something or telling something?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A period fits a statement, but "What makes a tune get stuck ..." asks a question directly.',
          },
          1: {
            type: 'CONCEPT',
            why: 'A comma cannot end a sentence. The question and "Music psychologist Hannah Webb surveyed ..." are separate sentences.',
          },
          2: {
            type: 'CONCEPT',
            why: 'With no punctuation, the question runs straight into the next sentence.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'EASY',
        passage:
          'Traditional Neapolitan pizza follows strict rules set by an association of pizza makers in Naples, Italy. The dough, for example, may contain only four ______ water, salt, and yeast. It must also be kneaded by hand or with a low-speed mixer.',
        stem: STEM,
        choices: [
          'ingredients; flour,',
          'ingredients, they are flour,',
          'ingredients: flour,',
          'ingredients. Flour,',
        ],
        correct: 2,
        explanation:
          '"The dough, for example, may contain only four ingredients" is a complete clause, and what follows names those four ingredients. A colon after a complete clause introduces a list, so "ingredients: flour," is correct. A semicolon must be followed by a complete clause, and "flour, water, salt, and yeast" is a list of nouns. "ingredients, they are flour," creates a second clause joined with a comma alone, a comma splice. "ingredients. Flour," leaves the list as a fragment.',
        hint: 'The sentence says there are four ingredients. Which mark introduces a list of them?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence after it, and a list of four ingredients is not one.',
          },
          1: {
            type: 'CONCEPT',
            why: '"They are flour ..." is a complete clause, so joining it to the first with only a comma makes a comma splice.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A period leaves "Flour, water, salt, and yeast" without a verb of its own, so the list becomes a fragment.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'EASY',
        passage:
          'When the Hartwell Science Museum first introduced its audio guide, the recordings were available only in ______ volunteers from the community later recorded versions in Spanish, Vietnamese, and Tagalog.',
        stem: STEM,
        choices: ['English, so', 'English,', 'English', 'English so,'],
        correct: 0,
        explanation:
          'The sentence contains two independent clauses: "the recordings were available only in English" and "volunteers from the community later recorded versions ...." A comma followed by the coordinating conjunction "so" can join them, so "English, so" is correct. "English," joins the clauses with a comma alone, a comma splice. "English" runs them together. "English so," puts the comma after "so" instead of before it.',
        hint: 'Two complete sentences meet at the blank. What combination of punctuation and joining word works?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'Both sides of the blank are complete sentences, so a comma alone makes a comma splice.',
          },
          2: {
            type: 'CONCEPT',
            why: 'With no punctuation or joining word, two complete sentences run together.',
          },
          3: {
            type: 'METHOD',
            why: 'When "so" joins two sentences, the comma goes before "so," not after it.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'EASY',
        passage:
          'Marine biologist and writer Rachel Carson spent years gathering evidence about chemical pesticides. Her 1962 book about the effects of those chemicals on songbirds, fish, and other ______ millions of readers to the hidden costs of spraying.',
        stem: STEM,
        choices: [
          'wildlife, alerted',
          'wildlife; alerted',
          'wildlife: alerted',
          'wildlife alerted',
        ],
        correct: 3,
        explanation:
          'The subject of the second sentence is "Her 1962 book about the effects of those chemicals on songbirds, fish, and other wildlife," and its verb is "alerted." No punctuation belongs between a subject and its verb, so "wildlife alerted" is correct. The comma, semicolon, and colon in the other choices each split the subject from its verb. A semicolon would also need complete sentences on both sides, and a colon a complete sentence before it.',
        hint: 'What did the book do? Find that verb, then find where the subject ends.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'The list inside the subject uses commas, but a comma after "wildlife" would cut the subject off from its verb "alerted."',
          },
          1: {
            type: 'CONCEPT',
            why: 'A semicolon needs complete sentences on both sides, but the words before it are a subject with no verb.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A colon must follow a complete sentence; here it would separate the subject from its verb.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        passage:
          'In April 1815, Mount Tambora in present-day Indonesia erupted with enough force to send vast clouds of ash and sulfur gas into the upper atmosphere. The haze reflected sunlight back into space, and average global temperatures dropped noticeably the following ______ 1816 became known in Europe and North America as “the Year Without a Summer.”',
        stem: STEM,
        choices: [
          'year, as a result,',
          'year as a result,',
          'year. As a result,',
          'year, as a result',
        ],
        correct: 2,
        explanation:
          'The text before the blank ends a complete sentence ("The haze reflected sunlight ..., and average global temperatures dropped noticeably the following year"), and "1816 became known ... as “the Year Without a Summer”" is another complete sentence. "As a result" is a transition that belongs to the second sentence. A period followed by "As a result," is correct. "year, as a result," joins the sentences with commas only, a comma splice. "year as a result," has nothing separating the sentences. "year, as a result" is also a comma splice, and it drops the comma that should follow the transition.',
        hint: 'Is "As a result" a joining word like "and," or a transition that begins a new clause?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"As a result" is a transition, not a joining word, so commas around it still leave a comma splice.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Nothing separates the two complete sentences, so they run together into a run-on.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A comma before "as a result" cannot join two complete sentences, so this is a comma splice; it also omits the comma before "1816."',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'MEDIUM',
        passage:
          'Chaco Canyon, where ancestral Puebloan people built multistory stone “great houses” between about 850 and 1150 ______ now a UNESCO World Heritage Site that draws astronomers as well as archaeologists, since several of its buildings align with the movements of the Sun and Moon.',
        stem: STEM,
        choices: ['CE is', 'CE, is', 'CE; is', 'CE, it is'],
        correct: 1,
        explanation:
          'The clause "where ancestral Puebloan people built multistory stone “great houses” between about 850 and 1150 CE" adds information about Chaco Canyon. It opens with a comma after "Canyon," so it must close with a comma before the main verb "is": "CE, is" is correct. "CE is" never closes the clause, so "is" seems to belong inside it. "CE; is" separates the subject from its verb with a semicolon. "CE, it is" gives the verb a second subject, "it," when it already has "Chaco Canyon."',
        hint: 'The "where" clause opened with a comma after "Canyon." Close it before the main verb.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The "where" clause needs a closing comma; without it, the main verb "is" seems to belong inside the clause.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A semicolon would split "Chaco Canyon" from its verb "is," and neither side would be a complete sentence.',
          },
          3: {
            type: 'TRAP',
            why: 'Adding "it" may seem to clarify after a long clause, but the sentence already has its subject, "Chaco Canyon."',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'MEDIUM',
        passage:
          'Great Basin bristlecone pines grow in harsh, rocky soil high in the mountains of California, Nevada, and Utah, where few other trees survive. The trees share one remarkable ______ some of them are more than 4,000 years old, making them among the oldest living things on Earth.',
        stem: STEM,
        choices: ['trait —', 'trait,', 'trait', 'trait, which'],
        correct: 0,
        explanation:
          'The words before the blank form a complete sentence, "The trees share one remarkable trait," and the next independent clause explains what that trait is. A dash, like a colon, can introduce such an explanation after a complete sentence, so the choice ending in a dash is correct. "trait," joins two independent clauses with only a comma, a comma splice. "trait" runs them together with no punctuation. "trait, which" produces an ungrammatical clause ("which some of them are more than 4,000 years old").',
        hint: 'The first clause promises "one remarkable trait." What punctuation can introduce what the trait is?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'Both parts are complete sentences, and a comma alone cannot join them.',
          },
          2: {
            type: 'CONCEPT',
            why: 'With no punctuation, two complete sentences run together.',
          },
          3: {
            type: 'TRAP',
            why: '"Which" seems to introduce the trait, but "which some of them are more than 4,000 years old" is not grammatical.',
          },
        },
      },
      {
        id: 'q309',
        difficulty: 'MEDIUM',
        passage:
          'The Northern Plains Heritage Festival in Bismarck, North Dakota, offers free weekend workshops in traditional crafts ______ quillwork, beadwork, birchbark basket weaving, and the tanning of hides.',
        stem: STEM,
        choices: ['including:', 'including;', 'including,', 'including'],
        correct: 3,
        explanation:
          '"Including" leads directly into its examples, just like "such as," so no punctuation should separate it from the list that follows: "including" is correct. "including:" places a colon after "including," but a colon must follow a complete clause, and the clause here is not complete until the examples are named. "including;" requires complete sentences on both sides. "including," inserts a comma between the word and its object for no reason.',
        hint: 'Would you put punctuation between "such as" and its examples? "Including" works the same way.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Colons do introduce lists, but only after a complete clause. "Including" needs its examples right after it.',
          },
          1: {
            type: 'CONCEPT',
            why: 'A semicolon needs complete sentences on both sides, and the list of crafts is not a sentence.',
          },
          2: {
            type: 'METHOD',
            why: 'You may pause after "including" when reading, but a comma there separates the word from the examples it introduces.',
          },
        },
      },
      {
        id: 'q310',
        difficulty: 'MEDIUM',
        passage:
          'Engineers at a battery start-up reported that their new cells store nearly twice as much energy per kilogram as standard lithium-ion cells. The ______ suggest that an electric car using the cells could travel about 800 kilometers on a single charge.',
        stem: STEM,
        choices: [
          'results; in other words,',
          'results, in other words,',
          'results in other words,',
          'results, in other words',
        ],
        correct: 1,
        explanation:
          'The phrase "in other words" interrupts the clause "The results suggest ...," falling between its subject "results" and its verb "suggest." An interrupting phrase in the middle of a clause is set off by a pair of commas, so "results, in other words," is correct. "results; in other words," treats "The results" as a complete sentence, but it has no verb. "results in other words," lacks the opening comma. "results, in other words" lacks the closing comma, so the interruption never ends.',
        hint: 'Where does "in other words" sit: between two sentences, or inside one?',
        traps: {
          0: {
            type: 'METHOD',
            why: 'Transitions often follow semicolons, but only when a complete sentence comes before them. "The results" has no verb.',
          },
          2: {
            type: 'CONCEPT',
            why: 'An interrupting phrase needs commas on both sides; this version is missing the opening comma.',
          },
          3: {
            type: 'CONCEPT',
            why: 'This opens the interruption but never closes it, so "in other words suggest" runs together.',
          },
        },
      },
      {
        id: 'q311',
        difficulty: 'MEDIUM',
        passage:
          'Once a professional road ______ Ruiz now designs lightweight bicycle frames from bamboo and hemp fiber in a small workshop outside Medellín, Colombia.',
        stem: STEM,
        choices: ['cyclist; Ana', 'cyclist Ana', 'cyclist: Ana', 'cyclist, Ana'],
        correct: 3,
        explanation:
          'The sentence opens with the introductory phrase "Once a professional road cyclist," which describes Ana Ruiz. A comma separates an introductory phrase from the main clause it describes, so "cyclist, Ana" is correct. "cyclist; Ana" and "cyclist: Ana" both require a complete sentence before the mark, and "Once a professional road cyclist" has no verb. "cyclist Ana" runs the phrase into the subject, making it hard to tell where the description ends.',
        hint: 'Could "Once a professional road cyclist" stand alone as a sentence? How do you attach an introductory phrase?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence before it, but the introductory phrase has no verb.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Without a comma, "Once a professional road cyclist Ana Ruiz" blurs the introductory phrase into the subject.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A colon must follow a complete sentence, and "Once a professional road cyclist" is only a phrase.',
          },
        },
      },
      {
        id: 'q312',
        difficulty: 'MEDIUM',
        passage:
          'Sunlight fades quickly with depth, and below about 1,000 meters the ocean is completely dark. Some deep-sea fish, such as anglerfish, produce their own ______ lures help them attract small prey, which swim toward the light expecting food.',
        stem: STEM,
        choices: [
          'light, these glowing',
          'light. These glowing',
          'light these glowing',
          'light; and these glowing',
        ],
        correct: 1,
        explanation:
          '"Some deep-sea fish, such as anglerfish, produce their own light" is a complete sentence, and so is "These glowing lures help them attract small prey ...." A period correctly separates them: "light. These glowing" is correct. "light, these glowing" joins two sentences with a comma alone, a comma splice. "light these glowing" is a run-on. "light; and these glowing" puts a semicolon before "and," but a semicolon already joins the clauses on its own; "and" after it is redundant, and the standard pattern is a comma before "and."',
        hint: 'Is there a complete sentence on each side of the blank? Which choice separates them correctly?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Both sides are complete sentences, and a comma alone cannot join them.',
          },
          2: {
            type: 'CONCEPT',
            why: 'With no punctuation, the sentences run together, and "light these glowing lures" reads as one phrase.',
          },
          3: {
            type: 'METHOD',
            why: 'You combined two ways of joining clauses. Use either a semicolon alone or a comma plus "and," not a semicolon plus "and."',
          },
        },
      },
      {
        id: 'q313',
        difficulty: 'MEDIUM',
        passage:
          'Several Caribbean nations, including Barbados, Jamaica, and Trinidad and ______ celebrate Emancipation Day on August 1, marking the date in 1834 when a law abolishing slavery throughout most of the British Empire took effect.',
        stem: STEM,
        choices: ['Tobago', 'Tobago;', 'Tobago,', 'Tobago:'],
        correct: 2,
        explanation:
          'The phrase "including Barbados, Jamaica, and Trinidad and Tobago" gives examples of the nations and opens with a comma after "nations." It must close with a comma before the verb "celebrate": "Tobago," is correct. Note that "Trinidad and Tobago" is a single country, so the "and" inside it does not end the list early. "Tobago" leaves the phrase unclosed. "Tobago;" and "Tobago:" each split the subject "Several Caribbean nations" from its verb, and neither side of the mark is a complete sentence.',
        hint: 'The "including" phrase opened with a comma after "nations." Where does it end?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The examples phrase opened with a comma after "nations," so it needs a closing comma before the verb "celebrate."',
          },
          1: {
            type: 'CONCEPT',
            why: 'A semicolon needs complete sentences on both sides; it would cut the subject off from its verb "celebrate."',
          },
          3: {
            type: 'CONCEPT',
            why: 'A colon must follow a complete sentence, and the words before it have no verb yet.',
          },
        },
      },
      {
        id: 'q314',
        difficulty: 'HARD',
        passage:
          'For decades, scientists knew the coelacanth only from fossils. The fish (a lobe-finned species thought to have died out along with the ______ was rediscovered in 1938, when a museum curator in South Africa examined an odd blue fish brought in by a local trawler.',
        stem: STEM,
        choices: ['dinosaurs),', 'dinosaurs,', 'dinosaurs —', 'dinosaurs)'],
        correct: 3,
        explanation:
          'The parenthetical remark "(a lobe-finned species thought to have died out along with the dinosaurs)" opens with a parenthesis, so it must close with a parenthesis. After that, the sentence continues with the verb "was rediscovered," whose subject is "The fish." No punctuation belongs between a subject and its verb, so nothing should follow the closing parenthesis: "dinosaurs)" is correct. "dinosaurs)," adds a comma that separates the subject from its verb. "dinosaurs," tries to close a parenthesis with a comma. The dash version also fails to close the parenthesis.',
        hint: 'How does the interruption after "The fish" begin? Once it is closed, does anything belong before the verb?',
        traps: {
          0: {
            type: 'METHOD',
            why: 'The parenthesis closes correctly, but the extra comma then separates the subject "The fish" from its verb "was rediscovered."',
          },
          1: {
            type: 'CONCEPT',
            why: 'An interruption that opens with a parenthesis must close with one; a comma leaves the parenthesis open.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A dash cannot close an interruption that a parenthesis opened; the marks must match.',
          },
        },
      },
      {
        id: 'q315',
        difficulty: 'HARD',
        passage:
          'Conservators handle some medieval manuscripts with special caution. Because the ink in many of them contains iron, which slowly reacts with moisture and ______ can gradually eat through the page, leaving holes where letters once were.',
        stem: STEM,
        choices: ['oxygen, the ink', 'oxygen; the ink', 'oxygen. The ink', 'oxygen the ink'],
        correct: 0,
        explanation:
          'The sentence opens with a dependent clause, "Because the ink in many of them contains iron," which includes its own nonessential "which" clause ("which slowly reacts with moisture and oxygen"). One comma after "oxygen" does two jobs: it closes the "which" clause, and it ends the introductory "Because" clause before the main clause "the ink can gradually eat through the page." "oxygen, the ink" is correct. "oxygen; the ink" and "oxygen. The ink" cut the "Because" clause off as a fragment. "oxygen the ink" leaves the "which" clause unclosed, so "moisture and oxygen the ink" runs together.',
        hint: 'Where does the "Because" part end and the main clause begin?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence before it, but everything before the blank is a dependent "Because" clause.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A period leaves the "Because" clause standing alone as a fragment.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Without a comma, the "which" clause never closes, and "oxygen the ink" seems to continue it.',
          },
        },
      },
      {
        id: 'q316',
        difficulty: 'HARD',
        passage:
          'The oldest building in the town of Granby is a stone gristmill built in 1792, ______ wooden waterwheel still turns each spring when the river runs high and volunteers grind corn for visitors.',
        stem: STEM,
        choices: ['its', 'it’s', 'whose', 'which its'],
        correct: 2,
        explanation:
          'After the comma, the second part needs to attach to the first without becoming a separate sentence. The relative pronoun "whose" does this: "whose wooden waterwheel still turns ..." is a dependent clause describing the gristmill, so "whose" is correct. "its" makes the second part an independent clause ("its wooden waterwheel still turns ..."), so the comma creates a comma splice. "it’s" means "it is," which makes no sense here and still creates a second clause. "which its" stacks a relative pronoun on a possessive, which is ungrammatical.',
        hint: 'If you use "its," is the second part a complete sentence? What does that mean for the comma?',
        traps: {
          0: {
            type: 'TRAP',
            why: '"Its" shows possession correctly, but it makes the second part a complete sentence, so the comma becomes a comma splice.',
          },
          1: {
            type: 'CONCEPT',
            why: '"It’s" means "it is." "It is wooden waterwheel still turns" makes no sense and is still joined by only a comma.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Which its" piles two words together; to show the waterwheel belongs to the mill in a relative clause, use "whose."',
          },
        },
      },
      {
        id: 'q317',
        difficulty: 'HARD',
        passage:
          'Corpse flowers can go a decade without blooming, and when one finally does, it smells like rotting meat. “Why would a plant spend years of stored energy on such a short-lived, foul-smelling ______ asked botanist Lucas Ferreira, who has studied the species in the rainforests of Sumatra.',
        stem: STEM,
        choices: ['flower?”', 'flower?,”', 'flower,”', 'flower”?'],
        correct: 0,
        explanation:
          'The quotation is a direct question, so it needs a question mark, and the question mark belongs inside the closing quotation mark because it punctuates the quoted words. When a quoted question is followed by a speaker tag such as "asked botanist Lucas Ferreira," the question mark replaces the comma that would normally appear, so no comma is added. "flower?”" is correct. "flower?,”" stacks a comma on the question mark. "flower,”" drops the question mark from a question. "flower”?" places the question mark outside the quotation, as if the whole sentence were a question.',
        hint: 'The quoted words ask a question. Where does its question mark go, and does it need a comma too?',
        traps: {
          1: {
            type: 'METHOD',
            why: 'A comma usually comes before a speaker tag, but a question mark takes its place; you never use both.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The quoted words ask "Why would a plant ...," so they need a question mark, not a comma.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The quoted words are the question, so the question mark goes inside the quotation marks, not after them.',
          },
        },
      },
      {
        id: 'q318',
        difficulty: 'HARD',
        passage:
          'Not every flower attracts pollinators with a sweet fragrance. The scent of certain *Bulbophyllum* orchids — researchers have compared it to rotting ______ attracts carrion flies, which pick up pollen as they search the bloom for a place to lay their eggs.',
        stem: STEM,
        choices: ['meat,', 'meat —', 'meat;', 'meat'],
        correct: 1,
        explanation:
          'The interruption "researchers have compared it to rotting meat" sits between the subject "The scent of certain *Bulbophyllum* orchids" and its verb "attracts." Although the interruption is itself a complete clause, it is set off as an aside, and it opened with a dash after "orchids," so it must close with a dash before "attracts." The choice ending in a dash is correct. "meat," closes a dash interruption with a comma. "meat;" treats the interruption as a sentence to be joined to what follows, but "attracts carrion flies ..." has no subject of its own. "meat" never closes the interruption.',
        hint: 'Find the subject and verb of the second sentence. How was the aside between them opened?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Interruptions close with the same mark that opened them. This one opened with a dash after "orchids."',
          },
          2: {
            type: 'TRAP',
            why: 'The aside is a complete clause, which may suggest a semicolon, but "attracts carrion flies ..." after it has no subject.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Without a closing mark, "rotting meat attracts carrion flies" reads as if the meat, not the scent, attracts them.',
          },
        },
      },
      {
        id: 'q319',
        difficulty: 'HARD',
        passage:
          'Sculptor Tomás Ruiz grew up with just one sibling, an older sister who shared his love of carving. His ______ also became a sculptor, and the two now share a studio in an old textile warehouse in Valparaíso, Chile.',
        stem: STEM,
        choices: ['sister Lucía', 'sister, Lucía', 'sister Lucía,', 'sister, Lucía,'],
        correct: 3,
        explanation:
          'The first sentence says Ruiz has only one sibling, so "His sister" already identifies exactly who is meant. Her name therefore adds extra, nonessential information and is set off with a pair of commas: "sister, Lucía," is correct. "sister Lucía" with no commas treats the name as essential, which would suggest he has more than one sister. "sister, Lucía" opens the aside but never closes it before the verb "became." "sister Lucía," places a single comma between the subject and its verb.',
        hint: 'How many sisters does Ruiz have? Does "His sister" already tell you who she is?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Without commas, the name seems needed to pick out which sister, but the text says he has only one sibling.',
          },
          1: {
            type: 'CONCEPT',
            why: 'This opens the aside with a comma before "Lucía" but never closes it before the verb "became."',
          },
          2: {
            type: 'CONCEPT',
            why: 'A single comma after "Lucía" separates the subject "His sister Lucía" from its verb "became."',
          },
        },
      },
      {
        id: 'q320',
        difficulty: 'HARD',
        passage:
          'Spadefoot toads of the Sonoran Desert spend most of the year buried as much as a meter ______ only after heavy summer rains do they dig their way to the surface to breed in temporary pools that may last just a few days.',
        stem: STEM,
        choices: [
          'underground, only',
          'underground only',
          'underground; only',
          'underground, where only',
        ],
        correct: 2,
        explanation:
          'The second part, "only after heavy summer rains do they dig their way to the surface ...," is an independent clause with inverted word order: its subject "they" and verb "do dig" come after the opening phrase. Because both parts are independent clauses, they need a semicolon (or a period) between them: "underground; only" is correct. "underground, only" joins two independent clauses with a comma alone, a comma splice that is easy to miss because the second clause does not start with its subject. "underground only" is a run-on, and it also makes "only" seem to modify "underground." "underground, where only" turns the second part into a "where" clause that cannot use the inverted "do they dig."',
        hint: 'Does the part after the blank have its own subject and verb, even if they come later than usual?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The second part starts with "only after," so it looks like a phrase, but "do they dig" makes it a complete clause.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Without punctuation, the two clauses run together, and "a meter underground only" seems to describe the burrow.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A "where" clause cannot use question-style word order like "do they dig," so this version is ungrammatical.',
          },
        },
      },
      {
        id: 'q321',
        difficulty: 'HARD',
        passage:
          'Some fruits keep ripening after they are picked, but others do not. Fruits ______ continue to soften and sweeten for days on a kitchen counter, whereas grapes and cherries stop ripening the moment they leave the plant.',
        stem: STEM,
        choices: [
          'such as bananas and avocados',
          'such as bananas and avocados,',
          ', such as bananas and avocados,',
          ', such as bananas and avocados',
        ],
        correct: 0,
        explanation:
          'Without the "such as" phrase, the second sentence would say that fruits in general continue to ripen, which contradicts the first sentence and the mention of grapes and cherries. The phrase identifies which fruits are meant, so it is essential and takes no commas: "such as bananas and avocados" is correct. A pair of commas would mark the phrase as removable. A single comma before "such as" opens an aside that never closes. A single comma after "avocados" separates the subject from its verb "continue."',
        hint: 'Delete the "such as" phrase. Is the sentence still true?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'A comma after "avocados" separates the subject "Fruits such as bananas and avocados" from its verb "continue."',
          },
          2: {
            type: 'TRAP',
            why: 'Commas around "such as" phrases are common, but here removing the phrase would claim that all fruits keep ripening.',
          },
          3: {
            type: 'CONCEPT',
            why: 'This opens an aside before "such as" that never closes, and the phrase should not be set off at all.',
          },
        },
      },
    ],
    'form-structure-sense': [
      {
        id: 'q301',
        difficulty: 'EASY',
        passage:
          'Maple syrup and honey ______ both used as natural sweeteners, but they come from very different sources: one from the boiled sap of maple trees, the other from flower nectar that bees have processed.',
        stem: STEM,
        choices: ['is', 'was', 'are', 'has been'],
        correct: 2,
        explanation:
          'The subject "Maple syrup and honey" is two things joined by "and," which makes it plural, and the word "both" confirms it. A plural subject takes a plural verb, so "are" is correct; the present tense also matches "come." "is," "was," and "has been" are singular forms that would agree with only one of the two sweeteners.',
        hint: 'How many sweeteners are being described?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Is" is singular, but two things joined by "and" form a plural subject.',
          },
          1: {
            type: 'CONCEPT',
            why: '"Was" is singular and past tense; the subject is plural, and the rest of the sentence is in the present.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Has been" is singular, but "Maple syrup and honey" is a plural subject.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        passage:
          'Crows and ravens look so alike that many birdwatchers mix them up. ______ easiest to tell them apart in flight: a crow’s tail fans out evenly, while a raven’s tail ends in a wedge shape.',
        stem: STEM,
        choices: ['It’s', 'Its', 'Its’', 'Their'],
        correct: 0,
        explanation:
          'The blank needs a subject and verb: "It is easiest to tell them apart in flight." The contraction "It’s" stands for "It is," so it is correct. "Its" is the possessive form of "it," which cannot serve as a subject and verb. "Its’" is not a word. "Their" is a possessive pronoun and leaves the sentence without a verb ("Their easiest to tell ...").',
        hint: 'Try reading the blank as "It is." Does the sentence make sense?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: '"Its" shows possession, but this sentence needs "it is," which is spelled "it’s."',
          },
          2: {
            type: 'CONCEPT',
            why: '"Its’" is never correct; the possessive is "its," and the contraction for "it is" is "it’s."',
          },
          3: {
            type: 'CONCEPT',
            why: '"Their" is a possessive and gives the sentence no verb. You may be thinking of "they’re," which still would not fit.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'EASY',
        passage:
          'The Blue Ridge Hiking Club was founded by six friends in 1974. Last October, the club ______ its five hundredth trail-maintenance day with a picnic at the trailhead where its first project began.',
        stem: STEM,
        choices: ['celebrates', 'will celebrate', 'has celebrated', 'celebrated'],
        correct: 3,
        explanation:
          'The time marker "Last October" places the event at a specific time in the past, so the simple past "celebrated" is correct. "celebrates" is present tense and "will celebrate" is future tense. "has celebrated" is present perfect, which does not pair with a specific past time like "Last October."',
        hint: 'When did the celebration happen?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Celebrates" is present tense, but "Last October" is in the past.',
          },
          1: {
            type: 'CONCEPT',
            why: '"Will celebrate" points to the future, but the event happened last October.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Has celebrated" does not go with a specific past time like "Last October." Use the simple past.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'EASY',
        passage:
          'Each spring, hundreds of ______ gather along the shore of Lake Merritt in Oakland, California, to pull litter from the water and plant native grasses on the banks.',
        stem: STEM,
        choices: ['volunteer’s', 'volunteers’', 'volunteers', 'volunteers’s'],
        correct: 2,
        explanation:
          'The blank names the people who gather, and nothing after it belongs to them, so a plain plural noun is needed: "volunteers" is correct. "volunteer’s" and "volunteers’" are possessive forms, which would need a noun right after them, such as "volunteers’ gloves." "volunteers’s" is never correct.',
        hint: 'Does anything right after the blank belong to the volunteers?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'An apostrophe shows possession, but nothing after the blank belongs to the volunteers. You only need the plural.',
          },
          1: {
            type: 'CONCEPT',
            why: '"Volunteers’" is a plural possessive, which needs a noun after it. Here the word is simply the subject.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Volunteers’s" is not a correct form, and the sentence needs no possessive at all.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'EASY',
        passage:
          'Before the group set out, the park ranger warned the hikers about the last section of the Eagle Bluff trail. She described it as steep, narrow, and ______ and advised everyone to wear boots with good ankle support.',
        stem: STEM,
        choices: ['having many rocks', 'rocky', 'it was rocky', 'covered by rocks it was'],
        correct: 1,
        explanation:
          'The ranger describes the trail with a list of adjectives, "steep, narrow, and ______," so the last item should also be an adjective: "rocky" is correct. "having many rocks" is a participial phrase, and "it was rocky" and "covered by rocks it was" are clauses; none matches the form of the other two items.',
        hint: 'Look at the form of "steep" and "narrow."',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Having many rocks" is a phrase, but the list needs a single adjective like "steep" and "narrow."',
          },
          2: {
            type: 'CONCEPT',
            why: '"It was rocky" is a full clause, which breaks the list of adjectives.',
          },
          3: {
            type: 'CONCEPT',
            why: 'This scrambled clause neither reads naturally nor matches the adjectives "steep" and "narrow."',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        passage:
          'The Glenwood community pool opens at 6:00 a.m. on weekdays for lap swimmers. Either the two morning lifeguards or the pool ______ responsible for testing the water’s chlorine level before anyone is allowed in.',
        stem: STEM,
        choices: ['manager are', 'manager is', 'manager were', 'manager have been'],
        correct: 1,
        explanation:
          'When two subjects are joined by "either ... or," the verb agrees with the subject closer to it. Here the closer subject is "the pool manager," which is singular, so the singular "is" is correct; the present tense matches the daily routine described by "opens." "are," "were," and "have been" are plural, agreeing with "lifeguards," the farther subject.',
        hint: 'With "either ... or," look at the subject nearest the verb.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You matched the verb to "lifeguards," but with "either ... or," the verb agrees with the nearer subject, "manager."',
          },
          2: {
            type: 'METHOD',
            why: '"Were" is plural and past tense; the nearer subject "manager" is singular, and the routine is in the present.',
          },
          3: {
            type: 'METHOD',
            why: '"Have been" is plural. Under the "either ... or" rule, the singular "manager" controls the verb.',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'MEDIUM',
        passage:
          'The new Eastgate branch library has won praise for its sunlit reading rooms. The architect Noor Haddad, ______ firm designed the building, said she wanted visitors to feel as though they were reading in a forest clearing.',
        stem: STEM,
        choices: ['who’s', 'whom', 'who', 'whose'],
        correct: 3,
        explanation:
          'The firm belongs to the architect, so the blank needs the possessive relative pronoun "whose": "whose firm designed the building." "who’s" is a contraction of "who is" or "who has," which would make "who is firm designed the building," which makes no sense. "who" and "whom" are not possessive, so "who firm designed" and "whom firm designed" are ungrammatical.',
        hint: 'Does the blank show that the firm belongs to Haddad, or does it mean "who is"?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Who’s" means "who is" or "who has." The sentence needs the possessive "whose," which has no apostrophe.',
          },
          1: {
            type: 'CONCEPT',
            why: '"Whom" is an object pronoun, not a possessive, so "whom firm designed" does not work.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Who" is a subject pronoun and cannot show that the firm belongs to the architect.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'MEDIUM',
        passage:
          'Gardeners in Tucson, Arizona, can borrow seeds the same way they borrow books. For the past decade, the Hendricks family ______ a free seed library out of a converted bookshelf on their front porch, asking only that borrowers return some seeds from their harvest.',
        stem: STEM,
        choices: ['has run', 'ran', 'had run', 'runs'],
        correct: 0,
        explanation:
          '"For the past decade" describes an action that began in the past and continues to the present, which calls for the present perfect: "has run" is correct. "ran" is simple past and suggests the seed library has stopped. "had run" is past perfect, which would need a later past moment for reference. "runs" is simple present and cannot express the span of "the past decade."',
        hint: '"For the past decade" stretches from the past up to when?',
        traps: {
          1: {
            type: 'TRAP',
            why: '"Ran" sounds natural, but it suggests the seed library is over, while "For the past decade" reaches up to now.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Had run" would place the action before some other past event, but the span here ends in the present.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Runs" is simple present and does not show an action continuing over "the past decade."',
          },
        },
      },
      {
        id: 'q309',
        difficulty: 'MEDIUM',
        passage: 'While hiking a remote trail in an Oregon state forest last summer, ______',
        stem: STEM,
        choices: [
          'a rare salamander was photographed by a retired science teacher.',
          'the photograph of a rare salamander was taken by a retired science teacher.',
          'a retired science teacher photographed a rare salamander.',
          'a rare salamander caught the eye of a retired science teacher.',
        ],
        correct: 2,
        explanation:
          'The opening phrase "While hiking a remote trail" describes someone who was hiking, so the subject right after the comma must be that hiker: "a retired science teacher photographed a rare salamander." is correct. In the other choices, the subject after the comma is "a rare salamander" or "the photograph," which would mean the salamander or the photograph was hiking the trail.',
        hint: 'Who was hiking? That person should be the subject right after the comma.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The passive voice makes "a rare salamander" the subject, so the salamander becomes the hiker.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Here "the photograph" is the subject, so the sentence says a photograph was hiking the trail.',
          },
          3: {
            type: 'TRAP',
            why: 'This sounds lively, but the subject is "a rare salamander," so the salamander is the one hiking.',
          },
        },
      },
      {
        id: 'q310',
        difficulty: 'MEDIUM',
        passage:
          'At this year’s Riverbend Art Fair, painter Inês Ferreira won both the jury prize, chosen by a panel of five critics, and the ______ choice award, decided by the votes of more than 4,000 visitors.',
        stem: STEM,
        choices: ['peoples', 'people', 'people’s', 'peoples’'],
        correct: 2,
        explanation:
          'The award belongs to, or is chosen by, the people who visit, so a possessive is needed. "People" is already plural and does not end in "s," so its possessive adds an apostrophe and "s": "people’s" is correct. "peoples" and "peoples’" use "peoples," which means several distinct nations or groups, not the many visitors at a fair, and "peoples" also lacks an apostrophe. "people" shows no possession.',
        hint: 'Whose choice is it? "People" is already plural, so how does it become possessive?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Peoples" has no apostrophe, so it does not show that the choice belongs to the visitors.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Without an apostrophe and "s," "people" does not show possession of the choice.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Peoples’" refers to several nations or groups. The visitors are simply "people," whose possessive is "people’s."',
          },
        },
      },
      {
        id: 'q311',
        difficulty: 'MEDIUM',
        passage:
          'A climbing team on Denali turned back just 300 meters below the summit when a storm moved in sooner than forecast. According to their guide, if the team had left high camp a day earlier, its members ______ the summit before the weather turned.',
        stem: STEM,
        choices: [
          'would of reached',
          'would have reached',
          'would had reached',
          'will have reached',
        ],
        correct: 1,
        explanation:
          'The sentence describes an unreal past condition: the team did not leave a day earlier. The "if" clause uses "had left," and the result clause uses "would have" plus the past participle: "would have reached" is correct. "would of reached" spells out how "would’ve" sounds, but "of" is not a verb. "would had reached" pairs "would" with "had," which is not a standard verb form. "will have reached" is future perfect and treats the outcome as something still to come.',
        hint: 'The "if" clause uses "had left." What verb form belongs in the result clause?',
        traps: {
          0: {
            type: 'TRAP',
            why: '"Would of" copies how "would’ve" sounds aloud, but the correct written form is "would have."',
          },
          2: {
            type: 'CONCEPT',
            why: '"Had" belongs in the "if" clause. After "would," use the base form "have" plus the past participle.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Will have reached" speaks of the future, but this is an imagined past outcome that did not happen.',
          },
        },
      },
      {
        id: 'q312',
        difficulty: 'MEDIUM',
        passage:
          'The Whitcombe Foundation offers ten full scholarships each year to students planning to study environmental engineering. To qualify for one of the awards, ______',
        stem: STEM,
        choices: [
          'two essays and a letter of recommendation must be submitted by March 1.',
          'the foundation requires two essays and a letter of recommendation by March 1.',
          'the application must include two essays and a letter of recommendation by March 1.',
          'applicants must submit two essays and a letter of recommendation by March 1.',
        ],
        correct: 3,
        explanation:
          'The introductory phrase "To qualify for one of the awards" describes the people who are trying to qualify, so the subject right after the comma must be those people: "applicants must submit two essays and a letter of recommendation by March 1." is correct. The other choices make "two essays," "the foundation," or "the application" the subject, so the essays, the foundation itself, or a form would be the one trying to qualify for a scholarship.',
        hint: 'Who is trying to qualify? That should be the subject right after the comma.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The passive voice makes "two essays" the subject, so the essays seem to be qualifying for the award.',
          },
          1: {
            type: 'TRAP',
            why: 'The foundation is a natural subject, but it gives the awards; it is not the one trying to qualify for them.',
          },
          2: {
            type: 'CONCEPT',
            why: '"The application" is the subject here, so a document becomes the one qualifying for a scholarship.',
          },
        },
      },
      {
        id: 'q313',
        difficulty: 'MEDIUM',
        passage:
          'In a study of 120 office workers, participants wore heart monitors during a 30-minute lunchtime walk. The researchers found that walking through a tree-lined park lowered heart rate and reported stress more than ______ along a busy commercial street.',
        stem: STEM,
        choices: ['walking', 'to walk', 'they walked', 'when walking'],
        correct: 0,
        explanation:
          'The sentence compares two activities, and the first is the "-ing" phrase "walking through a tree-lined park." The second should have the same form: "walking along a busy commercial street." "walking" is correct. "to walk" switches to an infinitive. "they walked" is a clause, which compares an activity with an event. "when walking" compares the activity with a time.',
        hint: 'What is the first activity being compared? Give the second one the same form.',
        traps: {
          1: {
            type: 'CONCEPT',
            why: '"To walk" is an infinitive, but the first activity is the "-ing" form "walking," so the comparison is not parallel.',
          },
          2: {
            type: 'CONCEPT',
            why: '"They walked" is a full clause, while the first item is the phrase "walking through a tree-lined park."',
          },
          3: {
            type: 'CONCEPT',
            why: '"When walking" turns the second item into a time, so you would be comparing an activity with a moment.',
          },
        },
      },
      {
        id: 'q314',
        difficulty: 'HARD',
        passage:
          'Tangier Island in Chesapeake Bay has lost about two-thirds of its land since 1850. The slow rise of the bay’s water over the past century and the stronger, more frequent storms of the last two ______ many of the island’s families to move to the mainland.',
        stem: STEM,
        choices: [
          'decades has forced',
          'decades have forced',
          'decades is forcing',
          'decades forces',
        ],
        correct: 1,
        explanation:
          'The subject is compound: "The slow rise of the bay’s water over the past century" and "the stronger, more frequent storms of the last two decades," joined by "and." Even though the first part is headed by a singular noun ("rise"), two subjects joined by "and" make a plural subject, so the plural "have forced" is correct. "has forced," "is forcing," and "forces" are singular, which would fit only if "rise" were the whole subject.',
        hint: 'How many causes are named before the verb? Look for "and."',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You may have matched the verb to "rise," the head of the first part, but "and" joins two causes into a plural subject.',
          },
          2: {
            type: 'MISREAD',
            why: '"Is forcing" is singular; the subject includes both the rise of the water and the storms, joined by "and."',
          },
          3: {
            type: 'MISREAD',
            why: '"Forces" is singular and treats one part of the compound subject as if it were the whole subject.',
          },
        },
      },
      {
        id: 'q315',
        difficulty: 'HARD',
        passage:
          'In September 2013, at age sixty-four, Diana Nyad walked ashore in Key West, Florida, after nearly 53 hours in the water. By then she had ______ about 177 kilometers from Havana, Cuba, without the protection of a shark cage.',
        stem: STEM,
        choices: ['swam', 'swimmed', 'swum', 'swims'],
        correct: 2,
        explanation:
          'The helping verb "had" forms the past perfect and must be followed by a past participle. The past participle of "swim" is "swum," so "had swum" is correct. "swam" is the simple past form ("she swam"), which cannot follow "had." "swimmed" is not a standard form of the verb. "swims" is present tense and cannot follow "had" either.',
        hint: '"Had" needs the past participle. Compare "she swam yesterday" with "she had ______ before."',
        traps: {
          0: {
            type: 'TRAP',
            why: '"Swam" is the simple past and sounds right in casual speech, but after "had" you need the past participle, "swum."',
          },
          1: {
            type: 'CONCEPT',
            why: '"Swim" is irregular; "swimmed" is not a standard form.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Swims" is present tense and cannot follow the helping verb "had."',
          },
        },
      },
      {
        id: 'q316',
        difficulty: 'HARD',
        passage: 'Like many other woodpeckers, ______',
        stem: STEM,
        choices: [
          'the acorn woodpecker drills holes in tree trunks, but it uses them in an unusual way: as storage for thousands of acorns.',
          'the acorn woodpecker’s holes in tree trunks are used in an unusual way: as storage for thousands of acorns.',
          'holes drilled in tree trunks by the acorn woodpecker serve an unusual purpose: storing thousands of acorns.',
          'storing thousands of acorns in holes it drills in tree trunks is an unusual habit of the acorn woodpecker.',
        ],
        correct: 0,
        explanation:
          'The phrase "Like many other woodpeckers" must be followed by a woodpecker so that the comparison is logical. Only "the acorn woodpecker drills holes in tree trunks, but it uses them in an unusual way ..." does this. "the acorn woodpecker’s holes" makes "holes" the subject, so holes are compared with woodpeckers. "holes drilled in tree trunks" does the same. "storing thousands of acorns ..." compares woodpeckers with a habit.',
        hint: 'The sentence starts by naming woodpeckers. What must the subject after the comma be?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The acorn woodpecker is named, but as a possessive; the subject is "holes," so holes are compared with woodpeckers.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The subject here is "holes," which makes the sentence compare holes in trees with other woodpeckers.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The subject is "storing thousands of acorns," an activity, which cannot logically be like other woodpeckers.',
          },
        },
      },
      {
        id: 'q317',
        difficulty: 'HARD',
        passage:
          'In a speech to Congress in May 1961, President John F. Kennedy set an ambitious goal for the space program. He declared that the United States ______ a person on the Moon and return that person safely to Earth before the end of the decade, a goal achieved in July 1969.',
        stem: STEM,
        choices: ['will land', 'lands', 'has landed', 'would land'],
        correct: 3,
        explanation:
          'The main verb "declared" is in the past tense, and the declaration looks forward to a later event. When a past-tense reporting verb introduces a future action, the "future in the past" form "would" is used: "would land" is correct, and it pairs with "return" later in the sentence. "will land" keeps the speaker’s original future tense, which clashes with the past-tense "declared" in this reported statement. "lands" and "has landed" describe the landing as happening now or already done, which contradicts the plan for "before the end of the decade."',
        hint: 'The speech is reported in the past ("declared"). How do you express a future plan from a past point of view?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Kennedy spoke of the future, but in reported speech after the past-tense "declared," "will" shifts to "would."',
          },
          1: {
            type: 'CONCEPT',
            why: '"Lands" is present tense and presents the landing as happening now rather than as a goal.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Has landed" says the landing had already happened, but in 1961 it was still a goal.',
          },
        },
      },
      {
        id: 'q318',
        difficulty: 'HARD',
        passage:
          'The mill town of Easton, Pennsylvania, has changed dramatically since its factories closed. A number of the town’s oldest brick warehouses, some dating to the 1880s, ______ converted into apartments, artist studios, and a food hall over the past ten years.',
        stem: STEM,
        choices: ['has been', 'have been', 'is being', 'was'],
        correct: 1,
        explanation:
          'The phrase "A number of" means "several" or "many," so it makes the subject plural; the real subject is the warehouses. A plural subject takes a plural verb, and "over the past ten years" calls for the present perfect: "have been" is correct. "has been," "is being," and "was" are singular, treating "A number" as one thing. Compare "The number of warehouses has grown," where "The number" refers to a single quantity and is singular.',
        hint: '"A number of" and "The number of" behave differently. Which one means "many"?',
        traps: {
          0: {
            type: 'TRAP',
            why: '"Number" looks like a singular noun, but "A number of" means "many," so the subject is the plural warehouses.',
          },
          2: {
            type: 'TRAP',
            why: '"Is being" is singular and present progressive; the plural warehouses need "have been" for changes over ten years.',
          },
          3: {
            type: 'TRAP',
            why: '"Was" is singular and simple past; "A number of" warehouses is plural, and "over the past ten years" needs "have been."',
          },
        },
      },
      {
        id: 'q319',
        difficulty: 'HARD',
        passage:
          'Growing up in a fishing village on the coast of Maine, where the tide rose and fell more than three meters twice a day, ______',
        stem: STEM,
        choices: [
          'Ellen Ruiz’s fascination with tides began early and eventually led to a career in oceanography.',
          'tides fascinated Ellen Ruiz from an early age, eventually leading her to a career in oceanography.',
          'it was the tides that fascinated Ellen Ruiz and eventually led her to a career in oceanography.',
          'Ellen Ruiz became fascinated by tides early and eventually built a career in oceanography.',
        ],
        correct: 3,
        explanation:
          'The opening phrase "Growing up in a fishing village on the coast of Maine" describes a person who grew up there, so the subject after the comma must be that person: "Ellen Ruiz became fascinated by tides early ..." is correct. "Ellen Ruiz’s fascination" makes "fascination" the subject; the possessive "Ruiz’s" cannot be the word the phrase describes. "tides fascinated Ellen Ruiz" makes the tides the ones growing up. "it was the tides ..." makes the empty "it" the subject.',
        hint: 'Who grew up in the fishing village? Make sure that person, not something of theirs, comes right after the comma.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Ellen Ruiz is named first, but as a possessive. The subject is "fascination," and a fascination did not grow up in Maine.',
          },
          1: {
            type: 'CONCEPT',
            why: 'With "tides" as the subject, the sentence says the tides grew up in a fishing village.',
          },
          2: {
            type: 'TRAP',
            why: 'Ellen Ruiz is mentioned, but the subject after the comma is "it," which the opening phrase cannot describe.',
          },
        },
      },
      {
        id: 'q320',
        difficulty: 'HARD',
        passage:
          'The idea that birds descended from small, feathered dinosaurs, which many paleontologists dismissed for much of the twentieth century and which a series of fossil discoveries in China during the 1990s helped to confirm, ______ now accepted by nearly all researchers in the field.',
        stem: STEM,
        choices: ['is', 'being', 'which is', 'having been'],
        correct: 0,
        explanation:
          'The subject of the sentence is "The idea that birds descended from small, feathered dinosaurs," and the two "which" clauses only describe it. Their verbs ("dismissed," "helped") belong to those clauses, so the sentence still needs a main verb. "is," a singular present-tense verb, agrees with "idea" and fits "now," so it is correct. "being" and "having been" are not finite verbs and cannot serve as the main verb. "which is" adds a third describing clause, leaving the subject without a main verb.',
        hint: 'Strip away the "which" clauses. What does "The idea" still need?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: '"Being" is not a main verb, so the sentence would still have no verb for "The idea."',
          },
          2: {
            type: 'TRAP',
            why: 'After two "which" clauses, a third may sound natural, but then "The idea" never gets a main verb.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Having been" is a participle; the sentence needs a finite main verb like "is."',
          },
        },
      },
      {
        id: 'q321',
        difficulty: 'HARD',
        passage:
          'In a classroom experiment, college students watched a recorded lecture and took notes either by hand or on a laptop. A week later, students who had taken handwritten notes answered more conceptual questions correctly than ______',
        stem: STEM,
        choices: [
          'typing their notes.',
          'typed notes.',
          'students who had typed their notes.',
          'those of students who had typed their notes.',
        ],
        correct: 2,
        explanation:
          'The sentence compares one group of students with another, so the item after "than" must also be students: "students who had typed their notes." is correct, and its verb form "had typed" matches "had taken." "typing their notes." compares students with an activity. "typed notes." compares students with notes. "those of students who had typed their notes." compares students with something belonging to other students ("those of"), which has no clear meaning here.',
        hint: 'Who answered more questions correctly than whom? Make the comparison student to student.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Typing their notes" is an activity, so the sentence would compare students with an activity.',
          },
          1: {
            type: 'CONCEPT',
            why: '"Typed notes" are documents, so the sentence would compare students with notes.',
          },
          3: {
            type: 'TRAP',
            why: '"Those of" is useful when comparing possessions, but here people are compared with people, so "those of" adds a mismatch.',
          },
        },
      },
    ],
  },
};
