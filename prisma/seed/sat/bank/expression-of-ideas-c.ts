import type { SatBank } from '../types';

/** Extra expression-of-ideas items (part c). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'expression-of-ideas',
  items: {
    'rhetorical-synthesis': [
      {
        id: 'q301',
        difficulty: 'EASY',
        passage:
          "While researching a topic, a student has taken the following notes:\n• Saturn's rings are made mostly of chunks of water ice.\n• The chunks range in size from tiny grains to pieces as large as houses.\n• The main rings stretch more than 270,000 kilometers across.\n• In most places, the main rings are only about 10 meters thick.",
        stem: "The student wants to emphasize how thin Saturn's rings are compared with their width. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          "Saturn's rings are made mostly of chunks of water ice.",
          "The chunks of ice in Saturn's rings range from tiny grains to pieces as large as houses.",
          "Although Saturn's main rings stretch more than 270,000 kilometers across, in most places they are only about 10 meters thick.",
          "Saturn's main rings stretch more than 270,000 kilometers across.",
        ],
        correct: 2,
        explanation:
          'To compare thickness with width, the sentence needs both measurements. The choice beginning "Although Saturn\'s main rings stretch" sets 270,000 kilometers of width against about 10 meters of thickness. The sentence giving only the width shows how large the rings are, not how thin. The other two choices describe what the rings are made of.',
        hint: 'A comparison of thin and wide needs two numbers. Which choice has both?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This tells you what the rings are made of, not how thin they are.',
          },
          1: {
            type: 'MISREAD',
            why: 'The size of the ice chunks is a different measurement from the thickness of the rings.',
          },
          3: {
            type: 'TRAP',
            why: 'The width is here, but the thickness is missing, so the thinness never comes through.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        passage:
          'While researching a topic, a student has taken the following notes:\n• The Lantern Walk is an annual community event in the town of Harrow Falls.\n• It takes place on the first Saturday of December.\n• During the event, residents carry handmade paper lanterns along the river.\n• The first Lantern Walk, in 1987, had about 40 participants.',
        stem: 'The student wants to describe what participants do during the Lantern Walk. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'The Lantern Walk is an annual community event in Harrow Falls that began in 1987.',
          'The Lantern Walk takes place on the first Saturday of December.',
          'About 40 people took part in the first Lantern Walk in Harrow Falls in 1987.',
          'During the Lantern Walk, residents of Harrow Falls carry handmade paper lanterns along the river.',
        ],
        correct: 3,
        explanation:
          "The goal asks what participants do. Only “During the Lantern Walk, residents of Harrow Falls carry handmade paper lanterns along the river.” describes the activity. The other choices give the event's start year, its date, and the size of the first event, none of which says what people actually do.",
        hint: 'Which choice describes an action?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This tells you what kind of event it is and when it began, not what participants do.',
          },
          1: {
            type: 'MISREAD',
            why: 'The date tells you when the event happens, not what happens during it.',
          },
          2: {
            type: 'MISREAD',
            why: 'The number of first participants is history. It does not describe the activity.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'EASY',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Shield volcanoes, such as Mauna Loa in Hawaii, have broad, gently sloping sides.\n• They form from runny lava that flows long distances.\n• Stratovolcanoes, such as Mount Fuji in Japan, have steep, cone-shaped sides.\n• They form from thick lava and ash that pile up near the vent.',
        stem: 'The student wants to emphasize a difference in shape between the two types of volcanoes. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Shield volcanoes such as Mauna Loa have broad, gently sloping sides, while stratovolcanoes such as Mount Fuji have steep, cone-shaped sides.',
          'Stratovolcanoes, such as Mount Fuji in Japan, form from thick lava and ash that pile up near the vent.',
          'Mauna Loa is a shield volcano in Hawaii, and Mount Fuji is a stratovolcano in Japan.',
          'Shield volcanoes form from runny lava that flows long distances.',
        ],
        correct: 0,
        explanation:
          'A difference in shape needs both volcano types and a description of each shape. The first choice contrasts "broad, gently sloping sides" with "steep, cone-shaped sides." The sentence naming Mauna Loa and Mount Fuji mentions both types but says nothing about shape. The other two sentences describe how only one type forms.',
        hint: 'Find the choice that describes what each type of volcano looks like.',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'This explains how one type forms. It does not compare the shapes of the two types.',
          },
          2: {
            type: 'TRAP',
            why: 'Both types are named, but their shapes are never described, so no difference in shape appears.',
          },
          3: {
            type: 'MISREAD',
            why: 'This covers only shield volcanoes and how they form, not the shape of both types.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'EASY',
        passage:
          'While researching a topic, a student has taken the following notes:\n• *Rivers of Ink* is a 2020 documentary directed by Paulo Mendes.\n• It follows a group of calligraphers in Lisbon over one year.\n• The film was shot entirely in black and white.\n• It won an audience award at a film festival in Toronto.',
        stem: 'The student wants to describe the subject of the documentary. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          '*Rivers of Ink*, a 2020 documentary directed by Paulo Mendes, was shot entirely in black and white.',
          "Paulo Mendes's 2020 documentary *Rivers of Ink* follows a group of calligraphers in Lisbon over one year.",
          '*Rivers of Ink* won an audience award at a film festival in Toronto.',
          'Paulo Mendes directed a documentary in 2020 that won an audience award.',
        ],
        correct: 1,
        explanation:
          "The subject of a documentary is who or what it is about. “Paulo Mendes's 2020 documentary *Rivers of Ink* follows a group of calligraphers in Lisbon over one year.” states that subject. The black-and-white detail describes the film's style, and the award sentences describe its reception. None of them says what the film is about.",
        hint: 'Ask "What is the film about?"',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Black and white is the film’s style. It does not tell you what the film is about.',
          },
          2: {
            type: 'MISREAD',
            why: 'The award shows how the film was received, not what its subject is.',
          },
          3: {
            type: 'MISREAD',
            why: 'This names the director and an award, but not who or what the documentary follows.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        passage:
          "While researching a topic, a student has taken the following notes:\n• A geode is a hollow rock lined with crystals.\n• Geodes often begin as gas bubbles in cooling lava or as cavities in sedimentary rock.\n• Over thousands of years, groundwater carrying dissolved minerals seeps into the cavity.\n• As the minerals settle out of the water, crystals slowly build up on the cavity's walls.\n• Many geodes are found in Iowa, Brazil, and Mexico.",
        stem: 'The student wants to explain how the crystals inside a geode form. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'A geode is a hollow rock lined with crystals, and many geodes are found in Iowa, Brazil, and Mexico.',
          'Geodes often begin as gas bubbles in cooling lava or as cavities in sedimentary rock.',
          'The crystals in a geode form as groundwater carrying dissolved minerals seeps into a cavity in the rock and the minerals slowly build up on its walls.',
          'Geodes, hollow rocks lined with crystals, can begin as gas bubbles in cooling lava.',
        ],
        correct: 2,
        explanation:
          'The goal is the formation of the crystals specifically. The choice describing groundwater seeping in and minerals building up on the walls explains that process. The two choices about gas bubbles and cavities are tempting because they describe how a geode begins, but that is how the hollow forms, not how the crystals grow inside it. The sentence about where geodes are found does not describe a process at all.',
        hint: 'How the hollow forms and how the crystals form are two different steps. Which step does the goal ask about?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This defines geodes and tells where they are found. No process of crystal formation is described.',
          },
          1: {
            type: 'TRAP',
            why: 'This explains how the empty cavity begins, an earlier step, not how the crystals grow inside it.',
          },
          3: {
            type: 'TRAP',
            why: 'Crystals are mentioned in the definition, but the process described is the bubble forming, not the crystals.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        passage:
          "While researching a topic, a student has taken the following notes:\n• Novelist Rafael Ostrowski is best known for his mystery series set in Kraków.\n• His 2022 novel *The Glassblower's Daughter* is his first historical novel.\n• It is set in Venice in the 1920s.\n• The novel centers on a young woman who must choose between continuing her family's glassmaking business and pursuing a career as a scientist.",
        stem: "The student wants to describe the novel's central conflict to an audience already familiar with Ostrowski. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          "Rafael Ostrowski, a novelist best known for his mystery series set in Kraków, published *The Glassblower's Daughter* in 2022.",
          "*The Glassblower's Daughter*, Ostrowski's first historical novel, is set in Venice in the 1920s.",
          'Rafael Ostrowski, who is best known for his mystery series set in Kraków, wrote a 2022 novel about a young woman in 1920s Venice.',
          "In *The Glassblower's Daughter*, Ostrowski's 2022 novel, a young woman must choose between continuing her family's glassmaking business and pursuing a career as a scientist.",
        ],
        correct: 3,
        explanation:
          'A central conflict is the main problem or dilemma that a character faces. Only the last choice states it: the young woman must choose between the family business and science. It also refers to Ostrowski without introducing him, which suits readers who already know him. The two choices that describe him as "best known for his mystery series" spend words on an introduction this audience does not need, and neither gives the conflict. The choice about the setting tells where and when, not what the struggle is.',
        hint: 'What problem does the main character face? Also, does this audience need Ostrowski introduced?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This introduces Ostrowski to readers who already know him and never describes the novel’s conflict.',
          },
          1: {
            type: 'TRAP',
            why: 'Setting is where and when the story happens, not the central problem the character faces.',
          },
          2: {
            type: 'TRAP',
            why: 'This names the main character’s situation but not her dilemma, and it reintroduces an author the audience knows.',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Sequoyah was a Cherokee silversmith.\n• In 1821, he completed a writing system for the Cherokee language.\n• The system uses more than 80 characters, each representing a syllable.\n• Within a few years, thousands of Cherokee people had learned to read and write using it.\n• In 1828, the *Cherokee Phoenix*, a newspaper printed in Cherokee and English, began publication.',
        stem: 'The student wants to emphasize how quickly the writing system was adopted. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          "Within a few years of Sequoyah's completion of the Cherokee writing system in 1821, thousands of Cherokee people had learned to read and write with it.",
          'Sequoyah, a Cherokee silversmith, completed a writing system for the Cherokee language in 1821.',
          "Sequoyah's writing system for the Cherokee language uses more than 80 characters, each representing a syllable.",
          'In 1828, the *Cherokee Phoenix*, a newspaper printed in Cherokee and English, began publication.',
        ],
        correct: 0,
        explanation:
          'Speed of adoption requires a time frame and evidence of widespread use. The first choice gives both: "within a few years" of 1821, "thousands" had learned the system. The newspaper sentence is tempting because a Cherokee newspaper suggests many readers, but it never links the paper to the writing system\'s spread or says how fast it happened. The other choices describe who created the system and how it works.',
        hint: '"How quickly" needs a time span and a sign that many people used the system.',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'This says who created the system and when, but nothing about how fast people adopted it.',
          },
          2: {
            type: 'MISREAD',
            why: 'The number of characters describes how the system works, not how quickly it spread.',
          },
          3: {
            type: 'TRAP',
            why: 'A newspaper hints at readers, but this never connects it to the system’s spread or says how fast that happened.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• In 2010, the town of Bellmont had 3 public charging stations for electric vehicles.\n• By 2020, it had 48.\n• Over the same decade, the number of electric vehicles registered in Bellmont grew from about 120 to about 2,900.\n• The town plans to add 30 more charging stations by 2026.',
        stem: 'The student wants to emphasize the growth in the number of electric vehicles in Bellmont. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Bellmont plans to add 30 more public charging stations by 2026.',
          'Between 2010 and 2020, the number of electric vehicles registered in Bellmont rose from about 120 to about 2,900.',
          'Between 2010 and 2020, the number of public charging stations in Bellmont grew from 3 to 48.',
          'In 2020, Bellmont had 48 public charging stations for electric vehicles.',
        ],
        correct: 1,
        explanation:
          "The goal is growth in vehicles, so the sentence must show how the number of cars changed. The choice giving the rise from about 120 to about 2,900 vehicles does that. The choice about charging stations growing from 3 to 48 is the main trap: it shows growth, but of chargers, not vehicles. The other choices give one year's charger count and a future plan.",
        hint: 'Several choices show growth. Make sure the one you pick is growth in the right thing.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This is a future plan for chargers, not past growth in the number of vehicles.',
          },
          2: {
            type: 'MISREAD',
            why: 'This shows growth, but in charging stations, not in electric vehicles.',
          },
          3: {
            type: 'MISREAD',
            why: 'One year’s number of chargers shows no growth, and it counts stations, not vehicles.',
          },
        },
      },
      {
        id: 'q309',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• The olinguito is a small mammal in the raccoon family.\n• It lives in the cloud forests of Colombia and Ecuador.\n• It was identified as a distinct species in 2013.\n• Before then, olinguitos in museum collections had been mistaken for a related animal, the olingo.',
        stem: 'The student wants to explain why the olinguito was not recognized as a distinct species until 2013. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'The olinguito, a small mammal in the raccoon family, lives in the cloud forests of Colombia and Ecuador.',
          'In 2013, the olinguito was identified as a distinct species.',
          'Until it was identified as a distinct species in 2013, the olinguito had been mistaken for a related animal, the olingo.',
          'The olinguito, which was identified as a distinct species in 2013, is a member of the raccoon family.',
        ],
        correct: 2,
        explanation:
          'The goal asks why recognition came so late, so the sentence needs a reason. Only the choice stating that olinguitos "had been mistaken for a related animal, the olingo" provides one. The choices that mention 2013 state when the species was identified but not why it took that long. The sentence about its family and habitat describes the animal without addressing its late recognition.',
        hint: 'Look for a reason, not just a date.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This describes the animal and its habitat. It does not explain why it went unrecognized.',
          },
          1: {
            type: 'TRAP',
            why: 'This gives the year it was identified, but not why identification took until then.',
          },
          3: {
            type: 'TRAP',
            why: 'The date and its family are accurate, but the reason (being confused with the olingo) is missing.',
          },
        },
      },
      {
        id: 'q310',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• In 2019, transit planners in the city of Corland redesigned the bus network.\n• The old network had 62 routes, many of which wound through neighborhoods and ran every 30 to 60 minutes.\n• The new network has 38 routes, most of them straight lines along major streets.\n• Planners wanted buses on the busiest routes to arrive at least every 15 minutes.\n• Ridership rose 11 percent in the first year.',
        stem: 'The student wants to explain what the planners hoped to achieve with the redesign. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          "Corland's 2019 redesign reduced the number of bus routes from 62 to 38.",
          'In the first year after Corland redesigned its bus network, ridership rose 11 percent.',
          "Most of the 38 routes in Corland's new bus network run in straight lines along major streets.",
          "In redesigning Corland's bus network, planners aimed to have buses on the busiest routes arrive at least every 15 minutes.",
        ],
        correct: 3,
        explanation:
          'What planners "hoped to achieve" is their aim, stated in the notes as buses arriving at least every 15 minutes on the busiest routes. The last choice states that aim. The ridership increase is tempting, but it is an outcome measured after the redesign, not what the planners set out to do. The other two choices describe changes the redesign made, not the goal behind them.',
        hint: 'An aim is what planners wanted before the change. An outcome is what happened after. Which does the goal ask for?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Cutting routes is what the redesign did, not what planners were trying to achieve.',
          },
          1: {
            type: 'TRAP',
            why: 'Higher ridership is a result measured afterward. The notes never say it was the planners’ aim.',
          },
          2: {
            type: 'MISREAD',
            why: 'Straight routes describe the new network’s design, not the purpose behind it.',
          },
        },
      },
      {
        id: 'q311',
        difficulty: 'HARD',
        passage:
          "While researching a topic, a student has taken the following notes:\n• Biologist Hana Petrov hypothesized that desert ants measure distance by counting their steps.\n• She trained ants to walk from their nest to a feeder 10 meters away.\n• At the feeder, she lengthened some ants' legs by attaching tiny stilts and shortened other ants' legs.\n• On the way home, ants on stilts overshot the nest, while ants with shortened legs stopped short of it.",
        stem: "The student wants to present Petrov's hypothesis and the result that supported it. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          'Petrov hypothesized that desert ants measure distance by counting their steps, and the ants she fitted with stilts did overshoot their nest on the way home, while ants with shortened legs stopped short.',
          'Petrov trained desert ants to walk 10 meters to a feeder and then lengthened or shortened their legs before they returned to the nest.',
          'When Petrov fitted desert ants with stilts, they overshot their nest on the way home, while ants with shortened legs stopped short of it.',
          'To test whether desert ants measure distance by counting their steps, Petrov altered the legs of ants that had walked to a feeder 10 meters from their nest.',
        ],
        correct: 0,
        explanation:
          'The goal has two parts: the hypothesis (ants count steps) and the supporting result (longer legs overshoot, shorter legs fall short). Only the first choice contains both. The choice beginning "To test whether" is the hardest trap: it states the hypothesis and the method, but stops before the result. The choice beginning "When Petrov fitted" gives the result without the hypothesis it supports. The choice about training ants describes only the method.',
        hint: 'A hypothesis, a method, and a result are three different things. The goal asks for exactly two of them.',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'This is only the method. Neither the hypothesis nor the result appears.',
          },
          2: {
            type: 'TRAP',
            why: 'This is the result, but without the step-counting hypothesis a reader cannot see what it supports.',
          },
          3: {
            type: 'TRAP',
            why: 'The hypothesis and method are here, but the result that supported the hypothesis is missing.',
          },
        },
      },
      {
        id: 'q312',
        difficulty: 'HARD',
        passage:
          "While researching a topic, a student has taken the following notes:\n• Lake Baikal, in Siberia, is the deepest lake in the world, reaching about 1,640 meters.\n• It holds about 20 percent of the world's unfrozen fresh surface water.\n• Lake Tanganyika in Africa, the second-deepest lake, reaches about 1,470 meters.\n• Lake Baikal is home to the Baikal seal, one of only a few seal species that live only in fresh water.",
        stem: "The student wants to emphasize Lake Baikal's importance as a source of fresh water to an audience unfamiliar with the lake. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          "Lake Baikal holds about 20 percent of the world's unfrozen fresh surface water.",
          "Lake Baikal, a lake in Siberia that is the deepest in the world, holds about 20 percent of the world's unfrozen fresh surface water.",
          "Lake Baikal, a lake in Siberia, reaches a depth of about 1,640 meters, deeper than Africa's Lake Tanganyika.",
          'Lake Baikal, the deepest lake in the world, is home to the Baikal seal, one of only a few seal species that live only in fresh water.',
        ],
        correct: 1,
        explanation:
          'Two requirements: show the lake\'s importance for fresh water, and identify the lake for readers who have never heard of it. The choice that describes Baikal as "a lake in Siberia that is the deepest in the world" and gives the 20 percent figure does both. The choice with the 20 percent figure alone makes the right point but never tells an unfamiliar reader what or where Baikal is. The depth comparison identifies the lake but is about depth, not water supply. The seal sentence highlights wildlife, not fresh water as a resource.',
        hint: 'One choice makes the right point but assumes the reader already knows the lake. Which one also identifies it?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The 20 percent figure is the right point, but a reader who has never heard of Baikal is not told what or where it is.',
          },
          2: {
            type: 'MISREAD',
            why: 'This identifies the lake, but it emphasizes depth, not its importance as a source of fresh water.',
          },
          3: {
            type: 'TRAP',
            why: 'A freshwater seal sounds related, but it is about wildlife, not the lake’s share of the world’s fresh water.',
          },
        },
      },
      {
        id: 'q313',
        difficulty: 'HARD',
        passage:
          'While researching a topic, a student has taken the following notes:\n• In 2019, the Westvale Public Library eliminated late fees on overdue books.\n• Over the next year, the number of active library cardholders rose by 14 percent.\n• Library director Omar Sayegh concluded that late fees had been discouraging people from using the library.\n• During the same year, the library also extended its weekend hours.\n• Sayegh acknowledges that the longer hours may have contributed to the increase.',
        stem: "The student wants to present Sayegh's conclusion while acknowledging another possible explanation for the increase in cardholders. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          'After the Westvale Public Library eliminated late fees in 2019, the number of active cardholders rose by 14 percent over the next year.',
          'Library director Omar Sayegh concluded that late fees had been discouraging people from using the Westvale Public Library.',
          "Sayegh concluded that late fees had discouraged people from using the library, though he acknowledges that the library's extended weekend hours may also have contributed to the 14 percent rise in active cardholders.",
          'In the year after it eliminated late fees, the Westvale Public Library also extended its weekend hours, which may have contributed to a rise in active cardholders.',
        ],
        correct: 2,
        explanation:
          'The goal has two parts: Sayegh\'s conclusion (late fees discouraged library use) and an alternative explanation (longer weekend hours). The choice beginning "Sayegh concluded" and continuing with "though he acknowledges" includes both. The sentence stating only his conclusion omits the alternative. The sentence about extended hours gives the alternative but not his conclusion. The sentence about the 14 percent rise reports the data without either the conclusion or the alternative.',
        hint: "You need Sayegh's explanation and a competing one in the same sentence.",
        traps: {
          0: {
            type: 'TRAP',
            why: 'This reports the increase but neither Sayegh’s conclusion nor the other possible cause.',
          },
          1: {
            type: 'TRAP',
            why: 'His conclusion is here, but the competing explanation, the longer weekend hours, is left out.',
          },
          3: {
            type: 'TRAP',
            why: 'This gives the alternative explanation, but Sayegh’s own conclusion about late fees is missing.',
          },
        },
      },
      {
        id: 'q314',
        difficulty: 'HARD',
        passage:
          "While researching a topic, a student has taken the following notes:\n• Sculptors Mira Tanaka and Joel Brandt both work with discarded aluminum cans.\n• Tanaka flattens the cans and stitches them into large, flexible sheets that hang like fabric.\n• Brandt melts the cans down and casts the metal into solid, heavy figures.\n• Both artists say they want viewers to think about waste.\n• Tanaka's work has been exhibited in Tokyo and Paris; Brandt's has been exhibited in Chicago.",
        stem: "The student wants to emphasize how the two artists' techniques differ despite their shared material. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          'Tanaka and Brandt are sculptors who both work with discarded aluminum cans and want viewers to think about waste.',
          "Tanaka's work has been exhibited in Tokyo and Paris, whereas Brandt's has been exhibited in Chicago.",
          'Tanaka flattens discarded aluminum cans and stitches them into large, flexible sheets that hang like fabric.',
          'Although both sculptors work with discarded aluminum cans, Tanaka flattens the cans and stitches them into flexible sheets, while Brandt melts them down and casts solid figures.',
        ],
        correct: 3,
        explanation:
          'The goal has two parts: the shared material and a difference in technique. The last choice names the shared cans and then contrasts flattening and stitching with melting and casting. The sentence about exhibitions shows a difference, but in where the work has been shown, not in how it is made. The sentence about shared material and purpose stresses only similarities. The sentence about Tanaka describes one technique with nothing to contrast it with.',
        hint: 'A difference "despite" a shared material needs the material plus each artist\'s method.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This gives only what the artists share. No difference in technique is shown.',
          },
          1: {
            type: 'TRAP',
            why: 'This is a difference, but in where their work was shown, not in the techniques they use.',
          },
          2: {
            type: 'TRAP',
            why: 'Tanaka’s technique is described well, but Brandt’s is missing, so there is no contrast.',
          },
        },
      },
      {
        id: 'q315',
        difficulty: 'HARD',
        passage:
          "While researching a topic, a student has taken the following notes:\n• Whistled languages are forms of spoken languages in which speakers whistle words instead of voicing them.\n• Silbo Gomero, used on La Gomera in Spain's Canary Islands, is a whistled form of Spanish.\n• A whistled form of Turkish is used in the village of Kuşköy.\n• Whistled speech can be understood at distances of several kilometers, far beyond the range of shouting.\n• Most whistled languages developed in mountainous areas or dense forests, where people live far apart.",
        stem: 'The student wants to suggest a likely reason that whistled languages developed where they did. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Whistled speech, which can be understood several kilometers away, far beyond the range of shouting, developed mostly in mountainous areas or dense forests, where people live far apart.',
          'Most whistled languages developed in mountainous areas or dense forests, where people live far apart.',
          'Whistled speech can be understood at distances of several kilometers, far beyond the range of shouting.',
          "Whistled languages, such as Silbo Gomero in Spain's Canary Islands and a whistled form of Turkish in Kuşköy, are forms of spoken languages in which speakers whistle words instead of voicing them.",
        ],
        correct: 0,
        explanation:
          "A reason connects what whistling does well with the places where it arose. The first choice links whistled speech's range (several kilometers) to the settings where it developed (areas where people live far apart), which suggests why it was useful there. The choice stating only where whistled languages developed is the strongest trap: it describes the places but leaves out the long range that explains their appeal. The sentence about range gives the advantage but not the places. The sentence about Silbo Gomero and Kuşköy gives examples, not a reason.",
        hint: 'A reason needs two facts brought together: what whistling is good at, and what these places are like.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'This tells you where whistled languages developed but not what made whistling useful there: its long range.',
          },
          2: {
            type: 'TRAP',
            why: 'Long range is the advantage, but without the places where people live far apart, no reason for the location emerges.',
          },
          3: {
            type: 'MISREAD',
            why: 'This defines whistled languages and gives examples. It offers no reason for where they developed.',
          },
        },
      },
      {
        id: 'q316',
        difficulty: 'HARD',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Researchers led by geographer Inês Barros studied temperatures on 300 city blocks in Lisbon.\n• Blocks with at least 40 percent tree canopy cover were up to 5°C cooler on summer afternoons than blocks with little canopy.\n• The cooling effect of trees increased sharply once canopy cover passed 40 percent.\n• Barros recommends that cities aim for at least 40 percent canopy cover on every block.',
        stem: "The student wants to present Barros's practical recommendation and the finding on which it is based. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          "Barros's team found that city blocks with at least 40 percent tree canopy cover were up to 5°C cooler on summer afternoons than blocks with little canopy.",
          'Barros recommends that cities aim for at least 40 percent tree canopy cover on every block, the point at which her team found that the cooling effect of trees increases sharply.',
          'In a study of 300 city blocks in Lisbon, researchers led by Inês Barros measured how tree canopy cover affects temperatures on summer afternoons.',
          'Barros recommends that cities aim for at least 40 percent tree canopy cover on every block.',
        ],
        correct: 1,
        explanation:
          'The goal has two parts: the recommendation (at least 40 percent canopy) and the finding behind it (cooling increases sharply past 40 percent). The choice beginning "Barros recommends… the point at which" includes both. The choice stating only the recommendation omits its basis. The finding that well-shaded blocks were up to 5°C cooler is a result, but it is presented without any recommendation. The sentence about studying 300 blocks describes the method.',
        hint: 'Find the choice that tells you what Barros advises and why that number was chosen.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This is a strong finding, but no recommendation is presented, so half the goal is missing.',
          },
          2: {
            type: 'MISREAD',
            why: 'This describes what the researchers studied, not their recommendation or its basis.',
          },
          3: {
            type: 'TRAP',
            why: 'The recommendation is here, but the finding it is based on (cooling jumps past 40 percent) is missing.',
          },
        },
      },
    ],
    transitions: [
      {
        id: 'q301',
        difficulty: 'EASY',
        passage:
          'Most spiders spin webs to catch their prey. ______ jumping spiders hunt by stalking insects and leaping onto them from many times their own body length away.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['For example,', 'Therefore,', 'Additionally,', 'In contrast,'],
        correct: 3,
        explanation:
          'The first sentence describes how "most spiders" hunt (with webs); the second describes spiders that hunt a different way (by leaping). “In contrast,” signals that difference. “For example,” would make jumping spiders an example of web spinners, which they are not. “Therefore,” would mean other spiders\' webs cause jumping spiders to leap. “Additionally,” would add a similar point rather than an exception.',
        hint: 'Do jumping spiders catch prey the way most spiders do?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Jumping spiders do not use webs, so they cannot be an example of spiders that spin webs.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Other spiders’ webs do not cause jumping spiders to leap. "Therefore" signals a result.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Additionally" adds more of the same, but jumping spiders break the pattern.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        passage:
          'Glass can crack if it is heated or cooled too quickly. ______ glassblowers place finished pieces in a special oven called an annealer, where the glass cools slowly over many hours.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Therefore,', 'However,', 'For example,', 'Similarly,'],
        correct: 0,
        explanation:
          'Glassblowers cool their work slowly because fast cooling can crack glass. The second sentence is a response to the problem in the first, so “Therefore,” fits. “However,” would set the two sentences against each other. “For example,” would make the annealer an example of glass cracking. “Similarly,” would present the oven as a parallel fact rather than a consequence.',
        hint: 'Why would glassblowers cool glass so slowly?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'Slow cooling responds to the risk of cracking. It does not go against it.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The annealer is a solution to cracking, not an example of it.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Similarly" signals a parallel point, but the oven is used because of the cracking risk.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'EASY',
        passage:
          'Many inventions were discovered by accident. ______ in 1945, engineer Percy Spencer noticed that a candy bar in his pocket had melted while he was working near a radar device, an observation that led to the microwave oven.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Instead,', 'For example,', 'Afterward,', 'In contrast,'],
        correct: 1,
        explanation:
          "The first sentence makes a general claim (many inventions were accidental); the second describes one accidental discovery. “For example,” introduces that specific case. “Instead,” and “In contrast,” signal replacement or opposition, but Spencer's story supports the claim. “Afterward,” would place his discovery after the general claim in time, which makes no sense.",
        hint: 'How does the microwave story relate to the first sentence?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Spencer’s discovery does not replace anything. It is a case of an accidental invention.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The first sentence is a general claim, not an event, so nothing can come "afterward."',
          },
          3: {
            type: 'CONCEPT',
            why: 'The microwave story supports the claim about accidental inventions. Nothing is contrasted.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'EASY',
        passage:
          "The city's new public library has more than 200 computers available for free use. ______ it offers free classes in subjects ranging from coding to resume writing.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Nevertheless,', 'For this reason,', 'In addition,', 'In other words,'],
        correct: 2,
        explanation:
          'The text lists two separate services the library offers: free computers and free classes. “In addition,” adds a second point of the same kind. “Nevertheless,” signals contrast, but both are benefits. “For this reason,” would mean the computers cause the library to offer classes. “In other words,” would mean the classes restate the computers, which they do not.',
        hint: 'Is the second sentence another service, a result, or a restatement?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Both sentences describe free services, so there is nothing to contrast.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Having computers does not cause the library to offer classes. They are two separate services.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Free classes are a different service, not a restatement of free computers.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        passage:
          'In 1799, French soldiers in Egypt discovered a carved stone slab inscribed with the same decree in three scripts: hieroglyphic, Demotic, and ancient Greek. ______ scholars used the Greek text, which they could already read, to begin deciphering the hieroglyphs.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['In contrast,', 'For example,', 'Similarly,', 'Subsequently,'],
        correct: 3,
        explanation:
          "The text moves forward in time: first the stone was found, and then scholars used it to decipher hieroglyphs. “Subsequently,” signals that later step. “In contrast,” suggests an opposing idea, but the scholars' work builds on the discovery. “For example,” would make deciphering an example of finding the stone. “Similarly,” would present the decipherment as a parallel event rather than what came next.",
        hint: 'Which happened first, the discovery or the deciphering?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The scholars’ work builds on the discovery rather than opposing it.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Deciphering hieroglyphs is not an example of finding a stone. It is what happened next.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Similarly" signals a parallel event, but the decipherment follows from and after the discovery.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        passage:
          "Economists describe the region's labor market as tight. ______ employers there have more job openings than there are available workers to fill them.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['In other words,', 'For instance,', 'Nonetheless,', 'Previously,'],
        correct: 0,
        explanation:
          'The first sentence uses an economic term, "tight" labor market, and the second explains what it means: more openings than workers. “In other words,” introduces a restatement in plainer language. “For instance,” would present the second sentence as one example, but it defines the whole condition. “Nonetheless,” signals contrast where the two sentences agree. “Previously,” would place the job openings in the past, but the text describes the present.',
        hint: 'Does the second sentence add a new idea or explain what "tight" means?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The second sentence defines what "tight" means for the whole market. It is not one example of it.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The two sentences agree. "Nonetheless" signals a contrast that is not there.',
          },
          3: {
            type: 'MISREAD',
            why: 'Both sentences describe the market now, so a past-time word does not fit.',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'MEDIUM',
        passage:
          'The Sahara is often pictured as an endless sea of sand dunes. Dunes, ______ cover only about a quarter of the desert; most of the Sahara consists of rocky plateaus, gravel plains, and mountains.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['moreover,', 'however,', 'for example,', 'therefore,'],
        correct: 1,
        explanation:
          'The first sentence gives a popular image (a sea of dunes); the second says dunes actually cover only a quarter of the desert. That contrast calls for “however,”. “moreover,” would add support to the popular image, but the facts contradict it. “for example,” would make limited dune cover an example of an endless sea of dunes. “therefore,” would mean the popular image causes the dunes to be limited.',
        hint: 'Does the second sentence support or correct the popular picture of the Sahara?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"moreover" adds support, but dunes covering only a quarter of the desert goes against the popular image.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Limited dunes are not an example of an endless sea of dunes. They are the opposite.',
          },
          3: {
            type: 'CONCEPT',
            why: 'How people picture the Sahara does not cause how much of it is dunes.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'MEDIUM',
        passage:
          'Unlike most fish, Antarctic icefish have no hemoglobin, the red protein that carries oxygen in the blood of other vertebrates. ______ their blood is nearly transparent rather than red.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['For example,', 'However,', 'Hence,', 'Moreover,'],
        correct: 2,
        explanation:
          'Hemoglobin is described as "the red protein" in blood, so lacking it explains why icefish blood is clear. The second sentence is a result of the first, signaled by “Hence,”. “However,” would mean clear blood is surprising given the missing hemoglobin, but it is expected. “For example,” would make clear blood an example of lacking hemoglobin. “Moreover,” would add an unrelated fact rather than a consequence.',
        hint: 'What makes most blood red?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Clear blood is a consequence of having no hemoglobin, not an example of it.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Without the red protein, clear blood is what you would expect. Nothing is contrasted.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Moreover" treats clear blood as a separate fact, missing that it results from having no hemoglobin.',
          },
        },
      },
      {
        id: 'q309',
        difficulty: 'MEDIUM',
        passage:
          'Some plants depend on fire to reproduce. ______ the cones of some lodgepole pines are sealed shut with resin and open to release their seeds only when heated by a wildfire.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Still,', 'Consequently,', 'Similarly,', 'For instance,'],
        correct: 3,
        explanation:
          'The first sentence makes a general claim (some plants need fire to reproduce); the second describes one such plant. “For instance,” introduces an example. “Still,” signals that something holds despite the first sentence, but the lodgepole pine supports it. “Consequently,” would mean the general claim causes the cones to be sealed. “Similarly,” would present the pine as a separate, parallel case rather than an example of the claim.',
        hint: 'Is the lodgepole pine one of the plants described in the first sentence?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The pine supports the first sentence. "Still" means "despite that," which does not fit.',
          },
          1: {
            type: 'CONCEPT',
            why: 'A general statement about plants does not cause pine cones to be sealed with resin.',
          },
          2: {
            type: 'TRAP',
            why: 'The pine is not a parallel to the claim. It is one of the plants the claim is about.',
          },
        },
      },
      {
        id: 'q310',
        difficulty: 'HARD',
        passage:
          'Some city council members oppose turning the old rail yard into a park, arguing that the land would generate more tax revenue if it were sold to developers. ______ a park will not bring in property taxes the way new apartment buildings would. But studies of similar projects suggest that parks raise the value of nearby homes, and the added taxes on those homes can make up much of the lost revenue.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Granted,', 'Therefore,', 'For example,', 'Likewise,'],
        correct: 0,
        explanation:
          "The sentence at the blank agrees with part of the council members' point (a park itself pays no property taxes), and the next sentence pushes back with \"But.\" Acknowledging a point before countering it is a concession, so “Granted,” fits. “Therefore,” is tempting because the sentence seems to follow from the council's argument, but it is the author's own admission set up for a rebuttal, not a conclusion. “For example,” would make it an example of the council's claim, and “Likewise,” would make it a parallel point.",
        hint: 'Notice the "But" that follows. What is the author doing just before disagreeing?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The sentence is not a conclusion drawn from the council’s argument. It is the author granting a point before "But."',
          },
          2: {
            type: 'CONCEPT',
            why: 'This restates the council’s concern in the author’s voice; it is not a specific instance of it.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Likewise" signals a separate parallel point, but this sentence concedes the same point the council made.',
          },
        },
      },
      {
        id: 'q311',
        difficulty: 'HARD',
        passage:
          'The Voyager 1 spacecraft, launched in 1977, was designed to operate for about five years. It has far outlasted that plan. ______ more than four decades after its launch, it is still sending data back to Earth from interstellar space.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Nevertheless,', 'Indeed,', 'In contrast,', 'For this reason,'],
        correct: 1,
        explanation:
          'The second sentence claims Voyager 1 has far outlasted its plan, and the third backs up and intensifies that claim with a striking fact: it still works after more than forty years. “Indeed,” introduces information that reinforces what was just said. “Nevertheless,” and “In contrast,” are tempting if you compare the third sentence with the five-year design, but the sentence right before the blank already made that turn; the third sentence agrees with it. “For this reason,” would mean outlasting the plan causes it to keep sending data.',
        hint: 'Compare the last sentence with the sentence right before the blank, not with the first one.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'You may be contrasting with the five-year plan, but the sentence just before already did that. This one agrees with it.',
          },
          2: {
            type: 'TRAP',
            why: 'Still sending data supports "far outlasted that plan." There is no contrast with the sentence before the blank.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Outlasting the plan is not the cause of still sending data. The last sentence is evidence of it.',
          },
        },
      },
      {
        id: 'q312',
        difficulty: 'HARD',
        passage:
          'Rice paddies, wetlands, and cattle all release methane, a powerful greenhouse gas. So do landfills, where buried food scraps decompose without oxygen, and natural gas pipelines, which can leak. ______ methane comes from a wide range of sources, both natural and human-made.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['For instance,', 'Even so,', 'In short,', 'Instead,'],
        correct: 2,
        explanation:
          'The first two sentences list many specific sources of methane; the last sentence sums them up as "a wide range of sources." “In short,” introduces a brief summary of what came before. “For instance,” is tempting because the passage contains examples, but the blank comes before the general statement, not before an example; the examples have already been given. “Even so,” and “Instead,” signal contrast or replacement, but the summary agrees with the list.',
        hint: 'Is the final sentence a specific case or a summary of the cases already listed?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The examples came first. The final sentence is the general summary, not another example.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The final sentence agrees with the list of sources. Nothing happens "despite" it.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The summary does not replace the list of sources. It sums them up.',
          },
        },
      },
      {
        id: 'q313',
        difficulty: 'HARD',
        passage:
          'Many people assume that chameleons change color mainly to blend in with their surroundings. Research suggests that camouflage is rarely the main purpose. ______ chameleons shift colors chiefly to communicate, flashing bright patterns at rivals and potential mates, and to control their body temperature.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Similarly,', 'For example,', 'Therefore,', 'Instead,'],
        correct: 3,
        explanation:
          'The second sentence rejects camouflage as the main purpose, and the third supplies the real purposes that take its place. “Instead,” signals that one explanation replaces another. “For example,” is tempting, but communication and temperature control are not examples of camouflage being rare; they are the alternatives. “Therefore,” would mean the research finding causes chameleons to communicate with color. “Similarly,” would present the true purposes as parallel to camouflage.',
        hint: 'Once camouflage is ruled out, what does the last sentence offer in its place?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Communication is not similar to camouflage here. It replaces camouflage as the main purpose.',
          },
          1: {
            type: 'TRAP',
            why: 'Communicating and controlling temperature are the alternative purposes, not examples of camouflage being rare.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A research finding does not cause chameleons to communicate. The sentence gives the purpose that replaces camouflage.',
          },
        },
      },
      {
        id: 'q314',
        difficulty: 'HARD',
        passage:
          'European rabbits, released in Australia in the 1800s, multiplied rapidly in a land with few predators suited to hunting them and stripped vast areas of native vegetation. ______ cane toads, brought to Australia in 1935 to control beetles in sugarcane fields, spread rapidly across the continent and poisoned many of the native animals that tried to eat them.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Similarly,', 'As a result,', 'Nevertheless,', 'In other words,'],
        correct: 0,
        explanation:
          'Both sentences describe an animal brought to Australia that spread quickly and harmed native wildlife or plants. Presenting a second case that parallels the first calls for “Similarly,”. “As a result,” is tempting because the toads arrived later, but the rabbits did not cause the toads to be introduced. “Nevertheless,” would signal contrast, yet the two stories match. “In other words,” would mean the toad story restates the rabbit story, but it is a different animal and a different event.',
        hint: 'What do the rabbits and the toads have in common?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The toads came later, but the rabbits did not cause their introduction. The two stories are parallel.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Both stories describe introduced animals causing harm. There is no contrast.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The toads are a different animal and a different event, not a restatement of the rabbit story.',
          },
        },
      },
      {
        id: 'q315',
        difficulty: 'HARD',
        passage:
          'Fossils show that the coelacanth, a deep-sea fish, has changed little in outward appearance over hundreds of millions of years, leading some writers to call it a "living fossil." Genetic studies have confirmed that its genes change more slowly than those of most other fish. ______ the modern coelacanth is not identical to its ancient relatives: its genes show clear signs of change, and modern coelacanths differ from fossil species in size and in details of the skeleton.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Moreover,', 'Even so,', 'As a result,', 'For example,'],
        correct: 1,
        explanation:
          'The first two sentences stress how little the coelacanth has changed; the third qualifies that picture by pointing out real changes. A point that holds despite what came before calls for “Even so,”. “Moreover,” is tempting because the last sentence adds information, but it pulls against the "living fossil" idea rather than adding to it. “As a result,” would mean slow genetic change causes the fish to differ from its ancestors. “For example,” would make the differences an example of slow change.',
        hint: 'Do the first two sentences emphasize change or the lack of it? Which does the last sentence emphasize?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The last sentence adds information, but it pushes against the "living fossil" idea instead of supporting it.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Slow genetic change does not cause the fish to differ from its ancestors. The differences exist despite it.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Signs of change are not an example of changing little. They qualify that claim.',
          },
        },
      },
      {
        id: 'q316',
        difficulty: 'HARD',
        passage:
          'Engineers designing a new seawall for the harbor expected sea levels there to rise by as much as half a meter by 2100. They also learned that storm surges in the region had grown more intense over the previous three decades. ______ they built the wall a full meter higher than the old one, leaving room for both rising seas and stronger storms.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Nevertheless,', 'Specifically,', 'Accordingly,', 'Similarly,'],
        correct: 2,
        explanation:
          'The engineers built the wall higher in response to two findings: rising seas and stronger storms. An action taken because of earlier information calls for “Accordingly,”. “Specifically,” is tempting because a full meter is a precise detail, but the sentence describes what the engineers did, not a more precise version of what they learned. “Nevertheless,” would mean they built a taller wall in spite of the threats. “Similarly,” would present the construction as parallel to the storm data.',
        hint: 'Why did the engineers make the wall so much higher?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The taller wall responds to the threats rather than ignoring them, so "despite that" is backward.',
          },
          1: {
            type: 'TRAP',
            why: '"Specifically" would narrow what they learned, but the sentence reports an action taken because of it.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Building the wall is a response to the data, not a parallel fact.',
          },
        },
      },
    ],
  },
};
