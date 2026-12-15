import type { SatBank } from '../types';

/** Extra information-and-ideas items (part b). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'information-and-ideas',
  items: {
    'central-ideas-details': [
      {
        id: 'q201',
        difficulty: 'EASY',
        passage: `Axolotls, salamanders native to lakes near Mexico City, can regrow lost limbs, parts of their hearts, and even portions of their brains. When an axolotl loses a leg, cells near the wound form a cluster called a blastema, which grows over several weeks into a new, fully working limb. Unlike humans, axolotls rarely form scar tissue at the site of an injury, and researchers think this may be one reason the new tissue can grow back so completely.`,
        stem: 'According to the text, what is one difference between how axolotls and humans heal?',
        choices: [
          'Axolotls heal their injuries more slowly than humans heal theirs.',
          'Axolotls can regrow lost limbs only while they are still young.',
          'Axolotls rarely form scar tissue at an injury, while humans usually do.',
          'Humans form a blastema at a wound, but it does not grow into new tissue.',
        ],
        correct: 2,
        explanation: `The text says, "Unlike humans, axolotls rarely form scar tissue at the site of an injury." That contrast is stated directly in "Axolotls rarely form scar tissue at an injury, while humans usually do."\n\n"Humans form a blastema at a wound..." is tempting because the blastema is a key term, but the text describes blastemas only in axolotls. The text never compares healing speeds, and it never limits regrowth to young axolotls.`,
        hint: 'Find the sentence that begins with a word signaling contrast with humans.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The text never compares how fast axolotls and humans heal. "Several weeks" describes axolotls only.',
          },
          1: {
            type: 'TRAP',
            why: 'Nothing in the text says regrowth depends on age. You added a limit the passage never mentions.',
          },
          3: {
            type: 'MISREAD',
            why: 'The text mentions blastemas only in axolotls. It never says humans form one at a wound.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        passage: `The following text is from an original short story.\n\nMs. Adeyemi had taught at the village school for thirty-one years, and in all that time she had never once raised her voice. When the classroom grew noisy, she simply stopped speaking and waited, her chalk resting against the board. One by one, the children noticed the silence and fell quiet themselves, until the only sound was the ticking clock above the door. Then she smiled and picked up exactly where she had left off.`,
        stem: 'Based on the text, what is true about Ms. Adeyemi?',
        choices: [
          'She restores order in her classroom calmly, without shouting at her students.',
          'She has only recently begun teaching at the village school.',
          'She often loses patience with students who talk during her lessons.',
          'She punishes noisy students by making them sit in silence after class.',
        ],
        correct: 0,
        explanation: `Ms. Adeyemi "had never once raised her voice." When the class gets noisy, she stops and waits until the children fall quiet, then smiles and continues. That supports "She restores order in her classroom calmly, without shouting at her students."\n\nShe has taught there "for thirty-one years," so she is not new. Her calm waiting and smile show patience, not a loss of it. The silence in the text is the one she waits for during class, not a punishment after class.`,
        hint: 'What does Ms. Adeyemi do when the classroom gets noisy?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'The text says she has taught there for thirty-one years. Recheck the first sentence.',
          },
          2: {
            type: 'TRAP',
            why: 'She waits quietly and then smiles. That is patience, the opposite of losing it.',
          },
          3: {
            type: 'TRAP',
            why: 'The silence happens during class while she waits. The text never mentions any punishment after class.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        passage: `Although it is often pictured as a single long highway, the Silk Road was really a shifting web of routes linking China with Central Asia, the Middle East, and the Mediterranean. Few merchants traveled its full length. Instead, goods usually passed from trader to trader, each covering only one stretch before selling to the next. And the routes carried far more than silk: paper, spices, glassware, religious ideas, and even diseases moved across the network.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Most merchants on the Silk Road traveled its entire length, from China to the Mediterranean.',
          'Silk was the only good valuable enough to be carried along the Silk Road.',
          'The Silk Road was built mainly so that religious ideas could spread across Asia.',
          'The Silk Road was a network of routes along which many goods and ideas moved through many hands.',
        ],
        correct: 3,
        explanation: `The text corrects the picture of "a single long highway": the Silk Road was "a shifting web of routes," goods "passed from trader to trader," and the routes carried "far more than silk." The choice that combines these points is "The Silk Road was a network of routes along which many goods and ideas moved through many hands."\n\nThe text says "Few merchants traveled its full length," which contradicts the claim that most did. It lists many goods besides silk. Religious ideas are one item on the list, not the reason the routes existed.`,
        hint: 'The text starts by correcting a common picture of the Silk Road. What replaces that picture?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The text says few merchants traveled the full length. This reverses that detail.',
          },
          1: {
            type: 'MISREAD',
            why: 'The text says the routes carried far more than silk and lists paper, spices, and glassware. This contradicts it.',
          },
          2: {
            type: 'TRAP',
            why: 'Religious ideas are one item on a list. The text never says the routes were built for them.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        passage: `Far below the ocean's sunlit surface, a steady drizzle of "marine snow" falls through the dark. These pale flakes are not ice but clumps of dead plankton, waste, and other debris. For animals of the deep sea, where little food is produced, marine snow is a crucial source of nourishment. It also matters far beyond the deep. Because plankton absorb carbon dioxide from the air as they grow, the flakes that reach the seafloor carry some of that carbon with them, storing it away from the atmosphere for centuries.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Marine snow consists mainly of ice crystals that form as seawater cools in the deep ocean.',
          'Marine snow is an important food source for deep-sea animals and also helps keep carbon out of the atmosphere.',
          'Deep-sea animals depend entirely on marine snow because no food at all is produced in the deep ocean.',
          'Marine snow is the main reason that carbon dioxide levels in the atmosphere have fallen in recent decades.',
        ],
        correct: 1,
        explanation: `The text gives marine snow two roles: it is "a crucial source of nourishment" for deep-sea animals, and it "matters far beyond the deep" by carrying carbon to the seafloor, "storing it away from the atmosphere." "Marine snow is an important food source for deep-sea animals and also helps keep carbon out of the atmosphere" captures both.\n\nThe text says the flakes "are not ice," which rules out the ice-crystal choice. "No food at all" exaggerates "little food is produced." The text says marine snow stores some carbon, not that it has lowered atmospheric carbon dioxide levels.`,
        hint: 'The text describes two ways marine snow matters. Which choice includes both?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The text says the flakes are not ice. The name "snow" may have pulled you toward this choice.',
          },
          2: {
            type: 'TRAP',
            why: 'The text says little food is produced in the deep, not none. "Entirely" and "no food at all" go too far.',
          },
          3: {
            type: 'TRAP',
            why: 'Storing some carbon is not the same as causing carbon dioxide levels to fall. The text never makes that claim.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        passage: `The following text is from an original novel. Daniela has returned to the town where she grew up.\n\nThe house on Calle Esperanza had always seemed enormous to her: a staircase that climbed forever, a kitchen table she could hide beneath with room to spare. Now she stood in the hallway and could almost touch both walls with her outstretched arms. Nothing had been rebuilt; her cousin assured her of that. It was only that she had grown, and the house had stayed exactly the size it was.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Daniela is surprised to learn that her cousin has remodeled the house since she left.',
          'Daniela is disappointed to find that the house has been poorly cared for in her absence.',
          'Daniela realizes that the house seems smaller because she has grown, not because it has changed.',
          'Daniela regrets having moved away from the town and wishes she had never left it.',
        ],
        correct: 2,
        explanation: `As a child, Daniela saw the house as "enormous." Now she can almost touch both walls of the hall. The text explains why: "Nothing had been rebuilt.... It was only that she had grown, and the house had stayed exactly the size it was." That is "Daniela realizes that the house seems smaller because she has grown, not because it has changed."\n\nThe cousin assures her that nothing was rebuilt, which rules out remodeling. The text says nothing about the house's condition or about any regret over leaving.`,
        hint: 'The last two sentences explain why the house feels different. What is the explanation?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The cousin assures Daniela that nothing had been rebuilt. This choice reverses that detail.',
          },
          1: {
            type: 'TRAP',
            why: 'The text never mentions the house’s condition. Its point is about size and perspective.',
          },
          3: {
            type: 'TRAP',
            why: 'Nothing in the text shows regret about leaving. You read an emotion into the scene that it does not state.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        passage: `People often underestimate how long tasks will take, a tendency psychologists call the planning fallacy. In one experiment, psychologist Ama Boateng asked university students to predict when they would finish an assigned essay. Students who were first asked to recall how long similar essays had taken them in the past made far more accurate predictions than students who simply made a guess. Boateng suggests that people plan poorly not because they lack relevant experience but because they fail to consult the experience they have.`,
        stem: 'According to the text, what does Boateng suggest is the reason people make poor predictions about how long tasks will take?',
        choices: [
          'They have little experience with the kinds of tasks they are planning to do.',
          'They deliberately give hopeful estimates in order to impress other people.',
          'They are frequently distracted while working, so tasks take longer than planned.',
          'They do not draw on what they know from earlier, similar tasks when they plan.',
        ],
        correct: 3,
        explanation: `Boateng's suggestion is stated in the last sentence: people plan poorly "not because they lack relevant experience but because they fail to consult the experience they have." That matches "They do not draw on what they know from earlier, similar tasks when they plan."\n\n"They have little experience..." is the explanation Boateng explicitly rejects. The text never mentions trying to impress people or being distracted.`,
        hint: 'The last sentence names one explanation Boateng rejects and one she accepts.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Boateng says people plan poorly "not because they lack relevant experience." This is the idea she rejects.',
          },
          1: {
            type: 'TRAP',
            why: 'The text never suggests people inflate their estimates on purpose. This adds a motive the passage does not mention.',
          },
          2: {
            type: 'TRAP',
            why: 'Distraction could explain delays in general, but the text never mentions it. Stick to what Boateng suggests.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        passage: `To design the arches of a church near Barcelona, architect Antoni Gaudí built an unusual model. He hung chains and strings from a ceiling and attached small weights, letting gravity pull them into curves. A hanging chain naturally takes the shape in which every link is only pulled, never pushed. Gaudí then studied his model upside down. Flipped over, the curves showed shapes in which the stone of an arch would only be pushed together, a force that stone resists especially well. The method let Gaudí find strong forms without long calculations.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Gaudí used upside-down models of hanging chains to find arch shapes well suited to stone, without lengthy mathematics.',
          'Gaudí believed that mathematical calculations had no useful place in the design of buildings, so he avoided them in all of his projects.',
          'The arches of Gaudí’s church were built from chains and strings rather than from stone.',
          'Hanging chains are stronger than stone arches because gravity pulls on every link of a chain equally, while stone can crack under its own weight.',
        ],
        correct: 0,
        explanation: `The text explains Gaudí's method step by step: hanging chains form curves, flipped upside down they show shapes in which stone "would only be pushed together" (which stone resists well), and the method found strong forms "without long calculations." "Gaudí used upside-down models of hanging chains to find arch shapes well suited to stone, without lengthy mathematics" summarizes this.\n\nSaying Gaudí believed calculations had "no useful place" is far too extreme; the text says only that this method avoided long calculations. The chains were a model, not the building material. The text never compares the strength of chains and stone arches.`,
        hint: 'Trace what Gaudí built, what he did with it, and what it let him do.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The method let him skip long calculations for this task. That does not mean he rejected mathematics entirely.',
          },
          2: {
            type: 'MISREAD',
            why: 'The chains and strings were a model used for design. The text says the arches themselves are stone.',
          },
          3: {
            type: 'TRAP',
            why: 'The text never compares how strong chains and stone arches are. It uses the chain only to find a shape.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'HARD',
        passage: `The following text is from an original poem.\n\nI clock in as the city clocks out.\nThe office towers dim floor by floor,\nthe trains run hollow, and the cafés\nstack their chairs like folded hands.\nSomebody has to mop the marble lobbies,\ncheck the gauges in the humming rooms,\nbake tomorrow's bread before it's tomorrow.\nBy dawn I'm walking home against the crowd,\nall of them stepping into a morning\nthey don't know I spent the night preparing.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'The speaker resents the daytime commuters for having easier jobs than the night workers have.',
          'The speaker reflects that unseen work done overnight makes possible the morning that others take for granted.',
          'The speaker describes the city at night as a frightening, empty place that the speaker hopes to escape.',
          'The speaker wishes to leave night work behind and find a job in one of the office towers.',
        ],
        correct: 1,
        explanation: `The poem lists night jobs (mopping lobbies, checking gauges, baking bread) and ends with the commuters "stepping into a morning / they don't know I spent the night preparing." The point is that night workers' unnoticed labor makes the day possible: "The speaker reflects that unseen work done overnight makes possible the morning that others take for granted."\n\n"The speaker resents the daytime commuters..." is the subtle trap: the last line notes that the commuters are unaware, but the poem never compares the difficulty of jobs or expresses anger. The city at night is quiet ("folded hands"), not frightening, and the speaker never mentions wanting a different job.`,
        hint: 'Focus on the last two lines. What don’t the commuters know?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The commuters are unaware of the night work, but the poem never says their jobs are easier or that the speaker is angry.',
          },
          2: {
            type: 'TRAP',
            why: 'The images (chairs like folded hands) are calm, not frightening, and the speaker never wants to escape.',
          },
          3: {
            type: 'TRAP',
            why: 'The office towers are just part of the scene. Nothing suggests the speaker wants to work in one.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'HARD',
        passage: `When astronomers found the first planets orbiting Sun-like stars in the 1990s, many were giants as massive as Jupiter that circled closer to their stars than Mercury is to the Sun. This was puzzling, since theory held that such planets could form only far from a star, where ice is plentiful. Rather than abandon the theory, most astronomers concluded that these "hot Jupiters" had formed far out and later migrated inward. Later, larger surveys showed that hot Jupiters are actually rare. They had dominated early discoveries largely because their great size and closeness to their stars make them the easiest planets to detect.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'The discovery of hot Jupiters led astronomers to abandon the long-held theory that giant planets can form only far from their stars, where ice is plentiful.',
          'Hot Jupiters are the most common type of planet found orbiting stars that are similar to the Sun.',
          'Planets that orbit close to their stars are generally harder for astronomers to detect than planets far away, which is why hot Jupiters were found late.',
          'Hot Jupiters at first seemed to challenge ideas about planet formation, but astronomers explained them, and their early prominence reflected how easy they are to detect.',
        ],
        correct: 3,
        explanation: `The text moves through three steps: hot Jupiters puzzled astronomers; astronomers kept the formation theory by proposing that the planets migrated inward; and later surveys showed hot Jupiters are rare but easy to detect. "Hot Jupiters at first seemed to challenge ideas about planet formation, but astronomers explained them, and their early prominence reflected how easy they are to detect" covers all three.\n\n"...led astronomers to abandon the long-held theory" contradicts "Rather than abandon the theory." "Hot Jupiters are the most common type of planet" reverses the finding that they are rare. The text says closeness makes planets easier, not harder, to detect.`,
        hint: 'The text has a puzzle, an explanation, and a later discovery. Which choice covers all three without contradicting any?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The text says astronomers chose "rather than abandon the theory" to explain the planets by migration. This reverses it.',
          },
          1: {
            type: 'TRAP',
            why: 'Hot Jupiters were common among early discoveries, but larger surveys showed they are rare. You confused what was found first with what is common.',
          },
          2: {
            type: 'MISREAD',
            why: 'The text says closeness to their stars makes hot Jupiters the easiest planets to detect. This flips the relationship.',
          },
        },
      },
      {
        id: 'q210',
        difficulty: 'HARD',
        passage: `In 1291, the government of Venice ordered the city's glassmakers to move their furnaces to the nearby island of Murano. The official reason was to protect the crowded, largely wooden city from fire. Historians note, however, that the move had another effect the government valued at least as highly. Venetian glass was prized across Europe, and gathering the glassmakers on one small island made them far easier to watch. Laws soon forbade skilled glassmakers from leaving the republic, so that their techniques could not be carried to rival cities.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Venetian glassmakers moved to Murano by their own choice in order to escape the strict laws that governed their work in the city itself.',
          'The main purpose of the move to Murano was to give glassmakers room to build larger, hotter furnaces.',
          'Although the move to Murano was officially meant to prevent fires, it also helped Venice guard its valuable glassmaking techniques.',
          'Fires started by glass furnaces had already destroyed much of Venice by the time the move to Murano was ordered.',
        ],
        correct: 2,
        explanation: `The text gives the official reason (fire protection) and then, with "however," a second effect the government valued "at least as highly": keeping glassmakers where they could be watched so their techniques would not spread to rivals. "Although the move to Murano was officially meant to prevent fires, it also helped Venice guard its valuable glassmaking techniques" captures both.\n\nThe government "ordered" the move, so it was not the glassmakers' own choice, and the strict laws came after the move. The text says nothing about furnace size. It says the move was meant to protect the city from fire, not that fires had already destroyed much of it.`,
        hint: 'The word "however" introduces a second purpose. How do the two purposes fit together?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The government ordered the move, and the laws limiting glassmakers came afterward. This reverses both details.',
          },
          1: {
            type: 'TRAP',
            why: 'The text never mentions furnace size. This invents a purpose that the passage does not support.',
          },
          3: {
            type: 'TRAP',
            why: 'The move aimed to protect the city from fire. Nothing says fires had already destroyed much of Venice.',
          },
        },
      },
      {
        id: 'q211',
        difficulty: 'HARD',
        passage: `Students often judge how well they have learned material by how easy it feels to review. Rereading a chapter feels smooth and familiar, so students conclude they have mastered it. Psychologist Oren Katz found that this feeling is a poor guide. Students who quizzed themselves on a text, an experience many described as frustrating, remembered far more of it a week later than students who reread it, even though the rereaders had felt more confident. Katz argues that the very difficulty of self-testing is part of what makes it effective.`,
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          'Katz’s research suggests that a study method that feels harder can produce better learning than one that feels easy, so a sense of ease can mislead students.',
          'Students who reread material remember it better a week later because rereading makes them feel more confident about what they already know.',
          'Self-testing is effective mainly because students find it more enjoyable than rereading a chapter.',
          'Katz’s research shows that students should never reread a chapter and should instead study only by quizzing themselves on the material.',
        ],
        correct: 0,
        explanation: `The text argues that the feeling of ease is "a poor guide." Self-testing felt "frustrating" yet produced far better recall, while rereading felt smooth and built confidence but produced less learning. Katz concludes that the difficulty is "part of what makes it effective." "Katz's research suggests that a study method that feels harder can produce better learning than one that feels easy, so a sense of ease can mislead students" matches this.\n\nRereaders felt more confident but remembered less, which reverses the second choice. Students called self-testing frustrating, not enjoyable. "Should never reread" turns a comparison into an absolute rule that the text never states.`,
        hint: 'Compare how each study method felt with how well it worked.',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'The rereaders felt more confident but remembered less. This reverses the finding.',
          },
          2: {
            type: 'MISREAD',
            why: 'Many students found self-testing frustrating. Katz credits its difficulty, not enjoyment.',
          },
          3: {
            type: 'TRAP',
            why: 'The study compares two methods; it does not forbid rereading. "Never" and "only" go far beyond the text.',
          },
        },
      },
    ],
    'command-of-evidence-textual': [
      {
        id: 'q201',
        difficulty: 'EASY',
        passage: `The nectar of coffee flowers contains small amounts of caffeine. Biologist Siew Lin Tan hypothesizes that this caffeine helps honeybees remember the scent of coffee flowers, making the bees more likely to return to them and pollinate them.`,
        stem: 'Which finding, if true, would most directly support Tan’s hypothesis?',
        choices: [
          'Honeybees visited coffee flowers more often in the morning, when nectar was most plentiful, than they did in the late afternoon.',
          'Honeybees fed sugar water with caffeine were more likely to respond to a flower scent 24 hours later than bees fed sugar water without caffeine.',
          'Caffeine is found in the nectar of only a small number of flowering plant species.',
          'Honeybees given caffeine flew slightly faster between flowers than honeybees given none, though they visited the same number of flowers.',
        ],
        correct: 1,
        explanation: `Tan's hypothesis is that caffeine helps bees remember a flower's scent. The finding that bees given caffeine "were more likely to respond to a flower scent 24 hours later" than bees without caffeine shows better memory linked to caffeine, which directly supports it.\n\nFlying speed relates to caffeine but not to memory. The time of day of visits and the rarity of caffeine in nectar say nothing about whether caffeine improves memory.`,
        hint: 'The hypothesis is about memory. Which finding tests memory with and without caffeine?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Visit timing says nothing about caffeine or memory, the two things the hypothesis links.',
          },
          2: {
            type: 'TRAP',
            why: 'How common caffeine is in nectar does not show what it does to bees’ memory.',
          },
          3: {
            type: 'TRAP',
            why: 'This links caffeine to bees, but to speed, not memory. The hypothesis is about remembering scents.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        passage: `In an original novel, the narrator describes the first visit of Élodie, a young woman from Lyon, to a crowded market in Marrakesh, Morocco. The narrator suggests that Élodie finds the market overwhelming.`,
        stem: 'Which quotation from the novel most effectively illustrates the narrator’s suggestion?',
        choices: [
          '“The market had stood in the same square for nearly a thousand years, and its stalls were older than many of the city’s walls.”',
          '“Élodie had bought a guidebook before leaving Lyon, though she had not yet opened it, and it rested at the bottom of her bag.”',
          '“A boy selling mint tea smiled at her and pointed toward the fountain at the far side of the square, where a crowd had gathered around a storyteller.”',
          '“Everywhere she turned there was another voice calling, another smell of cumin or leather, another cart, until she no longer knew which way she had come in.”',
        ],
        correct: 3,
        explanation: `To show that Élodie is overwhelmed, a quotation must show too much happening at once and its effect on her. "Everywhere she turned there was another voice calling, another smell of cumin or leather, another cart, until she no longer knew which way she had come in" piles up sounds, smells, and motion until she loses her bearings.\n\nThe market's age is history, not her reaction. The unopened guidebook is background. The boy pointing toward the fountain is a calm, helpful moment rather than an overwhelming one.`,
        hint: 'Look for a quotation that shows the market’s effect on Élodie, not just facts about the market.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This gives the market’s history, but it does not show how Élodie feels in it.',
          },
          1: {
            type: 'TRAP',
            why: 'An unopened guidebook is a detail about her preparation. It does not show her feeling overwhelmed.',
          },
          2: {
            type: 'TRAP',
            why: 'This is a calm, friendly moment. It does not show the market overwhelming her.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        passage: `Last year, the Harbor Museum of Art began offering free admission on Sundays. The museum's director claims that the change has attracted many visitors who had never been to the museum before.`,
        stem: 'Which finding, if true, would most directly weaken the director’s claim?',
        choices: [
          'Surveys found that nearly all Sunday visitors since the change had visited the museum at least once in the previous year.',
          'Visitors on free Sundays spent slightly less money in the museum’s gift shop than visitors on other days.',
          'Several other museums in the city also offer free admission on one day each week, though most of them choose a weekday rather than Sunday.',
          'The museum’s total attendance on Sundays increased after admission became free.',
        ],
        correct: 0,
        explanation: `The director claims the free Sundays brought in first-time visitors. If "nearly all Sunday visitors since the change had visited the museum at least once in the previous year," the Sunday crowds are mostly returning visitors, which weakens the claim.\n\nHigher Sunday attendance fits the director's claim more than it weakens it. Gift shop spending and other museums' policies say nothing about whether the visitors were new.`,
        hint: 'The claim is specifically about first-time visitors. Which finding tells you whether the visitors were new?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Gift shop spending says nothing about whether visitors were new to the museum.',
          },
          2: {
            type: 'TRAP',
            why: 'Other museums’ policies do not tell you who is visiting this museum on Sundays.',
          },
          3: {
            type: 'MISREAD',
            why: 'Rising attendance fits the director’s claim, if anything. You need a finding that cuts against it.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        passage: `Chimpanzees in the Taï Forest of Côte d'Ivoire crack open hard nuts using hammers made of stone or wood. Primatologist Lukas Weber hypothesizes that young chimpanzees learn their particular nut-cracking technique by watching their mothers, rather than each working out a technique independently.`,
        stem: 'Which finding, if true, would most directly support Weber’s hypothesis?',
        choices: [
          'Adult chimpanzees crack more nuts per hour than young chimpanzees do, whichever kind of hammer they use.',
          'Some young chimpanzees developed nut-cracking techniques without ever having watched another chimpanzee crack nuts.',
          'Young chimpanzees tended to use the same kind of hammer as their mothers, even where stone and wood were equally available.',
          'Nuts provide a large share of the chimpanzees’ calories during the driest months of the year.',
        ],
        correct: 2,
        explanation: `If young chimpanzees learn by watching their mothers, their technique should match their mothers' even when other options are available. "Young chimpanzees tended to use the same kind of hammer as their mothers, even where stone and wood were equally available" shows that match while ruling out the simple explanation that only one material was at hand.\n\nYoung chimpanzees inventing techniques without watching others would support independent learning, weakening the hypothesis. Adults being faster and nuts being an important food are unrelated to how the technique is learned.`,
        hint: 'If youngsters copy their mothers, what pattern should you see between mother and offspring?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Adults being more skilled does not show how the young learned. It fits either kind of learning.',
          },
          1: {
            type: 'MISREAD',
            why: 'Developing a technique without watching others is independent learning, the alternative Weber rejects. This weakens his idea.',
          },
          3: {
            type: 'TRAP',
            why: 'This explains why nut cracking matters, not how young chimpanzees learn it.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        passage: `"Winter Orchard" is an original poem. In the poem, the speaker suggests that the bare apple trees, although they appear lifeless, are quietly preparing for renewal.`,
        stem: 'Which quotation from “Winter Orchard” most effectively illustrates the claim?',
        choices: [
          '“Beneath the bark the sap is waiting, patient, / counting the short days until the thaw.”',
          '“The branches scratch against the low gray sky / like the thin fingers of a tired old man.”',
          '“Last autumn we filled twelve baskets with apples / and pressed the bruised ones into cider.”',
          '“The farmer walks the frozen rows each morning, / his breath a small cloud hanging in the air.”',
        ],
        correct: 0,
        explanation: `The claim has two parts: the trees look lifeless, but they are preparing for renewal. "Beneath the bark the sap is waiting, patient, / counting the short days until the thaw" shows hidden life inside the bare trees, waiting for spring.\n\nThe "thin fingers of a tired old man" image is the tempting choice: it shows the trees looking lifeless but not preparing for anything. The harvest lines look back to last autumn, and the farmer's walk describes a person, not the trees' renewal.`,
        hint: 'You need lines that show something alive inside trees that look dead.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'This shows the trees looking worn and lifeless, but only half the claim. Nothing here suggests renewal.',
          },
          2: {
            type: 'TRAP',
            why: 'These lines look back at last autumn’s harvest, not forward to renewal.',
          },
          3: {
            type: 'TRAP',
            why: 'This describes the farmer, not the trees. It says nothing about the trees preparing for spring.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        passage: `A seventeenth-century Dutch painting shows a busy market in Batavia (now Jakarta, Indonesia), then a trading post of the Dutch East India Company. Art historian Femke Jansen claims that the painter must have visited Batavia and painted the scene from direct observation.`,
        stem: 'Which finding, if true, would most directly weaken Jansen’s claim?',
        choices: [
          'The painting was made with pigments that were commonly used in Amsterdam workshops of that period.',
          'The painting shows the spice stalls of the market in careful detail, down to the patterns on the merchants’ baskets.',
          'Records show that a number of Dutch artists traveled to Asia aboard company ships in the seventeenth century.',
          'The buildings in the painting repeat several errors about Batavia’s layout that appear in engravings published in Amsterdam.',
        ],
        correct: 3,
        explanation: `If the painter had seen Batavia firsthand, the painting should not copy mistakes from someone else's pictures. If it repeats "errors about Batavia's layout that appear in engravings published in Amsterdam," the painter likely worked from those engravings, which weakens Jansen's claim.\n\nAmsterdam pigments do not tell you where the painter was; an artist could carry paints abroad or paint at home after returning. Careful detail could come from observation or from sources, so it does not weaken the claim. Records of artists traveling to Asia make a visit more plausible, if anything.`,
        hint: 'What kind of evidence would show the painter worked from other pictures instead of from life?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Pigments can travel with an artist, and a painter could finish work at home. This does not show the scene was not observed.',
          },
          1: {
            type: 'TRAP',
            why: 'Careful detail fits observation at least as well as copying, so it does not weaken the claim.',
          },
          2: {
            type: 'MISREAD',
            why: 'Artists traveling to Asia makes a visit more plausible. This leans toward supporting Jansen, not weakening her.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        passage: `After 2020, the number of people moving from large cities to small towns rose sharply in one country. Economist Ji-woo Park claims that the rise was driven mainly by the spread of remote work, which allowed people to keep city jobs while living elsewhere.`,
        stem: 'Which finding, if true, would most directly support Park’s claim?',
        choices: [
          'Housing prices in many small towns rose faster after 2020 than housing prices in large cities did, reversing a trend of the previous decade.',
          'Moves from large cities to small towns rose most among workers whose jobs could be done remotely and barely changed among workers whose jobs required being on site.',
          'Many people who moved from large cities to small towns after 2020 said in surveys that they enjoyed the quieter pace of life there.',
          'The share of the country’s workers who worked from home at least part of the time rose sharply in 2020 and remained high in the years that followed.',
        ],
        correct: 1,
        explanation: `If remote work drove the moves, the increase should be concentrated among people who could work remotely. The finding that moves "rose most among workers whose jobs could be done remotely and barely changed among workers whose jobs required being on site" ties the moves to remote work specifically.\n\n"The share... who worked from home... rose sharply" is tempting, but it shows only that remote work spread, not that remote workers were the ones moving. Rising small-town housing prices and enjoyment of a quieter life could follow from many causes.`,
        hint: 'Which finding compares people who could work remotely with people who could not?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Rising prices show demand for small-town housing, but not that remote work caused it.',
          },
          2: {
            type: 'TRAP',
            why: 'Enjoying a quieter life is a reason to move, but it is not remote work. This does not support Park’s cause.',
          },
          3: {
            type: 'TRAP',
            why: 'This shows remote work spread at the same time, but not that remote workers were the ones moving.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'HARD',
        passage: `Biologists have long debated why zebras have stripes. One hypothesis holds that the stripes deter biting flies, which spread disease among grazing animals. Another holds that the stripes help zebras stay cool by creating small air currents over the skin as dark stripes absorb more heat than white ones. To test these ideas, researchers in England draped some horses in black-and-white striped coats and others in plain coats of the same weight, then filmed flies approaching the horses and measured the coats' surface temperatures.`,
        stem: 'Which finding from the study, if true, would most directly support the first hypothesis over the second?',
        choices: [
          'The horses in striped coats and the horses in plain coats spent about the same amount of time grazing each day.',
          'The surface temperature of the striped coats was several degrees lower than that of the plain coats on sunny days.',
          'Flies often failed to slow down before reaching the striped coats and landed on them far less often, while coat temperatures did not differ.',
          'Horses in both kinds of coats swished their tails, twitched their skin, and stamped their feet whenever flies landed on them during filming.',
        ],
        correct: 2,
        explanation: `To favor the fly hypothesis over the cooling hypothesis, a finding should show that stripes reduce fly landings and should not show a cooling effect. "Flies often failed to slow down before reaching the striped coats and landed on them far less often, while coat temperatures did not differ" does both.\n\n"The surface temperature of the striped coats was several degrees lower..." supports the cooling hypothesis, not the fly hypothesis. Grazing time and the horses' reactions to flies are the same for both coats, so they do not separate the two explanations.`,
        hint: 'The study measured two things: fly landings and temperature. Which result favors flies and gives no support to cooling?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Equal grazing time tells you nothing about flies or temperature, so it cannot favor either hypothesis.',
          },
          1: {
            type: 'MISREAD',
            why: 'Cooler striped coats support the second hypothesis, about staying cool. The question asks for the first.',
          },
          3: {
            type: 'TRAP',
            why: 'Both groups reacted the same way, so this shows no difference caused by stripes at all.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'HARD',
        passage: `In an original novel, Tomasz is an eighty-year-old widower who lives alone on a small farm in Poland. The narrator suggests that Tomasz's pride in his independence keeps him from accepting help that he clearly needs.`,
        stem: 'Which quotation from the novel most effectively illustrates the narrator’s suggestion?',
        choices: [
          '“‘I can manage,’ Tomasz said for the third time that morning, as the sack of flour slipped once more from his trembling arms.”',
          '“Tomasz had built the farmhouse himself, every beam and shingle of it, more than fifty years before.”',
          '“His daughter called each Sunday evening, and they talked for an hour about the books they were both reading.”',
          '“The neighbors admired Tomasz, who at eighty still walked the two miles to the village market every Saturday.”',
        ],
        correct: 0,
        explanation: `The suggestion has two parts: Tomasz refuses help out of pride, and he clearly needs it. In "'I can manage,' Tomasz said for the third time that morning, as the sack of flour slipped once more from his trembling arms," he turns down help again and again while the slipping sack and trembling arms show that he is struggling.\n\nBuilding the farmhouse and walking to market show his independence but not any need for help or any refusal of it. The Sunday calls show a warm relationship and say nothing about help.`,
        hint: 'You need a quotation that shows him refusing help and also shows that he needs it.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'This shows his independence long ago, but not that he now needs help and refuses it. It covers only part of the claim.',
          },
          2: {
            type: 'TRAP',
            why: 'These calls show a close relationship, not a refusal of help. Nothing here involves his needs.',
          },
          3: {
            type: 'TRAP',
            why: 'This shows him managing well and being admired, which works against the idea that he needs help.',
          },
        },
      },
      {
        id: 'q210',
        difficulty: 'HARD',
        passage: `The population of the market town of Ellsworth fell by about a third during the 1340s. Historian Rhiannon Price argues that the decline was caused mainly by the plague that reached the region in 1348, rather than by the series of failed harvests and famines that struck the region earlier in the decade.`,
        stem: 'Which finding, if true, would most directly weaken Price’s argument?',
        choices: [
          'Parish records show that burials in Ellsworth rose sharply in 1348 and 1349, the years the plague reached the region.',
          'Neighboring towns that suffered the same famines but escaped the plague lost few residents during the 1340s.',
          'Ellsworth’s population had grown steadily during the 1320s and 1330s, before the famines and the plague of the 1340s struck the region.',
          'Most of Ellsworth’s population loss in the 1340s occurred in 1342 and 1343, years of failed harvests, well before the plague arrived.',
        ],
        correct: 3,
        explanation: `Price blames the plague, which arrived in 1348. If most of the population loss happened in 1342 and 1343, during the famines and before the plague arrived, then the plague could not have caused most of the decline. "Most of Ellsworth's population loss in the 1340s occurred in 1342 and 1343..." weakens her argument.\n\n"Neighboring towns that suffered the same famines but escaped the plague lost few residents" is the tempting trap: it suggests famine alone did not cause large losses, which actually supports Price. A rise in burials in 1348 and 1349 also supports her. Growth in earlier decades says nothing about the cause of the later decline.`,
        hint: 'Price says one cause mattered more than another. When did each cause strike, and when did the population fall?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Burials rising when the plague arrived fits Price’s argument. You need a finding that cuts against it.',
          },
          1: {
            type: 'MISREAD',
            why: 'If famine alone caused few losses elsewhere, famine looks less deadly, which supports Price rather than weakening her.',
          },
          2: {
            type: 'TRAP',
            why: 'Growth before the 1340s does not show what caused the decline during them.',
          },
        },
      },
      {
        id: 'q211',
        difficulty: 'HARD',
        passage: `After wolves were reintroduced to Yellowstone National Park in 1995, willow shrubs along some streams began to recover from decades of heavy browsing by elk. Ecologist Daniel Okoro hypothesizes that the willows recovered mainly because wolves changed where elk chose to feed, not because wolves greatly reduced the number of elk.`,
        stem: 'Which finding, if true, would most directly support Okoro’s hypothesis?',
        choices: [
          'Willows recovered about equally in every part of the park, whether elk there could easily spot approaching wolves or not.',
          'Willows recovered most in places where thick cover made it hard for elk to spot wolves, even though the total number of elk changed little.',
          'The number of elk in the park fell by more than half in the years after wolves were reintroduced.',
          'Wolves in the park killed mainly elk that were old, sick, or very young, rather than healthy adults in their prime.',
        ],
        correct: 1,
        explanation: `Okoro's hypothesis has two parts: elk changed where they fed, and elk numbers did not fall much. If willows recovered most where elk would be at risk of ambush "even though the total number of elk changed little," the recovery tracks elk behavior, not elk numbers. That supports both parts.\n\nA large drop in elk numbers supports the rival explanation. Equal recovery everywhere suggests elk were not avoiding risky places, which weakens the hypothesis. Which elk wolves killed does not address where elk fed or how many remained.`,
        hint: 'The hypothesis credits a change in elk behavior, not elk numbers. Which finding links recovery to risky places while numbers stayed steady?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'If willows recovered equally everywhere, elk were not avoiding risky spots. This weakens the behavior explanation.',
          },
          2: {
            type: 'MISREAD',
            why: 'A big drop in elk numbers supports the rival explanation that Okoro rejects.',
          },
          3: {
            type: 'TRAP',
            why: 'Knowing which elk were killed tells you nothing about where the survivors chose to feed.',
          },
        },
      },
    ],
    'command-of-evidence-quantitative': [
      {
        id: 'q201',
        difficulty: 'EASY',
        passage: `Pinecrest National Park closed for three months in 2020 during a public health emergency. Park ranger Tomás Aguilar claims that attendance at the park has since rebounded so strongly that by 2022 it had surpassed its level in 2019, the last full year before the closure.`,
        stem: 'Which choice most effectively uses data from the graph to support Aguilar’s claim?',
        figure: {
          file: 'command-of-evidence-quantitative-q201.svg',
          alt: 'Line graph of annual visitors to Pinecrest National Park, in thousands: 2017, 310; 2018, 325; 2019, 340; 2020, 190; 2021, 335; 2022, 360.',
        },
        choices: [
          'Attendance fell from 340 thousand visitors in 2019 to 190 thousand visitors in 2020, the year of the closure.',
          'The park had 310 thousand visitors in 2017, two years before the closure took place.',
          'Attendance in 2021 was higher than attendance in 2022, after the park reopened.',
          'Attendance rose from 190 thousand visitors in 2020 to 360 thousand in 2022, more than the 340 thousand in 2019.',
        ],
        correct: 3,
        explanation: `Aguilar's claim compares 2022 with 2019. Attendance reached 360 thousand in 2022, higher than the 340 thousand in 2019, after dropping to 190 thousand in 2020. "Attendance rose from 190 thousand visitors in 2020 to 360 thousand in 2022, more than the 340 thousand in 2019" shows both the rebound and the comparison.\n\nThe drop from 2019 to 2020 shows only the effect of the closure, not the recovery. The 2017 figure is unrelated to the claim. "Attendance in 2021 was higher than attendance in 2022" misreads the graph: 335 thousand is less than 360 thousand.`,
        hint: 'The claim compares two specific years. Find both on the graph.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This shows the drop during the closure, but the claim is about the recovery that followed.',
          },
          1: {
            type: 'TRAP',
            why: 'The claim compares 2022 with 2019. A figure from 2017 does not address it.',
          },
          2: {
            type: 'MISREAD',
            why: 'The graph shows 335 thousand in 2021 and 360 thousand in 2022, so 2022 was higher. Recheck the points.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        passage: `| Club | Members in 2022 | Members in 2023 |\n| Chess | 18 | 20 |\n| Robotics | 12 | 27 |\n| Drama | 25 | 24 |\n| Debate | 15 | 19 |\n\nA student journalist at Riverside High School compared membership in four after-school clubs over two years. She wrote that the robotics club gained more members from 2022 to 2023 than any other club did.`,
        stem: 'Which choice most effectively uses data from the table to support the student’s statement?',
        choices: [
          'In 2022, the drama club had more members (25) than any of the other three clubs.',
          'The robotics club grew by 15 members, from 12 to 27, a larger gain than any other club had.',
          'In 2023, the robotics club had 27 members, while the debate club had only 19 members.',
          'The chess club grew from 18 members in 2022 to 20 members in 2023, a gain of 2 members.',
        ],
        correct: 1,
        explanation: `The statement is about gains from 2022 to 2023. Robotics gained 27 − 12 = 15 members; chess gained 2, debate gained 4, and drama lost 1. "The robotics club grew by 15 members, from 12 to 27, a larger gain than any other club had" supports the statement.\n\n"In 2023, the robotics club had 27 members, while the debate club had only 19" compares sizes in a single year, which does not show a gain. The drama and chess statements are accurate but do not show robotics gaining the most.`,
        hint: 'The statement is about how much each club changed, not how big each club was.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This describes club size in 2022 only and is about drama. It does not show which club gained the most.',
          },
          2: {
            type: 'METHOD',
            why: 'Comparing sizes in one year does not show a gain. You need the change from 2022 to 2023.',
          },
          3: {
            type: 'TRAP',
            why: 'Accurate, but it describes the chess club. The statement is about robotics gaining the most.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'MEDIUM',
        passage: `Coffee can be grown in full sun or under a canopy of taller trees ("shade-grown"). Ecologist Valentina Cruz counted the bird species recorded on sun-grown and shade-grown coffee farms in three regions. She claims that in every region she studied, shade-grown farms supported at least twice as many bird species as sun-grown farms did.`,
        stem: 'Which choice most effectively uses data from the graph to support Cruz’s claim?',
        figure: {
          file: 'command-of-evidence-quantitative-q203.svg',
          alt: 'Bar graph of bird species recorded on coffee farms. Sun-grown: Highland 22, Valley 18, Coastal 25. Shade-grown: Highland 48, Valley 41, Coastal 53.',
        },
        choices: [
          'In each region, shade-grown farms had more than twice as many bird species as sun-grown farms: 48 versus 22, 41 versus 18, and 53 versus 25.',
          'In every region, shade-grown farms had more bird species than sun-grown farms did, with the largest difference in the Coastal region.',
          'Shade-grown farms in the Coastal region had 53 bird species, the most recorded for any farm type in any of the three regions.',
          'In the Highland region, shade-grown farms had 48 bird species, while sun-grown farms in that same region had only 28 bird species.',
        ],
        correct: 0,
        explanation: `Cruz's claim is specific: "at least twice as many" species in every region. Doubling each sun-grown count gives 44, 36, and 50, and the shade-grown counts (48, 41, and 53) all exceed those. "In each region, shade-grown farms had more than twice as many bird species as sun-grown farms: 48 versus 22, 41 versus 18, and 53 versus 25" supports the claim.\n\n"In every region, shade-grown farms had more bird species" is true but would hold even if shade-grown farms had only slightly more, so it does not show "twice as many." The Coastal figure is a single value. The Highland statement misreads the sun-grown bar: it shows 22, not 28.`,
        hint: 'The claim says "at least twice as many." Check that size of difference in every region.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'True, but "more" is weaker than "at least twice as many." This does not support the full claim.',
          },
          2: {
            type: 'TRAP',
            why: 'One farm type in one region cannot show a pattern in every region or compare sun and shade.',
          },
          3: {
            type: 'MISREAD',
            why: 'The Highland sun-grown bar shows 22 species, not 28. Recheck the graph.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        passage: `| Year | Vinyl records sold (thousands) | CDs sold (thousands) |\n| 2010 | 120 | 2,400 |\n| 2014 | 310 | 1,600 |\n| 2018 | 690 | 950 |\n| 2022 | 1,050 | 610 |\n\nVinyl records, which had nearly disappeared from music stores, have made a comeback in recent years. Music historian Akira Sato tracked sales of records and CDs in one country. Sato argues that the revival of vinyl has been so strong that vinyl records, once far outsold by CDs, now outsell them.`,
        stem: 'Which choice most effectively uses data from the table to support Sato’s argument?',
        choices: [
          'Sales of vinyl records rose in each of the years shown, from 120 thousand in 2010 to 310 thousand in 2014 and 1,050 thousand in 2022.',
          'Sales of CDs fell from 2,400 thousand in 2010 to 950 thousand in 2018 and to 610 thousand in 2022, a drop of about three-quarters.',
          'In 2010, CDs outsold vinyl records by 2,400 thousand to 120 thousand, but in 2022, vinyl records outsold CDs by 1,050 thousand to 610 thousand.',
          'In 2018, more vinyl records were sold than CDs, with 690 thousand vinyl records sold compared with 950 thousand CDs sold that year.',
        ],
        correct: 2,
        explanation: `Sato's argument has two parts: vinyl was once far outsold by CDs, and vinyl now outsells CDs. In 2010, CDs led 2,400 thousand to 120 thousand; in 2022, vinyl led 1,050 thousand to 610 thousand. Only "In 2010, CDs outsold vinyl records by 2,400 thousand to 120 thousand, but in 2022, vinyl records outsold CDs..." shows the reversal.\n\nRising vinyl sales alone or falling CD sales alone do not show that vinyl passed CDs. The 2018 statement contradicts its own numbers: 690 thousand is less than 950 thousand, so CDs still led that year.`,
        hint: 'The argument is about which format sells more, then and now. You need both formats in both time periods.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Vinyl growing does not show it passed CDs. You need to compare the two formats.',
          },
          1: {
            type: 'TRAP',
            why: 'This covers only CDs. Without vinyl numbers, it cannot show that vinyl now sells more.',
          },
          3: {
            type: 'MISREAD',
            why: '690 thousand is less than 950 thousand, so CDs still outsold vinyl in 2018. The statement misreads its own numbers.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'HARD',
        passage: `Energy analyst Freya Lindgren examined the share of a country's electricity that came from wind turbines and from coal-burning power plants between 2010 and 2022, using data reported every three years. She claims that wind first overtook coal as a source of the country's electricity at some point between 2016 and 2019.`,
        stem: 'Which choice most effectively uses data from the graph to support Lindgren’s claim?',
        figure: {
          file: 'command-of-evidence-quantitative-q205.svg',
          alt: 'Line graph of share of electricity, in percent. Wind: 2010, 4; 2013, 9; 2016, 15; 2019, 24; 2022, 33. Coal: 2010, 45; 2013, 40; 2016, 32; 2019, 22; 2022, 14.',
        },
        choices: [
          'Wind’s share of the country’s electricity rose in every period shown, from 4 percent in 2010 to 15 percent in 2016 and 33 percent in 2022.',
          'In 2016, coal provided a larger share than wind (32 versus 15 percent), but in 2019, wind provided a larger share than coal (24 versus 22 percent).',
          'In 2022, wind provided 33 percent of the country’s electricity, more than twice the 14 percent that coal provided that year.',
          'In 2013, wind provided a larger share of the country’s electricity than coal did, with wind at 40 percent and coal at only 9 percent.',
        ],
        correct: 1,
        explanation: `To pin the crossover between 2016 and 2019, you need to show that coal still led in 2016 and that wind led by 2019. Coal led 32 to 15 percent in 2016; wind led 24 to 22 percent in 2019. "In 2016, coal provided a larger share than wind..., but in 2019, wind provided a larger share than coal..." does exactly this.\n\n"In 2022, wind provided 33 percent..., more than twice the 14 percent that coal provided" is the subtle trap: it shows wind ahead in 2022, but wind could have passed coal at any point before then, so it does not locate the crossover. Wind's steady rise alone does not compare it with coal. The 2013 statement swaps the two lines: coal had 40 percent and wind 9 percent.`,
        hint: 'To show when one line passes another, you need one data point just before the crossing and one just after.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This tracks only wind. Without coal’s numbers, it cannot show when wind overtook coal.',
          },
          2: {
            type: 'TRAP',
            why: 'Wind leading in 2022 shows the crossover happened by then, not that it happened between 2016 and 2019.',
          },
          3: {
            type: 'MISREAD',
            why: 'In 2013 coal had 40 percent and wind had 9 percent. You swapped the two lines.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        passage: `| Bumblebee species | Average tongue length (mm) | Average depth of flowers visited (mm) |\n| Species A | 4.2 | 5 |\n| Species B | 6.8 | 9 |\n| Species C | 8.9 | 12 |\n| Species D | 11.5 | 16 |\n\nBumblebees drink nectar from the bottom of tube-shaped flowers. Ecologist Margit Horváth measured four bumblebee species and recorded the depth of the flowers each species visited most often. She concluded that the longer a species' tongue, the deeper the flowers it tends to visit: for example, ______`,
        stem: 'Which choice most effectively uses data from the table to complete the example?',
        choices: [
          'Species C, which has an average tongue length of 8.9 millimeters, visits flowers that average 12 millimeters deep, deeper than its tongue.',
          'Species B has an average tongue length of 6.8 millimeters, about 2.6 millimeters longer than the average tongue length of Species A.',
          'Species A visits deeper flowers on average than Species B does, 9 millimeters versus 5 millimeters, despite having a shorter tongue.',
          'Species D, with the longest tongue (11.5 mm), visits the deepest flowers (16 mm), while Species A, with the shortest (4.2 mm), visits the shallowest (5 mm).',
        ],
        correct: 3,
        explanation: `The conclusion links two measurements: longer tongues go with deeper flowers. An example must compare at least two species on both measurements. "Species D, with the longest tongue (11.5 mm), visits the deepest flowers (16 mm), while Species A, with the shortest (4.2 mm), visits the shallowest (5 mm)" does that.\n\nThe Species C statement gives both values for only one species, so it shows no relationship. The Species B statement compares tongue lengths but leaves out flower depth. The Species A statement swaps the depths: Species A visits 5-millimeter flowers and Species B visits 9-millimeter flowers.`,
        hint: 'A relationship between two measurements needs at least two species compared on both.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Two values for one species cannot show a pattern. You need a comparison between species.',
          },
          1: {
            type: 'TRAP',
            why: 'This compares tongue lengths only. Without flower depths, it cannot show the link between them.',
          },
          2: {
            type: 'MISREAD',
            why: 'Species A visits 5 mm flowers and Species B visits 9 mm flowers. The statement swaps them.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'HARD',
        passage: `Radio spread rapidly in the 1930s, but not evenly. Historian Lorraine Whitaker compared radio ownership in urban and rural households in a country's northern and southern regions. She argues that during the 1930s the gap between urban and rural radio ownership narrowed in both regions.`,
        stem: 'Which choice most effectively uses data from the graph to support Whitaker’s argument?',
        figure: {
          file: 'command-of-evidence-quantitative-q207.svg',
          alt: 'Bar graph of households owning a radio, in percent, 1930 and 1940. Urban North: 52, 86. Rural North: 21, 64. Urban South: 38, 75. Rural South: 9, 50.',
        },
        choices: [
          'Radio ownership rose between 1930 and 1940 in every group shown, both urban and rural, in both the North and the South.',
          'In the North, rural radio ownership roughly tripled during the decade, rising from 21 percent to 64 percent.',
          'In the North, the urban-rural gap shrank from 31 to 22 percentage points, and in the South it shrank from 29 to 25 percentage points.',
          'In 1940, the urban-rural gap in the North (22 percentage points) was smaller than the gap in the South (25 percentage points).',
        ],
        correct: 2,
        explanation: `Whitaker's argument is about the gap in each region over time. North: 52 − 21 = 31 points in 1930 and 86 − 64 = 22 in 1940. South: 38 − 9 = 29 points in 1930 and 75 − 50 = 25 in 1940. Both gaps shrank, which is what "In the North, the urban-rural gap shrank from 31 to 22 percentage points, and in the South it shrank from 29 to 25 percentage points" shows.\n\n"In 1940, the urban-rural gap in the North... was smaller than the gap in the South" compares regions in one year rather than tracking change over time. Ownership rising in every group does not show gaps narrowing, since urban ownership could have risen faster. The tripling of northern rural ownership covers only one region and one group.`,
        hint: 'Calculate the urban-rural gap for each region in each year, then see what happened to it.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Every group rising does not mean the gaps narrowed. Urban ownership could have risen even faster.',
          },
          1: {
            type: 'TRAP',
            why: 'This covers only rural North, so it cannot show what happened to the gap in either region.',
          },
          3: {
            type: 'METHOD',
            why: 'This compares the two regions in 1940 only. The argument is about each gap changing over the decade.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'HARD',
        passage: `| Money in wallet (USD) | Wallets turned in | Wallets returned to owner |\n| 0 | 120 | 48 |\n| 15 | 200 | 102 |\n| 100 | 80 | 58 |\n\nIn a field study, researchers handed "lost" wallets to hotel and bank clerks, saying they had found them nearby. Each wallet held a contact card and either no money, 15 US dollars, or 100 US dollars. Economist Nadia Haddad predicted that, contrary to what many people expect, clerks would be more likely to contact the owner when a wallet contained more money.`,
        stem: 'Which choice most effectively uses data from the table to support Haddad’s prediction?',
        choices: [
          'Wallets with 100 US dollars were returned at a rate of about 73 percent, versus 51 percent for 15 dollars and 40 percent for no money.',
          'More wallets containing 15 US dollars were returned to their owners (102) than wallets containing no money (48) or 100 dollars (58).',
          'The researchers turned in more wallets containing 15 US dollars (200) than wallets containing no money (120) or 100 dollars (80).',
          'Fewer than half of the wallets containing no money were returned to their owners, 48 out of 120.',
        ],
        correct: 0,
        explanation: `Because different numbers of wallets were turned in for each amount, Haddad's prediction ("more likely") must be judged by return rates. Rates: 48 ÷ 120 = 40 percent, 102 ÷ 200 = 51 percent, and 58 ÷ 80 = 72.5 percent, about 73 percent. The rate rises with the amount of money, so "Wallets with 100 US dollars were returned at a rate of about 73 percent, versus 51 percent for 15 dollars and 40 percent for no money" supports the prediction.\n\n"More wallets containing 15 US dollars were returned (102)..." uses a raw count, which is high only because the most wallets of that kind were turned in. The number turned in describes the study's design, not clerks' behavior. The empty-wallet rate alone cannot show a trend across amounts.`,
        hint: '"More likely" calls for rates. Each row has a different number of wallets.',
        traps: {
          1: {
            type: 'METHOD',
            why: 'The 15-dollar group had the most returns because it had the most wallets. Compare return rates, not raw counts.',
          },
          2: {
            type: 'TRAP',
            why: 'How many wallets the researchers turned in is the study design, not how clerks behaved.',
          },
          3: {
            type: 'TRAP',
            why: 'One group’s rate cannot show that returns rise with the amount of money. You need a comparison.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'EASY',
        passage: `Water planner Oluwaseun Bello compared average household water use per person in four cities. She noted that residents of City D, which has strict limits on lawn watering, used less than half as much water per person as residents of City A, which has no such limits.`,
        stem: 'Which choice most effectively uses data from the graph to support Bello’s statement?',
        figure: {
          file: 'command-of-evidence-quantitative-q209.svg',
          alt: 'Bar graph of average daily household water use per person, in liters: City A, 310; City B, 240; City C, 185; City D, 140.',
        },
        choices: [
          'Residents of City B used 240 liters of water per person each day, more than residents of City C.',
          'Residents of City D used 140 liters of water per person each day, less than half of the 310 liters used in City A.',
          'Residents of City C used less water per person each day (185 liters) than residents of City B did (240 liters).',
          'Residents of City D used 140 liters per person each day, and residents of City A used 260 liters.',
        ],
        correct: 1,
        explanation: `The statement compares City D with City A. Half of City A's 310 liters is 155 liters, and City D used 140 liters, which is less. "Residents of City D used 140 liters of water per person each day, less than half of the 310 liters used in City A" supports the statement.\n\nThe statements about Cities B and C are accurate but leave out the two cities the statement compares. "...residents of City A used 260 liters" misreads the City A bar, which shows 310 liters.`,
        hint: 'Find the two cities the statement compares, and check the "less than half" part.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Accurate, but the statement compares City D with City A. Cities B and C are off point.',
          },
          2: {
            type: 'TRAP',
            why: 'True, but it does not involve City D or City A, the cities in the statement.',
          },
          3: {
            type: 'MISREAD',
            why: 'The City A bar shows 310 liters, not 260. Recheck the graph.',
          },
        },
      },
      {
        id: 'q210',
        difficulty: 'HARD',
        passage: `| Language | Average age when children knew 10 nouns (months) | Average age when children knew 10 verbs (months) |\n| English | 14 | 20 |\n| Spanish | 14 | 19 |\n| Mandarin | 16 | 17 |\n| Korean | 17 | 16 |\n\nLinguist Hye-jin Kwon studied early vocabulary in children learning four languages. She hypothesized that in every language, children learn words for things (nouns) before words for actions (verbs). Kwon's data, however, do not fully support her hypothesis: for example, ______`,
        stem: 'Which choice most effectively uses data from the table to complete the example?',
        choices: [
          'children learning Mandarin knew 10 nouns at 16 months, only one month before they knew 10 verbs, at 17 months.',
          'children learning English knew 10 nouns at 14 months but did not know 10 verbs until 20 months.',
          'children learning Spanish knew 10 verbs at 19 months, one month earlier than children learning English did.',
          'children learning Korean knew 10 verbs at 16 months, slightly before they knew 10 nouns, at 17 months.',
        ],
        correct: 3,
        explanation: `The example must show children learning verbs before nouns, which conflicts with the hypothesis. Korean-learning children knew 10 verbs at 16 months and 10 nouns at 17 months, so they reached the verb milestone first. "children learning Korean knew 10 verbs at 16 months, slightly before they knew 10 nouns, at 17 months" completes the example.\n\n"children learning Mandarin knew 10 nouns... only one month before... verbs" is the tempting trap: the gap is small, but nouns still came first, so it fits the hypothesis. The English data fit the hypothesis clearly. The Spanish-versus-English verb comparison does not compare nouns with verbs at all.`,
        hint: 'A small gap still fits the hypothesis. You need a case where the order is reversed.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'A one-month gap is small, but nouns still came first. That fits the hypothesis instead of undercutting it.',
          },
          1: {
            type: 'MISREAD',
            why: 'Nouns at 14 months and verbs at 20 is exactly what the hypothesis predicts. The blank needs a counterexample.',
          },
          2: {
            type: 'TRAP',
            why: 'This compares verbs across two languages, not nouns with verbs, so it cannot test the hypothesis.',
          },
        },
      },
      {
        id: 'q211',
        difficulty: 'MEDIUM',
        passage: `Sociologist Ana Lucía Moreno studied census records from Country Q to see how the average age at which people first marry has changed since 1970. She reports that although both men and women are marrying later than in the past, the difference between men's and women's average ages at first marriage has narrowed considerably.`,
        stem: 'Which choice most effectively uses data from the graph to support Moreno’s report about the difference in ages?',
        figure: {
          file: 'command-of-evidence-quantitative-q211.svg',
          alt: 'Line graph of average age at first marriage in years. Women: 1970, 21; 1980, 22.5; 1990, 24.5; 2000, 26.5; 2010, 28.5; 2020, 30. Men: 25, 26, 27.5, 29, 30.5, 31.5.',
        },
        choices: [
          'The average age at first marriage rose for both women and men in every decade shown, from 21 and 25 in 1970 to 30 and 31.5 in 2020.',
          'In 2020, the average age at which women first married was 30 years, the highest value shown for women.',
          'In 1970, men first married about 4 years later than women on average (25 versus 21), but by 2020 the difference was only 1.5 years (31.5 versus 30).',
          'In every year shown, men’s average age at first marriage was higher than women’s, by at least 1.5 years.',
        ],
        correct: 2,
        explanation: `Moreno's point is that the difference between men's and women's ages narrowed. The gap was 25 − 21 = 4 years in 1970 and 31.5 − 30 = 1.5 years in 2020. "In 1970, men first married about 4 years later than women on average..., but by 2020 the difference was only 1.5 years" shows the narrowing.\n\nBoth ages rising supports the first part of the report, not the narrowing gap. Men's ages being higher in every year is true but says nothing about whether the gap changed. The 2020 figure for women is a single value.`,
        hint: 'Find the gap between the two lines at the start and at the end.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'True, but rising ages for both groups does not show the gap between them shrinking.',
          },
          1: {
            type: 'TRAP',
            why: 'A single value for women cannot show how the difference between men and women changed.',
          },
          3: {
            type: 'TRAP',
            why: 'True in every year, but a gap can stay the same or even grow while men stay older. This does not show narrowing.',
          },
        },
      },
    ],
    inferences: [
      {
        id: 'q201',
        difficulty: 'EASY',
        passage: `During the Antarctic winter, emperor penguins huddle together in large groups to stay warm. Temperatures inside a huddle can be far higher than on its edges, where birds are exposed to icy wind. Researchers who filmed huddles found that the birds slowly but constantly shift positions, so that penguins on the outside gradually work their way inward while others move out. This movement means that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'no single penguin has to stay on the cold outer edge of the huddle for the whole winter.',
          'the penguins at the center of a huddle never change their positions during the winter.',
          'huddling makes the Antarctic winter warmer for the entire region.',
          'most penguins prefer to stand on the windy outer edge of the huddle.',
        ],
        correct: 0,
        explanation: `The edge of a huddle is cold and windy, and the birds constantly rotate, with outer penguins working inward while others move out. That rotation means "no single penguin has to stay on the cold outer edge of the huddle for the whole winter."\n\nThe text says the birds constantly shift, so center penguins do change positions. Huddling warms the birds inside the group, not the whole region. Nothing suggests penguins prefer the edge; they work their way inward.`,
        hint: 'Think about what the rotation does for a penguin that starts on the outside.',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'The text says birds constantly shift positions, which includes moving out from the center. This contradicts it.',
          },
          2: {
            type: 'TRAP',
            why: 'Huddling warms the penguins inside the group, not the surrounding region. This goes far beyond the text.',
          },
          3: {
            type: 'TRAP',
            why: 'Outer penguins work their way inward, which suggests they do not prefer the edge. Nothing supports this.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        passage: `The Rosetta Stone, found in Egypt in 1799, carries the same official decree written three times: in Egyptian hieroglyphs, in a later Egyptian script called Demotic, and in ancient Greek. At the time, scholars could read ancient Greek easily, but no one had been able to read hieroglyphs for more than a thousand years. Because all three versions said the same thing, the stone ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'showed that ancient Greek was the oldest of the three scripts carved on it.',
          'proved that hieroglyphs had never been used for official decrees.',
          'gave scholars a way to use the Greek version as a key to working out the hieroglyphs.',
          'made it unnecessary for scholars to study the Demotic script.',
        ],
        correct: 2,
        explanation: `Scholars could read Greek but not hieroglyphs, and the stone presents the same text in both. A known version of a text placed beside an unknown version can be used to decode the unknown one. So the stone "gave scholars a way to use the Greek version as a key to working out the hieroglyphs."\n\nThe text says nothing about which script is oldest. The stone itself shows hieroglyphs being used for an official decree, which contradicts the second choice. Nothing suggests Demotic became unnecessary to study.`,
        hint: 'Scholars could read one version but not another. How could identical content help?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The text never discusses which script is oldest. This conclusion has no support in the passage.',
          },
          1: {
            type: 'MISREAD',
            why: 'The stone itself carries a decree in hieroglyphs, so this contradicts the text.',
          },
          3: {
            type: 'TRAP',
            why: 'Nothing in the text says Demotic stopped mattering. The passage focuses on the Greek and the hieroglyphs.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        passage: `For years, the farmers' market in the town of Ashford was held on Saturday mornings. This spring, it moved to Tuesday afternoons from 1:00 to 4:00 p.m. Vendors soon noticed that fewer parents shopping with school-age children came to the market, although the number of retired shoppers grew. Since most children in Ashford are in school on Tuesday afternoons, it is likely that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'the vendors began selling different kinds of produce after the market moved to Tuesday afternoons.',
          'the new schedule made it harder for families with school-age children to attend the market.',
          'retired shoppers in Ashford prefer markets that are held on Saturdays.',
          'parents in Ashford have stopped buying fresh produce altogether.',
        ],
        correct: 1,
        explanation: `The market moved to a time when most children are in school, and fewer parents with school-age children came. The logical link is that "the new schedule made it harder for families with school-age children to attend the market."\n\nRetired shoppers came more often after the move away from Saturdays, which contradicts the idea that they prefer Saturdays. The text never mentions a change in produce, and parents skipping one market does not mean they stopped buying produce altogether.`,
        hint: 'What else is happening on Tuesday afternoons for families with school-age children?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The text never mentions a change in what vendors sold. The change was in the schedule.',
          },
          2: {
            type: 'MISREAD',
            why: 'More retired shoppers came after the move to Tuesdays, which suggests the opposite of this.',
          },
          3: {
            type: 'TRAP',
            why: 'Missing one market does not mean parents stopped buying produce entirely. This is far too extreme.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        passage: `Stalagmites, the rocky columns that rise from cave floors, grow in thin layers, roughly one layer per year, as mineral-rich water drips onto them. The chemistry of each layer reflects how much rain fell that year: in drier years, a layer contains a higher proportion of a heavier form of oxygen. In a stalagmite from a cave in central India, researchers found a band of about thirty layers unusually rich in that heavier oxygen. The band dates to the same decades in which historical records describe repeated crop failures in the region. This finding suggests that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'the cave was flooded with water during the decades when the crops failed.',
          'stalagmites grow much faster during droughts than during wet periods.',
          'the region’s crop failures caused the chemical changes in the stalagmite.',
          'a long period of low rainfall may have contributed to the crop failures.',
        ],
        correct: 3,
        explanation: `Layers rich in heavier oxygen mean drier years. About thirty such layers line up with the decades of crop failures. The logical inference is that "a long period of low rainfall may have contributed to the crop failures."\n\nThe chemistry points to dry years, not flooding. The text says layers form about one per year, so it gives no reason to think stalagmites grow faster in droughts. "the region's crop failures caused the chemical changes" reverses cause and effect: rainfall shapes both the stalagmite and the harvests, and crops cannot change cave chemistry.`,
        hint: 'What do layers rich in heavier oxygen tell you about rainfall, and how might rainfall affect crops?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Heavier oxygen signals drier years, not floods. You reversed what the chemistry means.',
          },
          1: {
            type: 'TRAP',
            why: 'The text says layers form about once a year and says nothing about growth speed during droughts.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Crops cannot change cave chemistry. Rainfall affects both, so this reverses cause and effect.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        passage: `Because nineteenth-century novelist Clara Weiss published fourteen novels in just twelve years, literary historians long assumed that she wrote each of them quickly. Recently, however, archivists discovered Weiss's private notebooks. They contain detailed plot outlines and character sketches for several of her published novels, some dated as much as a decade before those novels appeared in print. This discovery suggests that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'Weiss’s rapid rate of publication may have rested on years of earlier planning rather than on fast writing alone.',
          'some of the novels published under Weiss’s name were actually written by other, less famous authors of the period.',
          'Weiss’s later novels were of lower quality than the novels she published early in her career.',
          'Weiss wrote her notebooks after her novels were published, as a record of her career.',
        ],
        correct: 0,
        explanation: `Historians assumed fast writing because the novels came out quickly. But the notebooks show detailed planning for several novels up to a decade before publication. So the quick pace of publication may reflect long preparation: "Weiss's rapid rate of publication may have rested on years of earlier planning rather than on fast writing alone."\n\nThe notebooks are dated before the novels appeared, which rules out writing them afterward. Nothing in the text suggests other authors or a decline in quality.`,
        hint: 'What does planning a novel ten years before it appears tell you about how quickly it was written?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Weiss’s own notebooks contain plans for the novels, which points to her authorship, not someone else’s.',
          },
          2: {
            type: 'TRAP',
            why: 'The text never judges the quality of the novels. This adds an evaluation the passage does not make.',
          },
          3: {
            type: 'MISREAD',
            why: 'Some notes are dated as much as a decade before publication, so they were not written afterward.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        passage: `Chili peppers contain capsaicin, the chemical that makes them taste hot to mammals. Birds, however, lack the receptor that detects capsaicin and eat chili fruits readily. The difference matters to the plant: mammals' teeth usually crush chili seeds, but seeds pass through a bird's gut intact and are dropped far from the parent plant, where they can sprout. Biologists therefore think that capsaicin likely benefits chili plants by ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'making chili fruits more nutritious and more filling for the birds that eat them and scatter their seeds.',
          'attracting mammals, which will then carry the seeds long distances before dropping them.',
          'discouraging the animals that destroy the seeds while not discouraging the animals that spread them.',
          'protecting the leaves of chili plants from insects that would otherwise feed on them.',
        ],
        correct: 2,
        explanation: `Capsaicin makes chilies taste hot to mammals, whose teeth crush seeds, but not to birds, which spread intact seeds. So capsaicin likely helps by "discouraging the animals that destroy the seeds while not discouraging the animals that spread them."\n\n"attracting mammals" reverses the effect: capsaicin repels mammals, and mammals destroy the seeds. The text says nothing about nutrition or about insects and leaves.`,
        hint: 'Which animals does capsaicin affect, and what does each kind of animal do to the seeds?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The text never mentions nutrition. Birds eat chilies because they cannot detect capsaicin, not because it nourishes them.',
          },
          1: {
            type: 'MISREAD',
            why: 'Capsaicin makes chilies taste hot to mammals, which crush the seeds. It discourages mammals rather than attracting them.',
          },
          3: {
            type: 'TRAP',
            why: 'Insects and leaves are never discussed. The text’s logic is about seeds and the animals that eat the fruit.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        passage: `When a country's currency loses value compared with other currencies, the goods the country sells abroad become cheaper for foreign buyers, while goods it buys from abroad become more expensive for its own residents. In 2015, the currency of the fictional country of Varenia lost about a quarter of its value against the currencies of its main trading partners. Economists would therefore most likely expect that, in the following year, ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'foreign tourists found it more expensive than before to pay for hotels and meals in Varenia.',
          'Varenian exporters sold more goods abroad, while Varenian residents paid more for imported goods.',
          'Varenian residents bought more imported goods because those goods had become cheaper.',
          'goods made in Varenia became more expensive for buyers in other countries.',
        ],
        correct: 1,
        explanation: `The text gives two effects of a weaker currency: exports become cheaper for foreign buyers, and imports become more expensive at home. Applied to Varenia, cheaper exports should sell more abroad, and residents should pay more for imports: "Varenian exporters sold more goods abroad, while Varenian residents paid more for imported goods."\n\nThe other choices each reverse one of these effects. A weaker currency makes Varenia cheaper for foreign tourists, makes imports more expensive rather than cheaper, and makes Varenian goods cheaper, not more expensive, for foreign buyers.`,
        hint: 'Apply the two effects in the first sentence to Varenia, one at a time.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A weaker currency makes a country cheaper for foreigners, so tourists would find Varenia less expensive, not more.',
          },
          2: {
            type: 'MISREAD',
            why: 'The text says imports become more expensive for residents when the currency weakens. This reverses it.',
          },
          3: {
            type: 'MISREAD',
            why: 'The text says a weaker currency makes exports cheaper for foreign buyers. This reverses that effect.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'HARD',
        passage: `On the Hawaiian island of Kauai, male field crickets sing to attract females, but their song also attracts a parasitic fly that lays its larvae on singing males, killing them. Within about twenty generations, most males on the island came to carry a mutation that leaves their wings unable to produce sound. Silent males cannot attract females by singing, yet researchers observed that they often gather near the few remaining singing males and meet females drawn by those songs. Since the mutation spread so quickly despite preventing males from singing, it is likely that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'female crickets on Kauai stopped responding to male songs altogether, so singing no longer gave males any advantage.',
          'the parasitic fly disappeared from Kauai soon after the mutation appeared, so silent males no longer faced any danger.',
          'silent males mated more often than singing males even before the fly arrived on the island, since they used less energy.',
          'the survival advantage of avoiding the fly outweighed the cost of being unable to sing, especially since silent males could still meet females.',
        ],
        correct: 3,
        explanation: `A mutation spreads quickly when the males carrying it leave more offspring. Silent males avoid the deadly fly, and the text shows they can still meet females by staying near singing males. So the benefit outweighed the cost: "the survival advantage of avoiding the fly outweighed the cost of being unable to sing, especially since silent males could still meet females."\n\nFemales still respond to songs, since they are "drawn by those songs." If the fly had disappeared, silent males would lose their advantage, so that would not explain the spread. Nothing in the text describes mating before the fly arrived, and without the fly there would be no reason for silent males to do better.`,
        hint: 'What did silent males gain, what did they lose, and how did they make up for the loss?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The text says females are still drawn by the remaining songs, so they did not stop responding.',
          },
          1: {
            type: 'TRAP',
            why: 'Silent males’ advantage comes from avoiding the fly. If the fly vanished, the mutation would not have spread so fast.',
          },
          2: {
            type: 'TRAP',
            why: 'The text gives no information about mating before the fly arrived. Without the fly, silence offered no benefit.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'HARD',
        passage: `In the seventeenth century, a ship's navigator could find latitude (position north or south) by measuring the angle of the sun at noon. Finding longitude (position east or west) was harder. Because Earth turns 15 degrees every hour, a navigator who knew both the local time and the time at the home port at the same moment could calculate how far east or west the ship had sailed. Local time could be found from the sun, but the pendulum clocks of the era kept poor time aboard rolling, pitching ships. It follows that until a clock that worked reliably at sea was invented, ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'navigators had great difficulty finding their longitude accurately, even though they could find their latitude.',
          'navigators were unable to determine their latitude because they could not measure the sun’s angle at sea.',
          'ships could not sail in an east or west direction at all.',
          'navigators could find their longitude accurately by consulting pendulum clocks.',
        ],
        correct: 0,
        explanation: `Longitude required the home-port time, which a navigator could know at sea only by carrying a clock. Pendulum clocks failed on moving ships, so without a reliable sea clock, longitude could not be calculated accurately. Latitude, however, came from the sun's angle, which needed no clock. So "navigators had great difficulty finding their longitude accurately, even though they could find their latitude."\n\nThe text says latitude could be found from the sun, so the second choice contradicts it. Ships could still sail east or west; they just could not measure how far. Pendulum clocks are exactly what the text says did not work at sea.`,
        hint: 'Which measurement needed a clock, and which did not?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'The text says latitude came from the sun’s angle at noon, which needed no clock. You mixed up latitude and longitude.',
          },
          2: {
            type: 'TRAP',
            why: 'The problem was measuring how far a ship had gone east or west, not sailing that way. This is far too extreme.',
          },
          3: {
            type: 'MISREAD',
            why: 'The text says pendulum clocks kept poor time on ships. They are the problem, not the solution.',
          },
        },
      },
      {
        id: 'q210',
        difficulty: 'HARD',
        passage: `In eighteenth-century Britain, most novels were published anonymously, and for a long time histories of the English novel focused mainly on a handful of famous male novelists of the period. By studying letters, publishers' account books, and other records, scholars have since identified the authors of many novels from the period. Among the novels from the 1780s whose authors are now known, more than half were written by women. This finding suggests that ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'women wrote more than half of all books of every kind published in Britain during the 1780s.',
          'women novelists of the 1780s preferred to publish anonymously more than men novelists did.',
          'the traditional picture of who was writing novels in the 1780s may not have matched who was actually writing them.',
          'eighteenth-century readers were not interested in knowing who had written the novels they read, as long as the stories entertained them.',
        ],
        correct: 2,
        explanation: `Histories of the novel long focused on a few famous male novelists, but among identified novels from the 1780s, more than half were by women. Because most novels were anonymous, the traditional picture could easily differ from reality. That supports "the traditional picture of who was writing novels in the 1780s may not have matched who was actually writing them."\n\n"women wrote more than half of all books of every kind" overreaches twice: the finding covers only novels, and only those whose authors are now known. Most novels were anonymous, so the text gives no basis for saying women preferred anonymity more than men did. The text says nothing about whether readers cared who wrote the books.`,
        hint: 'Compare the traditional focus of literary history with what scholars later found. Be careful how far the finding extends.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The finding covers only novels whose authors are known, not all books of every kind. This overgeneralizes.',
          },
          1: {
            type: 'TRAP',
            why: 'The text says most novels were anonymous but never compares how often women and men chose it.',
          },
          3: {
            type: 'TRAP',
            why: 'The text never describes what readers wanted to know. Anonymous publication alone does not show that readers did not care.',
          },
        },
      },
      {
        id: 'q211',
        difficulty: 'HARD',
        passage: `On small islands, large mammals such as elephants and deer have often evolved smaller bodies over many generations, while small mammals such as rodents have often evolved larger ones. Biologists explain the shrinking of large species by the limited food that small islands provide, and the growth of small species by the absence of predators, which removes the advantages of small size, such as being able to hide in narrow burrows. On an island that has abundant food but also many predators, biologists would therefore expect ______`,
        stem: 'Which choice most logically completes the text?',
        choices: [
          'large mammals to grow smaller and small mammals to grow larger, as on other islands.',
          'neither strong shrinking of large mammals nor strong growth of small mammals.',
          'small mammals to grow larger, since plentiful food would allow them to reach a bigger size.',
          'large mammals to grow smaller, since predators would make large bodies a disadvantage.',
        ],
        correct: 1,
        explanation: `Apply each cause separately. Large species shrink because of limited food, but this island has abundant food, so that pressure is missing. Small species grow because predators are absent, but this island has many predators, so small size stays useful. With both causes removed, biologists would expect "neither strong shrinking of large mammals nor strong growth of small mammals."\n\n"large mammals to grow smaller and small mammals to grow larger, as on other islands" ignores the island's different conditions. "small mammals to grow larger, since plentiful food..." uses food to explain growth, but the text ties growth to missing predators, and predators are present. The text links shrinking to limited food, not to predators.`,
        hint: 'Match each trend to its cause in the text, then check whether that cause is present on this island.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This repeats the usual island pattern, but this island lacks both causes: food is plentiful and predators are present.',
          },
          2: {
            type: 'METHOD',
            why: 'The text explains growth in small species by missing predators, not by food. Predators are present here.',
          },
          3: {
            type: 'METHOD',
            why: 'The text links shrinking to limited food, not to predators. With abundant food, that pressure is gone.',
          },
        },
      },
    ],
  },
};
