import type { SatBank } from '../types';

/** Extra information-and-ideas items (part a). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'information-and-ideas',
  items: {
    'central-ideas-details': [
      {
        id: 'q101',
        difficulty: 'EASY',
        passage: `The Inca Empire, which stretched along the Andes in South America, had no system of writing, yet its officials kept detailed records using khipu: bundles of knotted cotton cords. On many khipu, the number of knots in a cluster showed the value of a digit, and the cluster's position along the cord showed whether that digit stood for ones, tens, or hundreds. Specialists called khipukamayuq read these cords to keep track of census counts, labor owed to the state, and goods held in storehouses.`,
        stem: 'According to the text, what did the position of a cluster of knots on a khipu indicate?',
        choices: [
          'The kind of goods, such as stored grain or cloth, that were being counted',
          'Whether a digit stood for ones, tens, or hundreds',
          'The name of the official who made the record',
          'The value of the digit itself',
        ],
        correct: 1,
        explanation: `The text says that "the cluster's position along the cord showed whether that digit stood for ones, tens, or hundreds." That is exactly "Whether a digit stood for ones, tens, or hundreds."\n\n"The value of the digit itself" is the tempting mix-up: the text assigns that job to "the number of knots in a cluster," not to the cluster's position. Khipu did track goods in storehouses, but the text never says position showed which goods were counted, and it never mentions recording an official's name.`,
        hint: 'The text describes two features of a knot cluster. Match each feature to the job the text gives it.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Khipu did record stored goods, but the text never says the position of knots showed what kind of goods. You linked two details the text keeps separate.',
          },
          2: {
            type: 'TRAP',
            why: 'The text mentions the specialists who read khipu, but nothing says a khipu recorded who made it.',
          },
          3: {
            type: 'MISREAD',
            why: 'The text says the number of knots showed the digit’s value. Position did a different job, so you swapped the two features.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        passage: `The following text is from an original short story. Kwame is waiting at a train station for his grandmother, whom he has not seen in six years.\n\nKwame checked the arrivals board for the fourth time, though it had not changed. He had practiced what he would say: a polite greeting in Twi, the language his grandmother had spoken to him when he was small. But each time he tried the words under his breath, they came out stiff and unfamiliar, like a coat that no longer fit. When the train finally pulled in, he realized he had forgotten the greeting entirely.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Kwame is annoyed that his grandmother’s train is arriving later than the board first said.',
          'Kwame’s grandmother has forgotten much of the Twi she once spoke.',
          'Kwame is eager to show his grandmother how fluent he has become in Twi since they last saw each other.',
          'Kwame is nervous about meeting his grandmother and worries that he has lost touch with her language.',
        ],
        correct: 3,
        explanation: `Kwame checks the board again and again, practices a greeting, finds that the Twi words feel "stiff and unfamiliar, like a coat that no longer fit," and then forgets the greeting when the train arrives. Together these details show that "Kwame is nervous about meeting his grandmother and worries that he has lost touch with her language."\n\n"Kwame is eager to show his grandmother how fluent he has become in Twi" reverses the text: the words feel unfamiliar to him. "Kwame's grandmother has forgotten much of the Twi she once spoke" moves the forgetting from Kwame to his grandmother. Checking the board repeatedly shows nerves, but nothing says the train is late.`,
        hint: 'Focus on how the Twi words feel to Kwame when he practices them.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Checking the board often shows nerves, not that the train is late. Nothing in the text says it is delayed.',
          },
          1: {
            type: 'MISREAD',
            why: 'It is Kwame, not his grandmother, whose Twi feels stiff and unfamiliar. You moved the forgetting to the wrong person.',
          },
          2: {
            type: 'TRAP',
            why: 'The words feel like a coat that no longer fits, which is the opposite of fluency. This reverses Kwame’s feelings.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        passage: `In many West African markets, traders save money with the help of susu collectors, who walk from stall to stall each day collecting a small, fixed deposit. At the end of the month, the collector returns the total to each trader, keeping one day's deposit as a fee. To an outsider, paying someone to hold your own money may seem odd. But for traders who lack easy access to banks, the arrangement keeps savings safe from theft and from the daily temptation to spend, which many traders consider well worth the fee.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Although susu collectors charge a fee, many traders find that the benefits of the arrangement make it worthwhile.',
          'Susu collectors usually earn more money each month than the traders they serve.',
          'Most traders in West African markets would rather keep their savings in banks than with susu collectors.',
          'Susu collectors return each trader’s deposits at the end of every week.',
        ],
        correct: 0,
        explanation: `The text explains how susu collection works, admits it "may seem odd" to pay someone to hold your money, and then gives the benefits (safety from theft and from the temptation to spend) that traders "consider well worth the fee." So the main idea is "Although susu collectors charge a fee, many traders find that the benefits of the arrangement make it worthwhile."\n\nThe text never compares collectors' earnings with traders' earnings, and it never says traders would prefer banks; it says many lack easy access to them. "Susu collectors return each trader's deposits at the end of every week" misreads the timing: the text says the end of the month.`,
        hint: 'The text raises a possible objection and then answers it. What is the answer?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The text says collectors keep one day’s deposit, but it never compares their income with the traders’. This is an unsupported leap.',
          },
          2: {
            type: 'TRAP',
            why: 'The text says many traders lack easy access to banks, not that they prefer banks. You added a preference the text never states.',
          },
          3: {
            type: 'MISREAD',
            why: 'The collector returns the money at the end of the month, not every week. Check the time period in the text.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        passage: `In the seventeenth century, Dutch engineers turned several large lakes north of Amsterdam into farmland by surrounding each lake with a dike and using rows of windmills to pump the water out. The new land, called a polder, lay below the level of the surrounding water. This created a lasting obligation. Because water constantly seeped back through the soil and rain fell on the polder, the windmills could never simply be switched off once the lake was gone. Draining a polder, in other words, was not a single achievement but the beginning of a permanent task.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Because polders lay below the level of the surrounding water, Dutch farmers often abandoned them after floods.',
          'The greatest challenge in creating a polder was building a dike strong enough to hold back the water of the surrounding lakes and rivers.',
          'Turning lakes into polders committed Dutch communities to keeping the land drained for as long as they wanted to farm it.',
          'Dutch engineers preferred windmills to other kinds of pumps because windmills cost nothing to run.',
        ],
        correct: 2,
        explanation: `The text's key claim comes at the end: draining a polder "was not a single achievement but the beginning of a permanent task," because seepage and rain meant the windmills "could never simply be switched off." So the main idea is "Turning lakes into polders committed Dutch communities to keeping the land drained for as long as they wanted to farm it."\n\n"The greatest challenge in creating a polder was building a dike strong enough..." is tempting because dikes are mentioned, but the text stresses the ongoing pumping, not the dike, and never ranks challenges. Nothing says farmers abandoned polders, and the text never compares windmills with other pumps or discusses their running costs.`,
        hint: 'Look for the sentence that begins "in other words." What is the author restating?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Lying below the water level made pumping necessary, but the text never says polders were abandoned. That outcome is your addition.',
          },
          1: {
            type: 'TRAP',
            why: 'Dikes are mentioned once, but the text’s point is the never-ending pumping. It never calls the dike the greatest challenge.',
          },
          3: {
            type: 'TRAP',
            why: 'The text never compares windmills with other pumps or discusses cost. This is outside knowledge, not the main idea.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        passage: `The following text is from an original novel. Esteban is an apprentice in Señor Ibarra's tailoring shop.\n\nSeñor Ibarra laid the bolt of gray wool on the table and stepped back, folding his arms. For two years Esteban had pressed seams and sewn on buttons, watching the old tailor's scissors move as if they knew the cloth's secrets. Now the scissors lay beside his own hand. He measured the fabric once, then again, then a third time, though the chalk lines had not moved. Ibarra said nothing, but Esteban noticed that he did not leave the room.`,
        stem: 'Based on the text, which choice best describes Esteban’s situation?',
        choices: [
          'He is frustrated that Ibarra has refused for two years to let him handle the scissors.',
          'He is being trusted with a task he has long watched but never done, and he approaches it with great care.',
          'He suspects that the gray wool Ibarra has chosen is of poor quality.',
          'He is left alone to work so that Ibarra’s presence will not make him nervous.',
        ],
        correct: 1,
        explanation: `For two years Esteban has only pressed seams and sewn buttons while "watching the old tailor's scissors," and now "the scissors lay beside his own hand." He measures three times even though the lines "had not moved." This supports "He is being trusted with a task he has long watched but never done, and he approaches it with great care."\n\n"He is left alone to work..." contradicts the last sentence: Ibarra "did not leave the room." The text gives no sign of frustration about the two years of waiting, and Esteban's repeated measuring reflects his own caution, not doubts about the wool.`,
        hint: 'What has Esteban done for two years, and what is he about to do now?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Two years of watching does not mean he resents it. The text shows care and caution, not frustration.',
          },
          2: {
            type: 'TRAP',
            why: 'He measures again and again because he is careful, not because of the cloth. Nothing in the text questions the wool.',
          },
          3: {
            type: 'MISREAD',
            why: 'The last sentence says Ibarra did not leave the room. Reread the ending: Esteban is being watched, not left alone.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'MEDIUM',
        passage: `Many people assume that the bright colors of autumn leaves are produced in the fall. In fact, yellow and orange pigments called carotenoids are present in leaves all summer, hidden by far greater amounts of green chlorophyll. As the days shorten, many trees stop making chlorophyll, and the yellows and oranges that were there all along are revealed. Reds are a different story: in many species, red pigments called anthocyanins are newly produced in autumn, as sugars build up in the dying leaves.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'All autumn leaf colors, including yellows, oranges, and reds, result from new pigments that trees begin producing as the days grow shorter.',
          'Chlorophyll is the most abundant pigment in most leaves during the summer.',
          'Trees whose leaves turn red in autumn make more sugar than trees whose leaves turn yellow.',
          'Some autumn leaf colors come from pigments that were present all summer, while others come from pigments made only in the fall.',
        ],
        correct: 3,
        explanation: `The text corrects a common assumption. Yellows and oranges come from carotenoids that "are present in leaves all summer" and are simply revealed, but reds come from anthocyanins that are "newly produced in autumn." The answer that captures both halves is "Some autumn leaf colors come from pigments that were present all summer, while others come from pigments made only in the fall."\n\n"All autumn leaf colors, including yellows, oranges, and reds, result from new pigments..." is the very assumption the text says is wrong. "Chlorophyll is the most abundant pigment..." is a supporting detail, too narrow to be the main idea. The text says sugars build up in leaves that turn red but never compares sugar production between red and yellow trees.`,
        hint: 'The text sorts autumn colors into two groups. What separates them?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This is the belief the text opens by rejecting. Yellows and oranges were present all summer, so not every color is new.',
          },
          1: {
            type: 'TRAP',
            why: 'True according to the text, but it is only a detail that explains why yellows are hidden. It leaves out the text’s main contrast.',
          },
          2: {
            type: 'TRAP',
            why: 'Sugars build up in leaves that make red pigment, but the text never compares how much sugar different trees make.',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        passage: `Museum labels for Japanese woodblock prints from the Edo period (1603 to 1868) usually name a single artist, such as Hokusai or Hiroshige. Yet the artist typically supplied only an ink drawing. A publisher commissioned the design and decided how the prints would be sold; a carver cut the drawing into a set of wooden blocks, one for each color; and a printer brushed pigment onto the blocks and pressed the paper by hand, judging how much color each area should receive. Art historian Keiko Mori argues that the prints are best understood as the product of this whole workshop rather than of one person.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Although Edo-period prints are usually credited to one artist, they resulted from the combined work of several specialists.',
          'Hokusai and Hiroshige usually carved the wooden blocks and printed many of their own designs by hand.',
          'The printer, who judged how much color each area should receive, was the most important contributor to a print.',
          'Museum labels for Edo-period woodblock prints often give incorrect dates for when the prints were made.',
        ],
        correct: 0,
        explanation: `The text contrasts how prints are labeled (with "a single artist") with how they were made: a publisher, a carver, and a printer each contributed, and Mori argues the prints are "the product of this whole workshop." So the main idea is "Although Edo-period prints are usually credited to one artist, they resulted from the combined work of several specialists."\n\n"The printer... was the most important contributor..." is too extreme: the text describes the printer's skill but ranks no one above the others, and Mori stresses the whole workshop. The text says artists "typically supplied only an ink drawing," which undercuts the claim that Hokusai and Hiroshige carved and printed their own designs. Label dates are never discussed.`,
        hint: 'Compare who gets credit on the labels with who actually did the work.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The text says the artist typically supplied only a drawing. Carving and printing were done by other specialists.',
          },
          2: {
            type: 'TRAP',
            why: 'The printer’s judgment is described in detail, but Mori credits the whole workshop. Calling one role the most important is too extreme.',
          },
          3: {
            type: 'TRAP',
            why: 'The text questions who labels credit, not the dates. The dates in the text describe the period, not label errors.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'HARD',
        passage: `The following text is from an original poem.\n\nMy mother kept loose buttons in a jar,\nthe orphans of a hundred shirts and coats:\nbone, brass, and horn. She never sewed them back.\nInstead, on summer evenings, she would pour\nthem out across the table, one by one,\nand name them: this, the pearl from her wedding dress;\nthis plain tin disk, from Father's army coat;\nthis red one, from the jacket I outgrew\nthe winter I first walked. She did not mend.\nShe counted what was gone, and called it hers.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'The mother meant to sew the buttons back onto old clothes but never found the time.',
          'The speaker regrets that the mother spent so many evenings sorting buttons instead of mending.',
          'The mother treasured the buttons not for any practical use but as reminders of people and moments from her past.',
          'The buttons reminded the mother of her husband’s time in the army, a painful period of her life that she wished she could forget.',
        ],
        correct: 2,
        explanation: `The mother "never sewed them back"; instead she names each button by the memory attached to it (her wedding, her husband's army coat, her child's first winter of walking). The closing lines, "She did not mend. / She counted what was gone, and called it hers," show that the buttons matter as a record of her life. So the main idea is "The mother treasured the buttons not for any practical use but as reminders of people and moments from her past."\n\n"The mother meant to sew the buttons back..." takes "She never sewed them back" literally and misses that she chose to keep and name them instead. The army button is one of several she names fondly; nothing suggests she wanted to forget. The speaker describes the ritual without any sign of regret.`,
        hint: 'Notice what the mother does with each button instead of sewing it. What do the buttons she names have in common?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'You took "never sewed them back" as a failure. The poem shows she chose to keep and name them, so mending was never the point.',
          },
          1: {
            type: 'TRAP',
            why: 'The speaker describes the ritual with care and never criticizes it. Regret is a tone you added, not one the poem shows.',
          },
          3: {
            type: 'TRAP',
            why: 'The army button is just one of several memories she names, and naming it is not avoiding it. This narrows the poem and flips its feeling.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'HARD',
        passage: `For decades, development economists debated whether remittances (the money migrants send to family members back home) spur economic growth by funding new businesses. Economist Tendai Moyo approached the question differently. Tracking 1,200 rural households over eight years, she found that households receiving remittances were no more likely than others to start businesses. In drought years, however, children in those households were far more likely to stay in school, since their families did not need to send them to work. Moyo concludes that the chief value of remittances lies less in fueling growth than in protecting families from sudden hardship.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Remittances have little effect on the lives of the rural households that receive them, whether or not there is a drought.',
          'Moyo’s research suggests that remittances matter most because they help households withstand hard times, not because they spur new businesses.',
          'Households that receive remittances are more likely to start businesses during drought years than in other years.',
          'Governments should encourage migrants to invest their remittances in businesses rather than in schooling, since businesses fuel growth.',
        ],
        correct: 1,
        explanation: `Moyo found no extra business creation in households that receive remittances, but she found that their children stayed in school during droughts. Her conclusion is that the "chief value of remittances lies less in fueling growth than in protecting families from sudden hardship." That matches "Moyo's research suggests that remittances matter most because they help households withstand hard times, not because they spur new businesses."\n\n"Remittances have little effect on the lives of the rural households..." is too extreme: they had a large effect on schooling during droughts. The drought finding is about school attendance, not business creation. The text makes no policy recommendation about how migrants should spend money.`,
        hint: 'Moyo reports one thing remittances did not do and one thing they did. Which one does her conclusion emphasize?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Remittances did not boost businesses, but they kept children in school during droughts. Saying they have little effect overall goes too far.',
          },
          2: {
            type: 'MISREAD',
            why: 'The drought finding is about children staying in school, not about starting businesses. You attached the result to the wrong outcome.',
          },
          3: {
            type: 'TRAP',
            why: 'The text reports research findings and makes no recommendation. This policy advice also runs against Moyo’s conclusion.',
          },
        },
      },
      {
        id: 'q110',
        difficulty: 'HARD',
        passage: `At high altitude, the body of a typical lowlander responds to thin air by producing extra red blood cells. This helps deliver oxygen to tissues, but it also thickens the blood, raising the risk of clots and strokes. Many Tibetans, whose ancestors have lived on the high plateau for thousands of years, show a different response: their red blood cell counts rise only slightly. Researchers have linked this pattern to a variant of a gene called EPAS1, which appears to dampen the body's reaction to low oxygen rather than strengthen it.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Producing extra red blood cells is the most effective way for the human body to adapt to life at high altitude, despite the risks it brings.',
          'Tibetans adapted to high altitude by producing far more red blood cells than lowlanders do.',
          'Lowlanders who live at high altitude for many years eventually develop the same EPAS1 variant that many Tibetans carry.',
          'Many Tibetans carry a gene variant that limits a response to high altitude that, in lowlanders, is helpful but also risky.',
        ],
        correct: 3,
        explanation: `The text first describes the lowlander response (extra red blood cells), noting that it helps deliver oxygen but "also thickens the blood, raising the risk of clots and strokes." It then explains that many Tibetans show only a slight rise, linked to an EPAS1 variant that "dampen[s] the body's reaction." So the main idea is "Many Tibetans carry a gene variant that limits a response to high altitude that, in lowlanders, is helpful but also risky."\n\n"Tibetans adapted... by producing far more red blood cells" reverses the text. "Producing extra red blood cells is the most effective way..." ignores the risks the text describes and the Tibetan alternative. Nothing suggests lowlanders acquire the variant; genes are inherited, and the text ties the variant to ancestry.`,
        hint: 'The text contrasts two responses to thin air. What is the drawback of the first one, and how does the second avoid it?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The text stresses the risks of extra red blood cells and shows a population that does well without many. It never calls this the most effective way.',
          },
          1: {
            type: 'MISREAD',
            why: 'The text says many Tibetans’ red blood cell counts rise only slightly. You reversed the key contrast.',
          },
          2: {
            type: 'TRAP',
            why: 'The text links the variant to ancestors who lived on the plateau, not to time spent there. Nothing says lowlanders acquire it.',
          },
        },
      },
      {
        id: 'q111',
        difficulty: 'HARD',
        passage: `Scholars of oral epic poetry long wondered how singers performed poems thousands of lines long without written texts. One view held that singers memorized a fixed text word for word. Fieldwork among epic singers in the Balkans in the 1930s suggested otherwise. Singers built each performance anew from a stock of traditional phrases and scenes, so that no two performances of the "same" song were identical, even though the singers insisted they sang it exactly as they had learned it. For these singers, it seems, "the same song" meant the same story, well told, rather than the same words.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Balkan epic singers misled researchers by claiming to sing their songs exactly as they had learned them, when in fact every performance differed.',
          'Oral epic poems were memorized word for word and passed down without change from one singer to the next, which let them survive for centuries.',
          'Research on Balkan singers suggests that they composed their songs anew in each performance and judged a song to be the same by its story rather than its exact words.',
          'Because Balkan singers relied on traditional phrases, every performance of a given song used exactly the same wording from beginning to end.',
        ],
        correct: 2,
        explanation: `The text rejects the "word for word" view: singers "built each performance anew" from traditional phrases and scenes, so performances differed. It then explains the singers' claim of sameness: for them, "the same song" meant "the same story, well told, rather than the same words." The choice that captures both points is "Research on Balkan singers suggests that they composed their songs anew in each performance and judged a song to be the same by its story rather than its exact words."\n\n"Balkan epic singers misled researchers..." is the subtle trap: the text explains the singers' claim through a different idea of sameness, not dishonesty. "Oral epic poems were memorized word for word" is the view the fieldwork challenged. Traditional phrases did not make performances identical; the text says no two were.`,
        hint: 'The singers said they sang songs exactly as learned, yet the performances differed. How does the last sentence resolve that puzzle?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The text does not accuse the singers of misleading anyone. It explains that they meant something different by "the same song."',
          },
          1: {
            type: 'MISREAD',
            why: 'This is the older view that the fieldwork "suggested otherwise" about. You took the rejected position as the main idea.',
          },
          3: {
            type: 'TRAP',
            why: 'The text says no two performances were identical. Shared traditional phrases did not produce the same wording each time.',
          },
        },
      },
    ],
    'command-of-evidence-textual': [
      {
        id: 'q101',
        difficulty: 'EASY',
        passage: `On cold nights, some hummingbirds enter torpor, a state in which body temperature and heart rate drop sharply. Ecologist Rosa Quispe studies hummingbirds in the Andes of Peru. She hypothesizes that hummingbirds at high elevations use torpor mainly to save energy on nights when low temperatures would otherwise force them to burn through their limited fat reserves.`,
        stem: 'Which finding, if true, would most directly support Quispe’s hypothesis?',
        choices: [
          'Hummingbirds at high elevations visited more flowers per day than hummingbirds at low elevations did.',
          'Some hummingbirds at low elevations, where nights are milder, also entered torpor on certain nights during the study.',
          'Hummingbirds at high elevations entered torpor far more often on nights when temperatures fell below freezing than on milder nights.',
          'Hummingbirds in torpor were difficult for researchers to locate in the dark.',
        ],
        correct: 2,
        explanation: `Quispe's hypothesis connects torpor to cold nights that would drain the birds' energy. If she is right, torpor should be more common when nights are colder. "Hummingbirds at high elevations entered torpor far more often on nights when temperatures fell below freezing than on milder nights" shows exactly that link.\n\n"Some hummingbirds at low elevations... also entered torpor on certain nights..." says nothing about whether cold nights trigger torpor. Flower visits and how hard birds were to find have no direct bearing on when or why torpor occurs.`,
        hint: 'The hypothesis links torpor to cold. Which finding shows torpor changing as temperature changes?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Flower visits relate to energy, but this finding says nothing about torpor or cold nights, the two things the hypothesis connects.',
          },
          1: {
            type: 'TRAP',
            why: 'Torpor at low elevations does not show that cold nights trigger it. It does not connect torpor to temperature at all.',
          },
          3: {
            type: 'TRAP',
            why: 'This is about the researchers’ difficulties, not about why the birds use torpor. It cannot support the hypothesis.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        passage: `"Harvest Song" is an original poem about a farming village in northern Nigeria. In the poem, the speaker conveys that bringing in the harvest is a shared effort of the whole community.`,
        stem: 'Which quotation from “Harvest Song” most effectively illustrates the claim?',
        choices: [
          '“The moon comes up the color of a copper pot, / slow and round above the millet.”',
          '“The whole village bends together in the field, / each hand a stitch in one long seam of work.”',
          '“My grandfather taught me the names of stars / the year the rains came late.”',
          '“By dawn the dew has silvered every stalk, / and the birds are loud in the baobab.”',
        ],
        correct: 1,
        explanation: `The claim is that the harvest is a shared effort of the whole community. "The whole village bends together in the field, / each hand a stitch in one long seam of work" shows everyone working at once, with each person's labor joined into a single task.\n\nThe moon, dew, and birds describe the setting without showing anyone working together. The grandfather lines describe a personal memory between two people, not a community effort.`,
        hint: 'Look for a quotation that shows many people working together, not just the scenery.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This image fits a harvest poem, but it describes the moon, not people. It shows nothing about shared work.',
          },
          2: {
            type: 'TRAP',
            why: 'This is a personal memory involving two people and the stars. It does not show the community bringing in the harvest.',
          },
          3: {
            type: 'TRAP',
            why: 'These lines describe the fields at dawn but include no people at all, so they cannot show a shared effort.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        passage: `Archaeologist Sun Li is studying a pottery workshop at an ancient site in northern China. Because the workshop was abandoned centuries before the rest of the settlement, Sun has proposed that it was abandoned suddenly, perhaps after a fire destroyed it.`,
        stem: 'Which finding, if true, would most directly weaken Sun’s claim?',
        choices: [
          'The workshop produced mainly cooking pots and storage jars.',
          'Several other pottery workshops in the same region were also abandoned at some point during the same century.',
          'Several partly shaped pots were found smashed on the workshop floor beneath a thick layer of charcoal.',
          'The workshop’s tools and unfinished pots had been carefully removed, and no ash or burned material was found.',
        ],
        correct: 3,
        explanation: `Sun claims the workshop was abandoned suddenly, possibly after a fire. A sudden departure would likely leave tools and unfinished work behind, and a fire would leave ash. "The workshop's tools and unfinished pots had been carefully removed, and no ash or burned material was found" points to a planned departure with no fire, which weakens the claim.\n\nSmashed pots under charcoal would actually support a fire. What the workshop produced is irrelevant to how it was abandoned. Other workshops being abandoned in the same century does not show whether this one was abandoned suddenly or gradually.`,
        hint: 'What would you expect to find if a workshop burned and was abandoned in a hurry? Which finding shows the opposite?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Knowing what the workshop made tells you nothing about how or why it was abandoned.',
          },
          1: {
            type: 'TRAP',
            why: 'Other abandonments in the same century do not tell you whether this one was sudden or planned. It neither supports nor weakens the claim.',
          },
          2: {
            type: 'MISREAD',
            why: 'Smashed pots under charcoal fit a sudden fire, so this supports the claim. The question asks what would weaken it.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        passage: `Linguist Tomás Herrera studies the Spanish spoken in a town on the border between Mexico and the United States. He hypothesizes that speakers borrow English words mainly to name things that lack an established Spanish term, rather than to replace Spanish words that are already in common use.`,
        stem: 'Which finding, if true, would most directly support Herrera’s hypothesis?',
        choices: [
          'Most English loanwords in the town’s Spanish named recent technologies and products; English words for everyday objects with common Spanish names were rare.',
          'Younger residents of the town used more English loanwords in everyday conversation than older residents did, especially when talking with friends.',
          'Some residents regularly used English words for everyday objects, such as tables and windows, that have widely known Spanish names.',
          'Many residents of the town reported reading English-language newspapers and watching English-language television at least once a week.',
        ],
        correct: 0,
        explanation: `Herrera predicts that borrowing fills gaps (things without an established Spanish term) rather than replacing existing words. The finding that loanwords mostly named "recent technologies and products," while English words for everyday objects "with common Spanish names were rare," fits both halves of that prediction.\n\n"Some residents regularly used English words for everyday objects... that have widely known Spanish names" describes replacement, the pattern Herrera says is not the main one, so it weakens his hypothesis. The age difference and newspaper reading are about how much English people use, not about which kinds of words get borrowed.`,
        hint: 'The hypothesis is about which kinds of words get borrowed. Which finding sorts borrowed words by whether Spanish already has a term?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Age differences tell you who borrows more, not what kinds of words are borrowed. The hypothesis is about the second question.',
          },
          2: {
            type: 'MISREAD',
            why: 'Using English for objects with common Spanish names is replacement, which the hypothesis says is not the main pattern. This weakens it.',
          },
          3: {
            type: 'TRAP',
            why: 'Reading English newspapers shows exposure to English, but it says nothing about which words end up borrowed into Spanish.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        passage: `In an original novel set in a Norwegian fishing town, the narrator suggests that the merchant Halvorsen's generosity is a performance meant to win admiration rather than an expression of real kindness.`,
        stem: 'Which quotation from the novel most effectively illustrates the narrator’s suggestion?',
        choices: [
          '“Halvorsen’s warehouse stood at the edge of the harbor, its great doors painted a deep, expensive green.”',
          '“When the fishing fleet returned, Halvorsen bought more herring than any other merchant in town.”',
          '“Halvorsen gave freely, but only on market days, when the square was full and every gift could be seen.”',
          '“He had come to the town as a boy, with nothing but a borrowed coat and a letter of introduction.”',
        ],
        correct: 2,
        explanation: `To illustrate that Halvorsen's generosity is a performance, a quotation must show him giving and also show that he gives in order to be seen. "Halvorsen gave freely, but only on market days, when the square was full and every gift could be seen" does both: his giving is timed for the largest audience.\n\nThe herring purchases and the expensive warehouse doors show wealth, not generosity of any kind. His arrival "with nothing but a borrowed coat" is background on his past and says nothing about why he gives.`,
        hint: 'You need a quotation that involves giving and hints at an audience.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Expensive doors suggest wealth or display, but not generosity. The claim is specifically about his giving.',
          },
          1: {
            type: 'TRAP',
            why: 'Buying lots of herring is business, not generosity. It does not show him giving anything away to impress people.',
          },
          3: {
            type: 'TRAP',
            why: 'This is background about his humble start. It says nothing about his giving or his motives for it.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'MEDIUM',
        passage: `Orbiting spacecraft have photographed dark streaks that appear on steep slopes on Mars, lengthen, and then fade. Some researchers have proposed that the streaks form when small amounts of salty water seep from the ground. Planetary scientist Adebayo Okafor instead hypothesizes that the streaks are caused by dry flows of sand and dust sliding downhill.`,
        stem: 'Which finding, if true, would most directly support Okafor’s hypothesis?',
        choices: [
          'The streaks are darker than the surrounding ground, can be several meters wide, and often begin near rocky outcrops at the tops of slopes.',
          'The streaks lengthen most during the warmest months, when ice just below the surface could briefly melt.',
          'The streaks are found on slopes in several different regions of Mars.',
          'The streaks stop lengthening at the same slope angle at which dry sand stops sliding in laboratory experiments.',
        ],
        correct: 3,
        explanation: `Okafor proposes that dry sand and dust, not water, form the streaks. If the streaks end exactly where dry sand stops sliding in experiments, their behavior matches the mechanism he proposes, so "The streaks stop lengthening at the same slope angle at which dry sand stops sliding in laboratory experiments" supports his hypothesis.\n\n"The streaks lengthen most during the warmest months, when ice just below the surface could briefly melt" points toward water, the competing explanation, so it does not support Okafor. The streaks' color, width, and locations describe them but do not distinguish between dry flows and seeping water.`,
        hint: 'Two explanations are in play. Which finding fits the dry-flow idea specifically?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Color and width describe the streaks, but both explanations could produce dark streaks of this size. It does not favor dry flows.',
          },
          1: {
            type: 'MISREAD',
            why: 'Melting ice points to water, the rival explanation. This finding fits the seep idea, not Okafor’s dry-flow hypothesis.',
          },
          2: {
            type: 'TRAP',
            why: 'Finding streaks in many regions is consistent with either explanation, so it does not support Okafor over the water idea.',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        passage: `Between 2015 and 2022, the share of residents who commute by bicycle in the city of Valdora more than doubled. During the same period, the city built protected bike lanes, separated from car traffic by curbs or posts, in about half of its neighborhoods. Sociologist Aiko Tanaka claims that the new protected lanes were the main cause of the rise in bicycle commuting.`,
        stem: 'Which finding, if true, would most directly weaken Tanaka’s claim?',
        choices: [
          'Most new bicycle commuters in Valdora said in surveys that they felt safer riding than they had before 2015.',
          'Bicycle commuting rose by about the same amount in neighborhoods without new protected lanes as in neighborhoods with them.',
          'Valdora built about 40 kilometers of protected bike lanes between 2015 and 2022.',
          'Bicycle sales at shops in Valdora rose steadily between 2015 and 2022.',
        ],
        correct: 1,
        explanation: `If the lanes were the main cause, commuting should have risen more where lanes were built. Because only about half of the neighborhoods got lanes, the city offers a natural comparison. "Bicycle commuting rose by about the same amount in neighborhoods without new protected lanes as in neighborhoods with them" shows the lanes made little difference, which weakens Tanaka's claim.\n\nRiders feeling safer is consistent with the lanes helping, so it does not weaken the claim. The length of lanes built and rising bike sales describe the period but do not show whether the lanes caused the increase.`,
        hint: 'Only about half the neighborhoods got the new lanes. How could that help you test Tanaka’s claim?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Feeling safer fits the idea that protected lanes helped, so this leans toward supporting the claim, not weakening it.',
          },
          2: {
            type: 'TRAP',
            why: 'The amount of lane built is a fact about the city, but it does not show whether the lanes caused the rise in commuting.',
          },
          3: {
            type: 'TRAP',
            why: 'Rising bike sales go along with more cycling, but they do not separate the lanes from any other cause, so they do not weaken the claim.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'HARD',
        passage: `Some duck-billed dinosaurs of the Late Cretaceous had large, hollow head crests containing long, looping air passages connected to the nose. Paleontologists have proposed two main explanations for these crests. One is that the crests worked as resonating chambers, letting the animals produce loud, low-pitched calls to communicate with one another. The other is that the crests served mainly as visual displays that helped individuals recognize members of their own species or attract mates.`,
        stem: 'Which finding, if true, would most directly support the first explanation over the second?',
        choices: [
          'Fossil braincases show that the inner ears of these dinosaurs were especially sensitive to low-pitched sounds like those the crests’ air passages would have produced.',
          'The crests differed greatly in shape from one species to another and grew largest in fully adult animals.',
          'Fossilized skin impressions suggest that the crests were covered with thin skin that may have been brightly colored in life, like the crests of some modern birds.',
          'Bone beds show that these dinosaurs often lived in large herds made up of animals of different ages.',
        ],
        correct: 0,
        explanation: `To favor the resonating-chamber explanation over the display explanation, a finding must fit sound production and not fit display equally well. If the dinosaurs' ears were especially sensitive to the low pitches the crests would produce, the crests and the hearing appear matched for communicating by sound. "Fossil braincases show that the inner ears... were especially sensitive to low-pitched sounds..." does this.\n\n"The crests differed greatly in shape from one species to another and grew largest in fully adult animals" is the tempting trap: it is exactly what the display explanation predicts (species recognition, mate attraction), so it does not favor the first explanation. Colorful skin points toward display. Living in herds would make communication of any kind, visual or vocal, useful, so it does not separate the two.`,
        hint: 'A finding that both explanations predict cannot help you choose between them. What would only the sound explanation predict?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Species-specific shapes that peak in adults are just what a display for recognition or mating predicts. This does not favor the sound idea.',
          },
          2: {
            type: 'MISREAD',
            why: 'Brightly colored crests point toward visual display, the second explanation. You need evidence for the first.',
          },
          3: {
            type: 'TRAP',
            why: 'Herd animals benefit from both calls and visual signals, so herd living is consistent with either explanation.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'HARD',
        passage: `In an original short story, Mrs. Okonkwo's son has accepted a well-paid job in a distant city. The narrator suggests that Mrs. Okonkwo's public praise of the new job hides her private sorrow that her son now lives so far away.`,
        stem: 'Which quotation from the story most effectively illustrates the narrator’s suggestion?',
        choices: [
          '“She had framed the letter announcing his new position and hung it beside the front door, where every visitor would see it.”',
          '“Her son wrote every Sunday, describing the tall buildings and the crowded trains of the capital and the friends he had made at his new office.”',
          '“When the neighbors asked about him, she spoke of his salary, his office, and the importance of his employer.”',
          '“‘A fine position,’ she told the neighbors, smiling; but each evening she still set a fourth plate at the table, then returned it to the shelf unused.”',
        ],
        correct: 3,
        explanation: `The claim has two parts: public praise and hidden sorrow about the distance. The quotation "'A fine position,' she told the neighbors, smiling; but each evening she still set a fourth plate at the table, then returned it to the shelf unused" shows both: she praises the job in public, while in private she keeps setting a place for the son who is no longer there.\n\nThe framed letter and her talk of his salary and employer show only the public pride; neither hints at sorrow. The son's Sunday letters describe him and the capital, not his mother's feelings.`,
        hint: 'The claim has two halves. Find the quotation that shows both what she says in public and what she feels in private.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Displaying the letter shows public pride, but nothing here hints at sorrow. It supports only half of the claim.',
          },
          1: {
            type: 'TRAP',
            why: 'This is about what the son writes, not how his mother feels. It shows neither her praise nor her sorrow.',
          },
          2: {
            type: 'TRAP',
            why: 'Speaking of his salary and office is the public praise, but the hidden sorrow is missing. It covers only half the claim.',
          },
        },
      },
      {
        id: 'q110',
        difficulty: 'HARD',
        passage: `Between 1820 and 1850, the number of people earning a living by weaving cloth on hand-operated looms fell sharply in the Lancashire region of England. Economic historian Margaret Ellery argues that the decline resulted mainly from competition with cheaper cloth woven in steam-powered factories, rather than from any fall in the overall demand for cloth.`,
        stem: 'Which finding, if true, would most directly support Ellery’s argument?',
        choices: [
          'The number of handloom weavers in the region fell by more than half between 1820 and 1850, and many of them moved to other trades.',
          'Many buyers in the region considered factory-made cloth to be of lower quality than handwoven cloth during these decades.',
          'Over the same period, the total amount of cloth sold in the region rose steadily, while the share of it woven by hand fell.',
          'The region’s population declined between 1820 and 1850 as many families emigrated to cities elsewhere or overseas.',
        ],
        correct: 2,
        explanation: `Ellery's argument has two parts: factory competition caused the decline, and overall demand did not fall. "Over the same period, the total amount of cloth sold in the region rose steadily, while the share of it woven by hand fell" supports both: demand was growing, yet handweavers' share shrank, which points to competition.\n\n"The number of handloom weavers... fell by more than half" restates the decline the argument is trying to explain; it says nothing about the cause. A shrinking population would reduce demand for cloth, supporting the rival explanation. If buyers thought factory cloth was worse, that would make it harder, not easier, to see factories as the main cause.`,
        hint: 'Ellery rules out one cause and blames another. Which finding speaks to both?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This describes the decline Ellery is explaining, not its cause. It fits her argument and the rival one equally well.',
          },
          1: {
            type: 'TRAP',
            why: 'If buyers saw factory cloth as worse, factory competition looks less powerful. This does not support Ellery.',
          },
          3: {
            type: 'MISREAD',
            why: 'Fewer people would mean less demand for cloth, which supports the explanation Ellery rejects. You need evidence for her side.',
          },
        },
      },
      {
        id: 'q111',
        difficulty: 'HARD',
        passage: `Several studies have found that older adults who take up a musical instrument show improved memory after a year of lessons. Because most participants in these studies learned in weekly group classes, some researchers suspect that the social contact of the classes, not the musical practice, produced the benefit. Neuroscientist Leila Farouk hypothesizes that the practice itself is responsible.`,
        stem: 'Which finding, if true, would most directly support Farouk’s hypothesis?',
        choices: [
          'Older adults who joined a weekly book club, with no musical practice at all, showed memory gains similar to those of adults in group music classes.',
          'Older adults who learned an instrument through private online lessons, with no contact with other students, showed memory gains similar to those of adults in group classes.',
          'Older adults in group music classes improved more on memory tests than adults who took no classes of any kind.',
          'Older adults in group music classes reported enjoying their lessons more than they had expected.',
        ],
        correct: 1,
        explanation: `The rival explanation is social contact. To support Farouk, a finding must show the benefit without the social contact. Learners in "private online lessons, with no contact with other students" still showed similar gains, so the practice alone appears to produce the benefit.\n\nIf a book club (social contact, no music) produced similar gains, social contact would look like the cause, weakening Farouk's hypothesis. Group-class learners beating people with no classes is the original finding, which cannot separate practice from social contact. Enjoyment does not bear on what caused the memory gains.`,
        hint: 'Practice and social contact came together in the original studies. Which finding pulls them apart?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'A book club gives social contact without music. Similar gains there point to social contact, the rival idea, so this weakens Farouk.',
          },
          2: {
            type: 'TRAP',
            why: 'Group classes include both practice and social contact, so this result cannot show which one caused the gains.',
          },
          3: {
            type: 'TRAP',
            why: 'Enjoying the classes says nothing about whether practice or social contact improved memory.',
          },
        },
      },
    ],
    'command-of-evidence-quantitative': [
      {
        id: 'q101',
        difficulty: 'EASY',
        passage: `A student planted 50 radish seeds in each of four trays, each filled with a different type of soil, and counted how many seeds had germinated (sprouted) after 14 days. All trays received the same amount of light and water. The student concluded that, of the four soils tested, loam was the most favorable for germination.`,
        stem: 'Which choice most effectively uses data from the graph to support the student’s conclusion?',
        figure: {
          file: 'command-of-evidence-quantitative-q101.svg',
          alt: 'Bar graph titled Radish Seeds Germinated after 14 Days, by Soil Type. Seeds germinated out of 50: sand 12, loam 41, clay 27, peat 35.',
        },
        choices: [
          'More seeds germinated in peat (35) than in clay (27).',
          'Fewer seeds germinated in sand (12) than in any of the other three soils tested.',
          'More seeds germinated in loam (41) than in any of the other three soils.',
          'In loam, 41 seeds germinated, while in peat, 45 seeds germinated.',
        ],
        correct: 2,
        explanation: `To show that loam was the most favorable soil, you need to compare loam with all the other soils. Loam had 41 germinated seeds, more than sand (12), clay (27), or peat (35), so "More seeds germinated in loam (41) than in any of the other three soils" supports the conclusion.\n\nThe peat-versus-clay and sand statements are accurate but never show that loam beat everything else. "In loam, 41 seeds germinated, while in peat, 45 seeds germinated" misreads the graph: peat had 35, and if peat really had 45, loam would not be the best soil.`,
        hint: 'The conclusion is about loam compared with every other soil.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This comparison is accurate, but it leaves out loam, the soil the conclusion is about.',
          },
          1: {
            type: 'TRAP',
            why: 'Sand being the worst does not show which soil was the best. You need a statement about loam.',
          },
          3: {
            type: 'MISREAD',
            why: 'Peat had 35 seeds, not 45. And if peat had beaten loam, this would contradict the conclusion, not support it.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        passage: `| Bridge | Year completed | Main span (meters) |\n| Kestrel Bridge | 1932 | 310 |\n| Arden Bridge | 1958 | 520 |\n| Lomond Bridge | 1981 | 840 |\n| Tavira Bridge | 2004 | 1,150 |\n\nAn engineering student gathered information about four suspension bridges in one region. The main span of a suspension bridge is the distance between its two towers. The student concluded that, over time, engineers in the region built suspension bridges with longer and longer main spans.`,
        stem: 'Which choice most effectively uses data from the table to support the student’s conclusion?',
        choices: [
          'Each bridge has a longer main span than the one completed before it, rising from 310 meters (1932) to 1,150 meters (2004).',
          'The Tavira Bridge, completed in 2004, has a main span of 1,150 meters, the longest of the four bridges.',
          'The Arden Bridge was completed in 1958, 26 years after the Kestrel Bridge was completed in 1932.',
          'The Lomond Bridge, with a main span of 840 meters, has a longer span than the Arden Bridge, which was completed after it.',
        ],
        correct: 0,
        explanation: `The conclusion describes a trend over time, so you need data from all four bridges in date order. Main spans rise with each later bridge: 310, 520, 840, and 1,150 meters. That is "Each bridge has a longer main span than the one completed before it..."\n\n"The Tavira Bridge, completed in 2004, has a main span of 1,150 meters..." describes a single bridge and cannot show a trend. The 26-year gap is about dates only. "...the Arden Bridge, which was completed after it" misreads the table: the Arden Bridge (1958) was completed before the Lomond Bridge (1981).`,
        hint: 'A claim about change over time needs more than one data point.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'One bridge’s span cannot show a trend. You need to compare spans across several years.',
          },
          2: {
            type: 'TRAP',
            why: 'This is accurate but only about completion dates. It says nothing about span length.',
          },
          3: {
            type: 'MISREAD',
            why: 'The Arden Bridge (1958) was finished before the Lomond Bridge (1981), not after. Check the year column.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'MEDIUM',
        passage: `Red kites, large birds of prey, had disappeared from a river valley by the early twentieth century. In 1995, conservationists released a small number of kites there, and volunteers have counted the birds every five years since. Ecologist Mairead Flynn argues that the population did not simply grow but grew faster and faster, adding more birds in later five-year periods than in earlier ones.`,
        stem: 'Which choice most effectively uses data from the graph to support Flynn’s argument?',
        figure: {
          file: 'command-of-evidence-quantitative-q103.svg',
          alt: 'Line graph titled Red Kites Counted in the Valley, 1995 to 2020. Counts: 1995, 4; 2000, 9; 2005, 22; 2010, 47; 2015, 85; 2020, 130.',
        },
        choices: [
          'In 2020, volunteers counted 130 red kites in the valley.',
          'The number of red kites counted increased in every five-year period shown, from 4 in 1995 to 130 in 2020.',
          'The count increased by more from 2000 to 2005 than from 2010 to 2015.',
          'The count increased by 5 birds from 1995 to 2000 but by 45 birds from 2015 to 2020.',
        ],
        correct: 3,
        explanation: `Flynn's argument is about acceleration: later five-year periods should add more birds than earlier ones. From 1995 to 2000 the count rose by 9 − 4 = 5 birds; from 2015 to 2020 it rose by 130 − 85 = 45 birds. "The count increased by 5 birds from 1995 to 2000 but by 45 birds from 2015 to 2020" shows the growth speeding up.\n\n"The number of red kites counted increased in every five-year period shown" is true but would also be true of steady growth, so it does not show speeding up. "In 2020, volunteers counted 130 red kites" is a single value. "The count increased by more from 2000 to 2005 than from 2010 to 2015" is false: 13 birds versus 38 birds.`,
        hint: 'Growth that speeds up means the increases themselves get bigger. Compare increases, not totals.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'A single count shows how many kites there were, not whether the growth sped up.',
          },
          1: {
            type: 'TRAP',
            why: 'True, but a population that grew by the same amount each period would also fit this. It does not show faster and faster growth.',
          },
          2: {
            type: 'CALCULATION',
            why: 'From 2000 to 2005 the count rose by 13, and from 2010 to 2015 it rose by 38. Subtract carefully: this statement is false.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        passage: `| Province | Farms surveyed | Farms using cover crops |\n| North | 80 | 36 |\n| East | 150 | 45 |\n| South | 60 | 39 |\n| West | 120 | 42 |\n\nCover crops, such as clover or rye, are planted between harvests to protect and enrich the soil. Agricultural economist Imani Mwangi surveyed farms in four provinces. She claims that cover crops are more widely adopted in the South province than in any of the other three provinces.`,
        stem: 'Which choice most effectively uses data from the table to support Mwangi’s claim?',
        choices: [
          'The East province had more farms using cover crops (45) than any other province.',
          'In the South province, 39 of 60 surveyed farms (65 percent) used cover crops, a higher share than in any other province.',
          'Fewer farms were surveyed in the South province (60) than in any other province.',
          'A higher share of surveyed farms used cover crops in the North province than in the West province.',
        ],
        correct: 1,
        explanation: `Because different numbers of farms were surveyed in each province, "more widely adopted" should be judged by share, not raw count. South: 39 ÷ 60 = 65 percent. North: 36 ÷ 80 = 45 percent. East: 45 ÷ 150 = 30 percent. West: 42 ÷ 120 = 35 percent. South has the highest share, so "In the South province, 39 of 60 surveyed farms (65 percent) used cover crops, a higher share than in any other province" supports the claim.\n\n"The East province had more farms using cover crops (45)..." is the trap: East has the largest count only because it had the most farms surveyed, and its share (30 percent) is actually the lowest. The North-versus-West comparison is accurate (45 percent versus 35 percent) but leaves out South. The number of farms surveyed says nothing about adoption.`,
        hint: 'Each province had a different number of farms surveyed. What kind of comparison is fair?',
        traps: {
          0: {
            type: 'METHOD',
            why: 'East has the biggest count because it had the most farms surveyed. Its share, 45 of 150, is the lowest. Compare percentages.',
          },
          2: {
            type: 'TRAP',
            why: 'The number of farms surveyed is about the study’s sample, not about how many farms adopted cover crops.',
          },
          3: {
            type: 'TRAP',
            why: 'This comparison is accurate (45% versus 35%), but the claim is about South, which this statement never mentions.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        passage: `In dry regions, young trees sometimes survive better when planted next to a "nurse" shrub that shades them and holds moisture in the soil. Ecologist Hamza Rahimi planted seedlings of four tree species, some alone and some beside nurse shrubs, and recorded the percentage that survived one year. Rahimi argues that nurse shrubs benefit some tree species much more than others.`,
        stem: 'Which choice most effectively uses data from the graph to support Rahimi’s argument?',
        figure: {
          file: 'command-of-evidence-quantitative-q105.svg',
          alt: 'Bar graph of seedling survival after one year, in percent. Planted alone: oak 30, pine 42, juniper 55, maple 25. Beside a nurse shrub: oak 62, pine 58, juniper 57, maple 51.',
        },
        choices: [
          'For every one of the four species, survival was higher when seedlings were planted beside a nurse shrub than when they were planted alone.',
          'Pine survival increased more with a nurse shrub than oak survival did.',
          'Oak survival rose from 30 percent to 62 percent with a nurse shrub, while juniper survival rose only from 55 percent to 57 percent.',
          'When planted alone, juniper had the highest survival rate of the four species.',
        ],
        correct: 2,
        explanation: `Rahimi's argument is about differences between species in how much the nurse shrub helps. Oak survival rose by 32 percentage points (30 to 62), while juniper rose by only 2 points (55 to 57). "Oak survival rose from 30 percent to 62 percent..., while juniper survival rose only from 55 percent to 57 percent" shows a large benefit for one species and almost none for another.\n\n"For every one of the four species, survival was higher..." is true but would hold even if every species benefited equally, so it does not show unequal benefits. "Pine survival increased more... than oak survival did" is false: pine rose 16 points and oak 32. Juniper's survival when planted alone does not compare the two methods.`,
        hint: 'The argument compares the size of the benefit across species. Look for the largest and smallest gaps between paired bars.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'True, but it would also be true if every species benefited equally. It does not show that some benefit much more.',
          },
          1: {
            type: 'CALCULATION',
            why: 'Pine rose 16 points (42 to 58), while oak rose 32 points (30 to 62). Recheck the differences: this statement is false.',
          },
          3: {
            type: 'TRAP',
            why: 'Accurate, but it uses only the "alone" bars. Without the nurse-shrub results, it says nothing about how much shrubs help.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'HARD',
        passage: `| Neighborhood | Tree canopy cover (%) | Average July afternoon surface temperature (°C) |\n| Alder Park | 42 | 31.5 |\n| Brickyard | 12 | 38.2 |\n| Canal Row | 28 | 33.0 |\n| Dunmore | 35 | 36.9 |\n| Eastgate | 20 | 35.1 |\n\nUrban climate researcher Ngozi Eze measured tree canopy cover (the share of ground shaded by trees) and average July afternoon surface temperatures in five neighborhoods of one city. She hypothesized that canopy cover alone determines how hot a neighborhood's surfaces get. However, other factors, such as the color of roofs and pavement, may also matter, and Eze's data do not fully support her hypothesis. For example, ______`,
        stem: 'Which choice most effectively uses data from the table to complete the example?',
        choices: [
          'Brickyard, which had the least canopy cover (12 percent), had the highest surface temperature (38.2°C).',
          'Alder Park had more canopy cover than Eastgate (42 percent versus 20 percent) and a lower surface temperature (31.5°C versus 35.1°C).',
          'Eastgate had less canopy cover than Canal Row (20 percent versus 28 percent) but a lower surface temperature (35.1°C versus 33.0°C).',
          'Dunmore had more canopy cover than Canal Row (35 percent versus 28 percent) but a higher surface temperature (36.9°C versus 33.0°C).',
        ],
        correct: 3,
        explanation: `The blank needs an example where the data fail to fit "more canopy means cooler surfaces." Dunmore has more canopy than Canal Row (35 versus 28 percent), yet Dunmore is hotter (36.9°C versus 33.0°C). That pattern conflicts with the hypothesis, so "Dunmore had more canopy cover than Canal Row... but a higher surface temperature..." completes the example.\n\nThe Brickyard and Alder Park statements are accurate, but both fit the hypothesis (less shade, hotter; more shade, cooler), so they cannot illustrate its failure. "Eastgate had less canopy cover than Canal Row... but a lower surface temperature (35.1°C versus 33.0°C)" misreads the numbers: 35.1 is higher than 33.0, so Eastgate is hotter, which fits the hypothesis.`,
        hint: 'You need a pair of neighborhoods that breaks the pattern the hypothesis predicts. Check every number in the choice.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Least shade and hottest surfaces is what the hypothesis predicts. The blank needs data that do not fit it.',
          },
          1: {
            type: 'MISREAD',
            why: 'More shade and a cooler surface fits the hypothesis. You need an example that conflicts with it.',
          },
          2: {
            type: 'CALCULATION',
            why: 'The statement calls 35.1°C lower than 33.0°C, but it is higher. Eastgate is hotter with less shade, which fits the hypothesis.',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'HARD',
        passage: `Many migratory birds now reach their breeding grounds earlier in spring than they did decades ago. Ornithologist Pieter de Vries compiled records of the average date on which barn swallows first arrived each spring at two sites in the Netherlands, one on the coast and one far inland. He claims that the shift toward earlier arrival has been much larger at the coastal site than at the inland site.`,
        stem: 'Which choice most effectively uses data from the graph to support de Vries’s claim?',
        figure: {
          file: 'command-of-evidence-quantitative-q107.svg',
          alt: 'Line graph of average spring arrival of barn swallows, in days after March 1. Coastal site: 1980, 40; 1990, 38; 2000, 35; 2010, 31; 2020, 28. Inland site: 40, 39, 39, 38, 37.',
        },
        choices: [
          'In 1980, swallows arrived at both sites an average of 40 days after March 1.',
          'Between 1980 and 2020, average arrival at the coastal site moved 12 days earlier, while average arrival at the inland site moved only 3 days earlier.',
          'At both sites, swallows arrived earlier on average in 2020 than in 1980, when birds at both sites arrived about 40 days after March 1.',
          'In every year after 1980, swallows arrived later on average at the coastal site than at the inland site.',
        ],
        correct: 1,
        explanation: `Arrival is measured in days after March 1, so a smaller number means an earlier arrival. At the coastal site the value fell from 40 to 28, a shift of 12 days earlier; at the inland site it fell from 40 to 37, only 3 days earlier. "Between 1980 and 2020, average arrival at the coastal site moved 12 days earlier, while average arrival at the inland site moved only 3 days earlier" directly compares the size of the two shifts.\n\n"At both sites, swallows arrived earlier on average in 2020 than in 1980" is true but does not compare the size of the shifts. The 1980 starting point is shared by both sites and shows no change. "...arrived later on average at the coastal site" reads the axis backward: the coastal line is lower, meaning fewer days after March 1, so coastal birds arrived earlier.`,
        hint: 'A lower point on this graph means fewer days after March 1. How far did each line move?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This only describes the starting point, which the two sites share. It shows no shift at either site.',
          },
          2: {
            type: 'TRAP',
            why: 'True, but the claim is that one shift was much larger. This does not compare the sizes of the shifts.',
          },
          3: {
            type: 'MISREAD',
            why: 'Lower values mean fewer days after March 1, so the coastal birds arrived earlier, not later. You read the axis backward.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'HARD',
        passage: `Microbiologist Chen Yu tested whether garlic extract and honey, two traditional remedies, can slow the growth of a common bacterium. She grew the bacterium on plates with no treatment (the control), with garlic extract, with honey, or with both, and counted the colonies after 48 hours. Chen claims that the two substances together reduce bacterial growth by more than the sum of the reductions each produces on its own.`,
        stem: 'Which choice most effectively uses data from the graph to support Chen’s claim?',
        figure: {
          file: 'command-of-evidence-quantitative-q108.svg',
          alt: 'Bar graph titled Bacterial Colonies after 48 Hours, by Treatment. Number of colonies: control 210, garlic 140, honey 120, garlic plus honey 35.',
        },
        choices: [
          'Compared with the control, garlic and honey together reduced the number of colonies by 175, more than the reductions from garlic alone (70) and honey alone (90) combined.',
          'Each of the three treatments produced fewer colonies than the control did, with reductions ranging from 70 to 175 colonies.',
          'The plates treated with both garlic and honey had fewer colonies than the plates given any other treatment, including garlic alone and honey alone.',
          'Honey alone produced 20 fewer colonies than garlic alone, so honey was the stronger of the two substances when used by itself.',
        ],
        correct: 0,
        explanation: `Chen's claim compares the combined effect with the sum of the separate effects. Garlic alone reduced colonies by 210 − 140 = 70; honey alone by 210 − 120 = 90. Together, those add to 160. The combined treatment reduced colonies by 210 − 35 = 175, which is more than 160. That is exactly what "Compared with the control, garlic and honey together reduced the number of colonies by 175, more than... combined" shows.\n\n"The plates treated with both... had fewer colonies than the plates given any other treatment" is the subtle trap: combining two effective substances would give the fewest colonies even if their effects simply added up, so this does not show the "more than the sum" part. That every treatment beat the control, or that honey beat garlic, does not address the combination at all.`,
        hint: 'Work out how much each substance reduced the count on its own, add those, and compare with the combined treatment.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'This shows each treatment works, but not that the combination does more than the two effects added together.',
          },
          2: {
            type: 'TRAP',
            why: 'Two effects that simply add up would also give the lowest count. This does not show the combination beats the sum.',
          },
          3: {
            type: 'TRAP',
            why: 'Accurate, but comparing garlic with honey says nothing about what happens when they are combined.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'EASY',
        passage: `| Year | Ferry passengers (thousands) |\n| 2013 | 412 |\n| 2014 | 405 |\n| 2015 | 268 |\n| 2016 | 190 |\n\nFor decades, a ferry was the only way to travel between Carrick Island and the mainland. In early 2015, a bridge connecting the island to the mainland opened to traffic. Transportation analyst Ciarán Doyle claims that ferry ridership dropped sharply after the bridge opened.`,
        stem: 'Which choice most effectively uses data from the table to support Doyle’s claim?',
        choices: [
          'The ferry carried 412 thousand passengers in 2013.',
          'Ferry ridership fell slightly, from 412 thousand passengers in 2013 to 405 thousand in 2014, before the bridge opened.',
          'Ferry ridership in 2016 was higher than in 2015.',
          'Ferry ridership fell from 405 thousand passengers in 2014 to 268 thousand in 2015 and to 190 thousand in 2016.',
        ],
        correct: 3,
        explanation: `The claim is about a sharp drop after the bridge opened in 2015. Ridership went from 405 thousand in 2014 to 268 thousand in 2015 and 190 thousand in 2016, so "Ferry ridership fell from 405 thousand passengers in 2014 to 268 thousand in 2015 and to 190 thousand in 2016" supports it.\n\nThe 2013 figure is a single number from before the bridge. The small decline from 2013 to 2014 happened before the bridge opened and was not sharp. "Ferry ridership in 2016 was higher than in 2015" misreads the table: 190 is lower than 268.`,
        hint: 'Compare the years just before and just after the bridge opened.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This is one year before the bridge opened. It cannot show any change after the bridge.',
          },
          1: {
            type: 'TRAP',
            why: 'This change happened before the bridge opened, and it was small. The claim is about a sharp drop afterward.',
          },
          2: {
            type: 'MISREAD',
            why: 'Ridership was 190 thousand in 2016 and 268 thousand in 2015, so it fell. Recheck the table.',
          },
        },
      },
      {
        id: 'q110',
        difficulty: 'MEDIUM',
        passage: `Diving mammals save oxygen underwater by slowing their heartbeat, a response called bradycardia. Physiologist Ingrid Solberg fitted harbor seals with heart monitors and recorded their average heart rates during dives of different lengths. At rest on the surface, the seals' hearts beat about 110 times per minute. Solberg claims that seals slow their hearts more during longer dives.`,
        stem: 'Which choice most effectively uses data from the graph to support Solberg’s claim?',
        figure: {
          file: 'command-of-evidence-quantitative-q110.svg',
          alt: 'Bar graph of harbor seal heart rate in beats per minute by dive length: 2-minute dives, 60; 5-minute dives, 42; 10-minute dives, 28; 15-minute dives, 20.',
        },
        choices: [
          'During 5-minute dives, the seals’ average heart rate was 42 beats per minute, less than half of their resting rate.',
          'At rest on the surface, the seals’ hearts beat about 110 times per minute, far faster than during any dive.',
          'Average heart rate fell from 60 beats per minute during 2-minute dives to 20 beats per minute during 15-minute dives.',
          'Average heart rate during 10-minute dives was higher than during 5-minute dives, 28 beats per minute compared with 42.',
        ],
        correct: 2,
        explanation: `The claim links dive length to heart rate, so you need to compare short and long dives. Heart rate fell steadily as dives got longer, from 60 beats per minute for 2-minute dives to 20 for 15-minute dives. "Average heart rate fell from 60 beats per minute during 2-minute dives to 20 beats per minute during 15-minute dives" shows that link.\n\nThe 5-minute value is a single data point. The resting rate comes from the text, not the graph, and it compares diving with resting rather than short dives with long ones. "Average heart rate during 10-minute dives was higher than during 5-minute dives" is false: 28 is lower than 42.`,
        hint: 'The claim is about longer versus shorter dives. Which choice compares them?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'One dive length cannot show how heart rate changes as dives get longer.',
          },
          1: {
            type: 'MISREAD',
            why: 'This number comes from the text, not the graph, and it compares diving with resting, not long dives with short ones.',
          },
          3: {
            type: 'MISREAD',
            why: 'The rate was 28 during 10-minute dives and 42 during 5-minute dives, so it was lower. Recheck the bars.',
          },
        },
      },
      {
        id: 'q111',
        difficulty: 'HARD',
        passage: `| Port | Ships arriving, 1760 | Ships arriving, 1790 |\n| Aldra | 900 | 1,350 |\n| Brenno | 1,200 | 1,500 |\n| Corvel | 750 | 900 |\n| Duna | 600 | 1,200 |\n\nHistorian Ilse Brandt studied shipping records from four Baltic ports. She argues that although Brenno remained the busiest of the four ports, Duna's trade grew the fastest in relative terms during this period.`,
        stem: 'Which choice most effectively uses data from the table to support Brandt’s argument?',
        choices: [
          'Brenno had more ship arrivals than any of the other three ports in both 1760 and 1790, with 1,200 and 1,500 arrivals, respectively.',
          'Duna’s arrivals doubled, a larger percentage increase than at any other port, yet Brenno still had the most arrivals in 1790 (1,500).',
          'Ship arrivals at Duna increased by 600 between 1760 and 1790, from 600 ships to 1,200 ships.',
          'Ship arrivals grew by a larger percentage at Aldra (50 percent) than at Brenno (25 percent) between 1760 and 1790.',
        ],
        correct: 1,
        explanation: `Brandt's argument has two parts: Brenno stayed busiest, and Duna grew fastest in relative (percentage) terms. Percentage increases: Aldra 450 ÷ 900 = 50 percent; Brenno 300 ÷ 1,200 = 25 percent; Corvel 150 ÷ 750 = 20 percent; Duna 600 ÷ 600 = 100 percent. Duna's growth is the largest, and Brenno's 1,500 arrivals in 1790 are still the most. Only "Duna's arrivals doubled, a larger percentage increase than at any other port, yet Brenno still had the most arrivals in 1790 (1,500)" supports both parts.\n\n"Brenno had more ship arrivals than any of the other three ports..." supports only the first part. "Ship arrivals at Duna increased by 600" gives an absolute change without comparing it to other ports' relative growth. The Aldra-versus-Brenno comparison is accurate (50 percent versus 25 percent) but leaves out Duna.`,
        hint: 'The argument has two parts. Make sure the choice covers both, and use percent change for "relative terms."',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This supports only half of the argument. It says nothing about Duna growing fastest.',
          },
          2: {
            type: 'METHOD',
            why: 'This is an absolute change with no comparison to other ports. "Relative terms" calls for percent growth compared across ports.',
          },
          3: {
            type: 'TRAP',
            why: 'Accurate (50% versus 25%), but the argument is about Duna, which this comparison leaves out.',
          },
        },
      },
    ],
    inferences: [
      {
        id: 'q101',
        difficulty: 'EASY',
        passage: `Ancient Egyptian officials used structures called nilometers, stone staircases or wells marked with measuring lines, to record the height of the Nile River's yearly flood. A flood that was too low left fields dry, while one that was too high swept away villages and irrigation canals. A moderate flood meant a good harvest, and the state collected taxes based on the size of each year's harvest. It is therefore likely that officials used nilometer readings to ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'decide where along the river to build new temples and monuments.',
          'show that higher floods always produced larger harvests.',
          'measure how deep the Mediterranean Sea was near the river’s mouth.',
          'estimate in advance how much tax revenue the coming year would bring.',
        ],
        correct: 3,
        explanation: `The text links three things: flood height predicts the harvest, and the harvest determines taxes. So a reading of the flood's height would let officials predict the taxes the state could collect. That makes "estimate in advance how much tax revenue the coming year would bring" the logical completion.\n\n"show that higher floods always produced larger harvests" contradicts the text, which says floods that were too high destroyed villages and canals. Nothing in the text connects nilometers to choosing building sites or to measuring the sea.`,
        hint: 'Follow the chain in the text: flood height, then harvest, then what?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The text never connects nilometers to building projects. You need a completion that follows the flood-harvest-tax chain.',
          },
          1: {
            type: 'TRAP',
            why: 'The text says floods that were too high caused destruction, so higher was not always better. This contradicts the passage.',
          },
          2: {
            type: 'TRAP',
            why: 'Nilometers measured the river’s flood, not the sea. Nothing in the text mentions measuring the Mediterranean.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        passage: `Cooks at a school cafeteria in Lyon, France, noticed that most students left the steamed bitter greens on their plates. The cooks began roasting the same greens with a little honey and olive oil instead. In the following weeks, far fewer plates came back with greens left on them, even though the portion size and the type of greens had not changed. This suggests that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'the students at the school dislike vegetables of every kind, however they are cooked.',
          'the students found the roasted, lightly sweetened greens more appealing than the steamed ones.',
          'honey is the most popular ingredient among the students at the school, more popular than olive oil.',
          'the cafeteria should stop serving bitter greens altogether and offer other vegetables.',
        ],
        correct: 1,
        explanation: `The only thing that changed was the way the greens were cooked; the portion size and type of greens stayed the same. Afterward, students ate more of them. The logical conclusion is that "the students found the roasted, lightly sweetened greens more appealing than the steamed ones."\n\nIf students disliked all vegetables, the change would not have helped. The text does not compare honey with other ingredients, and the result argues for keeping the greens, not removing them.`,
        hint: 'What changed, what stayed the same, and how did the students respond?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Students ate more of the greens after the change, so they clearly do not reject every vegetable.',
          },
          2: {
            type: 'TRAP',
            why: 'Honey was part of the change, but the text never compares it with other ingredients. "Most popular" goes far beyond the evidence.',
          },
          3: {
            type: 'TRAP',
            why: 'The new recipe worked, so the evidence points toward keeping the greens, not dropping them.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        passage: `Before standard time zones were adopted in the late nineteenth century, each town set its clocks by the position of the sun in its own sky. As a result, noon in one town might come several minutes before or after noon in a town only a few dozen miles away. These differences caused little trouble when travel between towns took days. But once railroads allowed people to pass through many towns in a single day, ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'travelers no longer needed to know what time it was in the towns they passed through.',
          'towns began to rely less on the position of the sun in their own skies.',
          'the many different local times made it hard to publish train schedules that everyone could follow.',
          'the distances between neighboring towns became much shorter than before.',
        ],
        correct: 2,
        explanation: `The text says local time differences "caused little trouble" when travel was slow. The word "But" signals that fast rail travel changed this: a train passing through many towns in one day would face a different local time at each stop. So "the many different local times made it hard to publish train schedules that everyone could follow" logically completes the text.\n\nFaster travel would make knowing the time more important, not less. Railroads made trips faster but did not change the actual distances between towns. "towns began to rely less on the position of the sun" may describe what eventually happened, but it skips over the problem the sentence is setting up.`,
        hint: 'The word "But" signals a problem. What problem would fast travel through many towns create?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Railroads made precise times more important, since trains run on schedules. This reverses the logic.',
          },
          1: {
            type: 'TRAP',
            why: 'This may describe a later solution, but the sentence sets up the problem that fast travel created. It skips a step.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Trains shortened travel time, not the physical distance between towns. You confused the two.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        passage: `Plant biologist Yuki Matsuda grew genetically identical plants of the species *Arabidopsis thaliana* in two growth chambers with the same light, temperature, water, and soil. In one chamber, a researcher gently brushed each plant's leaves with a gloved hand for a few seconds every day; the plants in the other chamber were never touched. After six weeks, the touched plants were noticeably shorter and had flowered later than the untouched plants. Because the plants were alike genetically and grown under the same conditions, it can most reasonably be concluded that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'the daily touching itself likely caused the differences in the plants’ growth and flowering.',
          'the untouched plants must have received more light than the touched plants.',
          'touching slows the growth of every plant species, whether it is grown indoors or in the wild.',
          'plants growing in the wild are seldom touched by animals or wind.',
        ],
        correct: 0,
        explanation: `The study held genetics, light, temperature, water, and soil constant. The only difference between the chambers was the daily brushing, so that is the most reasonable cause of the shorter, later-flowering plants: "the daily touching itself likely caused the differences in the plants' growth and flowering."\n\n"the untouched plants must have received more light" contradicts the text, which says light was the same. "touching slows the growth of every plant species" overgeneralizes from one species. The text says nothing about how often wild plants are touched.`,
        hint: 'In a controlled experiment, what is left when everything else is held the same?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'The text says both chambers had the same light. You reached for an explanation that the setup rules out.',
          },
          2: {
            type: 'TRAP',
            why: 'The study tested one species. Extending the result to every plant species goes beyond the evidence.',
          },
          3: {
            type: 'TRAP',
            why: 'The text never discusses wild plants or how often they are touched. This is unrelated to the experiment’s result.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        passage: `In the hardened dental plaque of a woman buried at a medieval monastery in Germany, researchers found tiny flecks of lapis lazuli, a costly blue stone from Afghanistan that was ground into ultramarine pigment for illustrating manuscripts. Painters of that era often shaped their brushes into fine points with their lips. Because lapis lazuli was rarely used in medieval Europe for any purpose other than making pigment, the researchers concluded that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'lapis lazuli was mined near the monastery where the woman was buried.',
          'women were not permitted to work on manuscripts at medieval monasteries.',
          'the woman was likely a painter who worked on illustrated manuscripts.',
          'the woman regularly ate food that had been colored with lapis lazuli.',
        ],
        correct: 2,
        explanation: `The text connects three facts: lapis lazuli was used almost only for pigment, painters licked their brushes to shape them, and lapis was found in the woman's teeth. The most logical conclusion is that she got the pigment in her mouth by painting: "the woman was likely a painter who worked on illustrated manuscripts."\n\n"the woman regularly ate food that had been colored with lapis lazuli" is ruled out by the statement that lapis was rarely used except for pigment. The text says the stone came from Afghanistan, not from near the monastery. The evidence points to a woman doing manuscript work, the opposite of the claim that women were not permitted to.`,
        hint: 'How would a pigment get into someone’s mouth, according to the text?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The text says the stone came from Afghanistan, so it was not mined near the German monastery.',
          },
          1: {
            type: 'TRAP',
            why: 'The evidence suggests this woman did work with manuscript pigment, so this conclusion runs against the finding.',
          },
          3: {
            type: 'TRAP',
            why: 'The text says lapis was rarely used for anything but pigment, which rules out food coloring as the likely explanation.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'MEDIUM',
        passage: `Behavioral economists studied two groups of new employees at a large company. For the first group, employees joined the company's retirement savings plan only if they filled out a form to sign up; 42 percent joined. For the second group, employees were enrolled automatically and had to fill out a form to leave; 91 percent stayed in the plan. The plan's costs and benefits were identical for both groups. These results suggest that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'most new employees carefully compared the plan’s costs and benefits before deciding whether to participate.',
          'whether employees participated depended heavily on which option was the default, not only on the plan’s merits.',
          'automatic enrollment made the retirement plan more financially rewarding for employees.',
          'employees who left the plan had no interest in saving for retirement.',
        ],
        correct: 1,
        explanation: `The plan was identical for both groups, yet participation jumped from 42 to 91 percent when joining became the default. Because the merits did not change, the large difference must come largely from the default itself. That supports "whether employees participated depended heavily on which option was the default, not only on the plan's merits."\n\nIf most employees had carefully weighed costs and benefits, the identical plan should have drawn similar participation in both groups. Automatic enrollment did not change the plan's rewards, since costs and benefits were the same. Leaving the plan does not show that an employee had no interest in saving; the person might have saved in other ways.`,
        hint: 'The plan stayed the same. What changed between the two groups?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'If people decided by weighing the identical plan, both groups would have joined at similar rates. The big gap suggests otherwise.',
          },
          2: {
            type: 'MISREAD',
            why: 'The text says the plan’s costs and benefits were identical. Automatic enrollment changed the sign-up process, not the rewards.',
          },
          3: {
            type: 'TRAP',
            why: 'Leaving this plan does not prove someone has no interest in saving. That conclusion goes beyond the data.',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        passage: `Large granite boulders lie scattered across a flat limestone plain in northern Estonia. The nearest granite bedrock is in southern Finland, about 80 kilometers to the north across the Gulf of Finland. Geologists know that during the last ice age, thick ice sheets moved southward across this region, scraping up rock as they went and depositing it where the ice later melted. It is therefore most likely that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'the limestone of the plain formed when granite slowly dissolved over many centuries.',
          'the boulders were carried northward from Estonia to Finland by melting ice.',
          'no ice sheets ever covered the limestone plain in northern Estonia.',
          'the boulders were carried to the plain from the north by moving ice sheets.',
        ],
        correct: 3,
        explanation: `The boulders are granite, but the plain is limestone, so the boulders likely came from somewhere else. The nearest granite lies to the north, and ice sheets moved southward, picking up rock and dropping it where the ice melted. Putting these facts together, "the boulders were carried to the plain from the north by moving ice sheets."\n\n"carried northward from Estonia to Finland" reverses the direction of the ice. "no ice sheets ever covered the limestone plain" contradicts the text, which says ice moved across this region. Nothing in the text suggests limestone forms from dissolved granite.`,
        hint: 'Where is the nearest granite, and which way did the ice move?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The text says nothing about limestone forming from granite. This invents a process to explain the boulders.',
          },
          1: {
            type: 'MISREAD',
            why: 'The ice moved southward, from Finland toward Estonia. You reversed the direction.',
          },
          2: {
            type: 'MISREAD',
            why: 'The text says ice sheets moved across this region, so this contradicts the passage.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'HARD',
        passage: `Cepheid variable stars brighten and dim in a regular cycle, and a Cepheid's true brightness (how much light it actually gives off) is closely tied to the length of that cycle: Cepheids with longer cycles are truly brighter. How bright a star appears from Earth, however, depends both on its true brightness and on its distance, since light from more distant stars is spread more thinly. Astronomers observe two Cepheids, X and Y, that appear equally bright from Earth. Star X completes a cycle every 30 days, while Star Y completes a cycle every 5 days. Assuming no dust dims the light of either star, it can be concluded that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'Star X is farther from Earth than Star Y is.',
          'Star Y is farther from Earth than Star X is.',
          'Stars X and Y are the same distance from Earth, since they appear equally bright.',
          'Star X gives off less light than Star Y does.',
        ],
        correct: 0,
        explanation: `Step 1: Star X has the longer cycle (30 days versus 5), so it is truly brighter. Step 2: The two stars appear equally bright from Earth. Step 3: For a truly brighter star to look no brighter than a dimmer one, its light must be spread more thinly, so it must be farther away. Therefore "Star X is farther from Earth than Star Y is."\n\n"Stars X and Y are the same distance from Earth..." ignores the difference in true brightness; equal appearance means equal distance only if true brightness is equal. "Star X gives off less light than Star Y does" reverses the cycle rule. "Star Y is farther..." reverses the final step.`,
        hint: 'First decide which star is truly brighter. Then ask what would make a brighter star look no brighter than a dimmer one.',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'If Y were both truly dimmer and farther, it would look dimmer than X. They look equal, so the truly brighter X must be farther.',
          },
          2: {
            type: 'TRAP',
            why: 'Equal apparent brightness means equal distance only if the stars are equally bright in reality. The cycles show they are not.',
          },
          3: {
            type: 'MISREAD',
            why: 'Longer cycles mean truly brighter stars, and X has the longer cycle. You reversed the rule in the text.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'HARD',
        passage: `In medieval Iceland, the laws were not at first written down. Instead, an elected lawspeaker recited them from memory at the yearly national assembly, covering one-third of the law each summer over a three-year term. When a dispute turned on what the law said, it was the lawspeaker's memory that settled the question. In the early twelfth century, however, Icelanders began recording their laws in written books, copies of which could be kept by leading families in different parts of the country. Historians have noted that once such written copies existed, ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'the national assembly stopped meeting each summer.',
          'the lawspeaker’s memory became even more important than it had been before, since he alone could interpret the books.',
          'people other than the lawspeaker could consult a text of the law and challenge his account of it.',
          'the laws were never again recited aloud by anyone.',
        ],
        correct: 2,
        explanation: `Before writing, the lawspeaker's memory was the only authority on what the law said. Once written copies were kept by families across the country, other people had independent access to the law's text. The logical result is that "people other than the lawspeaker could consult a text of the law and challenge his account of it."\n\n"the lawspeaker's memory became even more important" reverses the effect: written copies reduced dependence on memory. The text gives no reason to think the assembly stopped meeting, and "never again recited aloud by anyone" is far more extreme than anything the text supports.`,
        hint: 'Before written books, only one person’s memory settled disputes. What changes when copies exist in many places?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Writing down the laws does not mean the assembly ended. The text gives no reason to think it stopped meeting.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Written copies gave people another source for the law, so the lawspeaker’s memory mattered less, not more.',
          },
          3: {
            type: 'TRAP',
            why: '"Never again... by anyone" is far too extreme. Having books does not rule out reading the law aloud.',
          },
        },
      },
      {
        id: 'q110',
        difficulty: 'HARD',
        passage: `Water fleas of the genus *Daphnia* are tiny crustaceans eaten by fish, which prefer to catch larger individuals. When biologists added chemical cues from predatory fish to the water of a *Daphnia* culture, the water fleas matured at a smaller size and began reproducing earlier. The researchers then raised the offspring of these cue-exposed *Daphnia* in clean water that contained no fish cues at all. These offspring also matured at a smaller size than the offspring of *Daphnia* that had never been exposed to fish cues. This result suggests that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'Daphnia prefer to eat smaller prey when fish are present in the water, which is why they mature at a smaller size.',
          'the effects of predator cues on Daphnia can be passed on to offspring that never encounter the cues themselves.',
          'small size is harmful to Daphnia when there are no fish nearby to prey on them.',
          'the clean water used to raise the offspring must have contained traces of fish cues.',
        ],
        correct: 1,
        explanation: `The offspring were raised in water with "no fish cues at all," yet they still matured small, like their exposed parents and unlike the offspring of unexposed *Daphnia*. Since the offspring could not have responded to cues directly, the effect must have come through their parents. So "the effects of predator cues on Daphnia can be passed on to offspring that never encounter the cues themselves."\n\n"the clean water... must have contained traces of fish cues" contradicts the setup, which says it contained none. The text says nothing about what *Daphnia* eat, and it gives no evidence about whether small size is harmful when fish are absent.`,
        hint: 'The offspring never met the fish cues. Where could their small size have come from?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The text is about fish eating Daphnia, not about what Daphnia eat. You flipped who is the predator.',
          },
          2: {
            type: 'TRAP',
            why: 'The study does not measure any harm from being small. This adds a claim the text never makes.',
          },
          3: {
            type: 'TRAP',
            why: 'The text states the clean water had no fish cues. Explaining the result away by doubting the setup is unsupported.',
          },
        },
      },
      {
        id: 'q111',
        difficulty: 'HARD',
        passage: `Before recording technology, people could hear music only when it was performed live, and a piece of any length could be played in full. In the early twentieth century, as gramophone records spread, one side of a standard record could hold only about three to four minutes of sound. Music historian Rafael Antunes notes that during this period, pieces of about that length were recorded far more often than longer works, and that songwriters hoping to sell records increasingly wrote songs lasting roughly three minutes. These observations suggest that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'listeners in the early twentieth century had less patience for long pieces than earlier audiences did.',
          'longer musical works were never recorded during the early twentieth century.',
          'composers of long orchestral works shortened them all to under four minutes.',
          'a technical limit of early recording technology helped shape the length of popular songs.',
        ],
        correct: 3,
        explanation: `The text gives a technical limit (about three to four minutes per side), notes that pieces of that length were recorded far more often, and says songwriters "hoping to sell records" began writing roughly three-minute songs. The logical inference is that "a technical limit of early recording technology helped shape the length of popular songs."\n\n"listeners... had less patience" offers a different cause that the text never mentions. "longer musical works were never recorded" is too extreme: the text says shorter pieces were recorded "far more often," which implies some longer ones were recorded. Nothing says composers of long works shortened all of them.`,
        hint: 'The text describes a limit of the technology and then a change in how songs were written. How are they connected?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The text explains the change through record capacity, not listeners’ patience. This brings in a cause the text never mentions.',
          },
          1: {
            type: 'TRAP',
            why: '"Far more often" means longer works were recorded less often, not never. This is too extreme.',
          },
          2: {
            type: 'TRAP',
            why: 'The text describes songwriters writing new short songs, not composers cutting all long works. This overgeneralizes.',
          },
        },
      },
    ],
  },
};
