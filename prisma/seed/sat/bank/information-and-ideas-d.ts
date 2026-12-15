import type { SatBank } from '../types';

/** Extra information-and-ideas items (part d). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'information-and-ideas',
  items: {
    'central-ideas-details': [
      {
        id: 'q401',
        difficulty: 'EASY',
        passage: `A lichen may look like a single plant, but it is actually a partnership between two very different organisms: a fungus and a partner that can photosynthesize, usually an alga. The fungus forms the lichen's body and absorbs water and minerals, while the alga uses sunlight to make sugars, some of which it shares with the fungus. Working together, the pair can grow on bare rock, tree bark, and other surfaces where neither could easily survive alone.`,
        stem: `According to the text, what does the alga in a lichen provide?`,
        choices: [
          `Sugars made using sunlight, some of which go to the fungus`,
          `The lichen's body, which gives the partnership its shape`,
          `Water and minerals taken from the surface the lichen grows on`,
          `Protection from animals that would otherwise eat the fungus`,
        ],
        correct: 0,
        explanation: `The text says the alga "uses sunlight to make sugars, some of which it shares with the fungus." That matches "Sugars made using sunlight, some of which go to the fungus."\n\nThe body of the lichen and the absorbing of water and minerals are both jobs the text gives to the fungus, not the alga. Protection from animals is never mentioned.`,
        hint: 'The text describes two partners with different jobs. Find the clause about the alga.',
        traps: {
          1: {
            type: 'MISREAD',
            why: "The text says the fungus forms the lichen's body. You matched the right detail to the wrong partner.",
          },
          2: {
            type: 'MISREAD',
            why: "Absorbing water and minerals is the fungus's job in the text, not the alga's.",
          },
          3: {
            type: 'TRAP',
            why: 'Protection sounds like something a partner might offer, but the text never mentions animals at all.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        passage: `The following text is from an original short story. Marcus has been building a small wooden boat in his garage.\n\nFor two winters, Marcus had spent his evenings in the garage, fitting each curved plank of the little boat by hand. His neighbors had long since stopped asking when it would be finished. On the first warm Saturday of April, he and his daughter carried it down to the lake. Marcus held his breath as she pushed it away from the dock. The boat rocked, settled, and floated, perfectly dry inside, and Marcus laughed out loud.`,
        stem: `Which choice best describes what happens in the text?`,
        choices: [
          `A man gives up on building a boat after his neighbors criticize how long it is taking.`,
          `A man spends the winter teaching his daughter how to build a boat by hand.`,
          `A man's boat leaks on its first trip, and he laughs at his own mistake.`,
          `A man who has worked a long time on a boat is delighted when it floats on its first launch.`,
        ],
        correct: 3,
        explanation: `Marcus has worked on the boat "for two winters." When it is launched, he holds his breath, and then the boat "floated, perfectly dry inside," and he "laughed out loud." That is "A man who has worked a long time on a boat is delighted when it floats on its first launch."\n\nMarcus finishes the boat, so he does not give up, and the neighbors only stopped asking about it; they never criticize. His daughter helps carry and launch the boat, but nothing says he teaches her to build one. The boat stays "perfectly dry," so it does not leak.`,
        hint: 'Focus on what happens at the lake and how Marcus reacts.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The neighbors only stopped asking, and Marcus finishes and launches the boat. He never gives up.',
          },
          1: {
            type: 'TRAP',
            why: 'His daughter helps carry and launch the boat, but the text never says he teaches her to build one.',
          },
          2: {
            type: 'MISREAD',
            why: 'The boat floats "perfectly dry inside." He laughs from joy, not at a leak.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        passage: `Historian Amara Diallo studies the nineteenth-century ice trade, in which blocks cut from frozen New England ponds were shipped as far as the Caribbean and India. Earlier accounts focused on the merchants who grew rich from the trade. Diallo instead examines the farm towns near the ponds, showing that winter ice cutting gave farm families paid work during months when their fields lay idle and that some towns came to depend on that income. In her view, the ice trade reshaped rural life as much as it reshaped commerce.`,
        stem: `Which choice best states the main idea of the text?`,
        choices: [
          `Diallo argues that ice merchants earned far less from the trade than earlier historians claimed.`,
          `Diallo's research shifts attention from ice merchants to farm communities, arguing that the ice trade significantly changed rural life.`,
          `In the nineteenth century, ice from New England ponds was shipped as far as the Caribbean and India.`,
          `Many New England farm families gave up farming altogether so that they could cut ice all year.`,
        ],
        correct: 1,
        explanation: `The text contrasts earlier accounts, which "focused on the merchants," with Diallo's work on "the farm towns near the ponds," and ends with her view that the trade "reshaped rural life as much as it reshaped commerce." That is "Diallo's research shifts attention from ice merchants to farm communities, arguing that the ice trade significantly changed rural life."\n\nDiallo never disputes how much merchants earned. The shipping routes are a background detail, not the main idea. The text says ice cutting filled the winter months "when their fields lay idle," so families did not give up farming or cut ice all year.`,
        hint: 'Notice the word "instead." What does Diallo study that earlier historians did not, and what does she conclude?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Diallo changes the focus away from merchants, but she never says they earned less than claimed.',
          },
          2: {
            type: 'TRAP',
            why: "This is a true background detail from the first sentence, but it leaves out Diallo's research and argument.",
          },
          3: {
            type: 'TRAP',
            why: 'Too extreme. The text says ice cutting was winter work while fields lay idle, not a full-time replacement for farming.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        passage: `The following text is from an original novel. Odile has inherited her late uncle's bookshop.\n\nOdile had planned to sell the shop by summer. She had even written the advertisement. But each morning, unlocking the door, she found another note her uncle had tucked inside a book for one of his regular customers: a recommendation for Mr. Park, a recipe card for the twins who came in on Thursdays. By June the advertisement was still sitting in a drawer, and Odile had started writing notes of her own.`,
        stem: `Which choice best states the main idea of the text?`,
        choices: [
          `Odile's discovery of her uncle's notes to customers gradually changes her plan to sell the shop.`,
          `Odile struggles to sell the bookshop because no one has answered her advertisement.`,
          `Odile is upset to learn that her uncle gave away books to his regular customers.`,
          `After finding her uncle's notes, Odile decides to sell the shop sooner than she had planned.`,
        ],
        correct: 0,
        explanation: `Odile begins with a plan to sell, but "each morning" she finds another of her uncle's notes. By June, the advertisement "was still sitting in a drawer," and she has "started writing notes of her own." The notes are slowly drawing her into her uncle's way of running the shop, so "Odile's discovery of her uncle's notes to customers gradually changes her plan to sell the shop" fits.\n\nThe advertisement was never published (it is "still sitting in a drawer"), so no one could have answered it. The uncle tucked notes into books; nothing says he gave books away or that Odile is upset. She does not speed up the sale; she seems to have set it aside.`,
        hint: 'Compare what Odile planned at the start with where the advertisement is and what she is doing by June.',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'The advertisement is still in a drawer, so it was never posted. The delay comes from Odile, not a lack of buyers.',
          },
          2: {
            type: 'TRAP',
            why: 'The uncle tucked notes into books, and Odile starts copying the habit. Nothing suggests she is upset.',
          },
          3: {
            type: 'MISREAD',
            why: 'This reverses the ending. By June the ad is unused and she is writing notes herself, so she is not hurrying to sell.',
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'HARD',
        passage: `Art historian Mireille Fontaine has examined dozens of eighteenth-century portraits of merchant families from the port city of Saint-Aubin. Earlier scholars treated the luxurious fabrics in these paintings as a record of the families' wealth and taste. Fontaine agrees that the families were wealthy, but she found that the same few bolts of patterned silk appear in portraits of many different families, painted years apart. She concludes that the painters likely kept these fabrics in their studios as props, so the clothing in the portraits reveals more about the painters' workshop practices than about what the sitters actually wore.`,
        stem: `Which choice best states the main idea of the text?`,
        choices: [
          `Fontaine argues that the merchant families of Saint-Aubin were less wealthy than earlier scholars believed.`,
          `Fontaine shows that painters in Saint-Aubin often copied entire portraits from one another's work.`,
          `Fontaine argues that the fabrics in the portraits probably reflect the painters' studio props rather than the sitters' own clothing.`,
          `Fontaine argues that the patterned silk in the portraits was woven in Saint-Aubin's own workshops.`,
        ],
        correct: 2,
        explanation: `Fontaine notices that "the same few bolts of patterned silk appear in portraits of many different families" and concludes that painters kept them "as props," so the clothing shows "the painters' workshop practices" more than "what the sitters actually wore." That is "Fontaine argues that the fabrics in the portraits probably reflect the painters' studio props rather than the sitters' own clothing."\n\nThe text says Fontaine "agrees that the families were wealthy," so she is not questioning their wealth. Repeated fabrics are not the same as copied portraits. Where the silk was woven is never discussed; "workshop practices" refers to the painters' studios.`,
        hint: 'Separate what Fontaine accepts from earlier scholars from what she disagrees with.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Fontaine disputes what the fabrics show, not the wealth. The text says she agrees the families were wealthy.',
          },
          1: {
            type: 'TRAP',
            why: 'Only the fabrics repeat across portraits. Nothing says painters copied whole portraits from each other.',
          },
          3: {
            type: 'MISREAD',
            why: 'The "workshop practices" are the painters\' studio habits. The text never says where the silk was made.',
          },
        },
      },
    ],
    'command-of-evidence-textual': [
      {
        id: 'q401',
        difficulty: 'EASY',
        passage: `Gray squirrels bury hundreds of nuts each autumn and dig many of them up months later. Ecologist Rahim Choudhury hypothesizes that the squirrels find these nuts mainly by remembering where they buried them, rather than by smelling them out after the fact.`,
        stem: `Which finding, if true, would most directly support Choudhury's hypothesis?`,
        choices: [
          `Gray squirrels bury more nuts in autumn than in any other season.`,
          `Gray squirrels can smell nuts buried under several centimeters of soil.`,
          `Gray squirrels bury nuts in many separate spots rather than in a single large store.`,
          `Gray squirrels dug up nuts they had buried themselves far more often than nuts that researchers had buried in similar spots nearby.`,
        ],
        correct: 3,
        explanation: `If squirrels relied mainly on smell, they should find nuts buried by researchers just as easily as their own. Finding their own nuts "far more often" points to memory of where they dug, so "Gray squirrels dug up nuts they had buried themselves far more often than nuts that researchers had buried in similar spots nearby" supports the hypothesis.\n\nWhen squirrels bury nuts and how many spots they use do not show how they find them again. Being able to smell buried nuts makes the smell explanation more plausible, which works against the hypothesis rather than for it.`,
        hint: 'Which finding would come out differently depending on whether squirrels use memory or smell?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This is about when squirrels bury nuts, not how they find them later. It does not test memory.',
          },
          1: {
            type: 'CONCEPT',
            why: 'This supports the smell explanation, the one the hypothesis argues against. It weakens rather than supports.',
          },
          2: {
            type: 'TRAP',
            why: 'Using many spots describes how squirrels store nuts, but it does not show whether memory or smell finds them.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'MEDIUM',
        passage: `"Low Tide" is an original poem. In the poem, the speaker suggests that even when the sea withdraws, it leaves behind signs that it will return.`,
        stem: `Which quotation from "Low Tide" most effectively illustrates the claim?`,
        choices: [
          `"The water slides back past the line of stones, / and all the harbor's boats lie on their sides."`,
          `"The gulls walk out across the shining mud / and pick at what the morning left for them."`,
          `"Yet every pool it leaves is like a promise / that it will climb the sand again by dusk."`,
          `"The children fill their buckets with small crabs / and carry them, still dripping, up the beach."`,
        ],
        correct: 2,
        explanation: `The claim has two parts: the sea withdraws, and what it leaves behind signals its return. In "Yet every pool it leaves is like a promise / that it will climb the sand again by dusk," the pools the sea leaves are compared to a promise that it will come back, which covers both parts.\n\nThe water sliding back and the boats lying on their sides show only the withdrawal. The gulls and the children describe the scene at low tide but say nothing about the sea returning.`,
        hint: 'Look for a quotation that connects something the sea leaves behind with its coming back.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This shows the sea withdrawing, but nothing in it points to the sea returning. That is only half of the claim.',
          },
          1: {
            type: 'TRAP',
            why: 'Gulls feeding is a low tide image, but it does not suggest that the sea will come back.',
          },
          3: {
            type: 'TRAP',
            why: "The children and crabs describe the beach at low tide, but nothing here signals the tide's return.",
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        passage: `In 2023, the town of Brookhaven installed speed bumps along Elm Road. Over the following year, the number of traffic accidents on Elm Road fell by 30 percent compared with the year before. Town official Keiko Mbeki claims that the speed bumps caused this decline.`,
        stem: `Which finding, if true, would most directly weaken Mbeki's claim?`,
        choices: [
          `Several residents of Elm Road complained that the speed bumps made their street noisier.`,
          `Over the same period, accidents fell by about 30 percent on nearby roads that did not receive speed bumps.`,
          `Drivers on Elm Road reported traveling more slowly after the speed bumps were installed.`,
          `On Elm Road, accidents fell most on the blocks that received the greatest number of speed bumps.`,
        ],
        correct: 1,
        explanation: `If roads without speed bumps saw the same drop over the same year, something other than the speed bumps (such as weather or a change in traffic) likely explains it. So "Over the same period, accidents fell by about 30 percent on nearby roads that did not receive speed bumps" weakens the claim.\n\nSlower driving and larger drops on blocks with more bumps both point to the speed bumps as the cause, so they support the claim. Noise complaints are a drawback of the bumps but say nothing about accidents.`,
        hint: 'To weaken a cause-and-effect claim, look for evidence that the effect happened even without the supposed cause.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Noise is a downside of speed bumps, but it says nothing about whether they caused the drop in accidents.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Slower driving is how speed bumps would prevent accidents, so this supports the claim instead of weakening it.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Bigger drops where there are more bumps link the bumps to the decline. That strengthens the claim.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'HARD',
        passage: `Leafcutter ants carry pieces of leaves into their nests, where they use them to grow a fungus that the ants eat. Ants of one species often refuse to collect leaves from certain plants. Biologist Nadia Ferreira considers two explanations: the leaves might be harmful to the ants themselves, or the leaves might be harmful to the fungus the ants depend on. Ferreira favors the second explanation.`,
        stem: `Which finding, if true, would most directly support Ferreira's preferred explanation?`,
        choices: [
          `Ants that fed on sap from the refused leaves died at higher rates than other ants, while fungus grown on those leaves developed normally.`,
          `The ants refused the leaves even when the leaves were offered already cut into small pieces.`,
          `When researchers added the refused leaves to a fungus garden, the fungus grew poorly, yet ants that fed on sap from the same leaves showed no ill effects.`,
          `Leafcutter ants of several other species collected leaves from the same plants.`,
        ],
        correct: 2,
        explanation: `To favor "harmful to the fungus" over "harmful to the ants," a finding should show the leaves hurting the fungus but not the ants. "When researchers added the refused leaves to a fungus garden, the fungus grew poorly, yet ants that fed on sap from the same leaves showed no ill effects" does exactly that.\n\nAnts dying from the sap while the fungus grew normally points to the first explanation, so it would weaken Ferreira's view. Refusing pre-cut leaves and other species collecting the leaves do not show whether the harm falls on the ants or on the fungus.`,
        hint: 'A finding that helps choose between the two explanations has to say something about both the ants and the fungus.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This shows the leaves harming the ants but not the fungus. That supports the explanation Ferreira does not favor.',
          },
          1: {
            type: 'TRAP',
            why: 'Refusing small pieces shows the refusal is not about cutting, but it does not tell you whether the ants or the fungus are harmed.',
          },
          3: {
            type: 'TRAP',
            why: "Other species' behavior does not reveal whether these leaves harm this species' fungus or the ants themselves.",
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'HARD',
        passage: `In the coastal town of Port Wyn, older residents mostly drop the "r" sound in words such as "harbor," while younger residents mostly pronounce it. Sociolinguist Ayesha Rahman claims that this difference is driven not by age itself but by contact with outsiders: residents who have spent more time living or working away from Port Wyn are more likely to pronounce the "r," whatever their age.`,
        stem: `Which finding, if true, would most strongly support Rahman's claim?`,
        choices: [
          `Younger residents of Port Wyn pronounced the "r" in "harbor" much more often than older residents did.`,
          `Older residents who had worked for years in inland cities pronounced the "r" about as often as younger residents did, while younger residents who had never left Port Wyn usually dropped it.`,
          `Residents of all ages dropped the "r" more often in casual conversation than when they were reading aloud.`,
          `Most younger residents surveyed reported that they had spent at least a year living away from Port Wyn.`,
        ],
        correct: 1,
        explanation: `Rahman's claim separates two possible causes, age and time spent away. The strongest support compares people of the same age with different amounts of outside contact. "Older residents who had worked for years in inland cities pronounced the 'r' about as often as younger residents did, while younger residents who had never left Port Wyn usually dropped it" shows pronunciation following outside contact, not age.\n\nYounger residents saying the "r" more often only repeats the age pattern the text already describes. Younger residents having lived away is consistent with the claim, but because age and contact still go together, it cannot show which one matters. Casual speech versus reading aloud is about speaking style, not age or contact.`,
        hint: 'To show that contact, not age, is the cause, you need people of the same age who differ in contact.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This only restates the age pattern from the text. Rahman claims the cause is contact, which this finding does not test.',
          },
          2: {
            type: 'TRAP',
            why: 'Speaking style is a different variable. This tells you nothing about whether age or outside contact matters.',
          },
          3: {
            type: 'METHOD',
            why: 'Here age and contact still go together, so you cannot tell which one causes the difference. Look for a finding that separates them.',
          },
        },
      },
    ],
    'command-of-evidence-quantitative': [
      {
        id: 'q401',
        difficulty: 'EASY',
        passage: `| Soil temperature (°C) | Seeds that sprouted (out of 40) |\n| 10 | 6 |\n| 15 | 19 |\n| 20 | 33 |\n| 25 | 37 |\n\nA student planted 40 pepper seeds at each of four soil temperatures and counted how many seeds sprouted. The student concluded that, within the range tested, more seeds sprouted at warmer soil temperatures.`,
        stem: `Which choice most effectively uses data from the table to support the student's conclusion?`,
        choices: [
          `At a soil temperature of 20°C, 33 of the 40 seeds sprouted.`,
          `The number of seeds that sprouted rose at each higher temperature, from 6 at 10°C to 37 at 25°C.`,
          `Fewer seeds sprouted at 15°C than at 10°C.`,
          `At a soil temperature of 25°C, only 3 of the 40 seeds failed to sprout.`,
        ],
        correct: 1,
        explanation: `The conclusion describes a pattern across all four temperatures. The counts go 6, 19, 33, 37, rising every time the temperature rises, so "The number of seeds that sprouted rose at each higher temperature, from 6 at 10°C to 37 at 25°C" supports it.\n\nThe 20°C result and the 25°C result (40 minus 37 is 3 seeds that failed) are accurate, but each describes only one temperature and cannot show a trend. "Fewer seeds sprouted at 15°C than at 10°C" misreads the table: 19 seeds sprouted at 15°C and only 6 at 10°C.`,
        hint: 'A claim about "warmer temperatures" needs a comparison across several temperatures.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Accurate, but one temperature alone cannot show that sprouting increases as the soil gets warmer.',
          },
          2: {
            type: 'MISREAD',
            why: '19 seeds sprouted at 15°C and 6 at 10°C, so more sprouted at 15°C. Recheck the rows.',
          },
          3: {
            type: 'TRAP',
            why: 'True (40 minus 37 is 3), but it describes only 25°C. You need a comparison across temperatures.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        passage: `| Seed type | Average bird visits per hour |\n| Sunflower | 42 |\n| Thistle | 27 |\n| Millet | 15 |\n| Safflower | 9 |\n\nBirdwatcher Elena Petrova filled four identical feeders in her yard with different types of seed and recorded how often birds visited each one. She notes that safflower seed may suit people who want to feed some birds without attracting crowds, since it drew fewer visits than any other seed she tested.`,
        stem: `Which choice most effectively uses data from the table to support Petrova's note?`,
        choices: [
          `The sunflower feeder averaged 42 visits per hour, more than any other feeder.`,
          `The safflower feeder averaged 15 visits per hour, the fewest of the four feeders.`,
          `The safflower feeder averaged 9 visits per hour, fewer than the millet (15), thistle (27), and sunflower (42) feeders.`,
          `The thistle feeder averaged 27 visits per hour, more than the millet feeder's 15.`,
        ],
        correct: 2,
        explanation: `Petrova's note says safflower "drew fewer visits than any other seed." Safflower averaged 9 visits per hour, below millet (15), thistle (27), and sunflower (42), so "The safflower feeder averaged 9 visits per hour, fewer than the millet (15), thistle (27), and sunflower (42) feeders" supports it.\n\nThe sunflower and thistle statements are accurate but do not mention safflower. "The safflower feeder averaged 15 visits per hour" reads the millet row by mistake; 15 is not the lowest value in the table.`,
        hint: "Petrova's note is about safflower compared with every other seed.",
        traps: {
          0: {
            type: 'TRAP',
            why: 'Accurate, but knowing which seed was most popular does not show which one was least popular.',
          },
          1: {
            type: 'MISREAD',
            why: "15 visits per hour is millet's value. Safflower averaged 9, which is the true lowest value.",
          },
          3: {
            type: 'TRAP',
            why: 'True, but this compares two other seeds and never mentions safflower, the seed the note is about.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'EASY',
        passage: `| Building | Bins sorted correctly before labels (%) | Bins sorted correctly after labels (%) |\n| Maple | 54 | 81 |\n| Cedar | 61 | 79 |\n| Birch | 48 | 83 |\n\nA housing manager added picture labels to the recycling bins in three apartment buildings and checked how often the bins were sorted correctly before and after. In every building, the percentage of correctly sorted bins rose after the labels were added, and the largest increase was in ______`,
        stem: `Which choice most effectively uses data from the table to complete the statement?`,
        choices: [
          `Maple, where it rose from 54% to 81%.`,
          `Cedar, where it rose from 61% to 79%.`,
          `Birch, where it rose from 48% to 83%.`,
          `Cedar, which had the highest percentage of correctly sorted bins before the labels were added.`,
        ],
        correct: 2,
        explanation: `Find each building's increase by subtracting: Maple rose 81 - 54 = 27 points, Cedar rose 79 - 61 = 18 points, and Birch rose 83 - 48 = 35 points. Birch had the largest increase, so "Birch, where it rose from 48% to 83%" completes the statement.\n\nThe Maple and Cedar figures are read correctly, but their increases are smaller. Cedar did have the highest percentage before the labels, but that is a starting value, not an increase.`,
        hint: 'Subtract the "before" value from the "after" value for each building.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'Maple rose 27 points, a big jump, but Birch rose 35. Subtract for every building before you choose.',
          },
          1: {
            type: 'CALCULATION',
            why: 'Cedar rose only 18 points, the smallest increase of the three. Compare all the differences.',
          },
          3: {
            type: 'MISREAD',
            why: 'This gives the highest starting value, but the statement asks about the largest increase.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        passage: `| Clinic | Missed appointments, no reminder (%) | Missed appointments, text reminder (%) |\n| Eastside | 18 | 9 |\n| Hillcrest | 22 | 12 |\n| Lakeview | 15 | 14 |\n\nHealth researcher Obinna Eze compared missed appointments at three clinics for patients who did and did not receive a text message reminder. He found that reminders lowered the rate of missed appointments at all three clinics. He notes, however, that the effect was much smaller at Lakeview, perhaps because Lakeview staff already phone every patient the day before an appointment.`,
        stem: `Which choice most effectively uses data from the table to support Eze's note?`,
        choices: [
          `Hillcrest had the highest rate of missed appointments without reminders, at 22%.`,
          `Lakeview had the lowest rate of missed appointments without reminders, at 15%.`,
          `At Lakeview, the missed-appointment rate fell from 15% to 9% with text reminders, a smaller drop than at Hillcrest.`,
          `At Lakeview, the missed-appointment rate fell only from 15% to 14% with text reminders, compared with drops of 9 and 10 percentage points at Eastside and Hillcrest.`,
        ],
        correct: 3,
        explanation: `The note says the reminders' effect was much smaller at Lakeview. Lakeview's rate fell only 1 point (15% to 14%), while Eastside's fell 18 - 9 = 9 points and Hillcrest's fell 22 - 12 = 10 points. So "At Lakeview, the missed-appointment rate fell only from 15% to 14%..." supports the note.\n\nHillcrest's 22% and Lakeview's 15% are starting rates, not effects of reminders. "Fell from 15% to 9%" misreads the table: 9% is Eastside's rate with reminders, and Lakeview's was 14%.`,
        hint: 'The "effect" of reminders is the drop from one column to the other. Compute it for each clinic.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'True, but this is a starting rate at a different clinic. It says nothing about how much reminders helped at Lakeview.',
          },
          1: {
            type: 'TRAP',
            why: 'A low starting rate is not the same as a small drop. You need to compare the change with reminders.',
          },
          2: {
            type: 'MISREAD',
            why: "Lakeview's rate with reminders was 14%, not 9%. The 9% belongs to Eastside. Check the row you are reading.",
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'MEDIUM',
        passage: `| Building | Window area (square meters) | Bird collisions recorded in one year |\n| Library | 1,200 | 46 |\n| Science Hall | 900 | 18 |\n| Dormitory | 450 | 11 |\n| Gym | 300 | 52 |\n\nBirds often fly into windows because they see reflected sky or trees instead of glass. A student counted bird collisions at four buildings on her campus for one year. She hypothesized that buildings with more window area would have more bird collisions.`,
        stem: `Which choice most effectively uses data from the table to weaken the student's hypothesis?`,
        choices: [
          `The library, with 1,200 square meters of windows, had more collisions than the science hall, with 900 square meters.`,
          `The dormitory had both less window area and fewer collisions than the science hall.`,
          `The gym, with only 300 square meters of windows, had 52 collisions, more than the library, which has 1,200 square meters of windows.`,
          `The science hall had 18 bird collisions in one year.`,
        ],
        correct: 2,
        explanation: `The hypothesis predicts that more window area means more collisions. The gym has the least window area (300 square meters) but the most collisions (52), more than the library's 46 with four times the window area. So "The gym, with only 300 square meters of windows, had 52 collisions, more than the library..." weakens the hypothesis.\n\nThe library-versus-science-hall comparison (46 versus 18) and the dormitory-versus-science-hall comparison (11 versus 18) both match the hypothesis, so they support it. The science hall's count alone involves no comparison of window area.`,
        hint: 'Look for a building that breaks the pattern the student predicted.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'More window area and more collisions fits the hypothesis. The question asks for data that weaken it.',
          },
          1: {
            type: 'MISREAD',
            why: 'Less window area with fewer collisions matches the prediction, so this supports the hypothesis instead of weakening it.',
          },
          3: {
            type: 'TRAP',
            why: 'A single count, with no window area and no comparison, cannot support or weaken a claim about a relationship.',
          },
        },
      },
      {
        id: 'q406',
        difficulty: 'MEDIUM',
        passage: `| Year | Print books borrowed | E-books borrowed |\n| 2018 | 84,000 | 9,000 |\n| 2020 | 61,000 | 27,000 |\n| 2022 | 66,000 | 31,000 |\n| 2024 | 70,000 | 30,000 |\n\nLibrarian Tobias Engel reviewed borrowing records at the Millbrook Public Library. He found that although e-book borrowing grew quickly after 2018, e-books did not simply replace print books: ______`,
        stem: `Which choice most effectively uses data from the table to complete the statement?`,
        choices: [
          `e-book borrowing tripled between 2018 and 2020, from 9,000 to 27,000.`,
          `after falling between 2018 and 2020, print borrowing rose in each later year shown, reaching 70,000 in 2024.`,
          `e-book borrowing dipped slightly between 2022 and 2024, from 31,000 to 30,000.`,
          `print borrowing fell in every year shown, while e-book borrowing rose in every year shown.`,
        ],
        correct: 1,
        explanation: `To show that e-books did not simply replace print, the data should show print borrowing holding up or recovering while e-books stayed popular. Print borrowing fell from 84,000 to 61,000 by 2020 but then rose to 66,000 in 2022 and 70,000 in 2024, while e-book borrowing stayed at 30,000 or more in those years. So "after falling between 2018 and 2020, print borrowing rose in each later year shown, reaching 70,000 in 2024" completes the statement.\n\nE-book borrowing tripling (9,000 times 3 is 27,000) is accurate but supports the first half of the sentence, not the claim after the colon. The small e-book dip from 2022 to 2024 says nothing about print. The last choice is false: print rose after 2020, and e-books fell slightly after 2022.`,
        hint: 'The part after the colon is about print books. What happened to print borrowing after 2020?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Accurate, but this shows e-book growth, which the sentence already grants. It says nothing about print holding up.',
          },
          2: {
            type: 'TRAP',
            why: 'True, but a dip in e-books does not show that print borrowing recovered alongside them.',
          },
          3: {
            type: 'MISREAD',
            why: 'Print borrowing rose after 2020 and e-books fell from 31,000 to 30,000, so both parts misdescribe the table.',
          },
        },
      },
      {
        id: 'q407',
        difficulty: 'HARD',
        passage: `| Region | Households surveyed | Households with rooftop solar panels |\n| Coastal | 1,500 | 270 |\n| Valley | 600 | 150 |\n| Highland | 400 | 48 |\n| Plains | 2,000 | 220 |\n\nEnergy researcher Lucia Ferrante surveyed households in four regions about rooftop solar panels. She claims that, among the regions surveyed, rooftop solar was most common in the Valley region, even though fewer Valley households had panels than in two of the other regions.`,
        stem: `Which choice most effectively uses data from the table to support Ferrante's claim?`,
        choices: [
          `The Coastal region had 270 households with solar panels, more than any other region.`,
          `About 25% of Valley households surveyed had solar panels, a higher share than in any other region, though the Coastal and Plains regions each had more households with panels.`,
          `The Valley region had 150 households with solar panels, more than any other region surveyed.`,
          `The Plains region had the most households surveyed, 2,000, but only 11% of them had solar panels.`,
        ],
        correct: 1,
        explanation: `"Most common" refers to the share of households, so compute each percentage: Coastal 270 / 1,500 = 18%, Valley 150 / 600 = 25%, Highland 48 / 400 = 12%, and Plains 220 / 2,000 = 11%. Valley's 25% is the highest, while Coastal (270) and Plains (220) each had more households with panels than Valley (150). "About 25% of Valley households surveyed had solar panels..." supports both parts of the claim.\n\nCoastal having the most households with panels is true but is a count, not a share, and it leaves out Valley's high rate. Valley did not have the most households with panels; Coastal and Plains had more. The Plains figures are accurate but say nothing about Valley.`,
        hint: 'To decide where something is most "common," turn each count into a percentage of the households surveyed.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You compared raw counts. "Most common" means the highest share, and Coastal\'s 270 out of 1,500 is only 18%.',
          },
          2: {
            type: 'MISREAD',
            why: 'Coastal (270) and Plains (220) both had more households with panels than Valley (150). Valley led only in share.',
          },
          3: {
            type: 'TRAP',
            why: 'The numbers are right (220 out of 2,000 is 11%), but this choice never shows that Valley had the highest share.',
          },
        },
      },
      {
        id: 'q408',
        difficulty: 'HARD',
        passage: `| Soil phosphorus level | Average plant mass without fungus (grams) | Average plant mass with fungus (grams) |\n| Low | 4.2 | 7.9 |\n| Medium | 6.8 | 8.4 |\n| High | 9.1 | 9.3 |\n\nMany plants form partnerships with soil fungi that help their roots absorb phosphorus, a nutrient. Plant ecologist Henrik Solberg grew clover with and without such a fungus in soils containing different amounts of phosphorus. He concluded that the benefit of the fungus to plant growth depends on how much phosphorus the soil already contains: the less phosphorus, the greater the benefit.`,
        stem: `Which choice most effectively uses data from the table to support Solberg's conclusion?`,
        choices: [
          `At every phosphorus level, plants grown with the fungus had a greater average mass than plants grown without it.`,
          `Plants grown without the fungus grew larger as soil phosphorus increased, from 4.2 grams in low-phosphorus soil to 9.1 grams in high-phosphorus soil.`,
          `Plants grown with the fungus in high-phosphorus soil had the greatest average mass of any group, 9.3 grams.`,
          `The fungus increased average plant mass by 3.7 grams in low-phosphorus soil, by 1.6 grams in medium-phosphorus soil, and by only 0.2 grams in high-phosphorus soil.`,
        ],
        correct: 3,
        explanation: `The benefit of the fungus is the difference between the two columns: 7.9 - 4.2 = 3.7 grams (low), 8.4 - 6.8 = 1.6 grams (medium), and 9.3 - 9.1 = 0.2 grams (high). The benefit shrinks as phosphorus rises, so "The fungus increased average plant mass by 3.7 grams in low-phosphorus soil, by 1.6 grams in medium-phosphorus soil, and by only 0.2 grams in high-phosphorus soil" supports the conclusion.\n\nThe other three choices are accurate but miss the point. That the fungus helped at every level shows a benefit, not that the benefit depends on phosphorus. Plants without the fungus growing larger with more phosphorus, and the high-phosphorus fungus group being largest, describe plant mass, not how the size of the fungus's benefit changes.`,
        hint: 'The conclusion is about the size of the benefit. Find the benefit at each phosphorus level, then compare.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'True, but it shows only that the fungus helps. The conclusion is that how much it helps depends on phosphorus.',
          },
          1: {
            type: 'TRAP',
            why: "Accurate, but it uses only one column. The fungus's benefit needs both columns compared at each level.",
          },
          2: {
            type: 'TRAP',
            why: 'Largest plants is not largest benefit. At high phosphorus the fungus added only 0.2 grams.',
          },
        },
      },
    ],
    inferences: [
      {
        id: 'q401',
        difficulty: 'MEDIUM',
        passage: `Gardeners in the town of Velden noticed that slugs damaged lettuce far more in garden beds edged with wooden boards than in beds edged with stones. Horticulturist Margit Haas found that during the day, slugs hid in the damp, shaded gaps beneath the boards but were rarely found under the stones, which dried out and warmed in the sun. Because slugs feed mostly at night, close to where they shelter during the day, Haas's findings suggest that ______`,
        stem: `Which choice most logically completes the text?`,
        choices: [
          `slugs prefer the taste of wood to the taste of lettuce.`,
          `lettuce grown in beds edged with stones is naturally more resistant to slugs.`,
          `slugs feed mostly during the day, when the stones are warm.`,
          `the wooden boards increased damage to the lettuce by giving slugs a daytime shelter close to the plants.`,
        ],
        correct: 3,
        explanation: `The text gives a chain: slugs shelter under the boards by day, and slugs feed at night close to where they shelter. So beds with boards keep slugs right next to the lettuce, which explains the extra damage. "The wooden boards increased damage to the lettuce by giving slugs a daytime shelter close to the plants" follows.\n\nNothing suggests slugs eat wood. The difference lies in the edging, not the lettuce, which is the same plant in both kinds of beds. The text says slugs feed "mostly at night," which contradicts daytime feeding.`,
        hint: 'Connect where slugs hide during the day with where they feed at night.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The boards matter as a hiding place, not as food. Nothing in the text suggests slugs eat wood.',
          },
          1: {
            type: 'TRAP',
            why: 'The lettuce is the same in both kinds of beds. The text points to the edging as the difference, not the plants.',
          },
          2: {
            type: 'MISREAD',
            why: 'The text says slugs feed mostly at night. This reverses that detail.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'HARD',
        passage: `In one species of small reef fish, each group contains one large male and several females. When the male dies, the largest female in the group changes into a male. Biologist Teresa Okoye removed the male from a number of groups. In some of these groups, she also added a female from elsewhere that was larger than any female already present. In the groups that received no new fish, the largest resident female changed sex. In the groups that received a new fish, the newcomer changed sex, and the female that had previously been largest did not. These results suggest that ______`,
        stem: `Which choice most logically completes the text?`,
        choices: [
          `any female in this species will change sex as soon as the male is removed from her group.`,
          `a female in this species changes sex only after she has been moved into a new group.`,
          `a female in this species changes sex in response to being the largest fish in a group without a male, not simply in response to the male's absence.`,
          `whether a male is present in a group has no effect on whether females in this species change sex.`,
        ],
        correct: 2,
        explanation: `In every group the male was removed, yet the previously largest resident female changed sex only when no bigger fish had been added. When a bigger newcomer was added, the newcomer changed instead. So what decides which fish changes is being the largest fish once the male is gone: "a female in this species changes sex in response to being the largest fish in a group without a male, not simply in response to the male's absence."\n\nIf removing the male were enough, the previously largest female would have changed in every group, but she did not when a bigger fish arrived. In groups with no newcomer, a resident female changed without being moved, so moving is not required. And the text says a female changes "when the male dies," so the male's presence does matter.`,
        hint: 'Compare the two kinds of groups. The male was removed in both, so what was different about the fish that changed sex?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Too broad. In groups with a bigger newcomer, the formerly largest female did not change even though the male was gone.',
          },
          1: {
            type: 'MISREAD',
            why: 'In the groups with no newcomer, a resident female changed sex without being moved, so a move is not required.',
          },
          3: {
            type: 'TRAP',
            why: 'Too extreme. The text says a female changes when the male dies, so his absence is part of the trigger.',
          },
        },
      },
    ],
  },
};
