import type { SatBank } from '../types';

/** Extra information-and-ideas items (part c). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'information-and-ideas',
  items: {
    'central-ideas-details': [
      {
        id: 'q301',
        difficulty: 'EASY',
        passage: `Tardigrades, animals less than a millimeter long, can survive being completely dried out for years. As they dry, they pull in their legs, curl into a compact shape called a tun, and slow their metabolism to almost nothing. Some species also produce special proteins that form a glass-like substance inside their cells, holding delicate structures in place until water returns and the animal revives.`,
        stem: 'According to the text, what is one thing some tardigrade species do to survive drying out?',
        choices: [
          'They store extra water inside the tun so that their bodies never fully dry out.',
          'They make proteins that form a glass-like substance that holds structures in their cells in place.',
          'They speed up their metabolism so that they can repair damage as it happens.',
          'They burrow deep into moist soil and wait there until rain returns to the surface.',
        ],
        correct: 1,
        explanation: `The text says that "some species also produce special proteins that form a glass-like substance inside their cells, holding delicate structures in place." That matches "They make proteins that form a glass-like substance that holds structures in their cells in place."\n\nThe text says tardigrades survive "being completely dried out," so they do not avoid drying by storing water. They slow their metabolism "to almost nothing" rather than speeding it up. Burrowing is never mentioned.`,
        hint: 'Look for the sentence that describes what only "some species" do.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The text says tardigrades survive being completely dried out. The tun is a body shape, not a water store.',
          },
          2: {
            type: 'MISREAD',
            why: 'The text says their metabolism slows to almost nothing. This reverses that detail.',
          },
          3: {
            type: 'TRAP',
            why: 'Burrowing sounds like a reasonable survival strategy, but the text never mentions it.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        passage: `The following text is from an original novel. Priya is about to give a speech at her school's assembly.\n\nPriya had rehearsed the speech forty times in her bedroom, and every time it had gone perfectly. Now, waiting at the side of the stage, she found that her note cards had grown damp in her hands. She heard the principal read her name, mispronouncing it slightly, as everyone did. Priya took a breath, stepped into the light, and, to her own surprise, began to speak in a voice that sounded calm and clear.`,
        stem: 'Which choice best describes what happens in the text?',
        choices: [
          'A nervous student is surprised to find that she can speak calmly once she begins her speech.',
          'A student forgets the words of her speech and has to make one up in front of the school.',
          'A student stops to correct the principal for mispronouncing her name before she speaks.',
          'A student decides not to give her speech after her note cards are ruined by her damp hands.',
        ],
        correct: 0,
        explanation: `Priya's damp note cards show she is nervous, but when she steps onto the stage she begins "to her own surprise" to speak "in a voice that sounded calm and clear." That is "A nervous student is surprised to find that she can speak calmly once she begins her speech."\n\nNothing suggests she forgets the speech or corrects the principal; the mispronunciation is something she is used to ("as everyone did"). She does give the speech, so she does not decide against it.`,
        hint: 'Compare how Priya feels before she walks on stage with what happens when she starts.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The text says she began to speak calmly and clearly. Nothing suggests she forgot her words.',
          },
          2: {
            type: 'TRAP',
            why: 'The text says everyone mispronounced her name, and she simply walks on and speaks. She never corrects anyone.',
          },
          3: {
            type: 'MISREAD',
            why: 'The cards are damp, not ruined, and she does give the speech. This contradicts the ending.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        passage: `When Mansa Musa, ruler of the Mali Empire in West Africa, passed through Cairo in 1324 on his pilgrimage to Mecca, he traveled with thousands of attendants and a vast quantity of gold. He spent and gave away so much of it that, according to writers who visited Cairo years later, gold in the city's markets was still worth less than before his visit. The journey also spread Mali's reputation for wealth across North Africa and the Mediterranean; within a few decades, European mapmakers were drawing Musa on their maps holding a golden nugget.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Mansa Musa traveled to Cairo mainly in order to trade his gold for goods that Mali lacked.',
          'European mapmakers learned of Mali’s wealth before anyone in North Africa had heard of it.',
          'Mansa Musa’s spending in Cairo caused the city’s markets to collapse and never recover.',
          'Mansa Musa’s journey had lasting effects far from Mali, on both gold prices and Mali’s reputation.',
        ],
        correct: 3,
        explanation: `The text describes two effects of the journey: gold in Cairo was "still worth less" years later, and Mali's reputation for wealth spread so widely that European maps showed Musa with a golden nugget. "Mansa Musa's journey had lasting effects far from Mali, on both gold prices and Mali's reputation" captures both.\n\nThe text says Musa was on a pilgrimage, not a trading trip. It says his reputation spread "across North Africa and the Mediterranean," with European maps coming "within a few decades," so Europeans were not first. Lower gold prices are not the same as a market collapse that never recovered.`,
        hint: 'The text describes two results of the journey. Which choice includes both?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The text says Musa was on a pilgrimage to Mecca. Trading gold for goods is never mentioned as his purpose.',
          },
          1: {
            type: 'MISREAD',
            why: 'The European maps came within a few decades, after his reputation had spread across North Africa.',
          },
          2: {
            type: 'TRAP',
            why: 'Gold losing value is not a market collapse, and "never recover" goes far beyond "years later."',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        passage: `Three-toed sloths spend nearly their whole lives in the treetops, yet about once a week they climb all the way down to the forest floor to relieve themselves, a risky trip that exposes them to predators. Biologists have proposed an explanation involving the sloth's fur, which is home to moths and to a kind of green algae. Moths lay their eggs in sloth dung on the ground, and the young moths fly up to find sloths of their own. The moths appear to add nutrients to the fur that help the algae grow, and sloths may eat the algae to supplement their poor diet of leaves.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Sloths climb down to the forest floor each week mainly to escape predators such as eagles that hunt them in the treetops.',
          'The moths that live in sloth fur harm the sloths by eating the algae that grows there, which the sloths depend on for most of their food.',
          'Biologists suggest that sloths’ risky trips to the ground may support a relationship among sloths, moths, and algae that benefits the sloths.',
          'Sloths eat algae from their fur instead of leaves, which provide too few nutrients for them to survive.',
        ],
        correct: 2,
        explanation: `The text raises a puzzle (why sloths make a risky trip to the ground) and gives the biologists' proposed answer: the dung visits let moths breed, the moths feed the algae, and the sloths may eat the algae. "Biologists suggest that sloths' risky trips to the ground may support a relationship among sloths, moths, and algae that benefits the sloths" captures this.\n\nThe text says the trip exposes sloths to predators, so it is not an escape from them. The moths help the algae grow rather than eating it. Sloths "may eat the algae to supplement" leaves, not instead of them.`,
        hint: 'The text opens with a puzzle. What explanation do biologists offer for it?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The text says the trip exposes sloths to predators. It is a risk, not an escape.',
          },
          1: {
            type: 'MISREAD',
            why: 'The text says moths add nutrients that help the algae grow. This reverses their role.',
          },
          3: {
            type: 'TRAP',
            why: 'Algae may supplement a leaf diet, not replace it. "Instead of leaves" overstates the text.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        passage: `The Japanese haiku is often described in English as a three-line poem of five, seven, and five syllables. But the units that Japanese poets count, called on, are not the same as English syllables. The name "Tokyo," for example, has three syllables in English but four on in Japanese. As a result, an English poem of seventeen syllables usually holds noticeably more words and ideas than a Japanese haiku of seventeen on, and many translators now write English haiku with fewer syllables in order to capture the form's brevity.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Because Japanese on differ from English syllables, the usual English rule makes haiku longer than the originals, so some translators use fewer syllables.',
          'A Japanese haiku of seventeen on usually contains more words and ideas than an English poem of seventeen syllables, so translations must leave things out.',
          'Translators have largely stopped writing haiku in English because they have concluded that the form cannot be reproduced in another language.',
          'The name "Tokyo" is pronounced differently in Japan than it is in English-speaking countries.',
        ],
        correct: 0,
        explanation: `The text explains that on are not English syllables, so seventeen English syllables hold "noticeably more words and ideas" than seventeen on, and that many translators now use fewer syllables to keep haiku brief. "Because Japanese on differ from English syllables, the usual English rule makes haiku longer than the originals, so some translators use fewer syllables" sums this up.\n\nThe second choice reverses the comparison. Translators are adapting how they write English haiku, not giving it up. The "Tokyo" example is a supporting detail about counting units, not the main idea.`,
        hint: 'Notice the phrase "As a result." What problem does it describe, and what solution follows?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'The text says the English poem holds more, not the Japanese one. You reversed the comparison.',
          },
          2: {
            type: 'TRAP',
            why: 'Translators are writing English haiku with fewer syllables, not giving up. This contradicts the last sentence.',
          },
          3: {
            type: 'TRAP',
            why: 'The Tokyo example only illustrates the difference in counting units. It is a detail, not the main idea.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        passage: `Economist Kavita Rao studied a program in the state of Maharashtra, India, that sent farmers weather forecasts by text message. Farmers who received the forecasts did not plant larger fields or use more fertilizer than farmers who did not. They did, however, change when they planted: they were far more likely to wait to sow their seeds until the forecasts showed steady rain, and as a result they lost far fewer seedlings to dry spells.`,
        stem: 'According to the text, how did the forecasts affect the farmers who received them?',
        choices: [
          'The forecasts led farmers to plant larger fields than farmers who did not receive them.',
          'The forecasts changed when farmers planted, which helped them lose fewer seedlings.',
          'The forecasts led farmers to use more fertilizer to protect their crops from dry spells.',
          'The forecasts persuaded farmers to switch to crops that could survive long periods without rain.',
        ],
        correct: 1,
        explanation: `The text says forecast recipients "did, however, change when they planted," waiting for steady rain, "and as a result they lost far fewer seedlings to dry spells." That is "The forecasts changed when farmers planted, which helped them lose fewer seedlings."\n\nThe text explicitly says recipients did not plant larger fields or use more fertilizer. Switching crops is never mentioned.`,
        hint: 'The text lists two things that did not change and one thing that did.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The text says recipients did not plant larger fields. This is one of the changes Rao did not find.',
          },
          2: {
            type: 'MISREAD',
            why: 'The text says recipients did not use more fertilizer. Reread the second sentence.',
          },
          3: {
            type: 'TRAP',
            why: 'Switching crops would be a sensible response to drought, but the text never mentions it.',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'MEDIUM',
        passage: `The following text is from an original short story. The narrator describes her older brother, Joon.\n\nJoon never told me he was proud of me; that was not his way. But after I won the regional spelling bee, I found the newspaper clipping about it taped inside the door of his locker at the garage where he worked, between a calendar and a list of oil-change prices. It stayed there, I learned later, for eleven years, curling and yellowing, until the garage closed.`,
        stem: 'Based on the text, which choice best describes Joon?',
        choices: [
          'He often praised his sister’s achievements to his coworkers at the garage.',
          'He disliked his job at the garage and kept the clipping to remind him of a better life.',
          'He kept the clipping because he had once competed in spelling bees himself.',
          'He felt a pride in his sister that he showed through his actions rather than his words.',
        ],
        correct: 3,
        explanation: `The narrator says Joon "never told me he was proud of me," yet he kept the clipping in his locker for eleven years. His pride shows in what he did, not what he said: "He felt a pride in his sister that he showed through his actions rather than his words."\n\nNothing suggests he praised her aloud; the text says words of pride were "not his way." The text gives no hint that he disliked his job or had competed in spelling bees.`,
        hint: 'Compare what Joon never said with what he did with the clipping.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The text says expressing pride in words was not his way. Nothing suggests he praised her to others.',
          },
          1: {
            type: 'TRAP',
            why: 'The text never says how Joon felt about his job. This invents a motive for keeping the clipping.',
          },
          2: {
            type: 'TRAP',
            why: 'Nothing in the text mentions Joon competing in spelling bees. The clipping is about his sister’s win.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'HARD',
        passage: `When ocean water grows unusually warm, corals often expel the algae living in their tissues and turn white, a process called bleaching. Because the algae supply most of a coral's food, bleaching is frequently fatal. Marine biologist Leilani Kahale found, however, that on one Hawaiian reef, corals that survived a severe bleaching event in 2015 bleached far less during a similar heat wave in 2019. Kahale cautions that this improved tolerance has limits: in laboratory tests, the same corals bleached heavily when the water was heated just one degree Celsius beyond the 2019 peak.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Corals that survive one bleaching event become fully protected against bleaching in all future heat waves.',
          'Bleaching benefits corals over time by ridding them of algae that would otherwise harm them.',
          'Some corals that survived one bleaching event became more tolerant of heat, but only up to a point.',
          'Corals on the Hawaiian reef bleached more heavily during the 2019 heat wave than during the one in 2015.',
        ],
        correct: 2,
        explanation: `Kahale found that corals surviving the 2015 event "bleached far less" in 2019, which shows improved tolerance, but she "cautions that this improved tolerance has limits," since one extra degree caused heavy bleaching. "Some corals that survived one bleaching event became more tolerant of heat, but only up to a point" captures both parts.\n\n"Fully protected... in all future heat waves" ignores the limits Kahale describes. The algae supply most of a coral's food, so losing them is harmful, not beneficial. The corals bleached less, not more, in 2019.`,
        hint: 'Kahale reports a finding and then a caution. A good summary includes both.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Kahale warns that the tolerance has limits; one more degree caused heavy bleaching. "Fully protected" is too extreme.',
          },
          1: {
            type: 'MISREAD',
            why: 'The algae supply most of a coral’s food, so bleaching harms corals. This reverses the text.',
          },
          3: {
            type: 'MISREAD',
            why: 'The text says the survivors bleached far less in 2019. This reverses the finding.',
          },
        },
      },
      {
        id: 'q309',
        difficulty: 'HARD',
        passage: `Historians have often described the building of railways in nineteenth-century India as a simple story of modernization: tracks connected distant markets and sped the movement of goods. Historian Arjun Mehta does not deny these effects, but he argues that they were unevenly shared. Because the lines were laid out mainly to carry raw cotton and grain to ports for export, many inland regions gained easy access to coastal and foreign markets, while trade among the inland regions themselves remained slow and costly.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Mehta argues that the benefits of India’s railways were real but uneven, because the lines were designed mainly to serve exports.',
          'Mehta argues that railways had little effect on trade in nineteenth-century India.',
          'Mehta argues that India’s railways mainly made it easier for inland regions to trade with one another.',
          'Mehta argues that historians have exaggerated how much faster railways were than the roads and rivers that carried goods in nineteenth-century India.',
        ],
        correct: 0,
        explanation: `Mehta "does not deny" that railways connected markets, but he argues the benefits were "unevenly shared": lines built to carry exports to ports linked inland regions to the coast, while trade among inland regions "remained slow and costly." "Mehta argues that the benefits of India's railways were real but uneven, because the lines were designed mainly to serve exports" captures both the concession and the argument.\n\n"Railways had little effect on trade" ignores that Mehta does not deny their effects. "Mainly made it easier for inland regions to trade with one another" reverses his point. The text never compares railways with roads.`,
        hint: 'Mehta agrees with part of the usual story. What part does he add or qualify?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Mehta "does not deny" the railways’ effects; he says they were uneven. "Little effect" is too extreme.',
          },
          2: {
            type: 'MISREAD',
            why: 'The text says trade among inland regions remained slow and costly. This reverses Mehta’s point.',
          },
          3: {
            type: 'TRAP',
            why: 'Mehta never compares railway and road speeds. His argument is about who benefited.',
          },
        },
      },
      {
        id: 'q310',
        difficulty: 'HARD',
        passage: `The following text is from an original poem.\n\nMy grandmother's English came in pieces:\nbus stop, how much, thank you, no.\nShe kept the rest of herself in Tagalog,\nthe way you keep good dishes in a cabinet\nand eat off the plain ones every day.\nAt home the cabinet opened. Her stories\nran long and laughing past my bedtime,\nfull of rivers and aunts and a water buffalo\nnamed after a president. Out in the city,\npeople thought she was a quiet woman.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'The grandmother refused to learn more English because she disliked living in the city.',
          'The grandmother’s limited English hid from outsiders the lively, talkative person she was in her own language.',
          'The speaker feels embarrassed that the grandmother spoke so little English in public.',
          'The grandmother was naturally quiet and seldom spoke at length, even at home.',
        ],
        correct: 1,
        explanation: `The poem contrasts two versions of the grandmother. In public, her English is limited to a few phrases, and "people thought she was a quiet woman." At home, in Tagalog, "the cabinet opened" and her stories "ran long and laughing." The comparison to good dishes kept in a cabinet suggests her fullest self was reserved for her own language. So the main idea is "The grandmother's limited English hid from outsiders the lively, talkative person she was in her own language."\n\n"The grandmother was naturally quiet..." is the outsiders' mistaken view, which the home scene disproves. Nothing in the poem says she refused to learn English or disliked the city, and the speaker's tone is affectionate, not embarrassed.`,
        hint: 'The last line tells you what people in the city thought. Does the rest of the poem agree with them?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The poem never says she refused to learn English or disliked the city. This invents a reason.',
          },
          2: {
            type: 'TRAP',
            why: 'The speaker remembers her stories fondly. Nothing in the poem suggests embarrassment.',
          },
          3: {
            type: 'TRAP',
            why: 'This is what city people thought, but her long, laughing stories at home show it was wrong.',
          },
        },
      },
    ],
    'command-of-evidence-textual': [
      {
        id: 'q301',
        difficulty: 'EASY',
        passage: `Young sunflowers turn to follow the sun across the sky, but mature sunflowers stop moving and face east. Plant biologist Hannah Kowalczyk hypothesizes that facing east helps mature sunflowers because the morning sun warms their flower heads, and bees prefer to visit warm flowers.`,
        stem: 'Which finding, if true, would most directly support Kowalczyk’s hypothesis?',
        choices: [
          'Sunflowers planted in sunny fields grew taller on average than sunflowers planted in partly shaded fields nearby, and they bloomed earlier.',
          'Mature sunflowers that faced west produced seeds of about the same size as those that faced east.',
          'Mature flower heads facing east were warmer in the morning and received more bee visits than heads that were turned to face west.',
          'Young sunflowers continued to turn and follow the sun across the sky on cloudy days as well as on clear days.',
        ],
        correct: 2,
        explanation: `The hypothesis links three things: facing east, warmer flower heads in the morning, and more bee visits. "Mature flower heads facing east were warmer in the morning and received more bee visits than heads that were turned to face west" shows all three.\n\nPlant height in sunny fields and young sunflowers' behavior on cloudy days do not involve mature flowers, warmth, or bees. Seed size is a different outcome from bee visits, and finding no difference would not support the hypothesis.`,
        hint: 'The hypothesis connects facing east, warmth, and bees. Which finding includes all three?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Plant height in sun or shade has nothing to do with which way mature flowers face or with bees.',
          },
          1: {
            type: 'TRAP',
            why: 'Seed size is not part of the hypothesis, and finding no difference would not show any benefit of facing east.',
          },
          3: {
            type: 'TRAP',
            why: 'This is about young sunflowers, but the hypothesis concerns mature flowers that face east.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        passage: `"The Mapmaker" is an original poem. In the poem, the speaker suggests that a map, however accurate, cannot capture what it feels like to be in a place.`,
        stem: 'Which quotation from “The Mapmaker” most effectively illustrates the claim?',
        choices: [
          '“The map shows every street in perfect order, / but not the smell of bread on Calle Mayor at dawn.”',
          '“I traced the coastline with a careful pen, / each inlet named, each headland drawn to scale.”',
          '“My father bought this map in 1962 / and folded it so often it went soft.”',
          '“North is the top of the page, always. / The compass rose blooms in the corner.”',
        ],
        correct: 0,
        explanation: `The claim has two parts: the map is accurate, and it still misses the experience of a place. "The map shows every street in perfect order, / but not the smell of bread on Calle Mayor at dawn" states both: perfect order on paper, but no sense of the street's smell at dawn.\n\nThe coastline lines show the map's accuracy but not what it misses. The father's map and the compass rose describe the map as an object without contrasting it with being in a place.`,
        hint: 'You need lines that show both what the map gets right and what it leaves out.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'These lines show the map’s accuracy, which is only half the claim. Nothing here says what the map misses.',
          },
          2: {
            type: 'TRAP',
            why: 'This describes the map’s history as an object. It says nothing about what a map can or cannot capture.',
          },
          3: {
            type: 'TRAP',
            why: 'These lines describe features of the map but never contrast it with the experience of a place.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        passage: `In 2022, several companies in one city switched their employees from a five-day to a four-day workweek with no cut in pay. Over the following year, the number of sick days employees took at those companies fell by about a quarter. Management researcher Ibrahim Sesay claims that the drop occurred mainly because the shorter week reduced employees' stress.`,
        stem: 'Which finding, if true, would most directly weaken Sesay’s claim?',
        choices: [
          'Employees at the companies that adopted the four-day week reported in surveys that they felt less stressed than before.',
          'Most of the companies that adopted the four-day week were small firms with fewer than fifty employees.',
          'Most of the companies that adopted the four-day week said they planned to keep the new schedule permanently.',
          'Sick days fell by the same amount at similar companies in the city that kept a five-day week, as a severe flu season ended.',
        ],
        correct: 3,
        explanation: `If sick days fell just as much at companies that kept the five-day week, then the shorter week cannot explain the drop; a citywide cause, such as the end of a severe flu season, would explain it instead. "Sick days fell by the same amount at similar companies in the city that kept a five-day week..." weakens Sesay's claim.\n\nEmployees reporting less stress fits Sesay's explanation, so it supports rather than weakens it. Company size and plans to keep the schedule say nothing about why sick days fell.`,
        hint: 'What would you learn by comparing companies that switched with companies that did not?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Lower stress fits Sesay’s explanation. You need a finding that cuts against it.',
          },
          1: {
            type: 'TRAP',
            why: 'Company size does not tell you whether the shorter week, or something else, reduced sick days.',
          },
          2: {
            type: 'TRAP',
            why: 'Plans to keep the schedule show the companies liked it, not what caused the drop in sick days.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        passage: `In an original play, Inés has been offered a job in the capital, far from the village where she grew up and where her elderly father still lives. Throughout the play, Inés is torn between her wish to leave and her attachment to her father.`,
        stem: 'Which quotation from the play most effectively illustrates the claim?',
        choices: [
          '“INÉS: The capital is noisy and crowded, and I would hate every minute I spent there.”',
          '“INÉS: I have already packed my bags, Papá. The bus leaves at six, and I will be on it.”',
          '“INÉS: Every road out of this village is a road I want, and every one of them leads away from you.”',
          '“INÉS: My mother grew up in this village, and so did her mother, and so did hers.”',
        ],
        correct: 2,
        explanation: `To show that Inés is torn, a quotation must express both her wish to leave and her attachment to her father. "Every road out of this village is a road I want, and every one of them leads away from you" does both in a single line: she wants the roads out, but each one takes her from him.\n\nSaying she would hate the capital shows no wish to leave. Announcing that she has packed and will be on the bus shows a decision already made, not inner conflict. The lines about her mother's family give background without showing her divided feelings.`,
        hint: 'Look for a line that holds both sides of her conflict at once.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'If she would hate the capital, she has no wish to leave, and the line never mentions her father. It shows no conflict.',
          },
          1: {
            type: 'TRAP',
            why: 'This shows a decision already made. Being torn means she has not settled the conflict.',
          },
          3: {
            type: 'TRAP',
            why: 'This gives family history in the village, but it shows neither her wish to leave nor her feelings for her father.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        passage: `Archaeologists excavating a large Neolithic settlement in southern England have found the remains of hundreds of cattle and pigs. Archaeologist Megan Price hypothesizes that the site was used for great midwinter feasts that drew people, along with their animals, from many distant parts of Britain.`,
        stem: 'Which finding, if true, would most directly support Price’s hypothesis?',
        choices: [
          'Chemical signatures in the animals’ teeth show that many were raised far from the site, and the pigs’ ages at death show they were killed in midwinter.',
          'The site contains the remains of several large hearths, along with many animal bones, that appear to have been used for cooking meat.',
          'Cattle and pigs were among the most commonly kept animals in Neolithic Britain, and both were often raised near settlements.',
          'Many pieces of pottery found at the site are decorated with carefully cut patterns of grooves, spirals, and small dots.',
        ],
        correct: 0,
        explanation: `Price's hypothesis has three parts: feasting, at midwinter, with people and animals coming from far away. Chemical signatures showing animals "raised far from the site" support distant origins, and pigs killed "in midwinter" support the timing. Together they support the hypothesis most directly.\n\nLarge cooking hearths fit feasting but say nothing about midwinter or distant travel, so they support only part of the hypothesis. How common cattle and pigs were in Britain does not show where these animals came from. Pottery decoration is unrelated.`,
        hint: 'The hypothesis has several parts. Which finding addresses the most specific ones?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Cooking hearths fit feasting, but they show nothing about midwinter or about people coming from far away.',
          },
          2: {
            type: 'TRAP',
            why: 'Knowing these animals were common does not show these particular animals were brought from far away.',
          },
          3: {
            type: 'TRAP',
            why: 'Pottery decoration has nothing to do with feasts, the season, or where people came from.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        passage: `Studies have found that people who regularly play fast-paced action video games are better than non-players at tracking several moving objects at once. Psychologist Tariq Al-Mansour claims that playing action games causes this improvement.`,
        stem: 'Which finding, if true, would most directly weaken Al-Mansour’s claim?',
        choices: [
          'Experienced action-game players scored higher than non-players on several different tests that required tracking moving objects across a screen.',
          'When people with no gaming experience were randomly assigned to play either action games or puzzle games for ten hours, both groups improved equally at tracking.',
          'Many popular action games require players to keep track of several moving targets on the screen at once while also avoiding obstacles.',
          'Players of action games said they enjoyed the tracking tests more than non-players did and were more eager to take them again.',
        ],
        correct: 1,
        explanation: `Al-Mansour claims action games cause the improvement. Earlier studies only compared players with non-players, so people already good at tracking might simply choose action games. In a random-assignment experiment, if action-game players improved no more than puzzle-game players, action games did not cause a special improvement. That finding weakens the claim.\n\nPlayers outscoring non-players is the original correlation and does not weaken the claim. That action games demand tracking makes the claim more plausible, if anything. Enjoyment of the tests is unrelated to what caused the skill.`,
        hint: 'Comparing players with non-players cannot settle cause. What kind of study could?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This restates the pattern the claim is built on. It fits the claim rather than weakening it.',
          },
          2: {
            type: 'MISREAD',
            why: 'If games demand tracking, it is easier to believe they train it. This leans toward supporting the claim.',
          },
          3: {
            type: 'TRAP',
            why: 'Enjoying the tests says nothing about whether the games caused better tracking.',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'MEDIUM',
        passage: `In an original novel, the narrator returns to Saltmarsh, a fishing town on the coast of Maine. The narrator portrays the town as having declined since its fish cannery closed.`,
        stem: 'Which quotation from the novel most effectively illustrates the narrator’s portrayal?',
        choices: [
          '“Saltmarsh sat at the mouth of the river, where the fog came in thick and gray each morning and lifted by noon, as it had for centuries.”',
          '“The cannery had been founded in 1898 by two brothers from Norway who had fished these waters for years.”',
          '“Children still raced their bicycles down Front Street on summer evenings, shouting to one another as the streetlights flickered on.”',
          '“Where the cannery whistle once sent three hundred workers home at dusk, the long sheds stood dark, and grass grew through the loading dock.”',
        ],
        correct: 3,
        explanation: `To show decline since the cannery closed, a quotation must contrast the busy past with an emptier present. "Where the cannery whistle once sent three hundred workers home at dusk, the long sheds stood dark, and grass grew through the loading dock" does exactly that.\n\nThe fog describes the setting, not a change. The founding of the cannery is history without any decline. Children still racing bicycles suggests that some things have stayed lively, which works against the portrayal.`,
        hint: 'Decline means a change from better to worse. Which quotation shows both the before and the after?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Fog is part of the setting and shows no change in the town. It does not show decline.',
          },
          1: {
            type: 'TRAP',
            why: 'This is the cannery’s origin story. It shows the town’s past but not its decline.',
          },
          2: {
            type: 'TRAP',
            why: 'Lively children suggest part of the town is unchanged, which pulls against the idea of decline.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'HARD',
        passage: `In many cities, European robins sing at night, something they rarely do in the countryside. Urban areas are both brighter and noisier than rural areas, so either factor could be responsible. Ecologist Clara Brennan hypothesizes that artificial light, rather than daytime noise, is the main reason urban robins sing at night. She recorded robins at sites in one city that differed in their levels of light and noise.`,
        stem: 'Which finding from Brennan’s study, if true, would most directly support her hypothesis?',
        choices: [
          'Robins at noisy, brightly lit sites in the city center sang at night far more often than robins at quiet, dark sites on the edge of the city.',
          'Robins at quiet but brightly lit sites sang at night about as often as robins at noisy, brightly lit sites, while robins at noisy but dark sites rarely did.',
          'Robins that sang at night also sang at dawn and at dusk, the same times of day when robins in the countryside do most of their singing.',
          'Daytime noise levels at the noisiest sites in the city were far higher than nighttime noise levels at those same sites, especially during rush hour.',
        ],
        correct: 1,
        explanation: `To favor light over noise, Brennan needs sites where the two factors are separated. If robins at quiet but bright sites sang at night as often as those at noisy, bright sites, noise added nothing; and if robins at noisy but dark sites rarely sang at night, noise alone was not enough. That finding points to light.\n\n"Robins at noisy, brightly lit sites... sang at night far more often than robins at quiet, dark sites" is the trap: the sites differ in both light and noise, so the result cannot say which one matters. Louder days than nights would, if anything, give robins a reason to shift their singing to quiet nights, which fits the noise explanation. Singing at dawn and dusk is unrelated to the cause of night singing.`,
        hint: 'Light and noise usually come together in cities. Which finding pulls them apart?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'These sites differ in both light and noise, so you cannot tell which factor caused the night singing.',
          },
          2: {
            type: 'TRAP',
            why: 'Singing at other times of day says nothing about whether light or noise causes night singing.',
          },
          3: {
            type: 'MISREAD',
            why: 'Noisy days could push robins to sing at quieter night hours, which fits the noise idea, not Brennan’s.',
          },
        },
      },
      {
        id: 'q309',
        difficulty: 'HARD',
        passage: `In an original novel, Mrs. Achterberg is a piano teacher in Amsterdam who is known for her severe manner. The narrator suggests that Mrs. Achterberg's strictness with her students conceals a deep affection for them.`,
        stem: 'Which quotation from the novel most effectively illustrates the narrator’s suggestion?',
        choices: [
          '“Her students practiced scales for a full hour before they were permitted to touch a real piece of music, and she checked their posture with a ruler.”',
          '“Parents admired her results, for year after year her students won more competitions and prizes than the students of any other teacher in the city.”',
          '“She rapped the piano lid at every wrong note and never said ‘good’; yet in her desk drawer she kept a program from every recital her students had ever played.”',
          '“She had trained at the conservatory in Utrecht as a young woman, had once performed for the queen, and still practiced for two hours every morning.”',
        ],
        correct: 2,
        explanation: `The suggestion has two parts: a strict surface and hidden affection. "She rapped the piano lid at every wrong note and never said 'good'; yet in her desk drawer she kept a program from every recital her students had ever played" shows both: harsh behavior in lessons, and a private collection of keepsakes from her students' recitals.\n\nThe hour of scales shows strictness only. Her students' competition record shows her effectiveness, not her feelings. Her training and royal performance are background about her own career.`,
        hint: 'The suggestion has a surface and something underneath. Which quotation shows both?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This shows her strictness, but nothing here reveals affection. It covers only half the suggestion.',
          },
          1: {
            type: 'TRAP',
            why: 'Winning competitions shows her teaching works, not that she cares deeply for her students.',
          },
          3: {
            type: 'TRAP',
            why: 'This is about her own training and career. It says nothing about her feelings toward her students.',
          },
        },
      },
      {
        id: 'q310',
        difficulty: 'HARD',
        passage: `Norse settlers farmed in southern Greenland for more than four centuries before abandoning their settlements in the 1400s. Historians long attributed the abandonment mainly to a cooling climate that made farming impossible. Archaeologist Sigrid Holm argues instead that the main cause was a collapse in European demand for walrus ivory, the settlers' most valuable export, which had paid for the iron, timber, and grain they could not produce themselves.`,
        stem: 'Which finding, if true, would most directly support Holm’s argument?',
        choices: [
          'Carved objects made from Greenland walrus ivory have been found in churches and royal treasuries across medieval Europe, from Norway to France.',
          'The settlements were abandoned soon after ivory prices in Europe fell sharply, while lake sediments show local temperatures had not yet dropped much.',
          'Animal bones from the settlements show that, over time, the settlers ate more seal meat and less beef from the cattle they raised on their own farms.',
          'Records of ice cores show that temperatures across Greenland fell steadily during the 1300s and 1400s.',
        ],
        correct: 1,
        explanation: `Holm's argument favors the ivory trade over climate. The finding that the settlements were abandoned "soon after ivory prices in Europe fell sharply" while temperatures "had not yet dropped much" ties the timing to the ivory collapse and weakens the rival explanation at the same moment.\n\nIvory found across Europe shows the trade existed, not that its collapse ended the settlements. Eating more seals and less beef suggests farming was getting harder, which fits the climate explanation. Steadily falling temperatures also support the climate explanation, not Holm's.`,
        hint: 'Holm’s argument competes with a climate explanation. Which finding supports her cause and also undercuts the other?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This shows the ivory trade existed, but not that its collapse caused the settlers to leave.',
          },
          2: {
            type: 'MISREAD',
            why: 'Less beef suggests farming became harder, which fits the cooling-climate explanation Holm rejects.',
          },
          3: {
            type: 'MISREAD',
            why: 'Falling temperatures support the older climate explanation, not Holm’s argument about ivory.',
          },
        },
      },
    ],
    'command-of-evidence-quantitative': [
      {
        id: 'q301',
        difficulty: 'EASY',
        passage: `| Exhibit | Average time visitors spent (minutes) |\n| Dinosaurs | 24 |\n| Gems and Minerals | 11 |\n| Ocean Life | 17 |\n| Space | 19 |\n\nStaff at a natural history museum timed how long visitors spent at each of four exhibits. A museum educator noted that visitors spent more time, on average, at the dinosaur exhibit than at any of the other exhibits.`,
        stem: 'Which choice most effectively uses data from the table to support the educator’s statement?',
        choices: [
          'Visitors spent an average of 24 minutes at the dinosaur exhibit, longer than at any of the other three exhibits.',
          'Visitors spent longer at the space exhibit (19 minutes) than at the ocean life exhibit (17 minutes).',
          'Visitors spent an average of only 11 minutes at the gems and minerals exhibit, the least of the four.',
          'Visitors spent 24 minutes at the dinosaur exhibit and 26 minutes at the space exhibit, on average.',
        ],
        correct: 0,
        explanation: `The statement compares the dinosaur exhibit with all the others. At 24 minutes, it beat space (19), ocean life (17), and gems and minerals (11), so "Visitors spent an average of 24 minutes at the dinosaur exhibit, longer than at any of the other three exhibits" supports it.\n\nThe space-versus-ocean comparison and the gems figure are accurate but leave out the dinosaur exhibit. The last choice misreads the table: the space exhibit averaged 19 minutes, not 26, and if it had been 26 minutes, the statement would be false.`,
        hint: 'The statement is about the dinosaur exhibit compared with every other exhibit.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Accurate, but it compares two other exhibits and leaves out the dinosaur exhibit entirely.',
          },
          2: {
            type: 'TRAP',
            why: 'Knowing which exhibit was least popular does not show which one was most popular.',
          },
          3: {
            type: 'MISREAD',
            why: 'The space exhibit averaged 19 minutes, not 26. If it were 26, this would contradict the statement.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        passage: `On June 21, the Northern Hemisphere has its longest day of the year. A geography student compared the hours of daylight on that date in four cities at different latitudes (distances north or south of the equator). She concluded that on June 21, the farther north a city is, the more hours of daylight it has.`,
        stem: 'Which choice most effectively uses data from the graph to support the student’s conclusion?',
        figure: {
          file: 'command-of-evidence-quantitative-q302.svg',
          alt: 'Bar graph of hours of daylight on June 21: Nairobi (latitude 1°S), 12.1; Rome (42°N), 15.2; Edinburgh (56°N), 17.6; Oslo (60°N), 18.8.',
        },
        choices: [
          'Rome, at a latitude of 42°N, had 15.2 hours of daylight on June 21, according to the graph.',
          'Nairobi, near the equator, had about 12 hours of daylight on June 21, roughly half of the 24-hour day.',
          'Daylight increased with each city farther north: 12.1 hours in Nairobi, 15.2 in Rome, 17.6 in Edinburgh, and 18.8 in Oslo.',
          'Oslo, the northernmost city shown, had less daylight on June 21 than Edinburgh, which is farther south.',
        ],
        correct: 2,
        explanation: `The conclusion describes a pattern across all four cities: the farther north, the more daylight. Listing the cities from south to north shows daylight rising every time (12.1, 15.2, 17.6, 18.8), so "Daylight increased with each city farther north..." supports it.\n\nRome's value and Nairobi's value are single data points and cannot show a pattern. "Oslo... had less daylight... than Edinburgh" misreads the graph: Oslo had 18.8 hours and Edinburgh 17.6.`,
        hint: 'A pattern across latitudes needs values from several cities in order.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'One city’s value cannot show how daylight changes with latitude. You need a comparison.',
          },
          1: {
            type: 'TRAP',
            why: 'True, but it describes only Nairobi. It does not compare cities at different latitudes.',
          },
          3: {
            type: 'MISREAD',
            why: 'Oslo had 18.8 hours and Edinburgh 17.6, so Oslo had more. Recheck the bars.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        passage: `| Elevation (meters) | Average air pressure (kilopascals) | Boiling point of water (°C) |\n| 0 | 101.3 | 100.0 |\n| 1,000 | 89.9 | 96.7 |\n| 2,000 | 79.5 | 93.4 |\n| 3,000 | 70.1 | 90.0 |\n\nCooks in mountain towns often find that pasta and beans take longer to cook than recipes say. A student explains that at higher elevations, water boils at a lower temperature, so food in boiling water cooks at a lower temperature and therefore more slowly.`,
        stem: 'Which choice most effectively uses data from the table to support the first part of the student’s explanation?',
        choices: [
          'Average air pressure fell from 101.3 kilopascals at sea level to 70.1 kilopascals at 3,000 meters.',
          'The boiling point of water fell from 100.0°C at sea level to 90.0°C at an elevation of 3,000 meters.',
          'At an elevation of 2,000 meters, average air pressure was 79.5 kilopascals.',
          'At an elevation of 2,000 meters, water boiled at 96.7°C, about 3 degrees lower than at sea level.',
        ],
        correct: 1,
        explanation: `The first part of the explanation is that water boils at a lower temperature at higher elevations. The boiling point fell from 100.0°C at 0 meters to 90.0°C at 3,000 meters, so "The boiling point of water fell from 100.0°C at sea level to 90.0°C at an elevation of 3,000 meters" supports it.\n\nThe air pressure statements are accurate, and pressure helps explain why boiling points change, but they do not mention boiling points, which is what the student's claim is about. The last choice reads the wrong row: 96.7°C is the boiling point at 1,000 meters, not 2,000.`,
        hint: 'The student’s first claim is about boiling temperature. Which column do you need?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Pressure is the reason boiling points change, but this choice never mentions boiling points, which the claim is about.',
          },
          2: {
            type: 'TRAP',
            why: 'A single pressure value says nothing about boiling temperature or how it changes with elevation.',
          },
          3: {
            type: 'MISREAD',
            why: '96.7°C is the boiling point at 1,000 meters. At 2,000 meters it is 93.4°C. You read the wrong row.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        passage: `During the late nineteenth and early twentieth centuries, the length of the typical workweek in factories fell in many industrialized countries. Labor historian Ewa Nowak studied records for full-time factory workers in one country. She argues that the decline in weekly working hours sped up after 1910.`,
        stem: 'Which choice most effectively uses data from the graph to support Nowak’s argument?',
        figure: {
          file: 'command-of-evidence-quantitative-q304.svg',
          alt: 'Line graph of average weekly hours of full-time factory workers: 1870, 64; 1880, 62; 1890, 60; 1900, 58; 1910, 55; 1920, 49; 1930, 45.',
        },
        choices: [
          'Average weekly hours fell in every decade shown on the graph, from 64 hours in 1870 to 55 in 1910 and 45 in 1930.',
          'In 1930, full-time factory workers worked an average of 45 hours per week, the lowest value shown.',
          'Average weekly hours fell more from 1900 to 1910 than they did from 1910 to 1920, a sign that the decline slowed after 1910.',
          'Weekly hours fell by 9 hours in the four decades from 1870 to 1910 but by 10 hours in the two decades from 1910 to 1930.',
        ],
        correct: 3,
        explanation: `"Sped up" means hours fell faster after 1910 than before. From 1870 to 1910, hours fell from 64 to 55, a drop of 9 hours over four decades. From 1910 to 1930, they fell from 55 to 45, a drop of 10 hours in only two decades. "Weekly hours fell by 9 hours in the four decades from 1870 to 1910 but by 10 hours in the two decades from 1910 to 1930" shows the faster pace.\n\nA decline in every decade would also be true of a steady decline, so it does not show speeding up. The 1930 figure is a single value. Hours fell by 3 from 1900 to 1910 and by 6 from 1910 to 1920, so the third choice is false.`,
        hint: 'Compare how fast hours fell before 1910 with how fast they fell after.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'True, but a steady decline would also fall every decade. This does not show the decline speeding up.',
          },
          1: {
            type: 'TRAP',
            why: 'A single value shows where hours ended up, not whether the decline sped up.',
          },
          2: {
            type: 'CALCULATION',
            why: 'Hours fell 3 from 1900 to 1910 (58 to 55) and 6 from 1910 to 1920 (55 to 49). This statement is false.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        passage: `| Genre | Submissions received | Submissions accepted |\n| Poetry | 1,200 | 36 |\n| Short fiction | 800 | 40 |\n| Essays | 300 | 27 |\n| Drama | 100 | 2 |\n\nThe editors of a literary magazine reviewed a year of submissions. In a note to writers, editor Lucía Ferraro said that a submitted essay had a better chance of being accepted than a submission in any other genre.`,
        stem: 'Which choice most effectively uses data from the table to support Ferraro’s statement?',
        choices: [
          'Essays had an acceptance rate of 9 percent (27 of 300), higher than poetry (3 percent), short fiction (5 percent), or drama (2 percent).',
          'More short fiction submissions were accepted (40) than submissions in any other genre, including essays (27) and poetry (36).',
          'The magazine received more poetry submissions (1,200) than submissions in any other genre, including essays.',
          'Drama had the lowest acceptance rate of the four genres, with only 2 of its 100 submissions accepted, or 2 percent.',
        ],
        correct: 0,
        explanation: `"A better chance of being accepted" is about acceptance rates. Essays: 27 ÷ 300 = 9 percent. Poetry: 36 ÷ 1,200 = 3 percent. Short fiction: 40 ÷ 800 = 5 percent. Drama: 2 ÷ 100 = 2 percent. "Essays had an acceptance rate of 9 percent (27 of 300), higher than poetry..., short fiction..., or drama..." supports the statement.\n\n"More short fiction submissions were accepted (40)..." is the raw-count trap: short fiction had more acceptances because it had far more submissions, but a lower rate. The number of poetry submissions says nothing about the odds of acceptance. Drama's low rate is accurate but does not show that essays had the best odds.`,
        hint: '"Chance" means a rate. Each genre received a different number of submissions.',
        traps: {
          1: {
            type: 'METHOD',
            why: 'Short fiction had more acceptances because it had more submissions. Its rate, 5 percent, is lower than essays’ 9 percent.',
          },
          2: {
            type: 'TRAP',
            why: 'How many submissions arrived says nothing about the chance that any one of them was accepted.',
          },
          3: {
            type: 'TRAP',
            why: 'Accurate, but showing the worst genre does not show that essays were the best.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        passage: `Many fruit trees depend on bees to carry pollen between flowers. Agricultural scientist Haruto Mori measured the average yield of four kinds of fruit trees in orchards with and without beehives nearby. Mori argues that while beehives raised yields for every kind of tree he studied, pear trees benefited far less than the others.`,
        stem: 'Which choice most effectively uses data from the graph to support Mori’s argument about pear trees?',
        figure: {
          file: 'command-of-evidence-quantitative-q306.svg',
          alt: 'Bar graph of average fruit yield per tree in kilograms. No hives nearby: apple 40, cherry 22, pear 30, plum 35. Hives nearby: apple 62, cherry 45, pear 33, plum 51.',
        },
        choices: [
          'Every kind of fruit tree had a higher average yield in orchards with beehives nearby than in orchards without them.',
          'Cherry yield more than doubled with beehives nearby, rising from 22 kilograms to 45 kilograms per tree.',
          'Pear yield rose by only 3 kilograms with hives, from 30 to 33, while each other fruit rose by at least 16 kilograms.',
          'Without beehives nearby, pear trees had the lowest average yield of the four kinds of fruit trees.',
        ],
        correct: 2,
        explanation: `The argument is about pear trees gaining much less than the others. Increases with hives: apple 62 − 40 = 22, cherry 45 − 22 = 23, pear 33 − 30 = 3, plum 51 − 35 = 16. "Pear yield rose by only 3 kilograms with hives, from 30 to 33, while each other fruit rose by at least 16 kilograms" shows exactly that.\n\nEvery fruit rising supports the first part of the argument but says nothing about pears gaining less. Cherry's doubling is accurate but about a different fruit. "Without beehives nearby, pear trees had the lowest average yield" misreads the graph: cherry had the lowest yield (22 kilograms).`,
        hint: 'Find the increase for each fruit, then compare pear with the rest.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'True, and it fits the first part of the argument, but it says nothing about pear trees gaining less.',
          },
          1: {
            type: 'TRAP',
            why: 'Accurate, but it is about cherries. The argument is specifically about pear trees.',
          },
          3: {
            type: 'MISREAD',
            why: 'Without hives, cherry had the lowest yield (22 kg), not pear (30 kg). Recheck the bars.',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'MEDIUM',
        passage: `| Dining hall | Tray policy | Food wasted per student per day (grams) |\n| North Hall | Trays provided | 120 |\n| South Hall | Trays removed | 85 |\n| East Hall | Trays provided | 131 |\n| West Hall | Trays removed | 79 |\n\nSome universities have removed trays from their dining halls, reasoning that students who must carry plates by hand take less food. Sustainability researcher Folake Adeyemi measured food waste at four dining halls at one university and concluded that removing trays reduces food waste.`,
        stem: 'Which choice most effectively uses data from the table to support Adeyemi’s conclusion?',
        choices: [
          'Both dining halls without trays wasted less food per student (85 and 79 grams) than either hall with trays (120 and 131 grams).',
          'East Hall, which provided trays, wasted more food per student (131 grams) than any of the other three dining halls did.',
          'West Hall wasted 6 fewer grams of food per student per day than South Hall did, although both had removed trays.',
          'North Hall, which provided trays, wasted less food per student than South Hall, which had removed them.',
        ],
        correct: 0,
        explanation: `To support the conclusion, you need to compare halls with and without trays. Both trayless halls (85 and 79 grams) wasted less than both halls with trays (120 and 131 grams), so "Both dining halls without trays wasted less food per student..." supports it.\n\nEast Hall's high figure is a single value without a comparison to trayless halls. Comparing West Hall with South Hall compares two halls with the same policy, so it cannot show an effect of trays. "North Hall... wasted less food per student than South Hall" misreads the table: 120 grams is more than 85 grams.`,
        hint: 'The conclusion compares two policies. Which choice compares halls with different policies?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'This describes one hall with trays but does not compare it with the halls without trays.',
          },
          2: {
            type: 'METHOD',
            why: 'Both halls removed trays, so the difference between them cannot show what removing trays does.',
          },
          3: {
            type: 'MISREAD',
            why: 'North Hall wasted 120 grams and South Hall 85, so North Hall wasted more. Recheck the table.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'HARD',
        passage: `Urban geographer Samuel Mensah compared the growth of two cities between 1960 and 2020. He argues that although City B added more residents than City A did over the period, City A grew much faster relative to its starting size.`,
        stem: 'Which choice most effectively uses data from the graph to support Mensah’s argument?',
        figure: {
          file: 'command-of-evidence-quantitative-q308.svg',
          alt: 'Line graph of population in thousands. City A: 1960, 100; 1980, 180; 2000, 320; 2020, 500. City B: 1960, 400; 1980, 560; 2000, 730; 2020, 900.',
        },
        choices: [
          'City B had a larger population than City A in every year shown, from 400 thousand versus 100 thousand in 1960 to 900 thousand versus 500 thousand in 2020.',
          'City B gained 500 thousand residents to City A’s 400 thousand, but City A’s population grew fivefold while City B’s grew to just 2.25 times its size.',
          'City A gained more residents than City B did between 1960 and 2020, since its population grew fivefold.',
          'City A’s population grew by 400 thousand residents between 1960 and 2020, from 100 thousand to 500 thousand.',
        ],
        correct: 1,
        explanation: `Mensah's argument has two parts. City B added more residents: 900 − 400 = 500 thousand, versus 500 − 100 = 400 thousand for City A. City A grew faster relative to its size: 500 ÷ 100 = 5 times, versus 900 ÷ 400 = 2.25 times for City B. Only "City B gained 500 thousand residents to City A's 400 thousand, but City A's population grew fivefold while City B's grew to just 2.25 times its size" supports both parts.\n\n"City A gained more residents than City B did" confuses relative growth with absolute growth and is false (400 thousand versus 500 thousand). City B being larger every year does not address growth. City A's gain of 400 thousand is accurate but gives only one city's absolute change.`,
        hint: 'One part of the argument is about how many people were added; the other is about growth relative to the starting size.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Being larger is not the same as growing more. This says nothing about either kind of growth.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Growing fivefold is relative growth. In absolute terms City A added 400 thousand and City B 500 thousand.',
          },
          3: {
            type: 'TRAP',
            why: 'Accurate, but it gives one city’s absolute gain with no comparison, so it supports neither part fully.',
          },
        },
      },
      {
        id: 'q309',
        difficulty: 'HARD',
        passage: `| Grade | Average score, previous method | Average score, new method |\n| 6 | 71 | 78 |\n| 7 | 68 | 74 |\n| 8 | 75 | 73 |\n| 9 | 70 | 77 |\n\nA school district tried a new method of teaching mathematics in grades 6 through 9 and compared students' scores on a year-end test with scores from the previous year. District researchers had hypothesized that the new method would raise average scores in every grade. The data, however, do not fully support that hypothesis: for example, ______`,
        stem: 'Which choice most effectively uses data from the table to complete the example?',
        choices: [
          'across all four grades, the average score under the new method (75.5) was higher than under the previous method (71).',
          'the smallest gain under the new method was in grade 7, where scores rose by 6 points, from 68 to 74.',
          'eighth graders had the highest average score under the previous method, 75, of any grade in the table.',
          'eighth graders taught with the new method averaged 73, two points lower than eighth graders under the previous method (75).',
        ],
        correct: 3,
        explanation: `The hypothesis predicts higher scores in every grade, so a counterexample is any grade where scores did not rise. Grade 8 fell from 75 to 73, so "eighth graders taught with the new method averaged 73, two points lower than eighth graders under the previous method (75)" completes the example.\n\nThe overall averages are accurate (75.5 versus 71) but support the method rather than showing a failure, and an overall gain can hide a grade that declined. "The smallest gain... was in grade 7" is false, because grade 8 had no gain at all. Grade 8's high score under the previous method is accurate but does not compare the two methods.`,
        hint: 'The hypothesis says "every grade." You need one grade where it fails.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Accurate, but an overall gain supports the method. The blank needs a grade where scores did not rise.',
          },
          1: {
            type: 'MISREAD',
            why: 'Grade 8 scores fell from 75 to 73, so grade 7 did not have the smallest change. Check every row.',
          },
          2: {
            type: 'TRAP',
            why: 'This uses only the previous-method column, so it does not compare the two methods at all.',
          },
        },
      },
      {
        id: 'q310',
        difficulty: 'HARD',
        passage: `Media researcher Ines Carvalho surveyed adults in two age groups about which news sources they trust. She argues that older respondents placed more trust in traditional news sources than younger respondents did, but that the pattern reversed for social media.`,
        stem: 'Which choice most effectively uses data from the graph to support Carvalho’s argument?',
        figure: {
          file: 'command-of-evidence-quantitative-q310.svg',
          alt: 'Bar graph of percent of respondents who trust each news source. Ages 18 to 34: newspapers 38, television 41, social media 35. Ages 55 and older: newspapers 62, television 58, social media 12.',
        },
        choices: [
          'Older respondents trusted newspapers (62 vs. 38 percent) and television (58 vs. 41 percent) more than younger ones did, but social media less (12 vs. 35 percent).',
          'Respondents aged 55 and older trusted newspapers (62 percent) and television (58 percent) more than respondents aged 18 to 34 did (38 and 41 percent).',
          'Respondents aged 18 to 34 trusted television (41 percent) more than they trusted any of the other news sources shown.',
          'Respondents aged 18 to 34 trusted social media less than respondents aged 55 and older did, 12 percent versus 35 percent, a gap of 23 points.',
        ],
        correct: 0,
        explanation: `Carvalho's argument has two parts: older respondents trusted traditional sources more, and the pattern reversed for social media. Older respondents led on newspapers (62 versus 38 percent) and television (58 versus 41 percent), but trailed on social media (12 versus 35 percent). Only the first choice includes both parts.\n\n"Respondents aged 55 and older trusted newspapers... and television... more" is the half-answer trap: it leaves out the reversal for social media. Younger respondents' trust in television is accurate but does not compare age groups. The last choice swaps the values: younger respondents' trust in social media was 35 percent, and older respondents' was 12 percent.`,
        hint: 'The argument has two parts. Make sure the choice covers the traditional sources and the reversal.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Accurate, but it covers only the first part. Without social media, it does not show the reversal.',
          },
          2: {
            type: 'TRAP',
            why: 'This compares sources within one age group. The argument compares the two age groups.',
          },
          3: {
            type: 'MISREAD',
            why: 'Younger respondents had 35 percent trust in social media and older ones 12 percent. The values are swapped.',
          },
        },
      },
    ],
    inferences: [
      {
        id: 'q301',
        difficulty: 'EASY',
        passage: `Unlike most substances, water is densest not when it is coldest but at about 4°C. In winter, as a lake's surface cools, water at about 4°C sinks to the bottom, while colder water, and eventually ice, stays at the top. Because the ice forms a lid on the lake, it also slows the loss of heat from the water beneath it. As a result, in a deep lake during winter, ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'the lake freezes solid, starting from the bottom and moving upward.',
          'the warmest water in the lake is found just beneath the layer of ice.',
          'ice sinks to the bottom of the lake as soon as it forms.',
          'water near the bottom stays above freezing, so fish can survive there.',
        ],
        correct: 3,
        explanation: `Water at about 4°C sinks to the bottom, colder water and ice stay at the top, and the ice slows heat loss. So the bottom of a deep lake stays around 4°C, above freezing, which means "water near the bottom stays above freezing, so fish can survive there."\n\nThe text says ice stays at the top, which rules out freezing from the bottom and sinking ice. The water just beneath the ice is the coldest, not the warmest, since the 4°C water sinks below it.`,
        hint: 'Where does the 4°C water end up, and where does the ice stay?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The text says ice stays at the top and the warmer 4°C water sinks. The bottom does not freeze first.',
          },
          1: {
            type: 'MISREAD',
            why: 'The 4°C water sinks, so the water just beneath the ice is the coldest, not the warmest.',
          },
          2: {
            type: 'MISREAD',
            why: 'The text says ice stays at the top and forms a lid. It does not sink.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        passage: `A bakery in Oaxaca, Mexico, began writing the time that each fresh batch of bread would come out of the oven on a chalkboard by its door. Within a few weeks, the owners noticed that lines formed just after each posted time, while sales in the hours between batches dropped. Total daily sales stayed about the same. These observations suggest that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'many customers preferred to buy bread as soon as possible after it was baked.',
          'customers bought much less bread overall once the chalkboard was posted.',
          'the bakery began making fewer batches of bread each day than before.',
          'most customers preferred bread that had cooled for several hours.',
        ],
        correct: 0,
        explanation: `Once customers knew when fresh bread would appear, they shifted their visits to just after those times, while total sales stayed the same. They were timing their purchases for freshness: "many customers preferred to buy bread as soon as possible after it was baked."\n\nTotal sales stayed about the same, so customers did not buy much less bread. Nothing suggests the bakery changed how many batches it made. Customers lining up right after baking is the opposite of preferring bread that has cooled for hours.`,
        hint: 'Customers changed when they came, not how much they bought. Why would they time their visits?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'The text says total daily sales stayed about the same. Customers shifted their timing, not the amount.',
          },
          2: {
            type: 'TRAP',
            why: 'The text never says the bakery changed how many batches it made.',
          },
          3: {
            type: 'TRAP',
            why: 'Customers lined up right after bread came out of the oven, which is the opposite of this preference.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        passage: `In wild wheat, ripe seeds break off the stalk and fall to the ground on their own, scattering so the plant can reseed itself. In domesticated wheat, a genetic change keeps ripe seeds attached to the stalk until people harvest them. Wild plants with that change rarely survive for long, because their seeds cannot scatter. At an ancient site in the Middle East, archaeologists found that the earliest wheat remains were mostly the shattering type, but over several centuries, non-shattering stalks became the majority. This change most likely indicates that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'the people living at the site stopped eating wheat during those centuries.',
          'wild wheat around the site gradually developed larger seeds without human involvement.',
          'people at the site were harvesting and replanting wheat over many generations.',
          'non-shattering wheat spreads its seeds more effectively than shattering wheat.',
        ],
        correct: 2,
        explanation: `Non-shattering plants "rarely survive for long" in the wild, because their seeds cannot scatter. For them to become the majority, something else had to gather and replant their seeds: people. So the change indicates that "people at the site were harvesting and replanting wheat over many generations."\n\nNon-shattering wheat spreads its seeds worse, not better, which is why it needs people. A change that the wild would not favor points to human involvement, and the text does not discuss seed size. Wheat becoming more domesticated suggests people relied on it more, not less.`,
        hint: 'Non-shattering wheat cannot reseed itself. What would let it become common anyway?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The shift toward domesticated wheat suggests people relied on it more, not that they stopped eating it.',
          },
          1: {
            type: 'TRAP',
            why: 'The text is about shattering, not seed size, and non-shattering wheat rarely survives without people.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The text says non-shattering seeds cannot scatter. This reverses the trait’s effect.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        passage: `The city of Puerto Claro used to charge each household a flat monthly fee for water, no matter how much it used. In 2021, the city switched to charging households for each liter they used. Over the next year, average household water use fell by 18 percent. The largest drops came in the summer months, when many residents had previously watered their lawns and gardens heavily, while use in the winter months fell only slightly. This pattern suggests that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'residents cut back mainly on the water they used for drinking and cooking.',
          'much of the reduction came from outdoor uses such as watering lawns and gardens.',
          'the new pricing system had no effect at all on household water use in winter.',
          'the population of Puerto Claro fell by about 18 percent after 2021.',
        ],
        correct: 1,
        explanation: `The biggest drops came in summer, when residents "had previously watered their lawns and gardens heavily," while winter use fell only slightly. That points to outdoor watering as the main source of savings: "much of the reduction came from outdoor uses such as watering lawns and gardens."\n\nIf drinking and cooking had driven the change, use would have fallen year-round rather than mostly in summer. Winter use "fell only slightly," which is not "no effect at all." The text gives no information about population.`,
        hint: 'When did use fall the most, and what were residents doing with water at that time of year?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Drinking and cooking happen year-round, but the drop was concentrated in summer. That points elsewhere.',
          },
          2: {
            type: 'MISREAD',
            why: 'Winter use fell only slightly, which is still a drop. "No effect at all" overstates the text.',
          },
          3: {
            type: 'TRAP',
            why: 'The text says nothing about population. The 18 percent is a drop in water use per household.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        passage: `Monarch butterflies store toxins from the milkweed plants they eat as caterpillars, which makes them taste bad to birds. Viceroy butterflies look strikingly similar to monarchs. For decades, biologists assumed that viceroys were good to eat and simply benefited from being mistaken for monarchs. When researchers offered both species to birds, however, they found that viceroys tasted just as unpleasant to the birds as monarchs did. This finding suggests that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'viceroy caterpillars must feed on milkweed plants and store its toxins, just as monarch caterpillars do.',
          'birds can easily tell monarchs and viceroys apart by their appearance.',
          'monarchs gain no benefit at all from looking like another butterfly species, since only viceroys are protected.',
          'both species may benefit from their resemblance, since a bird that learns to avoid one may avoid the other.',
        ],
        correct: 3,
        explanation: `The old view was that only viceroys benefited from the resemblance. But if both species taste bad, a bird that has a bad experience with either one learns to avoid the shared appearance, which protects both. So "both species may benefit from their resemblance, since a bird that learns to avoid one may avoid the other."\n\nThe text does not say where viceroys get their bad taste, so assuming they eat milkweed goes beyond it. The species look "strikingly similar," so birds are unlikely to tell them apart easily. The new finding suggests that monarchs, too, may benefit, the opposite of gaining nothing.`,
        hint: 'If both butterflies taste bad, what does a bird learn from eating either one?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The text never explains why viceroys taste bad. Assuming they eat milkweed adds a fact the text does not give.',
          },
          1: {
            type: 'TRAP',
            why: 'The text says the two species look strikingly similar, so nothing suggests birds can easily tell them apart.',
          },
          2: {
            type: 'TRAP',
            why: 'If viceroys also taste bad, their resemblance can help protect monarchs too. This reverses the implication.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        passage: `Large medieval cathedrals often took a century or more to build, and builders sometimes changed styles partway through. In one cathedral in northern France, the windows in the lower walls have rounded tops, while those in the upper walls have pointed tops. In that region, pointed Gothic arches came into fashion only after rounded Romanesque arches had been in use for many years. It is therefore likely that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'the upper walls of the cathedral were built later than the lower walls.',
          'the builders of the lower walls had never seen a pointed arch anywhere.',
          'the cathedral was built from the top down, beginning with the upper walls.',
          'rounded windows let in more light than pointed windows of the same width.',
        ],
        correct: 0,
        explanation: `Pointed arches came into fashion after rounded ones, and the cathedral's lower windows are rounded while its upper windows are pointed. Since buildings rise from the ground up over long periods, the most logical conclusion is that "the upper walls of the cathedral were built later than the lower walls," after the style had changed.\n\nBuilding from the top down reverses both the logic and how buildings are made. The text says pointed arches came into fashion later, not that earlier builders had never seen one, which is far too strong a claim. The text says nothing about light.`,
        hint: 'Which style came first, and where does each style appear in the building?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'A style not being in fashion does not mean no one had ever seen it. "Never... anywhere" is too extreme.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Buildings rise from the bottom up. With the later style on top, the upper walls came later, not first.',
          },
          3: {
            type: 'TRAP',
            why: 'The text never compares how much light different windows let in.',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'MEDIUM',
        passage: `In a study at a large grocery store in Seoul, researchers set up a tasting table for loose-leaf teas. On some days, the table offered 24 different teas; on other days, it offered 6. More shoppers stopped at the table when it displayed 24 teas, but a much smaller share of those shoppers went on to buy any tea than of shoppers who stopped when only 6 were displayed. These results suggest that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'shoppers in Seoul generally prefer loose-leaf tea to tea in bags.',
          'the 6-tea display was set up in a busier part of the store than the 24-tea display.',
          'a large number of options may draw people’s attention while making them less likely to choose.',
          'shoppers who stop at a tasting table nearly always buy something from it.',
        ],
        correct: 2,
        explanation: `The larger display attracted more shoppers, but a smaller share of them bought anything. So many options drew interest yet discouraged choosing: "a large number of options may draw people's attention while making them less likely to choose."\n\nThe text never compares loose-leaf with bagged tea. Fewer shoppers stopped at the 6-tea display, which argues against a busier location, and the text gives no information about placement. Since many shoppers at the 24-tea display did not buy, stopping clearly did not mean nearly always buying.`,
        hint: 'Compare how many people each display attracted with how many of them bought tea.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The study offered only loose-leaf teas. It never compares them with tea bags.',
          },
          1: {
            type: 'TRAP',
            why: 'The text says nothing about location, and fewer shoppers stopped at the 6-tea display, not more.',
          },
          3: {
            type: 'MISREAD',
            why: 'A much smaller share of shoppers at the large display bought anything, so stopping did not mean buying.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'HARD',
        passage: `Scientists have proposed two ways that migratory birds might sense Earth's magnetic field. In one, tiny particles of magnetic iron in the bird's body act like compass needles. In the other, a chemical reaction in the bird's eye, which takes place only when light strikes the eye, responds to the field; weak radio waves can disrupt this reaction. Magnetic particles would not be affected by the color of light or by weak radio waves. In experiments, migratory European robins oriented correctly under blue light but became disoriented under red light, and they also became disoriented when exposed to weak radio noise. These results suggest that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'the robins rely only on magnetic particles in their bodies, which act like compass needles, to sense the field.',
          'the robins rely, at least in part, on the light-dependent chemical reaction to sense the magnetic field.',
          'European robins cannot see red light and therefore cannot migrate at night.',
          'weak radio waves strengthen the robins’ ability to sense Earth’s magnetic field.',
        ],
        correct: 1,
        explanation: `The text gives two tests. Magnetic particles would not be affected by light color or weak radio waves, but the light-dependent reaction would be disrupted by radio waves and depends on light. The robins' orientation changed with light color and failed under radio noise, which matches the chemical reaction. So "the robins rely, at least in part, on the light-dependent chemical reaction to sense the magnetic field."\n\n"rely only on magnetic particles" contradicts both results, since particles would be unaffected. The text says the robins became disoriented under red light, not that they cannot see it, and nothing is said about night migration. Radio noise disoriented the birds, so it weakened their magnetic sense rather than strengthening it.`,
        hint: 'For each mechanism, ask whether it predicts that light color and radio noise would matter.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Magnetic particles would not be affected by light color or radio waves, yet both changed the robins’ behavior.',
          },
          2: {
            type: 'TRAP',
            why: 'Becoming disoriented under red light does not mean the robins cannot see it. The night-migration claim is unsupported.',
          },
          3: {
            type: 'MISREAD',
            why: 'Radio noise made the robins disoriented, so it disrupted their sense rather than strengthening it.',
          },
        },
      },
      {
        id: 'q309',
        difficulty: 'HARD',
        passage: `English verbs that are used very often, such as "go" and "be," tend to keep irregular past-tense forms ("went," "was"), while irregular verbs that are used rarely tend to become regular over time. For example, the old past tense "holp" was replaced by "helped." Linguists explain the pattern by noting that children learn an irregular form only by hearing it many times; rarely heard forms are forgotten and replaced by the regular "-ed" ending. In one isolated farming community, a linguist recorded speakers using "clumb" as the past tense of "climb," a form that has disappeared from most other varieties of English. Residents of the community climb ladders, trees, and silo walls as part of daily farm work. This suggests that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'the frequent use of "climb" in the community may have helped preserve its old irregular past tense there.',
          'speakers in the community do not use the regular "-ed" ending for any of their verbs.',
          '"clumb" is a new form that speakers in the community invented only recently.',
          'using a verb frequently causes its irregular past tense to become regular more quickly.',
        ],
        correct: 0,
        explanation: `According to the text, irregular forms survive when children hear them many times. In this community, "climb" is used constantly in daily farm work, so children would hear "clumb" often. The logical inference is that "the frequent use of 'climb' in the community may have helped preserve its old irregular past tense there."\n\n"using a verb frequently causes its irregular past tense to become regular more quickly" reverses the pattern the text describes. The text calls "clumb" a form that has "disappeared from most other varieties," implying it is old, not new. Nothing suggests the community avoids the regular ending entirely.`,
        hint: 'What does the text say keeps irregular forms alive? Does that condition hold in this community?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Keeping one irregular form does not mean rejecting "-ed" for every verb. This is far too extreme.',
          },
          2: {
            type: 'MISREAD',
            why: 'The form has disappeared from most varieties, so it is old and has survived here, not newly invented.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The text says frequent use keeps irregular forms. Rarely used verbs are the ones that become regular.',
          },
        },
      },
      {
        id: 'q310',
        difficulty: 'HARD',
        passage: `To date paintings made on oak panels, scientists match the pattern of the wood's growth rings to records of known tree-ring patterns. In one Flemish painting, the outermost ring that remains in the panel formed in 1481. Panel makers, however, usually trimmed away the tree's outer sapwood, which in oaks from that region typically contained 10 to 20 rings, and they usually let the cut wood dry for at least two years before using it. It can therefore be concluded that the painting was most likely made ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'in 1481, the year in which the outermost ring that remains in the panel formed.',
          'sometime before 1481, since the panel’s wood must have been cut before its last ring formed.',
          'exactly twenty years after 1481, once the outer sapwood had been trimmed away.',
          'no earlier than the 1490s, and possibly a decade or more later than that.',
        ],
        correct: 3,
        explanation: `Work forward from 1481. At least 10 rings of sapwood were usually trimmed away, so the tree was likely cut no earlier than about 1491 (and possibly as late as about 1501). The wood then usually dried for at least two years, pushing the earliest likely date to about 1493. So the painting was most likely made "no earlier than the 1490s, and possibly a decade or more later than that."\n\n"In 1481" treats the last surviving ring as the date of painting, ignoring the missing sapwood and the drying time. Wood cannot be cut before its own rings formed, so "before 1481" is impossible. "Exactly twenty years after 1481" turns a typical range (10 to 20 rings, at least two years) into a precise date.`,
        hint: 'Add the missing sapwood rings to 1481, then add the drying time.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'The last surviving ring is not the felling date. You ignored the trimmed sapwood and the drying time.',
          },
          1: {
            type: 'CONCEPT',
            why: 'A tree cannot be cut before its own rings form. The painting must come after 1481, not before.',
          },
          2: {
            type: 'CALCULATION',
            why: 'The text gives ranges (10 to 20 rings, at least two years), so no exact date follows. This is too precise.',
          },
        },
      },
    ],
  },
};
