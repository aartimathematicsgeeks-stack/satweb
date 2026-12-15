import type { SatBank } from '../types';

const STEM =
  'Which choice completes the text so that it conforms to the conventions of Standard English?';

/** Extra standard-english-conventions items (part a). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'standard-english-conventions',
  items: {
    boundaries: [
      {
        id: 'q101',
        difficulty: 'EASY',
        passage:
          'Honeybee colonies regulate the temperature inside their hives with surprising precision. On hot afternoons, worker bees line up at the entrance and fan their wings to pull cool air ______ on cold nights, they cluster tightly around the developing young and shiver their flight muscles to produce heat.',
        stem: STEM,
        choices: ['inside,', 'inside', 'inside;', 'inside, then'],
        correct: 2,
        explanation:
          'Each side of the blank is an independent clause: "On hot afternoons, worker bees ... fan their wings to pull cool air inside" and "on cold nights, they cluster tightly around the developing young." A semicolon joins two independent clauses, so "inside;" is correct. "inside," joins the clauses with a comma alone, a comma splice. "inside" leaves no punctuation at all, a run-on sentence. "inside, then" still joins two clauses with only a comma, because "then" is an adverb, not a joining word like "and" or "but."',
        hint: 'Could the words before the blank stand alone as a sentence? Could the words after it?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Both sides of the blank are complete sentences, and a comma by itself cannot join two complete sentences.',
          },
          1: {
            type: 'CONCEPT',
            why: 'With no punctuation, the two complete sentences run together. They need a semicolon, a period, or a comma plus a word like "and."',
          },
          3: {
            type: 'CONCEPT',
            why: '"Then" feels like a joining word, but it is an adverb. A comma plus "then" is still a comma splice.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        passage:
          'The community garden on Alder Street donates most of its produce to three neighborhood food pantries. To keep fresh food coming from May through November, volunteers plant crops known for their long harvest ______ kale, Swiss chard, pole beans, and cherry tomatoes.',
        stem: STEM,
        choices: ['seasons;', 'seasons:', 'seasons', 'seasons, such as:'],
        correct: 1,
        explanation:
          'The words before the blank form a complete sentence ("volunteers plant crops known for their long harvest seasons"), and what follows is a list naming those crops. A colon after a complete sentence introduces a list, so "seasons:" is correct. "seasons;" is wrong because a semicolon must be followed by an independent clause, and a list of nouns is not one. "seasons" runs the list straight into the sentence with no signal. "seasons, such as:" places a colon after "such as," which leaves the words before the colon incomplete; "such as" should lead directly into its examples.',
        hint: 'What comes after the blank: a complete sentence, or a list? Which mark introduces a list after a complete sentence?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'You may treat a semicolon as a stronger comma. A semicolon needs a complete sentence after it, and a list of crops is not a sentence.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Without punctuation, the list collides with "seasons," as if the crops were a kind of season. The list needs a mark to introduce it.',
          },
          3: {
            type: 'METHOD',
            why: '"Such as" introduces examples on its own. A colon right after it breaks the phrase, since what comes before a colon must be complete.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        passage:
          'Jamal Okafor, a high school chemistry ______ spends his summers leading free hands-on science workshops at the public library in his hometown of Dayton, Ohio. Last year, more than four hundred children attended.',
        stem: STEM,
        choices: ['teacher,', 'teacher', 'teacher;', 'teacher:'],
        correct: 0,
        explanation:
          'The phrase "a high school chemistry teacher" renames Jamal Okafor and adds extra information. It opens with a comma after "Okafor," so it must close with a comma before the verb "spends": "teacher," is correct. "teacher" leaves the phrase unclosed. "teacher;" and "teacher:" both cut the subject "Jamal Okafor" off from its verb "spends," and neither mark can close a phrase that a comma opened.',
        hint: 'A phrase that renames someone and opens with a comma needs to be closed. With what?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'The descriptive phrase opened with a comma after "Okafor." Without a matching comma, it never closes before the verb "spends."',
          },
          2: {
            type: 'CONCEPT',
            why: 'A semicolon would need a complete sentence on each side, but "Jamal Okafor, a high school chemistry teacher" has no verb.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A colon here would split the subject from its verb "spends." A phrase opened by a comma closes with a comma.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'EASY',
        passage:
          'Many animals advertise their defenses instead of hiding them. The bright orange skin of the golden poison ______ predators that the animal carries a powerful toxin and is not worth attacking.',
        stem: STEM,
        choices: ['frog, warns', 'frog; warns', 'frog: warns', 'frog warns'],
        correct: 3,
        explanation:
          'The subject of the second sentence is "The bright orange skin of the golden poison frog," and its verb is "warns." No punctuation belongs between a subject and its verb, so "frog warns" is correct. The comma, the semicolon, and the colon in the other choices all split the subject from its verb. A semicolon would also require a complete sentence on each side, and a colon would require a complete sentence before it.',
        hint: 'Find the verb of the second sentence. What is its subject, and should anything separate them?',
        traps: {
          0: {
            type: 'METHOD',
            why: 'A long subject can make you want to pause before the verb, but a comma cannot separate a subject from its verb.',
          },
          1: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence on each side. "The bright orange skin of the golden poison frog" has no verb.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A colon must follow a complete sentence. Here it would cut the subject off from its verb "warns."',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'EASY',
        passage:
          'When Lyon, France, holds its Festival of Lights each ______ project moving images onto the facades of churches, museums, and government buildings, turning the old city into an enormous outdoor gallery for four nights.',
        stem: STEM,
        choices: [
          'December, artists',
          'December; artists',
          'December, and artists',
          'December. Artists',
        ],
        correct: 0,
        explanation:
          'The sentence opens with a dependent clause, "When Lyon, France, holds its Festival of Lights each December," which cannot stand alone. A comma separates an introductory dependent clause from the main clause, "artists project moving images ...," so "December, artists" is correct. "December. Artists" leaves the "When" clause stranded as a fragment, and "December; artists" does the same, since a semicolon needs a complete sentence on each side. "December, and artists" adds "and," which would join the "When" clause to the main clause as if both were equal, leaving the sentence without a main clause before "and."',
        hint: 'The sentence begins with "When." Can the words before the blank stand on their own?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence before it, but a clause beginning with "When" is dependent and cannot stand alone.',
          },
          2: {
            type: 'CONCEPT',
            why: '"And" joins two equal clauses. The "When" clause is dependent, so adding "and" leaves no main clause for it to attach to.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A period would make "When Lyon, France, holds its Festival of Lights each December" its own sentence, but it is only a fragment.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'EASY',
        passage:
          'Sea otters spend nearly their whole lives in the water, even sleeping while floating on their backs. Many otters wrap themselves in strands of giant kelp before they ______ kelp, which is anchored to the seafloor, keeps them from drifting away while they rest.',
        stem: STEM,
        choices: ['sleep, the', 'sleep the', 'sleep and, the', 'sleep, and the'],
        correct: 3,
        explanation:
          'Both "Many otters wrap themselves in strands of giant kelp before they sleep" and "the kelp ... keeps them from drifting away while they rest" are independent clauses. A comma followed by a coordinating conjunction such as "and" can join two independent clauses, so "sleep, and the" is correct. "sleep, the" is a comma splice. "sleep the" is a run-on with no punctuation at all. "sleep and, the" puts the comma after "and" instead of before it, so the comma no longer marks the break between the two clauses.',
        hint: 'There are two complete sentences here. When you join them with "and," where does the comma go?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Both sides of the blank are complete sentences, so a comma alone creates a comma splice.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Without any punctuation, two complete sentences run together, and "sleep the kelp" even reads as one confusing phrase.',
          },
          2: {
            type: 'METHOD',
            why: 'You may have put the comma where you would pause in speech. When "and" joins two sentences, the comma goes before "and."',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        passage:
          'Architect Lena Sorensen designed the library’s reading room to rely almost entirely on natural light. Its tall north-facing windows fill the tables with an even, glare-free glow on clear ______ on overcast winter afternoons, the room can grow dim enough that patrons reach for the desk lamps.',
        stem: STEM,
        choices: ['days, however,', 'days however,', 'days; however,', 'days, however;'],
        correct: 2,
        explanation:
          'The blank sits between two independent clauses: "Its tall north-facing windows fill the tables ... on clear days" and "on overcast winter afternoons, the room can grow dim." The contrast word "however" belongs to the second clause, which turns from bright days to dim ones. When "however" begins the second of two joined clauses, it takes a semicolon before it and a comma after it: "days; however," is correct. "days, however," joins the clauses with commas only, a comma splice. "days however," has no mark between the clauses at all. "days, however;" attaches "however" to the first clause, which agrees with the previous sentence rather than contrasting with it.',
        hint: 'Which clause does "however" really belong to: the one about clear days or the one about overcast afternoons?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"However" is not a joining word like "but." Commas around it leave two complete sentences joined by commas alone.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Nothing separates the two complete sentences before "however," so they run together.',
          },
          3: {
            type: 'TRAP',
            why: 'This joins the clauses legally but makes "however" modify the clause about clear days, which agrees with the sentence before it and contrasts with nothing.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'MEDIUM',
        passage:
          'A touring exhibition of contemporary quilts will travel to four cities next year: Paducah, ______ Lancaster, Pennsylvania; Houston, Texas; and Sisters, Oregon. Each stop will add a few quilts by local artists to the show.',
        stem: STEM,
        choices: ['Kentucky,', 'Kentucky', 'Kentucky:', 'Kentucky;'],
        correct: 3,
        explanation:
          'Each item in this list already contains a comma (city, state), so the items themselves must be separated by semicolons, as the rest of the list shows: "Lancaster, Pennsylvania; Houston, Texas; and Sisters, Oregon." The first item needs the same separator: "Kentucky;" is correct. "Kentucky," would make it impossible to tell where one place ends and the next begins and breaks the pattern of the list. "Kentucky" runs two items together. "Kentucky:" would announce a new list in the middle of the existing one.',
        hint: 'Look at how the other items in the list are separated from each other.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'Commas usually separate list items, but these items already contain commas, so the list switches to semicolons, as the later items show.',
          },
          1: {
            type: 'CONCEPT',
            why: 'With no mark at all, "Paducah, Kentucky" runs straight into "Lancaster," blurring two separate places.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A colon already introduced the list after "cities." A second colon inside the list would wrongly announce a new one.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'MEDIUM',
        passage:
          'Archivists restoring a 1962 concert recording from Accra, Ghana, could not identify several of the performers until they found an unexpected source. Veteran ______ now ninety-one years old, recognized his own solo within seconds and named every musician on the stage.',
        stem: STEM,
        choices: [
          'trumpeter, Kofi Mensah,',
          'trumpeter Kofi Mensah,',
          'trumpeter, Kofi Mensah',
          'trumpeter Kofi Mensah',
        ],
        correct: 1,
        explanation:
          'In "Veteran trumpeter Kofi Mensah," the words "Veteran trumpeter" work as a title in front of the name, like "Professor" or "Captain," so no comma separates them from the name; "Veteran trumpeter" cannot stand alone as the subject, so the name is not removable information. The phrase "now ninety-one years old" is extra information, so it must be set off by a pair of commas, the second of which already appears after "old." That means a comma is needed after "Mensah": "trumpeter Kofi Mensah," is correct. "trumpeter, Kofi Mensah," treats the name as removable extra information, splitting the title from the name it belongs to. "trumpeter, Kofi Mensah" does the same and also fails to open the phrase about his age. "trumpeter Kofi Mensah" leaves the age phrase with a closing comma but no opening one.',
        hint: 'Could "Veteran trumpeter" stand alone as the subject without the name? Then check the phrase that ends with "old,": where does it begin?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Commas around the name treat it as optional, but "Veteran trumpeter" is a title that leads straight into the name; it takes no comma.',
          },
          2: {
            type: 'CONCEPT',
            why: 'This sets off the essential name with a comma and leaves the phrase "now ninety-one years old" without the comma that should open it.',
          },
          3: {
            type: 'MISREAD',
            why: 'The name needs no commas, but the extra phrase about his age ends with a comma after "old," so it needs a comma to open it too.',
          },
        },
      },
      {
        id: 'q110',
        difficulty: 'MEDIUM',
        passage:
          'Sea stars have no fins or legs, yet they creep steadily across the seafloor. A sea star’s tube feet — hundreds of tiny, fluid-filled structures lining the underside of each ______ let the animal cling to wave-battered rocks and even pull apart the shells of mussels.',
        stem: STEM,
        choices: ['arm,', 'arm', 'arm —', 'arm;'],
        correct: 2,
        explanation:
          'Look at what follows the blank: "let the animal cling ...," a verb with no subject of its own. Its subject is "A sea star’s tube feet," and the phrase beginning with a dash after "feet" interrupts the subject and its verb, so the interruption must close with a matching dash after "arm." The choice that ends with a dash is correct. "arm," tries to close a dash interruption with a comma, which does not match. "arm;" separates the verb "let" from everything before it, and the words after a semicolon must form a complete sentence. "arm" never closes the interruption, so "each arm let" reads as if the arms were doing the letting.',
        hint: 'What is the subject of the verb "let"? Trace it back, and notice how the words between the subject and "let" begin.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'A comma before the verb may feel natural, but the interruption opened with a dash after "feet," so it has to close with one.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Without a closing mark, the interruption never ends, so "each arm let the animal cling" makes the arms the subject.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence after it, but "let the animal cling to wave-battered rocks" has no subject.',
          },
        },
      },
      {
        id: 'q111',
        difficulty: 'MEDIUM',
        passage:
          'Glassblower Inês Ferreira keeps one rule in her studio above all ______ no one opens the annealing oven before the glass inside has cooled overnight. Glass that cools too quickly develops hidden stresses and can crack days later.',
        stem: STEM,
        choices: ['others', 'others:', 'others, which is', 'others; that'],
        correct: 1,
        explanation:
          'The first part, "Glassblower Inês Ferreira keeps one rule in her studio above all others," is a complete sentence, and what follows spells out what that one rule is. A colon after a complete sentence introduces an explanation or elaboration, so "others:" is correct. "others" runs the rule into the sentence with no punctuation, a run-on. "others, which is" creates a garbled relative clause ("which is no one opens ..."). "others; that" leaves the words after the semicolon as a fragment, since "that no one opens the annealing oven" is not a complete sentence.',
        hint: 'The first clause promises "one rule." Which punctuation mark introduces what that rule is?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'With no punctuation, two complete sentences run together and the rule is never introduced.',
          },
          2: {
            type: 'TRAP',
            why: '"Which is" sounds like it introduces the rule, but "which is no one opens the oven" is not grammatical.',
          },
          3: {
            type: 'CONCEPT',
            why: 'After a semicolon you need a complete sentence. "That no one opens the annealing oven" is a fragment.',
          },
        },
      },
      {
        id: 'q112',
        difficulty: 'MEDIUM',
        passage:
          'Tunneled into a mountain on a remote Norwegian island, the Svalbard Global Seed Vault, which stores backup samples of seeds from gene banks around the ______ designed so that the surrounding permafrost would keep its contents frozen even if the vault’s cooling system failed.',
        stem: STEM,
        choices: ['world, was', 'world was', 'world; was', 'world, it was'],
        correct: 0,
        explanation:
          'The clause "which stores backup samples of seeds from gene banks around the world" is extra information about the vault. It opens with a comma after "Vault," so it must close with a comma before the main verb "was designed": "world, was" is correct. "world was" leaves the clause unclosed, so "was" seems to belong inside it. "world; was" separates the subject from its verb with a semicolon, and "was designed so that ..." cannot stand as a sentence. "world, it was" adds a second subject, "it," for a verb that already has one.',
        hint: 'Find the main subject and its main verb. The "which" clause between them opened with a comma.',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'The "which" clause opened with a comma after "Vault," so it needs a closing comma before the main verb "was."',
          },
          2: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence on each side; it would cut the subject "the Svalbard Global Seed Vault" off from its verb.',
          },
          3: {
            type: 'TRAP',
            why: 'Adding "it" feels like it clarifies the subject, but the sentence already has one, "the Svalbard Global Seed Vault." Now "was" has two subjects.',
          },
        },
      },
      {
        id: 'q113',
        difficulty: 'MEDIUM',
        passage:
          'To learn how monarch butterflies navigate during their autumn migration, a research team fitted forty of the insects with radio tags weighing less than a paper ______ reached the species’ wintering grounds in the mountain forests of central Mexico.',
        stem: STEM,
        choices: [
          'clip, twenty-six of them',
          'clip; twenty-six of which',
          'clip twenty-six of them',
          'clip, twenty-six of which',
        ],
        correct: 3,
        explanation:
          '"twenty-six of which reached the species’ wintering grounds" is a dependent clause: the relative pronoun "which" refers back to the tagged insects. A comma correctly attaches this dependent clause to the main clause, so "clip, twenty-six of which" is correct. "clip, twenty-six of them" turns the second part into an independent clause ("twenty-six of them reached ..."), creating a comma splice. "clip twenty-six of them" is a run-on with no punctuation. "clip; twenty-six of which" puts a semicolon before a dependent clause, which cannot stand on its own.',
        hint: 'Compare "of them" with "of which." Which one makes the second part a complete sentence on its own?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Twenty-six of them reached ..." is a complete sentence, so joining it to the first one with only a comma creates a comma splice.',
          },
          1: {
            type: 'CONCEPT',
            why: 'A semicolon needs complete sentences on both sides, but "twenty-six of which reached ..." is dependent and cannot stand alone.',
          },
          2: {
            type: 'CONCEPT',
            why: 'With no punctuation, the two complete sentences run together, and "paper clip twenty-six" reads as one phrase.',
          },
        },
      },
      {
        id: 'q114',
        difficulty: 'MEDIUM',
        passage:
          'In a two-year survey of urban parks, ecologist Dana Whitfield found ______ gray squirrels that are regularly fed by people bury fewer nuts in autumn than squirrels in parks where feeding is rare. She suspects that a reliable handout makes stored food less necessary.',
        stem: STEM,
        choices: ['that,', 'that', 'that;', 'that:'],
        correct: 1,
        explanation:
          'The clause "that gray squirrels that are regularly fed by people bury fewer nuts ..." is the object of the verb "found," telling what Whitfield found. Nothing should separate "that" from the rest of the clause it introduces, so "that" with no punctuation is correct. A comma after "that" interrupts the clause for no reason. A semicolon would require a complete sentence before it, but "ecologist Dana Whitfield found that" is incomplete. A colon also requires a complete sentence before it, and it would split "that" from the clause it begins.',
        hint: 'What did Whitfield find? Is there any break between "that" and the finding?',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You may pause after "that" when reading aloud, but "that" introduces the clause right after it, and no comma belongs there.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence before it. "Ecologist Dana Whitfield found that" leaves the finding unstated.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A colon must follow a complete sentence, and "found that" is not complete; "that" needs the clause after it.',
          },
        },
      },
      {
        id: 'q115',
        difficulty: 'MEDIUM',
        passage:
          'The Pacific island nation of Tuvalu faces a danger that few other countries ______ its highest natural point rises only about 4.6 meters above sea level, so even modest increases in sea level threaten its homes, farmland, and fresh water.',
        stem: STEM,
        choices: ['share, which is', 'share,', 'share:', 'share'],
        correct: 2,
        explanation:
          'The words before the blank are a complete sentence, "The Pacific island nation of Tuvalu faces a danger that few other countries share," and the next independent clause explains what that danger is. A colon can join two independent clauses when the second explains the first, so "share:" is correct. "share," is a comma splice. "share" is a run-on with no punctuation. "share, which is" creates an ungrammatical clause ("which is its highest natural point rises ...").',
        hint: 'Is the part after the blank a complete sentence? Does it explain something the first part sets up?',
        traps: {
          0: {
            type: 'TRAP',
            why: '"Which is" seems to lead into the explanation, but "which is its highest natural point rises" has two verbs tangled together.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Both sides of the blank are complete sentences, so a comma alone makes a comma splice.',
          },
          3: {
            type: 'CONCEPT',
            why: 'With no punctuation, two complete sentences run together, and "share its highest natural point" reads as one phrase.',
          },
        },
      },
      {
        id: 'q116',
        difficulty: 'HARD',
        passage:
          'Octopuses appear to sleep in two distinct stages, and during the more active stage their skin flickers through shifting colors and textures. The observation that this flickering resembles the displays octopuses produce while hunting or hiding, patterns normally tied to waking ______ led some biologists to wonder whether the animals replay daytime experiences as they sleep.',
        stem: STEM,
        choices: ['behavior,', 'behavior', 'behavior;', 'behavior —'],
        correct: 0,
        explanation:
          'The subject of the second sentence is "The observation that this flickering resembles the displays octopuses produce while hunting or hiding," and its verb is "led." Between them sits the phrase "patterns normally tied to waking behavior," which renames those displays. That phrase opens with a comma after "hiding," so it must close with a comma before "led": "behavior," is correct. Without the closing comma, the phrase never ends, and "waking behavior led" seems to have its own subject. A semicolon would cut the subject off from its verb. A dash cannot close a phrase that a comma opened.',
        hint: 'Find the main verb of the second sentence. The phrase just before it began with a comma after "hiding."',
        traps: {
          1: {
            type: 'METHOD',
            why: 'You may remember that no punctuation goes between a subject and verb, but here a comma is needed to close the phrase opened after "hiding."',
          },
          2: {
            type: 'CONCEPT',
            why: 'A semicolon needs a complete sentence on each side; "led some biologists to wonder ..." has no subject of its own.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A dash can close an interruption only if a dash opened it. This one opened with a comma after "hiding," so it closes with a comma.',
          },
        },
      },
      {
        id: 'q117',
        difficulty: 'HARD',
        passage:
          'Over eleven seasons, plant breeders at a research station in Kansas crossed hundreds of wheat varieties to develop a new line for small farms. The three traits that the breeders selected ______ drought tolerance, early ripening, and resistance to a fungal disease called stem rust.',
        stem: STEM,
        choices: ['for were:', 'for:', 'for were', 'for, were'],
        correct: 2,
        explanation:
          'The subject "The three traits that the breeders selected for" needs a verb, and "were" supplies it; the list after "were" completes the sentence by naming the traits. A colon must follow a complete independent clause, and "The three traits ... were" is not complete without the list, so no colon belongs after "were." "for were" is correct. "for were:" puts a colon between a verb and its complement. "for:" leaves the sentence with no main verb at all, so the words before the colon are a fragment. "for, were" places a comma between the subject and its verb.',
        hint: 'First make sure the sentence has a main verb. Then ask whether the words before any colon could stand alone as a sentence.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Colons often introduce lists, but only after a complete sentence. "The three traits ... were" needs the list to finish it.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Without "were," the sentence has no main verb; "that the breeders selected" belongs to the subject, so what precedes the colon is a fragment.',
          },
          3: {
            type: 'CONCEPT',
            why: 'After a long subject a comma feels like a pause, but no punctuation can separate a subject from its verb "were."',
          },
        },
      },
      {
        id: 'q118',
        difficulty: 'HARD',
        passage:
          'Hydrologist Mei Tanaka tested two samples of well water from the same village. The first sample showed no contamination at all. The second ______ contained lead at more than twice the level considered safe, which led Tanaka to suspect old pipes rather than the aquifer itself.',
        stem: STEM,
        choices: ['sample; however,', 'sample, however,', 'sample however', 'sample, however;'],
        correct: 1,
        explanation:
          'Here "however" interrupts a single clause, "The second sample ... contained lead," right between its subject and verb. An interrupting word inside one clause is set off by a pair of commas: "sample, however," is correct. "sample; however," treats "The second sample" as if it were a complete sentence, but it has no verb, so the semicolon creates a fragment. "sample however" fails to set off the interrupting word. "sample, however;" places a semicolon between the subject and its verb "contained."',
        hint: 'Before deciding on a semicolon, check: is "The second sample" a complete sentence by itself?',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You may have learned "semicolon before however," but that rule applies only when a complete sentence comes before it. "The second sample" has no verb.',
          },
          2: {
            type: 'CONCEPT',
            why: 'An interrupting word like "however" in the middle of a clause needs commas on both sides to set it off.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A semicolon after "however" would separate the subject "The second sample" from its verb "contained."',
          },
        },
      },
      {
        id: 'q119',
        difficulty: 'HARD',
        passage:
          'Biologists have long asked why periodical cicadas in some regions emerge from underground every 13 years while those in other regions emerge every 17 ______ One hypothesis holds that these prime-numbered cycles make it hard for predators with shorter population cycles to synchronize with the insects.',
        stem: STEM,
        choices: ['years?', 'years', 'years,', 'years.'],
        correct: 3,
        explanation:
          'The first sentence is a statement about what biologists have asked; the question itself is reported indirectly ("why periodical cicadas ... emerge every 17 years"). A sentence containing an indirect question is a statement, so it ends with a period: "years." is correct. "years?" would be right only for a direct question, such as "Why do cicadas emerge every 13 or 17 years?" "years" and "years," leave the sentence without an ending, running it into "One hypothesis holds ...," a run-on or comma splice.',
        hint: 'Is the first sentence itself asking a question, or is it telling you that biologists asked one?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The word "why" makes the sentence feel like a question, but it reports a question. The sentence itself is a statement.',
          },
          1: {
            type: 'CONCEPT',
            why: 'With no punctuation, the first sentence runs straight into "One hypothesis holds ...," a run-on.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Both the first sentence and "One hypothesis holds ..." are complete, so a comma between them is a comma splice.',
          },
        },
      },
      {
        id: 'q120',
        difficulty: 'HARD',
        passage:
          'The harbor festival’s final night — which drew, by the organizers’ count, nearly 40,000 people to the ______ ended with a drone show that traced the outline of the city’s first lighthouse in the sky above the water.',
        stem: STEM,
        choices: ['waterfront —', 'waterfront,', 'waterfront', 'waterfront;'],
        correct: 0,
        explanation:
          'The interruption "which drew, by the organizers’ count, nearly 40,000 people to the waterfront" separates the subject "The harbor festival’s final night" from its verb "ended." It opens with a dash, so it must close with a dash: the choice ending in a dash is correct. The commas around "by the organizers’ count" are a separate, smaller pair inside the interruption and are already complete. "waterfront," closes a dash interruption with a comma, a mismatch. "waterfront" never closes it, so "ended" seems to belong to the "which" clause. "waterfront;" splits the subject from its verb.',
        hint: 'How does the interruption after "final night" begin? The commas inside it form their own pair.',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'The commas inside the interruption may make a comma look right, but they form their own pair. The interruption opened with a dash.',
          },
          2: {
            type: 'CONCEPT',
            why: 'With nothing closing the interruption, "ended" seems to belong to the "which" clause, and the main subject never gets its verb.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A semicolon would separate the subject "The harbor festival’s final night" from its verb "ended."',
          },
        },
      },
      {
        id: 'q121',
        difficulty: 'HARD',
        passage:
          'Excavators at a Bronze Age settlement in Cyprus recovered 31 fragments of painted pottery. Of these, only the ______ bore traces of a rare red pigment, suggesting that the vessels kept there held something valued by the household.',
        stem: STEM,
        choices: [
          'shards, found inside the stone hearth,',
          'shards, found inside the stone hearth',
          'shards found inside the stone hearth',
          'shards found inside the stone hearth,',
        ],
        correct: 2,
        explanation:
          'The phrase "found inside the stone hearth" tells which shards bore the pigment; without it, "only the shards bore traces of a rare red pigment" would contradict the first sentence, since all 31 fragments are shards. Because the phrase is essential to the meaning, it is not set off with commas: "shards found inside the stone hearth" is correct. The pair of commas in "shards, found inside the stone hearth," marks the phrase as removable extra information, which it is not. The single comma after "shards" or after "hearth" separates the subject from part of itself or from its verb "bore."',
        hint: 'Try deleting "found inside the stone hearth." Does the sentence still say what the writer means?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Commas make the phrase optional, but without it "only the shards bore traces" makes no sense; it tells you which shards.',
          },
          1: {
            type: 'CONCEPT',
            why: 'A single comma after "shards" opens a phrase that never closes, and the phrase should not be set off at all.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A comma after "hearth" separates the whole subject, "only the shards found inside the stone hearth," from its verb "bore."',
          },
        },
      },
      {
        id: 'q122',
        difficulty: 'HARD',
        passage:
          'The combination of a winter with half the usual snowfall, a spring that arrived three weeks early, and a summer without a single significant ______ left the Carver Valley reservoir at its lowest level since its construction in 1962.',
        stem: STEM,
        choices: ['storm,', 'storm', 'storm;', 'storm —'],
        correct: 1,
        explanation:
          'Everything from "The combination" through "a summer without a single significant storm" is one long subject, a noun ("combination") followed by a list of three items. The verb is "left." No punctuation belongs between a subject and its verb, so "storm" is correct. The list items are already separated by commas, but the last item does not take a comma after it. "storm," and "storm;" both split the subject from its verb, and a semicolon would also require complete sentences on both sides. A single dash likewise separates subject and verb, and nothing earlier opened a dash.',
        hint: 'Where does the subject end? Find the main verb and ask whether anything should come right before it.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'The list uses commas, so one more may seem natural, but the comma after the final item would split the long subject from its verb "left."',
          },
          2: {
            type: 'CONCEPT',
            why: '"A summer without a single significant storm" reads like an ending, but the subject continues to its verb "left." A semicolon cannot go there.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A single dash would cut the subject off from its verb "left," and no earlier dash opened an interruption.',
          },
        },
      },
    ],
    'form-structure-sense': [
      {
        id: 'q101',
        difficulty: 'EASY',
        passage:
          'The museum’s paleontology hall reopened last month after a two-year renovation. The fossils in its newest display ______ from a single quarry in southwestern Wyoming, where fish, turtles, and palm fronds were buried in fine lake mud about 50 million years ago.',
        stem: STEM,
        choices: ['case comes', 'case is coming', 'case has come', 'case come'],
        correct: 3,
        explanation:
          'The subject of the verb is "The fossils," which is plural; "in its newest display case" is a prepositional phrase that describes them. A plural subject takes a plural verb, so "case come" is correct. "case comes," "case is coming," and "case has come" all use singular verbs, which would agree with "case," the nearest noun, rather than with the actual subject.',
        hint: 'What comes from the quarry: the case or the fossils?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You matched the verb to "case," the noun right before it. The subject is "fossils," which is plural.',
          },
          1: {
            type: 'MISREAD',
            why: '"Is" is singular, so it agrees with "case" rather than with the real subject, "fossils."',
          },
          2: {
            type: 'MISREAD',
            why: '"Has come" is singular. The prepositional phrase "in its newest display case" hides the plural subject "fossils."',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        passage:
          'The Riverside youth soccer league ordered its jerseys from a print shop down the street this year. All eighteen ______ new jerseys arrived on the morning of the opening game, each printed with the name of a local business that had sponsored the team.',
        stem: STEM,
        choices: ['players', 'player’s', 'players’', 'players’s'],
        correct: 2,
        explanation:
          'The jerseys belong to the eighteen players, so the blank needs a plural possessive. For a plural noun ending in "s," add only an apostrophe: "players’" is correct. "players" is plural but not possessive. "player’s" is singular possessive, which conflicts with "All eighteen." "players’s" adds an extra "s," which is not used for regular plural nouns.',
        hint: 'How many players own the jerseys? How do you show possession for a plural noun that already ends in "s"?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Players" is plural but does not show that the jerseys belong to them; you need a possessive form.',
          },
          1: {
            type: 'MISREAD',
            why: '"Player’s" means one player, but "All eighteen" tells you there are many owners.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A plural noun that ends in "s" takes only an apostrophe to show possession, not a second "s."',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        passage:
          'Each March, volunteers gather along Nebraska’s Platte River to count the sandhill cranes that stop there during migration. Because the birds spend the night standing in shallow water, the volunteers count ______ at dawn, as the flocks lift off toward nearby cornfields to feed.',
        stem: STEM,
        choices: ['it', 'them', 'itself', 'him'],
        correct: 1,
        explanation:
          'The pronoun refers to "the birds" (the sandhill cranes), which is plural, so the plural object pronoun "them" is correct. "it" and "itself" are singular and could refer only to something like the river, which the volunteers are not counting. "him" is singular and refers to a person.',
        hint: 'What are the volunteers counting? Is that one thing or many?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"It" is singular, but the volunteers are counting the birds, a plural group.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Itself" is singular and reflexive. It would only fit if the subject were counting itself.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Him" refers to one male person, but the pronoun stands for "the birds."',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'EASY',
        passage:
          'Construction crews working from the east and the west spent six years laying track across the American West. In May 1869, officials ______ a ceremonial golden spike at Promontory Summit, Utah, to mark the completion of the first transcontinental railroad in the United States.',
        stem: STEM,
        choices: ['drive', 'drove', 'will drive', 'have driven'],
        correct: 1,
        explanation:
          'The event happened at a specific time in the past, "In May 1869," so the simple past tense is needed: "drove" is correct. "drive" is present tense, and "will drive" is future tense; neither fits a completed event in 1869. "have driven" is present perfect, which connects a past action to the present and does not pair with a specific past date.',
        hint: 'Look for a time marker in the sentence. When did this action happen?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Drive" is present tense, but "In May 1869" places the action firmly in the past.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Will drive" is future tense, but the event happened in 1869.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Have driven" links the past to now and does not go with a specific past date like "May 1869." Use the simple past.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'EASY',
        passage:
          'A violin’s tone depends partly on the wood used to build it. Most makers carve the instrument’s top from spruce, a light and springy wood, while ______ back and sides are usually made of maple, which is denser and reflects sound back toward the top.',
        stem: STEM,
        choices: ['it’s', 'their', 'its', 'its’'],
        correct: 2,
        explanation:
          'The back and sides belong to the instrument, a singular noun, so the singular possessive pronoun "its" is correct. "it’s" is a contraction of "it is," which makes no sense here ("it is back and sides"). "their" is plural and would refer to the makers, not the violin. "its’" is not a word in Standard English.',
        hint: 'Whose back and sides are meant? Remember that possessive pronouns never use apostrophes.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"It’s" always means "it is" or "it has." The possessive pronoun has no apostrophe.',
          },
          1: {
            type: 'MISREAD',
            why: '"Their" points to a plural noun such as "makers," but the back and sides belong to the instrument.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Its’" is not a real form. The possessive of "it" is simply "its."',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'EASY',
        passage:
          'The Eastside Food Bank depends on about sixty weekend volunteers. A new volunteer’s tasks typically include sorting donated cans, stocking the pantry shelves, and ______ before the doors open at nine.',
        stem: STEM,
        choices: [
          'greeting visitors at the door',
          'to greet visitors at the door',
          'they greet visitors at the door',
          'visitors are greeted at the door',
        ],
        correct: 0,
        explanation:
          'Items in a list must share the same grammatical form. The first two tasks are "-ing" phrases, "sorting donated cans" and "stocking the pantry shelves," so the third should be one too: "greeting visitors at the door" is correct. "to greet visitors" switches to an infinitive. "they greet visitors" and "visitors are greeted" are full clauses, which break the pattern of the list.',
        hint: 'Look at the form of the first two items in the list.',
        traps: {
          1: {
            type: 'CONCEPT',
            why: '"To greet" is an infinitive, but the other tasks are "-ing" phrases, so the list is no longer parallel.',
          },
          2: {
            type: 'CONCEPT',
            why: '"They greet visitors" is a full clause with its own subject, which does not match "sorting" and "stocking."',
          },
          3: {
            type: 'CONCEPT',
            why: 'This switches to a passive clause; the list needs a third "-ing" phrase to match the first two.',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        passage:
          'A historical society in Maine recently digitized a trove of documents found in an attic trunk. The collection of letters written by the lighthouse keeper’s three daughters during the 1890s ______ a rare view of daily life on an isolated island station.',
        stem: STEM,
        choices: ['offer', 'offers', 'are offering', 'have offered'],
        correct: 1,
        explanation:
          'The subject is "The collection," which is singular. Everything between it and the blank ("of letters written by the lighthouse keeper’s three daughters during the 1890s") describes the collection. A singular subject takes a singular verb, so "offers" is correct. "offer," "are offering," and "have offered" are plural verbs that agree with "letters" or "daughters" instead of with "collection."',
        hint: 'Strip away the phrases that describe the subject. What is the one noun that offers a rare view?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You matched the verb to "letters" or "daughters," which are plural. The subject is "collection," a single thing.',
          },
          2: {
            type: 'MISREAD',
            why: '"Are offering" is plural, but the subject "collection" is singular; the plural nouns are inside a describing phrase.',
          },
          3: {
            type: 'MISREAD',
            why: '"Have offered" is plural, so it agrees with "daughters" rather than with the true subject, "collection."',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'MEDIUM',
        passage:
          'Two hikers stranded on a ridge in Montana’s Glacier National Park were reached on the third morning of their ordeal. By the time the rescue team arrived, freezing rain and high winds ______ across the ridge for nearly two days, and the hikers had used the last of their stove fuel.',
        stem: STEM,
        choices: ['had been raging', 'raged', 'have been raging', 'will have raged'],
        correct: 0,
        explanation:
          'The storm was going on before and up to a past moment, the team’s arrival. An action that continued up to a point in the past calls for the past perfect progressive: "had been raging" is correct, and it matches "had used" later in the sentence. "raged" is simple past and loses the sense of something ongoing before another past event, which "By the time" requires. "have been raging" is present perfect, which connects to the present, not to a past arrival. "will have raged" is future.',
        hint: '"By the time the rescue team arrived" sets a past moment. Was the storm happening before that moment?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The simple past sounds fine, but "By the time" needs a form that shows the storm was ongoing before the arrival, like "had used."',
          },
          2: {
            type: 'CONCEPT',
            why: '"Have been raging" connects an action to the present, but this story is fixed in the past, at the team’s arrival.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Will have raged" is future, but the arrival and the storm both happened in the past.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'MEDIUM',
        passage:
          'Having spent three winters surveying the shifting ice caves beneath an Icelandic glacier, ______',
        stem: STEM,
        choices: [
          'the glaciologist’s new map shows every passage in detail.',
          'a detailed map of the caves was published by glaciologist Petra Lund.',
          'the caves have now been mapped in detail by glaciologist Petra Lund.',
          'glaciologist Petra Lund has published a detailed map of the caves.',
        ],
        correct: 3,
        explanation:
          'The opening phrase "Having spent three winters surveying the shifting ice caves" describes a person who did the surveying. A modifier like this must be followed immediately by the noun it describes, so the subject of the main clause has to be the surveyor: "glaciologist Petra Lund has published a detailed map of the caves." is correct. In the other choices, the phrase is followed by "the glaciologist’s new map," "a detailed map," or "the caves," which would mean that a map or the caves spent three winters surveying.',
        hint: 'Who spent three winters surveying? Make sure that person comes right after the comma.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The glaciologist is mentioned, but as a possessive; the subject is "map," so the map seems to have spent three winters surveying.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The passive voice makes "a detailed map" the subject, so the opening phrase describes the map instead of Petra Lund.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Here "the caves" follows the comma, so the sentence says the caves spent three winters surveying themselves.',
          },
        },
      },
      {
        id: 'q110',
        difficulty: 'MEDIUM',
        passage:
          'The Harbor City Youth Orchestra has performed at the state capitol every spring since 1987. This year, the orchestra will open the program with a piece written by one of ______ own violinists, a sixteen-year-old who began composing at age ten.',
        stem: STEM,
        choices: ['its', 'it’s', 'their', 'they’re'],
        correct: 0,
        explanation:
          'The pronoun refers to "the orchestra," which is a single group and therefore takes the singular possessive "its": "one of its own violinists" is correct. "their" is plural; although an orchestra has many members, the noun "orchestra" is singular, and the sentence already treats it as singular ("the orchestra will open"). "it’s" means "it is," and "they’re" means "they are," neither of which works before "own violinists."',
        hint: 'What noun does the pronoun refer to, and is that noun singular or plural?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: '"It’s" is a contraction for "it is." "One of it is own violinists" does not make sense.',
          },
          2: {
            type: 'TRAP',
            why: 'An orchestra has many players, but "orchestra" itself is a singular noun, so it takes "its."',
          },
          3: {
            type: 'CONCEPT',
            why: '"They’re" means "they are," which cannot go before "own violinists," and the antecedent is singular anyway.',
          },
        },
      },
      {
        id: 'q111',
        difficulty: 'MEDIUM',
        passage:
          'A new pedestrian bridge swayed so noticeably on its opening day that officials closed it within hours. In their report, engineers concluded that if the designers ______ how hundreds of people walking in step would shake the deck, the problem could have been avoided.',
        stem: STEM,
        choices: ['considered', 'have considered', 'would consider', 'had considered'],
        correct: 3,
        explanation:
          'The sentence imagines a past that did not happen: the designers did not consider the effect, and the result clause is "the problem could have been avoided." A condition contrary to past fact uses the past perfect in the "if" clause, so "had considered" is correct. "considered" is the form for an unreal present condition ("if they considered it now ..."), which does not pair with "could have been avoided." "would consider" belongs in a result clause, not an "if" clause. "have considered" is present perfect and treats the condition as possibly true now.',
        hint: 'The result clause uses "could have been." What form goes in the matching "if" clause about the past?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The simple past fits unreal present conditions. For a past condition paired with "could have been avoided," you need "had considered."',
          },
          1: {
            type: 'CONCEPT',
            why: '"Have considered" connects to the present, but the designers’ choice was a finished past action that did not happen.',
          },
          2: {
            type: 'METHOD',
            why: '"Would" belongs in the result clause, not the "if" clause. The result clause here already has "could have."',
          },
        },
      },
      {
        id: 'q112',
        difficulty: 'MEDIUM',
        passage:
          'The Westbrook Public Library’s renovation added a reading garden, a recording studio, and a much larger space for young readers. The ______ section now holds more than 12,000 picture books and hosts story time three mornings a week.',
        stem: STEM,
        choices: ['children’s', 'childrens’', 'childrens', 'childs’'],
        correct: 0,
        explanation:
          'The section belongs to children, so a possessive is needed. "Children" is already plural and does not end in "s," so its possessive is formed by adding an apostrophe and "s": "children’s" is correct. "childrens’" and "childrens" add an "s" to a word that is already plural, creating a word that does not exist. "childs’" builds a plural that does not exist either; the plural of "child" is "children."',
        hint: 'What is the plural of "child"? Does it already end in "s"?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'You may have applied the rule "plural ends in s, so add an apostrophe," but "children" is already plural and does not end in "s."',
          },
          2: {
            type: 'CONCEPT',
            why: '"Childrens" is not a word, and without an apostrophe it does not show that the section is for the children.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Childs" is not the plural of "child." The plural is "children," and its possessive is "children’s."',
          },
        },
      },
      {
        id: 'q113',
        difficulty: 'MEDIUM',
        passage:
          '*Thermus aquaticus*, a bacterium first isolated from a hot spring in Yellowstone National Park in the 1960s, ______ an enzyme that stays stable at temperatures near boiling. That enzyme later became essential to the polymerase chain reaction, a widely used technique for copying DNA.',
        stem: STEM,
        choices: ['producing', 'which produces', 'having produced', 'produces'],
        correct: 3,
        explanation:
          'The subject of the first sentence is "*Thermus aquaticus*," and the phrase between the commas only describes it. The sentence still needs a main verb, and "produces," a finite present-tense verb, supplies it while agreeing with the singular subject. "producing" and "having produced" are not finite verbs, so they cannot serve as the main verb. "which produces" turns the rest into a relative clause, leaving the subject without any main verb.',
        hint: 'After the description between the commas, has the subject received its main verb yet?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Producing" cannot serve as a main verb, so the first sentence would be a fragment.',
          },
          1: {
            type: 'TRAP',
            why: '"Which produces" contains a verb, but it creates another describing clause, so "*Thermus aquaticus*" still has no main verb.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Having produced" is a participle, not a main verb, so the sentence remains incomplete.',
          },
        },
      },
      {
        id: 'q114',
        difficulty: 'MEDIUM',
        passage:
          'A study of delivery drivers in three cities found that paper maps and phone apps train attention in different ways. According to the researchers, reading a route on a paper map requires the driver to build a mental picture of the city, which is a different task from ______ turn-by-turn spoken directions.',
        stem: STEM,
        choices: ['to follow', 'when you follow', 'following', 'the following of'],
        correct: 2,
        explanation:
          'The sentence compares two activities: "reading a route on a paper map" and the activity after "from." Compared items should share the same form, and "from" also needs a noun or "-ing" form as its object. "following" matches "reading" and fits after "from," so it is correct. "to follow" is an infinitive, which does not match "reading" and cannot follow "from." "when you follow" is a clause, which shifts the comparison to a time. "the following of" is wordy and awkward, and it does not parallel "reading."',
        hint: 'What activity is the second one being compared with? Match its form.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"From to follow" is ungrammatical, and the infinitive does not match the "-ing" form "reading."',
          },
          1: {
            type: 'CONCEPT',
            why: 'A clause with "when you" compares a task with a time, which breaks the parallel comparison with "reading."',
          },
          3: {
            type: 'TRAP',
            why: '"The following of" is a clumsy noun phrase that does not match the simple "-ing" form of "reading a route."',
          },
        },
      },
      {
        id: 'q115',
        difficulty: 'MEDIUM',
        passage:
          'In Amara Osei’s novel *The Salt Road*, the narrator returns to her grandmother’s village after twenty years abroad. On her first morning back, she walks the dusty path to the old well, ______ that the baobab tree she climbed as a child has been cut down, and sits on its stump until noon.',
        stem: STEM,
        choices: ['discovered', 'discovers', 'had discovered', 'would discover'],
        correct: 1,
        explanation:
          'The passage narrates the novel in the present tense ("returns," "walks," "sits"), and the blank is the middle verb in the series "walks ..., ______ ..., and sits." To keep the tense consistent and the series parallel, the verb must also be present: "discovers" is correct. "discovered" and "had discovered" shift into the past in the middle of present-tense actions. "would discover" makes the discovery sound hypothetical or habitual, which clashes with the definite actions on either side.',
        hint: 'Look at the tense of the verbs on either side of the blank.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Discovered" is past tense, but the other actions in the same series, "walks" and "sits," are in the present.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Had discovered" places the discovery before the walk, but she discovers it during the walk, and the narration is in the present.',
          },
          3: {
            type: 'TRAP',
            why: '"Would discover" can sound literary, but it makes the action hypothetical and breaks the present-tense series.',
          },
        },
      },
      {
        id: 'q116',
        difficulty: 'HARD',
        passage:
          'When carpenters began restoring a nineteenth-century farmhouse outside Lancaster, they expected to find only crumbling lath behind the walls. Hidden behind the plaster of the farmhouse’s north ______ a bundle of letters tied with ribbon and a child’s leather shoe, worn through at the toe.',
        stem: STEM,
        choices: ['wall was', 'wall is', 'wall were', 'wall has been'],
        correct: 2,
        explanation:
          'This sentence is inverted: the verb comes before its subject. Rearranged, it reads "A bundle of letters ... and a child’s leather shoe ... were hidden behind the plaster." The subject is two things joined by "and," which makes it plural, so the plural verb "were" is correct. "was" and "has been" are singular, agreeing only with the nearest noun "wall" or with "a bundle" alone. "is" is singular and also shifts into the present, though the discovery is told in the past.',
        hint: 'Turn the sentence around so the subject comes first. How many things were hidden?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You matched the verb to "wall" or to "a bundle" alone. The subject comes after the verb: a bundle AND a shoe, which is plural.',
          },
          1: {
            type: 'CONCEPT',
            why: '"Is" is singular and present tense, but the subject is a compound (bundle and shoe), and the story is told in the past.',
          },
          3: {
            type: 'MISREAD',
            why: '"Has been" is singular. In an inverted sentence, look after the verb for the subject: two items joined by "and."',
          },
        },
      },
      {
        id: 'q117',
        difficulty: 'HARD',
        passage:
          'In 2019, an observatory camera recorded a flash of light lasting less than a second near the edge of a distant galaxy. At first, neither the lead astronomer nor her two graduate ______ able to explain it; only months later did a second detection suggest that the flash came from a star being torn apart.',
        stem: STEM,
        choices: ['students was', 'students were', 'students has been', 'students is'],
        correct: 1,
        explanation:
          'When two subjects are joined by "neither ... nor," the verb agrees with the subject closer to it. The closer subject is "her two graduate students," which is plural, so the plural "were" is correct; the past tense also fits "In 2019" and "At first." "was" and "has been" are singular, agreeing with "the lead astronomer," the farther subject. "is" is singular and also wrongly shifts to the present tense.',
        hint: 'With "neither ... nor," which of the two subjects controls the verb?',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You may have matched the verb to "the lead astronomer," but with "neither ... nor" the verb agrees with the nearer subject, "students."',
          },
          2: {
            type: 'METHOD',
            why: '"Has been" is singular and present perfect. The nearer subject "students" is plural, and the event is set in the past.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Is" fails twice: it is singular, though the nearer subject is plural, and it is present tense in a past narrative.',
          },
        },
      },
      {
        id: 'q118',
        difficulty: 'HARD',
        passage:
          'Songbirds that migrate at night are nearly impossible to follow by sight. Tracking the movements of thousands of these birds across two continents ______ a network of more than a thousand radio receivers, many of them mounted on towers and rooftops by volunteers.',
        stem: STEM,
        choices: ['require', 'are requiring', 'requires', 'have required'],
        correct: 2,
        explanation:
          'The subject is the gerund phrase "Tracking the movements of thousands of these birds across two continents." A gerund phrase names a single activity and takes a singular verb, no matter how many plural nouns appear inside it. "requires" is correct. "require," "are requiring," and "have required" are plural and agree with "movements," "birds," or "continents," which are only parts of the phrase.',
        hint: 'What is the subject: the birds, or the activity of tracking them?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You matched the verb to "birds" or "continents." The subject is the activity "Tracking ...," which is singular.',
          },
          1: {
            type: 'MISREAD',
            why: '"Are requiring" is plural. A gerund phrase is singular even when it contains plural nouns like "movements" and "birds."',
          },
          3: {
            type: 'MISREAD',
            why: '"Have required" is plural, agreeing with a plural noun inside the phrase rather than with the singular activity "Tracking."',
          },
        },
      },
      {
        id: 'q119',
        difficulty: 'HARD',
        passage:
          'A pioneer of electronic music who worked at the BBC Radiophonic Workshop in the 1960s, ______ by recording single notes, altering their speed, and splicing hundreds of short pieces of magnetic tape together by hand.',
        stem: STEM,
        choices: [
          'Delia Derbyshire created the 1963 arrangement of the *Doctor Who* theme',
          'Delia Derbyshire’s 1963 arrangement of the *Doctor Who* theme was created',
          'the 1963 arrangement of the *Doctor Who* theme was created by Delia Derbyshire',
          'it was Delia Derbyshire who created the 1963 arrangement of the *Doctor Who* theme',
        ],
        correct: 0,
        explanation:
          'The opening phrase, "A pioneer of electronic music who worked at the BBC Radiophonic Workshop in the 1960s," describes a person, so the subject right after the comma must be that person: "Delia Derbyshire created the 1963 arrangement of the *Doctor Who* theme" is correct. In "Delia Derbyshire’s 1963 arrangement ... was created," the subject is "arrangement," and the possessive "Derbyshire’s" cannot be modified by the phrase. In the passive version, "the 1963 arrangement" is the subject, making the arrangement the pioneer. "it was Delia Derbyshire who ..." puts the empty pronoun "it" in the subject position.',
        hint: 'The opening phrase describes a person. What noun must come right after the comma?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Derbyshire’s name comes first, but as a possessive. The subject is "arrangement," so the arrangement becomes the pioneer.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The passive voice makes "the 1963 arrangement" the subject, so the opening phrase now describes a piece of music, not a person.',
          },
          3: {
            type: 'TRAP',
            why: 'Derbyshire is named early, but the grammatical subject after the comma is "it," which the opening phrase cannot describe.',
          },
        },
      },
      {
        id: 'q120',
        difficulty: 'HARD',
        passage:
          'Hummingbirds burn energy faster than almost any other animal, so a long, cold night can be dangerous. To survive, many hummingbird species enter a state called torpor after dark, sharply lowering ______ body temperature and heart rate until morning.',
        stem: STEM,
        choices: ['its', 'it’s', 'they’re', 'their'],
        correct: 3,
        explanation:
          'The pronoun refers to "many hummingbird species." The word "species" is spelled the same in the singular and plural, but "many" shows that it is plural here, so the plural possessive "their" is correct. "its" would require a single species. "it’s" means "it is," and "they’re" means "they are," neither of which can come before "body temperature."',
        hint: '"Species" can be singular or plural. Which does the word "many" tell you it is here?',
        traps: {
          0: {
            type: 'TRAP',
            why: '"Species" looks singular because it does not change form, but "many hummingbird species" is plural and needs "their."',
          },
          1: {
            type: 'CONCEPT',
            why: '"It’s" means "it is." "Lowering it is body temperature" does not make sense, and the antecedent is plural.',
          },
          2: {
            type: 'CONCEPT',
            why: '"They’re" means "they are." You need the possessive form, "their," before "body temperature."',
          },
        },
      },
      {
        id: 'q121',
        difficulty: 'HARD',
        passage:
          'The kākāpō, a flightless parrot found only in New Zealand, came close to extinction in the twentieth century. Since 1995, when only 51 of the birds were known to exist, the population ______ to more than 200, thanks to an intensive program of predator-free island sanctuaries and supplemental feeding.',
        stem: STEM,
        choices: ['grew', 'had grown', 'has grown', 'grows'],
        correct: 2,
        explanation:
          'The phrase "Since 1995" describes a change that began in the past and continues up to the present. That situation calls for the present perfect tense: "has grown" is correct. "grew" is simple past, which presents the growth as finished and cut off from the present, clashing with "Since." "had grown" is past perfect, which would need a later past moment to measure against, and the passage has none. "grows" is simple present, which does not show change over a period of time.',
        hint: '"Since 1995" stretches from the past to when? Which tense covers that span?',
        traps: {
          0: {
            type: 'TRAP',
            why: '"Grew" sounds natural in speech, but "Since 1995" marks a span that reaches the present, which calls for "has grown."',
          },
          1: {
            type: 'CONCEPT',
            why: '"Had grown" places the growth before some other past event, but the span here runs from 1995 to now.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Grows" is simple present and cannot show growth that has happened over a span beginning in 1995.',
          },
        },
      },
      {
        id: 'q122',
        difficulty: 'HARD',
        passage:
          'Most new comets are now discovered by automated sky surveys rather than by individuals peering through backyard telescopes. Even so, the number of amateur astronomers who report possible comet sightings to professional observatories each ______ steadily over the past decade, helped by inexpensive digital cameras.',
        stem: STEM,
        choices: ['year have grown', 'year has grown', 'year are growing', 'year grow'],
        correct: 1,
        explanation:
          'The subject is "the number," which is singular; "of amateur astronomers who report possible comet sightings to professional observatories each year" describes it. A singular subject takes a singular verb, and "over the past decade" describes change up to the present, so the present perfect "has grown" is correct. "have grown," "are growing," and "grow" are plural, agreeing with "astronomers" or "observatories" instead of with "number."',
        hint: 'What grew: the astronomers, or their number? "The number of" and "a number of" behave differently.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You matched the verb to "astronomers." The subject is "the number," a single quantity, which takes "has."',
          },
          2: {
            type: 'MISREAD',
            why: '"Are growing" is plural, agreeing with "astronomers" or "observatories." "The number" is singular.',
          },
          3: {
            type: 'MISREAD',
            why: '"Grow" is plural and does not show change "over the past decade." The singular "number" needs "has grown."',
          },
        },
      },
    ],
  },
};
