import type { SatBank } from '../types';

/** Extra expression-of-ideas items (part a). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'expression-of-ideas',
  items: {
    'rhetorical-synthesis': [
      {
        id: 'q101',
        difficulty: 'EASY',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Mangroves are trees that grow in salty coastal waters in the tropics.\n• Their tangled roots slow incoming waves.\n• During storms, mangrove forests can reduce wave height by more than half.\n• Mangrove roots shelter young fish and crabs.',
        stem: 'The student wants to emphasize how mangroves protect coastlines during storms. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'During storms, mangrove forests, whose tangled roots slow incoming waves, can reduce wave height by more than half.',
          'Mangroves are trees that grow in salty coastal waters in the tropics.',
          'Mangrove roots provide shelter for young fish and crabs.',
          'Mangroves, which grow in the tropics, have tangled roots that shelter young fish and crabs.',
        ],
        correct: 0,
        explanation:
          'The goal has two key words: "protect" and "during storms." Only “During storms, mangrove forests, whose tangled roots slow incoming waves, can reduce wave height by more than half.” describes what mangroves do to storm waves. The sentence about where mangroves grow simply identifies the trees. The two sentences about sheltering young fish and crabs describe a real benefit of mangroves, but it is a benefit to animals, not protection of the coast from storms.',
        hint: 'Which choice mentions storms or waves?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'This tells you what mangroves are and where they grow, but nothing about protecting coastlines during storms.',
          },
          2: {
            type: 'TRAP',
            why: 'Sheltering young animals is a real benefit, but it is not protection of the coast during storms.',
          },
          3: {
            type: 'TRAP',
            why: 'The tangled roots are mentioned, but here they shelter animals. Nothing is said about slowing storm waves.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Amara Osei is a textile designer based in Accra, Ghana.\n• She weaves fabrics from plastic bags collected from city streets.\n• Each of her wall hangings uses about 300 plastic bags.\n• In 2021, her work was exhibited at a design museum in Lisbon.',
        stem: 'The student wants to identify the material Osei uses in her work. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Amara Osei, a textile designer, exhibited her work at a design museum in Lisbon in 2021.',
          'Textile designer Amara Osei weaves her fabrics from plastic bags collected from city streets.',
          'Amara Osei is a textile designer who is based in Accra, Ghana.',
          'In 2021, a design museum in Lisbon exhibited wall hangings by a designer based in Accra.',
        ],
        correct: 1,
        explanation:
          'The goal asks for the material Osei uses. “Textile designer Amara Osei weaves her fabrics from plastic bags collected from city streets.” names that material: plastic bags. The choices about the Lisbon exhibition describe where her work was shown, and the choice about Accra tells where she lives. None of them says what her work is made of.',
        hint: 'Look for the choice that answers the question "What is it made of?"',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This tells you where her work was shown, not what it is made of.',
          },
          2: {
            type: 'MISREAD',
            why: 'Her home city is accurate, but the goal asks about the material she weaves with.',
          },
          3: {
            type: 'TRAP',
            why: 'Wall hangings are mentioned, but the sentence never says they are made from plastic bags.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        passage:
          "While researching a topic, a student has taken the following notes:\n• Ganymede is a moon of Jupiter; Titan is a moon of Saturn.\n• Ganymede is the largest moon in the solar system, with a diameter of about 5,270 kilometers.\n• Titan's diameter is about 5,150 kilometers.\n• Titan has a thick atmosphere made mostly of nitrogen.\n• Ganymede has only an extremely thin atmosphere.",
        stem: 'The student wants to emphasize a difference between the atmospheres of the two moons. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Ganymede, a moon of Jupiter, is the largest moon in the solar system.',
          'Ganymede and Titan are both large moons, with diameters of about 5,270 and 5,150 kilometers, respectively.',
          "Titan has a thick atmosphere made mostly of nitrogen, whereas Ganymede's atmosphere is extremely thin.",
          'Titan, a moon of Saturn, has a thick atmosphere made mostly of nitrogen.',
        ],
        correct: 2,
        explanation:
          "A difference between the atmospheres needs both moons, both atmospheres, and a contrast. “Titan has a thick atmosphere made mostly of nitrogen, whereas Ganymede's atmosphere is extremely thin.” has all three. The sentence about Titan alone describes only one atmosphere, so there is nothing to compare. The sentence about diameters compares size, and it stresses a similarity. The sentence about Ganymede being the largest moon says nothing about air at all.",
        hint: 'A difference needs two things. Which choice describes both atmospheres?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This is about size, not atmosphere, and it mentions only one moon.',
          },
          1: {
            type: 'MISREAD',
            why: 'This compares the moons’ sizes and stresses that both are large. The goal is a difference in atmosphere.',
          },
          3: {
            type: 'TRAP',
            why: 'Titan’s atmosphere is described, but Ganymede’s is left out, so no difference is shown.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'EASY',
        passage:
          "While researching a topic, a student has taken the following notes:\n• The Brookfield Public Library launched a seed library in 2019.\n• Patrons can borrow packets of vegetable and flower seeds for free.\n• At the end of the season, gardeners are asked to return seeds saved from their plants.\n• The program's goal is to help local gardeners grow plants suited to the region's climate.",
        stem: 'The student wants to explain the purpose of the seed library. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'The Brookfield Public Library launched a seed library in 2019.',
          'Patrons of the Brookfield Public Library can borrow packets of seeds for free.',
          'Gardeners who borrow seeds are asked to return seeds saved from their own plants at the end of the season.',
          "The Brookfield Public Library's seed library aims to help local gardeners grow plants suited to the region's climate.",
        ],
        correct: 3,
        explanation:
          'A purpose answers "Why does the program exist?" “The Brookfield Public Library\'s seed library aims to help local gardeners grow plants suited to the region\'s climate.” states that aim directly. The other choices describe when the program began and how it works (free borrowing, returning saved seeds), which are details of the program rather than its purpose.',
        hint: 'Purpose means "why." Which choice gives a reason for the program?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This tells you when the program started, not why it exists.',
          },
          1: {
            type: 'TRAP',
            why: 'Free borrowing is how the program works. The goal asks what the program is trying to achieve.',
          },
          2: {
            type: 'TRAP',
            why: 'Returning saved seeds is a rule of the program, not its purpose.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Henrietta Swan Leavitt was an American astronomer.\n• She worked at the Harvard College Observatory, measuring the brightness of stars on photographic plates.\n• In 1912, she reported that brighter Cepheid variable stars take longer to pulse.\n• This relationship gave astronomers a way to calculate distances to faraway galaxies.',
        stem: "The student wants to emphasize the significance of Leavitt's 1912 discovery. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          "Leavitt's 1912 finding that brighter Cepheid variable stars take longer to pulse gave astronomers a way to calculate distances to faraway galaxies.",
          'Henrietta Swan Leavitt was an American astronomer who worked at the Harvard College Observatory.',
          'In 1912, Leavitt reported that brighter Cepheid variable stars take longer to pulse.',
          'At the Harvard College Observatory, Leavitt measured the brightness of stars on photographic plates.',
        ],
        correct: 0,
        explanation:
          'Significance means why the discovery mattered. The notes say it "gave astronomers a way to calculate distances to faraway galaxies," and only the first choice includes that consequence along with the discovery itself. The choice beginning "In 1912" is the most tempting: it states the discovery accurately but stops before saying why it was important. The other two choices describe Leavitt and her daily work, not the discovery.',
        hint: 'Stating a discovery and explaining why it mattered are two different things. Which choice does the second?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'This introduces Leavitt but does not mention her discovery or why it mattered.',
          },
          2: {
            type: 'TRAP',
            why: 'This states the discovery but not its significance: that it let astronomers measure distances to faraway galaxies.',
          },
          3: {
            type: 'MISREAD',
            why: 'Measuring brightness on plates was her routine work, not the discovery or its importance.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Desert plants have evolved a variety of strategies for surviving long periods without rain.\n• The saguaro cactus stores water in its pleated stem, which expands after rain.\n• The creosote bush has small leaves coated with a waxy resin that reduces water loss.\n• Some desert grasses complete their life cycle within a few weeks after rain and survive dry periods as seeds.',
        stem: 'The student wants to make a generalization about desert plants. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'The saguaro cactus stores water in a pleated stem that expands after rain.',
          'Desert plants have evolved a variety of strategies for surviving long periods without rain, from storing water to spending dry seasons as seeds.',
          'The creosote bush has small leaves that are coated with a waxy resin that reduces water loss.',
          'Some desert grasses survive dry periods as seeds, completing their life cycle within a few weeks after rain.',
        ],
        correct: 1,
        explanation:
          'A generalization is a broad statement about a whole group. “Desert plants have evolved a variety of strategies for surviving long periods without rain, from storing water to spending dry seasons as seeds.” makes a claim about desert plants in general, and its examples only support that broad claim. The other three choices each describe a single species or type of plant. They are specific examples, not generalizations.',
        hint: 'Which choice is about desert plants as a group rather than one kind of plant?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This describes one plant, the saguaro. A generalization is about desert plants as a group.',
          },
          2: {
            type: 'MISREAD',
            why: 'The waxy leaves are one example from one species, not a broad statement about desert plants.',
          },
          3: {
            type: 'TRAP',
            why: '"Some desert grasses" sounds broad, but it is still one kind of plant. The generalization covers all desert plants.',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Green tea and black tea both come from the leaves of the *Camellia sinensis* plant.\n• To make green tea, leaves are heated soon after picking, which stops oxidation.\n• To make black tea, leaves are rolled and left exposed to air so that they fully oxidize.\n• Oxidation darkens the leaves and changes their flavor.',
        stem: 'The student wants to explain why green tea and black tea differ even though they come from the same plant. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Green tea and black tea both come from the leaves of the *Camellia sinensis* plant.',
          'To make black tea, leaves are rolled and left exposed to air, which darkens them and changes their flavor.',
          'Although both come from the *Camellia sinensis* plant, green tea leaves are heated to stop oxidation, while black tea leaves are left to oxidize fully, which darkens them and changes their flavor.',
          'Oxidation is a process that darkens tea leaves and changes their flavor.',
        ],
        correct: 2,
        explanation:
          'The goal has two parts: acknowledge the shared plant, and explain what makes the teas different. The choice beginning "Although both come from" does both, contrasting the two processes (heating to stop oxidation versus full oxidation) and stating the effect of oxidation. The choice about black tea alone explains only one tea, so it cannot show why the two differ. The sentence about the shared plant gives the similarity with no explanation of the difference. The definition of oxidation never connects it to either kind of tea.',
        hint: 'To explain a difference, the sentence has to say what happens to each kind of tea.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This gives the shared plant, which is only the setup. It never explains why the teas differ.',
          },
          1: {
            type: 'TRAP',
            why: 'This explains black tea well, but green tea is missing, so the difference between them is not explained.',
          },
          3: {
            type: 'TRAP',
            why: 'Oxidation is the key, but this never says that one tea is oxidized and the other is not.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Psychologist Lena Moravec studied whether the method students use to take notes affects how well they learn.\n• 120 college students watched the same 20-minute lecture.\n• Half took notes by hand; the other half typed notes on laptops.\n• A week later, all the students took a quiz on the lecture.\n• Students who had taken notes by hand scored higher on questions about concepts.',
        stem: 'The student wants to state the question that Moravec set out to answer. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          "In Moravec's study, students who took notes by hand scored higher on questions about concepts.",
          'Moravec had 120 college students watch the same 20-minute lecture and take notes either by hand or on laptops.',
          "A week after watching a lecture, the students in Moravec's study took a quiz on it.",
          'Psychologist Lena Moravec investigated whether the method students use to take notes affects how well they learn.',
        ],
        correct: 3,
        explanation:
          'A research question is what the researcher wanted to find out before the study began. “Psychologist Lena Moravec investigated whether the method students use to take notes affects how well they learn.” states it. The choice about handwritten notes scoring higher is the result, which answers the question rather than stating it. The choices about the lecture and the quiz describe the method, that is, how the question was tested.',
        hint: 'Separate three things: what she wanted to know, what she did, and what she found.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This is the study’s result, the answer to her question, not the question itself.',
          },
          1: {
            type: 'TRAP',
            why: 'This describes how the study was set up. It shows what she did, not what she wanted to find out.',
          },
          2: {
            type: 'MISREAD',
            why: 'The quiz is one step of the procedure. It does not state the research question.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• The Great Green Wall is an initiative launched by the African Union in 2007.\n• It aims to restore degraded land across the Sahel, the region just south of the Sahara.\n• The planned band of vegetation would stretch about 8,000 kilometers, from Senegal to Djibouti.\n• Its organizers hope to restore 100 million hectares of land by 2030.\n• Local farmers plant drought-resistant trees and grasses.',
        stem: 'The student wants to emphasize the scale of the Great Green Wall initiative. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Stretching about 8,000 kilometers from Senegal to Djibouti, the Great Green Wall aims to restore 100 million hectares of land by 2030.',
          'The Great Green Wall, an initiative launched by the African Union in 2007, aims to restore degraded land.',
          'As part of the Great Green Wall initiative, local farmers plant drought-resistant trees and grasses.',
          'The Great Green Wall aims to restore degraded land in the Sahel, the region just south of the Sahara.',
        ],
        correct: 0,
        explanation:
          'Scale means size, so the right sentence should use the figures that show how large the project is. “Stretching about 8,000 kilometers from Senegal to Djibouti, the Great Green Wall aims to restore 100 million hectares of land by 2030.” gives both the length and the area. The other choices describe who launched the initiative, what farmers do, and where the land is, but none conveys its size.',
        hint: 'Which choice uses numbers that show how big the project is?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'This gives who started the project and when. It says nothing about how large it is.',
          },
          2: {
            type: 'TRAP',
            why: 'This describes the work farmers do, a detail of the project, not its size.',
          },
          3: {
            type: 'TRAP',
            why: 'Naming a whole region hints at size, but the measurements that show scale (8,000 km, 100 million hectares) are missing.',
          },
        },
      },
      {
        id: 'q110',
        difficulty: 'MEDIUM',
        passage:
          "While researching a topic, a student has taken the following notes:\n• *The Salt Road* is a 2016 novel by Kenyan writer Wanjiru Kamau.\n• It follows three generations of a family of salt traders on the shores of Lake Magadi.\n• The novel is told from the perspective of the family's youngest daughter.\n• *The Salt Road* won a regional literary prize in 2017.",
        stem: 'The student wants to introduce the novel and its author to an audience unfamiliar with both. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          "*The Salt Road*, which is told from the perspective of a family's youngest daughter, won a regional literary prize in 2017.",
          '*The Salt Road*, a 2016 novel by Kenyan writer Wanjiru Kamau, follows three generations of a family of salt traders on the shores of Lake Magadi.',
          "Kamau's novel follows three generations of a family of salt traders.",
          "Wanjiru Kamau's *The Salt Road* won a regional literary prize in 2017.",
        ],
        correct: 1,
        explanation:
          'For readers who know neither the book nor the writer, the sentence must identify both: what the book is about and who Kamau is. The choice beginning "*The Salt Road*, a 2016 novel by Kenyan writer Wanjiru Kamau" names the title, identifies the author, and summarizes the story. The choice about the prize and the daughter\'s perspective never names the author. "Kamau\'s novel follows…" uses only a surname, which means nothing to an unfamiliar reader, and omits the title. "Wanjiru Kamau\'s *The Salt Road* won…" names both but never explains who Kamau is or what the book is about.',
        hint: 'Imagine a reader who has never heard of either. What would that reader need to know about the book and about the writer?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This describes the book but never names or identifies its author, which is half the goal.',
          },
          2: {
            type: 'MISREAD',
            why: 'A bare surname and no title assume the reader already knows the writer and the book.',
          },
          3: {
            type: 'TRAP',
            why: 'Both names appear, but you never learn who Kamau is or what the novel is about.',
          },
        },
      },
      {
        id: 'q111',
        difficulty: 'MEDIUM',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Egyptian hieroglyphs were used from about 3200 BCE until the fourth century CE.\n• Maya script was used in Mesoamerica from about the third century BCE until the 1500s.\n• Both systems combined signs representing whole words with signs representing sounds.\n• Egyptian hieroglyphs were deciphered in the 1820s, with help from the Rosetta Stone.\n• Most Maya script was deciphered in the second half of the twentieth century.',
        stem: 'The student wants to emphasize a similarity between the two writing systems. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Egyptian hieroglyphs were deciphered in the 1820s, whereas most Maya script was deciphered in the second half of the twentieth century.',
          'Maya script, which was used in Mesoamerica, combined signs representing whole words with signs representing sounds.',
          'Both Egyptian hieroglyphs and Maya script combined signs that represented whole words with signs that represented sounds.',
          'Egyptian hieroglyphs were used for thousands of years, from about 3200 BCE until the fourth century CE.',
        ],
        correct: 2,
        explanation:
          "A similarity must name both systems and something they share. “Both Egyptian hieroglyphs and Maya script combined signs that represented whole words with signs that represented sounds.” does exactly that. The sentence about decipherment dates mentions both systems but contrasts them. The sentence about Maya script states the shared feature but for only one system, so the reader cannot see the similarity. The sentence about hieroglyphs' long use mentions only one system.",
        hint: 'A similarity needs both writing systems plus a word like "both."',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Both systems appear, but "whereas" sets up a difference in when they were deciphered.',
          },
          1: {
            type: 'TRAP',
            why: 'This is the shared feature, but only Maya script is named, so the similarity is never shown.',
          },
          3: {
            type: 'MISREAD',
            why: 'This covers only hieroglyphs and their dates. Maya script is not mentioned.',
          },
        },
      },
      {
        id: 'q112',
        difficulty: 'HARD',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Traditionally, archaeologists mapped sites in dense forest by walking the ground and clearing vegetation.\n• Mapping a few square kilometers this way could take years.\n• Lidar is a remote-sensing method in which aircraft fire laser pulses at the ground.\n• Some pulses pass through gaps in the forest canopy, revealing the ground beneath.\n• In 2018, researchers reported that a lidar survey had mapped more than 2,100 square kilometers of forest in Guatemala, revealing thousands of previously unknown Maya structures.',
        stem: 'The student wants to emphasize an advantage of lidar over traditional mapping methods. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Lidar is a remote-sensing method in which laser pulses fired from aircraft pass through gaps in the forest canopy to reveal the ground beneath.',
          'In 2018, researchers reported that a lidar survey had mapped more than 2,100 square kilometers of forest in Guatemala, revealing thousands of previously unknown Maya structures.',
          'Traditionally, archaeologists mapping sites in dense forest walked the ground and cleared vegetation, a process that could take years.',
          'Whereas mapping a few square kilometers of dense forest on foot could take years, a lidar survey reported in 2018 mapped more than 2,100 square kilometers of forest in Guatemala.',
        ],
        correct: 3,
        explanation:
          'An advantage "over traditional methods" requires a comparison: the sentence must set lidar against the old way. The choice beginning "Whereas mapping a few square kilometers" contrasts years of work for a few square kilometers with a single survey covering more than 2,100. The 2018 survey sentence is the most tempting because the result is impressive, but without the traditional method for comparison, a reader cannot tell that lidar is better. The description of how lidar works and the description of traditional mapping each cover only one method.',
        hint: '"Over traditional methods" is part of the goal. Which choice actually puts the two methods side by side?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This explains how lidar works, but it never compares lidar with the traditional method, so no advantage is shown.',
          },
          1: {
            type: 'TRAP',
            why: 'An impressive result, but with no comparison to mapping on foot, you cannot see that lidar is better than the old method.',
          },
          2: {
            type: 'MISREAD',
            why: 'This describes only the traditional method. Lidar never appears, so no advantage is shown.',
          },
        },
      },
      {
        id: 'q113',
        difficulty: 'HARD',
        passage:
          'While researching a topic, a student has taken the following notes:\n• For decades, biologists assumed that coral reefs could not survive in water cooler than about 18°C.\n• In 2020, marine biologist Keiko Morales surveyed reefs off the coast of southern Japan.\n• She found reef-building corals thriving in water that regularly drops to 14°C in winter.\n• These corals grew more slowly than tropical corals.\n• Morales suggests that cool-water reefs could serve as refuges as oceans warm.',
        stem: "The student wants to emphasize how Morales's finding challenged an earlier assumption. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        choices: [
          'Although biologists had long assumed that coral reefs could not survive in water cooler than about 18°C, Morales found reef-building corals thriving off southern Japan in water that regularly drops to 14°C.',
          'Off the coast of southern Japan, Morales found reef-building corals that grew more slowly than tropical corals.',
          'Morales suggests that cool-water reefs, like those she surveyed off southern Japan, could serve as refuges as oceans warm.',
          'Morales found reef-building corals thriving off southern Japan in water that regularly drops to 14°C in winter.',
        ],
        correct: 0,
        explanation:
          'To show that a finding challenged an assumption, the sentence must state both the assumption and the finding that contradicts it. The choice beginning "Although biologists had long assumed" sets the old 18°C limit against corals thriving at 14°C. The choice stating that Morales found corals thriving at 14°C is very tempting, since it is the challenging finding itself, but without the 18°C assumption a reader has no way to know it overturned anything. The slower growth and the idea of refuges are accurate but unrelated to the assumption.',
        hint: 'A reader can only see that something was "challenged" if the sentence also says what people used to believe.',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'Slower growth is a detail of the finding. It does not mention or challenge the 18°C assumption.',
          },
          2: {
            type: 'TRAP',
            why: 'This is Morales’s suggestion about the future, not how her finding overturned an older belief.',
          },
          3: {
            type: 'TRAP',
            why: 'This is the finding, but the 18°C assumption is missing, so a reader cannot tell it challenged anything.',
          },
        },
      },
      {
        id: 'q114',
        difficulty: 'HARD',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Biochar is a charcoal-like material made by heating plant waste in a low-oxygen environment.\n• When added to soil, biochar can help the soil retain water and nutrients.\n• Biochar also locks away carbon that would otherwise be released as the plant waste decays.\n• Centuries ago, farmers in the Amazon basin added charcoal to their soils, creating fertile "dark earths."',
        stem: 'The student wants to explain, to an audience unfamiliar with biochar, how it could benefit farmers. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Biochar can help soil retain water and nutrients, and it locks away carbon that would otherwise be released as plant waste decays.',
          'Biochar, a charcoal-like material made by heating plant waste in a low-oxygen environment, can help soil retain water and nutrients.',
          'Biochar, a charcoal-like material made by heating plant waste in a low-oxygen environment, locks away carbon that would otherwise be released as the waste decays.',
          'Centuries ago, farmers in the Amazon basin added charcoal to their soils, creating fertile "dark earths."',
        ],
        correct: 1,
        explanation:
          'The goal has two requirements: define biochar for readers who do not know it, and give a benefit to farmers. The choice that defines biochar and says it "can help soil retain water and nutrients" meets both, since better soil directly helps crops. The other choice with the same definition is a close trap: storing carbon is a benefit to the climate, not to a farmer\'s fields. The first choice gives the farming benefit but never explains what biochar is. The Amazon sentence is about charcoal used long ago and never mentions biochar.',
        hint: 'Check two things in every choice: Does it explain what biochar is? Does the benefit help farmers specifically?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The soil benefit is here, but an unfamiliar reader is never told what biochar is.',
          },
          2: {
            type: 'TRAP',
            why: 'The definition is right, but locking away carbon helps the climate. It is not a benefit to farmers’ crops or soil.',
          },
          3: {
            type: 'MISREAD',
            why: 'This is about charcoal used centuries ago. It never defines biochar or says how it helps today’s farmers.',
          },
        },
      },
      {
        id: 'q115',
        difficulty: 'HARD',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Scientists have proposed several explanations for why zebras have stripes.\n• One hypothesis holds that stripes confuse predators such as lions.\n• Another holds that stripes deter biting flies.\n• In a 2019 experiment, horses wearing striped coats received far fewer fly landings than horses wearing solid-colored coats.\n• Researchers have found no evidence that lions have more difficulty catching striped prey.',
        stem: 'The student wants to identify the hypothesis that is better supported by evidence and to present that evidence. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          "Some scientists hypothesize that zebras' stripes confuse predators such as lions, while others hypothesize that the stripes deter biting flies.",
          'Researchers have found no evidence that lions have more difficulty catching striped prey.',
          'The hypothesis that stripes deter biting flies is supported by a 2019 experiment in which horses wearing striped coats received far fewer fly landings than horses wearing solid-colored coats.',
          'In a 2019 experiment, researchers compared horses wearing striped coats with horses wearing solid-colored coats.',
        ],
        correct: 2,
        explanation:
          'The goal has two parts: name the better-supported hypothesis, and give the evidence. The choice beginning "The hypothesis that stripes deter biting flies is supported" names the fly hypothesis and cites the horse experiment\'s result. The sentence listing both hypotheses presents them as equals and gives no evidence. The sentence about lions is evidence against one hypothesis, but it never says which explanation the evidence favors. The description of the 2019 experiment gives the setup without its result, so it supports nothing.',
        hint: 'The right sentence has to do two jobs: point to one hypothesis, and give the result that backs it up.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Both hypotheses are listed as equals. You never learn which one the evidence supports or what that evidence is.',
          },
          1: {
            type: 'TRAP',
            why: 'This weakens the predator idea but never names the hypothesis that is supported or gives evidence for it.',
          },
          3: {
            type: 'MISREAD',
            why: 'This describes the experiment’s setup but leaves out its result, so it supports no hypothesis.',
          },
        },
      },
      {
        id: 'q116',
        difficulty: 'HARD',
        passage:
          'While researching a topic, a student has taken the following notes:\n• Stonehenge is a ring of standing stones in southern England, built in stages beginning around 3000 BCE.\n• Its main axis lines up with sunrise at the summer solstice.\n• Chankillo is a site in coastal Peru built around 250 BCE.\n• It includes a row of 13 stone towers along a ridge.\n• Viewed from fixed points, the sun rises or sets behind different towers over the year, marking the solstices.',
        stem: 'The student wants to emphasize that the two sites, though different in design, shared a purpose. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Stonehenge is a ring of standing stones, while Chankillo includes a row of 13 stone towers along a ridge.',
          'Both Stonehenge and Chankillo are ancient stone sites, one in southern England and the other in coastal Peru.',
          'Chankillo, a site in coastal Peru, includes a row of 13 stone towers behind which the sun rises or sets at different points in the year, marking the solstices.',
          'Although Stonehenge is a ring of standing stones and Chankillo is a row of 13 towers, both sites are aligned with the sun to mark solstices.',
        ],
        correct: 3,
        explanation:
          'The goal has two parts: a difference in design and a shared purpose. The choice beginning "Although Stonehenge is a ring" contrasts the ring with the row of towers and then names the common purpose, marking solstices. The sentence contrasting the ring and the towers gives only the difference in design. The sentence calling both "ancient stone sites" states a similarity, but a similarity of material and age, not of purpose. The Chankillo sentence explains a purpose for just one site.',
        hint: 'Check for both halves: how the sites look different, and what they were both used for.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This gives the difference in design but never says what purpose the two sites shared.',
          },
          1: {
            type: 'TRAP',
            why: 'This is a similarity, but of age and material, not purpose. It also contrasts location, not design.',
          },
          2: {
            type: 'MISREAD',
            why: 'Chankillo’s purpose is explained, but Stonehenge is left out, so nothing is shared or contrasted.',
          },
        },
      },
    ],
    transitions: [
      {
        id: 'q101',
        difficulty: 'EASY',
        passage:
          'Most bats rely on echolocation, emitting high-pitched calls and listening for the echoes to locate prey in the dark. ______ fruit bats of the genus *Pteropus* do not echolocate at all; they find food mainly by sight and smell.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['However,', 'For example,', 'Therefore,', 'Additionally,'],
        correct: 0,
        explanation:
          'The first sentence describes what "most bats" do; the second describes bats that do the opposite. That contrast calls for “However,”. “For example,” would make *Pteropus* an example of bats that echolocate, but they do not. “Therefore,” would mean the habits of most bats cause *Pteropus* not to echolocate. “Additionally,” would add a similar point, but the second sentence is an exception, not more of the same.',
        hint: 'Do the fruit bats behave like "most bats" or differently?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'These bats do not echolocate, so they cannot be an example of bats that do. The second sentence is an exception.',
          },
          2: {
            type: 'CONCEPT',
            why: 'What most bats do does not cause these fruit bats to skip echolocation. "Therefore" signals a result.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Additionally" adds a point in the same direction, but these bats break the pattern instead of adding to it.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        passage:
          "The bridge's steel cables had corroded badly after decades of exposure to salt spray from the harbor. ______ city engineers closed the bridge to heavy trucks until the cables could be replaced.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Nonetheless,', 'Accordingly,', 'For instance,', 'Similarly,'],
        correct: 1,
        explanation:
          'The engineers closed the bridge to heavy trucks because the cables were corroded, so the second sentence is a response to the first. “Accordingly,” signals an action taken as a result of a situation. “Nonetheless,” would mean the engineers closed the bridge despite the corrosion, which reverses the logic. “For instance,” would make the closure an example of corrosion. “Similarly,” would present the closure as a parallel event rather than a response.',
        hint: 'Why did the engineers close the bridge?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Nonetheless" means "despite that," but the closure happened because of the corrosion, not in spite of it.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Closing the bridge is not an example of corrosion. It is what engineers did because of it.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Similarly" signals a parallel event. The closure is a response caused by the corroded cables.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        passage:
          'Many common foods were first grown in the Americas and spread to the rest of the world only after the 1500s. ______ tomatoes, which are now central to Italian cooking, were unknown in Italy until Spanish ships brought them from Mexico.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Still,', 'Instead,', 'For example,', 'In conclusion,'],
        correct: 2,
        explanation:
          'The first sentence makes a general claim about foods from the Americas; the second gives one specific case, tomatoes. “For example,” introduces an illustration of a general claim. “Still,” and “Instead,” signal contrast or replacement, but the tomato story supports the claim. “In conclusion,” would sum up an argument, yet the second sentence adds a specific case rather than a summary.',
        hint: 'Is the tomato sentence a general claim, a contrast, or one specific case?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Still" means "despite that," but the tomato story agrees with the first sentence.',
          },
          1: {
            type: 'CONCEPT',
            why: '"Instead" means one thing replaces another. The tomato is a case of the claim, not a replacement for it.',
          },
          3: {
            type: 'METHOD',
            why: 'A two-sentence text has nothing to conclude, and the tomato sentence adds a specific case, not a summary.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'EASY',
        passage:
          'Before a hot-air balloon can take off, the crew spreads the fabric envelope flat on the ground and uses a large fan to fill it with cold air. ______ the pilot fires the burner, heating the air inside until the balloon rises upright.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['For instance,', 'However,', 'In other words,', 'Next,'],
        correct: 3,
        explanation:
          'The text describes the steps of launching a balloon in order: first the envelope is filled with cold air, then the air is heated. “Next,” marks the following step. “For instance,” would make firing the burner an example of filling the envelope with a fan. “However,” signals a contrast, but heating the air simply continues the process. “In other words,” would mean the second sentence restates the first, yet it describes a different step.',
        hint: 'The text describes a process. Where does firing the burner fall in that process?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Firing the burner is a separate step, not an example of filling the envelope with a fan.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Nothing is being contrasted. Heating the air is just the step after filling the envelope.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The second sentence describes a new step, not the same step in different words.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        passage:
          'Community gardens give city residents access to fresh, affordable vegetables. ______ studies have found that neighborhoods with community gardens report stronger social ties, as neighbors who garden together come to know one another.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Moreover,', 'Nevertheless,', 'Consequently,', 'Instead,'],
        correct: 0,
        explanation:
          'The first sentence gives one benefit of community gardens (fresh vegetables); the second gives a separate benefit (stronger social ties). Adding a further point in the same direction calls for “Moreover,”. “Consequently,” is tempting because the gardens cause stronger ties, but the text says the ties come from neighbors gardening together, not from access to vegetables, which is what the first sentence describes. “Nevertheless,” and “Instead,” signal contrast or replacement, yet both sentences praise the gardens.',
        hint: 'Is the second sentence a result of cheap vegetables, or another benefit of gardens?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'Both sentences describe benefits, so there is nothing to contrast. "Nevertheless" means "despite that."',
          },
          2: {
            type: 'TRAP',
            why: 'Gardens do build ties, but the text credits gardening together, not access to vegetables. This is a second benefit, not a result.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Social ties do not replace fresh vegetables. They are an added benefit, not an alternative.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'MEDIUM',
        passage:
          "Glaciologists describe Antarctica's Thwaites Glacier as having a negative mass balance. ______ the glacier loses more ice each year, through melting and the breaking off of icebergs, than it gains from snowfall.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['For example,', 'In other words,', 'However,', 'Previously,'],
        correct: 1,
        explanation:
          'The first sentence uses a technical term, "negative mass balance," and the second explains what that term means in plain language. A restatement in clearer words calls for “In other words,”. “For example,” would present the second sentence as one instance of the term, but it is a definition of it. “However,” signals a contrast, yet the two sentences say the same thing. “Previously,” would place the ice loss earlier in time, which the text does not suggest.',
        hint: 'Does the second sentence add a new idea, or explain the phrase "negative mass balance"?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The second sentence defines the term rather than giving one case of it, so "For example" mislabels a restatement.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Losing more ice than it gains is what a negative mass balance means. Nothing is contrasted.',
          },
          3: {
            type: 'CONCEPT',
            why: '"Previously" signals an earlier time, but the text describes what happens each year now.',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        passage:
          "When a landslide destroyed part of the region's main highway, officials decided not to rebuild the road along its original route through the unstable canyon. ______ they constructed a new road along the ridge above, where the ground is more solid.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Similarly,', 'For instance,', 'Instead,', 'Furthermore,'],
        correct: 2,
        explanation:
          'The first sentence says what officials chose not to do (rebuild in the canyon); the second says what they did in its place (build along the ridge). “Instead,” signals that one action replaces another. “Similarly,” would present the ridge road as a parallel to the canyon route. “For instance,” would make it an example of not rebuilding. “Furthermore,” would add a second, unrelated point rather than the alternative to the rejected plan.',
        hint: 'The officials rejected one plan. What does the second sentence describe?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The ridge road is not like the canyon route. It takes the place of the rejected plan.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Building on the ridge is not an example of declining to rebuild. It is what was done in its place.',
          },
          3: {
            type: 'TRAP',
            why: '"Furthermore" just piles on another point, missing that the ridge road replaces the rejected canyon route.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'MEDIUM',
        passage:
          "Octopuses have no bones; the only hard part of an octopus's body is its small beak. ______ an octopus can squeeze through any opening larger than its beak, escaping through gaps that seem far too small for its body.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Even so,', 'By contrast,', 'For example,', 'Thus,'],
        correct: 3,
        explanation:
          'Because an octopus has no bones and only a small beak, it can fit through tiny openings. The second sentence is a result of the first, so “Thus,” fits. “Even so,” would mean the octopus squeezes through gaps despite having no bones, reversing the logic. “By contrast,” signals an opposing idea. “For example,” would make squeezing through gaps an illustration of having no bones, when it is a consequence of that fact.',
        hint: 'What makes it possible for an octopus to fit through a small gap?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '"Even so" means "despite that," but lacking bones is the reason the octopus can squeeze through, not an obstacle.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The two sentences do not oppose each other. The first explains the second.',
          },
          2: {
            type: 'TRAP',
            why: 'Squeezing through gaps is a consequence of having no bones, not an example of what having no bones is.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'MEDIUM',
        passage:
          "Some musicians have used their instruments in ways the instruments' makers never intended. ______ in the 1940s, composer John Cage placed screws, bolts, and strips of rubber between a piano's strings, making it sound like a small percussion ensemble.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['For instance,', 'Nevertheless,', 'As a result,', 'Meanwhile,'],
        correct: 0,
        explanation:
          "The first sentence makes a general claim about musicians using instruments in unintended ways; the second describes one musician doing exactly that. “For instance,” introduces a specific case of a general claim. “Nevertheless,” signals contrast, but Cage's piano supports the claim. “As a result,” would mean the general tendency caused Cage's experiment. “Meanwhile,” would describe something happening at the same time, missing the example relationship.",
        hint: "How does Cage's piano relate to the claim about musicians in the first sentence?",
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'Cage’s piano agrees with the first sentence, so a "despite that" word does not fit.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A general tendency among musicians did not cause Cage’s experiment. His piano is a case of that tendency.',
          },
          3: {
            type: 'METHOD',
            why: '"Meanwhile" signals two things at the same time. Cage’s piano is an illustration of the general claim.',
          },
        },
      },
      {
        id: 'q110',
        difficulty: 'MEDIUM',
        passage:
          'Emperor penguins breed during the harsh Antarctic winter, incubating their eggs on sea ice in temperatures that can fall below minus 40°C. ______ Adélie penguins wait until the Antarctic spring to breed, nesting on rocky shores that are free of ice.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Therefore,', 'By contrast,', 'Specifically,', 'For example,'],
        correct: 1,
        explanation:
          "The text compares two species: emperor penguins breed in winter on sea ice, while Adélie penguins breed in spring on ice-free rock. Setting two different things side by side calls for “By contrast,”. “Therefore,” would mean the emperors' winter breeding causes the Adélies to wait. “Specifically,” would add detail about emperor penguins, but the sentence is about a different species. “For example,” would make Adélies an example of winter breeding, which they are not.",
        hint: 'Do Adélie penguins breed the same way emperor penguins do?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Emperor penguins’ habits do not cause Adélies to wait until spring. The two are being compared.',
          },
          2: {
            type: 'CONCEPT',
            why: '"Specifically" adds detail about the same subject, but this sentence switches to a different species.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Adélies breed in spring, so they are not an example of winter breeding on sea ice.',
          },
        },
      },
      {
        id: 'q111',
        difficulty: 'MEDIUM',
        passage:
          "After arriving in Paris in 1925, the dancer Josephine Baker performed in a revue at the Théâtre des Champs-Élysées and quickly became one of the city's most celebrated entertainers. ______ during World War II, she used her fame to aid the French Resistance, carrying secret messages written in invisible ink on her sheet music.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['For example,', 'In contrast,', 'Later,', 'Therefore,'],
        correct: 2,
        explanation:
          "The text moves through Baker's life in time order: her arrival and fame in 1925, then her wartime work more than a decade afterward. “Later,” signals that sequence. “For example,” would present her Resistance work as an example of her success as an entertainer, which it is not. “In contrast,” suggests opposition, but the second sentence builds on her fame rather than opposing it. “Therefore,” would claim her fame caused her to join the Resistance, which the text does not say.",
        hint: 'Notice the dates. How are the two sentences ordered?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Carrying secret messages is not an example of performing in Paris. It is a later chapter of her life.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Her wartime work uses her fame rather than opposing it, so there is no contrast.',
          },
          3: {
            type: 'TRAP',
            why: 'Her fame helped, but the text never says it caused her to join the Resistance. The link here is time.',
          },
        },
      },
      {
        id: 'q112',
        difficulty: 'HARD',
        passage:
          "Critics of the city's new bike-share program argue that it has been a waste of public money. ______ the program's first year was disappointing: riders took fewer than half the trips that planners had projected. But ridership more than doubled in the second year, and the program now covers most of its operating costs through rental fees.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Consequently,', 'Likewise,', 'Instead,', 'To be sure,'],
        correct: 3,
        explanation:
          'The author grants a fact that supports the critics (the first year was disappointing) and then pushes back with "But" in the next sentence. Admitting a point before arguing against it is a concession, signaled by “To be sure,”. “Consequently,” would mean the critics\' argument caused the poor first year, reversing the relationship. “Likewise,” would treat the first year as a parallel case of something else. “Instead,” is tempting because the passage turns against the critics, but the turn comes with "But"; the sentence at the blank agrees with them.',
        hint: 'The sentence after the blank partly agrees with the critics, and the next one begins with "But." What is the author doing at the blank?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The critics’ argument did not cause the weak first year. "Consequently" reverses cause and claim.',
          },
          1: {
            type: 'CONCEPT',
            why: '"Likewise" signals a parallel case, but the sentence describes the same program the critics are attacking.',
          },
          2: {
            type: 'TRAP',
            why: 'The text does turn against the critics, but at "But." The sentence at the blank agrees with them, so it is a concession.',
          },
        },
      },
      {
        id: 'q113',
        difficulty: 'HARD',
        passage:
          "Many plants in Namibia's coastal desert never receive enough rain to survive on rainfall alone. They depend instead on fog that rolls in from the Atlantic Ocean on most mornings, condensing on their leaves and dripping down to their roots. ______ for these plants, the ocean, not the sky, is the main source of water.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['In effect,', 'Nevertheless,', 'For instance,', 'Similarly,'],
        correct: 0,
        explanation:
          'The final sentence sums up the previous two in a broader, more striking way: since the plants get their water from ocean fog rather than rain, the ocean is effectively their water supply. “In effect,” introduces a restatement of what the facts amount to. “Similarly,” would add a parallel case, but the sentence is about the same plants and the same fog. “For instance,” would make the final sentence an example, yet it is a summary. “Nevertheless,” signals that something happens despite the previous point, but the final sentence follows directly from it.',
        hint: 'Is the last sentence new information, or a way of describing what the fog facts amount to?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'The last sentence follows from the fog facts rather than going against them, so "Nevertheless" is backward.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The final sentence is not a specific case. It is a broad summary of what the fog facts mean.',
          },
          3: {
            type: 'TRAP',
            why: 'It may sound like a parallel point, but it is about the same plants and fog, restated, not a new similar case.',
          },
        },
      },
      {
        id: 'q114',
        difficulty: 'HARD',
        passage:
          'The spectacled bear, the only bear species native to South America, spends much of its time high in the trees of Andean cloud forests. Researchers have rarely observed the bears directly, since the animals are shy and the terrain is steep. ______ camera traps and studies of the branch platforms the bears build for feeding have allowed scientists to piece together a detailed picture of their diet and habits.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Indeed,', 'Even so,', 'Similarly,', 'In other words,'],
        correct: 1,
        explanation:
          "The second sentence presents an obstacle (the bears are rarely seen), and the third reports that scientists learned a great deal anyway. Success despite a difficulty is signaled by “Even so,”. “Indeed,” would reinforce the previous sentence, but the third sentence goes against the expectation it creates. “Similarly,” would present a parallel point, and “In other words,” a restatement, but a detailed picture of the bears' habits is neither like nor the same as rarely seeing them.",
        hint: 'Given that the bears are rarely seen, is it expected or surprising that scientists know so much about them?',
        traps: {
          0: {
            type: 'TRAP',
            why: '"Indeed" would reinforce how hard the bears are to see, but the next sentence reports success despite that.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Learning a lot about the bears is not similar to rarely seeing them. It happens in spite of it.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A detailed picture of the bears’ habits does not restate the fact that they are rarely observed.',
          },
        },
      },
      {
        id: 'q115',
        difficulty: 'HARD',
        passage:
          'In 1977, Wangari Maathai founded the Green Belt Movement in Kenya, encouraging rural women to plant trees to restore damaged land and provide firewood. The movement grew slowly at first, and Maathai faced opposition from government officials who saw her activism as a threat. ______ the movement planted more than 30 million trees, and in 2004 Maathai became the first African woman to receive the Nobel Peace Prize.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Consequently,', 'For instance,', 'Ultimately,', 'Similarly,'],
        correct: 2,
        explanation:
          "The passage traces the movement over time: a slow start and opposition, then, in the long run, enormous success. “Ultimately,” signals the final outcome after a series of events or difficulties. “Consequently,” is tempting because the last sentence comes after the struggles, but the slow growth and opposition did not cause the movement's success. “For instance,” would make the 30 million trees an example of the opposition, and “Similarly,” would make the success parallel to the struggles; both misread the shift from difficulty to achievement.",
        hint: 'Did the slow start and opposition cause the success, or did success come in the end anyway?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The success came after the struggles, not because of them. Opposition did not cause 30 million trees.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Planting 30 million trees is not an example of slow growth or opposition. It is the long-term result.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A Nobel Prize and millions of trees are not like a slow start and opposition. The story turns toward success.',
          },
        },
      },
      {
        id: 'q116',
        difficulty: 'HARD',
        passage:
          "Ornithologist Felipe Arce argues that a new glass skyscraper downtown poses a serious danger to migrating birds. The building's designers dispute this, noting that its windows are made of patterned glass that birds can see and avoid. Arce does not deny that the patterned glass helps. ______ he contends that the building's bright nighttime lighting, which can disorient birds flying in the dark, outweighs that benefit.",
        stem: 'Which choice completes the text with the most logical transition?',
        choices: ['Indeed,', 'Accordingly,', 'For instance,', 'Nonetheless,'],
        correct: 3,
        explanation:
          "Arce grants the designers' point (the patterned glass helps), and the final sentence says he still believes the building is dangerous because of its lighting. Maintaining a position despite a granted point calls for “Nonetheless,”. “Indeed,” would intensify his agreement that the glass helps, but the sentence turns against the designers. “Accordingly,” would mean his concern about lighting follows from admitting the glass helps. “For instance,” would make the lighting an example of the glass helping, the opposite of Arce's point.",
        hint: 'Arce admits one thing. Does the final sentence build on that admission or hold his ground in spite of it?',
        traps: {
          0: {
            type: 'TRAP',
            why: '"Indeed" would strengthen his admission that the glass helps, but the next sentence argues the building is still dangerous.',
          },
          1: {
            type: 'CONCEPT',
            why: 'His worry about lighting does not follow from admitting the glass helps. He holds it in spite of that.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The lighting is not an example of the glass helping birds. It is a danger that outweighs that benefit.',
          },
        },
      },
    ],
  },
};
