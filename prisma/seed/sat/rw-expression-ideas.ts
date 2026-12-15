/**
 * Reading and Writing · Expression of Ideas. ORIGINAL practice content written for SATGenius in the
 * style of the digital SAT. Researchers, studies and works named here are invented unless they are
 * well-known historical facts.
 */
import type { SatDomain } from './types';

export const RW_EXPRESSION_IDEAS: SatDomain = {
  slug: 'expression-of-ideas',
  title: 'Expression of Ideas',
  description:
    'Revise like an editor: use notes to build a sentence that meets a specific goal, and choose transitions that show exactly how ideas connect.',
  skills: [
    // ─────────────────────────────────────────────────────────────── Rhetorical Synthesis
    {
      slug: 'rhetorical-synthesis',
      title: 'Rhetorical Synthesis',
      description:
        "Choose the sentence that uses a student's research notes to accomplish a stated writing goal.",
      lesson: {
        title: 'Rhetorical Synthesis: The Goal Is the Question',
        summary:
          'These questions look long, but the notes are mostly a distraction. Read the goal first, then pick the choice that does exactly what the goal says, using accurate information.',
        objectives: [
          'Read the goal before the notes and turn it into a checklist',
          'Match each choice against every part of the goal',
          'Recognize choices that are accurate but accomplish a different goal',
          'Account for the intended audience when a goal mentions one',
        ],
        minutes: 10,
        intro:
          'In Rhetorical Synthesis questions, a student has taken bulleted notes on a topic and wants to write one sentence that achieves a specific goal: emphasize a similarity, present a study\'s methods, introduce a person to a new audience, and so on. Here is the secret: every choice is usually based on true information from the notes. The question is never "Which sentence is accurate?" It is "Which sentence does the job?"',
        testTip:
          'Rhetorical Synthesis questions come near the end of each Reading and Writing module and can be answered quickly. Skip straight to the question, underline the goal, and only use the notes if you need to check a detail. Many students lose time reading every bullet carefully first.',
        concept: {
          heading: 'Turn the goal into a checklist',
          paragraphs: [
            'Break the goal into parts. "Emphasize a **similarity** between the **two instruments**" has two requirements: the sentence must mention both instruments, and it must point out something they share. "Present the study and its **findings**" requires both a reference to the study and a result.',
            'Then test each choice against your checklist. A choice that describes only one instrument fails. A choice that describes how the study was done but not what it found fails. The correct answer satisfies every requirement.',
            'Pay attention to audience words. If the goal says the audience is "unfamiliar with" something, the right sentence must explain or identify it. If the audience is "already familiar," the right sentence should not waste words introducing it.',
          ],
          table: {
            headers: ['Goal says…', 'The right sentence must…'],
            rows: [
              [
                'emphasize a similarity / difference',
                'mention both things and show what they share / how they differ',
              ],
              ['present the methods', 'say how the study was done (not what it found)'],
              ['present the findings / conclusion', 'state the result'],
              ['introduce X to an unfamiliar audience', 'explain what X is'],
              ['make a generalization', 'make a broad statement, not a single example'],
            ],
          },
          tip: 'If a choice is true but answers a different goal, it is wrong. Accuracy is not enough.',
        },
        example: {
          title: 'Worked example',
          problem:
            'While researching a topic, a student has taken the following notes:\n• The monarch butterfly and the painted lady are both migratory butterflies.\n• Monarchs migrate up to about 4,800 kilometers between Canada and Mexico.\n• Painted ladies migrate between Africa and Europe.\n• Painted ladies cross the Sahara on their journey.\n\nThe student wants to emphasize a similarity between the two butterflies. Which choice most effectively uses relevant information from the notes to accomplish this goal?\n\n• Monarchs migrate up to about 4,800 kilometers.\n• Painted ladies cross the Sahara during their migration.\n• Both the monarch and the painted lady are migratory butterflies.\n• Monarchs travel between Canada and Mexico, while painted ladies travel between Africa and Europe.',
          steps: [
            'Checklist: (1) both butterflies, (2) something they share.',
            'The first two choices mention only one butterfly. Eliminate.',
            'The last choice mentions both but shows a difference in routes. Eliminate.',
            '"Both … are migratory butterflies" names both and states what they share.',
          ],
          answer: 'Both the monarch and the painted lady are migratory butterflies.',
        },
        reveal: {
          prompt:
            'A goal says: "The student wants to introduce the poet to an audience unfamiliar with her work." What must the correct sentence include?',
          reveal:
            'It must identify who the poet is, for example her name plus a short description such as "an American poet known for…". A sentence that only mentions an award or a book title, without saying who she is, would not serve an unfamiliar audience.',
        },
        warning:
          'The most tempting wrong answers copy the most interesting note word for word. Interesting is not the goal. Check every choice against the exact goal, especially when it asks for a contrast, a method, or a specific audience.',
        recap: [
          'Read the goal first and break it into requirements.',
          'Eliminate any choice that misses even one requirement.',
          'Watch for audience cues: unfamiliar vs. already familiar.',
          'True information that serves a different goal is still wrong.',
        ],
        remember: 'Goal first, notes second. The right answer does exactly what the goal says.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          passage:
            'While researching a topic, a student has taken the following notes:\n• The axolotl is a salamander native to lakes in the Mexico City area.\n• Unlike most salamanders, axolotls keep juvenile features, such as feathery external gills, throughout their lives.\n• Axolotls can regrow lost limbs as well as parts of their hearts and brains.\n• Scientists study axolotls to learn how regeneration might one day be encouraged in humans.',
          stem: "The student wants to emphasize the axolotl's ability to regenerate body parts. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
          choices: [
            'The axolotl can regrow lost limbs and even parts of its heart and brain.',
            'The axolotl is a salamander native to lakes in the Mexico City area.',
            'Unlike most salamanders, the axolotl keeps its feathery external gills throughout its life.',
            'Scientists study a salamander that is native to lakes in the Mexico City area.',
          ],
          correct: 0,
          explanation:
            'The goal is to emphasize regeneration, and “The axolotl can regrow lost limbs and even parts of its heart and brain.” does exactly that, with "even" stressing how remarkable the ability is. The sentence about where axolotls live gives location, not regeneration. The sentence about feathery gills highlights a different unusual trait. The sentence about scientists studying a salamander never says what the animal can do.',
          hint: 'Which choice actually mentions body parts growing back?',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'This gives where axolotls live. It is accurate, but the goal is to emphasize regeneration.',
            },
            2: {
              type: 'TRAP',
              why: 'Keeping gills for life is an unusual trait, but a different one. The goal is about regrowing body parts.',
            },
            3: {
              type: 'TRAP',
              why: 'This mentions scientific study but never says what the animal can do, so regeneration is missing.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          passage:
            "While researching a topic, a student has taken the following notes:\n• Bessie Coleman was born in Texas in 1892.\n• Flight schools in the United States refused to admit her because she was Black and a woman.\n• She learned French and traveled to France to train as a pilot.\n• In 1921, she became the first African American woman to earn an international pilot's license.\n• She later performed in air shows across the United States.",
          stem: 'The student wants to explain how Coleman was able to receive pilot training. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
          choices: [
            'Bessie Coleman, born in Texas in 1892, performed in air shows across the United States.',
            'After US flight schools refused to admit her, Coleman learned French and went to France to train.',
            "In 1921, Coleman became the first African American woman to earn an international pilot's license.",
            'Coleman was a pilot who performed in air shows, and she was born in 1892.',
          ],
          correct: 1,
          explanation:
            'The goal asks how Coleman got her training. “After US flight schools refused to admit her, Coleman learned French and went to France to train.” explains the obstacle and the steps she took to overcome it. The license sentence states an important achievement, but it reports the result of her training rather than how she obtained it. The two sentences about air shows and her birth year say nothing about training.',
          hint: 'The goal is about the "how." Which choice describes the steps she took?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'Birthplace and air shows are accurate details, but the goal asks how she got her training.',
            },
            2: {
              type: 'TRAP',
              why: 'Her license is a major achievement, but it is the result of her training. It does not explain how she obtained it.',
            },
            3: {
              type: 'MISREAD',
              why: 'This lists her job and birth year. Nothing here explains how she was able to train.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          passage:
            "While researching a topic, a student has taken the following notes:\n• The kora is a West African stringed instrument with 21 strings.\n• The kora's body is made from a large gourd covered with cowhide.\n• The banjo developed in the Americas from instruments brought by enslaved West Africans.\n• Early banjos also had bodies made from gourds.\n• Modern banjos usually have wooden or metal rims.",
          stem: 'The student wants to emphasize a similarity in how the kora and early banjos were constructed. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
          choices: [
            'The kora has 21 strings, while modern banjos have wooden or metal rims.',
            'The banjo developed in the Americas from instruments brought by enslaved West Africans.',
            'Both the kora and early banjos had bodies made from gourds.',
            'The kora is a West African instrument whose body is covered with cowhide.',
          ],
          correct: 2,
          explanation:
            "A similarity in construction must name both instruments and a shared building feature. “Both the kora and early banjos had bodies made from gourds.” does both. The sentence contrasting the kora's strings with modern banjos' rims points out differences and discusses modern, not early, banjos. The sentence about the banjo's origins concerns history rather than construction and names only one instrument. The sentence about cowhide describes only the kora.",
          hint: 'A similarity needs both instruments and something they have in common.',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'This contrasts strings with rims and refers to modern banjos. The goal asks for a similarity with early banjos.',
            },
            1: {
              type: 'TRAP',
              why: 'This links the instruments historically, but it is about origins, not construction, and names only the banjo.',
            },
            3: {
              type: 'TRAP',
              why: 'Cowhide is a construction detail, but only about the kora. A similarity needs both instruments.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          passage:
            'While researching a topic, a student has taken the following notes:\n• Researchers at a university studied how sleep affects memory.\n• Participants learned a list of 40 words in the evening.\n• Half of the participants then slept for eight hours; the other half stayed awake overnight.\n• The next morning, participants who had slept recalled, on average, 30% more words than those who had stayed awake.',
          stem: "The student wants to present the study's main finding. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
          choices: [
            'Researchers at a university conducted a study of how sleep affects memory.',
            'Participants in a sleep study learned a list of 40 words in the evening.',
            'In the study, half of the participants slept for eight hours and half stayed awake overnight.',
            'Participants who slept after learning a list of words recalled about 30% more of them the next morning than participants who stayed awake.',
          ],
          correct: 3,
          explanation:
            "A finding is a result. The only choice that reports what the researchers discovered is “Participants who slept after learning a list of words recalled about 30% more of them the next morning than participants who stayed awake.” The other choices describe the study's purpose (how sleep affects memory) or its procedure (the word list, the two groups), which are parts of the method, not the finding.",
          hint: 'A finding answers the question "What happened?" Which choice gives a result?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'This states the study’s topic. A finding is what the researchers discovered.',
            },
            1: {
              type: 'MISREAD',
              why: 'Learning a word list is part of the procedure, not the result.',
            },
            2: {
              type: 'MISREAD',
              why: 'The two groups describe the study’s setup. It does not say what happened to them.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          passage:
            'While researching a topic, a student has taken the following notes:\n• Great Zimbabwe is a ruined stone city in present-day Zimbabwe.\n• It was built and occupied between roughly the eleventh and fifteenth centuries.\n• Its walls were constructed of granite blocks fitted together without mortar.\n• The outer wall of its largest structure, the Great Enclosure, reaches about 11 meters high.\n• The city was a center of trade linked to networks along the Indian Ocean coast.',
          stem: "The student wants to describe the construction of Great Zimbabwe's walls to an audience unfamiliar with the site. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
          choices: [
            'Great Zimbabwe, a ruined stone city in present-day Zimbabwe, has walls made of granite blocks fitted together without mortar, some rising about 11 meters high.',
            'The walls of the Great Enclosure were constructed of granite blocks fitted together without mortar.',
            'Great Zimbabwe, which was built between roughly the eleventh and fifteenth centuries, was a center of trade.',
            'A stone city in present-day Zimbabwe was linked to trade networks along the Indian Ocean coast.',
          ],
          correct: 0,
          explanation:
            'The goal has two parts: describe how the walls were built, and do so for readers who do not know the site. “Great Zimbabwe, a ruined stone city in present-day Zimbabwe, has walls made of granite blocks fitted together without mortar, some rising about 11 meters high.” identifies the site and describes the walls. The sentence about the Great Enclosure describes the construction but never explains what the Great Enclosure or Great Zimbabwe is, so an unfamiliar reader would be lost. The other two choices focus on dates and trade rather than construction.',
          hint: 'The goal mentions an audience that does not know the site. Which choice both identifies the site and describes the walls?',
          traps: {
            1: {
              type: 'TRAP',
              why: 'This describes the walls well but never says what the Great Enclosure or Great Zimbabwe is, so an unfamiliar reader would be lost.',
            },
            2: {
              type: 'MISREAD',
              why: 'Dates and trade identify the site but say nothing about how the walls were built.',
            },
            3: {
              type: 'MISREAD',
              why: 'This is about trade networks, not wall construction, and it never even names the site.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          passage:
            'While researching a topic, a student has taken the following notes:\n• Sea otters and beavers are both mammals that significantly alter their environments.\n• Sea otters eat sea urchins, which graze on kelp.\n• Where sea otters are present, kelp forests tend to thrive.\n• Beavers build dams that turn flowing streams into ponds.\n• Beaver ponds create habitat for fish, amphibians and birds.',
          stem: 'The student wants to contrast the ways in which sea otters and beavers alter their environments. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
          choices: [
            'Sea otters and beavers are both mammals that significantly alter the environments in which they live.',
            'Whereas sea otters help kelp forests thrive by eating the urchins that graze on kelp, beavers reshape their habitats directly by building dams that turn streams into ponds.',
            'Beavers build dams that turn flowing streams into ponds, creating habitat for fish, amphibians and birds.',
            'Where sea otters are present, kelp forests tend to thrive, and beaver ponds provide habitat for many animals.',
          ],
          correct: 1,
          explanation:
            'To contrast the ways the animals alter their environments, a sentence must describe each animal\'s method and set them against each other. The choice beginning "Whereas" does this: otters work indirectly, by eating kelp-grazing urchins, while beavers work directly, by building dams. The sentence calling both "mammals that significantly alter" their environments stresses a similarity instead. The sentence about beaver dams covers only one animal. The last choice mentions both animals but lists outcomes joined by "and," without explaining or contrasting how each animal causes them.',
          hint: 'A contrast needs both animals, their different methods, and a word that sets them against each other.',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'This stresses what the animals share. The goal is to contrast how they alter their environments.',
            },
            2: {
              type: 'TRAP',
              why: 'This explains the beavers’ method well but leaves out sea otters, so there is nothing to contrast.',
            },
            3: {
              type: 'TRAP',
              why: 'Both animals appear, but the outcomes are joined by "and" with no methods and no contrast.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          passage:
            "While researching a topic, a student has taken the following notes:\n• Gwendolyn Brooks was an American poet who grew up in Chicago.\n• Many of her poems focus on the everyday lives of residents of the city's South Side.\n• Her collection *Annie Allen* (1949) won the Pulitzer Prize for Poetry in 1950.\n• She was the first African American writer to win a Pulitzer Prize.\n• She later served as Poetry Consultant to the Library of Congress.",
          stem: "The student wants to emphasize the historic significance of Brooks's Pulitzer Prize. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
          choices: [
            'Gwendolyn Brooks, who grew up in Chicago, wrote poems about the everyday lives of South Side residents.',
            "Brooks's collection *Annie Allen* was published in 1949 and won a Pulitzer Prize.",
            'When *Annie Allen* won the Pulitzer Prize for Poetry in 1950, Brooks became the first African American writer to receive a Pulitzer Prize.',
            'Brooks won the Pulitzer Prize for Poetry and later served as Poetry Consultant to the Library of Congress.',
          ],
          correct: 2,
          explanation:
            "The prize's historic significance lies in Brooks being the first African American writer to win a Pulitzer. Only “When *Annie Allen* won the Pulitzer Prize for Poetry in 1950, Brooks became the first African American writer to receive a Pulitzer Prize.” includes that fact. The choice about *Annie Allen*'s publication mentions the prize but not why it was historic. The choice pairing the prize with her Library of Congress role lists two honors without explaining what made the first one significant. The choice about her subject matter does not mention the prize at all.",
          hint: 'What made this particular award a first? Find the choice that says so.',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'This describes her subject matter. It does not mention the prize at all.',
            },
            1: {
              type: 'TRAP',
              why: 'This mentions the prize but not what made it historic: she was the first African American writer to win one.',
            },
            3: {
              type: 'TRAP',
              why: 'Listing two honors does not explain why the Pulitzer was historic. The "first" detail is missing.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          passage:
            'While researching a topic, a student has taken the following notes:\n• Linguist Sara Okafor wanted to know whether young children pay attention to regional accents.\n• She recruited 60 five-year-olds from two cities.\n• Each child heard recordings of the same sentences read by one speaker with a local accent and one with a nonlocal accent.\n• The children were asked which speaker they would rather have as a friend.\n• Most of the children chose the speaker with the local accent.',
          stem: 'The student wants to describe the methods Okafor used in her study. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
          choices: [
            'Linguist Sara Okafor wanted to know whether young children pay attention to regional accents.',
            "In Okafor's study, most five-year-olds preferred a speaker with a local accent as a friend.",
            'Young children notice regional accents, according to a study by linguist Sara Okafor.',
            'Okafor had 60 five-year-olds listen to the same sentences read with a local and a nonlocal accent and then asked which speaker they would rather have as a friend.',
          ],
          correct: 3,
          explanation:
            'Methods describe how a study was carried out: who took part and what they did. The choice in which "Okafor had 60 five-year-olds listen to the same sentences…" gives the participants, the recordings and the question asked. The first choice states Okafor\'s research question, not her method. The second and third choices report the result or conclusion, which is a different goal from describing methods.',
          hint: 'Methods answer "What did the researcher do?" not "What did she find?"',
          traps: {
            0: {
              type: 'TRAP',
              why: 'The research question sounds like part of the setup, but it says what she wanted to know, not what she did.',
            },
            1: {
              type: 'MISREAD',
              why: 'This reports the result. The goal asks how the study was carried out.',
            },
            2: {
              type: 'MISREAD',
              why: 'This gives the study’s conclusion, not the procedure Okafor used.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          passage:
            'While researching a topic, a student has taken the following notes:\n• The Antikythera mechanism is an ancient Greek device recovered from a shipwreck near the island of Antikythera in 1901.\n• It contains dozens of interlocking bronze gears.\n• It was used to predict the positions of the Sun and Moon and the timing of eclipses.\n• Researchers date it to roughly the second or first century BCE.\n• No device of comparable mechanical complexity is known from the following thousand years.',
          stem: 'The student wants to emphasize how technologically advanced the Antikythera mechanism was for its time. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
          choices: [
            'Built around the second or first century BCE, the Antikythera mechanism used dozens of bronze gears to predict eclipses, and no device of comparable complexity is known from the following thousand years.',
            'The Antikythera mechanism, an ancient Greek device, was recovered from a shipwreck in 1901.',
            'The Antikythera mechanism, which contains bronze gears, was found near the island of Antikythera.',
            'Researchers have dated the Antikythera mechanism, which was found in a shipwreck, to roughly the second or first century BCE.',
          ],
          correct: 0,
          explanation:
            'To show the device was advanced "for its time," a sentence needs both its sophistication and a comparison with other technology of the period. The choice beginning "Built around the second or first century BCE" gives its age, its gears and function, and the fact that nothing comparable is known for a thousand years. The other choices give accurate facts about its discovery, location or date, but none indicates that the device was unusually advanced.',
          hint: '"For its time" requires a comparison. Which choice puts the device in historical context?',
          traps: {
            1: {
              type: 'TRAP',
              why: 'Accurate details about its discovery, but nothing shows the device was advanced for its time.',
            },
            2: {
              type: 'TRAP',
              why: 'Bronze gears hint at complexity, but with no date or comparison, "for its time" is not shown.',
            },
            3: {
              type: 'TRAP',
              why: 'The date gives "its time," but nothing here shows the device was advanced compared with anything else.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          passage:
            'While researching a topic, a student has taken the following notes:\n• Many plants defend themselves against animals that eat them.\n• When their leaves are damaged, wild tomato plants produce compounds that make the leaves harder for caterpillars to digest.\n• Some acacia trees increase the level of bitter tannins in their leaves when grazed by antelope.\n• Some wild tobacco plants attacked by hornworm caterpillars release scents that attract predatory insects, which eat hornworm eggs and larvae.',
          stem: 'The student wants to present an example of a plant whose defense relies on other organisms rather than on making itself less appealing to herbivores. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
          choices: [
            'When their leaves are damaged, wild tomato plants produce compounds that make the leaves harder for caterpillars to digest.',
            'When attacked by hornworm caterpillars, some wild tobacco plants release scents that attract predatory insects, which eat hornworm eggs and larvae.',
            'Many plants, including some acacia trees, defend themselves against the animals that eat them.',
            'Some acacia trees respond to grazing antelope by increasing the level of bitter tannins in their leaves.',
          ],
          correct: 1,
          explanation:
            'The goal asks for a defense that depends on "other organisms." The tobacco plant\'s scent recruits predatory insects to attack the hornworms, so “When attacked by hornworm caterpillars, some wild tobacco plants release scents that attract predatory insects, which eat hornworm eggs and larvae.” fits exactly. The tomato and acacia examples are real defenses, but both make the plant itself less appealing (harder to digest, more bitter), which is precisely the kind of defense the goal excludes. The general statement about "many plants" is not a specific example and does not mention other organisms helping.',
          hint: 'Three of the choices describe plants changing their own leaves. Which plant gets help from someone else?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'The tomato makes its own leaves harder to digest, which is exactly the kind of defense the goal excludes.',
            },
            2: {
              type: 'TRAP',
              why: 'This is a general statement, not a specific example, and it never mentions other organisms helping.',
            },
            3: {
              type: 'MISREAD',
              why: 'Bitter tannins make the acacia itself less appealing. The goal asks for a defense that relies on other organisms instead.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'HARD',
          passage:
            'While researching a topic, a student has taken the following notes:\n• Ecologist Jonah Pereira studied urban gardens in four Midwestern cities.\n• He counted the bee species visiting gardens and nearby vacant lots.\n• Gardens hosted an average of 34 bee species; vacant lots hosted an average of 21.\n• All the gardens Pereira studied were at least ten years old.\n• Pereira notes that newly established gardens may not support as many species.',
          stem: "The student wants to present Pereira's main finding while acknowledging a limitation of the study. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
          choices: [
            'Pereira found that urban gardens in four Midwestern cities hosted an average of 34 bee species, compared with 21 in nearby vacant lots.',
            "Because all the gardens in Pereira's study were at least ten years old, urban gardens host more bee species than vacant lots do.",
            'Although Pereira found that urban gardens hosted more bee species than nearby vacant lots (34 versus 21 on average), all the gardens he studied were at least ten years old, so newer gardens may not support as many.',
            'Pereira notes that newly established urban gardens may not support as many bee species as older ones.',
          ],
          correct: 2,
          explanation:
            'The goal has two parts: the finding and a limitation. The choice beginning "Although Pereira found" states the finding (34 versus 21 species) and then the limitation (only older gardens were studied, so newer ones may differ). The first choice gives the finding with no limitation. The choice beginning "Because" misuses the limitation as if it were a cause of the finding, a relationship the notes never state. The last choice gives the limitation but omits the main finding.',
          hint: 'Check each choice for two things: the result of the study and a reason to be cautious about it.',
          traps: {
            0: {
              type: 'TRAP',
              why: 'This states the finding well but gives no limitation. The goal has two parts.',
            },
            1: {
              type: 'TRAP',
              why: 'The gardens’ age is a limitation, not a cause. "Because" invents a cause-and-effect link the notes never state.',
            },
            3: {
              type: 'TRAP',
              why: 'This gives the limitation but drops the main finding about 34 versus 21 species.',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          passage:
            'While researching a topic, a student has taken the following notes:\n• Tardigrades are microscopic animals known for surviving extreme conditions.\n• They can survive drying out by entering a state called a tun, in which their metabolism nearly stops.\n• Researchers identified proteins in tardigrades that form a glass-like gel inside cells as the animals dry out.\n• The gel appears to protect cell structures from damage.\n• The researchers suggest that similar proteins could one day help preserve vaccines without refrigeration.',
          stem: 'The student wants to emphasize a possible practical application of the research for an audience already familiar with tardigrades. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
          choices: [
            'Tardigrades, microscopic animals known for surviving extreme conditions, can enter a state called a tun when they dry out.',
            'Proteins found in tardigrades form a glass-like gel inside cells as the animals dry out, appearing to protect cell structures from damage.',
            'Tardigrades, microscopic animals that can survive extreme conditions, contain proteins that form a gel inside their cells.',
            'The gel-forming proteins that help tardigrades survive drying out could one day inspire ways to preserve vaccines without refrigeration.',
          ],
          correct: 3,
          explanation:
            'A practical application is a real-world use, and the notes name one: preserving vaccines without refrigeration. “The gel-forming proteins that help tardigrades survive drying out could one day inspire ways to preserve vaccines without refrigeration.” states it, and it does not waste words explaining what tardigrades are, which suits a familiar audience. The choice about the protective gel explains the biology but stops short of any application. The two choices that open by defining tardigrades as "microscopic animals" are written for an unfamiliar audience, and neither mentions an application.',
          hint: 'The goal has two parts: a real-world use, and an audience that already knows what tardigrades are.',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'This explains what tardigrades are, which a familiar audience does not need, and it gives no application.',
            },
            1: {
              type: 'TRAP',
              why: 'This explains the biology accurately but stops before any real-world use like preserving vaccines.',
            },
            2: {
              type: 'MISREAD',
              why: 'Defining tardigrades suits an unfamiliar audience, and no application is mentioned.',
            },
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────── Transitions
    {
      slug: 'transitions',
      title: 'Transitions',
      description:
        'Choose the transition word or phrase that shows the logical relationship between two ideas.',
      lesson: {
        title: 'Transitions: Name the Relationship First',
        summary:
          'A transition is a signpost that tells the reader how two ideas connect. Decide the relationship yourself (contrast, cause, example, addition, sequence) before looking at the choices.',
        objectives: [
          'Identify the logical relationship between the sentence before and after a blank',
          'Sort common transitions into families by the relationship they signal',
          'Eliminate choices that belong to the same family as each other',
          'Recognize subtler relationships such as concession and clarification',
        ],
        minutes: 9,
        intro:
          'Transition questions show a short passage with a blank at the start of a sentence or clause, and ask for "the most logical transition." Grammar is never the issue here: every choice fits grammatically. What matters is meaning. If the blank should say "but," then "therefore" is wrong no matter how nice it sounds.',
        testTip:
          'Transitions are among the last questions in each Reading and Writing module. They are fast if you cover the choices and say the relationship out loud in your head: "the second sentence is a result of the first" or "the second sentence goes against the first."',
        concept: {
          heading: 'Transition families',
          paragraphs: [
            'Read the sentence before the blank and the sentence containing it. Ask: does the second idea **contrast** with the first, **result** from it, **illustrate** it, **add** to it, **restate** it, or come **next in time**?',
            'Once you know the relationship, look for the choice in that family. Often two choices belong to the same family (for example, "therefore" and "consequently"). Since only one answer can be right, a pair of synonyms is usually a clue that both are wrong.',
            'For harder questions, watch for **concession**: the author admits a point ("Admittedly," "Granted,") before pushing back with "but" or "still." And watch for **clarification**: "In other words," or "That is," restates the previous idea in clearer or more general terms.',
          ],
          table: {
            headers: ['Relationship', 'Transitions'],
            rows: [
              ['Contrast', 'however, by contrast, on the other hand, nevertheless, still, instead'],
              ['Cause / result', 'therefore, as a result, consequently, thus, accordingly'],
              ['Example', 'for example, for instance'],
              ['Addition / emphasis', 'moreover, in addition, furthermore, indeed, in fact'],
              ['Restatement', 'in other words, that is'],
              ['Concession', 'admittedly, granted, to be sure'],
              ['Sequence', 'first, then, next, finally, afterward, previously'],
            ],
          },
          tip: 'Contrast words come in shades: "however" simply contrasts, "nevertheless" and "still" mean "despite that," and "instead" means "in place of that."',
        },
        example: {
          title: 'Worked example',
          problem:
            "Early critics found the architect's glass museum cold and unwelcoming. ______ it has become the city's most visited building, drawing nearly a million guests a year.\n\nWhich choice completes the text with the most logical transition?\n\n• For example,\n• Similarly,\n• Nevertheless,\n• Therefore,",
          steps: [
            'First idea: critics disliked the museum.',
            'Second idea: it is the most visited building.',
            'Relationship: the second is surprising given the first, so contrast ("despite that").',
            '"Nevertheless," means "in spite of that," which fits. "Therefore," would claim the criticism caused the popularity.',
          ],
          answer: 'Nevertheless,',
        },
        reveal: {
          prompt:
            'Fill in the relationship: "The trail was steep and muddy. ______ the hikers reached the summit before noon." Which family should the transition come from?',
          reveal:
            'Contrast, specifically "despite that": the hikers succeeded even though conditions were hard. "Still," or "Nevertheless," would work; "Consequently," would wrongly suggest the mud helped.',
        },
        warning:
          'Do not choose a transition because it "sounds smart." Plug your choice back in and read the two sentences together. If the logic is off (an "example" that is not actually an example, a "result" that was not caused by the first idea), it is wrong.',
        recap: [
          'Cover the choices and name the relationship between the two ideas.',
          "Find the choice from that relationship's family.",
          'Two synonyms among the choices usually means both are wrong.',
          'Look for concession and restatement on harder questions.',
        ],
        remember: 'Relationship first, word second.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          passage:
            "Deserts are defined by low rainfall, generally less than 25 centimeters per year. Some deserts, ______ receive far less than that: parts of Chile's Atacama Desert have gone years without any measurable rain.",
          stem: 'Which choice completes the text with the most logical transition?',
          choices: ['however,', 'therefore,', 'similarly,', 'in other words,'],
          correct: 0,
          explanation:
            'The first sentence gives the general rule (less than 25 centimeters), and the second points out that some deserts fall far below it, an exception to the typical case. “however,” signals that contrast. “therefore,” would mean that the definition causes some deserts to be drier, which makes no sense. “similarly,” and “in other words,” would present the second sentence as a parallel case or a restatement, but receiving "far less" than the usual amount is a departure from it.',
          hint: 'Is the second sentence describing the usual desert or a striking difference from it?',
          traps: {
            1: {
              type: 'CONCEPT',
              why: '"therefore" signals a result, but the definition does not cause some deserts to be drier. The second sentence is an exception.',
            },
            2: {
              type: 'CONCEPT',
              why: '"similarly" marks a parallel case, but receiving far less rain is a departure from the typical desert, not a match.',
            },
            3: {
              type: 'METHOD',
              why: 'A restatement repeats the idea, but "far less" adds a contrast. Name the relationship before choosing a word.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          passage:
            "Marie Curie's laboratory notebooks from the 1890s are still radioactive, more than a century after she used them in her experiments with radium. ______ researchers who wish to examine the notebooks today must wear protective clothing and sign a liability waiver.",
          stem: 'Which choice completes the text with the most logical transition?',
          choices: ['Nevertheless,', 'As a result,', 'In contrast,', 'Previously,'],
          correct: 1,
          explanation:
            'The precautions in the second sentence happen because the notebooks are still radioactive, a cause-and-effect relationship, so “As a result,” is correct. “Nevertheless,” and “In contrast,” signal opposition, but the safety measures follow naturally from the danger rather than going against it. “Previously,” is illogical because the sentence describes what researchers must do "today."',
          hint: 'Why do researchers have to take these precautions?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: '"Nevertheless" means "despite that," but the precautions follow from the radioactivity rather than going against it.',
            },
            2: {
              type: 'CONCEPT',
              why: '"In contrast" sets two ideas against each other. Here the safety rules are caused by the danger.',
            },
            3: {
              type: 'MISREAD',
              why: 'The sentence describes what researchers must do "today," so a past-time word does not fit.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          passage:
            "Self-portraits make up a large share of Mexican painter Frida Kahlo's work. ______ roughly 55 of the approximately 140 paintings she completed depict the artist herself.",
          stem: 'Which choice completes the text with the most logical transition?',
          choices: ['However,', 'Instead,', 'In fact,', 'Afterward,'],
          correct: 2,
          explanation:
            'The second sentence supports the first with specific numbers: about 55 of roughly 140 paintings are self-portraits, confirming that they are "a large share" of her work. “In fact,” introduces evidence that backs up and emphasizes a claim. “However,” would set up a contradiction, but the numbers agree with the first sentence. “Instead,” would suggest that the self-portraits replaced something. “Afterward,” signals a time sequence, which does not fit a statement about her body of work.',
          hint: 'Does the second sentence agree with, contradict, or come after the first?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'The numbers agree with the first sentence, so "However" sets up a contradiction that is not there.',
            },
            1: {
              type: 'CONCEPT',
              why: '"Instead" means one thing replaces another. The self-portrait count replaces nothing; it supports the claim.',
            },
            3: {
              type: 'METHOD',
              why: '"Afterward" may sound natural, but it signals time order. The sentence gives evidence about her whole body of work.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          passage:
            'To make paper by hand, papermakers first soak plant fibers in water and beat them into a pulp. They then dip a fine screen into the pulp and lift out a thin, even layer of fibers. ______ they press the layer to remove excess water and hang it up to dry, producing a finished sheet.',
          stem: 'Which choice completes the text with the most logical transition?',
          choices: ['For instance,', 'In contrast,', 'Even so,', 'Finally,'],
          correct: 3,
          explanation:
            'The passage describes a process in order: "first" the fibers are pulped, "then" a layer is lifted out, and the last sentence gives the step that produces "a finished sheet." “Finally,” marks the last step in a sequence. “For instance,” would present the pressing as an example of the previous step. “In contrast,” and “Even so,” signal opposition, but pressing and drying simply continue the process.',
          hint: 'Notice "first" and "then." What word fits the step that completes the sheet?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'Pressing and drying is the next step, not an example of lifting fibers out. "For instance" needs an illustration.',
            },
            1: {
              type: 'CONCEPT',
              why: 'Nothing opposes the earlier steps; pressing just continues the process. A contrast word breaks the sequence.',
            },
            2: {
              type: 'METHOD',
              why: '"Even so" sounds smooth but means "despite that." Notice "first" and "then": the passage is a sequence.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          passage:
            'Coffee plants grown in full sun tend to produce larger harvests than those grown beneath a canopy of taller trees. ______ shade-grown coffee farms provide habitat for far more bird species, which is why some conservation groups encourage farmers to adopt shade-growing despite its lower yields.',
          stem: 'Which choice completes the text with the most logical transition?',
          choices: ['On the other hand,', 'For this reason,', 'Likewise,', 'In summary,'],
          correct: 0,
          explanation:
            'The first sentence gives an advantage of sun-grown coffee (larger harvests); the second gives an advantage of the alternative, shade-grown coffee (more bird habitat). Weighing two sides of a choice is exactly what “On the other hand,” signals. “For this reason,” would mean that higher sun-grown harvests cause shade farms to host more birds, which is illogical. “Likewise,” would present the two facts as parallel, but they favor opposite methods. “In summary,” would require the second sentence to restate earlier points, yet it introduces new information.',
          hint: 'The two sentences each favor a different growing method. What kind of transition weighs one side against the other?',
          traps: {
            1: {
              type: 'CONCEPT',
              why: '"For this reason" would make bigger sun-grown harvests the cause of more birds on shade farms, which is illogical.',
            },
            2: {
              type: 'CONCEPT',
              why: '"Likewise" presents parallel points, but the two sentences favor opposite growing methods.',
            },
            3: {
              type: 'METHOD',
              why: 'The last sentence sounds like a wrap-up, but it brings in new information about birds, so it is not a summary.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          passage:
            "In early drafts of her novel, author Imani Clarke told the story in chronological order, beginning with the main character's childhood. Her first readers, however, found the opening chapters slow. ______ Clarke restructured the book to open with a dramatic scene from the character's adulthood, revealing the childhood events later through flashbacks.",
          stem: 'Which choice completes the text with the most logical transition?',
          choices: ['Similarly,', 'Consequently,', 'Nonetheless,', 'For example,'],
          correct: 1,
          explanation:
            "Clarke restructured the book because readers found the opening slow, so the final sentence is a result of the one before it. “Consequently,” signals that cause-and-effect relationship. “Nonetheless,” would mean Clarke revised the book in spite of the readers' reaction, but the revision responds directly to it. “Similarly,” suggests a parallel event rather than a response. “For example,” would present the restructuring as an illustration of readers finding the chapters slow, which it is not.",
          hint: 'Why did Clarke change the structure of the book?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'The restructuring is a response to the readers, not a parallel event. "Similarly" misses the cause.',
            },
            2: {
              type: 'METHOD',
              why: '"Nonetheless" is tempting right after "however," but Clarke revised the book because of the readers’ reaction, not in spite of it.',
            },
            3: {
              type: 'CONCEPT',
              why: 'The restructuring is not an illustration of slow chapters. It is what Clarke did as a result.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          passage:
            'Sharks are often portrayed as solitary wanderers that roam the ocean alone. Tracking studies of gray reef sharks near Palmyra Atoll in the Pacific Ocean, ______ have revealed that individuals form social groups that gather at the same spots day after day, sometimes for years.',
          stem: 'Which choice completes the text with the most logical transition?',
          choices: ['for instance,', 'in addition,', 'however,', 'therefore,'],
          correct: 2,
          explanation:
            'The first sentence gives a popular image of sharks as solitary; the second reports evidence that some sharks are social. That contrast calls for “however,”. “for instance,” would make the gray reef sharks an example of solitary wandering, the opposite of what the studies found. “in addition,” would treat the social behavior as one more piece of support for the solitary image. “therefore,” would claim the portrayal caused the findings.',
          hint: 'Do the tracking results support the common portrayal of sharks or go against it?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'The sharks’ social groups are not an example of solitary wandering; they are the opposite.',
            },
            1: {
              type: 'CONCEPT',
              why: '"in addition" would add support to the solitary image, but the tracking studies go against it.',
            },
            3: {
              type: 'CONCEPT',
              why: 'The portrayal did not cause the findings. "therefore" signals a result that is not there.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          passage:
            'Sociologist Darius Nwosu studies how people decide where to live. He has found that being near family plays a larger role in those decisions than many economists assume. ______ in his survey of 2,000 recent movers, more than 40% named being closer to relatives as their main reason for relocating, compared with 25% who named a new job.',
          stem: 'Which choice completes the text with the most logical transition?',
          choices: ['Nevertheless,', 'In contrast,', 'Meanwhile,', 'For example,'],
          correct: 3,
          explanation:
            "The final sentence gives specific survey data that supports the general claim before it (family matters more than economists assume). “For example,” introduces evidence illustrating a claim. “Nevertheless,” and “In contrast,” signal opposition, but the survey results back up Nwosu's finding rather than contradicting it. “Meanwhile,” suggests something happening at the same time, which misses the support relationship.",
          hint: 'Is the survey result a new idea, an opposing idea, or evidence for the previous claim?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'The survey backs up Nwosu’s claim. "Nevertheless" signals opposition that is not there.',
            },
            1: {
              type: 'CONCEPT',
              why: 'Nothing in the survey contradicts the claim before it, so a contrast word sends the wrong signal.',
            },
            2: {
              type: 'METHOD',
              why: '"Meanwhile" sounds neutral, but it means "at the same time." The survey is evidence for the claim.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          passage:
            'The ancient Library of Alexandria is often said to have been destroyed in a single catastrophic fire. ______ most historians now believe that the library declined gradually over several centuries, as royal funding dwindled and scholars left for other cities.',
          stem: 'Which choice completes the text with the most logical transition?',
          choices: ['In reality,', 'Accordingly,', 'Moreover,', 'Likewise,'],
          correct: 0,
          explanation:
            'The first sentence presents a popular story ("often said") and the second gives the account historians actually accept, which corrects it. “In reality,” signals that shift from a common belief to what is actually the case. “Accordingly,” would mean the historians\' view follows from the popular story, but it contradicts it. “Moreover,” and “Likewise,” add a supporting or parallel point, yet a gradual decline is not compatible with a single sudden fire.',
          hint: 'The first sentence says what is "often said." How does the second sentence relate to that claim?',
          traps: {
            1: {
              type: 'CONCEPT',
              why: '"Accordingly" means the historians’ view follows from the story, but it actually corrects that story.',
            },
            2: {
              type: 'CONCEPT',
              why: '"Moreover" adds a supporting point, but a gradual decline contradicts a single sudden fire.',
            },
            3: {
              type: 'CONCEPT',
              why: '"Likewise" marks a parallel point. The historians’ view replaces the popular story rather than matching it.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          passage:
            "Some critics have dismissed composer Lucia Ferrante's film scores as unoriginal, pointing to her habit of borrowing from earlier music. ______ several of her best-known themes do echo melodies by nineteenth-century composers. But Ferrante transforms these borrowings so thoroughly, altering their rhythms, harmonies and instrumentation, that they become recognizably her own.",
          stem: 'Which choice completes the text with the most logical transition?',
          choices: ['Therefore,', 'Admittedly,', 'Similarly,', 'In other words,'],
          correct: 1,
          explanation:
            "The author grants part of the critics' point (some themes really do echo older melodies) before rebutting it with \"But.\" Conceding a point before arguing against it is what “Admittedly,” signals. “Therefore,” would mean the echoes follow logically from the critics' dismissal, reversing the actual relationship. “Similarly,” would introduce a parallel case rather than the same issue. “In other words,” is tempting because the sentence relates to the critics' claim, but it does not simply restate that claim: it is the author's own acknowledgment of a specific fact, set up so that the next sentence can push back.",
          hint: 'Look at the sentence that follows the blank, which begins with "But." What does the author do just before disagreeing?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'The echoes do not follow from the critics’ dismissal. "Therefore" reverses the real relationship.',
            },
            2: {
              type: 'CONCEPT',
              why: 'This is the same issue the critics raised, not a parallel case, so "Similarly" misfires.',
            },
            3: {
              type: 'TRAP',
              why: 'The sentence relates to the critics’ claim but does not restate it. It is the author granting a fact before pushing back with "But."',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'HARD',
          passage:
            'Biologist Ren Tamura expected that birds living in noisy cities would sing more loudly than their rural counterparts, and her recordings confirmed that they do. What she had not anticipated was that urban birds also shift their songs to a higher pitch. ______ the birds seem to adjust not only how loudly they sing but also which frequencies they use, moving their songs above the low rumble of traffic.',
          stem: 'Which choice completes the text with the most logical transition?',
          choices: ['Nevertheless,', 'Similarly,', 'In other words,', 'Even so,'],
          correct: 2,
          explanation:
            'The final sentence sums up the two findings already reported (louder songs and higher pitch) in more general terms: the birds adjust both volume and frequency. A restatement that clarifies what came before calls for “In other words,”. “Similarly,” is tempting because the two adjustments are alike, but the final sentence does not present a new, parallel finding; it combines the ones already given. “Nevertheless,” and “Even so,” signal that something happens despite the previous point, but nothing in the last sentence works against the pitch finding.',
          hint: 'Does the final sentence add a new finding, or does it express the earlier findings in a different way?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'Nothing in the last sentence works against the pitch finding, so "despite that" does not fit.',
            },
            1: {
              type: 'TRAP',
              why: 'The two adjustments are alike, but the last sentence does not add a new parallel finding. It combines the earlier ones.',
            },
            3: {
              type: 'CONCEPT',
              why: '"Even so" means "despite that," but the final sentence agrees with and sums up what came before.',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          passage:
            "Archaeologist Tomas Brekke's excavation at a coastal site in northern Norway uncovered no tools, bones or hearths, leading some colleagues to conclude that the site had never been inhabited. Brekke concedes that the evidence for settlement there is thin. ______ he points out that soil samples from the site contain unusually high levels of phosphorus, a chemical signature often left by human waste and food remains, and he plans to keep digging.",
          stem: 'Which choice completes the text with the most logical transition?',
          choices: ['Thus,', 'For instance,', 'Moreover,', 'Still,'],
          correct: 3,
          explanation:
            'Brekke first concedes that the evidence is "thin," then offers a reason to keep believing people may have lived there. Moving from a concession to a counterpoint ("despite that") is the job of “Still,”. “Moreover,” is tempting because the sentence adds information, but it adds information that cuts against the concession rather than reinforcing it. “Thus,” would mean the phosphorus finding follows from the thin evidence. “For instance,” would make the phosphorus an example of thin evidence, when Brekke uses it as evidence in favor of settlement.',
          hint: 'Brekke admits something in one sentence. Does the next sentence support that admission or push back against it?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'The phosphorus finding does not follow from the thin evidence. "Thus" signals a result where there is a counterpoint.',
            },
            1: {
              type: 'CONCEPT',
              why: 'The phosphorus is evidence for settlement, not an example of the thin evidence Brekke concedes.',
            },
            2: {
              type: 'TRAP',
              why: 'The sentence does add information, but it pushes back against the concession instead of reinforcing it.',
            },
          },
        },
      ],
    },
  ],
};
