/**
 * Reading and Writing · Standard English Conventions.
 * ORIGINAL practice content written for SATGenius in the style of the digital SAT.
 */
import type { SatDomain } from './types';

const STEM =
  'Which choice completes the text so that it conforms to the conventions of Standard English?';

export const RW_CONVENTIONS: SatDomain = {
  slug: 'standard-english-conventions',
  title: 'Standard English Conventions',
  description:
    'Edit sentences so they follow the rules of Standard English: punctuate sentence boundaries correctly and choose verb, noun, and pronoun forms that agree and make sense.',
  skills: [
    // ─────────────────────────────────────────────────────────────────────────
    {
      slug: 'boundaries',
      title: 'Boundaries',
      description:
        'Punctuate where clauses and phrases begin and end: comma splices, run-ons, fragments, semicolons, colons, dashes, nonessential elements, lists, appositives, and quotations.',
      lesson: {
        title: 'Boundaries: Where Sentences Start, Stop, and Pause',
        summary:
          'Boundary questions ask which punctuation mark (or none) belongs at a specific spot. Once you can spot an independent clause, almost every one of these questions becomes a quick check.',
        objectives: [
          'Tell an independent clause from a dependent clause or phrase.',
          'Join or separate independent clauses with a period, semicolon, or comma plus a FANBOYS conjunction.',
          'Use colons and dashes correctly, and set off nonessential elements with matching punctuation.',
          'Avoid unnecessary punctuation, especially between a subject and its verb.',
        ],
        minutes: 12,
        intro:
          'On the SAT, Boundaries questions look like tiny edits: the four answers contain the same words and differ only in a comma, a semicolon, a colon, a dash, or a period. They are some of the most learnable points on the test, because the rules are few and they never change. The whole game is one question: **is there a complete sentence (an independent clause) on each side of the blank?**',
        testTip:
          'Expect several Boundaries questions in each Reading and Writing module. Read the whole sentence, not just the words near the blank, and mark where each clause begins and ends before you look at the choices. If two choices are punctuation marks that do the same job (say, a period and a semicolon between two full sentences), neither can be the unique answer, so look elsewhere.',
        concept: {
          heading: 'The punctuation toolkit',
          paragraphs: [
            'An **independent clause** has a subject and a finite verb and can stand alone: *The comet returned.* A **dependent clause** starts with a word like *because*, *although*, *which*, or *when* and cannot stand alone: *although the comet returned*. A **phrase** lacks a subject–verb pair: *after seventy-six years*.',
            'Two independent clauses can be joined by a period, a semicolon, or a comma **plus** a FANBOYS conjunction (*for, and, nor, but, or, yet, so*). A comma alone between them is a **comma splice**; nothing at all is a **run-on**. Words such as *however*, *therefore*, and *moreover* are not FANBOYS, so they need a semicolon or period before them.',
            'A **colon** must follow a complete independent clause, and what comes after it explains, lists, or illustrates what came before. A single **dash** can do the same job. A **pair** of commas, dashes, or parentheses surrounds a nonessential element (extra information that could be removed), and the two marks must match.',
            'Some places get **no punctuation**: between a subject and its verb, between a verb and its object, before a list that follows *such as* or *including*, and around an essential (restrictive) name like *the novelist Toni Morrison*.',
          ],
          table: {
            headers: ['Mark', 'What must come before', 'What can come after', 'Example'],
            rows: [
              [
                'Period / semicolon',
                'Independent clause',
                'Independent clause',
                'The tide rose; the boats floated free.',
              ],
              [
                'Comma + FANBOYS',
                'Independent clause',
                'Independent clause',
                'The tide rose, and the boats floated free.',
              ],
              [
                'Colon',
                'Independent clause',
                'Explanation, list, or example',
                'She packed three tools: a compass, a map, and a knife.',
              ],
              [
                'Single dash',
                'Independent clause',
                'Explanation or emphasis',
                'The answer was simple – wait.',
              ],
              [
                'Pair of commas / dashes',
                'Opens a nonessential element',
                'Must close with the same mark',
                'Lima, the capital, is coastal.',
              ],
              ['No punctuation', 'Subject', 'Its verb', 'The list of rules is short.'],
            ],
          },
          tip: 'Test a colon or semicolon by covering everything after it. If what remains is not a complete sentence, the mark is wrong.',
        },
        example: {
          title: 'Worked example',
          problem:
            'The violinist practiced the passage for weeks______ she still played it slowly at the first rehearsal.\nOptions: "weeks, she" / "weeks she" / "weeks, but she" / "weeks: but she"',
          steps: [
            'Find the clauses. "The violinist practiced the passage for weeks" is independent. "she still played it slowly at the first rehearsal" is also independent.',
            'Two independent clauses need a period, a semicolon, or a comma plus a FANBOYS word.',
            '"weeks, she" uses only a comma: a comma splice. "weeks she" uses nothing: a run-on.',
            '"weeks: but she" puts a colon before a conjunction; a colon should introduce an explanation, not a contrast joined by "but."',
            '"weeks, but she" joins the clauses with a comma plus the FANBOYS word "but."',
          ],
          answer: 'weeks, but she',
        },
        reveal: {
          prompt:
            'Which version is correct? (1) "The museum’s most popular exhibit, is a dinosaur skeleton." (2) "The museum’s most popular exhibit is a dinosaur skeleton."',
          reveal:
            'Version (2). "The museum’s most popular exhibit" is the subject and "is" is its verb. Never put a single comma between a subject and its verb, no matter how long the subject is.',
        },
        warning:
          'Long subjects tempt you to "take a breath" with a comma before the verb. Punctuation follows grammar, not breathing: if the words before the blank are the subject and the word after it is the verb, the blank gets no punctuation.',
        recap: [
          'Find every independent clause before you choose punctuation.',
          'Join two independent clauses with a period, a semicolon, or a comma + FANBOYS, never a comma alone.',
          'A colon or single dash needs a complete clause before it.',
          'Nonessential elements are wrapped in matching marks: two commas or two dashes.',
          'No punctuation between subject and verb, or after "such as" and "including."',
        ],
        remember:
          'Clause, clause? Period, semicolon, or comma + FANBOYS. Subject, verb? Nothing in between.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          passage:
            'Physicist and chemist Marie Curie was the first person to win Nobel Prizes in two different sciences. She received the physics prize, which she shared with Pierre Curie and Henri Becquerel, in 1903______ received the chemistry prize, on her own, in 1911.',
          stem: STEM,
          choices: ['1903, she', '1903 she', '1903; she', '1903 and, she'],
          correct: 2,
          explanation:
            'The text contains two independent clauses: "She received the physics prize ... in 1903" and "she received the chemistry prize, on her own, in 1911." A semicolon can join two independent clauses, so "1903; she" is correct. "1903, she" joins them with a comma alone, creating a comma splice. "1903 she" uses no punctuation at all, creating a run-on sentence. "1903 and, she" places the comma after the conjunction instead of before it, which is not how a comma and "and" join two clauses.',
          hint: 'Is there a complete sentence on each side of the blank? If so, what punctuation can join two complete sentences?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'Both sides of the blank are complete sentences. A comma alone cannot join them; that creates a comma splice.',
            },
            1: {
              type: 'CONCEPT',
              why: 'With no punctuation, two complete sentences run together into a run-on. They need a semicolon, a period, or a comma plus "and."',
            },
            3: {
              type: 'METHOD',
              why: 'You may have placed the comma where you would pause. When a comma and "and" join two sentences, the comma goes before "and."',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          passage:
            'Found in the Andes Mountains of South America, the sword-billed hummingbird is the only bird whose bill is longer than its body, not counting the tail. This extraordinarily long ______ the bird to drink nectar from flowers with deep, tubular petals that other hummingbirds cannot reach.',
          stem: STEM,
          choices: ['bill allows', 'bill, allows', 'bill; allows', 'bill: allows'],
          correct: 0,
          explanation:
            '"This extraordinarily long bill" is the subject of the sentence, and "allows" is its verb. Standard English does not separate a subject from its verb with any punctuation, so "bill allows" is correct. "bill, allows" inserts an unnecessary comma between subject and verb. "bill; allows" and "bill: allows" are also wrong: a semicolon would need an independent clause on each side, and a colon would need a complete clause before it, but "This extraordinarily long bill" is not a complete clause.',
          hint: 'Identify the subject and the verb of the second sentence. Does anything belong between them?',
          traps: {
            1: {
              type: 'METHOD',
              why: 'The subject is long, so a pause feels natural, but punctuation follows grammar: nothing goes between a subject and its verb.',
            },
            2: {
              type: 'CONCEPT',
              why: 'A semicolon needs a complete sentence on each side, and "This extraordinarily long bill" is only a subject.',
            },
            3: {
              type: 'CONCEPT',
              why: 'A colon must follow a complete sentence. "This extraordinarily long bill" has no verb yet, so a colon cannot follow it.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          passage:
            'Zora Neale Hurston is best known for her 1937 novel *Their Eyes Were Watching God*, but her career was remarkably broad. Over several decades she worked as a novelist, a playwright, a ______ an anthropologist who collected stories and songs in Florida, Jamaica, and Haiti.',
          stem: STEM,
          choices: ['folklorist and,', 'folklorist, and', 'folklorist; and', 'folklorist, and,'],
          correct: 1,
          explanation:
            'The sentence lists four roles: "a novelist, a playwright, a folklorist, and an anthropologist." Items in a series of three or more are separated by commas, with the comma placed before the final "and," so "folklorist, and" is correct. "folklorist and," puts the comma after "and," which breaks up the final item for no reason. "folklorist, and," adds a second, unnecessary comma after "and." "folklorist; and" uses a semicolon, which is only used between list items when the items themselves contain commas, and these do not.',
          hint: 'This is a list. Look at how the earlier items are separated, and think about where the comma goes relative to "and."',
          traps: {
            0: {
              type: 'METHOD',
              why: 'Putting the comma after "and" follows where you might pause, but in a list the comma goes before the final "and."',
            },
            2: {
              type: 'CONCEPT',
              why: 'Semicolons separate list items only when the items already contain commas. These roles do not, so commas are enough.',
            },
            3: {
              type: 'CONCEPT',
              why: 'The comma before "and" is right, but the extra comma after "and" splits the last item from the conjunction for no reason.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          passage:
            'Painter Frida Kahlo was born in, spent much of her life in, and died in the same house in Coyoacán, a neighborhood of Mexico City. That house, La Casa ______ is now a museum that displays her paintings, her clothing, and many of her personal belongings.',
          stem: STEM,
          choices: ['Azul', 'Azul;', 'Azul:', 'Azul,'],
          correct: 3,
          explanation:
            '"La Casa Azul" is a nonessential appositive that renames "That house." It opens with a comma after "house," so it must close with a matching comma before the verb "is": "That house, La Casa Azul, is now a museum." "Azul" leaves the appositive unclosed. "Azul;" and "Azul:" both fail because "That house, La Casa Azul" is not an independent clause, so neither a semicolon nor a colon can follow it, and both would also separate the subject "That house" from its verb "is."',
          hint: 'A comma comes right after "That house." What does that opening comma require later in the sentence?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'The comma after "That house" opens the appositive "La Casa Azul," so a matching comma must close it before "is."',
            },
            1: {
              type: 'CONCEPT',
              why: 'A semicolon needs a complete sentence before it, and it would cut the subject "That house" off from its verb "is."',
            },
            2: {
              type: 'CONCEPT',
              why: 'A colon must follow a complete sentence, and "That house, La Casa Azul" is only a subject waiting for its verb.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'EASY',
          passage:
            'Plants in the driest parts of the Sahara have adapted to extreme conditions. Because some areas of the desert can go years without significant rainfall, many seeds lie dormant for long periods. When a rare storm finally soaks the ______ sprout, bloom, and produce new seeds within a few weeks.',
          stem: STEM,
          choices: ['ground, they', 'ground. They', 'ground; they', 'ground: they'],
          correct: 0,
          explanation:
            '"When a rare storm finally soaks the ground" is a dependent clause: the word "When" means it cannot stand alone. A dependent clause at the start of a sentence is joined to the main clause with a comma, so "ground, they" is correct. "ground. They" turns the dependent clause into a sentence fragment. "ground; they" also fails because a semicolon needs an independent clause on both sides. "ground: they" fails because a colon must follow a complete independent clause.',
          hint: 'Look at the first word of the last sentence. Can the words before the blank stand alone as a sentence?',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'This misses the word "When" at the start. A "When" clause cannot stand alone, so a period leaves it as a fragment.',
            },
            2: {
              type: 'CONCEPT',
              why: 'A semicolon needs a complete sentence on both sides, but the part before the blank is a dependent "When" clause.',
            },
            3: {
              type: 'CONCEPT',
              why: 'A colon must follow a complete sentence. "When a rare storm finally soaks the ground" cannot stand on its own.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          passage:
            'The Rosetta Stone, found by French soldiers in Egypt in 1799, carries the same decree written in three ______ Egyptian hieroglyphs, Demotic script, and ancient Greek. Because scholars could already read the Greek, the stone gave them a key for deciphering the hieroglyphs.',
          stem: STEM,
          choices: ['scripts;', 'scripts', 'scripts:', 'scripts, that are:'],
          correct: 2,
          explanation:
            '"The Rosetta Stone ... carries the same decree written in three scripts" is a complete independent clause, and what follows is a list that names those three scripts. A colon is used after an independent clause to introduce a list or explanation, so "scripts:" is correct. "scripts;" is wrong because a semicolon needs an independent clause after it, and the list is not a clause. "scripts" runs the list into the sentence with no punctuation, blurring where the description ends. "scripts, that are:" places a colon after the verb "are," which is not a complete clause, so the colon is not allowed there.',
          hint: 'The words after the blank identify the "three" things just mentioned. Which mark introduces such a list after a complete sentence?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'A semicolon needs a complete sentence after it. "Egyptian hieroglyphs, Demotic script, and ancient Greek" is a list, not a clause.',
            },
            1: {
              type: 'CONCEPT',
              why: 'Leaving out punctuation runs the list into the sentence. After a complete clause, a colon is what introduces a list.',
            },
            3: {
              type: 'CONCEPT',
              why: 'A colon must come after a complete clause, and "scripts, that are" is not one; the colon cuts the verb "are" off from what follows.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          passage:
            'Visible from space, the Great Barrier ______ stretches for more than 2,000 kilometers along the northeastern coast of Australia, is the largest coral reef system in the world. It is made up of thousands of individual reefs and hundreds of islands.',
          stem: STEM,
          choices: ['Reef which', 'Reef, which', 'Reef; which', 'Reef – which'],
          correct: 1,
          explanation:
            'The clause "which stretches for more than 2,000 kilometers along the northeastern coast of Australia" is nonessential: it adds information about the reef but could be removed. It already ends with a comma before "is," so it must begin with a matching comma: "Reef, which." "Reef which" leaves the element without an opening comma. "Reef – which" opens with a dash but closes with a comma, and paired marks must match. "Reef; which" is wrong because a semicolon cannot separate a subject ("the Great Barrier Reef") from the rest of its own clause.',
          hint: 'Find where the extra information about the reef ends. What mark closes it, and what must open it?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'Look ahead: a comma after "Australia" closes the "which" clause, so it needs a matching comma to open it after "Reef."',
            },
            2: {
              type: 'CONCEPT',
              why: 'A semicolon separates complete sentences. Here it would split the subject "the Great Barrier Reef" from the rest of its own clause.',
            },
            3: {
              type: 'CONCEPT',
              why: 'A nonessential element must open and close with the same mark. This one closes with a comma, so it cannot open with a dash.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          passage:
            'On December 17, 1903, near Kitty Hawk, North Carolina, Orville Wright piloted the first powered airplane flight. That historic flight lasted only twelve ______ it proved that a heavier-than-air machine could be flown under its own power and controlled by a pilot.',
          stem: STEM,
          choices: [
            'seconds, however,',
            'seconds however,',
            'seconds, however',
            'seconds; however,',
          ],
          correct: 3,
          explanation:
            'There are two independent clauses: "That historic flight lasted only twelve seconds" and "it proved that a heavier-than-air machine could be flown...." "However" is a conjunctive adverb, not a coordinating conjunction, so it cannot join two clauses with only a comma. The standard pattern is a semicolon before "however" and a comma after it: "seconds; however,." "seconds, however," and "seconds, however" both create comma splices. "seconds however," has no punctuation at all between the clauses, creating a run-on.',
          hint: 'Words like "however" and "therefore" are not "and" or "but." What do they need in front of them when they start a new clause?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'Commas around "however" look like a neat interrupter, but "however" cannot join two complete sentences; this is a comma splice.',
            },
            1: {
              type: 'CONCEPT',
              why: 'Nothing separates the two complete sentences before "however," so this is a run-on. A semicolon must come first.',
            },
            2: {
              type: 'CONCEPT',
              why: '"However" is not like "but": a comma before it cannot join two sentences, so this is a comma splice.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          passage:
            'In her own lifetime, Clara Schumann was famous mainly as a concert pianist – she gave public performances for roughly sixty ______ for much of the twentieth century, her own compositions, including a piano concerto and a piano trio, were rarely played.',
          stem: STEM,
          choices: ['years – yet', 'years, yet', 'years; yet', 'years yet'],
          correct: 0,
          explanation:
            'The words "she gave public performances for roughly sixty years" are an interruption that begins with a dash after "pianist." A nonessential element that opens with a dash must close with a dash, so "years – yet" is correct, and the sentence then continues with "yet for much of the twentieth century...." "years, yet" and "years; yet" close the interruption with a comma or semicolon, which does not match the opening dash. "years yet" never closes the interruption at all.',
          hint: 'Look earlier in the sentence. What mark opened the extra information that ends at the blank?',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'A comma plus "yet" can join two clauses, but you missed the dash after "pianist" that opened this interruption; it must close with a dash.',
            },
            2: {
              type: 'CONCEPT',
              why: 'The interruption opened with a dash, so it must close with a dash. A semicolon does not match and cannot close it.',
            },
            3: {
              type: 'CONCEPT',
              why: 'Something must close the interruption that began with a dash after "pianist." With no mark, the sentence runs together.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'MEDIUM',
          passage:
            'In a 1974 commencement address at the California Institute of Technology, physicist Richard Feynman urged graduates to practice scientific integrity. He told ______ first principle is that you must not fool yourself – and you are the easiest person to fool.”',
          stem: STEM,
          choices: ['them that, “the', 'them that: “the', 'them that “the', 'them that; “the'],
          correct: 2,
          explanation:
            'When a quotation is blended into a sentence with "that," it works as part of the sentence’s grammar, so no punctuation goes between "that" and the quotation: "He told them that “the first principle is....”" "them that, “the" adds an unnecessary comma. "them that: “the" is wrong because a colon must follow a complete independent clause, and "He told them that" is not complete. "them that; “the" is wrong because a semicolon needs an independent clause on each side.',
          hint: 'Read the sentence aloud without the quotation marks. Would you put any punctuation after "that"?',
          traps: {
            0: {
              type: 'METHOD',
              why: 'Quotations often follow a comma after "said," but when a quote is blended in with "that," it is part of the sentence and needs no comma.',
            },
            1: {
              type: 'CONCEPT',
              why: 'A colon must follow a complete sentence, and "He told them that" is not one; "that" needs the quoted words to finish it.',
            },
            3: {
              type: 'CONCEPT',
              why: 'A semicolon needs a complete sentence on each side, but "He told them that" cannot stand alone.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'MEDIUM',
          passage:
            'First published in 1958, *Things Fall Apart* has been translated into more than fifty languages. Its author, the Nigerian ______ went on to publish four more novels as well as many essays, including a famous critique of Joseph Conrad’s *Heart of Darkness*.',
          stem: STEM,
          choices: [
            'novelist, Chinua Achebe',
            'novelist Chinua Achebe,',
            'novelist, Chinua Achebe,',
            'novelist Chinua Achebe',
          ],
          correct: 1,
          explanation:
            'Two rules work together here. First, "the Nigerian novelist Chinua Achebe" is a nonessential appositive renaming "Its author." It opens with a comma after "author," so it must close with a comma before the verb "went." Second, inside that appositive, the name "Chinua Achebe" is essential to the title "novelist" (it tells which novelist), so no comma goes between "novelist" and the name. Only "novelist Chinua Achebe," satisfies both rules. "novelist Chinua Achebe" never closes the appositive. "novelist, Chinua Achebe" and "novelist, Chinua Achebe," wrongly separate the title from the name it identifies.',
          hint: 'Ask two questions: does the phrase that starts after "Its author," need to be closed off, and does a title like "the novelist" need a comma before the name it introduces?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'The name tells which novelist, so no comma goes before it, and this version also never closes the appositive before "went."',
            },
            2: {
              type: 'TRAP',
              why: 'The matching commas look tidy, but "Chinua Achebe" identifies which novelist, so it is essential and takes no comma before it.',
            },
            3: {
              type: 'MISREAD',
              why: 'You may have missed the comma after "Its author." That opening comma means the appositive must close with a comma before "went."',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          passage:
            'Measured from sea level, Mount Everest, which rises about 8,849 meters, is the tallest mountain on Earth. Geologists point out, though, that the title depends on how height is defined. Everest is the highest peak above sea ______ Mauna Kea in Hawaii is taller when it is measured from its base on the ocean floor.',
          stem: STEM,
          choices: ['level. Although', 'level; although', 'level: although', 'level, although'],
          correct: 3,
          explanation:
            '"although Mauna Kea in Hawaii is taller when it is measured from its base on the ocean floor" is a dependent clause, because "although" is a subordinating conjunction. A dependent clause that follows the main clause is attached with a comma, so "level, although" is correct. "level. Although" turns the dependent clause into a fragment. "level; although" is wrong because a semicolon needs an independent clause after it. "level: although" is wrong because the "although" clause adds a contrast rather than explaining the first clause, and it cannot stand on its own after a colon.',
          hint: 'Check the word that begins the second part. Could that part stand alone as a complete sentence?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: '"Although" makes the clause dependent, so starting a new sentence with it leaves a fragment.',
            },
            1: {
              type: 'CONCEPT',
              why: 'A semicolon needs a complete sentence after it, but a clause starting with "although" cannot stand alone.',
            },
            2: {
              type: 'CONCEPT',
              why: 'A colon should introduce an explanation of what came before, and the "although" clause is a dependent contrast, not an explanation.',
            },
          },
        },
        {
          id: 'q13',
          difficulty: 'HARD',
          passage:
            'After a decade of building large outdoor sculptures from salvaged steel, artist Teresa Valdés organized a traveling exhibition of her work. The show opened in Santa Fe, New Mexico; moved to Tulsa, ______ Omaha, Nebraska, where it closed after drawing record crowds.',
          stem: STEM,
          choices: [
            'Oklahoma; and ended in',
            'Oklahoma, and ended in',
            'Oklahoma: and ended in',
            'Oklahoma and ended in',
          ],
          correct: 0,
          explanation:
            'The sentence lists three actions whose items contain internal commas ("Santa Fe, New Mexico," "Tulsa, Oklahoma," "Omaha, Nebraska"). When list items already contain commas, the items are separated by semicolons, and the sentence has already used a semicolon after the first item ("New Mexico;"). The second item must be separated from the third the same way: "Oklahoma; and ended in." "Oklahoma, and ended in" switches to a comma, which makes it unclear where one item ends and the next begins. "Oklahoma: and ended in" uses a colon, which does not separate list items. "Oklahoma and ended in" leaves out the separator entirely.',
          hint: 'Notice the punctuation already used between the first and second items of this list. Why was it chosen there?',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'This misses the semicolon already used after "New Mexico." Since the items contain commas, every item must be separated by a semicolon.',
            },
            2: {
              type: 'CONCEPT',
              why: 'A colon introduces an explanation or list; it does not separate one list item from the next.',
            },
            3: {
              type: 'CONCEPT',
              why: 'Leaving out the separator breaks the pattern set by "New Mexico;" and blurs where the second item ends.',
            },
          },
        },
        {
          id: 'q14',
          difficulty: 'HARD',
          passage:
            'Tardigrades, microscopic animals sometimes called water bears, can survive extreme dehydration, freezing, and doses of radiation that would kill most other animals. Researchers studying one species, *Ramazzottius varieornatus*, have identified part of the explanation for its toughness______ protein, dubbed Dsup, that binds to the animal’s DNA and appears to protect it from radiation damage.',
          stem: STEM,
          choices: ['toughness; a', 'toughness. A', 'toughness: a', 'toughness a'],
          correct: 2,
          explanation:
            'The words before the blank form a complete independent clause ("Researchers ... have identified part of the explanation for its toughness"), and the words after it, "a protein, dubbed Dsup, that binds to the animal’s DNA...," are a noun phrase that specifies what that explanation is. A colon is used after an independent clause to introduce an explanation, so "toughness: a" is correct. "toughness; a" fails because a semicolon needs an independent clause after it, and the noun phrase has no main verb ("binds" belongs to the clause "that binds"). "toughness. A" leaves that noun phrase as a sentence fragment. "toughness a" runs the phrase into the clause with no punctuation.',
          hint: 'Does the part after the blank have its own main verb, or is it a noun phrase that names something mentioned before the blank?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'A semicolon needs a complete sentence after it. "A protein ... that binds" has no main verb, since "binds" belongs to the "that" clause.',
            },
            1: {
              type: 'MISREAD',
              why: 'You may have read "binds" as the main verb, but it belongs to the "that" clause. Standing alone, "A protein ..." is a fragment.',
            },
            3: {
              type: 'CONCEPT',
              why: 'With no punctuation, the noun phrase runs into the clause. After a complete sentence, a colon introduces what the explanation is.',
            },
          },
        },
        {
          id: 'q15',
          difficulty: 'HARD',
          passage:
            'For decades, doctors believed that stomach ulcers were caused mainly by stress, spicy food, and excess acid. The discovery that the bacterium *Helicobacter pylori*, rather than any of these factors, causes most stomach ______ Australian researchers Barry Marshall and Robin Warren the 2005 Nobel Prize in Physiology or Medicine.',
          stem: STEM,
          choices: ['ulcers, earned', 'ulcers earned', 'ulcers; earned', 'ulcers – earned'],
          correct: 1,
          explanation:
            'The long subject of the second sentence is "The discovery that the bacterium *Helicobacter pylori*, rather than any of these factors, causes most stomach ulcers," and its verb is "earned." No punctuation belongs between a subject and its verb, however long the subject is, so "ulcers earned" is correct. The pair of commas around "rather than any of these factors" is already complete, so the comma in "ulcers, earned" is not closing anything; it simply separates subject from verb. "ulcers; earned" and "ulcers – earned" also split the subject from its verb, and the semicolon would require independent clauses on both sides.',
          hint: 'Find the main verb of the second sentence and trace back to its subject. Where does the subject end?',
          traps: {
            0: {
              type: 'METHOD',
              why: 'After a long subject a comma feels like a breath, and it can look like it closes the earlier pair, but that pair is complete; nothing goes before "earned."',
            },
            2: {
              type: 'CONCEPT',
              why: 'A semicolon needs a complete sentence on each side; here it would cut the long subject off from its verb "earned."',
            },
            3: {
              type: 'CONCEPT',
              why: 'A single dash here would separate the subject from its verb "earned," and no dash opened earlier for it to close.',
            },
          },
        },
        {
          id: 'q16',
          difficulty: 'HARD',
          passage:
            'Ada Lovelace’s notes on Charles Babbage’s proposed Analytical Engine – published in 1843 as an appendix to her English translation of an article by the Italian engineer Luigi ______ include what many historians consider the first published computer program, a method for calculating a sequence known as the Bernoulli numbers.',
          stem: STEM,
          choices: ['Menabrea,', 'Menabrea;', 'Menabrea', 'Menabrea –'],
          correct: 3,
          explanation:
            'The interruption "published in 1843 as an appendix to her English translation of an article by the Italian engineer Luigi Menabrea" begins with a dash after "Analytical Engine," so it must end with a matching dash before the verb "include": "Menabrea –." "Menabrea," closes the interruption with a comma, which does not match the opening dash. "Menabrea;" uses a semicolon, which would wrongly separate the subject "Ada Lovelace’s notes" from its verb "include." "Menabrea" never closes the interruption, so the sentence reads as if Menabrea were the one who includes the program.',
          hint: 'The subject of this sentence is separated from its verb by a long interruption. How was that interruption opened?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'A comma before the verb might seem natural, but look back: the interruption opened with a dash after "Engine," so it must close with one.',
            },
            1: {
              type: 'CONCEPT',
              why: 'A semicolon would split the subject "Ada Lovelace’s notes" from its verb "include," and it cannot close a dash interruption.',
            },
            2: {
              type: 'CONCEPT',
              why: 'Without a closing dash, the interruption never ends, so the sentence reads as if Menabrea were the one who includes the program.',
            },
          },
        },
      ],
    },
    // ─────────────────────────────────────────────────────────────────────────
    {
      slug: 'form-structure-sense',
      title: 'Form, Structure, and Sense',
      description:
        'Choose verb, noun, and pronoun forms that fit the sentence: subject-verb and pronoun agreement, pronoun case, verb tense, plurals and possessives, modifier placement, and finite versus non-finite verbs.',
      lesson: {
        title: 'Form, Structure, and Sense: Making Words Fit Together',
        summary:
          'These questions give you four versions of the same word (or the same clause in different orders) and ask which one fits the sentence. The key is to find what the word must agree with or attach to.',
        objectives: [
          'Match verbs to their true subjects, even across long intervening phrases or in inverted sentences.',
          'Choose pronouns that agree with their antecedents in number and use the correct case.',
          'Keep verb tenses consistent and choose finite verbs where a sentence needs a main verb.',
          'Use plurals and possessives correctly and place modifiers next to the words they describe.',
        ],
        minutes: 13,
        intro:
          'Form, Structure, and Sense questions look like this: the blank sits where a verb, noun, or pronoun belongs, and the four choices are versions of the same word, such as "is / are / was / were" or "its / their / it’s / they’re." Every version is a real English word, so nothing will "look" wrong. You have to find the word the blank connects to and check that the two agree.',
        testTip:
          'Before reading the choices, ask "what is this word connected to?" For a verb, find its subject. For a pronoun, find its antecedent. For a modifier at the start of a sentence, find who is doing the action. The SAT loves to bury the true subject behind a long phrase that ends with a noun of the opposite number.',
        concept: {
          heading: 'The agreement checklist',
          paragraphs: [
            '**Subject–verb agreement.** A verb agrees with its subject, not with the nearest noun. In "The collection of old maps *is* valuable," the subject is "collection," not "maps." Cross out prepositional phrases and "which/that" clauses to find the real subject. Collective nouns like *team*, *jury*, and *committee* are usually singular. In inverted sentences ("Among the finds *were* two coins"), the subject comes after the verb.',
            '**Pronouns.** A pronoun agrees in number with its antecedent: "each bird ... *its*," "the birds ... *their*." Use subject case (*I, he, she, we, they, who*) for subjects and object case (*me, him, her, us, them, whom*) for objects, including in pairs ("asked my brother and *me*"). Remember: *its* is possessive; *it’s* means "it is."',
            '**Verbs and time.** Keep tense consistent with the time markers in the text. Use the past perfect (*had* + past participle) for an action completed before another past action. A sentence needs a **finite** verb (one that can be the main verb, like *connects* or *connected*); forms like *connecting*, *to connect*, and *having connected* cannot serve as the main verb.',
            '**Nouns and modifiers.** Plural: *sisters*. Singular possessive: *sister’s*. Plural possessive: *sisters’*. An introductory modifier ("Having studied the data, ...") must be followed immediately by the person or thing that performed the action.',
          ],
          table: {
            headers: ['Form', 'Example', 'Meaning'],
            rows: [
              ['sister', 'my sister', 'one sister'],
              ['sisters', 'two sisters', 'more than one sister'],
              ['sister’s', 'my sister’s violin', 'belonging to one sister'],
              ['sisters’', 'the three sisters’ house', 'belonging to several sisters'],
              ['its / it’s', 'its shell / it’s late', 'possessive / "it is"'],
            ],
          },
          tip: 'Read the sentence with only the subject and the verb, skipping everything in between: "The collection ... includes." Agreement errors become obvious.',
        },
        example: {
          title: 'Worked example',
          problem:
            'The fossils found in the cliffs above the small coastal village ______ about 200 million years old.\nOptions: "is" / "was" / "are" / "has been"',
          steps: [
            'Find the subject. Cross out "found in the cliffs above the small coastal village."',
            'What remains is "The fossils ______ about 200 million years old." The subject "fossils" is plural.',
            '"is," "was," and "has been" are singular forms; they agree with "village," the nearest noun, which is a trap.',
            'The plural present-tense verb "are" agrees with "fossils."',
          ],
          answer: 'are',
        },
        reveal: {
          prompt:
            'Fix the modifier: "Walking through the museum, the dinosaur skeleton amazed the students."',
          reveal:
            'The skeleton was not walking. Put the walkers right after the comma: "Walking through the museum, the students were amazed by the dinosaur skeleton."',
        },
        warning:
          'The noun right before the blank is often a decoy. "The list of names *is*," "One of the paintings *was*," "The discovery of the bacteria *earned*": in each, the true subject is the first noun, not the one closest to the verb.',
        recap: [
          'Find the true subject; ignore prepositional phrases and clauses in between.',
          'Collective nouns (team, jury, committee) are usually singular and take "its."',
          'Use object pronouns (me, him, her, them, whom) as objects, even in pairs.',
          'Match tense to the time context; use "had" + past participle for the earlier of two past events.',
          'Every sentence needs a finite main verb; "-ing" and "to" forms cannot do the job alone.',
          'An introductory modifier must be followed by whoever performs its action.',
        ],
        remember:
          'Find the partner first: subject for a verb, antecedent for a pronoun, doer for a modifier.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          passage:
            'Many of the handwritten manuscripts preserved in Timbuktu, Mali, were produced between the thirteenth and seventeenth centuries, when the city was a major center of trade and learning. The city’s collection of historic texts ______ works on astronomy, mathematics, medicine, and law.',
          stem: STEM,
          choices: ['include', 'are including', 'includes', 'have included'],
          correct: 2,
          explanation:
            'The subject of the verb is "collection," which is singular; "of historic texts" is a prepositional phrase that describes it. A singular subject needs a singular verb, so "includes" is correct. "include," "are including," and "have included" are plural forms that agree with "texts," the noun nearest the blank, rather than with the true subject "collection."',
          hint: 'Ignore "of historic texts." What exactly is doing the including?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'You matched the verb to "texts," the noun right before the blank. The true subject is "collection," which is singular.',
            },
            1: {
              type: 'CONCEPT',
              why: '"Are including" is a plural form, but the subject "collection" is singular; "of historic texts" only describes it.',
            },
            3: {
              type: 'CONCEPT',
              why: '"Have" is plural and agrees with "texts," not with the singular subject "collection."',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          passage:
            'During the Antarctic winter, male emperor penguins gather in tightly packed huddles to survive temperatures that can drop below minus 40 degrees Celsius. The huddle slowly shifts as the birds move, so each penguin takes ______ turn on the cold, windy outer edge of the group.',
          stem: STEM,
          choices: ['its', 'their', 'it’s', 'they’re'],
          correct: 0,
          explanation:
            'The pronoun refers to "each penguin," which is singular, and it shows possession (the penguin’s turn). The singular possessive pronoun is "its," so "its" is correct. "their" is plural and does not agree with the singular "each penguin." "it’s" is a contraction of "it is," and "they’re" is a contraction of "they are"; neither shows possession.',
          hint: 'Is "each penguin" singular or plural? And do you need a possessive or a contraction?',
          traps: {
            1: {
              type: 'CONCEPT',
              why: '"Each penguin" is singular, so the pronoun must be singular too. "Their" is plural and does not agree.',
            },
            2: {
              type: 'CONCEPT',
              why: '"It’s" means "it is." The sentence needs a possessive (the penguin’s turn), which is "its" with no apostrophe.',
            },
            3: {
              type: 'CONCEPT',
              why: '"They’re" means "they are," which shows no possession and is plural, while "each penguin" is singular.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          passage:
            'Penicillin was discovered partly by accident. In September 1928, Scottish scientist Alexander Fleming returned to his London laboratory after a vacation and ______ that a mold growing in one of his culture dishes had killed the bacteria around it.',
          stem: STEM,
          choices: ['notices', 'noticed', 'will notice', 'has noticed'],
          correct: 1,
          explanation:
            'The text describes a completed event in 1928, and the verb is paired with "returned," which is in the simple past. To keep the tense consistent, the blank also needs the simple past: "noticed." "notices" is present tense and "will notice" is future tense, neither of which fits a 1928 event. "has noticed" is present perfect, which links the action to the present and does not match "returned."',
          hint: 'Look at the other verb joined to the blank by "and," and at the date.',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'The verb is joined by "and" to "returned," which is past tense. Switching to present tense breaks the time of a 1928 event.',
            },
            2: {
              type: 'MISREAD',
              why: 'The event happened in September 1928, so the future tense cannot fit. Check the date and the verb "returned."',
            },
            3: {
              type: 'CONCEPT',
              why: 'Present perfect ties an action to the present. A finished 1928 event paired with "returned" needs the simple past.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          passage:
            'The museum’s newly renovated gallery features works by several Impressionist painters, including Claude Monet and Edgar Degas. Among the highlights are three of Berthe ______ paintings, which show women and children in quiet, everyday domestic scenes.',
          stem: STEM,
          choices: ['Morisots', 'Morisots’', 'Morisot', 'Morisot’s'],
          correct: 3,
          explanation:
            'The paintings belong to one person, Berthe Morisot, so the name needs a singular possessive: "Morisot’s." "Morisots" is a plural with no apostrophe and shows no possession. "Morisots’" is a plural possessive, which would mean the paintings belong to several people named Morisot. "Morisot" without an apostrophe leaves the sentence saying "three of Berthe Morisot paintings," which is ungrammatical.',
          hint: 'How many people own the paintings? Which form shows that one person owns something?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'Adding just "s" makes a plural with no apostrophe, so it shows no ownership of the paintings.',
            },
            1: {
              type: 'MISREAD',
              why: 'The word "three" counts the paintings, not the owners. One person, Berthe Morisot, owns them, so the possessive is singular.',
            },
            2: {
              type: 'CONCEPT',
              why: 'Without an apostrophe, the name does not show possession, and "three of Berthe Morisot paintings" is not grammatical.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'EASY',
          passage:
            'During a thunderstorm, people see a flash of lightning before they hear the thunder it produces, because light travels far faster than sound. For this reason, the lightning and the thunder from a distant strike ______ to observers to be separate events, even though both occur at the same moment.',
          stem: STEM,
          choices: ['seem', 'seems', 'has seemed', 'is seeming'],
          correct: 0,
          explanation:
            'The subject is compound: "the lightning and the thunder." Two subjects joined by "and" are plural and take a plural verb, so "seem" is correct; the present tense also matches the general fact being described. "seems," "has seemed," and "is seeming" are all singular forms, which would agree only with "strike," a noun inside the prepositional phrase "from a distant strike."',
          hint: 'How many things make up the subject? Count the nouns joined by "and."',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'You matched the verb to "strike," the noun nearest the blank. The subject is "the lightning and the thunder," which is plural.',
            },
            2: {
              type: 'CONCEPT',
              why: '"Has" is singular, but two subjects joined by "and" are plural. The general fact also calls for the simple present.',
            },
            3: {
              type: 'CONCEPT',
              why: '"Is seeming" is singular, and the compound subject "the lightning and the thunder" needs a plural verb.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          passage:
            'In 1981, a design competition for the Vietnam Veterans Memorial in Washington, DC, attracted more than 1,400 entries. Still an undergraduate architecture student at Yale University, ______ a simple V-shaped wall of black granite inscribed with the names of the dead.',
          stem: STEM,
          choices: [
            'the winning design, submitted by Maya Lin, was',
            'Maya Lin’s winning design was',
            'Maya Lin submitted the winning design:',
            'there was a winning design by Maya Lin:',
          ],
          correct: 2,
          explanation:
            'The introductory phrase "Still an undergraduate architecture student at Yale University" describes a person, so the person must come immediately after the comma. Only "Maya Lin submitted the winning design:" places Maya Lin right after the modifier; the colon then correctly introduces a description of the design after a complete clause. "the winning design, submitted by Maya Lin, was" and "Maya Lin’s winning design was" both make the design the subject, so they say a design was a student. "there was a winning design by Maya Lin:" places "there" after the modifier, which also leaves the phrase dangling.',
          hint: 'Who or what was "still an undergraduate"? That should be the first thing after the comma.',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'The opening phrase describes a student, so a person must follow the comma. This makes the design the one who was a student.',
            },
            1: {
              type: 'TRAP',
              why: 'Maya Lin’s name comes first, so it looks right, but the subject is "design," and a design cannot be an undergraduate.',
            },
            3: {
              type: 'CONCEPT',
              why: 'The word right after the comma must be the student. "There" leaves the opening phrase dangling with no one to describe.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          passage:
            'Corals in many oceans bleach and die when water temperatures rise. After eight years of monitoring reefs in the northern Red Sea, a team of marine biologists led by Dr. Noura Haddad ______ its findings: corals there can tolerate temperatures that cause bleaching on reefs elsewhere.',
          stem: STEM,
          choices: ['have published', 'has published', 'publish', 'are publishing'],
          correct: 1,
          explanation:
            'The subject is "a team," a collective noun treated as a single unit; "of marine biologists led by Dr. Noura Haddad" only describes it. The pronoun "its" later in the sentence confirms that the team is treated as singular. A singular subject takes a singular verb, so "has published" is correct. "have published," "publish," and "are publishing" are plural forms that agree with "biologists" rather than with "team."',
          hint: 'Strip out the phrase beginning with "of." Also notice which pronoun the sentence uses to refer to the subject.',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'You matched the verb to "biologists," but the subject is "a team," and the later pronoun "its" confirms it is singular.',
            },
            2: {
              type: 'CONCEPT',
              why: '"Publish" is a plural form that does not agree with the singular collective noun "team."',
            },
            3: {
              type: 'CONCEPT',
              why: '"Are publishing" is plural, but "a team" acts as one unit and takes a singular verb, as "its" shows.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          passage:
            'Twelve-year-old cellist Theo Marsh and his older brother, a pianist, had never performed together in public before this spring. “Our teacher asked my brother and ______ to play a duet at the recital,” Theo said, “so we practiced every evening for two months.”',
          stem: STEM,
          choices: ['I', 'myself', 'mine', 'me'],
          correct: 3,
          explanation:
            'The pronoun is part of the object of the verb "asked": the teacher asked "my brother and ______." Objects take object-case pronouns, so "me" is correct. A quick test is to drop "my brother and": you would say "Our teacher asked me," not "Our teacher asked I." "I" is a subject pronoun. "myself" is reflexive and is used only when the subject also performs the action ("I asked myself"). "mine" is possessive and makes no sense here.',
          hint: 'Temporarily remove "my brother and." Which pronoun sounds right on its own after "asked"?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: '"My brother and I" can sound more formal, but the pronoun is an object of "asked." You would say "asked me," not "asked I."',
            },
            1: {
              type: 'TRAP',
              why: '"Myself" can sound polite, but it is reflexive and works only when the same person is the subject, as in "I asked myself."',
            },
            2: {
              type: 'CONCEPT',
              why: '"Mine" is a possessive pronoun, and the teacher asked a person, not something belonging to Theo.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          passage:
            'The Inca built one of the most impressive road networks of the ancient world. The system, more than 30,000 kilometers of roads and paths crossing high mountains, deserts, and rainforests, ______ the empire’s distant regions to its capital, Cusco, and allowed messengers to relay news quickly.',
          stem: STEM,
          choices: ['connected', 'connecting', 'to connect', 'having connected'],
          correct: 0,
          explanation:
            'The subject of the second sentence is "The system," and the long phrase set off by commas simply describes it. The sentence still needs a main verb, and it must be parallel with "allowed," which follows "and." "connected" is a finite past-tense verb that serves as the main verb and matches "allowed," so it is correct. "connecting," "to connect," and "having connected" are non-finite forms that cannot serve as a sentence’s main verb, which would leave "The system" without a verb.',
          hint: 'After you skip the description between the commas, does the sentence have a main verb? Look at the verb that comes after "and."',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'The long description between commas hides that "The system" still has no main verb. An "-ing" form cannot be that verb.',
            },
            2: {
              type: 'CONCEPT',
              why: '"To connect" is an infinitive, which cannot be a main verb, and it does not match "allowed" after "and."',
            },
            3: {
              type: 'CONCEPT',
              why: '"Having connected" is a non-finite form, so the sentence would still lack a main verb to pair with "allowed."',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'MEDIUM',
          passage:
            'The RMS *Titanic* sank in the North Atlantic in April 1912 after striking an iceberg. By the time an expedition located the wreck in 1985, the ship ______ on the ocean floor, nearly four kilometers below the surface, for more than seventy years.',
          stem: STEM,
          choices: ['has lain', 'had laid', 'had lain', 'lies'],
          correct: 2,
          explanation:
            'The phrase "By the time an expedition located the wreck in 1985" sets a point in the past, and the ship’s resting on the floor happened before and up to that point. That calls for the past perfect, "had" plus a past participle. The verb meaning "to rest" is "lie," whose past participle is "lain," so "had lain" is correct. "had laid" uses the past participle of "lay," which means "to put something down" and requires an object. "has lain" is present perfect and does not fit a time frame that ends in 1985. "lies" is present tense.',
          hint: 'Two clues: the action stretched up to a past moment (1985), and the ship was resting, not putting something down.',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'Present perfect links an action to now, but this time frame ends at a past point, 1985, which calls for "had."',
            },
            1: {
              type: 'CONCEPT',
              why: '"Laid" comes from "lay," meaning to put something down, which needs an object. A resting ship takes "lain," from "lie."',
            },
            3: {
              type: 'MISREAD',
              why: 'This misses "By the time ... in 1985." The resting happened up to a past moment, so the present tense does not fit.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'MEDIUM',
          passage:
            'Charlotte, Emily, and Anne Brontë first published their poetry in 1846 under the pen names Currer, Ellis, and Acton Bell. Most readers did not learn the three ______ real identities until after the publication of novels such as *Jane Eyre* and *Wuthering Heights* had made the pseudonyms famous.',
          stem: STEM,
          choices: ['sister’s', 'sisters’', 'sisters', 'sisters’s'],
          correct: 1,
          explanation:
            'The identities belong to three sisters, so the word needs a plural possessive. For a plural noun ending in "s," the possessive is formed by adding only an apostrophe: "sisters’." "sister’s" is singular possessive, which conflicts with "three." "sisters" is a plain plural that shows no possession. "sisters’s" adds an extra "s" that Standard English does not use for plural possessives.',
          hint: 'There are three owners. How do you show possession for a plural noun that already ends in "s"?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'This misses "three": the identities belong to three sisters, so a singular possessive cannot be right.',
            },
            2: {
              type: 'CONCEPT',
              why: 'A plain plural shows no ownership. The identities belong to the sisters, so the word needs a possessive apostrophe.',
            },
            3: {
              type: 'CONCEPT',
              why: 'A plural noun ending in "s" takes only an apostrophe for possession; Standard English does not add another "s."',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          passage:
            'Divers surveying the wreck of a seventeenth-century merchant ship spent three summers carefully mapping and lifting its cargo. Among the objects recovered from the sediment that had covered the hull for centuries ______ a set of brass navigational instruments and a chest of porcelain bowls, still stacked as they had been packed.',
          stem: STEM,
          choices: ['was', 'is', 'has been', 'were'],
          correct: 3,
          explanation:
            'This sentence is inverted: it begins with a prepositional phrase ("Among the objects recovered from the sediment that had covered the hull for centuries"), and the subject comes after the verb. The subject is the compound "a set of brass navigational instruments and a chest of porcelain bowls," which is plural, and the past-tense context calls for a past verb. "were" is plural and past, so it is correct. "was" is singular, a tempting fit with "a set" or with the nearby singular "hull." "is" and "has been" are also singular and shift out of the past-tense narrative.',
          hint: 'In this sentence, the subject comes after the blank. Read from the blank to the end and count what was recovered.',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'The subject comes after the blank, and you stopped at "a set" or matched "hull." The subject includes both the set and the chest.',
            },
            1: {
              type: 'CONCEPT',
              why: '"Is" is singular and present, but the subject is two things joined by "and," in a past-tense account.',
            },
            2: {
              type: 'CONCEPT',
              why: '"Has been" is singular and shifts out of the past tense, while the compound subject after the blank is plural.',
            },
          },
        },
        {
          id: 'q13',
          difficulty: 'HARD',
          passage:
            'In 2018, the Mauritshuis museum in The Hague began a detailed technical study of Johannes Vermeer’s *Girl with a Pearl Earring*. One of the most surprising findings from the researchers’ scans of the painting’s many layers of pigment ______ that the plain dark background once contained a green curtain.',
          stem: STEM,
          choices: ['was', 'were', 'have been', 'are'],
          correct: 0,
          explanation:
            'The subject is "One," and everything from "of the most surprising findings" to "pigment" is a series of prepositional phrases describing it. "One" is singular, so the verb must be singular, and the past-tense context ("began") calls for "was." "were," "have been," and "are" are plural forms that agree with plural nouns inside the intervening phrases, such as "findings," "scans," or "layers," rather than with the true subject.',
          hint: 'Cross out every phrase that starts with "of" or "from." What word is left in front of the blank?',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'You matched the verb to a plural noun inside the "of" and "from" phrases. The true subject is "One," which is singular.',
            },
            2: {
              type: 'CONCEPT',
              why: '"Have been" is plural and agrees with "scans" or "layers" rather than with the singular subject "One."',
            },
            3: {
              type: 'CONCEPT',
              why: '"Are" is plural and present, but the subject "One" is singular and the context is past.',
            },
          },
        },
        {
          id: 'q14',
          difficulty: 'HARD',
          passage:
            'In the 1940s, jazz pianist and composer Mary Lou Williams became a mentor to a younger generation of musicians. Bebop pioneers such as Thelonious Monk and Dizzy Gillespie were among the artists ______ she welcomed into her Harlem apartment for late-night sessions of playing and exchanging ideas.',
          stem: STEM,
          choices: ['who', 'which', 'whom', 'whose'],
          correct: 2,
          explanation:
            'In the clause "______ she welcomed into her Harlem apartment," the subject is "she" and the verb is "welcomed"; the blank is the object of "welcomed" (she welcomed *them*). The object-case relative pronoun for people is "whom," so "whom" is correct. "who" is the subject case and would fit only if the pronoun were doing the welcoming. "which" refers to things, not people. "whose" is possessive and would need a noun after it.',
          hint: 'Inside the clause after the blank, who is doing the welcoming, and who is being welcomed? Try substituting "they" or "them."',
          traps: {
            0: {
              type: 'CONCEPT',
              why: '"Who" is the subject form, but inside the clause "she" is the subject and the blank is the one being welcomed, an object.',
            },
            1: {
              type: 'CONCEPT',
              why: '"Which" refers to things, and the blank refers to people, the artists Monk and Gillespie.',
            },
            3: {
              type: 'CONCEPT',
              why: '"Whose" shows possession and needs a noun after it, but the blank is the object of "welcomed."',
            },
          },
        },
        {
          id: 'q15',
          difficulty: 'HARD',
          passage:
            'Scientists have long debated where Earth’s water came from. Having compared the chemical makeup of water trapped in thousands of meteorite fragments with that of seawater, ______ that a significant share of the planet’s water may have been delivered by asteroids early in its history.',
          stem: STEM,
          choices: [
            'the conclusion of the researchers was',
            'the researchers concluded',
            'the researchers’ conclusion was',
            'it was concluded by the researchers',
          ],
          correct: 1,
          explanation:
            'The introductory phrase "Having compared the chemical makeup of water ..." describes someone who did the comparing, so that someone must appear immediately after the comma. "the researchers concluded" places the researchers right after the modifier, so it is correct. "the conclusion of the researchers was" and "the researchers’ conclusion was" make "conclusion" the subject, so they say that a conclusion did the comparing. "it was concluded by the researchers" makes "it" the subject, which also leaves the modifier dangling even though the researchers appear later in the sentence.',
          hint: 'Ask who did the comparing. Which version puts that doer directly after the comma?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'The opening phrase describes whoever did the comparing, so that person must follow the comma. A conclusion cannot compare.',
            },
            2: {
              type: 'TRAP',
              why: '"Researchers’" comes right after the comma, so it looks right, but the subject is "conclusion," which did no comparing.',
            },
            3: {
              type: 'CONCEPT',
              why: 'Here "it" follows the comma, so the opening phrase dangles even though the researchers show up later.',
            },
          },
        },
        {
          id: 'q16',
          difficulty: 'HARD',
          passage:
            'The ancient city of Petra, carved directly into rose-colored sandstone cliffs by the Nabataeans roughly two thousand years ago and made known to Europeans in 1812 when the Swiss traveler Johann Ludwig Burckhardt visited it in disguise, ______ hundreds of thousands of visitors to southern Jordan each year.',
          stem: STEM,
          choices: ['attracting', 'which attracts', 'having attracted', 'attracts'],
          correct: 3,
          explanation:
            'The subject is "The ancient city of Petra," and the long phrase beginning with "carved" only describes it; that phrase contains verbs ("visited") of its own, but none of them is the main verb of the sentence. The sentence still needs a finite main verb, and "attracts," a singular present-tense verb, agrees with "city" and fits the ongoing "each year." "attracting" and "having attracted" are non-finite forms that cannot serve as a main verb. "which attracts" turns the rest into a relative clause, leaving "The ancient city of Petra" without any main verb at all.',
          hint: 'Strip the sentence down to its subject. After the long description, has the sentence given that subject a main verb yet?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: '"Attracting" is a non-finite form, so the sentence would never give "The ancient city of Petra" a main verb.',
            },
            1: {
              type: 'TRAP',
              why: '"Which attracts" contains a verb, but it turns the rest into a relative clause, so the subject still has no main verb.',
            },
            2: {
              type: 'CONCEPT',
              why: '"Having attracted" cannot serve as a main verb, and it does not fit the ongoing "each year."',
            },
          },
        },
      ],
    },
  ],
};
