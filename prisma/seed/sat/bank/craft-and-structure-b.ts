import type { SatBank } from '../types';

/** Extra craft-and-structure items (part b). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'craft-and-structure',
  items: {
    'words-in-context': [
      {
        id: 'q201',
        difficulty: 'EASY',
        passage:
          'The ruby-throated hummingbird weighs only about three grams, yet its fall migration is remarkably ______: many individuals fly nonstop across the Gulf of Mexico, a journey of roughly 800 kilometers that can take close to a full day without rest.',
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['brief', 'colorful', 'leisurely', 'demanding'],
        correct: 3,
        explanation:
          'The word "yet" contrasts the bird\'s tiny size with its migration, and the colon explains what the migration involves: a nonstop flight of about 800 kilometers taking "close to a full day without rest." That is a hard journey, so “demanding” fits. “brief” and “leisurely” contradict the long, restless flight. “colorful” describes the bird\'s feathers, perhaps, but not a journey.',
        hint: 'Read the details after the colon. What kind of journey is a nonstop, day-long flight over open water?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The bird is small, but the flight is long: about 800 kilometers and nearly a full day. Size is not the same as duration.',
          },
          1: {
            type: 'TRAP',
            why: 'Hummingbirds are known for bright feathers, but the blank describes the migration, which the text says is long and tiring.',
          },
          2: {
            type: 'MISREAD',
            why: 'A flight "without rest" for nearly a day is the opposite of relaxed and unhurried.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        passage:
          'Before the county court could settle the dispute between two neighboring orchards over water rights, the judge walked the length of the shared creek herself, measuring how much water actually flowed past each property during the dry month of August.',
        stem: 'As used in the text, what does the word "settle" most nearly mean?',
        choices: ['resolve', 'inhabit', 'sink', 'calm'],
        correct: 0,
        explanation:
          'A court deals with a "dispute" by reaching a decision that ends it, so "settle" means “resolve.” The judge measured the water to gather facts before deciding. “inhabit” is the meaning in "settlers settled the valley." “sink” is the meaning in "sediment settles." “calm” is close (to settle nerves), but a court does not soothe a dispute; it decides it.',
        hint: 'What does a court do to a disagreement between two parties?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'This is the meaning in "pioneers settled the valley." A court does not live in a dispute; it decides it.',
          },
          2: {
            type: 'TRAP',
            why: 'This is the meaning in "dust settled to the bottom." It fits physical objects, not a legal disagreement.',
          },
          3: {
            type: 'TRAP',
            why: "Close, but calming a dispute only quiets it. A court's job is to end the disagreement with a decision.",
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        passage:
          "Chef Lucia Ferrante's restaurant has no printed menu. Instead, the dishes change daily according to whatever local farmers bring to the kitchen door that morning. This ______ approach means that regular diners rarely eat the same meal twice.",
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['rigid', 'flexible', 'costly', 'ancient'],
        correct: 1,
        explanation:
          "Ferrante's menu changes every day depending on what arrives, so the approach adapts easily. “flexible” is correct. “rigid” is the opposite: a fixed menu would be rigid. Nothing in the text discusses prices, so “costly” is unsupported. “ancient” does not describe a daily approach and has no support in the text.",
        hint: 'The menu changes every day based on what arrives. What word describes an approach that adapts easily?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'A menu that changes every morning is the opposite of fixed. Rigid would describe a printed menu that never changes.',
          },
          2: {
            type: 'TRAP',
            why: 'Restaurants can be expensive, but the text never mentions prices. The blank describes how the menu is planned.',
          },
          3: {
            type: 'TRAP',
            why: 'Buying from local farmers can sound old-fashioned, but nothing says the approach is old; it describes daily change.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'HARD',
        passage:
          "Economic historians have documented how land near the valley's new railroad depot appreciated sharply in the 1880s. Parcels that had sold for a few dollars an acre before the line opened fetched many times that price a decade later, as merchants and farmers competed for access to the tracks.",
        stem: 'As used in the text, what does the word "appreciated" most nearly mean?',
        choices: ['valued', 'acknowledged', 'rose in price', 'welcomed'],
        correct: 2,
        explanation:
          'The second sentence explains the first: parcels that sold for "a few dollars an acre" later "fetched many times that price." The land "appreciated" in the financial sense, so it “rose in price.” “valued” is tempting because appreciation is related to value, but land does not value anything; people value land. “acknowledged” (as in "I appreciate your point") and “welcomed” (as in "I appreciate your help") are the everyday meanings of "appreciate," which require a person doing the appreciating.',
        hint: 'The land is the subject of the verb. What does the second sentence say happened to its price?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Appreciation is about value, but "the land valued" would mean the land judged something. Here the land itself gained value.',
          },
          1: {
            type: 'METHOD',
            why: 'You used the "I appreciate your point" meaning without testing it. Land cannot recognize anything.',
          },
          3: {
            type: 'METHOD',
            why: 'This is the "I appreciate your help" meaning. Land cannot welcome anything; it can only gain or lose value.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        passage:
          'News reports described the 2019 breakup of the Halvard Ice Shelf as sudden, but glaciologist Inga Thorsen characterizes the collapse as ______. Satellite images, she notes, show cracks lengthening and widening slowly for fifteen years before the final break.',
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['precipitous', 'cataclysmic', 'unforeseen', 'protracted'],
        correct: 3,
        explanation:
          '"But" contrasts the news reports\' word "sudden" with Thorsen\'s view, and her evidence is that cracks grew "slowly for fifteen years." A collapse drawn out over years is “protracted.” “precipitous” means sudden and steep, the view Thorsen rejects. “cataclysmic” stresses violence or disaster, which says nothing about timing. “unforeseen” matches the reports\' surprise, but Thorsen argues the cracks were visible for years.',
        hint: 'Thorsen disagrees with "sudden." Her evidence is about how long the process took.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '"Precipitous" means abrupt, which is the news reports\' view. "But" signals that Thorsen sees it the opposite way.',
          },
          1: {
            type: 'TRAP',
            why: "An ice shelf collapse may be dramatic, but Thorsen's point is about timing: fifteen years of slow cracking.",
          },
          2: {
            type: 'TRAP',
            why: 'Thorsen says the cracks were visible in satellite images for years, which means the collapse could have been anticipated.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        passage:
          "The following text is from an original short story.\nMarguerite insisted to her sister that she was untroubled by their brother's departure for the city. Her hands, however, betrayed her: all through the conversation she folded and refolded his last letter until the paper split along its creases.",
        stem: 'As used in the text, what does the word "betrayed" most nearly mean?',
        choices: ['revealed', 'abandoned', 'deceived', 'harmed'],
        correct: 0,
        explanation:
          'Marguerite claims she is "untroubled," but her nervous folding of the letter shows how she really feels. Her hands made her true feelings visible against her will, so "betrayed" means “revealed.” “abandoned” and “deceived” are the familiar meanings of "betray" (being disloyal or tricking someone), but her hands do not leave her or trick her; they expose her. “harmed” does not fit either: the hands damage the letter, not Marguerite.',
        hint: 'Marguerite says one thing, and her hands show another. What did her hands do to her real feelings?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Abandoning is the disloyalty sense of "betray." Her hands do not leave her; they give away how she feels.',
          },
          2: {
            type: 'TRAP',
            why: 'Her hands do the opposite of deceiving: they show the truth her words are hiding.',
          },
          3: {
            type: 'MISREAD',
            why: 'The hands tear the letter, not Marguerite. The word describes what they show about her feelings.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        passage:
          'Sociologist Darnell Hayes found that residents of the Riverside neighborhood were ______ about the proposed light-rail line. In interviews, most praised the shorter commutes it promised while also worrying that it would raise rents and push longtime tenants out of the area.',
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['enthusiastic', 'ambivalent', 'apathetic', 'misinformed'],
        correct: 1,
        explanation:
          'The residents had mixed feelings: they "praised the shorter commutes" but worried about rising rents. Holding both positive and negative views at once is being “ambivalent.” “enthusiastic” captures only the praise. “apathetic” means not caring, but residents had strong views on both sides. Nothing suggests residents misunderstood the plan, so “misinformed” is unsupported.',
        hint: 'Residents both praised and worried about the line. What word describes having both reactions at once?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This captures only the praise. The residents also worried that the line would push longtime tenants out.',
          },
          2: {
            type: 'TRAP',
            why: 'Apathetic means uninterested, but residents had strong opinions: praise for one effect and worry about another.',
          },
          3: {
            type: 'TRAP',
            why: 'Nothing in the text says residents had wrong information. Their concerns are presented as reasonable.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'MEDIUM',
        passage:
          'At midnight, the sentries who had guarded the river bridge since dusk were relieved by a fresh company of soldiers. The exhausted men handed over their posts, collected their gear and marched back to camp to sleep.',
        stem: 'As used in the text, what does the word "relieved" most nearly mean?',
        choices: ['comforted', 'lightened', 'replaced', 'reassured'],
        correct: 2,
        explanation:
          'A fresh company arrived, and the original sentries "handed over their posts" and went to sleep. In military usage, to relieve a guard is to take over the duty, so "relieved" means “replaced.” “comforted” and “reassured” are the emotional meaning ("relieved to hear the news"), but the text describes a change of guard, not anyone\'s feelings. “lightened” is the "relieve a burden" sense; it describes a load, while here the soldiers themselves are swapped out.',
        hint: 'What did the fresh company do, and what did the original sentries do afterward?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This is the emotional meaning of "relieved." The text describes one group taking over another\'s duty, not comfort.',
          },
          1: {
            type: 'TRAP',
            why: 'One relieves a burden by lightening it, but here the soldiers are relieved, meaning other soldiers take their place.',
          },
          3: {
            type: 'TRAP',
            why: 'Nobody is calmed or encouraged. The fresh company takes over the posts so the tired sentries can leave.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'HARD',
        passage:
          "The printers' guild of seventeenth-century Antwerp held a charter granting it control over all bookselling in the city. Court and market records, however, show that the guild rarely enforced this right: unlicensed peddlers sold pamphlets openly in the main square for decades without penalty. The guild's monopoly, in other words, was largely ______.",
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['lucrative', 'contested', 'pervasive', 'notional'],
        correct: 3,
        explanation:
          '"In other words" signals that the blank restates what came before: the guild had the right on paper, but it "rarely enforced" it, and unlicensed sellers operated "without penalty." A monopoly that existed in theory but not in practice is “notional.” “lucrative” (profitable) is unsupported, and an unenforced monopoly would likely earn little. “contested” is tempting, but the text describes neglect, not an open challenge or dispute. “pervasive” contradicts the evidence that peddlers sold freely.',
        hint: '"In other words" means the blank sums up what precedes it. The guild had a right on paper; what happened in practice?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Nothing mentions profits, and a monopoly that was ignored for decades would be unlikely to bring much money.',
          },
          1: {
            type: 'TRAP',
            why: 'The peddlers ignored the right rather than disputing it, and the guild never fought back. That is neglect, not a contest.',
          },
          2: {
            type: 'MISREAD',
            why: 'Peddlers sold freely "without penalty," so the guild\'s control was weak, not widespread.',
          },
        },
      },
      {
        id: 'q210',
        difficulty: 'HARD',
        passage:
          "Critics admired the economy of choreographer Leila Amari's new piece. With only four dancers, a single chair and a bare stage, she conveyed three generations of a family's history in under twenty minutes, letting a repeated gesture stand in for years of shared experience.",
        stem: 'As used in the text, what does the word "economy" most nearly mean?',
        choices: [
          'efficiency of expression',
          'affordability',
          'financial organization',
          'frugality',
        ],
        correct: 0,
        explanation:
          'The second sentence shows what critics admired: Amari conveyed a great deal (three generations) with very little (four dancers, one chair, a bare stage, a repeated gesture). "Economy" here means achieving much with few means, so “efficiency of expression” is correct. “affordability” and “frugality” are related to economy in the money sense; a small cast might save money, but critics are praising the artistic achievement, not the budget. “financial organization” is the sense in "the national economy."',
        hint: 'What did Amari accomplish, and with how much? Critics are praising an artistic quality.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'A bare stage may be cheap, but critics are praising how much the piece says with little, not its low cost.',
          },
          2: {
            type: 'TRAP',
            why: 'This is the "national economy" meaning, which describes a system of money and trade, not a dance piece.',
          },
          3: {
            type: 'TRAP',
            why: 'Frugality is careful saving, usually of money. The text praises artistic restraint that achieves a lot, not thrift.',
          },
        },
      },
      {
        id: 'q211',
        difficulty: 'HARD',
        passage:
          "Linguist Paolo Ferri notes that speakers of the Alpine dialect he studies are hardly ______ outside influence: they readily adopt English technical terms for computers and machinery. What they resist, he argues, is grammatical change, since borrowed verbs are forced into the dialect's own conjugation patterns rather than keeping their English forms.",
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['receptive to', 'averse to', 'reliant on', 'enamored of'],
        correct: 1,
        explanation:
          '"Hardly" flips the meaning of the blank: whatever the word is, the speakers are NOT that, and the colon explains that they "readily adopt" English terms. So they are not opposed to it: “averse to” (hardly averse = quite willing) fits. The next sentence confirms the contrast: what they do resist is grammar, not words. “receptive to” and “enamored of” are traps for readers who miss "hardly": saying speakers are hardly receptive would contradict "readily adopt." “reliant on” is off point: the text is about willingness to accept influence, not dependence on it.',
        hint: 'Notice "hardly." The speakers readily adopt new words, so what are they NOT?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You described the speakers without the word "hardly." "Hardly receptive" would contradict "readily adopt."',
          },
          2: {
            type: 'TRAP',
            why: 'The text is about whether speakers welcome or resist outside words, not about whether they depend on them.',
          },
          3: {
            type: 'MISREAD',
            why: 'This ignores "hardly." Saying they are not fond of outside influence clashes with their eager borrowing.',
          },
        },
      },
    ],
    'text-structure-purpose': [
      {
        id: 'q201',
        difficulty: 'EASY',
        passage:
          "The Fresnel lens, introduced in the 1820s, allowed lighthouses to be seen much farther out to sea. Instead of one thick curved piece of glass, the lens uses rings of thin glass prisms arranged around a central lamp. Each ring bends the lamp's light into a single horizontal beam, so far less light is wasted than with earlier mirrors and lenses.",
        stem: 'Which choice best states the main purpose of the text?',
        choices: [
          'To describe the life of the inventor of the Fresnel lens',
          'To argue that modern lighthouses no longer need Fresnel lenses',
          'To compare the cost of glass lenses with the cost of mirrors',
          'To explain how a design feature allowed an invention to improve lighthouses',
        ],
        correct: 3,
        explanation:
          'The first sentence states what the Fresnel lens did (made lighthouses visible farther away), and the next two explain how its rings of prisms gather light into one beam. The text aims “To explain how a design feature allowed an invention to improve lighthouses.” The inventor is never discussed. Modern lighthouses are not mentioned. Mirrors are mentioned only as less efficient, not compared by cost.',
        hint: 'The first sentence says what the lens did. What do the other two sentences add?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The lens is named after a person, but the text says nothing about him. It focuses on how the lens works.',
          },
          1: {
            type: 'TRAP',
            why: 'The text never mentions modern lighthouses or newer technology, so it cannot argue anything about them.',
          },
          2: {
            type: 'TRAP',
            why: 'Earlier mirrors are compared only for how much light they waste. Cost is never discussed.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        passage:
          'When the public library in the town of Wexford Hills began lending tools, from power drills to sewing machines, some residents doubted that anyone would use them. Within a year, items in the collection had been borrowed more than six thousand times, and the library expanded it to include gardening equipment and camping gear.',
        stem: 'Which choice best describes the overall structure of the text?',
        choices: [
          'It describes a new program, notes early doubts about it, and then reports its success.',
          'It describes a problem in a town and then proposes a program to solve it.',
          "It compares two libraries' approaches to lending tools.",
          'It explains why some residents opposed a program and how the library changed the program in response.',
        ],
        correct: 0,
        explanation:
          'The text introduces the tool-lending program, mentions that "some residents doubted" it would be used, and then reports more than six thousand loans and an expansion. It “describes a new program, notes early doubts about it, and then reports its success.” No problem is described before the program, and nothing is proposed. Only one library appears. The library expanded the program because of its success, not in response to opposition; the residents only doubted it would be used.',
        hint: 'Follow the text in order: what is introduced, what do some people think, and what actually happens?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The program already exists at the start of the text; no problem is described first and nothing is proposed.',
          },
          2: {
            type: 'TRAP',
            why: 'The text is about only one library, so there is nothing to compare.',
          },
          3: {
            type: 'MISREAD',
            why: 'Residents doubted the program would be used; they did not oppose it. The library expanded it because it succeeded.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        passage:
          'The following text is from an original short story.\nGrandpa Ruiz had never trusted machines. **He wound his watch by hand every morning, kept his accounts in pencil, and refused to buy a car until he was sixty.** So when he asked me to teach him how to send a video message, I nearly dropped the phone.',
        stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
        choices: [
          'It explains why the narrator was surprised by a request.',
          'It provides examples that support the claim made in the previous sentence.',
          "It describes a change in Grandpa Ruiz's attitude toward technology.",
          'It shows that Grandpa Ruiz was skilled at repairing machines.',
        ],
        correct: 1,
        explanation:
          'The first sentence claims Grandpa Ruiz "had never trusted machines." The bolded sentence lists three habits that show this distrust. It “provides examples that support the claim made in the previous sentence.” It helps set up the narrator\'s surprise, but the surprise itself and the request come in the final sentence. The bolded habits show no change in attitude; the change appears only in the last sentence. Nothing suggests he repaired machines.',
        hint: 'How do winding a watch by hand and keeping accounts in pencil relate to the first sentence?',
        traps: {
          0: {
            type: 'TRAP',
            why: "Partly true but off focus: the sentence's direct job is to illustrate his distrust. The surprise and request come later.",
          },
          2: {
            type: 'MISREAD',
            why: 'The bolded habits show his long-standing distrust. Any change appears only in the final sentence.',
          },
          3: {
            type: 'TRAP',
            why: 'Winding a watch is not repairing it. The habits show he avoided modern machines, not that he fixed them.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        passage:
          "Most stars in the Milky Way are red dwarfs, small, cool stars far dimmer than the Sun. Because a planet must orbit very close to a red dwarf to stay warm enough for liquid water, astronomers once doubted such planets could be habitable: so close in, a planet would be battered by the radiation from the star's frequent flares. Recent models suggest, however, that a thick atmosphere or a deep ocean could shield a planet's surface from much of that radiation.",
        stem: 'Which choice best states the main purpose of the text?',
        choices: [
          'To argue that planets orbiting red dwarfs are more likely to support life than planets orbiting stars like the Sun',
          'To explain why red dwarfs are the most common stars in the Milky Way',
          'To present a reason for doubting that certain planets could support life and then describe findings that weaken that doubt',
          'To describe the methods astronomers use to detect planets orbiting red dwarfs',
        ],
        correct: 2,
        explanation:
          'The text explains why astronomers "once doubted" planets near red dwarfs could be habitable (flare radiation), and then "however" introduces models showing an atmosphere or ocean "could shield" the surface. Its purpose is “To present a reason for doubting that certain planets could support life and then describe findings that weaken that doubt.” The text never says these planets are more likely to host life than planets orbiting Sun-like stars. It states that red dwarfs are common but does not explain why. Detection methods are not discussed.',
        hint: 'What did astronomers once think, and what does "however" introduce?',
        traps: {
          0: {
            type: 'TRAP',
            why: "Too strong: the models show such planets might be shielded, not that they beat Sun-like stars' planets.",
          },
          1: {
            type: 'TRAP',
            why: 'The text says red dwarfs are common but never explains why. That fact is background, not the purpose.',
          },
          3: {
            type: 'TRAP',
            why: 'The text discusses whether such planets could be habitable, not how astronomers find them.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        passage:
          "Historians have often explained the decline of the river port of Calloway in the 1880s by pointing to the new railroad, which carried goods inland faster than barges could. Records from the port's harbor office complicate this account. They show that shipments had already fallen by half in the decade before the railroad opened, as silt from logging upstream made the channel too shallow for large vessels.",
        stem: 'Which choice best describes the overall structure of the text?',
        choices: [
          'It describes the construction of a railroad and then argues that the railroad harmed local businesses.',
          "It presents two explanations for a port's decline and concludes that both are equally likely.",
          'It explains how silt affects river channels and then argues that logging should have been regulated.',
          'It presents a common explanation for a historical change and then introduces evidence pointing to an earlier cause.',
        ],
        correct: 3,
        explanation:
          'First the text gives historians\' usual explanation (the railroad). Then harbor records "complicate this account," showing shipments had already halved before the railroad, because of silt. The text “presents a common explanation for a historical change and then introduces evidence pointing to an earlier cause.” The railroad\'s construction is not described, and the text moves away from blaming it. The two explanations are not treated as equal: the records favor the silt. Regulation of logging is never argued.',
        hint: 'What does "complicate this account" signal about the relationship between the first sentence and the rest?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The text questions how much the railroad mattered. It does not describe building it or blame it for harm.',
          },
          1: {
            type: 'TRAP',
            why: 'The records show decline began before the railroad, so the text favors the silt explanation rather than calling it a tie.',
          },
          2: {
            type: 'TRAP',
            why: 'Logging is part of the evidence, but the text never says it should have been regulated. That opinion is added.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        passage:
          'Plants cannot run from hungry insects, but many can call for help. **When caterpillars chew its leaves, a corn plant releases a blend of airborne chemicals different from the one it emits when its leaves are simply torn.** Parasitic wasps follow this distinctive scent to the plant, where they lay their eggs inside the caterpillars, eventually killing them.',
        stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
        choices: [
          'It describes a specific plant response that begins to illustrate the claim that plants can "call for help."',
          'It explains how parasitic wasps locate caterpillars.',
          'It challenges the idea that plants cannot escape insects.',
          'It presents an exception to the claim made in the first sentence.',
        ],
        correct: 0,
        explanation:
          'The first sentence claims plants "can call for help." The bolded sentence gives the first part of an example: corn releases a special chemical blend when caterpillars attack. The final sentence completes the example by showing who answers the call. So the bolded sentence “describes a specific plant response that begins to illustrate the claim that plants can "call for help."” The wasps\' use of the scent is described in the final sentence, not the bolded one. The text accepts that plants cannot run, so it does not challenge that idea. The corn example supports the opening claim rather than being an exception.',
        hint: 'Connect the bolded sentence to "call for help." What is the corn plant doing?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'That is what the final sentence does. The bolded sentence describes what the corn plant releases.',
          },
          2: {
            type: 'MISREAD',
            why: 'The text agrees plants "cannot run." It shows how they get help in another way, not that they can escape.',
          },
          3: {
            type: 'TRAP',
            why: "The corn plant's chemical signal is an example of calling for help, so it supports the claim instead of breaking it.",
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        passage:
          'The following text is from an original short story.\nThe house was smaller than Teodora remembered. The staircase she had once climbed as if it were a mountain had only eleven steps; the garden that had seemed endless stopped at a low stone wall she could easily step over. She stood in the front hall and laughed, a little sadly, at how her memory had stretched everything to fit the size of a child.',
        stem: 'Which choice best states the main purpose of the text?',
        choices: [
          'To describe renovations made to a house since a character last lived there',
          "To convey a character's realization that her memories of a place were shaped by her childhood perspective",
          'To suggest that a character regrets having left her childhood home',
          "To explain why a character's family decided to sell their house",
        ],
        correct: 1,
        explanation:
          'Teodora finds the stairs and garden smaller than she recalls and realizes that "her memory had stretched everything to fit the size of a child." The text\'s purpose is “To convey a character\'s realization that her memories of a place were shaped by her childhood perspective.” The house has not changed; her perspective has, so renovations are not the point. Her laugh is "a little sad," but nothing says she regrets leaving. A sale is never mentioned.',
        hint: 'Look at the last sentence. Why does everything seem smaller to Teodora now?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The house only seems smaller because Teodora has grown. The last sentence credits her memory, not any rebuilding.',
          },
          2: {
            type: 'TRAP',
            why: 'Her laugh is "a little sad," but that wistfulness is about memory. The text never says she wishes she had stayed.',
          },
          3: {
            type: 'TRAP',
            why: 'Nothing in the text mentions a sale. You are adding a story the passage does not tell.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'HARD',
        passage:
          "Researchers studying online reviews have found that a product's average rating tends to decline over time. One explanation is that early buyers, who seek out new products, are especially likely to enjoy them. Economist Farah Qureshi offers a different account. She found that ratings fell even for products whose buyers changed little over time, but only on websites that display the current average before a customer writes a review. Later reviewers, she suggests, may be reacting to that average, lowering their scores to correct what they see as inflated praise.",
        stem: 'Which choice best describes the overall structure of the text?',
        choices: [
          'It reports a pattern and then presents research showing that the pattern does not actually exist.',
          'It presents two explanations for a pattern and shows that they are fully compatible.',
          'It reports a pattern, offers one explanation for it, and then describes research supporting an alternative explanation.',
          'It describes a research method, identifies a flaw in it, and proposes a way to correct the flaw.',
        ],
        correct: 2,
        explanation:
          'The text reports that ratings decline, gives one explanation (early buyers like new products more), and then describes Qureshi\'s "different account," backed by her finding that ratings fell only where the average was shown. It “reports a pattern, offers one explanation for it, and then describes research supporting an alternative explanation.” Qureshi\'s findings confirm that ratings fall, so the pattern is not denied. Her account is presented as "different," and her evidence (falls even when buyers did not change) works against the first explanation, so the two are not shown to be compatible. No research method is critiqued or corrected.',
        hint: "Qureshi's research does not dispute that ratings fall. What does it dispute?",
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Qureshi found that ratings did fall. Her research questions why the pattern happens, not whether it does.',
          },
          1: {
            type: 'TRAP',
            why: 'Her finding that ratings fell even when buyers changed little cuts against the first explanation, so they are not shown to fit together.',
          },
          3: {
            type: 'TRAP',
            why: 'Qureshi questions an explanation, not a method of measurement, and she proposes no correction.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'HARD',
        passage:
          'Translators of classical Chinese poetry face a problem with no perfect solution. The language often leaves out subjects and verb tenses, so a single line might mean "I watch the moon rise" or "She watched the moon rise" equally well. **Many translators simply choose one reading, producing smooth English that hides the ambiguity.** Poet and translator Wen Liu takes the opposite approach, printing several possible versions of each line side by side so that readers can feel the openness of the original.',
        stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
        choices: [
          'It presents the solution that the author of the text recommends.',
          'It explains why classical Chinese poetry often omits subjects and verb tenses.',
          'It gives an example of the kind of ambiguity described in the previous sentence.',
          'It describes a common approach that sets up a contrast with the approach of the translator discussed next.',
        ],
        correct: 3,
        explanation:
          'The bolded sentence describes what "many translators" do: pick one reading. The next sentence says Wen Liu "takes the opposite approach." The bolded sentence therefore “describes a common approach that sets up a contrast with the approach of the translator discussed next.” The author notes that this approach "hides the ambiguity," which is hardly a recommendation. The sentence does not explain why the language omits subjects. The example of ambiguity (the moon line) is in the previous sentence, not the bolded one.',
        hint: 'Look at the phrase "the opposite approach" in the next sentence. Opposite to what?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The author says this approach "hides the ambiguity," a drawback. The text presents Wen Liu\'s method more favorably.',
          },
          1: {
            type: 'TRAP',
            why: 'The text states that the language omits subjects but never explains why. The bolded sentence is about translators.',
          },
          2: {
            type: 'MISREAD',
            why: 'The moon line in the previous sentence is the example of ambiguity. The bolded sentence describes how translators respond.',
          },
        },
      },
      {
        id: 'q210',
        difficulty: 'HARD',
        passage:
          "Ecologists have long treated lichens as indicators of clean air, since many species die when exposed to sulfur dioxide. As sulfur emissions have fallen in many European cities, lichens have returned to urban trees. Botanist Henrik Lund notes, though, that the returning species are mostly ones that thrive on nitrogen compounds from traffic exhaust and farm fertilizer. The lichens' comeback, he argues, signals a change in the kind of pollution, not its disappearance.",
        stem: 'Which choice best states the main purpose of the text?',
        choices: [
          'To explain how an apparent sign of improvement may reflect a shift in a problem rather than its end',
          'To argue that lichens are no longer useful as indicators of air quality',
          'To show that efforts to reduce sulfur emissions in European cities have failed',
          'To describe how lichens absorb nitrogen compounds from the air',
        ],
        correct: 0,
        explanation:
          'Lichens returning to city trees looks like a sign of cleaner air. Lund points out that the returning species thrive on nitrogen pollution, so the comeback "signals a change in the kind of pollution, not its disappearance." The text aims “To explain how an apparent sign of improvement may reflect a shift in a problem rather than its end.” Lund still reads lichens as indicators; he just reads them differently, so the text does not say they are useless. Sulfur emissions "have fallen," so those efforts did not fail. How lichens absorb nitrogen is never explained.',
        hint: 'Lund does not deny that lichens have returned. What does he say their return actually tells us?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Lund uses the lichens as evidence about pollution, so he still treats them as indicators. He just reads them differently.',
          },
          2: {
            type: 'MISREAD',
            why: 'The text says sulfur emissions "have fallen." Lund\'s point is that a different pollutant remains, not that cuts failed.',
          },
          3: {
            type: 'TRAP',
            why: 'The text says some lichens thrive on nitrogen compounds but never explains how they take them in.',
          },
        },
      },
      {
        id: 'q211',
        difficulty: 'HARD',
        passage:
          'The following text is from an original novel.\nFor forty years, the clock above the square in Vell had run four minutes slow, and for forty years the town had arranged itself around the error. Shops opened at what the clock called eight; the noon bell rang, by any honest watch, at four minutes past. When a visiting engineer finally repaired the mechanism, no one thanked him. For a week, people arrived early to locked doors and late to departing coaches, and then the town council quietly voted to have the clock set back.',
        stem: 'Which choice best describes the overall structure of the text?',
        choices: [
          'It describes a flaw in a clock and then explains why an engineer was unable to repair it.',
          'It describes a long-standing flaw, shows how a community adapted to it, and then shows the community restoring the flaw after it is corrected.',
          "It describes a problem and then shows how an outsider's solution led a community to adopt more accurate habits.",
          "It contrasts the town's attitude toward the clock before it was built with its attitude afterward.",
        ],
        correct: 1,
        explanation:
          'The passage first describes the slow clock, then how the town "arranged itself around the error," then the engineer\'s repair, the confusion that followed, and the council\'s vote "to have the clock set back." It “describes a long-standing flaw, shows how a community adapted to it, and then shows the community restoring the flaw after it is corrected.” The engineer did repair the clock. The repair caused confusion, and the town undid it rather than adopting accurate habits. The clock existed throughout; nothing describes the time before it was built.',
        hint: 'Track the clock through the whole passage: what was wrong, how people lived with it, what changed, and what the council did.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The engineer "repaired the mechanism." The twist is that the town did not want the repair.',
          },
          2: {
            type: 'MISREAD',
            why: 'The town did the opposite: after a week of confusion, it voted to make the clock slow again.',
          },
          3: {
            type: 'TRAP',
            why: 'The clock has been there the whole forty years. The passage never describes a time before it was built.',
          },
        },
      },
    ],
    'cross-text-connections': [
      {
        id: 'q201',
        difficulty: 'EASY',
        passage:
          '**Text 1**\nMany people believe that houseplants clean the air in homes and offices as effectively as an electric air purifier, removing harmful chemicals from the rooms they occupy.\n\n**Text 2**\nEngineers Paula Grant and Nikhil Rao calculated how many plants an office would need to match the air cleaning already done by its ordinary ventilation system. The answer was hundreds of plants per square meter of floor. Houseplants, they conclude, have little measurable effect on indoor air.',
        stem: 'Based on the texts, how would Grant and Rao (Text 2) most likely respond to the belief described in Text 1?',
        choices: [
          'They would agree with it, since plants do remove some chemicals from the air.',
          'They would argue that air purifiers are less effective than people believe.',
          'They would argue that offices should replace their ventilation systems with plants.',
          'They would argue that it greatly overstates how much houseplants affect indoor air.',
        ],
        correct: 3,
        explanation:
          'Grant and Rao found that matching ordinary ventilation would take "hundreds of plants per square meter," and they conclude plants "have little measurable effect." They would argue “that it greatly overstates how much houseplants affect indoor air.” They do not endorse the belief that plants work like purifiers. They never evaluate air purifiers. Their numbers show plants would be an absurd replacement for ventilation, not a recommended one.',
        hint: 'What did the engineers conclude about how much difference houseplants make?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Grant and Rao conclude plants have "little measurable effect," which contradicts the belief rather than supporting it.',
          },
          1: {
            type: 'TRAP',
            why: 'Text 2 compares plants to ventilation, not to air purifiers. The engineers never judge purifiers.',
          },
          2: {
            type: 'MISREAD',
            why: 'Their calculation shows it would take hundreds of plants per square meter, which argues against relying on plants.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        passage:
          '**Text 1**\nMany people think of the bicycle as a simple machine that has changed little since its invention in the nineteenth century.\n\n**Text 2**\nDesign historian Marta Kovač points out that early bicycles had no gears or brakes in the modern sense, rolled on solid rubber or even iron tires, and in some models had a front wheel taller than the rider. Features that riders now take for granted, such as chain drives, air-filled tires and lightweight frames, were added gradually over many decades.',
        stem: 'Based on the texts, how would Kovač (Text 2) most likely respond to the view described in Text 1?',
        choices: [
          'She would say that the bicycle has in fact changed considerably since its invention.',
          'She would agree that the bicycle has changed little because its basic shape is the same.',
          'She would argue that early bicycles were safer than modern ones.',
          'She would argue that the bicycle was invented much earlier than the nineteenth century.',
        ],
        correct: 0,
        explanation:
          'Text 1 says the bicycle "has changed little." Kovač lists many differences between early and modern bicycles and says new features "were added gradually over many decades." She would say “that the bicycle has in fact changed considerably since its invention.” Her examples show change, not sameness, and she never says the shape stayed the same. Safety is not compared. She does not dispute the invention date.',
        hint: 'Kovač lists features of early bicycles and features that were added later. What does that list show?',
        traps: {
          1: {
            type: 'MISREAD',
            why: "Kovač's examples, from iron tires to giant front wheels, show how different early bicycles were. She does not agree.",
          },
          2: {
            type: 'TRAP',
            why: 'Kovač lists missing brakes and solid tires, which hardly suggests early bicycles were safer. Safety is never compared.',
          },
          3: {
            type: 'TRAP',
            why: 'Kovač never questions when the bicycle was invented. Her point is about how much it changed afterward.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        passage:
          '**Text 1**\nAncient Polynesians settled islands spread across thousands of kilometers of the Pacific Ocean. They navigated without instruments, reading the positions of stars, the patterns of ocean swells and the flight paths of birds.\n\n**Text 2**\nIn 1976 the voyaging canoe Hōkūleʻa sailed from Hawaii to Tahiti, a distance of about 4,000 kilometers, guided only by traditional navigation methods. The voyage showed that the techniques used by early Polynesian navigators could reliably guide a canoe across the open ocean.',
        stem: 'Based on the texts, the authors of both texts would most likely agree with which statement?',
        choices: [
          'Modern instruments are less accurate than traditional navigation methods.',
          'Traditional Polynesian navigation techniques were capable of guiding long ocean voyages.',
          'The Hōkūleʻa followed the same route as the first settlers of Hawaii.',
          'Polynesians relied mainly on birds to find new islands.',
        ],
        correct: 1,
        explanation:
          'Text 1 says Polynesians settled islands across "thousands of kilometers" using stars, swells and birds. Text 2 says a 4,000-kilometer voyage showed these techniques "could reliably guide a canoe across the open ocean." Both support the statement that “Traditional Polynesian navigation techniques were capable of guiding long ocean voyages.” Neither text compares accuracy with modern instruments. Text 2 does not say the route matched the first settlers\' route. Birds are one of three methods in Text 1, not the main one.',
        hint: 'Find the claim supported by both the settlement history in Text 1 and the 1976 voyage in Text 2.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Both texts praise traditional methods, but neither compares them with modern instruments.',
          },
          2: {
            type: 'TRAP',
            why: 'Text 2 gives the route but never says the first settlers took the same path. That link is not in either text.',
          },
          3: {
            type: 'MISREAD',
            why: 'Text 1 lists birds as one of three methods, along with stars and swells. Neither text says birds mattered most.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        passage:
          '**Text 1**\nMany textbooks describe the medieval Silk Road as a single long route along which merchants carried silk and spices all the way from China to the Mediterranean.\n\n**Text 2**\nHistorian Yara Haddad stresses that few traders ever traveled the full distance. Instead, goods passed through many hands, moving between local merchants who each covered a short stretch before selling to the next trader along a shifting web of overland and sea paths.',
        stem: 'Based on the texts, how would Haddad (Text 2) most likely respond to the description in Text 1?',
        choices: [
          'She would argue that silk was not actually one of the goods traded.',
          'She would argue that goods from China rarely reached the Mediterranean.',
          'She would argue that it misrepresents both the shape of the trade network and the way goods typically moved along it.',
          'She would agree that most merchants carried goods the full distance.',
        ],
        correct: 2,
        explanation:
          'Text 1 describes "a single long route" with merchants traveling "all the way." Haddad describes "a shifting web" of paths, not one route, and says goods were passed between "local merchants who each covered a short stretch." She would say the description “misrepresents both the shape of the trade network and the way goods typically moved along it.” She never questions which goods were traded. Her account has goods passing hand to hand toward the west, not failing to arrive. She says "few traders ever traveled the full distance," the opposite of the last option.',
        hint: 'Haddad disagrees with two parts of the textbook description. Compare "single long route" with her "web" and the merchants\' travel.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Haddad never discusses which goods were traded. Her focus is on routes and who carried the goods.',
          },
          1: {
            type: 'MISREAD',
            why: 'Haddad says goods moved by being passed from trader to trader, not that they failed to arrive.',
          },
          3: {
            type: 'MISREAD',
            why: 'Haddad says "few traders ever traveled the full distance," which directly contradicts this.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        passage:
          "**Text 1**\nAfter the Apollo missions returned rock samples from the Moon in the late 1960s and early 1970s, laboratory analyses detected almost no water in them. Many scientists concluded that the Moon's interior was essentially dry.\n\n**Text 2**\nDecades later, a team of geochemists used newly developed instruments, able to measure far smaller quantities of water than earlier equipment, to reexamine tiny beads of volcanic glass from the same Apollo samples. They detected small but measurable amounts of water, evidence that the lunar interior once held more water than earlier studies suggested.",
        stem: 'Based on the texts, the geochemists in Text 2 would most likely attribute the conclusion described in Text 1 to',
        choices: [
          'contamination of the samples during the Apollo missions.',
          'the loss of water from the samples after they reached Earth.',
          "the scientists' decision to study rocks from the wrong region of the Moon.",
          'the limited sensitivity of the instruments used in the early analyses.',
        ],
        correct: 3,
        explanation:
          'The geochemists reexamined "the same Apollo samples" with instruments "able to measure far smaller quantities of water than earlier equipment," and found water. Since the samples were the same and only the instruments changed, they would attribute the earlier "dry" conclusion to “the limited sensitivity of the instruments used in the early analyses.” Contamination would add water, not hide it, and is never mentioned. Text 2 found water in the samples, which undercuts the idea that it was lost. The same samples were used, so the region sampled cannot explain the difference.',
        hint: 'What was the same in both studies, and what was different?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Neither text mentions contamination, and contamination would add water to samples, not make them seem dry.',
          },
          1: {
            type: 'TRAP',
            why: 'The later team found water in the very same samples, so water loss is not the explanation the texts suggest.',
          },
          2: {
            type: 'MISREAD',
            why: 'Text 2 used "the same Apollo samples," so the location they came from cannot explain the different results.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        passage:
          "**Text 1**\nSome restoration experts argue that when an old building is restored, later alterations should be removed so that the structure looks the way it did when it was first completed.\n\n**Text 2**\nPreservation architect Ilse Bergmann holds that a building's later changes, such as a nineteenth-century porch added to an eighteenth-century farmhouse, are part of its history. Stripping them away, she argues, replaces a genuine record of how people used the building with a guess about its original appearance.",
        stem: 'Based on the texts, how would Bergmann (Text 2) most likely respond to the experts in Text 1?',
        choices: [
          'She would object that their approach gives up real historical evidence in exchange for a speculative reconstruction.',
          'She would argue that later additions are usually better built than original structures.',
          "She would agree with them as long as the building's original plans survive.",
          'She would argue that old buildings should never be restored at all.',
        ],
        correct: 0,
        explanation:
          'Text 1 favors removing later alterations. Bergmann says doing so "replaces a genuine record of how people used the building with a guess about its original appearance." She would object “that their approach gives up real historical evidence in exchange for a speculative reconstruction.” She values additions as history, not for their construction quality. She never mentions surviving plans or makes an exception for them. She opposes one kind of restoration, not restoration in general.',
        hint: 'Bergmann contrasts "a genuine record" with "a guess." Which one does she think Text 1\'s approach produces?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Bergmann values later changes as history. She never compares their construction quality with the original building.',
          },
          2: {
            type: 'TRAP',
            why: 'Original plans are never mentioned. Bergmann objects to stripping away real history, not to a lack of information.',
          },
          3: {
            type: 'TRAP',
            why: 'Too extreme: Bergmann opposes removing later changes, not every form of restoration.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        passage:
          '**Text 1**\nTo reduce traffic congestion, many cities have widened their busiest highways, adding lanes so that more cars can travel at once.\n\n**Text 2**\nTransportation economist Gil Navarro notes that new lanes often fill up within a few years. Because faster travel makes driving more attractive, people take trips they previously skipped, choose homes and jobs farther apart, or switch from buses to cars, until congestion returns to roughly its earlier level.',
        stem: 'Based on the texts, how would Navarro (Text 2) most likely view the approach described in Text 1?',
        choices: [
          "As effective, because added lanes permanently increase a highway's capacity",
          'As likely to provide only temporary relief, because it changes how much people choose to drive',
          'As harmful, because widening a highway immediately makes congestion worse',
          'As unnecessary, because most commuters already prefer buses to cars',
        ],
        correct: 1,
        explanation:
          'Navarro says new lanes "often fill up within a few years" because faster travel leads people to drive more, "until congestion returns to roughly its earlier level." He would see widening “As likely to provide only temporary relief, because it changes how much people choose to drive.” The lanes do add capacity, but Navarro says the added capacity gets used up. He describes a return to earlier congestion over years, not an immediate worsening. He says some people switch from buses to cars, which does not show that most prefer buses.',
        hint: 'Navarro says the lanes "fill up within a few years." What does that suggest about how long the benefit lasts?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Navarro agrees capacity increases, but he says new driving fills it up, so the relief does not last.',
          },
          2: {
            type: 'TRAP',
            why: 'Navarro says congestion returns to "roughly its earlier level" over a few years, not that it gets worse right away.',
          },
          3: {
            type: 'TRAP',
            why: 'Navarro mentions people switching from buses to cars, which points the other way. Commuter preferences are not measured.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'HARD',
        passage:
          '**Text 1**\nIn many bird species, city birds sing at higher pitches than members of the same species in the countryside. Many researchers interpret this as an evolved adaptation: over generations, low-frequency traffic noise has favored urban birds whose inherited songs are pitched above it.\n\n**Text 2**\nBiologist Mireille Fontaine recorded great tits in a city park on busy weekdays and on holiday weekends when traffic nearly stopped. The same individual birds raised their pitch on noisy days and lowered it again within hours when the noise subsided.',
        stem: 'Based on the texts, how would Fontaine (Text 2) most likely respond to the interpretation in Text 1?',
        choices: [
          'She would reject the observation that city birds sing at higher pitches than country birds.',
          'She would argue that traffic noise has no effect on birdsong.',
          'She would suggest that the higher pitch may reflect individual birds adjusting their songs in the moment rather than an inherited difference.',
          'She would agree with the interpretation, since her birds sang higher when traffic was heavy.',
        ],
        correct: 2,
        explanation:
          'Text 1 attributes higher urban pitch to inherited songs shaped "over generations." Fontaine found that "the same individual birds" shifted pitch up and down "within hours" as noise changed. Such quick changes within one bird point to flexible behavior rather than inheritance, so she would suggest “that the higher pitch may reflect individual birds adjusting their songs in the moment rather than an inherited difference.” Her birds did sing higher when it was noisy, so she would not deny the pattern or claim noise has no effect. That same result is why agreeing is tempting, but it supports a different mechanism from the one Text 1 proposes.',
        hint: 'Text 1 says the change happened "over generations." How long did the change take in Fontaine\'s birds?',
        traps: {
          0: {
            type: 'TRAP',
            why: "Fontaine's birds sang higher on noisy days, so her results fit the observation. She questions its cause.",
          },
          1: {
            type: 'MISREAD',
            why: "Fontaine's birds changed pitch with noise levels, which shows that noise has a clear effect.",
          },
          3: {
            type: 'TRAP',
            why: 'Her birds did sing higher amid traffic, but they changed within hours, which points away from an inherited adaptation.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'HARD',
        passage:
          "**Text 1**\nMany readers regard the narrator of Odile Marchetti's novel *The Lantern Year* as untrustworthy. She contradicts herself about dates, omits key events, and later admits she invented an entire conversation, all of which, these readers argue, show that her account of her family's past cannot be believed.\n\n**Text 2**\nCritic Femi Adeyinka argues that the narrator's inconsistencies are the novel's subject rather than a sign of dishonesty. Marchetti has her narrator reflect repeatedly on how memory reshapes the past, he notes; the errors show what any person's account of a family would look like, not that this narrator is lying.",
        stem: 'Based on the texts, how would Adeyinka (Text 2) most likely respond to the readers in Text 1?',
        choices: [
          'He would deny that the narrator contradicts herself.',
          'He would agree that her account cannot be believed and argue that this weakens the novel.',
          "He would argue that Marchetti did not intend the narrator's inconsistencies.",
          'He would argue that they treat as evidence of dishonesty features that the novel uses to explore how memory works.',
        ],
        correct: 3,
        explanation:
          'The readers see the narrator\'s contradictions as proof that she cannot be believed. Adeyinka accepts that the inconsistencies exist but says they are "the novel\'s subject rather than a sign of dishonesty," tied to the narrator\'s reflections on memory. He would argue “that they treat as evidence of dishonesty features that the novel uses to explore how memory works.” He does not deny the contradictions; he reinterprets them. He sees them as purposeful, not as a weakness. And he says "Marchetti has her narrator reflect" on memory, which implies the author intended them.',
        hint: 'Adeyinka and the readers notice the same features. What do they disagree about?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Adeyinka calls them "inconsistencies" and "errors," so he accepts they exist. He disputes what they mean.',
          },
          1: {
            type: 'TRAP',
            why: "Adeyinka treats the inconsistencies as the novel's subject, which is a strength in his view, not a flaw.",
          },
          2: {
            type: 'MISREAD',
            why: 'Adeyinka says Marchetti "has her narrator reflect" on memory, which suggests the inconsistencies are deliberate.',
          },
        },
      },
      {
        id: 'q210',
        difficulty: 'HARD',
        passage:
          '**Text 1**\nArchaeologists excavating the Bronze Age town of Tell Harun found that its grain storehouses were abandoned around 1200 BCE, at the same time that layers of ash appear throughout the town. Many have concluded that invaders destroyed the settlement.\n\n**Text 2**\nArchaeologist Samira Toukan agrees that the town burned around 1200 BCE. But pollen in nearby lake sediments, she notes, shows a sharp drop in cereal crops beginning about forty years earlier. She suggests that a long drought had already weakened the settlement, leaving it vulnerable by the time the fire occurred.',
        stem: 'Based on the texts, how would Toukan (Text 2) most likely respond to the conclusion in Text 1?',
        choices: [
          'She would argue that it overlooks evidence that the town was already in decline before its destruction.',
          'She would argue that the ash layers were caused by drought rather than by fire.',
          'She would reject the claim that the town burned around 1200 BCE.',
          'She would argue that invaders were responsible for the decline in cereal crops.',
        ],
        correct: 0,
        explanation:
          'Text 1 attributes the town\'s end to invaders, based on evidence from around 1200 BCE. Toukan accepts the fire but points to crop decline "about forty years earlier" and suggests drought "had already weakened the settlement." She would argue “that it overlooks evidence that the town was already in decline before its destruction.” She agrees there was a fire, so she would not say drought caused the ash or deny the burning. She links the crop decline to drought, not invaders. Notice that she does not deny that invaders may have set the fire; she adds an earlier cause.',
        hint: "Toukan accepts part of Text 1's evidence. What earlier evidence does she add, and what does it suggest?",
        traps: {
          1: {
            type: 'MISREAD',
            why: 'Toukan agrees "the town burned." She uses drought to explain the earlier weakening, not the ash.',
          },
          2: {
            type: 'MISREAD',
            why: 'Toukan explicitly "agrees that the town burned around 1200 BCE." She adds to that timeline rather than rejecting it.',
          },
          3: {
            type: 'TRAP',
            why: 'Toukan links the crop decline to drought. Nothing connects the earlier crop decline to invaders.',
          },
        },
      },
      {
        id: 'q211',
        difficulty: 'HARD',
        passage:
          '**Text 1**\nWhen recorded music became widely available in the early twentieth century, some performers warned that it would empty concert halls. Why, they asked, would audiences pay for tickets when they could hear music at home whenever they liked?\n\n**Text 2**\nMusicologist Hannah Strand examined attendance records from several orchestras during the decades when phonographs and radio spread. She found that attendance generally rose. Recordings, she argues, introduced many listeners to music they then wanted to hear performed live.',
        stem: 'Which choice best describes how Text 2 relates to Text 1?',
        choices: [
          'Text 2 confirms the prediction in Text 1 but questions the reasoning behind it.',
          'Text 2 presents evidence that runs counter to a prediction described in Text 1 and offers an explanation for that evidence.',
          'Text 2 explains why the performers in Text 1 came to make their prediction.',
          'Text 2 offers a new prediction that conflicts with the one in Text 1.',
        ],
        correct: 1,
        explanation:
          'Text 1 describes a prediction: recordings would "empty concert halls." Text 2 reports that attendance "generally rose" (evidence against the prediction) and then gives Strand\'s explanation: recordings made listeners want to hear music live. So “Text 2 presents evidence that runs counter to a prediction described in Text 1 and offers an explanation for that evidence.” Text 2 does not confirm the prediction; it contradicts it. Strand explains why attendance rose, not why performers worried. Her claim is about what already happened, based on records, not a new prediction about the future.',
        hint: "First decide whether Text 2's evidence supports or contradicts Text 1's prediction. Then ask what Strand's last sentence adds.",
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Attendance "generally rose," the opposite of empty concert halls. Text 2 contradicts the prediction rather than confirming it.',
          },
          2: {
            type: 'TRAP',
            why: 'Strand explains why attendance rose, not why the performers feared the opposite. Their reasoning is given only in Text 1.',
          },
          3: {
            type: 'TRAP',
            why: 'Strand describes what records show already happened. She makes no forecast about the future.',
          },
        },
      },
    ],
  },
};
