/**
 * Reading and Writing · Craft and Structure. ORIGINAL practice content written for SATGenius in the
 * style of the digital SAT. Researchers, studies and fictional works named here are invented unless
 * they are well-known historical facts.
 */
import type { SatDomain } from './types';

export const RW_CRAFT_STRUCTURE: SatDomain = {
  slug: 'craft-and-structure',
  title: 'Craft and Structure',
  description:
    'Read like a writer: choose the most precise word for a context, explain why a text is built the way it is, and connect the ideas in two related texts.',
  skills: [
    // ─────────────────────────────────────────────────────────────── Words in Context
    {
      slug: 'words-in-context',
      title: 'Words in Context',
      description:
        'Pick the word or phrase that fits a text logically and precisely, and work out what a familiar word means in an unfamiliar context.',
      lesson: {
        title: 'Words in Context: Let the Text Choose the Word',
        summary:
          'The right word is the one the passage already "asks for." Predict your own word from the clues before you look at the choices, then match.',
        objectives: [
          'Find the clue words and punctuation that define what a blank must mean',
          'Predict a word in your own language before reading the choices',
          'Handle "most nearly mean" questions about common words with uncommon meanings',
          'Reject choices that are related to the topic but wrong in tone, strength or direction',
        ],
        minutes: 10,
        intro:
          'Words in Context questions are short: one passage of a few sentences, one blank or one highlighted word, four choices. They are also some of the most winnable points on the test, because the passage almost always contains the evidence you need. The skill is not memorizing a dictionary; it is reading the sentence closely enough that you know what the missing word has to do before you see a single choice.',
        testTip:
          'Words in Context questions usually open each Reading and Writing module, so they set your pace. Aim for about a minute each. If two choices both seem "okay," you have not found the clue yet: reread the sentence after the blank, because SAT writers love to put the definition there, often after a colon.',
        concept: {
          heading: 'Predict, then match',
          paragraphs: [
            'Cover the choices. Read the whole passage and ask: what is this word supposed to say? Look for **clue words** that tell you the direction of meaning. Words like *but*, *however*, *although* and *rather than* signal a contrast. Words like *and*, *indeed*, a colon or a semicolon usually signal that what follows explains or restates the blank.',
            'Then put a simple word of your own in the blank, like "strong," "doubtful" or "stopped." Now uncover the choices and find the one that matches your prediction. Your word does not need to be fancy; it just needs the right direction (positive or negative), the right strength (mild or extreme) and the right meaning.',
            'For "As used in the text, what does the word X most nearly mean?" questions, the word is usually a common one used in a less common sense, like *arrested* meaning "stopped" or *command* meaning "overlook and control." Replace the word with each choice and reread the sentence. The right answer keeps the sentence\'s meaning intact.',
          ],
          list: [
            'Contrast clues: but, however, although, yet, despite, rather than, not merely … but',
            'Restatement clues: colon, semicolon, that is, in other words, indeed',
            'Cause clues: because, since, so, therefore, as a result',
          ],
          tip: 'If you cannot predict a word, at least predict a direction: is the blank positive or negative? That alone often eliminates two choices.',
        },
        example: {
          title: 'Worked example',
          problem:
            'Botanist Eleni Varos found that the seeds of a desert shrub can remain ______ in dry soil for decades: they show no signs of growth until a heavy rain finally triggers germination.\n\nWhich choice completes the text with the most logical and precise word or phrase?\n\n• active\n• dormant\n• fragile\n• scattered',
          steps: [
            'Read past the blank. The colon introduces an explanation: the seeds "show no signs of growth" until rain arrives.',
            'Predict: the seeds stay "inactive" or "asleep" for decades.',
            'Match: "dormant" means temporarily inactive but alive. That fits exactly.',
            'Check the traps: "active" is the opposite of the clue. "fragile" and "scattered" could describe seeds, but nothing in the text says the seeds break easily or are spread out.',
          ],
          answer: 'dormant',
        },
        reveal: {
          prompt:
            'As used in this sentence, what does "check" most nearly mean? "New regulations were designed to check the spread of an invasive mussel in the region\'s lakes."',
          reveal:
            '"Check" means "restrain" or "limit" here. Regulations cannot "examine" or "verify" a spread; they are trying to slow it down. Swap in "restrain" and the sentence still makes sense.',
        },
        warning:
          'The biggest trap is the "topic word": a choice that is related to the subject of the passage (for example, "colorful" in a passage about painting) but does not match what the clue actually says. Another trap is the dictionary-first meaning of a "most nearly mean" word, such as "captured" for *arrested*. The SAT tests the meaning in this sentence, not the most common one.',
        recap: [
          'Read the whole passage, especially what comes after the blank.',
          'Predict your own word, or at least a direction, before reading the choices.',
          'Match direction, strength and meaning; eliminate topic-word traps.',
          'For "most nearly mean," substitute each choice into the sentence.',
        ],
        remember: 'The passage defines the blank. Find the clue, predict, then match.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          passage:
            'Ceramic artist Mara Okonjo fires her stoneware vessels at unusually high temperatures, a process that makes the finished pieces remarkably ______: several of her bowls have survived accidental falls onto stone floors without so much as a chip.',
          stem: 'Which choice completes the text with the most logical and precise word or phrase?',
          choices: ['fragile', 'durable', 'colorful', 'expensive'],
          correct: 1,
          explanation:
            'The text after the colon explains the blank: Okonjo\'s bowls "survived accidental falls onto stone floors without so much as a chip." That describes pieces that are hard to damage, so “durable” is the precise fit. “fragile” is the opposite of what the evidence shows. “colorful” and “expensive” could describe pottery in general, but nothing about surviving a fall shows that the bowls are bright or costly.',
          hint: 'Read what happens after the colon. What quality would let a bowl survive a fall onto stone?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'You may link high heat with brittleness, but the text after the colon says the bowls survived falls without a chip, the opposite of fragile.',
            },
            2: {
              type: 'TRAP',
              why: 'Color is a natural word for pottery, but nothing about surviving a fall onto stone shows that the bowls are bright.',
            },
            3: {
              type: 'TRAP',
              why: 'Fine handmade pottery may well be costly, but the evidence after the colon is about toughness, not price.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          passage:
            'Historians once assumed that medieval European peasants rarely traveled beyond their home villages. Recent studies of pilgrimage records and market toll lists, however, ______ that assumption, showing that many peasants journeyed dozens of miles several times a year.',
          stem: 'Which choice completes the text with the most logical and precise word or phrase?',
          choices: ['confirm', 'repeat', 'ignore', 'challenge'],
          correct: 3,
          explanation:
            'The assumption was that peasants "rarely traveled," but the new studies show peasants "journeyed dozens of miles several times a year." The word "however" signals that the studies work against the old view, so they “challenge” it. “confirm” reverses the relationship. “repeat” would mean the studies say the same thing as the assumption, which they do not. “ignore” fails because the studies directly address the assumption by providing contrary evidence.',
          hint: 'Notice the word "however" and compare what historians assumed with what the studies show.',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'This misses the word "however": the studies show peasants traveled often, which works against the old assumption rather than supporting it.',
            },
            1: {
              type: 'TRAP',
              why: 'The studies do mention the assumption, but they do not say the same thing again; they offer evidence that contradicts it.',
            },
            2: {
              type: 'TRAP',
              why: 'The studies do not pass over the assumption. They respond to it directly with contrary evidence about peasant travel.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          passage:
            'In her survey of urban bird populations, ecologist Dana Whitfield reported a sharp decline in house sparrow numbers across three city centers. Counts that had averaged more than two hundred birds per site in 2009 had fallen to fewer than fifty a decade later.',
          stem: 'As used in the text, what does the word "sharp" most nearly mean?',
          choices: ['steep', 'pointed', 'clever', 'harsh-sounding'],
          correct: 0,
          explanation:
            'The second sentence describes the decline: counts fell from "more than two hundred" to "fewer than fifty," a drop of roughly three-quarters. "Sharp" therefore describes the size of the decrease, so “steep” is correct. “pointed” is the physical meaning of "sharp" (like a knife), “clever” is the meaning in "a sharp student," and “harsh-sounding” is the meaning in "a sharp cry"; none of them can describe a change in numbers.',
          hint: 'Look at the numbers in the second sentence. What kind of decline do they show?',
          traps: {
            1: {
              type: 'TRAP',
              why: '"Pointed" is the knife meaning of "sharp." A drop in bird counts has no point; the word here describes how big and sudden the fall was.',
            },
            2: {
              type: 'METHOD',
              why: 'You picked a familiar meaning ("a sharp student") instead of testing it in the sentence. A decline in numbers cannot be clever.',
            },
            3: {
              type: 'METHOD',
              why: 'This is the meaning in "a sharp cry." Swap it into the sentence and a "harsh-sounding decline" makes no sense with numbers.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          passage:
            'Novelist Teodoro Alves is known for his ______ prose: his sentences are short and plain, stripped of decoration, and he rarely uses more than a dozen words to describe even the most dramatic scene.',
          stem: 'Which choice completes the text with the most logical and precise word or phrase?',
          choices: ['ornate', 'confusing', 'spare', 'humorous'],
          correct: 2,
          explanation:
            'After the colon, the text describes Alves\'s sentences as "short and plain, stripped of decoration," so his prose is “spare,” meaning lean and without excess. “ornate” means heavily decorated, the opposite of the description. “confusing” is not supported; short, plain sentences suggest clarity. “humorous” describes tone, and the text says nothing about Alves being funny.',
          hint: 'The colon introduces a description of the prose. Which word sums up "short," "plain" and "stripped of decoration"?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'Fancy prose may be what you expect from a novelist, but the text says his sentences are "stripped of decoration," the opposite of ornate.',
            },
            1: {
              type: 'TRAP',
              why: 'Nothing says readers find his writing hard to follow; short, plain sentences point to clarity, not confusion.',
            },
            3: {
              type: 'TRAP',
              why: 'Humor is about tone, and the text only describes length and plainness. Nothing suggests Alves is funny.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          passage:
            "When conservators removed the yellowed varnish from an eighteenth-century portrait, they discovered that mold had begun to spread across the back of the canvas. Treating the painting with a mild fungicide arrested the mold's growth, and the conservators were then able to repair the damaged areas without worrying that the problem would return.",
          stem: 'As used in the text, what does the word "arrested" most nearly mean?',
          choices: ['captured', 'attracted', 'accelerated', 'halted'],
          correct: 3,
          explanation:
            'The fungicide treatment let the conservators repair the painting "without worrying that the problem would return," which means the mold stopped growing. "Arrested" therefore means “halted.” “captured” is the familiar police meaning of "arrested," but growth cannot be taken into custody. “accelerated” is the opposite: speeding up the mold would make the repairs pointless. “attracted” would mean the fungicide drew the mold toward it, which the text never suggests.',
          hint: 'What did the treatment do to the mold that allowed the repairs to go forward safely?',
          traps: {
            0: {
              type: 'METHOD',
              why: 'You went with the everyday police meaning of "arrested." Mold growth cannot be taken into custody; in context the word means stopped.',
            },
            1: {
              type: 'TRAP',
              why: 'A fungicide drawing mold toward it is never suggested, and it would not let conservators stop worrying about the problem returning.',
            },
            2: {
              type: 'MISREAD',
              why: 'Speeding up the mold is the opposite of what happened: the treatment let repairs go ahead "without worrying that the problem would return."',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          passage:
            'Economic historian Lila Brandt argues that small rural banks were not merely ______ to the farm economy of the 1920s but central to it: in many counties, they were the only source of the credit that farmers needed to buy seed and equipment.',
          stem: 'Which choice completes the text with the most logical and precise word or phrase?',
          choices: ['incidental', 'essential', 'hostile', 'identical'],
          correct: 0,
          explanation:
            'The structure "not merely ______ … but central" sets up a contrast: the blank must name a smaller, less important role than "central." “incidental,” meaning minor or secondary, fits that contrast, and the evidence about banks being "the only source of the credit" supports Brandt\'s upgrade to "central." “essential” is tempting because it agrees with Brandt\'s view, but it means nearly the same as "central," so the "not merely … but" contrast would collapse. “hostile” introduces opposition that the text never mentions, and “identical” makes no sense, since a bank cannot be the same thing as an economy.',
          hint: 'The phrase "not merely ______ … but central" needs a contrast. Should the blank be bigger or smaller than "central"?',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'This matches Brandt’s overall view, but "not merely ______ but central" needs a contrast. "Essential" means about the same as "central."',
            },
            2: {
              type: 'TRAP',
              why: 'Nothing in the text suggests banks opposed the farm economy; they supplied the credit farmers needed.',
            },
            3: {
              type: 'TRAP',
              why: 'A bank cannot be the same thing as an economy, and "identical" sets up no contrast with "central."',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          passage:
            'The leaves of the Venus flytrap snap shut only when the trigger hairs inside them are touched twice within a short interval, roughly twenty seconds. This mechanism allows the plant to ______ living prey, which tends to brush against the hairs repeatedly, from false alarms such as a single falling raindrop.',
          stem: 'Which choice completes the text with the most logical and precise word or phrase?',
          choices: ['alternate', 'distinguish', 'negotiate', 'hesitate'],
          correct: 1,
          explanation:
            'The double-touch rule lets the plant tell two situations apart: moving prey touches the hairs repeatedly, while a raindrop touches only once. To “distinguish” prey from false alarms means exactly that. “alternate” would mean switching back and forth between prey and raindrops. “negotiate” suggests bargaining or making one\'s way through something. “hesitate” captures the idea of the plant waiting, but it does not work grammatically or logically with "living prey … from false alarms."',
          hint: 'The plant is responding differently to two kinds of touches. What is it doing with those two kinds?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Two kinds of touch are mentioned, so switching back and forth may seem to fit, but the plant is telling them apart, not alternating between them.',
            },
            2: {
              type: 'TRAP',
              why: '"Negotiate" sounds sophisticated, but it means bargaining or working your way through something, not separating prey from raindrops.',
            },
            3: {
              type: 'METHOD',
              why: 'The plant does wait for a second touch, but you matched a nearby idea instead of testing the word: "hesitate living prey from false alarms" does not work.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          passage:
            "In Ama Serwah's novel *The Salt Road*, the narrator's grandmother rarely speaks about her childhood, and when she does, her accounts are brief and ______, leaving out names, dates and places, so the narrator must piece the story together from fragments.",
          stem: 'Which choice completes the text with the most logical and precise word or phrase?',
          choices: ['exaggerated', 'cheerful', 'elliptical', 'repetitive'],
          correct: 2,
          explanation:
            'The grandmother\'s accounts are "brief" and leave out "names, dates and places," forcing the narrator to work from "fragments." “elliptical” describes speech that omits parts and leaves gaps, which is exactly what the text describes. “exaggerated” suggests adding or inflating details, the opposite of leaving them out. “cheerful” describes mood, which the text never addresses. “repetitive” might seem possible for an older storyteller, but the problem described is missing information, not information said again and again.',
          hint: "What do the grandmother's stories lack? Look for a word that describes that specific quality.",
          traps: {
            0: {
              type: 'MISREAD',
              why: 'Exaggeration adds or inflates details, but the text says her accounts leave out names, dates and places.',
            },
            1: {
              type: 'TRAP',
              why: 'Mood is never described. The text is about what her stories lack, not whether they are happy.',
            },
            3: {
              type: 'TRAP',
              why: 'Older storytellers may repeat themselves, but the problem here is missing information, not the same story told again.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          passage:
            'Built on a ridge high above the river valley, the fortress was positioned to command the only road between the two kingdoms. From its towers, soldiers could watch every traveler for miles, and in times of war the garrison could close the route entirely.',
          stem: 'As used in the text, what does the word "command" most nearly mean?',
          choices: ['instruct', 'deserve', 'lead', 'dominate'],
          correct: 3,
          explanation:
            'The second sentence shows what "command" means here: from the fortress, soldiers could watch every traveler and "close the route entirely." The fortress had a controlling position over the road, so it could “dominate” it. “instruct” and “lead” are meanings of "command" that apply to people, such as an officer giving orders to troops, but a building cannot give orders to a road. “deserve” matches the sense of "command respect," which does not fit a fortress overlooking a route.',
          hint: 'Read the second sentence. What could the fortress do to the road because of where it was built?',
          traps: {
            0: {
              type: 'METHOD',
              why: 'You took the meaning of "command" that fits officers and troops. A fortress cannot give instructions to a road; it controls it.',
            },
            1: {
              type: 'TRAP',
              why: 'This is the sense in "command respect." A fortress does not deserve a road; the next sentence shows it controls who travels on it.',
            },
            2: {
              type: 'TRAP',
              why: 'Leading is what a commander does with people. The fortress does not lead the road anywhere; it watches over and can close it.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          passage:
            "Critics have long described the composer's late string quartets as austere, but musicologist Petra Lindqvist considers this characterization ______. The works' sparse textures, she notes, conceal intricate harmonic shifts that reward close listening; their apparent severity is only a surface feature, not the whole of the music.",
          stem: 'Which choice completes the text with the most logical and precise word or phrase?',
          choices: ['reductive', 'apt', 'unprecedented', 'derivative'],
          correct: 0,
          explanation:
            'Lindqvist does not deny that the quartets have "sparse textures" and "apparent severity," but she says calling them austere captures "only a surface feature" and misses their "intricate harmonic shifts." A label that oversimplifies something complex is “reductive.” “apt” means fitting, which contradicts the "but" that introduces her objection. “unprecedented” would mean critics had never described music this way before, which has nothing to do with her point. “derivative” means unoriginal and is often used of music, but Lindqvist is criticizing the critics\' description as incomplete, not as copied.',
          hint: 'Lindqvist accepts part of the description but says it leaves something important out. What do you call a label that oversimplifies?',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'The "but" shows Lindqvist objects to calling the quartets austere. Calling the label fitting would mean she agrees with the critics.',
            },
            2: {
              type: 'TRAP',
              why: 'Her point is not that the description is new; critics have used it "long." She says it oversimplifies the music.',
            },
            3: {
              type: 'TRAP',
              why: '"Derivative" is a common word in music criticism, but she faults the label for leaving things out, not for being copied.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'HARD',
          passage:
            'Some historians have treated the diaries of the nineteenth-century merchant Jonas Wren as a straightforward record of his daily trade. Historian Celia Marsh, however, points out that Wren revised the diaries extensively in old age, inserting commentary that casts his younger self in a consistently flattering light. The diaries, she argues, are better read as a ______ document than as a neutral ledger.',
          stem: 'Which choice completes the text with the most logical and precise word or phrase?',
          choices: ['spontaneous', 'tendentious', 'counterfeit', 'mercantile'],
          correct: 1,
          explanation:
            'Marsh contrasts the diaries with "a neutral ledger" because Wren added commentary that makes him look good. A document written to promote a particular point of view is “tendentious.” “counterfeit” is too strong: Marsh says Wren revised and slanted genuine diaries, not that he forged them. “spontaneous” is the opposite of what she describes, since the revisions were made deliberately, years later. “mercantile” means related to trade, which is true of the diaries\' subject but does not create the needed contrast with "neutral."',
          hint: 'The blank must contrast with "neutral." Also consider how far Marsh actually goes: does she say the diaries are fake, or slanted?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'Wren revised the diaries deliberately, years later, so they are the opposite of spontaneous.',
            },
            2: {
              type: 'TRAP',
              why: 'This goes too far. Marsh says Wren slanted genuine diaries in his own favor, not that he forged them.',
            },
            3: {
              type: 'TRAP',
              why: 'The diaries are about trade, so this is true, but it does not contrast with "neutral," which the blank must do.',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          passage:
            'Marine chemists have found that seagrass meadows can temper the effects of ocean acidification on nearby shellfish. As seagrass photosynthesizes, it draws carbon dioxide out of the surrounding water and locally raises its pH. The researchers caution, however, that this buffering is modest and varies with the time of day; it cannot offset the global trend.',
          stem: 'As used in the text, what does the word "temper" most nearly mean?',
          choices: ['toughen', 'obscure', 'lessen', 'reverse'],
          correct: 2,
          explanation:
            'The seagrass raises the water\'s pH locally, which partly counteracts acidification, but the researchers call the effect "modest" and say it "cannot offset the global trend." That describes reducing an effect without eliminating it, so "temper" means “lessen.” “toughen” is the meaning of tempering steel or glass, which does not apply to an effect. “reverse” overstates the result; the text says the buffering cannot offset the trend. “obscure” would mean the seagrass merely hides the effects, but the text describes a real chemical change in the water.',
          hint: 'The last sentence limits how much the seagrass can do. Which choice matches an effect that helps but only partly?',
          traps: {
            0: {
              type: 'METHOD',
              why: 'Tempering steel or glass makes it tougher, but you cannot toughen an effect. In context, the seagrass reduces the damage.',
            },
            1: {
              type: 'TRAP',
              why: 'Obscuring would only hide the effects. The text describes a real chemical change: the seagrass raises the water’s pH.',
            },
            3: {
              type: 'TRAP',
              why: 'Too strong: the researchers call the buffering "modest" and say it cannot offset the global trend, so it does not reverse anything.',
            },
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────── Text Structure and Purpose
    {
      slug: 'text-structure-purpose',
      title: 'Text Structure and Purpose',
      description:
        'Identify why an author wrote a text, how its parts are arranged, and what job a particular sentence does.',
      lesson: {
        title: 'Text Structure and Purpose: Read Like the Author',
        summary:
          'Every sentence in an SAT passage has a job. Describe each job in a few plain words, and the right answer will be the choice that matches your description.',
        objectives: [
          'Summarize the main purpose of a short text in your own words',
          'Map the structure of a text sentence by sentence',
          'Explain the function of a single bolded sentence in relation to the sentences around it',
          'Avoid choices that are too broad, too narrow, or too extreme',
        ],
        minutes: 11,
        intro:
          'Most reading questions ask *what* a text says. These ask *why* the author wrote it and *how* it is built. You will see three versions: "Which choice best states the main purpose of the text?", "Which choice best describes the overall structure of the text?" and "Which choice best describes the function of the bolded sentence in the text as a whole?" All three reward the same habit: noticing what each sentence is doing, not just what it says.',
        testTip:
          'These questions appear right after Words in Context in each module. Answer choices are written in abstract language ("It presents a claim and then qualifies it"), so practice translating the passage into that kind of language yourself before you read the choices.',
        concept: {
          heading: 'Label the job of each sentence',
          paragraphs: [
            'Read the passage once and give each sentence a short label: *background*, *common view*, *claim*, *evidence*, *example*, *contrast*, *concession*, *conclusion*. Notice signal words: "however" and "but" introduce a turn, "for example" introduces support, "therefore" introduces a conclusion.',
            'For **main purpose**, ask what the passage as a whole is trying to do: describe, explain, argue, challenge, compare. The right answer covers the whole text, not just one detail. For **overall structure**, string your labels together ("common view, then evidence against it, then the result") and look for the choice that follows the same order.',
            "For the **function of the bolded sentence**, look at the sentence right before and right after it. A sentence's function is almost always a relationship: it supports the previous claim, introduces a contrast, gives an example, or sets up an explanation.",
          ],
          table: {
            headers: ['Signal', 'Usual job'],
            rows: [
              [
                'Many people assume… / Scientists long believed…',
                'Sets up a view the author will complicate',
              ],
              ['However / But / Yet', 'Introduces a contrast or turn'],
              ['For example / In one study', 'Provides evidence or illustration'],
              ['Admittedly / Granted / acknowledges', 'Concedes a limitation'],
              ['Therefore / So / As a result', 'Draws a conclusion'],
            ],
          },
          tip: 'Every word in an answer choice must be true. If a choice says the author "criticizes" or "proves" something, find the exact sentence that does that, or eliminate the choice.',
        },
        example: {
          title: 'Worked example',
          problem:
            'For years, beekeepers blamed a single pesticide for colony losses in their region. **A three-year study, however, found that colonies also suffered when exposed to a common parasite, even in areas where the pesticide was not used.** The researchers concluded that the losses likely had several interacting causes.\n\nWhich choice best describes the function of the bolded sentence in the text as a whole?',
          steps: [
            'Label sentence 1: a common explanation (the pesticide).',
            'Label the bolded sentence: "however" signals a turn. It gives evidence that another factor matters too.',
            'Label sentence 3: the conclusion that there are several causes.',
            'Describe the function: it presents evidence that complicates the earlier explanation and leads to the final conclusion.',
          ],
          answer:
            'It presents evidence that complicates the explanation offered in the first sentence.',
        },
        reveal: {
          prompt:
            'A passage says: "Critics praised the novel\'s plot. Its real achievement, though, is its dialogue, which captures how teenagers actually talk." What is the function of the second sentence?',
          reveal:
            'It shifts attention from what critics praised to what the author considers the novel\'s greater strength. The word "though" marks the shift; the sentence does not reject the critics\' praise, it redirects emphasis.',
        },
        warning:
          'Watch for choices that are "true but too narrow" (they describe one sentence when the question asks about the whole text) and choices that are "too strong" (the passage questions a view, but the choice says it disproves it or calls it foolish).',
        recap: [
          'Label each sentence with its job.',
          'Main purpose = what the whole text does; structure = the order of the jobs.',
          'For a bolded sentence, check its relationship to the sentences next to it.',
          'Eliminate choices that are too narrow, too broad, or too extreme.',
        ],
        remember: 'Ask "what is this sentence doing?" not just "what is it saying?"',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          passage:
            'The Japanese art of kintsugi repairs broken pottery by filling its cracks with lacquer mixed with powdered gold. Rather than disguising the damage, the repair highlights it, turning each fracture into a gleaming line. Many practitioners regard the mended object as more beautiful than the original, since it now carries a visible record of its own history.',
          stem: 'Which choice best states the main purpose of the text?',
          choices: [
            'To compare kintsugi with other methods of making pottery',
            'To argue that broken pottery should be replaced rather than repaired',
            'To describe a method of repairing pottery and the attitude toward damage that it reflects',
            'To trace the history of the use of gold in Japanese art',
          ],
          correct: 2,
          explanation:
            "The first sentence explains how kintsugi works, and the next two explain the view behind it: damage is highlighted rather than hidden and is seen as part of the object's history. So the text aims “To describe a method of repairing pottery and the attitude toward damage that it reflects.” The text never discusses other methods of making pottery, so it cannot be comparing them. Replacing broken pottery is the opposite of what the text describes. Gold is mentioned only as an ingredient in the repair, not as the subject of a history.",
          hint: 'The text has two parts: how the repair is done and what people think about it. Find the choice that covers both.',
          traps: {
            0: {
              type: 'TRAP',
              why: 'The text never mentions other ways of making or fixing pottery, so there is nothing for it to compare.',
            },
            1: {
              type: 'MISREAD',
              why: 'The text praises repair that highlights damage; replacing broken pieces is the opposite of what it describes.',
            },
            3: {
              type: 'TRAP',
              why: 'Gold appears only as an ingredient in the repair. Making it the subject turns one detail into the whole purpose.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          passage:
            'For decades, many scientists regarded octopuses as strictly solitary animals that avoided one another except to mate. Then divers exploring a bay off the coast of Australia found a site where more than a dozen gloomy octopuses lived close together, sharing dens and interacting frequently. The discovery has led researchers to reconsider how social these animals can be.',
          stem: 'Which choice best describes the overall structure of the text?',
          choices: [
            "It presents a long-held view, describes an observation that complicates it, and notes how the observation has affected researchers' thinking.",
            "It describes a study's method and then criticizes the study's conclusions.",
            'It compares two species of octopus and explains why one is more social than the other.',
            'It explains a theory and then offers several examples that support it.',
          ],
          correct: 0,
          explanation:
            "Sentence one gives the long-held view (octopuses are solitary), sentence two describes an observation that runs against it (a dozen octopuses living together), and sentence three notes the effect (researchers are reconsidering). That order matches “It presents a long-held view, describes an observation that complicates it, and notes how the observation has affected researchers' thinking.” The text does not criticize any study, it discusses only one species, and the example undermines the original view rather than supporting it.",
          hint: 'Give each of the three sentences a one-word label, then find the choice that lists them in that order.',
          traps: {
            1: {
              type: 'TRAP',
              why: 'No study method is described and nothing is criticized; the observation leads researchers to rethink their view.',
            },
            2: {
              type: 'TRAP',
              why: 'Only one kind of octopus, the gloomy octopus, is discussed, so the text cannot be comparing two species.',
            },
            3: {
              type: 'MISREAD',
              why: 'The observation works against the opening view instead of supporting it, so "examples that support it" gets the relationship backward.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          passage:
            'Many people assume that the first public libraries in the United States were founded and paid for by wealthy donors. **In fact, one of the earliest, established in Peterborough, New Hampshire, in 1833, was funded with money raised through town taxes.** That model of public support would later spread to cities and towns across the country.',
          stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
          choices: [
            'It introduces the main claim that the rest of the text argues against.',
            'It provides an example that runs counter to a common assumption.',
            'It explains why wealthy donors stopped funding libraries.',
            'It summarizes the evidence presented in the rest of the text.',
          ],
          correct: 1,
          explanation:
            'The first sentence states an assumption (libraries were funded by wealthy donors), and the bolded sentence, beginning "In fact," offers a specific case funded by taxes instead. It therefore “provides an example that runs counter to a common assumption.” The rest of the text builds on the bolded sentence rather than arguing against it. The text never says donors stopped funding libraries, and the bolded sentence comes before, not after, the rest of the discussion, so it is not a summary.',
          hint: 'Compare the bolded sentence with the first sentence. What do the words "In fact" signal?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'This is the job of the first sentence. The bolded sentence answers the assumption, and the rest of the text builds on it.',
            },
            2: {
              type: 'TRAP',
              why: 'The text never says wealthy donors stopped funding libraries; it shows one library that was funded by taxes instead.',
            },
            3: {
              type: 'TRAP',
              why: 'A summary would come at the end and pull points together. The bolded sentence gives one new example before the final sentence.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          passage:
            'The kitchen was the only warm room in the farmhouse that winter. Every evening the family crowded around the iron stove: the children did their lessons on the bread board, their father mended harnesses, and their mother read aloud from whatever book the traveling peddler had last left behind. Outside, snow piled against the windows, but no one seemed to notice.',
          stem: 'Which choice best states the main purpose of the text?',
          choices: [
            'To explain why the family eventually decided to leave the farm',
            'To describe the work the father did to support the family',
            'To introduce a conflict between the parents and their children',
            'To depict a scene of shared comfort during a harsh winter',
          ],
          correct: 3,
          explanation:
            "The passage shows the whole family gathered in the one warm room, each absorbed in an activity, while the snow outside goes unnoticed. Its purpose is “To depict a scene of shared comfort during a harsh winter.” Nothing suggests the family leaves the farm. The father's harness-mending is one detail among several, so focusing on his work is too narrow. The family members are peacefully together, so there is no conflict.",
          hint: "Think about the overall feeling the scene creates, not one family member's activity.",
          traps: {
            0: {
              type: 'TRAP',
              why: 'Nothing in the scene hints that the family leaves the farm. This adds a plot point the text does not support.',
            },
            1: {
              type: 'TRAP',
              why: 'Mending harnesses is one detail among several. Focusing on the father is too narrow for the purpose of the whole scene.',
            },
            2: {
              type: 'MISREAD',
              why: 'The family members are peacefully absorbed together around the stove; nothing shows tension between parents and children.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          passage:
            'Honeybees tell nestmates where to find food by performing a "waggle dance," in which the angle of the dance indicates direction and its duration indicates distance. Biologists have long debated whether this behavior is entirely innate or partly learned. **In one experiment, bees raised without older bees to observe produced dances with noticeably more errors than bees raised in normal colonies.** Over time, the isolated bees improved, but their distance signals never fully matched those of their normally raised peers.',
          stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
          choices: [
            'It presents evidence that bears on the debate described in the previous sentence.',
            'It introduces a new debate that the rest of the text resolves.',
            'It explains how bees use the dance to indicate the direction of food.',
            'It challenges the claim that the waggle dance communicates distance.',
          ],
          correct: 0,
          explanation:
            'The sentence before the bolded one raises a question: is the dance innate or partly learned? The bolded sentence reports an experiment suggesting that observing older bees matters, which is evidence about that question. So it “presents evidence that bears on the debate described in the previous sentence.” It does not start a new debate; it addresses the existing one. How the dance shows direction is explained in the first sentence, not the bolded one. Nothing in the bolded sentence questions that the dance communicates distance; the final sentence actually assumes it does.',
          hint: 'Look at the sentence just before the bolded one. What question does it raise?',
          traps: {
            1: {
              type: 'TRAP',
              why: 'The bolded sentence does not start a new debate. It reports evidence on the innate-or-learned question already raised.',
            },
            2: {
              type: 'MISREAD',
              why: 'How the dance shows direction is explained in the first sentence, not the bolded one, which reports an experiment.',
            },
            3: {
              type: 'TRAP',
              why: 'Nothing in the bolded sentence questions that the dance signals distance; the last sentence even assumes it does.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          passage:
            'When the city of Linden Falls replaced several lanes of street parking with protected bike lanes, local shop owners worried that losing parking spaces would drive customers away. A year later, an analysis by urban planner Rosa Ibáñez found that sales at shops along the redesigned streets had risen slightly, while sales on comparable streets elsewhere in the city had stayed flat. Ibáñez notes that cyclists tend to spend less per visit than drivers do but visit more often.',
          stem: 'Which choice best states the main purpose of the text?',
          choices: [
            'To argue that cities should eliminate street parking in commercial areas',
            'To report findings that run counter to a concern about a change to city streets',
            'To explain why cyclists spend less money per visit than drivers do',
            'To compare the spending habits of residents of different cities',
          ],
          correct: 1,
          explanation:
            "The text describes a worry (losing parking would hurt sales), then reports an analysis showing sales actually rose slightly, with a possible reason. Its purpose is “To report findings that run counter to a concern about a change to city streets.” The text reports one city's results; it never recommends that all cities eliminate parking, so that choice is too strong. Cyclists spending less per visit is a supporting detail, not the main point, and the text does not explain why they spend less. Only one city is discussed.",
          hint: 'What did shop owners expect, and what actually happened?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Too extreme: the text reports one city’s results and never recommends that all cities remove street parking.',
            },
            2: {
              type: 'TRAP',
              why: 'Cyclists spending less per visit is a supporting detail, and the text does not explain why. It is not the main point.',
            },
            3: {
              type: 'MISREAD',
              why: 'The comparison is between streets within Linden Falls, not between cities, and it is about shop sales, not residents.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          passage:
            'Photographer Ines Varga is best known for her large color prints of empty public swimming pools. Critics at first dismissed the series as merely decorative, praising its bright palette but finding little meaning in it. Later reviewers noticed, however, that every pool Varga photographed had been closed because of municipal budget cuts, and they began to read the images as a quiet commentary on the decline of shared public spaces.',
          stem: 'Which choice best describes the overall structure of the text?',
          choices: [
            'It introduces an artist, describes her technique in detail, and explains why she later abandoned it.',
            "It presents two critical views of an artist's work and argues that the first view is correct.",
            'It identifies a body of work, reports an early critical response to it, and then presents a later interpretation that found more significance in it.',
            'It describes a problem with public funding and proposes art as a way to solve it.',
          ],
          correct: 2,
          explanation:
            'The passage first names Varga\'s series of pool photographs, then gives early critics\' view (decorative, little meaning), and then, after "however," gives later reviewers\' reading (a commentary on public spaces). That sequence is captured by “It identifies a body of work, reports an early critical response to it, and then presents a later interpretation that found more significance in it.” The text never says Varga abandoned her technique. It does not side with the first view; if anything, the "however" suggests the later reading is more insightful. Budget cuts are part of the later interpretation, but the text proposes no solution.',
          hint: 'Track the "however." How does the second group of critics differ from the first?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'The text never says Varga changed or abandoned her approach, and it does not describe her technique in detail.',
            },
            1: {
              type: 'MISREAD',
              why: 'The "however" introduces the later reading as the more insightful one, so saying the text favors the first view reverses it.',
            },
            3: {
              type: 'TRAP',
              why: 'Budget cuts are part of the later interpretation, but the text proposes no solution to anything.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          passage:
            'Many harbor structures built by the ancient Romans have survived roughly two thousand years of pounding waves, while modern concrete exposed to seawater can begin to crumble within decades. **Geologists studying samples of the Roman material have traced the difference partly to the volcanic ash the Romans mixed into their concrete.** When seawater seeps into the ancient concrete, it reacts with the ash to form new minerals that strengthen the material over time.',
          stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
          choices: [
            'It raises doubts about how old the Roman structures actually are.',
            'It describes the process by which modern concrete is manufactured.',
            'It summarizes a criticism of the research discussed in the final sentence.',
            'It introduces an explanation for the contrast noted in the previous sentence.',
          ],
          correct: 3,
          explanation:
            'The first sentence sets up a contrast: Roman marine concrete lasts, while modern concrete in seawater can crumble. The bolded sentence points to a cause of "the difference," the volcanic ash, and the final sentence explains how the ash works. So it “introduces an explanation for the contrast noted in the previous sentence.” The text accepts the structures\' age rather than doubting it. The bolded sentence is about Roman concrete, not how modern concrete is made. The final sentence elaborates on the research; it does not criticize it.',
          hint: 'What does "the difference" in the bolded sentence refer to?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'The text accepts that the Roman structures are about two thousand years old; nothing questions their age.',
            },
            1: {
              type: 'MISREAD',
              why: 'The bolded sentence is about what was in Roman concrete. Modern concrete appears only in the contrast in the first sentence.',
            },
            2: {
              type: 'TRAP',
              why: 'The final sentence expands on the research by explaining how the ash works; it does not criticize anything.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          passage:
            'Mrs. Adeyemi had taught piano in the same front room for forty years. The instrument\'s ivory keys had yellowed, and its middle C stuck in damp weather, but she turned down every offer to replace it. "A new piano," she told her students, "would not know your mistakes the way this one does."',
          stem: 'Which choice best states the main purpose of the text?',
          choices: [
            "To suggest that a character's attachment to an old instrument is bound up with her long history of teaching on it",
            'To show that a character cannot afford to replace a worn-out instrument',
            'To criticize a teacher for ignoring the needs of her students',
            'To explain how pianos deteriorate in damp weather',
          ],
          correct: 0,
          explanation:
            'The text stresses the forty years Mrs. Adeyemi has taught in the room, her refusal to replace the flawed piano, and her remark that a new piano "would not know your mistakes." Together these details suggest her attachment comes from the shared history of teaching, as in “To suggest that a character\'s attachment to an old instrument is bound up with her long history of teaching on it.” She turns down "every offer," so cost is not the issue. Her remark is affectionate toward her students, not neglectful. The sticking key is a detail that shows the piano\'s age, not the subject of the passage.',
          hint: 'Focus on her final remark. Why does she want to keep this particular piano?',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'She turns down "every offer" to replace the piano, so cost is not what keeps her from getting a new one.',
            },
            2: {
              type: 'MISREAD',
              why: 'Her remark about the piano knowing "your mistakes" is affectionate toward her students, not neglectful of them.',
            },
            3: {
              type: 'TRAP',
              why: 'The sticking key is a detail showing the piano’s age. Damp weather is not the subject of the passage.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          passage:
            "It is often claimed that children raised with two languages develop vocabulary more slowly than children raised with one. Psychologist Hana Ruiz contends that this conclusion rests on a measurement problem: many studies count only the words a child knows in a single language. When Ruiz's team counted words across both of a child's languages, bilingual children's total vocabularies matched or exceeded those of their monolingual peers. Ruiz acknowledges, though, that bilingual children may still know fewer words in any one language, which could matter in classrooms where only that language is used.",
          stem: 'Which choice best describes the overall structure of the text?',
          choices: [
            'It describes a widely held belief, presents evidence that confirms it, and then proposes a new method for testing it.',
            "It identifies a common conclusion, explains a researcher's critique of how that conclusion was reached and the results of her alternative approach, and notes a qualification she accepts.",
            "It reports a researcher's finding, describes several criticisms of that finding, and concludes that the criticisms are unfounded.",
            'It compares two methods of measuring vocabulary and argues that neither produces reliable results.',
          ],
          correct: 1,
          explanation:
            "The text moves through four steps: a common claim (bilingual children are slower), Ruiz's critique of the method behind it (counting one language only), her team's different results (total vocabularies match or exceed), and a limitation she \"acknowledges.\" That is exactly “It identifies a common conclusion, explains a researcher's critique of how that conclusion was reached and the results of her alternative approach, and notes a qualification she accepts.” Ruiz's evidence challenges the belief rather than confirming it. No one criticizes Ruiz's finding in the text; the qualification comes from Ruiz herself. The text does compare two ways of counting, but it presents Ruiz's method as more informative, not as unreliable.",
          hint: 'There are four sentences. Label each one, paying close attention to who "acknowledges" the limitation in the last sentence.',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'Ruiz’s results challenge the belief that bilingual children lag behind; they do not confirm it.',
            },
            2: {
              type: 'MISREAD',
              why: 'No one criticizes Ruiz’s finding. The limitation in the last sentence is one Ruiz herself acknowledges.',
            },
            3: {
              type: 'TRAP',
              why: 'Two ways of counting are compared, but Ruiz presents hers as more informative, not both as unreliable.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'HARD',
          passage:
            'Architect Seo-yeon Park designs libraries with unusually low ceilings in their reading rooms, a choice that has puzzled visitors accustomed to grand, vaulted halls. Park explains that high ceilings can make readers feel small and exposed, whereas lower ones create a sense of shelter that supports concentration. **Yet the entrance halls of her buildings are tall and flooded with light.** The contrast, she says, is intentional: visitors pass through an expansive space before arriving somewhere intimate, so that the reading room feels like a refuge.',
          stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
          choices: [
            "It offers evidence that Park's reasoning about ceiling height is flawed.",
            "It explains why visitors have been puzzled by Park's reading rooms.",
            "It notes a feature of Park's buildings that seems to conflict with her stated preference, a feature the next sentence reveals to be part of her design.",
            "It shifts the discussion from Park's libraries to the other types of buildings she designs.",
          ],
          correct: 2,
          explanation:
            'After Park explains her preference for low ceilings, "Yet" introduces tall entrance halls, which look like an inconsistency. The next sentence resolves it: "The contrast, she says, is intentional." So the bolded sentence “notes a feature of Park\'s buildings that seems to conflict with her stated preference, a feature the next sentence reveals to be part of her design.” The apparent conflict is resolved, not used to show her reasoning is flawed. Visitors\' puzzlement is explained by the first sentence (they expect grand halls), not the bolded one. The entrance halls belong to the same libraries, so the topic has not shifted to other buildings.',
          hint: 'The bolded sentence begins with "Yet." Read the sentence that follows it before deciding what job it does.',
          traps: {
            0: {
              type: 'TRAP',
              why: 'The tall halls look like a contradiction, but if you read on, the next sentence shows they are part of her plan, not a flaw.',
            },
            1: {
              type: 'MISREAD',
              why: 'Visitors’ puzzlement is explained in the first sentence (they expect grand halls), not by the bolded sentence.',
            },
            3: {
              type: 'TRAP',
              why: 'The entrance halls belong to the same libraries, so the discussion never moves to other kinds of buildings.',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          passage:
            'Because fossils of soft-bodied organisms are rare, some paleontologists have inferred that such creatures were uncommon in ancient ecosystems. Paleontologist Okon Eze cautions against this inference. Soft tissues decay rapidly, he notes, and are preserved only under unusual conditions, such as rapid burial in oxygen-poor sediment. The scarcity of soft-bodied fossils, Eze argues, may therefore reveal more about the circumstances of preservation than about the makeup of ancient life.',
          stem: 'Which choice best states the main purpose of the text?',
          choices: [
            'To describe the specific conditions under which several well-known soft-bodied fossils were preserved',
            'To argue that soft-bodied organisms were the most common form of ancient life',
            'To explain why paleontologists have stopped searching for soft-bodied fossils',
            'To question an inference by suggesting that the evidence it relies on may be shaped by how fossils form',
          ],
          correct: 3,
          explanation:
            "The text presents an inference (rare fossils mean rare organisms), then Eze's argument that rarity may reflect preservation conditions instead. Its purpose is “To question an inference by suggesting that the evidence it relies on may be shaped by how fossils form.” Preservation conditions are mentioned only in general terms to support Eze's point; no particular fossils are described. Arguing that soft-bodied organisms were \"the most common\" overstates Eze's claim, which is only that their scarcity in the record may be misleading. Nothing suggests paleontologists have stopped searching.",
          hint: 'Eze is not making a claim about how common soft-bodied creatures were. What is he saying about the evidence?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Preservation conditions are mentioned only in general terms to back up Eze’s point. No particular fossils are described.',
            },
            1: {
              type: 'TRAP',
              why: 'Too extreme: Eze says only that the scarcity of fossils may be misleading, not that soft-bodied life was the most common.',
            },
            2: {
              type: 'TRAP',
              why: 'Nothing in the text says paleontologists have stopped searching. This adds a claim the text never makes.',
            },
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────── Cross-Text Connections
    {
      slug: 'cross-text-connections',
      title: 'Cross-Text Connections',
      description:
        'Compare two short texts on the same topic and predict how one author would respond to the other.',
      lesson: {
        title: 'Cross-Text Connections: Put the Authors in Conversation',
        summary:
          "Find each text's main claim, then decide how they relate: agree, disagree, or agree in part. The right answer reflects exactly that relationship.",
        objectives: [
          'Summarize the main claim of each of two paired texts',
          'Classify the relationship between the texts as agreement, disagreement, or partial agreement',
          'Predict how one author would respond to a specific claim in the other text',
          'Reject responses that go beyond what an author actually says',
        ],
        minutes: 12,
        intro:
          "Cross-Text Connections questions give you two short passages, labeled Text 1 and Text 2, about the same topic. Usually Text 1 presents a view or finding and Text 2 offers a researcher's reaction, new evidence, or a different interpretation. The question asks how one author would respond to the other, what they would agree on, or how they differ. Think of it as staging a short conversation between two experts.",
        testTip:
          'There is usually one Cross-Text question per module, and the texts are short. Before reading the choices, write a one-line summary of each text and a one-word relationship (agree / disagree / partly). Most wrong choices get the relationship wrong or make an author say more than the text supports.',
        concept: {
          heading: 'Summarize, relate, predict',
          paragraphs: [
            "Step 1: Summarize each text in a sentence. What is Text 1's claim? What is Text 2's claim, and what evidence does it use?",
            'Step 2: Find the point of contact. The question usually points to something specific, such as "the claim in Text 1" or "the researchers\' conclusion." Locate exactly that idea and ask how Text 2\'s author would view it.',
            'Step 3: Pick the relationship. SAT pairs are often *partial agreement*: Text 2 accepts the facts in Text 1 but disputes the conclusion, or agrees with the conclusion only for some cases. Words like "acknowledges," "agrees that … but," and "cautions" are strong signals of a qualified response.',
          ],
          list: [
            'Full disagreement: Text 2 rejects the claim and gives contrary evidence.',
            'Partial agreement: Text 2 accepts the evidence but offers a different explanation, or limits the claim.',
            'Agreement: both texts support the same idea (often tested with "both authors would agree").',
          ],
          tip: 'The correct answer is usually the most measured one. Authors on the SAT "question," "complicate" or "qualify" far more often than they "prove wrong" or "dismiss."',
        },
        example: {
          title: 'Worked example',
          problem:
            '**Text 1**\nMany schools have banned phones during class, citing studies that link phone use to lower test scores.\n\n**Text 2**\nEducation researcher Omar Haddad agrees that phones can distract students but notes that most of those studies were conducted with university students. He argues that schools should study the effects on younger students before treating the findings as settled.\n\nBased on the texts, how would Haddad (Text 2) most likely respond to the reasoning in Text 1?',
          steps: [
            'Text 1: schools ban phones because studies link phones to lower scores.',
            'Text 2: Haddad agrees phones distract, but the studies used university students, so the results may not apply to younger students.',
            'Relationship: partial agreement. He does not say the bans are wrong; he says the evidence may not fit the population.',
            'Predict: He would say the schools are relying on evidence that may not apply to their students.',
          ],
          answer:
            'He would argue that the studies cited may not apply to the younger students the bans affect.',
        },
        reveal: {
          prompt:
            "Text 1 says a drug lowered blood pressure in a trial. Text 2's researcher says the trial lasted only six weeks and that long-term effects are unknown. Does Text 2 disagree with Text 1?",
          reveal:
            'Only partly. Text 2 does not deny the result; it limits what can be concluded from it. The best answer would say something like "the finding may not show long-term effectiveness," not "the drug does not work."',
        },
        warning:
          "Do not pick a choice just because it is true according to Text 2. The question asks how Text 2's author would respond to a particular idea in Text 1, so the right answer must connect the two texts.",
        recap: [
          'Summarize each text in one sentence.',
          'Locate the exact idea the question asks about.',
          'Decide: agree, disagree, or partly agree.',
          'Prefer measured responses that stay within what the author says.',
        ],
        remember:
          'Two authors, one conversation: get the relationship right and the answer follows.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          passage:
            '**Text 1**\nMany teachers assign homework every night, believing that regular practice helps students remember what they learn in class. Supporters of nightly homework argue that even short assignments build study habits that benefit students at every grade level.\n\n**Text 2**\nEducation researcher Lena Ortiz reviewed dozens of studies on homework. She found that homework was linked to higher test scores among high school students but showed little measurable benefit for students in elementary school. Ortiz suggests that elementary schools reconsider nightly assignments.',
          stem: "Based on the texts, how would Ortiz (Text 2) most likely respond to the supporters' view described in Text 1?",
          choices: [
            'She would argue that the view may hold for older students but is not well supported for elementary students.',
            'She would agree that nightly homework improves test scores at all grade levels.',
            'She would claim that homework harms the study habits of high school students.',
            'She would recommend that teachers assign longer homework to make it more effective.',
          ],
          correct: 0,
          explanation:
            'Supporters in Text 1 say homework benefits students "at every grade level." Ortiz found benefits for high school students but "little measurable benefit" in elementary school. She would therefore say the view “may hold for older students but is not well supported for elementary students.” Agreeing that homework helps at all grade levels ignores her elementary-school finding. She never says homework harms older students; she found it helped them. Nothing in Text 2 mentions the length of assignments.',
          hint: 'Ortiz\'s findings differ depending on the age of the students. How does that fit with "every grade level"?',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'This is the supporters’ view from Text 1. Ortiz found little benefit in elementary school, so she would not say it helps at all grades.',
            },
            2: {
              type: 'TRAP',
              why: 'Ortiz found that homework was linked to higher scores for high school students; she never says it harms them.',
            },
            3: {
              type: 'TRAP',
              why: 'The length of assignments never comes up in Text 2, so this response has no support.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          passage:
            "**Text 1**\nBefore any spacecraft visited Pluto, some scientists expected its surface to be uniform and inactive: a small, frozen world, far from the Sun, that had changed little in billions of years.\n\n**Text 2**\nWhen the New Horizons spacecraft flew past Pluto in 2015, its images revealed a vast plain of nitrogen ice with no visible impact craters, a sign that the surface there has been reshaped relatively recently. Scientists now think that slowly flowing glaciers and other processes are still altering Pluto's landscape.",
          stem: 'Based on the texts, how would the scientists in Text 2 most likely respond to the expectation described in Text 1?',
          choices: [
            "They would agree that Pluto's surface has changed little in billions of years.",
            "They would say that the New Horizons images show Pluto's surface to be more active than expected.",
            "They would argue that Pluto's great distance from the Sun makes its surface unusually warm.",
            'They would claim that Pluto has more impact craters than any other world in the solar system.',
          ],
          correct: 1,
          explanation:
            "Text 1 describes an expectation of an inactive, unchanging surface. Text 2 reports a crater-free plain and ongoing glacial activity, so its scientists would say “the New Horizons images show Pluto's surface to be more active than expected.” Agreeing that the surface has changed little contradicts Text 2. Text 2 never discusses Pluto's temperature. Text 2 points out an absence of craters on the plain, the opposite of claiming many craters.",
          hint: 'What did the images show about Pluto\'s surface, and does that fit the idea of an "inactive" world?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'This repeats the expectation in Text 1. Text 2’s scientists found a recently reshaped surface that is still changing.',
            },
            2: {
              type: 'TRAP',
              why: 'Text 2 never discusses Pluto’s temperature, and distance from the Sun would not make a surface warm.',
            },
            3: {
              type: 'MISREAD',
              why: 'Text 2 points out a plain with no visible impact craters, which is the opposite of claiming Pluto has many.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          passage:
            '**Text 1**\nSilent films are sometimes dismissed as primitive, but filmmakers of the 1920s developed a rich visual language. Without spoken dialogue, directors relied on close-ups, lighting and expressive gesture to convey emotion, and many of their techniques are still used today.\n\n**Text 2**\nFilm historian Arthur Benn argues that the arrival of synchronized sound in the late 1920s briefly set filmmaking back. Early microphones were bulky and sensitive to noise, so cameras often had to stay still, and much of the inventive camera movement of the silent era temporarily disappeared.',
          stem: 'Based on the texts, the author of Text 1 and Benn (Text 2) would most likely agree with which statement?',
          choices: [
            'Sound films immediately surpassed silent films in visual creativity.',
            'Silent films lacked techniques that later filmmakers found useful.',
            'Filmmakers of the silent era used visual techniques with considerable skill.',
            'Bulky microphones were the main reason that silent films were dismissed as primitive.',
          ],
          correct: 2,
          explanation:
            'Text 1 praises silent filmmakers\' "rich visual language," and Benn describes the "inventive camera movement of the silent era" that was lost when sound arrived. Both therefore credit silent filmmakers with visual skill, as in “Filmmakers of the silent era used visual techniques with considerable skill.” Benn says sound "set filmmaking back," so he would not say sound films immediately surpassed silent ones. Text 1 says silent-era techniques "are still used today," contradicting the claim that they lacked useful techniques. Microphones explain Benn\'s point about early sound films, not why silent films are dismissed.',
          hint: 'Look for an idea that appears, in different words, in both texts.',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Benn says sound briefly "set filmmaking back," so he would not agree that sound films were at once more creative.',
            },
            1: {
              type: 'MISREAD',
              why: 'Text 1 mentions that silent films are dismissed only to reject that view; it says their techniques are "still used today."',
            },
            3: {
              type: 'TRAP',
              why: 'This mixes details from both texts. Microphones explain Benn’s point about early sound films, not why silent films are dismissed.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          passage:
            '**Text 1**\nThe printing press, developed by Johannes Gutenberg around 1450, is often credited with rapidly spreading the ability to read across Europe. Once books could be produced quickly, the argument goes, literacy soon followed.\n\n**Text 2**\nHistorian Ruth Abara cautions that printed books remained expensive for decades after Gutenberg and that most Europeans could not read them. Literacy rates, she notes, rose slowly and unevenly over the following centuries, shaped as much by schooling and religious movements as by printing.',
          stem: 'Based on the texts, how would Abara (Text 2) most likely respond to the argument in Text 1?',
          choices: [
            'She would agree that the printing press made literacy nearly universal within a few years.',
            'She would argue that Gutenberg did not actually develop a printing press.',
            'She would claim that religious movements tried to stop the spread of printed books.',
            'She would argue that the claim overstates how quickly and how directly printing increased literacy.',
          ],
          correct: 3,
          explanation:
            'Text 1 claims printing "rapidly" spread literacy. Abara says literacy rose "slowly and unevenly" and depended on schooling and religious movements "as much" as on printing. She would say the claim “overstates how quickly and how directly printing increased literacy.” Agreeing that literacy became nearly universal within years contradicts her. She does not dispute that Gutenberg developed the press. She names religious movements as one cause of rising literacy, not as opponents of printing.',
          hint: 'Text 1 uses the word "rapidly." What does Abara say about the speed of change?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'Abara says literacy rose "slowly and unevenly" over centuries, so she would reject, not agree with, a near-universal jump.',
            },
            1: {
              type: 'TRAP',
              why: 'Too extreme: Abara questions how fast printing spread literacy; she never disputes that Gutenberg developed the press.',
            },
            2: {
              type: 'TRAP',
              why: 'Abara names religious movements as one cause of rising literacy, not as forces working against printed books.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          passage:
            '**Text 1**\nEconomists have traditionally assumed that people make financial decisions rationally, weighing costs and benefits to maximize their own well-being. This assumption allows economists to build models that predict how markets will behave.\n\n**Text 2**\nIn a series of experiments, psychologist Malik Osei found that participants routinely chose a small payment offered immediately over a substantially larger one offered a few weeks later, even when they agreed that the larger payment was the better deal. Such choices, Osei argues, show that real decisions are shaped by impatience and other tendencies that standard models leave out.',
          stem: 'Based on the texts, how would Osei (Text 2) most likely respond to the traditional assumption described in Text 1?',
          choices: [
            'He would argue that it fails to account for tendencies that lead people to make choices they themselves recognize as less beneficial.',
            'He would argue that it is accurate because participants usually chose the larger payment.',
            'He would claim that markets cannot be predicted by any kind of model.',
            'He would agree with it but suggest that economists study impatience as a separate topic.',
          ],
          correct: 0,
          explanation:
            'Text 1\'s assumption is that people weigh costs and benefits rationally. Osei\'s participants picked the smaller payment "even when they agreed that the larger payment was the better deal," and he says impatience is something "standard models leave out." He would say the assumption “fails to account for tendencies that lead people to make choices they themselves recognize as less beneficial.” His participants "routinely" chose the smaller payment, not the larger. He criticizes standard models, not modeling itself, so saying no model can predict markets goes too far. He does not agree with the assumption; his findings directly challenge it.',
          hint: "In Osei's experiments, did people act in the way the traditional assumption predicts?",
          traps: {
            1: {
              type: 'MISREAD',
              why: 'Osei’s participants "routinely" chose the smaller, immediate payment, so his results do not back the assumption.',
            },
            2: {
              type: 'TRAP',
              why: 'Too extreme: Osei says standard models leave out impatience, not that no model can ever predict markets.',
            },
            3: {
              type: 'TRAP',
              why: 'Osei does not agree with the assumption; his findings show people choosing what they know is the worse deal.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          passage:
            '**Text 1**\nFor much of the twentieth century, wildfire in western North American forests was viewed as purely destructive, and forest managers worked to put out every fire as quickly as possible.\n\n**Text 2**\nFire ecologist Nadia Kerr points out that some trees, such as lodgepole pines, produce cones sealed with resin that opens in intense heat, releasing seeds after a fire. In such forests, Kerr argues, periodic fire is part of how the ecosystem renews itself, and suppressing every fire can allow dead wood to accumulate, setting the stage for larger, more severe blazes later.',
          stem: 'Based on the texts, how would Kerr (Text 2) most likely respond to the view of wildfire described in Text 1?',
          choices: [
            'She would agree that suppressing fires has made western forests healthier overall.',
            'She would contend that the view overlooks the role fire plays in renewing some forests.',
            'She would argue that lodgepole pines are more easily destroyed by fire than other trees are.',
            'She would claim that wildfires were less common in the twentieth century than managers believed.',
          ],
          correct: 1,
          explanation:
            'Text 1 describes fire as seen as "purely destructive." Kerr explains that some forests depend on fire to release seeds and renew themselves. She would say the view “overlooks the role fire plays in renewing some forests.” She warns that suppressing every fire can lead to "larger, more severe blazes," so she would not say suppression made forests healthier. Lodgepole pines are her example of a tree adapted to fire, not one especially vulnerable to it. Neither text discusses how common fires actually were.',
          hint: 'Focus on the word "purely" in Text 1. Does Kerr think fire does only harm?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'Kerr warns that suppressing every fire lets dead wood pile up and leads to worse blazes, so she would not call it healthier.',
            },
            2: {
              type: 'TRAP',
              why: 'Lodgepole pines are her example of a tree adapted to fire, with cones that release seeds in heat, not one easily destroyed.',
            },
            3: {
              type: 'TRAP',
              why: 'Neither text says how often fires actually happened, so this response has no support.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          passage:
            "**Text 1**\nCritics have typically read Elena Marsh's novels of the 1950s as celebrations of small-town life. Her loving descriptions of church suppers, county fairs and front-porch conversations, they argue, reflect a deep affection for the communities she portrayed.\n\n**Text 2**\nLiterary scholar Ji-ho Han notes that nearly every gathering in Marsh's novels ends with a character who has been quietly excluded walking home alone. In Han's reading, Marsh's careful portraits of community life serve to expose its narrowness rather than to celebrate it.",
          stem: "Which choice best describes a difference in how the critics in Text 1 and Han in Text 2 view Marsh's novels?",
          choices: [
            "The critics believe Marsh's descriptions are detailed, while Han believes they are vague.",
            "The critics focus on Marsh's characters, while Han focuses on her settings.",
            "The critics see Marsh's depictions of community as affectionate, while Han sees them as critical.",
            'The critics think Marsh disliked small towns, while Han thinks she admired them.',
          ],
          correct: 2,
          explanation:
            'The critics read the novels as "celebrations" reflecting "deep affection," while Han says the same portraits "expose" the community\'s "narrowness." That difference is “The critics see Marsh\'s depictions of community as affectionate, while Han sees them as critical.” Both texts treat the descriptions as detailed (Han calls them "careful portraits"), so they do not differ on that point. Han\'s evidence concerns an excluded character, so he focuses on characters too, not only settings. The last choice reverses the two positions.',
          hint: 'Both texts discuss the same descriptions of community life. What does each say those descriptions are doing?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Han calls the descriptions "careful portraits," so both sides see them as detailed; that is not where they differ.',
            },
            1: {
              type: 'TRAP',
              why: 'Both texts discuss the same scenes of community life, and Han’s evidence is about an excluded character, so the split is wrong.',
            },
            3: {
              type: 'MISREAD',
              why: 'This swaps the two positions. The critics see affection for small towns, and Han sees criticism of them.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          passage:
            "**Text 1**\nArchaeologists studying Teotihuacan, the great ancient city in central Mexico, have sometimes attributed its decline in the sixth century CE to an attack by outside groups. Evidence of burning in buildings at the city's center appears to support this view.\n\n**Text 2**\nArchaeologist Carmen Ruelas notes that the burning was concentrated on buildings associated with the ruling elite, while ordinary residential compounds were largely spared. An invading army, she argues, would have been unlikely to be so selective; the pattern points instead to an uprising by the city's own residents.",
          stem: 'Based on the texts, how would Ruelas (Text 2) most likely respond to the view described in Text 1?',
          choices: [
            'She would argue that the burning shows the city was never seriously damaged.',
            'She would agree that outside groups caused the decline, since elite buildings were the main targets.',
            'She would claim that Teotihuacan declined several centuries later than Text 1 suggests.',
            'She would accept that the burning is important evidence but argue that its pattern suggests a different cause.',
          ],
          correct: 3,
          explanation:
            'Ruelas does not dismiss the burning; she studies where it occurred. Because it targeted elite buildings and spared homes, she concludes an internal uprising is more likely than an invasion. So she would “accept that the burning is important evidence but argue that its pattern suggests a different cause.” She never claims the city was undamaged. She uses the targeting of elite buildings to argue against outside invaders, not for them. Neither text disputes the date of the decline.',
          hint: 'Ruelas and Text 1 look at the same evidence. Do they interpret it the same way?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Ruelas accepts that buildings were burned; she never says the city escaped serious damage.',
            },
            1: {
              type: 'MISREAD',
              why: 'Ruelas uses the targeting of elite buildings to argue against outside invaders, so she would not agree with that view.',
            },
            2: {
              type: 'TRAP',
              why: 'Neither text questions when Teotihuacan declined; the disagreement is about what caused it.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          passage:
            '**Text 1**\nStreaming services have made it easier than ever for independent musicians to reach listeners. Without signing with a record label, an artist can upload songs in minutes and potentially find an audience anywhere in the world.\n\n**Text 2**\nMusic economist Tomás Reyes agrees that streaming has lowered the barriers to releasing music. But because an enormous number of new tracks now appears on streaming platforms every day, Reyes argues that being available is not the same as being heard: most tracks by independent artists receive very few plays.',
          stem: 'Based on the texts, how would Reyes (Text 2) most likely respond to the claim in Text 1?',
          choices: [
            'He would agree that streaming makes releasing music easier but argue that this does not ensure that independent artists will find listeners.',
            'He would reject the idea that streaming has made it easier for independent artists to release music.',
            'He would argue that independent artists should stop using streaming services altogether.',
            'He would claim that record labels now release more music than independent artists do.',
          ],
          correct: 0,
          explanation:
            'Reyes "agrees that streaming has lowered the barriers to releasing music," which matches the first half of Text 1\'s claim, but he says "being available is not the same as being heard." He would therefore “agree that streaming makes releasing music easier but argue that this does not ensure that independent artists will find listeners.” Rejecting the idea that releasing is easier contradicts his stated agreement. He never advises artists to leave streaming. He says nothing about how much music record labels release.',
          hint: 'Reyes agrees with part of Text 1. Which part, and where does he push back?',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'Reyes says outright that he "agrees" streaming lowered the barriers to releasing music, so he would not reject that idea.',
            },
            2: {
              type: 'TRAP',
              why: 'Too extreme: Reyes says being available is not the same as being heard, but he never tells artists to quit streaming.',
            },
            3: {
              type: 'TRAP',
              why: 'Record labels’ output never comes up in Text 2, so this response is unsupported.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          passage:
            '**Text 1**\nStudies have found that people who regularly play fast-paced action video games outperform nonplayers on several tests of visual attention, such as tracking multiple moving objects. These findings have led some researchers to propose that such games could be used to train attention skills.\n\n**Text 2**\nPsychologist Ada Kowalczyk cautions that most studies comparing players with nonplayers cannot establish cause and effect. People who already have strong visual attention may be drawn to action games and keep playing because they do well at them. Only studies that randomly assign nonplayers to play such games, she notes, can test the training proposal directly.',
          stem: 'Based on the texts, how would Kowalczyk (Text 2) most likely respond to the proposal described in Text 1?',
          choices: [
            'She would reject the finding that players outperform nonplayers on tests of visual attention.',
            'She would argue that the evidence behind the proposal is consistent with another explanation and so does not by itself support the proposal.',
            'She would argue that action video games weaken visual attention and should be avoided.',
            'She would endorse the proposal because randomized studies have already confirmed it.',
          ],
          correct: 1,
          explanation:
            'Kowalczyk does not deny that players score higher; she says the comparison studies "cannot establish cause and effect," because people with strong attention may choose action games. The difference could come from who plays rather than from playing. She would argue that “the evidence behind the proposal is consistent with another explanation and so does not by itself support the proposal.” Rejecting the finding itself goes too far, since she questions only its interpretation. She never claims the games weaken attention. She says randomized studies are needed to test the proposal, not that they have already confirmed it.',
          hint: 'Kowalczyk accepts the test results. What is her concern about what they show?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Too extreme: Kowalczyk accepts that players score higher. She questions what causes the difference, not the finding itself.',
            },
            2: {
              type: 'TRAP',
              why: 'She never says the games harm attention; she says the existing studies cannot show what the games do.',
            },
            3: {
              type: 'MISREAD',
              why: 'She says randomized studies are needed to test the proposal, not that they have already confirmed it.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'HARD',
          passage:
            '**Text 1**\nWhenever a dictionary adds a word like "selfie," some commentators complain that lexicographers are lowering standards by legitimizing slang. A dictionary, they argue, should preserve the best of the language rather than record every passing fad.\n\n**Text 2**\nLexicographer Priya Natarajan describes her job as recording how a language is actually used, not prescribing how it ought to be used. A word earns an entry, she explains, only when it appears widely and consistently in many kinds of writing over a sustained period, which is evidence that it is not a passing fad. Leaving out such words would make a dictionary less useful to the very readers who encounter them.',
          stem: "Based on the texts, how would Natarajan (Text 2) most likely respond to the commentators' complaint in Text 1?",
          choices: [
            'She would agree that dictionaries should include only refined words but argue that "selfie" is refined.',
            'She would argue that slang words should be added to dictionaries as soon as they first appear.',
            'She would argue that the complaint misunderstands the purpose of a dictionary and wrongly assumes that newly added words are fleeting.',
            'She would concede that dictionaries have lowered their standards but claim that readers prefer the change.',
          ],
          correct: 2,
          explanation:
            'The complaint rests on two ideas: dictionaries should preserve "the best of the language," and new entries are "passing fad[s]." Natarajan rejects both: a dictionary records actual usage rather than prescribing it, and words are added only after "sustained" use. She would say the complaint “misunderstands the purpose of a dictionary and wrongly assumes that newly added words are fleeting.” She does not accept the commentators\' standard of refinement at all. Her requirement of sustained use contradicts adding words "as soon as they first appear." She never concedes that standards have fallen.',
          hint: 'The commentators make two assumptions: one about what a dictionary is for and one about words like "selfie." How does Natarajan answer each?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'Natarajan does not accept "refinement" as the standard at all; she says a dictionary records how people actually use words.',
            },
            1: {
              type: 'MISREAD',
              why: 'She requires wide, consistent use over a "sustained period," which rules out adding words the moment they appear.',
            },
            3: {
              type: 'TRAP',
              why: 'She never concedes that standards have dropped; she argues that adding well-used words is the dictionary’s job.',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          passage:
            '**Text 1**\nArt historian Felix Aubert argues that Japanese woodblock prints transformed French painting in the late nineteenth century. Once such prints began arriving in Paris in large numbers, he notes, painters like Vincent van Gogh copied them directly and adopted their bold outlines and flat, vivid colors.\n\n**Text 2**\nArt historian Simone Achterberg agrees that Japanese prints fascinated French painters but questions how much they altered the course of French art. Many features painters admired in the prints, such as strong outlines, unusual cropping and flat areas of color, were already emerging in French art, she argues, partly in response to photography and commercial posters. The prints, in her view, encouraged tendencies that were already underway.',
          stem: "Based on the texts, how would Achterberg (Text 2) most likely respond to Aubert's argument in Text 1?",
          choices: [
            'She would dispute that French painters took any real interest in Japanese prints.',
            'She would argue that van Gogh copied photographs rather than Japanese prints.',
            'She would agree that Japanese prints were the sole cause of the changes in French painting.',
            "She would argue that Aubert overstates the prints' influence, since they reinforced developments that had already begun rather than initiating them.",
          ],
          correct: 3,
          explanation:
            'Achterberg accepts that the prints "fascinated French painters" but argues the features they admired "were already emerging" and that the prints "encouraged tendencies that were already underway." Aubert says the prints "transformed" French painting, so she would argue that he “overstates the prints\' influence, since they reinforced developments that had already begun rather than initiating them.” She explicitly grants the painters\' fascination, so she would not deny their interest. She mentions photography as an influence on French art generally, not as something van Gogh copied instead of prints. Calling the prints the "sole cause" is stronger than even Aubert\'s claim and directly contradicts her.',
          hint: 'Achterberg agrees with Aubert about one thing. What does she question: whether the prints mattered, or how much?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'Achterberg says outright that the prints "fascinated French painters," so she would not deny their interest.',
            },
            1: {
              type: 'TRAP',
              why: 'Photography appears as an influence on French art in general, not as something van Gogh copied in place of prints.',
            },
            2: {
              type: 'TRAP',
              why: 'Too extreme: "sole cause" goes further than even Aubert, and Achterberg argues the changes were already underway.',
            },
          },
        },
      ],
    },
  ],
};
