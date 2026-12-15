import type { SatBank } from '../types';

/** Extra craft-and-structure items (part d). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'craft-and-structure',
  items: {
    'words-in-context': [
      {
        id: 'q401',
        difficulty: 'EASY',
        passage:
          'Forestry crews expected the young pine seedlings planted on the burned hillside to struggle in its dry, rocky soil. Instead, the seedlings proved remarkably ______: nearly all of them survived two summers with almost no rainfall and kept growing.',
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['fragile', 'hardy', 'colorful', 'crowded'],
        correct: 1,
        explanation:
          'The word "Instead" signals a contrast with the expectation that the seedlings would struggle. After the colon, the text says nearly all of them survived two dry summers and kept growing. Plants that withstand harsh conditions are “hardy.” “fragile” matches the crews\' expectation, not what actually happened. “colorful” describes appearance, which the text never mentions. “crowded” describes spacing, which has nothing to do with surviving drought.',
        hint: 'The seedlings did the opposite of what the crews expected. What word describes a plant that survives tough conditions?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You matched the crews\' expectation. "Instead" tells you the seedlings did the opposite: they survived and grew.',
          },
          2: {
            type: 'TRAP',
            why: 'The text is about surviving drought, not about how the seedlings look. Nothing mentions their color.',
          },
          3: {
            type: 'TRAP',
            why: 'Nothing in the text describes how closely the seedlings were planted. The colon explains their survival, not their spacing.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        passage:
          'Organizers of the regional debate tournament took several steps to guarantee a fair contest: no judge was allowed to score a team from his or her own school, and every round was scored with the same written checklist.',
        stem: 'As used in the text, what does the word "fair" most nearly mean?',
        choices: ['moderate', 'light-colored', 'impartial', 'attractive'],
        correct: 2,
        explanation:
          'The colon introduces the steps that make the contest fair: judges cannot score their own school\'s teams, and everyone is scored with the same checklist. Both steps prevent favoritism, so "fair" means “impartial.” “moderate” is the sense in "a fair amount." “light-colored” is the sense in "fair skin." “attractive” is an old sense, as in "a fair face." None of these describes rules that keep judging unbiased.',
        hint: 'Look at the two steps after the colon. What problem are they meant to prevent?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This is the meaning in "a fair amount." The steps in the text are about avoiding favoritism, not about size or degree.',
          },
          1: {
            type: 'TRAP',
            why: 'This is the meaning in "fair hair." A contest has no color; the text is about how teams are judged.',
          },
          3: {
            type: 'TRAP',
            why: 'This is the old meaning in "a fair face." The rules after the colon keep judging unbiased, not pleasing to look at.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        passage:
          "Historian Imani Okoro notes that the town council's minutes from the 1890s are frustratingly ______: they list the dates of meetings and the names of the members present but rarely record what was discussed or decided.",
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['sparse', 'illegible', 'inaccurate', 'voluminous'],
        correct: 0,
        explanation:
          'After the colon, the text explains the problem: the minutes give dates and names but "rarely record what was discussed or decided." Records that contain very little information are “sparse.” “illegible” would mean Okoro cannot read them, but she can read the dates and names. “inaccurate” would mean the records are wrong, and nothing suggests an error; they are simply missing details. “voluminous” means very long and detailed, the opposite of what the colon describes.',
        hint: 'What exactly is frustrating about the minutes? Is the problem what they say, or what they leave out?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Old records are often hard to read, but Okoro can read the dates and names. The problem is missing content.',
          },
          2: {
            type: 'TRAP',
            why: 'Nothing in the text says the minutes contain errors. They leave things out, which is different from getting things wrong.',
          },
          3: {
            type: 'MISREAD',
            why: 'Voluminous records would be long and full of detail. The minutes record only dates and names, so they say too little.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        passage:
          "Ecologist Ravi Menon found that on islands where a native hawk had disappeared, populations of seed-eating mice grew rapidly, a result suggesting that the hawk had long served as a check on the rodents' numbers.",
        stem: 'As used in the text, what does the word "check" most nearly mean?',
        choices: ['payment', 'pattern', 'examination', 'restraint'],
        correct: 3,
        explanation:
          'When the hawk disappeared, the mouse populations "grew rapidly." That means the hawk had been holding the mice\'s numbers down. Something that holds a quantity back is a “restraint,” as in the phrase "keep in check." “payment” is the bank-check sense. “pattern” is the sense in a checked fabric. “examination” is the sense in "a safety check"; it is tempting because scientists check numbers, but the hawk did not inspect the mice, it limited them.',
        hint: 'What happened to the mice after the hawk was gone? What, then, had the hawk been doing?',
        traps: {
          0: {
            type: 'TRAP',
            why: "This is the bank-check meaning. A hawk cannot be a payment; the text describes what limited the mice's numbers.",
          },
          1: {
            type: 'TRAP',
            why: 'This is the checked-fabric meaning. The text is about something holding a population down, not about a design.',
          },
          2: {
            type: 'TRAP',
            why: '"Check" can mean an inspection, but the hawk did not inspect the mice. Its loss let their numbers rise, so it limited them.',
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'MEDIUM',
        passage:
          "Reviewers have called chemist Lucia Ferrante's new introductory textbook unusually ______. One noted that Ferrante explains even the most difficult reaction mechanisms in plain language and pairs each one with a diagram that makes every step easy to follow.",
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['exhaustive', 'lucid', 'dense', 'provocative'],
        correct: 1,
        explanation:
          'The reviewer\'s example praises Ferrante\'s "plain language" and diagrams that make each step "easy to follow." Writing that is clear and easy to understand is “lucid.” “exhaustive” means covering every detail; the text praises how clearly she explains, not how much she covers. “dense” means packed and hard to get through, the opposite of easy to follow. “provocative” means meant to stir debate, which the text never suggests.',
        hint: 'The second sentence is an example of the quality in the blank. What do "plain language" and "easy to follow" have in common?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Explaining "even the most difficult" mechanisms may sound thorough, but the praise is for clarity, not for covering everything.',
          },
          2: {
            type: 'MISREAD',
            why: 'Dense writing is hard to get through. The reviewer says Ferrante\'s explanations are "easy to follow."',
          },
          3: {
            type: 'TRAP',
            why: 'Nothing in the text suggests the book stirs controversy. The reviewer praises how clearly it explains chemistry.',
          },
        },
      },
      {
        id: 'q406',
        difficulty: 'HARD',
        passage:
          'Early reviewers of novelist Mireille Oduya dismissed her plots as ______, complaining that her stories wander from one minor character to another without apparent purpose. Later scholars have argued that these supposed digressions are carefully planned: each apparent detour introduces a person or an image that becomes essential in the final chapters.',
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['formulaic', 'melodramatic', 'haphazard', 'derivative'],
        correct: 2,
        explanation:
          'The early reviewers complained that the stories "wander" between minor characters "without apparent purpose," and the later scholars answer that the digressions are actually "carefully planned." The reviewers therefore saw the plots as random and disorganized, or “haphazard.” “formulaic” means following a predictable pattern, which is the opposite of wandering without purpose. “melodramatic” concerns exaggerated emotion, which neither group discusses. “derivative” means copied from other writers, but the complaint is about structure, not originality.',
        hint: 'The later scholars reply that the plots are "carefully planned." What must the early reviewers have thought instead?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Formulaic means too predictable. The reviewers complained that the plots wander "without apparent purpose," which is the reverse.',
          },
          1: {
            type: 'TRAP',
            why: 'Melodramatic is a common criticism of novels, but the complaint here is about plots wandering, not about exaggerated emotion.',
          },
          3: {
            type: 'TRAP',
            why: 'Derivative means borrowed from other writers. Nothing in the text says Oduya copied anyone; the issue is how her plots are organized.',
          },
        },
      },
      {
        id: 'q407',
        difficulty: 'HARD',
        passage:
          'The new director of the Harlow County archive is notably ______ about acquisitions: she accepts a donated collection only after her staff have confirmed where it came from, recorded its condition, and estimated how much it will cost to preserve.',
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['circumspect', 'indiscriminate', 'magnanimous', 'secretive'],
        correct: 0,
        explanation:
          'After the colon, the director accepts donations "only after" three careful checks. Someone who weighs risks and consequences before acting is “circumspect.” “indiscriminate” means accepting things without choosing carefully, the opposite of her practice. “magnanimous” means generous or forgiving; it is tempting because the topic is donations, but the text describes caution, not generosity. “secretive” means hiding information, and nothing suggests she conceals her process.',
        hint: 'Focus on the words "only after." What do the three checks say about how she makes decisions?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'An indiscriminate director would take whatever is offered. This one requires three checks before accepting anything.',
          },
          2: {
            type: 'TRAP',
            why: 'The topic of donations may suggest generosity, but the director is the one receiving gifts, and the text stresses her caution.',
          },
          3: {
            type: 'TRAP',
            why: 'Careful checking is not the same as hiding things. Nothing in the text says the director keeps her process private.',
          },
        },
      },
    ],
    'text-structure-purpose': [
      {
        id: 'q401',
        difficulty: 'EASY',
        passage:
          'In 2019, residents of the town of Brenmoor turned an empty storefront into a tool library. Members pay a small yearly fee and can borrow ladders, drills, pressure washers and garden tools for up to a week. Organizers say the library saves members money, keeps rarely used equipment from cluttering garages, and gives neighbors a reason to meet one another.',
        stem: 'Which choice best states the main purpose of the text?',
        choices: [
          'To argue that hardware stores should rent tools rather than sell them',
          'To compare the fees charged by tool libraries in several towns',
          'To explain how to repair common household tools',
          'To describe a community tool library and the benefits its organizers see in it',
        ],
        correct: 3,
        explanation:
          'The text explains what the Brenmoor tool library is, how it works (a yearly fee, borrowing for up to a week), and what organizers say it does for members. Its purpose is “To describe a community tool library and the benefits its organizers see in it.” Hardware stores are never mentioned. Only one tool library is described, so there is nothing to compare. Repairs are not discussed at all.',
        hint: 'Sum up each sentence in a few words. What single subject do all three sentences describe?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Hardware stores never appear in the text, and the text describes a library rather than arguing for any change.',
          },
          1: {
            type: 'MISREAD',
            why: 'The text mentions only Brenmoor\'s library and says only that its fee is "small." No other towns are discussed.',
          },
          2: {
            type: 'TRAP',
            why: 'The text lists tools members can borrow, but it never explains how to fix them.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        passage:
          'Making maple syrup begins in late winter, when freezing nights and thawing days start sap moving through the trunks of sugar maples. Producers drill small holes in the trees and collect the clear, watery sap that drips out. They then boil the sap for hours, driving off most of the water, until roughly 40 liters of sap have become a single liter of thick, amber syrup.',
        stem: 'Which choice best describes the overall structure of the text?',
        choices: [
          'It presents the steps of a process, from gathering a raw material to producing a finished product.',
          'It describes a problem with a process and then proposes a solution.',
          'It compares two methods of producing the same food.',
          'It describes a tradition and then explains why it has become less common.',
        ],
        correct: 0,
        explanation:
          'The text moves in order: the season when sap flows, drilling holes and collecting sap, and boiling the sap down into syrup. It “presents the steps of a process, from gathering a raw material to producing a finished product.” No problem or solution is described; the long boiling is simply a step. Only one method is described. Nothing suggests syrup making is declining.',
        hint: 'Notice the time words: "begins," "then," "until." What kind of text uses them?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Boiling for hours may sound like a problem, but the text presents it as a normal step, and no solution is offered.',
          },
          2: {
            type: 'MISREAD',
            why: 'The text describes only one way of making syrup, so there is no second method to compare.',
          },
          3: {
            type: 'TRAP',
            why: 'Nothing in the text says that fewer people make maple syrup now. It describes how syrup is made, not a decline.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        passage:
          'Many homeowners pull clover from their lawns, treating it as a weed that spoils an even carpet of grass. **Clover, however, is a legume, and bacteria living in nodules on its roots convert nitrogen from the air into a form that plants can use.** A lawn with clover mixed in therefore needs less added fertilizer, and some landscapers now sow clover seed on purpose.',
        stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
        choices: [
          'It explains why clover is difficult for homeowners to remove from their lawns.',
          'It introduces a drawback of clover that the final sentence then plays down.',
          'It presents a fact about clover that challenges the common practice described in the first sentence.',
          'It describes the main reason that grass grows poorly when clover is present.',
        ],
        correct: 2,
        explanation:
          'The first sentence describes a common practice: pulling clover as a weed. The bolded sentence begins with "however" and gives a useful fact about clover (its root bacteria make nitrogen available). The final sentence draws the consequence: less fertilizer is needed, and some landscapers plant clover on purpose. So the bolded sentence “presents a fact about clover that challenges the common practice described in the first sentence.” It says nothing about how hard clover is to remove. The fact is a benefit, not a drawback. And the text suggests clover helps a lawn rather than harming the grass.',
        hint: 'The bolded sentence starts with "however." What earlier idea is it pushing back against?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The bolded sentence is about root bacteria and nitrogen, not about how hard clover is to pull up.',
          },
          1: {
            type: 'MISREAD',
            why: 'Supplying nitrogen is a benefit. The final sentence builds on it (less fertilizer needed) rather than playing it down.',
          },
          3: {
            type: 'TRAP',
            why: 'The text says clover reduces the need for fertilizer, which helps the lawn. Nothing says grass grows poorly near clover.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        passage:
          "The following text is from an original short story.\nOn the morning of the move, Marguerite walked through the empty house one last time. In the kitchen she stopped at the pantry doorframe, where pencil lines marked her children's heights year by year, the lowest barely above her knee. She traced each line with a finger. Then she stood there for a long while before she picked up her keys.",
        stem: 'Which choice best states the main purpose of the text?',
        choices: [
          'To explain why Marguerite has decided to leave the house',
          "To convey Marguerite's attachment to a home she is leaving through a detail that records her family's past",
          "To describe the layout of Marguerite's house room by room",
          'To show that Marguerite is eager to begin a new life somewhere else',
        ],
        correct: 1,
        explanation:
          "Marguerite lingers at the doorframe, traces the pencil marks of her children's heights, and stands \"for a long while\" before leaving. The marks record years of family life, and her slow farewell shows how much the house means to her. The text aims “To convey Marguerite's attachment to a home she is leaving through a detail that records her family's past.” The reason for the move is never given. Only the kitchen doorframe is described, not every room. Her lingering suggests reluctance, not eagerness.",
        hint: "Why does the author focus on the pencil lines, and what does Marguerite's long pause suggest about her feelings?",
        traps: {
          0: {
            type: 'TRAP',
            why: 'The text shows how Marguerite feels as she leaves, but it never says why she is moving.',
          },
          2: {
            type: 'MISREAD',
            why: 'Only one spot, the pantry doorframe in the kitchen, is described in detail. The text is not a tour of the house.',
          },
          3: {
            type: 'MISREAD',
            why: 'She traces each line and stands "for a long while" before leaving. That shows reluctance, not eagerness to go.',
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'MEDIUM',
        passage:
          'For decades, the shrinking salmon run on the Pellam River was blamed on overfishing. Yet strict catch limits imposed in 1988 did little to restore the population. In 2015, hydrologist Anika Brandt showed that three small dams built upstream in the 1950s blocked salmon from reaching most of the gravel beds where they lay their eggs. After two of the dams were removed, the number of returning salmon nearly doubled within six years.',
        stem: 'Which choice best describes the overall structure of the text?',
        choices: [
          'It describes a fishing policy and then argues that the policy should be made stricter.',
          'It presents a hypothesis about a river and then explains why researchers could not test it.',
          'It compares the salmon populations of two rivers that were managed in different ways.',
          'It presents a long-held explanation, notes evidence against it, and then identifies another cause that later results support.',
        ],
        correct: 3,
        explanation:
          'The text opens with the long-held explanation (overfishing). It then gives evidence against it: catch limits "did little" to help. Next it identifies another cause, dams blocking spawning beds, and ends with a result that supports it: after two dams were removed, returns nearly doubled. So the text “presents a long-held explanation, notes evidence against it, and then identifies another cause that later results support.” The catch limits are shown to be ineffective, not something to tighten. Brandt\'s idea was tested and supported. Only the Pellam River is discussed.',
        hint: 'Label each sentence: what was believed, what went wrong with that belief, what was found, and what happened next.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The catch limits are mentioned to show that overfishing was not the main problem, not to argue for stricter limits.',
          },
          1: {
            type: 'MISREAD',
            why: "Brandt's explanation was put to the test: two dams were removed and salmon numbers nearly doubled.",
          },
          2: {
            type: 'TRAP',
            why: 'Every detail concerns the Pellam River. The text compares two explanations for one river, not two rivers.',
          },
        },
      },
      {
        id: 'q406',
        difficulty: 'HARD',
        passage:
          'Linguist Mirela Dragan studied how speakers of a dialect in the Valcor highlands give directions. Instead of words for "left" and "right," they describe locations as "uphill" or "downhill," even inside their homes. **Dragan observes that the same speakers readily use "left" and "right" when referring to parts of the body, such as a sore left knee.** This, she argues, shows that the uphill/downhill system is a habit shaped by the steep landscape, not a sign that speakers lack the concepts of left and right.',
        stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
        choices: [
          "It provides evidence that the speakers' way of giving directions is changing over time.",
          'It presents an observation that Dragan uses to rule out one possible explanation for the speakers\' use of "uphill" and "downhill."',
          'It identifies a weakness in the method Dragan used to study the dialect.',
          'It introduces the main phenomenon that the rest of the text tries to explain.',
        ],
        correct: 1,
        explanation:
          'The second sentence describes the phenomenon: speakers use "uphill" and "downhill" instead of left and right. One possible explanation is that they lack the concepts of left and right. The bolded sentence shows that they do use those words for body parts, and the last sentence draws the conclusion: the system is a habit shaped by the landscape, "not a sign that speakers lack the concepts." So the bolded sentence “presents an observation that Dragan uses to rule out one possible explanation for the speakers\' use of "uphill" and "downhill."” Nothing describes change over time. The observation supports Dragan\'s argument rather than weakening her method. The main phenomenon is introduced in the second sentence, not the bolded one.',
        hint: 'Read the last sentence. Which idea does it reject, and what in the bolded sentence lets Dragan reject it?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The text describes how speakers talk now. Nothing compares past and present or suggests the dialect is shifting.',
          },
          2: {
            type: 'MISREAD',
            why: "The bolded sentence is Dragan's own observation, and she uses it to support her conclusion, not to question her method.",
          },
          3: {
            type: 'MISREAD',
            why: 'The main phenomenon, using "uphill" and "downhill" for directions, is introduced in the second sentence. The bolded one adds evidence.',
          },
        },
      },
      {
        id: 'q407',
        difficulty: 'HARD',
        passage:
          'Critics have long faulted the paintings of Hollis Brandt for their muddy, muted colors, and it is true that his canvases look drab when hung beside those of his contemporaries. But Brandt worked almost entirely by candlelight in a windowless studio, and recent tests at the Arlen Museum found that under candlelight his grays and browns take on warm, glowing tones that disappear under modern gallery lamps. The flaw the critics identify may lie less in the paintings than in the conditions under which they are viewed.',
        stem: 'Which choice best states the main purpose of the text?',
        choices: [
          "To suggest that a common criticism of an artist's work may reflect how the work is displayed rather than a flaw in the work itself",
          "To argue that Brandt's contemporaries used brighter colors because they painted in daylight",
          'To explain why Brandt chose to work in a windowless studio',
          "To concede that Brandt's paintings are less skillful than those of his contemporaries",
        ],
        correct: 0,
        explanation:
          'The text begins with the critics\' complaint (muddy, muted colors) and grants that the canvases look drab in a gallery. "But" introduces evidence that the colors glow under candlelight, the light Brandt painted by, and the final sentence concludes that the flaw may lie in "the conditions under which they are viewed." The purpose is “To suggest that a common criticism of an artist\'s work may reflect how the work is displayed rather than a flaw in the work itself.” The text says nothing about how the contemporaries painted or why Brandt chose his studio. The concession that the paintings "look drab" is only a step toward the main point, which defends Brandt\'s work.',
        hint: 'The text grants one point and then turns with "But." Where does the final sentence place the blame for the drab look?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The contemporaries appear only as a comparison. The text never says how or where they painted.',
          },
          2: {
            type: 'TRAP',
            why: 'The text states that Brandt worked in a windowless studio but never gives his reasons. The detail supports a larger point.',
          },
          3: {
            type: 'MISREAD',
            why: 'The text grants that the paintings "look drab" in galleries, but only to argue that the lighting, not the painting, is at fault.',
          },
        },
      },
    ],
    'cross-text-connections': [
      {
        id: 'q401',
        difficulty: 'EASY',
        passage:
          '**Text 1**\nA popular belief holds that goldfish have a memory span of only a few seconds, so that every lap of their bowl seems new to them.\n\n**Text 2**\nBiologist Delia Marchetti trained goldfish to swim to one corner of their tank whenever a green light flashed, rewarding them with food. After a five-month break with no training at all, most of the fish still swam to that corner as soon as the light flashed.',
        stem: 'Based on the texts, how would Marchetti (Text 2) most likely respond to the belief described in Text 1?',
        choices: [
          'She would agree that goldfish forget what they have learned within seconds.',
          'She would argue that her results contradict the belief, since goldfish remembered a trained behavior for months.',
          'She would argue that goldfish remember colors but cannot remember locations.',
          'She would argue that goldfish have better memories than any other kind of fish.',
        ],
        correct: 1,
        explanation:
          "Text 1 says goldfish remember things for only a few seconds. In Marchetti's study, most fish still swam to the right corner after a five-month break. She would say her results contradict the belief, “since goldfish remembered a trained behavior for months.” Her findings are the opposite of agreeing with the belief. The fish linked a light to a place, so they remembered a location. No other kinds of fish are discussed.",
        hint: "How long did Marchetti's fish go without training, and what did they still do afterward?",
        traps: {
          0: {
            type: 'MISREAD',
            why: "Marchetti's fish remembered what to do after five months, so her study goes against the belief rather than supporting it.",
          },
          2: {
            type: 'TRAP',
            why: 'The fish swam to a particular corner, so they did remember a location. The study never separates color from place.',
          },
          3: {
            type: 'TRAP',
            why: 'Too broad: Marchetti studied only goldfish, so she has no basis for comparing them with other fish.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        passage:
          '**Text 1**\nRooftop gardens can make city buildings more comfortable. The plants shade the roof and release water vapor, keeping the rooms below cooler in summer and lowering air-conditioning bills.\n\n**Text 2**\nEngineer Pablo Sardà supports rooftop gardens but warns that they are not right for every building. Soil and plants soaked with rainwater are heavy, and older roofs may need costly reinforcement before a garden can be installed safely.',
        stem: 'Based on the texts, the author of Text 1 and Sardà (Text 2) would most likely agree with which statement?',
        choices: [
          'Rooftop gardens raise the cost of cooling the buildings beneath them.',
          'Every building must be reinforced before a rooftop garden is installed.',
          'Rooftop gardens can be worthwhile additions to at least some buildings.',
          'Rooftop gardens are too heavy to be installed on any older building.',
        ],
        correct: 2,
        explanation:
          'Text 1 describes the benefits of rooftop gardens, and Sardà "supports rooftop gardens" while warning that they are "not right for every building." Both would agree that “Rooftop gardens can be worthwhile additions to at least some buildings.” Text 1 says the gardens lower air-conditioning bills, not raise them. Sardà says older roofs "may need" reinforcement, not every building, and he does not say gardens can never go on older buildings, only that reinforcement may be needed first.',
        hint: 'Sardà adds a warning, but what is his overall attitude toward rooftop gardens?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Text 1 says rooftop gardens lower air-conditioning bills, so its author would reject this statement.',
          },
          1: {
            type: 'TRAP',
            why: 'Too extreme: Sardà says older roofs "may need" reinforcement, not that every building does. Text 1 never mentions it.',
          },
          3: {
            type: 'TRAP',
            why: 'Sardà says older roofs may need reinforcement first, which implies gardens can go there once roofs are strengthened.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        passage:
          "**Text 1**\nExcavations at the Kestrel Hill settlement have uncovered more than four hundred spindle whorls, small weights used to spin thread. Because of this large number, archaeologists have concluded that the settlement's residents produced cloth mainly to trade with distant towns.\n\n**Text 2**\nArchaeologist Nnamdi Eze points out that spindle whorls turn up in nearly every household of the period, since families spun thread for their own clothing. Without other evidence, such as cloth seals or records of sales, a large number of whorls shows only that many people at a site spun thread.",
        stem: "Based on the texts, how would Eze (Text 2) most likely respond to the archaeologists' conclusion in Text 1?",
        choices: [
          'He would argue that the spindle whorls alone do not show that the residents made cloth for trade.',
          'He would argue that the residents of Kestrel Hill did not make cloth at all.',
          'He would agree that the number of spindle whorls proves the residents traded cloth with distant towns.',
          'He would argue that the objects found at Kestrel Hill were not used for spinning thread.',
        ],
        correct: 0,
        explanation:
          'The archaeologists in Text 1 reason from the number of whorls to trade. Eze says whorls were found in almost every household because families made their own clothing, so without other evidence, many whorls show "only that many people at a site spun thread." He would argue “that the spindle whorls alone do not show that the residents made cloth for trade.” He accepts that people spun thread, so he does not deny that they made cloth. He rejects the archaeologists\' reasoning rather than agreeing with it. He never questions what the whorls were used for.',
        hint: 'Eze does not deny the whorls exist. What does he say they can and cannot tell us?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Too extreme: Eze says families spun thread for their own clothing, so he agrees that cloth was made. He questions only the trade.',
          },
          2: {
            type: 'MISREAD',
            why: 'Eze says that without seals or sales records, many whorls show only that people spun thread. He rejects this reasoning.',
          },
          3: {
            type: 'TRAP',
            why: 'Eze treats the whorls as spinning tools, just as Text 1 does. He disagrees about what they show, not what they are.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        passage:
          "**Text 1**\nCritics have often described the poems of Ines Calder as cold. They point to her spare language and her refusal to state her own feelings directly, even in poems about the deaths of people close to her.\n\n**Text 2**\nScholar Rui Tavares argues that Calder's restraint is the source of her poems' emotional power. By describing a single empty chair or an unopened letter without comment, she leaves readers to supply the grief themselves, and they feel it more sharply for having done so.",
        stem: "Which choice best describes a difference in how the critics in Text 1 and Tavares in Text 2 view Calder's restraint?",
        choices: [
          'The critics praise her restraint, whereas Tavares believes it weakens her poems.',
          'The critics believe her language is too elaborate, whereas Tavares believes it is appropriately plain.',
          'The critics believe she writes mainly about grief, whereas Tavares believes she rarely does.',
          "The critics believe her restraint makes the poems emotionally distant, whereas Tavares believes it deepens readers' emotional response.",
        ],
        correct: 3,
        explanation:
          'The critics call Calder\'s poems "cold" because she uses spare language and does not state her feelings. Tavares sees the same restraint as "the source of her poems\' emotional power," because readers feel the grief "more sharply." So “The critics believe her restraint makes the poems emotionally distant, whereas Tavares believes it deepens readers\' emotional response.” The first choice reverses the two views. The critics call her language "spare," not elaborate. Both texts treat grief as one of her subjects, so neither disputes it.',
        hint: "Both texts describe the same feature of Calder's poems. Does each text see it as a weakness or a strength?",
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You reversed the views. The critics call the poems "cold," and Tavares praises the restraint as a source of power.',
          },
          1: {
            type: 'MISREAD',
            why: 'The critics describe her language as "spare," which is the opposite of elaborate. They find it cold, not overdone.',
          },
          2: {
            type: 'TRAP',
            why: 'Both texts mention poems about loss and grief. The disagreement is about the effect of her restraint, not her subjects.',
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'HARD',
        passage:
          '**Text 1**\nSupporters of daylight saving time argue that moving clocks forward in spring saves energy. With an extra hour of daylight in the evening, they reason, households switch on fewer electric lights.\n\n**Text 2**\nEconomists Hana Ostrova and Lev Mård compared household electricity use in a region before and after it adopted daylight saving time. Evening spending on lighting did fall. But households ran air conditioners more on warm evenings and heaters more on dark, chilly mornings, and these increases were larger, so total household electricity use rose slightly.',
        stem: "Based on the texts, how would Ostrova and Mård (Text 2) most likely respond to the supporters' argument in Text 1?",
        choices: [
          'They would reject the claim that daylight saving time reduces the use of electric lights.',
          'They would agree that daylight saving time lowers total household energy use.',
          'They would accept that daylight saving time reduces electricity used for lighting but argue that other increases outweigh this saving.',
          'They would argue that daylight saving time has no measurable effect on household electricity use.',
        ],
        correct: 2,
        explanation:
          'The supporters say daylight saving time saves energy because households use fewer lights. Ostrova and Mård found that lighting use "did fall," which matches part of the argument. But increases in air conditioning and heating "were larger," so total use rose. They would “accept that daylight saving time reduces electricity used for lighting but argue that other increases outweigh this saving.” They confirm the drop in lighting, so they would not reject it. Total use rose, so they would not agree it falls overall. They measured changes in both directions, so they would not say there is no effect.',
        hint: "Separate the two parts of the supporters' case: the effect on lighting and the effect on total energy. Do the economists accept both?",
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Ostrova and Mård found that evening lighting use "did fall," so they confirm this part of the supporters\' reasoning.',
          },
          1: {
            type: 'MISREAD',
            why: 'You stopped at the drop in lighting. Heating and cooling rose by more, so total household use went up, not down.',
          },
          3: {
            type: 'TRAP',
            why: 'Too extreme: lighting use fell, heating and cooling rose, and total use rose slightly. Those are measurable effects.',
          },
        },
      },
      {
        id: 'q406',
        difficulty: 'HARD',
        passage:
          '**Text 1**\nThe logbooks of sea captain Elias Pruitt, written in the 1850s, record dozens of sightings of "ice fields" in the waters south of Cape Morrow, where sea ice is rare today. Climate historians have treated the logbooks as evidence that winters in the region were once much colder.\n\n**Text 2**\nHistorian Sabine Lacombe notes that sailors of Pruitt\'s era used "ice field" for any wide expanse of floating ice, including masses of icebergs that had broken off distant glaciers. Such ice, she observes, can drift for hundreds of kilometers on ocean currents into waters far too warm to freeze.',
        stem: "Based on the texts, how would Lacombe (Text 2) most likely respond to the climate historians' use of the logbooks in Text 1?",
        choices: [
          'She would argue that Pruitt invented the sightings to make his voyages seem more dangerous.',
          "She would argue that the region's winters in the 1850s were warmer than they are today.",
          'She would agree that the logbooks prove the sea near Cape Morrow once froze each winter.',
          'She would caution that the ice Pruitt saw may have drifted from elsewhere, so it may not show that the local waters were colder.',
        ],
        correct: 3,
        explanation:
          'The climate historians assume the "ice fields" formed near Cape Morrow, which would mean the local winters were colder. Lacombe points out that the term also covered icebergs from distant glaciers, which can drift "into waters far too warm to freeze." She would caution “that the ice Pruitt saw may have drifted from elsewhere, so it may not show that the local waters were colder.” She does not doubt that Pruitt saw ice; she questions what the ice means. She offers no evidence about whether winters were warmer then. Her point undermines, rather than supports, the claim that the logbooks prove local freezing.',
        hint: 'Lacombe does not question whether Pruitt saw ice. What does she question about where the ice came from?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Lacombe accepts that Pruitt saw floating ice. She questions where it formed, not whether he told the truth.',
          },
          1: {
            type: 'TRAP',
            why: 'Lacombe shows the logbooks may not prove colder winters, but that is not evidence that winters were warmer then.',
          },
          2: {
            type: 'MISREAD',
            why: 'Lacombe explains that the ice may have drifted in from distant glaciers, which weakens the claim that local waters froze.',
          },
        },
      },
    ],
  },
};
