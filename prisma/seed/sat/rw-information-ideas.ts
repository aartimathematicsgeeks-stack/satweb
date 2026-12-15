import type { SatDomain } from './types';

/**
 * Reading and Writing: Information and Ideas.
 * ORIGINAL practice content written for SATGenius in the style of the digital SAT.
 */
export const RW_INFORMATION_IDEAS: SatDomain = {
  slug: 'information-and-ideas',
  title: 'Information and Ideas',
  description:
    'Read closely to find central ideas and key details, choose the evidence (quotations, findings or data) that best supports a claim, and draw logical inferences from short texts, tables and literary excerpts.',
  skills: [
    // ─────────────────────────────────────────────────────────────────────────
    // 1. CENTRAL IDEAS AND DETAILS
    // ─────────────────────────────────────────────────────────────────────────
    {
      slug: 'central-ideas-details',
      title: 'Central Ideas and Details',
      description:
        'Identify the main idea of a short text and locate the specific details it states, without adding, exaggerating or narrowing what the author actually says.',
      lesson: {
        title: 'Finding the Main Idea (and Only the Main Idea)',
        summary:
          'Learn to sum up a short text in your own words before you look at the choices, then pick the answer that matches the whole text, not just one sentence of it.',
        objectives: [
          'State the main idea of a 25–150 word text in one sentence of your own',
          'Tell the difference between a main idea and a supporting detail',
          'Locate the exact sentence that answers a detail question',
          'Reject choices that are too broad, too narrow or unsupported',
        ],
        minutes: 10,
        intro: `Every SAT Reading and Writing module includes a few questions that ask, in one form or another, "What is this text mostly about?" or "According to the text, what is true?" They look easy, and that is the trap: the wrong answers are built from real words in the passage, arranged into claims the passage never makes. The good news is that these questions reward one simple habit, and you can master it today.`,
        testTip: `Expect roughly 2–3 Central Ideas and Details questions per module. Stems look like "Which choice best states the main idea of the text?" or "According to the text, why did …?" Literary excerpts often ask "Based on the text, how does [character] respond to …?"`,
        concept: {
          heading: 'Predict first, then match',
          paragraphs: [
            `Before you read the choices, pause and answer the question yourself in a few words. For a main-idea question, ask: "What is the author's point, and what does the rest of the text do to support it?" Many SAT texts follow a pattern: some background or a common belief, then a researcher's finding or a twist, then a conclusion. The main idea usually lives in that twist or conclusion.`,
            `For a detail question, go back and find the sentence that answers it. The correct choice will be a faithful paraphrase of that sentence. You should be able to point to the words that prove it.`,
            `Then test every choice against the text. A correct main-idea choice must cover the whole text. A correct detail choice must be directly stated. Anything you have to "imagine might be true" is out.`,
          ],
          list: [
            '**Too narrow:** true, but it is only one detail, not the main idea.',
            '**Too broad / too extreme:** uses words like "all," "always," "most" when the text is more limited.',
            '**Unsupported:** sounds reasonable, but the text never says it.',
            '**Contradicts:** reverses or distorts what the text says (often by mixing up who did what).',
          ],
          tip: `If two choices both seem right, ask which one you could defend line by line with words from the text. The SAT always has one answer that is fully supported; the other is usually missing a piece or adding one.`,
        },
        example: {
          title: 'Worked example',
          problem: `Many people assume that octopuses, which live only a year or two, have little time to learn. Biologist Ana Ruiz found otherwise. In her tank studies, young octopuses that watched an older octopus open a jar solved the same jar much faster than octopuses that had not watched.\n\nWhich choice best states the main idea of the text?`,
          steps: [
            'Read for the structure: a common assumption ("little time to learn"), then a twist ("Ruiz found otherwise"), then the evidence (watching helps).',
            'Predict: "Ruiz showed octopuses can learn quickly by watching others."',
            'A choice like "Octopuses live only a year or two" is true but just background, so it is too narrow.',
            'A choice like "Octopuses are the most intelligent invertebrates" is too broad and unsupported.',
            'The best choice will say something like "Ruiz\'s research suggests that young octopuses can learn by observing other octopuses."',
          ],
          answer: `Ruiz's research suggests that octopuses can learn quickly by observing other octopuses, despite their short lives.`,
        },
        reveal: {
          prompt: `A text says that a town's annual music festival started as a small fundraiser for a school, and that it now draws visitors from across the region and supports dozens of local businesses. A student says the main idea is "The festival raises money for a school." Is that right?`,
          reveal: `No. That is only the festival's origin, a detail from the first sentence. The main idea is the change: a small fundraiser has grown into a major regional event that benefits the local economy.`,
        },
        warning: `Watch out for choices that repeat the passage's exact vocabulary. Copied words make a choice feel familiar, but the SAT often rearranges those words into a claim the text never makes. Familiar is not the same as supported.`,
        recap: [
          'Predict the answer in your own words before reading the choices.',
          'Main idea = the whole text; details = one specific, findable sentence.',
          'Eliminate choices that are too narrow, too broad, unsupported or contradictory.',
          'You should be able to point to the words that prove the right answer.',
        ],
        remember: 'If you cannot point to it in the text, it is not the answer.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          passage: `Mangroves grow where few other trees can survive: in salty coastal water that would kill most plants. Some mangrove species manage this by filtering salt at their roots, blocking much of it before water enters the plant. Others absorb the salt and then push it out through special glands on their leaves, where white salt crystals can sometimes be seen glittering in the sun. Still others store salt in older leaves, which the tree eventually drops. Through these different strategies, mangroves thrive in an environment that is hostile to most plant life.`,
          stem: 'Which choice best states the main idea of the text?',
          choices: [
            'Mangroves grow more quickly in salty water than in fresh water.',
            'Mangroves use a variety of methods to cope with the salt in their environment.',
            "Salt crystals on mangrove leaves are the most visible sign of a tree's health.",
            'Most coastal plants have developed the ability to filter salt at their roots.',
          ],
          correct: 1,
          explanation: `The text describes three different strategies (filtering salt at the roots, pushing it out through leaf glands, storing it in old leaves) and concludes that "through these different strategies" mangroves thrive in salty water. So "Mangroves use a variety of methods to cope with the salt in their environment" captures the whole text.\n\n"Salt crystals on mangrove leaves are the most visible sign of a tree's health" takes one vivid detail and adds a claim about health that the text never makes. "Most coastal plants have developed the ability to filter salt at their roots" contradicts the opening, which says few other trees can survive in salty water. The text also never compares growth rates in salty and fresh water.`,
          hint: 'The text lists several things. What do they all have in common?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'The text never compares growth in salty and fresh water. You filled in a plausible idea that the passage does not support.',
            },
            2: {
              type: 'TRAP',
              why: 'Salt crystals are one vivid detail, and the text never links them to the tree’s health. This is too narrow and adds an unsupported claim.',
            },
            3: {
              type: 'TRAP',
              why: 'The text says few other trees survive salty water, so most coastal plants cannot do this. Root filtering is also only one mangrove strategy.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          passage: `The following text is from an original short story. Teodora has just started working at her aunt's bakery.\n\nBy the end of her first week, Teodora could shape a loaf without tearing the dough, but she still could not judge when the bread was done. Her aunt never used a timer. She simply knocked on the bottom of each loaf and listened, nodding at some and sliding others back into the oven. Teodora knocked too, and heard only hollow thuds that all sounded exactly the same to her.`,
          stem: 'According to the text, what is true about Teodora?',
          choices: [
            'She prefers shaping loaves to baking them.',
            'She believes her aunt should start using a timer.',
            'She has trouble shaping dough without tearing it.',
            'She cannot yet tell by sound whether bread is fully baked.',
          ],
          correct: 3,
          explanation: `The text says Teodora "still could not judge when the bread was done," and when she knocks on the loaves the thuds "all sounded exactly the same to her." That directly supports "She cannot yet tell by sound whether bread is fully baked."\n\n"She has trouble shaping dough without tearing it" contradicts the first sentence, which says she *could* shape a loaf without tearing the dough. The text mentions that her aunt does not use a timer, but it never says Teodora thinks she should, and it never reveals which task Teodora prefers.`,
          hint: 'Find the sentence that describes what Teodora can and cannot do yet.',
          traps: {
            0: {
              type: 'TRAP',
              why: 'The text never says which task Teodora prefers. Being better at shaping does not mean she likes it more.',
            },
            1: {
              type: 'TRAP',
              why: 'The aunt’s lack of a timer is mentioned, but nothing shows Teodora wants her to use one. That is your guess, not the text.',
            },
            2: {
              type: 'MISREAD',
              why: 'The first sentence says she could shape a loaf without tearing it. You may have missed that "could" and flipped the detail.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          passage: `Urban researcher Lena Okafor surveyed visitors at twelve public libraries in mid-sized cities. Although libraries are usually thought of as places to borrow books, fewer than half of the people Okafor surveyed had come to check out materials. Many came to use free internet access, attend classes, meet friends, or simply sit somewhere warm and quiet without being expected to buy anything. Okafor concludes that libraries now serve as important community gathering spaces, not just as book-lending institutions.`,
          stem: 'Which choice best states the main idea of the text?',
          choices: [
            "Okafor's research suggests that public libraries meet many community needs beyond lending books.",
            'Okafor found that most library visitors no longer read books.',
            'Public libraries in mid-sized cities attract more visitors than libraries in large cities do.',
            'Libraries should begin charging for the classes they offer.',
          ],
          correct: 0,
          explanation: `The text sets up a common belief (libraries are for borrowing books), presents Okafor's finding (most visitors came for other reasons such as internet access, classes and meeting friends) and ends with her conclusion that libraries are "important community gathering spaces." "Okafor's research suggests that public libraries meet many community needs beyond lending books" sums up all of that.\n\n"Okafor found that most library visitors no longer read books" goes too far: the survey shows why people visited, not whether they read. The text never compares mid-sized and large cities, and it never suggests charging for classes; in fact it praises libraries as places where no one is expected to buy anything.`,
          hint: 'Focus on the conclusion in the last sentence and what leads up to it.',
          traps: {
            1: {
              type: 'TRAP',
              why: 'The survey shows why people came, not whether they read. "No longer read books" goes far beyond the finding.',
            },
            2: {
              type: 'TRAP',
              why: 'The text studies only mid-sized cities and never compares them with large ones. This comparison is unsupported.',
            },
            3: {
              type: 'TRAP',
              why: 'Nothing suggests charging for classes; the text praises libraries as places where no one has to buy anything.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          passage: `Textile historian Dana Whitfield studies quilts not only as works of art but as historical records. Because quilters often reused scraps from worn-out clothing, a single quilt may contain fabrics manufactured decades apart. By identifying the dyes and printing techniques in each scrap, Whitfield can estimate when the fabrics were produced and thus learn which kinds of cloth a family could afford across a span of many years.`,
          stem: 'According to the text, why can a single quilt contain fabrics made decades apart?',
          choices: [
            'Quilters intentionally bought fabrics from different eras to create contrast.',
            'Historians have repaired many old quilts using modern fabrics.',
            'Quilters often made quilts from scraps of old, worn-out clothing.',
            'The dyes used in quilts change color gradually over many decades.',
          ],
          correct: 2,
          explanation: `The second sentence gives the cause directly: "Because quilters often reused scraps from worn-out clothing, a single quilt may contain fabrics manufactured decades apart." That matches "Quilters often made quilts from scraps of old, worn-out clothing."\n\n"Quilters intentionally bought fabrics from different eras to create contrast" contradicts the text, which says the fabrics were reused, not bought for effect. The text mentions dyes only as a way to date fabrics, not as something that changes over time, and it never mentions repairs by historians.`,
          hint: 'Look for the word "because" in the text.',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'The text says the fabrics were reused from old clothing, not bought on purpose. "Intentionally bought" ignores the cause given after "Because."',
            },
            1: {
              type: 'TRAP',
              why: 'Historians study quilts in the text; they never repair them. This invents a cause the passage does not mention.',
            },
            3: {
              type: 'TRAP',
              why: 'Dyes appear only as a tool for dating fabrics. The text never says they change color over time.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          passage: `Many desert animals avoid the midday heat by hiding underground. Biologist Inés Carvalho wondered why one population of small lizards in her study area remained active at noon. She discovered that these lizards foraged almost entirely in the shade of creosote bushes, darting from bush to bush in quick bursts. Temperature sensors she placed in the shade showed that the ground there stayed up to 15°C cooler than the open sand. Carvalho concluded that the lizards were not unusually tolerant of heat; instead, they were exploiting cool pockets of habitat to stay active when other animals could not.`,
          stem: 'Which choice best states the main idea of the text?',
          choices: [
            "The lizards in Carvalho's study area tolerate heat better than most other desert animals do.",
            "Creosote bushes provide the lizards in Carvalho's study with both food and protection from predators.",
            'Carvalho found that some lizards stay active at midday by using shaded spots that are much cooler than the surrounding ground.',
            'Most desert animals remain active at midday despite the extreme heat.',
          ],
          correct: 2,
          explanation: `The text poses a puzzle (why are these lizards active at noon?) and answers it: they stay in the shade, where the ground is up to 15°C cooler. "Carvalho found that some lizards stay active at midday by using shaded spots that are much cooler than the surrounding ground" states that answer.\n\nThe most tempting wrong choice, "The lizards in Carvalho's study area tolerate heat better than most other desert animals do," is exactly the explanation Carvalho rejects: she concluded the lizards were "not unusually tolerant of heat." The text says the shade gives the lizards cooler ground, not food or protection from predators, and it says many desert animals *avoid* midday heat, which contradicts "Most desert animals remain active at midday."`,
          hint: 'Pay close attention to what Carvalho concluded the lizards were NOT.',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'This is the very explanation Carvalho rejects: she found the lizards were "not unusually tolerant of heat." Watch for the negation.',
            },
            1: {
              type: 'TRAP',
              why: 'The text says the shade gives cooler ground. Food and protection from predators are never mentioned.',
            },
            3: {
              type: 'MISREAD',
              why: 'The first sentence says many desert animals hide from midday heat. This flips that background detail.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          passage: `The following text is from an original novel. Mr. Abernathy has just learned that the town's old clock tower will be torn down.\n\nMr. Abernathy said nothing at the council meeting. He folded his hands, thanked the members for their time, and walked home at his usual pace. But that night his neighbors noticed the lamp in his workshop burning until nearly dawn, and the next morning he arrived at the town hall with a roll of drawings under his arm: careful plans, measured to the inch, showing how the tower's crumbling stones might be repaired.`,
          stem: 'Based on the text, how does Mr. Abernathy respond to the news about the clock tower?',
          choices: [
            'He appears calm in public but works hard to find a way to save the tower.',
            'He openly argues with the council members until they change their decision.',
            'He accepts the decision and turns his attention to other projects.',
            "He asks his neighbors to help him protest the tower's demolition.",
          ],
          correct: 0,
          explanation: `At the meeting Mr. Abernathy "said nothing," thanked the members and walked home "at his usual pace," so in public he seems calm. Then he works through the night and returns with detailed plans for repairing the tower. "He appears calm in public but works hard to find a way to save the tower" captures both halves.\n\n"He openly argues with the council members" contradicts the fact that he said nothing. "He accepts the decision and turns his attention to other projects" may seem to fit his quiet exit, but his all-night work is about the tower itself. His neighbors only notice his lamp; he never asks them for help.`,
          hint: 'The text has a turning point marked by the word "But." Consider what happens on each side of it.',
          traps: {
            1: {
              type: 'TRAP',
              why: 'He "said nothing" at the meeting. Openly arguing contradicts his quiet public behavior.',
            },
            2: {
              type: 'TRAP',
              why: 'His calm exit fits, but you stopped at the first half. After "But," he works all night on plans to save the tower itself.',
            },
            3: {
              type: 'TRAP',
              why: 'The neighbors only notice his lamp. He works alone and never asks anyone to protest.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          passage: `When a city raised its downtown parking fees, many local business owners expected shoppers to stay away. Instead, economist Tomasz Wiśniewski found that downtown retail sales rose slightly over the following year. Higher fees, he argues, encouraged drivers to park for shorter periods, freeing up spaces more often. Shoppers who had previously given up after circling the block could now find a spot, so the total number of visitors increased even though each visitor stayed a little less time.`,
          stem: 'Which choice best states the main idea of the text?',
          choices: [
            'Most shoppers stopped driving downtown after the city increased its parking fees.',
            'Business owners correctly predicted how shoppers would respond to higher parking fees.',
            'Downtown stores lost customers because visitors stayed for shorter periods.',
            "Wiśniewski's research suggests that raising parking fees can increase downtown visits by making parking spaces available more often.",
          ],
          correct: 3,
          explanation: `The text contrasts an expectation (shoppers would stay away) with Wiśniewski's finding (sales rose) and then explains why: higher fees led to shorter stays, which freed up spaces, which let more people visit. "Wiśniewski's research suggests that raising parking fees can increase downtown visits by making parking spaces available more often" summarizes that whole chain.\n\n"Business owners correctly predicted…" reverses the text; the word "Instead" signals that their prediction was wrong. "Downtown stores lost customers because visitors stayed for shorter periods" misreads the detail about shorter stays: the text says the *number* of visitors increased. Nothing suggests most shoppers stopped driving.`,
          hint: 'Trace the cause-and-effect chain in the last two sentences.',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Nothing says shoppers stopped driving; sales actually rose. This treats the owners’ fear as if it were the result.',
            },
            1: {
              type: 'MISREAD',
              why: '"Instead" signals that the owners’ prediction was wrong. You missed that turn and treated their expectation as confirmed.',
            },
            2: {
              type: 'TRAP',
              why: 'Visitors did stay a little less time, but the text says their total number rose. This turns a true detail into a false conclusion.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          passage: `Ethnomusicologist Adaeze Nwosu spent two seasons recording the songs that fishing crews sing while hauling in their nets. She noticed that the songs' tempo was never fixed: when the nets were heavy, the lead singer slowed the rhythm and the crew pulled in longer, stronger strokes; when the nets were light, the tempo quickened. Nwosu argues that the songs function less as entertainment than as a tool for coordinating physical effort, with the lead singer acting much like a coxswain calling strokes to a team of rowers.`,
          stem: "According to the text, what determines the tempo of the fishing crews' songs?",
          choices: [
            'The preferences of the crew members who know the songs best',
            'How heavy the nets are as the crew hauls them in',
            'The traditional rhythms passed down by earlier generations of singers',
            'Whether the songs are being performed for entertainment or for work',
          ],
          correct: 1,
          explanation: `Nwosu observed that "when the nets were heavy, the lead singer slowed the rhythm" and "when the nets were light, the tempo quickened." The tempo therefore depends on "How heavy the nets are as the crew hauls them in."\n\n"Whether the songs are being performed for entertainment or for work" borrows words from Nwosu's argument, but the text describes only songs sung during work; it never says tempo changes between entertainment and work settings. The text says the tempo was "never fixed," which undercuts the idea of traditional set rhythms, and it never mentions crew members' preferences.`,
          hint: 'Find the sentence with "when … when …" in it.',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Crew members’ preferences are never mentioned. The tempo follows the weight of the nets.',
            },
            2: {
              type: 'MISREAD',
              why: 'The text says the tempo was "never fixed," which rules out set traditional rhythms.',
            },
            3: {
              type: 'TRAP',
              why: 'This borrows words from Nwosu’s argument about entertainment, but she describes only work songs and never ties tempo to setting.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          passage: `The following text is from an original poem.\n\nThe river does not argue with the stone.\nIt does not shout, or shove, or try to break\nthe stubborn thing that blocks it; it goes on,\nslips round, and keeps the shape it needs to take.\nBut give it years (a hundred, or a few)\nand look: the stone is smooth, and smaller too.`,
          stem: 'Which choice best states the main idea of the text?',
          choices: [
            'A river is more powerful than the stones in its path because it moves so quickly.',
            'Stones in a river help protect the riverbanks from being worn away.',
            'Gentle, persistent action can gradually change something that seems unyielding.',
            'A river changes its course whenever it meets an obstacle.',
          ],
          correct: 2,
          explanation: `The poem stresses that the river does not fight the stone ("does not shout, or shove, or try to break" it) but simply keeps flowing. The final lines reveal the result over "years": the stone is "smooth, and smaller too." The point is that quiet persistence wears down something "stubborn," which matches "Gentle, persistent action can gradually change something that seems unyielding."\n\n"A river is more powerful… because it moves so quickly" adds the idea of speed, while the poem emphasizes patience over time. "A river changes its course whenever it meets an obstacle" stays at the literal level of "slips round" and misses the poem's turn in the last two lines. The poem never mentions riverbanks.`,
          hint: 'What happens to the stone by the end, and how long does it take?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'The poem stresses patience over years, not speed. "Moves so quickly" adds an idea the poem never states.',
            },
            1: {
              type: 'TRAP',
              why: 'Riverbanks never appear in the poem. This is an outside idea about rivers, not the poem’s point.',
            },
            3: {
              type: 'METHOD',
              why: 'This reads "slips round" literally and stops there. A poem’s main idea often lies in its final turn: the stone wears down over years.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          passage: `Historians have often treated the spread of printed almanacs in eighteenth-century Europe as evidence of rising scientific literacy, since almanacs contained astronomical tables and weather predictions. Historian Céline Marchand urges caution. Examining hundreds of surviving copies, she found that owners' handwritten notes rarely engaged with the tables at all; instead, the margins were crowded with records of debts, births, planting dates, and recipes. For many readers, Marchand suggests, the almanac's value lay less in the knowledge it delivered than in the blank space it provided: an annual, portable notebook organized by the calendar.`,
          stem: 'Which choice best states the main idea of the text?',
          choices: [
            'Marchand argues that eighteenth-century almanacs contained less accurate scientific information than historians have assumed.',
            'Marchand shows that eighteenth-century readers lacked the scientific literacy needed to understand the tables in almanacs.',
            "Marchand's research indicates that almanacs were purchased mainly by farmers who needed to know when to plant.",
            "Marchand's evidence suggests that many almanac owners valued the books primarily as places to keep their own records rather than as sources of scientific knowledge.",
          ],
          correct: 3,
          explanation: `Marchand challenges the view that almanacs show rising scientific literacy. Her evidence is that owners' notes rarely engaged with the tables and instead recorded debts, births and so on, and she concludes that the almanac's value for many readers "lay less in the knowledge it delivered than in the blank space it provided." That is exactly "many almanac owners valued the books primarily as places to keep their own records rather than as sources of scientific knowledge."\n\n"Marchand shows that eighteenth-century readers lacked the scientific literacy needed to understand the tables" is the most tempting trap, but it overstates her claim. She shows that readers did not *write about* the tables, not that they *could not understand* them, and she only "urges caution." The text never questions the tables' accuracy. Planting dates are just one item in a list of notes, so the claim about farmers is unsupported.`,
          hint: 'Distinguish between what readers did with almanacs and what readers were able to do. Which one does Marchand actually address?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Marchand questions how almanacs were used, not how accurate their tables were. Accuracy is never discussed.',
            },
            1: {
              type: 'TRAP',
              why: 'Owners not writing about the tables does not mean they could not understand them. This overstates a point she makes only with caution.',
            },
            2: {
              type: 'TRAP',
              why: 'Planting dates are one item in a list of notes. Nothing says buyers were mainly farmers.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'HARD',
          passage: `The following text is from an original novel. Lucía, a violinist, is practicing before an important audition.\n\nShe played the passage again, and again it was correct: every note in tune, every rhythm exact. Her teacher would have nodded. The judges would have nothing to circle on their score sheets. And yet Lucía lowered the bow and stood for a long moment at the window, as though the music had been played by someone standing in the next room: someone competent, whom she had never particularly wanted to meet.`,
          stem: "Which choice best describes Lucía's view of her playing, as presented in the text?",
          choices: [
            'She recognizes that it is technically flawless but feels it lacks any personal connection to her.',
            'She worries that the judges will notice errors that her teacher overlooked.',
            'She believes she needs more practice before she can play the passage accurately.',
            'She is proud that she has finally mastered a passage that once challenged her.',
          ],
          correct: 0,
          explanation: `The first sentences establish that the playing is technically perfect: "every note in tune, every rhythm exact," with nothing for the judges to circle. The turn comes with "And yet": Lucía feels as though someone else played it, someone "competent" whom she "never particularly wanted to meet." She sees the performance as correct but not hers, which matches "She recognizes that it is technically flawless but feels it lacks any personal connection to her."\n\n"She worries that the judges will notice errors" contradicts the statement that they "would have nothing to circle." "She believes she needs more practice before she can play the passage accurately" ignores that it is already accurate. "She is proud that she has finally mastered a passage" misses the dissatisfaction signaled by "And yet" and by the distant stranger image; the text also never says the passage once challenged her.`,
          hint: 'The phrase "And yet" marks a shift. How does Lucía feel about something that is, by every outside measure, correct?',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'The judges "would have nothing to circle," so there are no errors to notice. This reverses that detail.',
            },
            2: {
              type: 'TRAP',
              why: 'The playing is already correct in every note. Her unease is about feeling, not accuracy, so more practice is not the issue.',
            },
            3: {
              type: 'MISREAD',
              why: '"And yet" signals dissatisfaction, and the stranger image shows distance, not pride. You read only the first half.',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          passage: `Ecologists have long assumed that when a predator disappears from an ecosystem, its prey will simply become more numerous. But in lakes from which a predatory fish had been removed, ecologist Priya Ramanathan observed a subtler pattern. The prey fish did increase at first, yet within a few years they had eaten so much zooplankton that their own food supply collapsed, and their numbers fell below original levels. Meanwhile, with fewer zooplankton grazing on them, algae flourished. Ramanathan argues that a predator's absence is best understood not as a simple increase in prey but as a cascade of changes that can reach organisms the predator never ate.`,
          stem: 'Which choice best states the main idea of the text?',
          choices: [
            'Ramanathan found that removing a predatory fish caused the population of its prey to grow steadily larger.',
            "Ramanathan's study suggests that removing a predator can set off a chain of effects that extends well beyond its immediate prey.",
            'Ramanathan argues that algae blooms in lakes are caused mainly by the overfishing of zooplankton.',
            "Ramanathan's study shows that prey fish populations are controlled more by their food supply than by predators.",
          ],
          correct: 1,
          explanation: `The text contrasts a simple assumption (prey just increase) with Ramanathan's finding: prey fish rose, then crashed after depleting zooplankton, and algae, which the predator never ate, flourished. Her conclusion is that a predator's absence triggers "a cascade of changes." "Ramanathan's study suggests that removing a predator can set off a chain of effects that extends well beyond its immediate prey" captures this.\n\n"Ramanathan's study shows that prey fish populations are controlled more by their food supply than by predators" is tempting because food supply did cause the crash, but it generalizes one step of the story into a broad rule the text never states, and it ignores the algae, the key point about effects spreading. "…grow steadily larger" contradicts the later population collapse. The algae claim garbles the chain: zooplankton were eaten by prey fish, not "overfished."`,
          hint: 'Which choice accounts for the algae, an organism the predator never ate?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Prey fish rose at first but then fell below original levels. "Grow steadily larger" ignores the later collapse.',
            },
            2: {
              type: 'TRAP',
              why: 'This garbles the chain: prey fish ate the zooplankton, nobody "overfished" them, and algae are only one part of the cascade.',
            },
            3: {
              type: 'TRAP',
              why: 'Food supply did cause the crash, but this turns one step into a broad rule and ignores the algae, the key effect beyond the prey.',
            },
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────────
    // 2. COMMAND OF EVIDENCE: TEXTUAL
    // ─────────────────────────────────────────────────────────────────────────
    {
      slug: 'command-of-evidence-textual',
      title: 'Command of Evidence: Textual',
      description:
        'Choose the quotation that best illustrates a claim about a literary text, or the finding that would most directly support or weaken a hypothesis.',
      lesson: {
        title: 'Evidence That Actually Proves the Point',
        summary:
          'Pin down exactly what a claim or hypothesis says, then choose the quotation or finding that proves that exact point, not something nearby.',
        objectives: [
          'Break a claim or hypothesis into its essential parts',
          'Pick the quotation that illustrates every part of a claim about a poem or story',
          'Identify findings that would directly support or weaken a hypothesis',
          'Avoid choices that are on topic but do not test the specific claim',
        ],
        minutes: 12,
        intro: `Scientists, lawyers and literary critics all do the same thing: they make a claim and then back it up. The SAT tests whether you can tell real evidence from evidence that just sounds related. You will see two versions: "Which quotation from the poem most effectively illustrates the claim?" and "Which finding, if true, would most directly support (or weaken) the hypothesis?" Both are won or lost on one step: knowing precisely what the claim says.`,
        testTip: `These are among the most common questions in the Information and Ideas domain, usually 2–3 per module. The claim is almost always in the last sentence of the passage. Read that sentence twice.`,
        concept: {
          heading: 'Underline the claim, then test each choice against it',
          paragraphs: [
            `**Quotation questions.** The passage gives a claim about a literary work, such as "the speaker expresses regret about a past decision." Break it into parts: *who* (the speaker), *feeling* (regret), *about what* (a past decision). The right quotation shows all the parts. Wrong quotations usually show one part (a past decision, but no regret) or the right mood for the wrong reason.`,
            `**Hypothesis questions.** The passage gives a hypothesis, often a cause-and-effect claim: "X happens because of Y." A finding *supports* it if the finding is what you would expect if the hypothesis were true and not otherwise. A finding *weakens* it if it shows the effect happening without the cause, or the cause failing to produce the effect.`,
            `In both versions, many wrong choices are true-sounding and on topic but do not touch the specific claim. Ask: "If this choice were true, would I be more (or less) convinced of *this exact* claim?"`,
          ],
          table: {
            headers: ['Hypothesis says', 'Supporting finding', 'Weakening finding'],
            rows: [
              ['Y causes X', 'When Y is removed, X disappears', 'X still happens without Y'],
              [
                'Group A does more X than group B',
                'A measurably does more X than B',
                'A and B do the same amount of X',
              ],
              [
                'Effect depends on condition C',
                'Effect appears only when C is present',
                'Effect appears with or without C',
              ],
            ],
          },
          tip: `For "support or weaken" questions, write a quick prediction: "If the hypothesis is right, I'd expect to see ____." Then hunt for the choice that matches your prediction (or its opposite).`,
        },
        example: {
          title: 'Worked example',
          problem: `Botanist Ravi Menon hypothesizes that a wildflower blooms earlier in warm springs because warm soil, not warm air, triggers flowering.\n\nWhich finding, if true, would most directly support Menon's hypothesis?`,
          steps: [
            'Break the hypothesis down: the trigger is soil temperature, not air temperature. To test it, you need to separate the two.',
            'Predict: "Plants with warmed soil but cool air bloom early; plants with warm air but cool soil do not."',
            '"The wildflower bloomed earlier in warm springs than in cold ones" is on topic but cannot tell soil from air, since both are warm in a warm spring.',
            '"Bees visit the wildflower more often in warm weather" is about pollination, not the timing trigger.',
            'The best finding isolates soil temperature, as in the prediction.',
          ],
          answer:
            'Plants whose soil was artificially warmed bloomed early even when the surrounding air stayed cool.',
        },
        reveal: {
          prompt: `Claim: "In the story, the narrator is nervous about meeting her new stepbrother." Which works better: (1) "I had heard he played the cello and hated mornings." or (2) "I rehearsed my hello four times in the car and still forgot it when he opened the door."`,
          reveal: `(2). It shows nervousness (rehearsing, then forgetting) about the meeting. (1) is about the stepbrother but shows no feeling at all.`,
        },
        warning: `The most tempting wrong answer is often the one that supports the general topic rather than the specific claim, for example a finding showing that an effect exists when the hypothesis is about *why* it exists. Always check which part of the claim a choice actually tests.`,
        recap: [
          'Find the claim (usually the last sentence) and break it into parts.',
          'Quotations must show every part of the claim, not just the topic.',
          'Supporting findings match what the hypothesis predicts; weakening findings break that link.',
          'On-topic is not enough: the evidence must test the exact claim.',
        ],
        remember: 'Prove the claim, the whole claim and nothing but the claim.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          passage: `Birds living in cities often sing at different times than members of the same species living in the countryside. Biologist Hana Sato hypothesizes that urban song sparrows begin their dawn songs earlier than rural song sparrows do in order to avoid competing with the noise of morning traffic, which typically builds after 6:00 a.m.`,
          stem: "Which finding, if true, would most directly support Sato's hypothesis?",
          choices: [
            'Rural song sparrows tend to sing longer songs than urban song sparrows do.',
            'Song sparrows in both urban and rural areas sing less on rainy mornings than on dry ones.',
            'Urban song sparrows begin singing earlier on weekdays, when morning traffic is heavy, than on holidays, when traffic is light.',
            'Some urban song sparrows continue singing even after traffic noise has increased.',
          ],
          correct: 2,
          explanation: `Sato's hypothesis links the timing of urban songs to traffic noise. If she is right, sparrows should sing earlier when traffic is heavy and less early when it is light. "Urban song sparrows begin singing earlier on weekdays, when morning traffic is heavy, than on holidays, when traffic is light" shows exactly that link.\n\n"Some urban song sparrows continue singing even after traffic noise has increased" does not support the hypothesis; if anything, it suggests that traffic does not stop all singing. Song length and rainy mornings have nothing to do with the connection between traffic and singing time.`,
          hint: 'The hypothesis is about traffic noise. Which finding changes the traffic and shows a change in singing?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Song length is on topic, but the hypothesis is about timing and traffic. This finding never touches traffic noise.',
            },
            1: {
              type: 'TRAP',
              why: 'Rain affects urban and rural birds alike and says nothing about traffic, so it cannot test why urban birds sing early.',
            },
            3: {
              type: 'MISREAD',
              why: 'This does not show birds timing songs around traffic; if anything it suggests traffic does not matter. Check whether a finding supports or undercuts.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          passage: `"The Lamplighter's Daughter" is an original poem. In the poem, the speaker suggests that her father's job, though humble, brought comfort to the people around him.`,
          stem: 'Which quotation from the poem most effectively illustrates the claim?',
          choices: [
            '"Each dusk he climbed, and where his ladder leaned, / the frightened street grew easy in its glow."',
            '"His coat was patched at elbow and at knee, / and smelled of oil and smoke the winter through."',
            '"I waited by the window, counting lamps, / and lost my count before he reached the square."',
            '"The city now has switches, wires, and clocks; / no ladder leans against the iron posts."',
          ],
          correct: 0,
          explanation: `The claim has two parts: the job is humble, and it brings comfort to others. "Each dusk he climbed, and where his ladder leaned, / the frightened street grew easy in its glow" shows the father's simple work (climbing a ladder each evening) and its comforting effect: a "frightened" street becomes "easy."\n\n"His coat was patched at elbow and at knee" suggests humble circumstances but says nothing about comforting anyone. The lines about counting lamps describe the daughter's experience, and the lines about switches and wires describe how the city changed later; neither shows the job comforting people.`,
          hint: 'The claim has two parts. Which quotation shows the effect of his work on others?',
          traps: {
            1: {
              type: 'TRAP',
              why: 'The patched coat suggests a humble life, which is half the claim. It shows nothing about comforting other people.',
            },
            2: {
              type: 'TRAP',
              why: 'These lines describe the daughter waiting and counting. They show her experience, not his work comforting others.',
            },
            3: {
              type: 'TRAP',
              why: 'These lines describe how the city changed later. They do not show his job bringing comfort.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          passage: `"The Ferry" is an original short story about a riverboat that carries passengers between two small towns. In the story, the narrator portrays Captain Ruiz as someone who knows the river extremely well.`,
          stem: 'Which quotation from the story most effectively illustrates the claim?',
          choices: [
            '"Captain Ruiz wore the same blue cap every day, faded nearly to gray by the sun."',
            '"Passengers often complained that the ferry left the dock several minutes late."',
            '"He rarely spoke to the passengers, though he nodded to the ones he recognized."',
            '"He could name every sandbar between the two towns and steer around them in the dark without a lamp."',
          ],
          correct: 3,
          explanation: `The claim is about Captain Ruiz's knowledge of the river. "He could name every sandbar between the two towns and steer around them in the dark without a lamp" shows detailed, practiced knowledge of the river itself.\n\nThe faded cap describes his appearance and habits, not his knowledge. His quiet manner with passengers describes his personality. Complaints about late departures are about the ferry's schedule, and if anything they reflect poorly on him rather than showing expertise.`,
          hint: 'Look for the quotation that is about the river itself.',
          traps: {
            0: {
              type: 'TRAP',
              why: 'The faded cap shows his habits and appearance, not knowledge of the river.',
            },
            1: {
              type: 'TRAP',
              why: 'Late departures are about the schedule and, if anything, make him look worse. Nothing here shows expertise.',
            },
            2: {
              type: 'TRAP',
              why: 'This shows his quiet personality with passengers. The claim is about how well he knows the river.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          passage: `While excavating an ancient farming settlement, archaeologists found large clay jars buried in the floors of several houses. Only the jars' narrow necks reached the surface of the floor. Archaeologist Tunde Bakare hypothesizes that the jars were used to store grain through the winter.`,
          stem: "Which finding, if true, would most directly support Bakare's hypothesis?",
          choices: [
            'The jars were decorated with painted patterns similar to those found on other pottery at the site.',
            'Chemical analysis of residue inside the jars detected traces of barley and wheat.',
            'The houses containing buried jars were larger than other houses in the settlement.',
            'The clay used to make the jars appears to have come from a riverbank near the settlement.',
          ],
          correct: 1,
          explanation: `Bakare's hypothesis is specifically about what the jars held: grain. "Chemical analysis of residue inside the jars detected traces of barley and wheat" provides direct physical evidence that grain was stored in them.\n\nThe painted patterns and the source of the clay tell us how and where the jars were made, not what they contained. The size of the houses might hint at wealth, but it says nothing about the jars' contents.`,
          hint: 'What would you need to find inside a jar to show it held grain?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Decorations show how the jars were styled, not what they held. The hypothesis is about their contents.',
            },
            2: {
              type: 'TRAP',
              why: 'Larger houses might hint at wealth, but they say nothing about grain inside the jars.',
            },
            3: {
              type: 'TRAP',
              why: 'Where the clay came from tells you how the jars were made, not what was stored in them.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          passage: `Students who take handwritten notes in lectures often perform better on later tests than students who type their notes. Psychologist Mara Lindqvist hypothesizes that handwriting helps because it is slow, forcing students to summarize ideas in their own words instead of copying the lecturer's exact phrasing, and that this summarizing, not the physical act of handwriting itself, is what aids learning.`,
          stem: "Which finding, if true, would most directly weaken Lindqvist's hypothesis?",
          choices: [
            'Students who type notes tend to record more words per lecture than students who write by hand.',
            'Students instructed to type summaries in their own words performed no better than students who typed lectures word for word.',
            'Students who took notes by hand reported enjoying lectures more than students who typed.',
            'Students who wrote notes by hand in their own words performed better than students who typed word for word.',
          ],
          correct: 1,
          explanation: `Lindqvist claims that summarizing, not handwriting, is the key. To weaken that, you need a case where summarizing happens without handwriting and does *not* help. "Students instructed to type summaries in their own words performed no better than students who typed lectures word for word" does exactly that: summarizing alone made no difference.\n\n"Students who wrote notes by hand in their own words performed better than students who typed word for word" is consistent with the hypothesis, but it mixes handwriting and summarizing together, so it cannot weaken her claim. "Students who type notes tend to record more words" fits her idea that typists copy more. Enjoyment is irrelevant to the cause of better test performance.`,
          hint: 'Lindqvist separates two possible causes. Find a finding that isolates the one she says matters.',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Typists recording more words fits Lindqvist’s idea that they copy instead of summarizing. It does not weaken her hypothesis.',
            },
            2: {
              type: 'TRAP',
              why: 'Enjoyment is off point. The hypothesis is about what causes better test scores.',
            },
            3: {
              type: 'MISREAD',
              why: 'This is consistent with the hypothesis, and it mixes handwriting with summarizing. The question asks for a finding that weakens it.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          passage: `Sonnet 18 is a poem by William Shakespeare, first published in 1609. In the poem, the speaker compares the person he addresses to a summer's day. By the end, he claims that the poem itself will preserve that person's beauty for as long as people continue to read it.`,
          stem: 'Which quotation from the poem most effectively illustrates the claim?',
          choices: [
            '"Shall I compare thee to a summer\'s day? / Thou art more lovely and more temperate"',
            '"And every fair from fair sometime declines, / By chance or nature\'s changing course untrimm\'d"',
            '"But thy eternal summer shall not fade, / Nor lose possession of that fair thou ow\'st"',
            '"So long as men can breathe or eyes can see, / So long lives this, and this gives life to thee."',
          ],
          correct: 3,
          explanation: `The claim has two parts: the *poem itself* preserves the person's beauty, and it lasts as long as people read it. In "So long as men can breathe or eyes can see, / So long lives this, and this gives life to thee," "this" refers to the poem, which "lives" as long as there are readers and "gives life" to the beloved.\n\n"But thy eternal summer shall not fade" is the most tempting choice: it does say the person's beauty will last, but it does not say the *poem* is what preserves it. "And every fair from fair sometime declines" says that beauty fades, the opposite idea. The opening lines set up the comparison but say nothing about preservation.`,
          hint: 'Find the lines where the speaker refers to the poem itself.',
          traps: {
            0: {
              type: 'TRAP',
              why: 'These lines set up the comparison, but the claim is about the poem itself preserving beauty.',
            },
            1: {
              type: 'MISREAD',
              why: 'These lines say beauty fades, the opposite of the claim that the poem preserves it.',
            },
            2: {
              type: 'TRAP',
              why: 'This says the beauty will last, which is half the claim. It never says the poem is what preserves it.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          passage: `Linguist Farah Haddad studies how bilingual children decide which of their languages to use. She claims that by age four, bilingual children choose a language based on what they believe their listener understands, not simply on whichever language they happened to use most recently.`,
          stem: "Which finding, if true, would most directly support Haddad's claim?",
          choices: [
            "When a puppet introduced as speaking only one of the children's languages asked them a question, four-year-olds answered in that language even if they had just been speaking the other one.",
            'Four-year-old bilingual children used both of their languages regularly at home with family members.',
            'Bilingual four-year-olds usually answered questions in whichever language they had used most recently, regardless of who was asking.',
            "Bilingual children's vocabularies in each of their languages grew rapidly between the ages of three and five.",
          ],
          correct: 0,
          explanation: `Haddad's claim pits two explanations against each other: listener's knowledge versus recent use. The puppet finding separates them. The children had *just* used one language, yet switched to the language the puppet understood, which shows their choice followed the listener, as Haddad claims.\n\n"Bilingual four-year-olds usually answered questions in whichever language they had used most recently, regardless of who was asking" is the explanation Haddad rejects, so it would weaken her claim. Using both languages at home and growing vocabularies are true-sounding facts about bilingual children, but neither shows *how* children choose a language.`,
          hint: 'The claim contrasts two possible reasons for choosing a language. Which finding puts them in conflict?',
          traps: {
            1: {
              type: 'TRAP',
              why: 'Using both languages at home sounds relevant, but it does not show how children choose which one to speak.',
            },
            2: {
              type: 'MISREAD',
              why: 'This is the explanation Haddad rejects, so it would weaken her claim. The question asks for support.',
            },
            3: {
              type: 'TRAP',
              why: 'Vocabulary growth is about bilingual children in general. It says nothing about choosing a language for a listener.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          passage: `In an original novel, the narrator describes her older sister, Ines, as someone who hides her own worries in order to reassure the people around her.`,
          stem: 'Which quotation from the novel most effectively illustrates the claim?',
          choices: [
            '"Ines had always been the faster runner, and she never once let me forget it."',
            '"Ines worried about everything: the weather, the train schedule, whether she had locked the front door."',
            '"When the letter came, Ines read it twice and went pale; then she folded it away, smiled at me, and said that everything would be fine."',
            '"Our mother called Ines the sensible one, and I never thought to argue."',
          ],
          correct: 2,
          explanation: `The claim has two parts: Ines has worries, and she hides them to reassure others. In the letter quotation she goes "pale" (a sign of worry), then folds the letter away, smiles and tells her sister "everything would be fine," hiding her concern to comfort someone else.\n\n"Ines worried about everything" shows that she worries, but she worries openly, which is the opposite of hiding it. Being "the sensible one" and the faster runner are character traits unrelated to concealing worry for others' sake.`,
          hint: 'You need a quotation that shows a worry AND an effort to hide it for someone else.',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Being the faster runner who teases her sister has nothing to do with hiding worry to reassure others.',
            },
            1: {
              type: 'TRAP',
              why: 'This shows Ines worries, but openly. The claim needs her to hide the worry for someone else’s sake.',
            },
            3: {
              type: 'TRAP',
              why: '"The sensible one" is a character trait, but it shows no worry and no effort to reassure anyone.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          passage: `Some plants fold up their leaves at night, a behavior called nyctinasty. Botanist Owen Pryce hypothesizes that in one species of clover, nightly leaf folding mainly serves to reduce heat loss, keeping the leaves warmer on cold nights.`,
          stem: "Which finding, if true, would most directly weaken Pryce's hypothesis?",
          choices: [
            'The clover folds its leaves earlier in the evening during autumn than during summer.',
            'Clover leaves that were gently held open overnight stayed just as warm as leaves that were allowed to fold.',
            'Several other plant species also fold their leaves at night.',
            'On the coldest nights of the year, the clover folds its leaves more tightly than usual.',
          ],
          correct: 1,
          explanation: `If folding keeps leaves warmer, then preventing it should leave them colder. "Clover leaves that were gently held open overnight stayed just as warm as leaves that were allowed to fold" shows that folding made no temperature difference, which directly undercuts the hypothesis.\n\n"On the coldest nights of the year, the clover folds its leaves more tightly than usual" fits the hypothesis, so it would support rather than weaken it. Earlier folding in autumn could be explained by earlier sunsets and does not test warmth. Other species' behavior tells us nothing about why this clover folds its leaves.`,
          hint: 'If the hypothesis were wrong, what would happen to the temperature of leaves that could not fold?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Earlier folding in autumn could just follow earlier sunsets. It does not test whether folding keeps leaves warm.',
            },
            2: {
              type: 'TRAP',
              why: 'Other species folding their leaves tells you nothing about why this clover does it.',
            },
            3: {
              type: 'MISREAD',
              why: 'Folding tighter on the coldest nights fits the warmth idea, so it supports the hypothesis. The question asks what weakens it.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          passage: `Many songbirds weave fragments of other species' songs into their own, a behavior called vocal mimicry. Ornithologist Jun Takeda has proposed two explanations for mimicry in the warblers he studies. If mimicry mainly helps males attract mates, then females should prefer males with larger repertoires of borrowed sounds. If, however, mimicry is simply a by-product of young birds' learning whatever sounds surround them, then the species a male imitates should closely match the species that were most common where he spent his first months of life, regardless of how females respond.`,
          stem: 'Which finding, if true, would most directly support the second explanation over the first?',
          choices: [
            'Males that hatched in different regions imitate different sets of species, and females show no preference for males with larger repertoires of imitated sounds.',
            'Females consistently pair with the males that imitate the greatest number of other species.',
            'Males that hatched in the same region imitate similar species, and those with the largest repertoires attract mates earliest in the breeding season.',
            'Young males raised in captivity imitate the sounds of other birds they hear during their first months of life.',
          ],
          correct: 0,
          explanation: `To favor the second explanation *over* the first, a finding must fit the learning explanation and also undercut the mate-attraction explanation. "Males that hatched in different regions imitate different sets of species, and females show no preference for males with larger repertoires" does both: imitation tracks where a male grew up, and the prediction of the first explanation (female preference) fails.\n\n"Young males raised in captivity imitate the sounds… they hear during their first months" is consistent with learning, but it says nothing about female preference, so it does not help choose between the explanations; a bird could learn sounds early *and* use them to attract mates. "Males that hatched in the same region imitate similar species, and those with the largest repertoires attract mates earliest" supports both explanations at once. "Females consistently pair with the males that imitate the greatest number of other species" supports the first explanation.`,
          hint: 'The question says "over the first." A strong answer must do more than fit the second explanation.',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'Female preference for big repertoires is what the first explanation predicts. This supports the wrong explanation.',
            },
            2: {
              type: 'TRAP',
              why: 'Regional similarity fits learning, but mates favoring big repertoires fits the first explanation too, so this cannot favor one over the other.',
            },
            3: {
              type: 'TRAP',
              why: 'This fits the learning explanation but says nothing about female preference. A bird could learn early and still use sounds to attract mates.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'HARD',
          passage: `"The Road Not Taken" is a poem by Robert Frost from his 1916 collection *Mountain Interval*. The speaker describes choosing between two paths in a forest and imagines later claiming that he chose the less-traveled one. Some critics argue that the poem quietly undercuts this future claim, because the speaker admits that, at the moment he chose, the two paths were essentially alike.`,
          stem: "Which quotation from the poem most effectively illustrates the critics' claim about what the speaker admits?",
          choices: [
            '"Then took the other, as just as fair, / And having perhaps the better claim, / Because it was grassy and wanted wear"',
            '"I took the one less traveled by, / And that has made all the difference."',
            '"Though as for that the passing there / Had worn them really about the same"',
            '"Yet knowing how way leads on to way, / I doubted if I should ever come back."',
          ],
          correct: 2,
          explanation: `The critics point to an admission that the paths were essentially alike when the speaker chose. "Though as for that the passing there / Had worn them really about the same" is that admission: travelers had worn both paths "about the same."\n\n"Then took the other… Because it was grassy and wanted wear" is the trap: it suggests one path was less worn, which is the impression the speaker later wants to give, not the admission the critics highlight. (Notice the hedge "perhaps.") "I took the one less traveled by, / And that has made all the difference" is the future claim the critics say is undercut, not the evidence that undercuts it. "Yet knowing how way leads on to way" concerns never returning, not the paths' similarity.`,
          hint: "You need the speaker's admission, not the claim the critics are questioning.",
          traps: {
            0: {
              type: 'TRAP',
              why: 'This suggests one path was less worn, the impression the speaker later gives (note "perhaps"). It is not the admission that the paths were alike.',
            },
            1: {
              type: 'MISREAD',
              why: 'This is the future claim the critics say is undercut. You need the evidence that undercuts it, not the claim itself.',
            },
            3: {
              type: 'TRAP',
              why: 'These lines are about never coming back, not about the two paths being alike.',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          passage: `In the nineteenth century, many European cities replaced narrow medieval streets with wide boulevards. Historians usually explain these projects as efforts to improve sanitation and traffic. Historian Elif Demir argues that in the port city she studies, a different motive was more important: officials chose routes for the new boulevards primarily to raise the value of land owned by the city and its allies, not to clear the most crowded or unsanitary districts.`,
          stem: "Which finding, if true, would most directly support Demir's claim?",
          choices: [
            "The new boulevards significantly reduced the time needed to move goods from the city's port to its center.",
            'Residents whose homes were demolished for the boulevards were rarely compensated fairly for their losses.',
            'The districts with the highest rates of disease in the city were among the first to be demolished for boulevards.',
            'Most of the boulevards were routed through areas that were not especially crowded, and the land along them was largely owned by officials or by the city before construction began.',
          ],
          correct: 3,
          explanation: `Demir makes two linked claims about the routes: they were chosen to raise the value of land held by the city and its allies, and they did not target the most crowded or unsanitary areas. "Most of the boulevards were routed through areas that were not especially crowded, and the land along them was largely owned by officials or by the city" supports both parts.\n\n"The districts with the highest rates of disease… were among the first to be demolished" supports the traditional sanitation explanation and so weakens Demir's claim. Faster movement of goods supports the traffic explanation. Unfair compensation is troubling, but it says nothing about *why* the routes were chosen or who owned the land along them.`,
          hint: "Demir's claim is about how the routes were chosen. Which finding speaks to both where the routes went and who benefited?",
          traps: {
            0: {
              type: 'TRAP',
              why: 'Faster movement of goods supports the traffic explanation Demir sets aside, not her land-value motive.',
            },
            1: {
              type: 'TRAP',
              why: 'Unfair compensation is troubling, but it says nothing about why routes were chosen or who owned the land along them.',
            },
            2: {
              type: 'MISREAD',
              why: 'Demolishing the most diseased districts first supports the sanitation explanation, which weakens Demir’s claim instead of supporting it.',
            },
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────────
    // 3. COMMAND OF EVIDENCE: QUANTITATIVE
    // ─────────────────────────────────────────────────────────────────────────
    {
      slug: 'command-of-evidence-quantitative',
      title: 'Command of Evidence: Quantitative',
      description:
        'Read a table or set of data alongside a short text and choose the data-based statement that accurately completes the text or supports its claim.',
      lesson: {
        title: 'Using Data to Back Up a Claim',
        summary:
          'Read the claim first, then go to the table and find the exact numbers that prove it. Accuracy alone is not enough; the data must match the claim.',
        objectives: [
          'Read table titles, column headers and units accurately',
          'Identify exactly what a claim needs the data to show',
          'Eliminate choices that misread the data',
          'Eliminate choices that are accurate but do not support the claim',
        ],
        minutes: 11,
        intro: `Some SAT reading questions come with a table or graph. Don't panic: you don't need to do serious math. You need to read the numbers carefully and match them to what the text is trying to say. Wrong answers here fall into two groups: ones that get the numbers wrong, and (much sneakier) ones that get the numbers right but prove the wrong point.`,
        testTip: `Expect about 1–3 of these per module. Stems read "Which choice most effectively uses data from the table to complete the statement?" or "…to support the researcher's claim?" Read the text's final sentence before studying the table, so you know what you are looking for.`,
        concept: {
          heading: 'Two filters: Is it accurate? Is it relevant?',
          paragraphs: [
            `**Step 1: Find the claim.** It is usually the last sentence, or the sentence that ends in a blank. Underline the key words: "increased each year," "more likely … but … more time," "highest at a moderate price."`,
            `**Step 2: Accuracy filter.** Check every number in each choice against the table. Watch for mixed-up rows or columns, and for comparisons that flip "more" and "less."`,
            `**Step 3: Relevance filter.** Among accurate choices, keep only the one that proves the *whole* claim. If a claim compares two things, the answer must mention both. If it describes a trend, the answer must show the trend, not a single year.`,
          ],
          list: [
            'Claim says "both X and Y" → the answer must address both.',
            'Claim says "share," "proportion" or "rate" → raw counts are not enough when group sizes differ.',
            'Claim says "each year" or "steadily" → one or two data points do not prove a trend.',
            'Claim says "despite" or "although" → the answer must show the contrast.',
          ],
          tip: `Most wrong choices on hard data questions are 100% accurate. If you are stuck between two accurate choices, reread the claim word by word and ask which choice addresses every word.`,
        },
        example: {
          title: 'Worked example',
          problem: `| Year | Library visits | E-books borrowed |\n| 2021 | 40,000 | 9,000 |\n| 2022 | 38,000 | 14,000 |\n| 2023 | 37,500 | 21,000 |\n\nA librarian claims that even as in-person visits declined, digital borrowing grew rapidly. Which choice most effectively uses data from the table to support the claim?`,
          steps: [
            'Claim: two trends at once. Visits go down, e-books go up.',
            '"E-books borrowed rose from 9,000 in 2021 to 21,000 in 2023" is accurate but covers only half the claim.',
            '"Visits were highest in 2021" is accurate but again only half.',
            'The right answer names both trends with numbers.',
          ],
          answer:
            'Library visits fell from 40,000 in 2021 to 37,500 in 2023, while e-books borrowed rose from 9,000 to 21,000.',
        },
        reveal: {
          prompt: `Town A had 30 car accidents among 1,000 drivers; Town B had 45 accidents among 3,000 drivers. Someone claims "drivers in Town B are less likely to have accidents." Does "Town B had more accidents" support or undercut that claim?`,
          reveal: `Neither. It is irrelevant, because the claim is about likelihood (a rate). Town A's rate is 3%, and Town B's is 1.5%, so the claim is actually true. Raw counts mislead when group sizes differ.`,
        },
        warning: `Don't pick a choice just because it mentions the most striking number in the table (the biggest or smallest value). The SAT loves to offer an accurate extreme value that has nothing to do with the claim.`,
        recap: [
          'Read the claim first, then the table.',
          'Filter 1: every number in the choice must match the table.',
          'Filter 2: the choice must prove the whole claim, with both halves, the full trend, or rates when the claim says rates.',
          'Most hard-question traps are accurate but irrelevant.',
        ],
        remember: 'Right numbers, right point: you need both.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          passage: `| Garden | Number of plots | Number of volunteers |\n| Elm Street | 24 | 31 |\n| Riverside | 40 | 18 |\n| Hilltop | 15 | 22 |\n| Market Square | 32 | 45 |\n\nA city parks department surveyed four community gardens to learn how many volunteers each one had. The department's report noted that the garden with the most plots did not have the most volunteers: Riverside had ______`,
          stem: 'Which choice most effectively uses data from the table to complete the statement?',
          choices: [
            '40 plots but only 18 volunteers, the fewest of any garden in the survey.',
            '18 volunteers, while Hilltop had 15 volunteers.',
            '32 plots, the same number as Market Square.',
            'more volunteers than Elm Street, which had 31.',
          ],
          correct: 0,
          explanation: `The statement says the garden with the most plots did not have the most volunteers. Riverside has the most plots (40) and only 18 volunteers, the lowest number in the table. "40 plots but only 18 volunteers, the fewest of any garden in the survey" is accurate and completes the point.\n\n"18 volunteers, while Hilltop had 15 volunteers" misreads the table: 15 is Hilltop's number of plots; it had 22 volunteers. Riverside had 40 plots, not 32, and its 18 volunteers are fewer than Elm Street's 31, not more.`,
          hint: "Find Riverside's row and check both of its numbers.",
          traps: {
            1: {
              type: 'MISREAD',
              why: '15 is Hilltop’s number of plots, not volunteers; Hilltop had 22 volunteers. You read the wrong column.',
            },
            2: {
              type: 'MISREAD',
              why: 'Riverside had 40 plots; 32 belongs to Market Square. You read the wrong row.',
            },
            3: {
              type: 'MISREAD',
              why: 'Riverside’s 18 volunteers are fewer than Elm Street’s 31, not more. The comparison is reversed.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          passage: `| Year | Nests at North Beach | Nests at South Beach |\n| 2019 | 112 | 87 |\n| 2020 | 125 | 79 |\n| 2021 | 140 | 70 |\n| 2022 | 151 | 64 |\n\nConservation volunteers counted sea turtle nests on two beaches over four years. They concluded that nesting trends at the two beaches moved in opposite directions during this period.`,
          stem: "Which choice most effectively uses data from the table to support the volunteers' conclusion?",
          choices: [
            'North Beach had 112 nests in 2019 and 151 nests in 2022.',
            'In every year, North Beach had more nests than South Beach did.',
            'From 2019 to 2022, the number of nests rose each year at North Beach but fell each year at South Beach.',
            'South Beach had its fewest nests in 2022.',
          ],
          correct: 2,
          explanation: `"Opposite directions" requires a trend at *both* beaches going different ways. "From 2019 to 2022, the number of nests rose each year at North Beach but fell each year at South Beach" shows exactly that (112 → 151 at North, 87 → 64 at South).\n\n"North Beach had 112 nests in 2019 and 151 nests in 2022" and "South Beach had its fewest nests in 2022" are accurate but each describes only one beach. "In every year, North Beach had more nests" is also accurate, but it compares amounts, not trends.`,
          hint: '"Opposite directions" needs information about both beaches over time.',
          traps: {
            0: {
              type: 'TRAP',
              why: 'These numbers are accurate but cover only North Beach. "Opposite directions" needs both beaches.',
            },
            1: {
              type: 'MISREAD',
              why: 'This is accurate but compares amounts, not trends. The conclusion is about which way each beach changed.',
            },
            3: {
              type: 'TRAP',
              why: 'Accurate, but it describes only South Beach in one year. It cannot show two trends moving apart.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          passage: `| Language | Students enrolled |\n| Spanish | 312 |\n| French | 148 |\n| Mandarin | 96 |\n| Arabic | 41 |\n\nA high school offers courses in four world languages. According to this year's enrollment records, Spanish is by far the most popular choice, with ______`,
          stem: 'Which choice most effectively uses data from the table to complete the statement?',
          choices: [
            '148 students enrolled, more than in Mandarin.',
            '312 students enrolled, more than twice as many as the next most popular language, French.',
            '41 students enrolled, the smallest number of any language course.',
            '96 students enrolled, about the same number as French.',
          ],
          correct: 1,
          explanation: `Spanish has 312 students, and the next highest is French with 148. Since 2 × 148 = 296, and 312 is greater than that, "312 students enrolled, more than twice as many as the next most popular language, French" is accurate and supports "by far the most popular."\n\nThe other choices give numbers from other rows: 148 is French, 96 is Mandarin and 41 is Arabic. None of them is Spanish's enrollment.`,
          hint: "Locate Spanish's row, then compare it with the second-largest number.",
          traps: {
            0: {
              type: 'MISREAD',
              why: '148 is French’s enrollment, not Spanish’s. Check that you are on the right row.',
            },
            2: {
              type: 'MISREAD',
              why: '41 is Arabic’s enrollment, the smallest. The statement is about Spanish being the most popular.',
            },
            3: {
              type: 'MISREAD',
              why: '96 is Mandarin’s enrollment, and it is not close to French’s 148. This takes the wrong row.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          passage: `| Month | Average daily rides |\n| March | 1,850 |\n| April | 2,600 |\n| May | 3,400 |\n| June | 3,900 |\n\nAfter a city launched a bike-share program in March, transportation analyst Keisha Morgan tracked how often the bikes were used. She claimed that the program grew more popular in each of its first four months.`,
          stem: "Which choice most effectively uses data from the table to support Morgan's claim?",
          choices: [
            'The program averaged 3,900 rides per day in June.',
            'The program averaged more rides per day in May than in April.',
            'The program averaged 1,850 rides per day in March, its first month.',
            'Average daily rides increased every month, rising from 1,850 in March to 3,900 in June.',
          ],
          correct: 3,
          explanation: `Morgan's claim is about growth "in each of its first four months," so the evidence must show the whole trend. "Average daily rides increased every month, rising from 1,850 in March to 3,900 in June" does.\n\n"The program averaged more rides per day in May than in April" is accurate but covers only one month-to-month change. The March and June figures are accurate single data points; one number cannot show growth.`,
          hint: 'The claim says "each of its first four months." How much of the table does the answer need to cover?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'One accurate number from June cannot show growth. The claim needs the change across all four months.',
            },
            1: {
              type: 'TRAP',
              why: 'Accurate, but it covers only one month-to-month change. The claim says the program grew in each month.',
            },
            2: {
              type: 'TRAP',
              why: 'The March figure is just a starting point. A single number cannot show that the program grew.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          passage: `| Light color | Average height after 6 weeks (cm) | Average number of leaves |\n| Red | 18.2 | 11 |\n| Blue | 12.6 | 16 |\n| White | 15.9 | 14 |\n| Green | 9.4 | 8 |\n\nA student grew basil seedlings under lamps of four different colors. She hypothesized that red light would produce the tallest plants but that blue light would produce the plants with the most leaves.`,
          stem: "Which choice most effectively uses data from the table to support the student's hypothesis?",
          choices: [
            'Plants grown under red light averaged 18.2 cm in height, while plants under white light averaged 15.9 cm.',
            'Plants grown under green light were both the shortest and had the fewest leaves.',
            'Plants grown under blue light averaged 16 leaves, while plants under red light averaged 11 leaves.',
            'Plants grown under red light were the tallest, averaging 18.2 cm, while plants under blue light had the most leaves, averaging 16.',
          ],
          correct: 3,
          explanation: `The hypothesis has two parts: red produces the tallest plants, and blue produces the most leaves. "Plants grown under red light were the tallest, averaging 18.2 cm, while plants under blue light had the most leaves, averaging 16" confirms both.\n\nThe red-versus-white height comparison and the blue-versus-red leaf comparison are accurate, but each addresses only one part of the hypothesis (and compares just two colors rather than showing which is highest overall). The green-light result is accurate but not part of the hypothesis.`,
          hint: 'Count the parts of the hypothesis. How many does each choice address?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Accurate, but it covers only height and compares red with just white. The hypothesis also makes a claim about leaves.',
            },
            1: {
              type: 'MISREAD',
              why: 'The green result is accurate, but the hypothesis is about red and blue light. This answers a question nobody asked.',
            },
            2: {
              type: 'TRAP',
              why: 'This covers only the leaves half and compares blue with just red. It never shows that red plants were tallest.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          passage: `| Commute method | 2010 (%) | 2020 (%) |\n| Car | 68 | 59 |\n| Public transit | 18 | 21 |\n| Bicycle | 4 | 9 |\n| Walking | 10 | 11 |\n\nUrban planner Sofía Reyes compared how residents of one city traveled to work in 2010 and 2020. Although driving remained the most common method in both years, Reyes noted that cycling showed the greatest relative growth: the share of residents who commuted by bicycle ______`,
          stem: 'Which choice most effectively uses data from the table to complete the statement?',
          choices: [
            'increased from 18 percent to 21 percent.',
            'more than doubled, rising from 4 percent to 9 percent.',
            'remained lower than the share who walked in both 2010 and 2020.',
            'rose by 9 percentage points.',
          ],
          correct: 1,
          explanation: `The blank must describe cycling's growth in a way that shows it was the greatest *relative* growth. Cycling went from 4% to 9%, which "more than doubled, rising from 4 percent to 9 percent." No other method came close to doubling.\n\n"Increased from 18 percent to 21 percent" uses the public transit row. "Rose by 9 percentage points" confuses the 2020 value (9%) with the change (5 points). "Remained lower than the share who walked" is accurate, but it says nothing about growth.`,
          hint: '"Relative growth" is about how much something grew compared with its starting size.',
          traps: {
            0: {
              type: 'MISREAD',
              why: '18 to 21 percent is the public transit row. The blank is about bicycle commuting.',
            },
            2: {
              type: 'TRAP',
              why: 'Accurate, but it compares cycling with walking instead of showing growth. The claim is about relative growth.',
            },
            3: {
              type: 'CALCULATION',
              why: 'Bicycle share went from 4 to 9, a change of 5 points. You likely took the 2020 value, 9, as the change.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          passage: `| Week | Price per cup (USD) | Cups sold |\n| 1 | 2.00 | 300 |\n| 2 | 3.00 | 240 |\n| 3 | 4.00 | 130 |\n| 4 | 5.00 | 90 |\n\nEconomist Rafael Ortiz studied a café that tested a different price for its lemonade each week for four weeks. Ortiz argues that the café's revenue from lemonade (the price per cup multiplied by the number of cups sold) was highest at a moderate price, not at the lowest or highest price.`,
          stem: "Which choice most effectively uses data from the table to support Ortiz's argument?",
          choices: [
            'The café sold the most cups, 300, when lemonade cost 2.00 USD per cup.',
            'The café sold only 90 cups when lemonade cost 5.00 USD per cup, the fewest of any week.',
            'At 3.00 USD per cup, the café earned 720 USD from lemonade, more than it earned at 2.00 USD (600 USD) or at 5.00 USD (450 USD).',
            'Raising the price from 4.00 USD to 5.00 USD reduced the number of cups sold by 40.',
          ],
          correct: 2,
          explanation: `Ortiz's argument is about *revenue*, so you must multiply. Revenue was 2.00 × 300 = 600 USD, 3.00 × 240 = 720 USD, 4.00 × 130 = 520 USD and 5.00 × 90 = 450 USD. The highest revenue came at 3.00 USD, a moderate price. The choice stating that 720 USD beat both the lowest-price (600 USD) and highest-price (450 USD) weeks supports the argument.\n\n"The café sold the most cups, 300, when lemonade cost 2.00 USD per cup" is accurate but about cups sold, not revenue. The 90-cup figure and the drop of 40 cups are also accurate but say nothing about which price earned the most money.`,
          hint: 'The argument is about revenue, which the table does not list directly. Compute it for each week.',
          traps: {
            0: {
              type: 'METHOD',
              why: 'Cups sold is not revenue. You need price times cups for each week; selling the most cups does not mean earning the most.',
            },
            1: {
              type: 'TRAP',
              why: 'Accurate, but the fewest cups says nothing about which price brought in the most money.',
            },
            3: {
              type: 'TRAP',
              why: 'The 40-cup drop is accurate, but it is about cups sold, not revenue at a moderate price.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          passage: `| Average nightly sleep | Number of students | Average quiz score (out of 100) |\n| Less than 6 hours | 22 | 71 |\n| 6–7 hours | 41 | 78 |\n| 7–8 hours | 53 | 84 |\n| More than 8 hours | 34 | 83 |\n\nA school psychologist asked students to record their sleep for a month and compared those records with their weekly quiz scores. She concluded that scores generally rose with sleep up to a point but did not keep rising beyond about eight hours.`,
          stem: "Which choice most effectively uses data from the table to support the psychologist's conclusion?",
          choices: [
            'Average scores rose from 71 to 78 to 84 as sleep increased up to 7–8 hours, but students who slept more than 8 hours averaged 83.',
            'The largest group of students, 53, slept between 7 and 8 hours per night.',
            'Students who slept less than 6 hours averaged 71, the lowest score of any group.',
            'Students who slept more than 8 hours averaged 83, higher than students who slept 6–7 hours.',
          ],
          correct: 0,
          explanation: `The conclusion has two parts: scores rise with sleep, and then they level off after about eight hours. "Average scores rose from 71 to 78 to 84 as sleep increased up to 7–8 hours, but students who slept more than 8 hours averaged 83" shows the rise and the leveling off.\n\n"Students who slept more than 8 hours averaged 83, higher than students who slept 6–7 hours" is accurate but suggests that more sleep keeps helping, so it misses the "up to a point" part. The lowest-score fact shows only the bottom of the pattern. The number of students in each group is irrelevant to scores.`,
          hint: 'The conclusion describes a rise followed by something else. Which choice shows both?',
          traps: {
            1: {
              type: 'TRAP',
              why: 'Group size is accurate but irrelevant. The conclusion is about how scores change with sleep.',
            },
            2: {
              type: 'TRAP',
              why: 'This shows only the bottom of the pattern. It says nothing about scores leveling off after eight hours.',
            },
            3: {
              type: 'TRAP',
              why: 'Accurate, but it suggests more sleep keeps helping. It misses the "up to a point" part, where 83 is slightly below 84.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          passage: `| Nest box lining | Temperature inside box (°C) |\n| None | −2 |\n| Straw | 3 |\n| Moss | 5 |\n| Wool | 9 |\n\nEcologist Mei Lin measured the temperature inside four bird nest boxes with different linings on a winter morning when the outside air was −4°C. Lin found that the lining made a substantial difference: the box lined with wool ______`,
          stem: 'Which choice most effectively uses data from the table to complete the statement?',
          choices: [
            'was 5°C, the same temperature as the box lined with moss.',
            'was colder inside than the box with no lining.',
            'was 3°C, several degrees warmer than the outside air.',
            'reached 9°C, 11 degrees warmer than the box with no lining.',
          ],
          correct: 3,
          explanation: `The wool-lined box was 9°C and the unlined box was −2°C, a difference of 9 − (−2) = 11 degrees. "reached 9°C, 11 degrees warmer than the box with no lining" is accurate and shows that the lining made "a substantial difference."\n\nThe 5°C figure belongs to moss and the 3°C figure to straw. The wool box was much warmer than the unlined box, not colder.`,
          hint: 'When subtracting a negative temperature, be careful with the signs.',
          traps: {
            0: {
              type: 'MISREAD',
              why: '5°C is the moss-lined box. The wool box was 9°C. You read the wrong row.',
            },
            1: {
              type: 'MISREAD',
              why: 'The wool box was 9°C and the unlined box was −2°C, so wool was much warmer. This reverses the comparison.',
            },
            2: {
              type: 'MISREAD',
              why: '3°C belongs to the straw-lined box, not wool. Check the row label before using a number.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          passage: `| Age group | Volunteered in past year (%) | Average hours per volunteer per year |\n| 18–29 | 38 | 42 |\n| 30–44 | 33 | 51 |\n| 45–64 | 30 | 77 |\n| 65 and older | 26 | 118 |\n\nSociologist Andre Kowalczyk examined data from a regional survey on volunteering. He claims that although younger adults were more likely than older adults to have volunteered at all in the past year, older adults who did volunteer gave considerably more of their time.`,
          stem: "Which choice most effectively uses data from the table to support Kowalczyk's claim?",
          choices: [
            'Adults aged 65 and older volunteered the most hours on average, 118 per year, while adults aged 18–29 volunteered the fewest, 42.',
            'Thirty-eight percent of adults aged 18–29 had volunteered in the past year, compared with 26 percent of those 65 and older, but volunteers aged 65 and older averaged 118 hours per year, compared with 42 hours for volunteers aged 18–29.',
            'The percentage of adults who had volunteered fell steadily across the age groups, from 38 percent among adults aged 18–29 to 26 percent among those 65 and older.',
            'Adults aged 45–64 averaged 77 hours of volunteering per year, more than adults aged 30–44 but fewer than those 65 and older.',
          ],
          correct: 1,
          explanation: `Kowalczyk's claim contrasts two measures: younger adults had a higher *rate* of volunteering, but older volunteers gave more *hours*. Only the choice citing both 38 percent versus 26 percent *and* 118 hours versus 42 hours addresses both halves of the "although" sentence.\n\nThe choice about the most and fewest hours (118 versus 42) is accurate and appealing, but it covers only the hours half and ignores who was more likely to volunteer. The choice about the percentage falling steadily covers only the rate half. The 45–64 comparison is accurate but addresses neither the youngest group nor participation rates.`,
          hint: 'The claim uses "although." That means the evidence must show two things that pull in different directions.',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Accurate and appealing, but it covers only hours. The "although" claim also needs younger adults being more likely to volunteer.',
            },
            2: {
              type: 'TRAP',
              why: 'This covers only the participation rates. The claim also needs older volunteers giving more hours.',
            },
            3: {
              type: 'TRAP',
              why: 'Accurate, but it compares two middle groups and ignores participation rates, so neither half of the claim is shown.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'HARD',
          passage: `| Pond | Average water temperature (°C) | Frogs tested | Frogs infected |\n| A | 21 | 50 | 9 |\n| B | 18 | 40 | 14 |\n| C | 15 | 60 | 6 |\n| D | 12 | 25 | 4 |\n\nBiologist Nadia Petrov hypothesized that a fungus infecting frogs in a mountain region spreads more readily in cooler water. She tested frogs from four ponds at different elevations. Petrov's data, however, do not consistently support her hypothesis: for example, ______`,
          stem: 'Which choice most effectively uses data from the table to complete the example?',
          choices: [
            'Pond D, the coolest pond, had a smaller proportion of infected frogs (4 of 25) than Pond A, the warmest pond (9 of 50).',
            "Pond B had more infected frogs than Pond A did, even though Pond B's water was cooler.",
            'Pond C had the largest number of frogs tested, 60, but only 6 of them were infected.',
            'Pond D had fewer infected frogs, 4, than any other pond.',
          ],
          correct: 0,
          explanation: `The example must show something that conflicts with "cooler water, more infection." Because different numbers of frogs were tested, the fair comparison is the proportion infected. Pond D (12°C) had 4 of 25 infected, or 16%, while Pond A (21°C) had 9 of 50, or 18%. The coolest pond had a *lower* infection rate than the warmest, which undercuts the hypothesis.\n\n"Pond D had fewer infected frogs, 4, than any other pond" is the trap: the raw count is low partly because only 25 frogs were tested there, and in fact Pond D's rate (16%) is higher than Pond C's (6 of 60, or 10%), so the count alone is misleading. "Pond B had more infected frogs than Pond A did, even though Pond B's water was cooler" actually fits the hypothesis, so it is not an example of the data failing to support it. The Pond C figures are accurate but make no temperature comparison.`,
          hint: 'Different numbers of frogs were tested at each pond. What kind of comparison is fair?',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'Cooler pond, more infected frogs is what the hypothesis predicts. You need an example where the data fail to support it.',
            },
            2: {
              type: 'TRAP',
              why: 'Accurate numbers, but no temperature comparison, so it cannot show a conflict with the hypothesis.',
            },
            3: {
              type: 'METHOD',
              why: 'Pond D tested only 25 frogs, so its low count reflects a small sample; its rate (16%) is above Pond C’s (10%). Compare proportions, not counts.',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          passage: `| Decade | Novels first published in magazine installments | Novels first published as complete books |\n| 1840s | 30 | 120 |\n| 1850s | 45 | 135 |\n| 1860s | 80 | 120 |\n| 1870s | 110 | 110 |\n\nLiterary historian Hannah Okoye examined a sample of British novels from 1840 to 1879, recording whether each first appeared in magazine installments or as a complete book. Because the total number of novels in her sample grew each decade, Okoye argues that the key evidence is not simply that more novels were serialized but that serialized novels made up a growing proportion of all new novels.`,
          stem: "Which choice most effectively uses data from the table to support Okoye's argument?",
          choices: [
            'The number of novels first published in magazine installments rose from 30 in the 1840s to 110 in the 1870s.',
            'In the 1870s, the number of novels first published in installments equaled the number first published as complete books.',
            'Novels first published in installments made up a larger share of the sample in each successive decade, rising from 20 percent in the 1840s to 50 percent in the 1870s.',
            'The number of novels first published as complete books was the same in the 1860s as in the 1840s.',
          ],
          correct: 2,
          explanation: `Okoye explicitly says that rising counts are not enough; she needs a rising *proportion*. The shares are 30/150 = 20% in the 1840s, 45/180 = 25% in the 1850s, 80/200 = 40% in the 1860s and 110/220 = 50% in the 1870s. The choice describing a larger share in each successive decade, from 20 to 50 percent, gives exactly that evidence.\n\n"The number of novels first published in magazine installments rose from 30… to 110" is accurate but is the raw-count evidence Okoye sets aside, since the total sample also grew. The 1870s equality is a single snapshot and shows no change over time. The unchanged count of complete books between the 1840s and 1860s does not by itself show what share serialized novels made up.`,
          hint: 'Okoye tells you which kind of evidence is NOT enough. Calculate what she says IS needed.',
          traps: {
            0: {
              type: 'METHOD',
              why: 'Okoye says raw counts are not enough because the total sample grew. You need the share of all novels, not the count.',
            },
            1: {
              type: 'TRAP',
              why: 'This is one decade’s snapshot. It shows no change in proportion over time.',
            },
            3: {
              type: 'TRAP',
              why: 'The unchanged count of complete books does not by itself show the share of serialized novels growing each decade.',
            },
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────────
    // 4. INFERENCES
    // ─────────────────────────────────────────────────────────────────────────
    {
      slug: 'inferences',
      title: 'Inferences',
      description:
        'Complete a short text with the conclusion that follows most logically from the information it provides, without going beyond what the text supports.',
      lesson: {
        title: 'Finishing the Thought: Logical Inferences',
        summary:
          'Inference questions ask you to finish an argument. The right answer is the conclusion the text has been building toward, nothing more and nothing less.',
        objectives: [
          'Trace the chain of reasoning in a short text',
          'Predict the logical conclusion before reading the choices',
          'Reject choices that overreach, contradict the text or go off topic',
          'Handle texts that contrast two possibilities or conditions',
        ],
        minutes: 12,
        intro: `Inference questions end with a blank and ask, "Which choice most logically completes the text?" Think of the text as a puzzle with the last piece missing. Every sentence before the blank is a clue, and the correct answer is the only piece that fits all of them. You don't need outside knowledge; you need to follow the author's logic one step further.`,
        testTip: `Inferences are often among the hardest questions in a module, typically 1–3 per module. Slow down here: reread the sentence right before the blank, because it usually signals the kind of conclusion needed ("This suggests that…", "Therefore…", "…so ______").`,
        concept: {
          heading: 'Map the logic, then predict',
          paragraphs: [
            `Most inference texts follow one of a few patterns. **Experiment:** setup → result → what the result means. **Contrast:** two cases differ in one way → that difference explains the outcome. **Cause chain:** A leads to B, B leads to C → so A affects C. Identify the pattern and you can usually predict the answer.`,
            `The right answer is a *small* step beyond the text. It is something that must be (or is very likely to be) true if everything in the text is true. Wrong answers usually take a giant leap ("always," "never," "the only reason"), reverse a key fact, or drift to a related topic the text never discussed.`,
            `When a text compares two conditions (with predators / without predators; simple melodies / complex melodies), the conclusion is almost always about the *difference* between them. Look for a choice that uses both conditions.`,
          ],
          list: [
            '**Overreach:** "proves," "always," "all," "the only," "never."',
            '**Reversal:** gets the direction of the effect backward.',
            '**Off topic:** true-sounding, but about something the text never set up.',
            '**Half the logic:** uses one clue but ignores another.',
          ],
          tip: `After choosing, reread the whole text with your answer in the blank. It should sound like the obvious ending, as if the author were saying "…and so, naturally, ____."`,
        },
        example: {
          title: 'Worked example',
          problem: `A farmer noticed that her tomato plants near a row of tall sunflowers produced fewer tomatoes than plants farther away. The sunflowers' roots do not reach the tomato beds, and both groups of plants received the same water and fertilizer. However, by mid-afternoon the sunflowers cast long shadows over the nearest tomatoes. This suggests that ______\n\nWhich choice most logically completes the text?`,
          steps: [
            'Clue 1: nearby tomatoes produce less.',
            'Clue 2: roots, water and fertilizer are ruled out.',
            'Clue 3: the sunflowers shade the nearby tomatoes.',
            'Predict: the shade (less sunlight) probably reduces tomato production.',
            'Reject an overreach like "sunflowers should never be planted on farms," and a ruled-out cause like "the sunflowers absorb nutrients from the tomato beds."',
          ],
          answer:
            "reduced sunlight from the sunflowers' shadows may be limiting the nearby tomato plants' production.",
        },
        reveal: {
          prompt: `"Museum visitors spent an average of 40 seconds at paintings with long wall labels and 15 seconds at paintings with no labels. This suggests that ______" Is "long labels make paintings more beautiful" a good completion?`,
          reveal: `No, because it is off topic: the data are about time spent, not beauty. A good completion would be "labels may encourage visitors to spend more time looking at a painting."`,
        },
        warning: `Do not pick the choice that is the most interesting or the most "true in real life." Pick the one the text forces you to accept. If a choice needs an extra assumption the text doesn't give you, it's wrong.`,
        recap: [
          'Treat every sentence as a clue; the answer must fit all of them.',
          'Identify the pattern: experiment, contrast or cause chain.',
          'Predict before reading the choices.',
          'Prefer modest conclusions; reject overreach, reversals and drift.',
        ],
        remember: 'One small, logical step. Never a leap.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          passage: `A team of entomologists noticed that bumblebees in their study garden visited purple flowers far more often than yellow ones. To find out whether the bees simply preferred the color purple, the researchers set out artificial flowers: they filled the purple ones with plain water and the yellow ones with a sugar solution similar to nectar. Within a day, most bees were visiting the yellow flowers. This result suggests that ______`,
          stem: 'Which choice most logically completes the text?',
          choices: [
            'bumblebees are unable to see the color yellow.',
            'bumblebees generally prefer plain water to sugar solution.',
            'the bees in the garden will eventually stop visiting flowers altogether.',
            "the bees' earlier preference for purple flowers was likely based on the food those flowers offered rather than on their color alone.",
          ],
          correct: 3,
          explanation: `When the food was moved to yellow flowers, the bees followed it. That suggests the earlier preference for purple was about the reward, not just the color, so "the bees' earlier preference for purple flowers was likely based on the food those flowers offered rather than on their color alone" follows logically.\n\n"Bumblebees are unable to see the color yellow" contradicts the result, since the bees found and visited the yellow flowers. "Bumblebees generally prefer plain water to sugar solution" reverses the finding. Nothing in the text suggests the bees will stop visiting flowers.`,
          hint: 'The researchers changed one thing. What did the bees follow when it changed?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'The bees found and visited the yellow flowers, so they can clearly see yellow. This contradicts the result.',
            },
            1: {
              type: 'MISREAD',
              why: 'The bees moved to the yellow flowers, which held sugar solution, so this reverses the finding. Check which flowers held water.',
            },
            2: {
              type: 'TRAP',
              why: 'Nothing suggests the bees will stop visiting flowers. This goes far beyond a one-day experiment.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          passage: `Before the printing press came into use in Europe in the fifteenth century, books were copied by hand, a process that could take months for a single volume. As a result, books were very expensive, and most were owned by monasteries, universities, and wealthy individuals. Once printing made it possible to produce hundreds of copies of a book in the time it had once taken to copy one, ______`,
          stem: 'Which choice most logically completes the text?',
          choices: [
            'monasteries stopped owning books altogether.',
            'books likely became less expensive and available to a wider range of people.',
            'hand-copied books immediately became less valuable than printed ones.',
            'most readers likely preferred hand-copied books because of their beauty.',
          ],
          correct: 1,
          explanation: `The text links slow hand-copying to high prices and limited ownership. If printing made books far faster to produce, the logical consequence is the reverse: "books likely became less expensive and available to a wider range of people."\n\n"Monasteries stopped owning books altogether" is an extreme claim with no support; cheaper books would not make existing owners give them up. The text says nothing about how readers judged the beauty or value of hand-copied books compared with printed ones.`,
          hint: 'The text explains why books were expensive. What happens when that cause goes away?',
          traps: {
            0: {
              type: 'TRAP',
              why: '"Stopped owning books altogether" is extreme. Cheaper books would not make existing owners give theirs up.',
            },
            2: {
              type: 'TRAP',
              why: 'The text never compares the value of hand-copied and printed books. "Immediately" adds a claim with no support.',
            },
            3: {
              type: 'TRAP',
              why: 'The text says nothing about readers’ taste or the beauty of hand-copied books. This drifts away from the cost logic.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          passage: `Marine biologist Kofi Asante placed underwater cameras at two coral reefs. At the first reef, which had many parrotfish, the cameras showed the fish constantly scraping algae off the coral. At the second reef, where parrotfish had been heavily fished, the coral was largely covered by a thick layer of algae. Since algae can harm coral by blocking the sunlight it needs, Asante's observations suggest that ______`,
          stem: 'Which choice most logically completes the text?',
          choices: [
            'parrotfish may help keep coral healthy by limiting the growth of algae.',
            'coral generally grows best when it is covered by algae.',
            'parrotfish prefer to live on reefs that are covered in algae.',
            'fishing has little effect on the condition of coral reefs.',
          ],
          correct: 0,
          explanation: `Where parrotfish were plentiful, they scraped away algae; where they were scarce, algae covered the coral. And the text says algae harm coral. Together these clues point to "parrotfish may help keep coral healthy by limiting the growth of algae."\n\n"Coral generally grows best when it is covered by algae" contradicts the statement that algae block the sunlight coral needs. "Parrotfish prefer to live on reefs that are covered in algae" misreads the situation: the algae-covered reef had few parrotfish because they had been fished. "Fishing has little effect" contradicts the contrast between the two reefs.`,
          hint: 'Compare the two reefs. What is different, and what follows from that difference?',
          traps: {
            1: {
              type: 'TRAP',
              why: 'The text says algae harm coral by blocking sunlight. This contradicts a stated fact.',
            },
            2: {
              type: 'MISREAD',
              why: 'The algae-covered reef had few parrotfish because they were fished, not because they chose it. This mixes up cause and effect.',
            },
            3: {
              type: 'TRAP',
              why: 'The two reefs differ sharply after fishing removed parrotfish. Saying fishing has little effect contradicts that contrast.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          passage: `In many medieval European towns, craft guilds set rules for their members, such as the prices they could charge and the quality standards their goods had to meet. A shoemaker who wanted to sell shoes in such a town usually had to belong to the shoemakers' guild. Because the guild's existing members had a strong say in who could join, ______`,
          stem: 'Which choice most logically completes the text?',
          choices: [
            'guilds probably had no influence over the prices of shoes.',
            'most medieval towns probably had no shoemakers at all.',
            'existing members could likely limit how much competition they faced from new shoemakers.',
            'anyone who wished to make and sell shoes could easily open a shop.',
          ],
          correct: 2,
          explanation: `Selling shoes required guild membership, and existing members controlled who could join. It follows that they could keep out newcomers, so "existing members could likely limit how much competition they faced from new shoemakers."\n\n"Anyone who wished to make and sell shoes could easily open a shop" contradicts the membership requirement. "Guilds probably had no influence over the prices of shoes" contradicts the first sentence, which says guilds set prices. Nothing suggests towns lacked shoemakers entirely.`,
          hint: 'If current members decide who gets in, what can they control?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'The first sentence says guilds set the prices members could charge. This contradicts a detail you may have skimmed past.',
            },
            1: {
              type: 'TRAP',
              why: 'Limiting new members is not the same as having no shoemakers. This is far too extreme.',
            },
            3: {
              type: 'TRAP',
              why: 'Selling shoes required joining the guild, and members controlled entry. Easy entry is the opposite of what the text implies.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          passage: `Psychologists have long observed that people tend to like a piece of music more the more often they hear it. In a study by psychologist Elena Rossi, participants heard unfamiliar melodies either two times or ten times and then rated how much they liked each one. For very simple melodies, those heard ten times were rated lower than those heard twice. For complex melodies, however, ten hearings led to higher ratings than two. These results suggest that ______`,
          stem: 'Which choice most logically completes the text?',
          choices: [
            'the effect of repeated listening on how much people like a melody may depend on how complex the melody is.',
            'people generally dislike melodies that they have heard more than once.',
            'the tendency to like familiar music does not apply to melodies.',
            'listeners always prefer complex melodies to simple ones.',
          ],
          correct: 0,
          explanation: `Repetition lowered ratings for simple melodies but raised them for complex melodies. The outcome of repetition changed with complexity, so "the effect of repeated listening on how much people like a melody may depend on how complex the melody is" follows directly.\n\n"People generally dislike melodies that they have heard more than once" matches only the simple-melody result and ignores the complex ones. "The tendency to like familiar music does not apply to melodies" is too sweeping, since complex melodies did follow that tendency. The study compared repetitions, not simple versus complex melodies directly, so "listeners always prefer complex melodies" is unsupported.`,
          hint: 'The results differ for two kinds of melodies. A good conclusion should account for both.',
          traps: {
            1: {
              type: 'TRAP',
              why: 'This fits only the simple melodies. Complex melodies heard ten times were liked more, so it ignores half the results.',
            },
            2: {
              type: 'TRAP',
              why: 'Too sweeping: complex melodies did follow the familiarity tendency. Only simple ones did not.',
            },
            3: {
              type: 'TRAP',
              why: 'The study compared numbers of hearings, not simple versus complex melodies directly. "Always" is unsupported.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          passage: `While cleaning a seventeenth-century painting of a harbor, restorers discovered a small boat hidden beneath a later layer of paint. Chemical analysis showed that the paint covering the boat contained a pigment that was not manufactured until roughly a hundred years after the painting was completed. This finding indicates that ______`,
          stem: 'Which choice most logically completes the text?',
          choices: [
            'the original artist decided to remove the boat before finishing the painting.',
            'the boat was added to the painting by a later artist.',
            'the boat was most likely painted over by someone other than the original artist, long after the painting was finished.',
            'the pigment used to paint the boat was not available in the seventeenth century.',
          ],
          correct: 2,
          explanation: `The covering paint contains a pigment that did not exist until about a century after the painting was made. So the boat must have been covered long after completion, almost certainly by someone other than the original artist. That is "the boat was most likely painted over by someone other than the original artist, long after the painting was finished."\n\n"The original artist decided to remove the boat before finishing the painting" is impossible, because the covering pigment did not yet exist. "The boat was added to the painting by a later artist" confuses which layer is late: the boat was underneath, so it is the older layer. Likewise, the late pigment is in the paint covering the boat, not in the boat itself.`,
          hint: 'Which layer contains the late pigment: the boat, or the paint on top of it?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'The covering paint used a pigment made about a century later, so the original artist could not have covered the boat while painting.',
            },
            1: {
              type: 'MISREAD',
              why: 'The boat is under the later layer, so it is the older part. The late pigment is in the paint covering it, not in the boat.',
            },
            3: {
              type: 'MISREAD',
              why: 'The late pigment is in the paint on top, not in the boat itself. You attached the finding to the wrong layer.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          passage: `Linguists studying a language spoken on a group of remote islands found that it has many distinct words for particular kinds of wind (a steady wind from the east, a sudden gust before rain, and so on) but no general word simply meaning "wind." Nearby mainland languages have a general word for wind but few specific wind terms. Linguist Pavel Novak notes that the islanders traditionally depended on sailing between islands for trade and fishing, so ______`,
          stem: 'Which choice most logically completes the text?',
          choices: [
            'the islanders probably had little need to discuss weather conditions.',
            "making fine distinctions among winds was likely important to the islanders' daily lives, which may help explain their language's detailed wind vocabulary.",
            'speakers of the mainland languages were probably unable to perceive differences between kinds of wind.',
            'the island language probably borrowed its wind terms from the mainland languages.',
          ],
          correct: 1,
          explanation: `Novak connects the islanders' reliance on sailing to their language. For sailors, telling one wind from another matters, which offers a reason for their many specific wind words. That is "making fine distinctions among winds was likely important to the islanders' daily lives, which may help explain their language's detailed wind vocabulary."\n\n"Speakers of the mainland languages were probably unable to perceive differences between kinds of wind" overreaches: having fewer words for something does not mean being unable to notice it. Borrowing from the mainland makes little sense, since the mainland languages have few such terms. "Little need to discuss weather" contradicts the point about sailing.`,
          hint: 'Why might sailors care about the differences between winds?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Sailors depend on wind and weather, so they would need to talk about it often. This contradicts the point about sailing.',
            },
            2: {
              type: 'TRAP',
              why: 'Having fewer words for winds does not mean being unable to notice them. This overreaches.',
            },
            3: {
              type: 'TRAP',
              why: 'The mainland languages have few specific wind terms, so they could hardly be the source. This is unsupported.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          passage: `Astronomers can estimate the age of a star cluster by examining the kinds of stars it contains. Massive blue stars burn through their fuel quickly and die within a few million years, while small red stars can shine for billions of years. A cluster that still contains many massive blue stars must therefore have formed fairly recently. Astronomer Leah Mendel observed a cluster that contains no massive blue stars at all but many small red ones. It is therefore reasonable to conclude that ______`,
          stem: 'Which choice most logically completes the text?',
          choices: [
            "Mendel's cluster formed within the last few million years.",
            "Mendel's cluster will soon produce many new massive blue stars.",
            'small red stars burn through their fuel more quickly than massive blue stars do.',
            "Mendel's cluster is likely old enough that any massive blue stars it once had have already died.",
          ],
          correct: 3,
          explanation: `Massive blue stars die within a few million years, while small red stars last billions. A cluster with no blue stars but many red ones is most likely old enough that its blue stars have already burned out, as stated in "Mendel's cluster is likely old enough that any massive blue stars it once had have already died."\n\n"Formed within the last few million years" reverses the logic: young clusters still have blue stars. "Small red stars burn through their fuel more quickly" contradicts the text. Nothing in the text suggests that clusters produce new blue stars later on.`,
          hint: 'What happens to massive blue stars over time?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'Young clusters still have blue stars. A cluster with none is old, so this reverses the logic.',
            },
            1: {
              type: 'TRAP',
              why: 'Nothing in the text says clusters later form new blue stars. This adds an idea the text never sets up.',
            },
            2: {
              type: 'MISREAD',
              why: 'The text says red stars shine for billions of years, so they burn fuel slowly. This flips the stated comparison.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          passage: `The following text is from an original short story.\n\nFor thirty years, Mrs. Halloran had opened the general store at exactly seven o'clock, and the townspeople joked that they could set their watches by the jingle of her bell. So when Arturo passed the store at a quarter past seven on Tuesday and found the shades still drawn and the door locked, he stopped, set down his bag of groceries, and ______`,
          stem: 'Which choice most logically completes the text?',
          choices: [
            'pressed his face to the window, suddenly worried that something might be wrong.',
            'continued on his way, assuming she had changed her hours as she often did.',
            'decided that the store must have closed for good years earlier.',
            'laughed to himself, since Mrs. Halloran was well known for opening late.',
          ],
          correct: 0,
          explanation: `The text stresses that Mrs. Halloran was perfectly punctual for thirty years, so a locked door at 7:15 would be alarming. Arturo's stopping and setting down his groceries also signals concern. "Pressed his face to the window, suddenly worried that something might be wrong" fits these clues.\n\n"Assuming she had changed her hours as she often did" and "Mrs. Halloran was well known for opening late" both contradict her reputation for reliability. The store could not have "closed for good years earlier" if she had opened it every day for thirty years and the townspeople still set their watches by her.`,
          hint: 'How would someone react when a very reliable routine is suddenly broken?',
          traps: {
            1: {
              type: 'TRAP',
              why: 'Mrs. Halloran opened at exactly seven for thirty years. "As she often did" contradicts her reputation for reliability.',
            },
            2: {
              type: 'TRAP',
              why: 'She opened the store daily for thirty years and people still set watches by her, so it cannot have closed years earlier.',
            },
            3: {
              type: 'MISREAD',
              why: 'She was known for being punctual, not late. This flips the key detail about her.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          passage: `In the early decades of industrial textile production, mill owners in one region fiercely resisted proposals to cut the workday from fourteen hours to ten, predicting that output would fall by nearly a third. When a new law forced the change, however, records show that output per worker fell far less than the owners had predicted, and in some mills it barely fell at all. Historian Ruth Calloway notes that mill machinery could be run at higher speeds during shorter shifts and that exhausted workers made costly errors late in long shifts. Taken together, these points suggest that ______`,
          stem: 'Which choice most logically completes the text?',
          choices: [
            'the owners had underestimated how much output would decline after the workday was shortened.',
            'shortening the workday increased the total output of most mills in the region.',
            'the final hours of a fourteen-hour workday likely added much less productive output than the owners had assumed.',
            'the new law required mill owners to install faster machinery.',
          ],
          correct: 2,
          explanation: `The owners expected losing four hours to cut output by nearly a third, but it barely changed. Calloway's points explain why: machines could run faster in shorter shifts, and tired workers made costly errors late in long ones. Together these imply that the last hours of a long day contributed relatively little, so "the final hours of a fourteen-hour workday likely added much less productive output than the owners had assumed."\n\n"Shortening the workday increased the total output of most mills" overreaches; the text says output fell, just by less than predicted, and only "in some mills" did it barely fall. "The owners had underestimated how much output would decline" reverses the situation: they *overestimated* the decline. The text says machinery *could* run faster, not that the law required new machines.`,
          hint: 'Output barely dropped when four hours were removed. What does that imply about those four hours?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'The owners predicted a big drop and the real drop was small, so they overestimated it. "Underestimated" reverses this.',
            },
            1: {
              type: 'TRAP',
              why: 'Output still fell, just less than predicted. Saying total output increased overreaches.',
            },
            3: {
              type: 'TRAP',
              why: 'The text says machinery could run faster, not that the law required new machines. This is unsupported.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'HARD',
          passage: `Many plants release airborne chemical signals when caterpillars chew on their leaves, and these signals can attract wasps that prey on caterpillars. Ecologist Samir Qureshi grew two varieties of a crop plant: one that releases such signals and one that, through selective breeding, has lost the ability to do so. In fields with no predatory wasps, the two varieties suffered similar amounts of caterpillar damage. In fields where the wasps were present, however, the signaling variety suffered far less damage. Qureshi concludes that the signals' benefit to the plant ______`,
          stem: 'Which choice most logically completes the text?',
          choices: [
            'comes mainly from their ability to repel caterpillars directly.',
            'is outweighed by the energy the plant must spend producing them.',
            'exists regardless of which insects are present in a field.',
            'likely depends on the presence of predators that respond to the signals.',
          ],
          correct: 3,
          explanation: `The signaling variety had an advantage only where wasps were present; without wasps, both varieties were damaged equally. So the benefit appears only when predators that respond to the signals are around, as stated in "likely depends on the presence of predators that respond to the signals."\n\n"Comes mainly from their ability to repel caterpillars directly" is contradicted by the no-wasp fields: if the signals repelled caterpillars, the signaling variety should have suffered less damage there too. "Exists regardless of which insects are present" ignores that same result. The text never measures the energy cost of producing signals, so that conclusion is unsupported.`,
          hint: 'Compare the two kinds of fields. Under which condition did the signals make a difference?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'In fields without wasps, both varieties had similar damage. If signals repelled caterpillars directly, the signaling plants would do better there too.',
            },
            1: {
              type: 'TRAP',
              why: 'The text never measures the energy cost of making signals. This conclusion has no support.',
            },
            2: {
              type: 'MISREAD',
              why: 'The benefit appeared only where wasps were present. This ignores the comparison between the two kinds of fields.',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          passage: `Critics have long debated whether a translation of a poem can ever be faithful to the original. Scholar Beatriz Ferreira argues that the question is usually framed too narrowly. A translation that reproduces the dictionary meaning of every word, she notes, may lose the poem's rhythm, its wordplay, or the associations a phrase carries for native readers, while a translation that preserves those features must alter the literal meaning. Since no translation can preserve everything at once, Ferreira contends, the useful question is not whether a translation is faithful but ______`,
          stem: 'Which choice most logically completes the text?',
          choices: [
            'whether translators should stop attempting to translate poetry altogether.',
            'which features of the original it chose to be faithful to, and at what cost to the others.',
            "whether its literal meaning matches the dictionary meanings of the original's words.",
            'how closely it reproduces the rhythm of the original poem.',
          ],
          correct: 1,
          explanation: `Ferreira's reasoning: every translation preserves some features (literal meaning, rhythm, wordplay, associations) at the expense of others, so asking simply "Is it faithful?" is too narrow. The more useful question asks about the trade-off, as in "which features of the original it chose to be faithful to, and at what cost to the others."\n\n"Whether its literal meaning matches the dictionary meanings" and "how closely it reproduces the rhythm" each focus on a single feature, which is the narrow framing Ferreira criticizes. "Whether translators should stop attempting to translate poetry altogether" overreaches; she is redefining how to judge translations, not rejecting translation.`,
          hint: 'Ferreira says every translation involves a trade-off. Which completion keeps that trade-off in view?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Ferreira wants a better way to judge translations, not an end to them. Giving up on translating poetry is too extreme.',
            },
            2: {
              type: 'TRAP',
              why: 'Focusing only on literal meaning is the narrow framing Ferreira criticizes. It ignores the trade-off she describes.',
            },
            3: {
              type: 'TRAP',
              why: 'Rhythm is just one feature. Judging by rhythm alone repeats the narrow framing Ferreira argues against.',
            },
          },
        },
      ],
    },
  ],
};
