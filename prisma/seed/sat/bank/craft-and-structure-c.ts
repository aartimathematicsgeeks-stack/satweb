import type { SatBank } from '../types';

/** Extra craft-and-structure items (part c). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'craft-and-structure',
  items: {
    'words-in-context': [
      {
        id: 'q301',
        difficulty: 'EASY',
        passage:
          "Engineers designed the new pedestrian bridge to be ______ during earthquakes: rather than resisting the ground's motion, its steel cables let the deck sway several centimeters in any direction and then settle back into its original position.",
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['rigid', 'decorative', 'pliant', 'temporary'],
        correct: 2,
        explanation:
          'The colon explains the blank: instead of "resisting the ground\'s motion," the bridge lets its deck sway and then return to place. A structure that bends without breaking is “pliant.” “rigid” is the opposite: a rigid bridge would resist the motion. “decorative” describes appearance, which the text does not discuss. “temporary” contradicts the fact that the deck returns "to its original position" after each quake.',
        hint: 'The bridge does NOT resist the motion. What word describes something that bends and then returns to shape?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You may expect a strong bridge to be stiff, but the text says it moves with the ground "rather than resisting" it.',
          },
          1: {
            type: 'TRAP',
            why: 'Steel cables can be attractive, but the text describes how the bridge behaves in an earthquake, not how it looks.',
          },
          3: {
            type: 'TRAP',
            why: 'The deck returns to its original position after swaying, so nothing suggests the bridge is short-lived.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        passage:
          'The traveling exhibition of illuminated manuscripts is expected to draw visitors from across the region, since it marks the first time in three centuries that the books have left the monastery library where they were made.',
        stem: 'As used in the text, what does the word "draw" most nearly mean?',
        choices: ['sketch', 'extract', 'tie', 'attract'],
        correct: 3,
        explanation:
          'The exhibition is rare (the first time in three centuries the books have traveled), so it is expected to bring in many visitors. "Draw" here means “attract.” “sketch” is the art meaning, tempting because the manuscripts are illuminated artworks, but an exhibition cannot sketch visitors. “extract” is the sense in "draw water from a well." “tie” is the sense in "the game ended in a draw."',
        hint: 'Why would a rare exhibition matter to people across the region? What will it do to them?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The art setting makes this meaning tempting, but an exhibition cannot sketch visitors. It brings them in.',
          },
          1: {
            type: 'TRAP',
            why: 'This is the "draw water from a well" meaning. Visitors are not pulled out of anything; they are pulled in.',
          },
          2: {
            type: 'TRAP',
            why: 'This is the sports meaning, as in a game that ends in a draw. It cannot describe what an exhibition does to visitors.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        passage:
          'In her memoir, composer Odette Lavigne recalls that her childhood piano teacher was famously ______: he praised only flawless performances and would stop a student mid-phrase to point out a single wrong note or a slightly uneven rhythm.',
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['exacting', 'encouraging', 'eccentric', 'forgetful'],
        correct: 0,
        explanation:
          'After the colon, the teacher praises "only flawless performances" and stops students over "a single wrong note." Demanding precision and high standards is being “exacting.” “encouraging” is the opposite: his praise was rare. “eccentric” (odd or unconventional) is tempting because his habits sound extreme, but strictness about mistakes is a demanding trait, not a strange one. “forgetful” contradicts his attention to every detail.',
        hint: 'What do praising only flawless performances and stopping for a single wrong note have in common?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'The teacher praised "only flawless performances," so praise was rare. That is the opposite of encouraging.',
          },
          2: {
            type: 'TRAP',
            why: 'His habits may seem extreme, but they all point to high standards, not to odd or unusual behavior.',
          },
          3: {
            type: 'MISREAD',
            why: 'Someone who catches a single wrong note mid-phrase pays very close attention, the opposite of forgetful.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        passage:
          "Although inspectors found weathered paint and some loose stones on the lighthouse's outer walls, they concluded that its foundation was sound and that the tower could safely remain open to visitors while cosmetic repairs were made.",
        stem: 'As used in the text, what does the word "sound" most nearly mean?',
        choices: ['noisy', 'stable', 'reasonable', 'thorough'],
        correct: 1,
        explanation:
          'The inspectors contrast surface damage ("weathered paint and some loose stones") with the foundation, which allows the tower to "safely remain open." A foundation that is structurally solid is “stable.” “noisy” comes from "sound" as a noun. “reasonable” is the meaning in "sound advice," which applies to ideas, not stone. “thorough” is the meaning in "a sound beating" or "sound sleep," which describes completeness, not structural strength.',
        hint: 'The tower can stay open "safely." What must be true of its foundation?',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You used the noun "sound" (a noise). Here it is an adjective describing the condition of a foundation.',
          },
          2: {
            type: 'TRAP',
            why: 'This is the meaning in "sound advice." A foundation is not an idea that can be sensible or not.',
          },
          3: {
            type: 'TRAP',
            why: 'This is the sense in "sound sleep." The inspectors are judging whether the foundation is solid, not complete.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        passage:
          'Astronomers had long assumed that a faint, little-studied dwarf galaxy near the Milky Way contained relatively few stars. New infrared observations suggest that its dimness is ______: thick clouds of dust block much of its visible light, hiding a population of stars far larger than astronomers expected.',
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['intrinsic', 'temporary', 'deceptive', 'gradual'],
        correct: 2,
        explanation:
          'The dimness made astronomers think the galaxy had few stars, but dust is hiding "a population of stars far larger than astronomers expected." The dimness gave a false impression, so it is “deceptive.” “intrinsic” (belonging to the galaxy\'s basic nature) is the old assumption, which the new data overturn. “temporary” suggests the dimness will pass, which the text never says. “gradual” would describe a slow change, but nothing about the dimness is changing.',
        hint: 'The dimness led astronomers to a wrong conclusion. What word describes something that misleads?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Intrinsic dimness would mean the galaxy really has few stars, which is the assumption the new observations overturn.',
          },
          1: {
            type: 'TRAP',
            why: 'Nothing says the dust will clear. The point is that the dimness misled astronomers, not that it will end.',
          },
          3: {
            type: 'TRAP',
            why: 'Gradual describes slow change over time. The text is about a false impression, not a change in brightness.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        passage:
          "Within a decade of publishing her first study of tidal marshes, ecologist Ruth Okafor had achieved considerable standing among coastal scientists, who regularly invited her to lead international conferences and to review their colleagues' research.",
        stem: 'As used in the text, what does the word "standing" most nearly mean?',
        choices: ['upright posture', 'permanence', 'location', 'reputation'],
        correct: 3,
        explanation:
          'Other scientists "regularly invited her to lead international conferences and to review" research, signs of respect in her field. Her "standing" is her position in the esteem of others, so it means “reputation.” “upright posture” is the literal meaning. “permanence” is the sense in "a standing order." “location” is close to "position," but "standing" here is about status among colleagues, not physical place.',
        hint: 'Why would scientists invite Okafor to lead conferences and review their work?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This is the literal meaning of "standing." Invitations to lead conferences are about status, not posture.',
          },
          1: {
            type: 'TRAP',
            why: 'This is the sense in "a standing order." The text is about how colleagues regard her, not how long something lasts.',
          },
          2: {
            type: 'TRAP',
            why: '"Position" can mean place or rank. Here it means rank among colleagues, not a physical location.',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'HARD',
        passage:
          'Curators at the Arnholt Museum had hoped that a newly acquired bundle of letters would ______ the long-standing claim that the painter Anton Kessel worked entirely alone. Instead, the correspondence names three assistants who prepared his canvases and, in one case, completed a background that Kessel had left unfinished.',
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['corroborate', 'refute', 'qualify', 'supersede'],
        correct: 0,
        explanation:
          'The key word is "Instead": the letters did the opposite of what curators "had hoped." The letters undercut the claim that Kessel worked alone, so the curators must have hoped the letters would support it. “corroborate” (confirm with evidence) is correct. “refute” describes what the letters actually did, which "Instead" tells you is not what was hoped. “qualify” (add limits to) is also closer to what happened. “supersede” (replace) would mean the letters were hoped to replace the claim, which also clashes with "Instead."',
        hint: 'The blank is about what curators HOPED. "Instead" tells you what actually happened was the opposite.',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'This describes what the letters actually did. "Instead" signals that the curators hoped for the opposite.',
          },
          2: {
            type: 'MISREAD',
            why: 'Adding limits to the claim is close to what the letters did. The curators hoped for the opposite of that.',
          },
          3: {
            type: 'TRAP',
            why: 'Replacing the claim with a new one would undercut it, which is what happened "instead," not what curators hoped for.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'HARD',
        passage:
          "Although the board of the Harlan County Archive entertained a proposal to relocate its collection to a larger building for several months, few members ever expected to approve a move that would cost more than the archive's entire annual budget.",
        stem: 'As used in the text, what does the word "entertained" most nearly mean?',
        choices: ['amused', 'considered', 'hosted', 'embraced'],
        correct: 1,
        explanation:
          '"Although" signals a contrast: the board spent "several months" on the proposal even though "few members ever expected to approve" it. To entertain a proposal is to give it thought, so “considered” is correct. “amused” and “hosted” are the familiar meanings of "entertain" (to delight or to have guests), which do not apply to a proposal. “embraced” is the subtle trap: it implies enthusiastic acceptance, which contradicts the board\'s expectation that it would not approve the move.',
        hint: 'The board spent months on the proposal but did not expect to approve it. What were members doing during those months?',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You used the "entertain an audience" meaning without testing it. A board does not amuse a proposal.',
          },
          2: {
            type: 'TRAP',
            why: 'This is the "entertain guests" meaning. A proposal is not a visitor; the board thought it over.',
          },
          3: {
            type: 'TRAP',
            why: 'Embracing implies eager acceptance, but "few members ever expected to approve" the move. They only weighed it.',
          },
        },
      },
      {
        id: 'q309',
        difficulty: 'HARD',
        passage:
          "The following text is from an original short story.\nIlse's grandfather greeted every visitor with elaborate courtesy, bowing slightly and offering compliments on their health and their children. But his politeness was ______: as he smiled and poured the tea, he steered each conversation firmly away from the subject of the family's lost farm, and no guest ever managed to steer it back.",
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: ['heartfelt', 'effusive', 'strategic', 'obsequious'],
        correct: 2,
        explanation:
          '"But" contrasts the grandfather\'s courtesy with what it really did, and the colon explains: his politeness served to steer conversations "firmly away" from the lost farm. Politeness used for a purpose is “strategic.” “heartfelt” describes sincere warmth, which "But" sets against. “effusive” (gushing) matches "elaborate courtesy," so it repeats the first sentence instead of contrasting with it. “obsequious” (overeager to please) is tempting, but the grandfather is in control of every conversation, not trying to win approval.',
        hint: '"But" signals that the politeness was not what it seemed. What was it being used for, according to the colon?',
        traps: {
          0: {
            type: 'MISREAD',
            why: '"But" sets the politeness against what it seems. The colon shows it served a hidden purpose, not sincere warmth.',
          },
          1: {
            type: 'MISREAD',
            why: 'Effusive restates "elaborate courtesy" from the first sentence. "But" requires a contrast, which the colon supplies.',
          },
          3: {
            type: 'TRAP',
            why: 'Obsequious means overeager to please. The grandfather controls each conversation; he is steering, not fawning.',
          },
        },
      },
      {
        id: 'q310',
        difficulty: 'HARD',
        passage:
          "Under the colony's 1790 charter, the town assembly could exercise authority over the harbor only when the governor was absent from the colony; at all other times, the regulation of ships, docks and harbor fees remained the governor's exclusive privilege.",
        stem: 'As used in the text, what does the word "exercise" most nearly mean?',
        choices: ['practice', 'strengthen', 'demonstrate', 'wield'],
        correct: 3,
        explanation:
          'The charter describes when the assembly could use its power over the harbor and when that power belonged to the governor. To exercise authority is to use or apply it, so “wield” is correct. “practice” and “strengthen” come from the physical sense of exercise (practicing a skill, building muscle), which does not fit legal authority. “demonstrate” is close but wrong: the charter is about actually using authority to regulate ships and fees, not displaying it.',
        hint: 'The charter is about who could use power over the harbor, and when. Which choice means "use"?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This is the "exercise a skill" meaning. The charter is about using legal power, not rehearsing it.',
          },
          1: {
            type: 'TRAP',
            why: 'This comes from physical exercise, which builds strength. The assembly does not build up its authority; it uses it.',
          },
          2: {
            type: 'TRAP',
            why: 'Close, but demonstrating means showing. The charter concerns actually using authority to regulate the harbor.',
          },
        },
      },
    ],
    'text-structure-purpose': [
      {
        id: 'q301',
        difficulty: 'EASY',
        passage:
          'Beavers are often called ecosystem engineers. By building dams of sticks and mud, they turn fast-flowing streams into ponds and wetlands. These new habitats slow floodwaters, store water through dry summers, and provide homes for fish, frogs, insects and birds.',
        stem: 'Which choice best states the main purpose of the text?',
        choices: [
          'To describe the materials beavers use to build their lodges',
          'To argue that beavers should be removed from streams to prevent flooding',
          'To explain why beavers are described as ecosystem engineers',
          'To compare beavers with other animals that build structures',
        ],
        correct: 2,
        explanation:
          'The first sentence introduces the label "ecosystem engineers," and the rest of the text shows how beaver dams reshape streams and benefit the environment. The text aims “To explain why beavers are described as ecosystem engineers.” Sticks and mud are mentioned for dams, not lodges, and only in passing. The text says beaver wetlands "slow floodwaters," so it does not argue they cause flooding. No other animals are compared.',
        hint: 'How do the second and third sentences relate to the label in the first sentence?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Building materials are mentioned once, for dams. The text is about what dams do to the landscape.',
          },
          1: {
            type: 'MISREAD',
            why: 'The text says beaver wetlands "slow floodwaters," so beavers help with flooding rather than cause it.',
          },
          3: {
            type: 'TRAP',
            why: 'No other animals are discussed, so there is nothing to compare. The text focuses only on beavers.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        passage:
          'The Hollis Street Bakery in Port Ardent began as a single brick oven in the cellar of a boardinghouse. Its founder, Rosa Lindqvist, sold bread from a handcart each morning. By 1910, the bakery employed forty workers and supplied loaves to nearly every grocery in the city, and its name was painted on delivery wagons from the harbor to the hills.',
        stem: 'Which choice best describes the overall structure of the text?',
        choices: [
          "It describes a business's products and then explains why they became less popular.",
          'It compares two bakeries that competed in the same city.',
          "It describes a founder's early life and then explains why she moved to a new city.",
          "It traces a business's growth from a small beginning to widespread success.",
        ],
        correct: 3,
        explanation:
          'The text starts with "a single brick oven" and a handcart, and ends with forty workers, bread in nearly every grocery, and wagons across the city. It “traces a business\'s growth from a small beginning to widespread success.” Nothing becomes less popular. Only one bakery is described. Lindqvist\'s early life and any move are not discussed.',
        hint: 'Compare the bakery at the start of the text with the bakery by 1910.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The bakery grows from a cellar oven to forty workers. Nothing in the text shows any decline.',
          },
          1: {
            type: 'TRAP',
            why: 'Only the Hollis Street Bakery appears in the text, so there is no second bakery to compare.',
          },
          2: {
            type: 'TRAP',
            why: 'Lindqvist appears only as the founder with a handcart. Her early life and any move are never mentioned.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        passage:
          'For much of the twentieth century, researchers believed that most birds had a weak sense of smell or none at all, since birds have small olfactory bulbs compared with mammals. **Experiments with turkey vultures helped change that view: the birds located carcasses hidden beneath thick forest canopy, where they could not possibly have seen them.** Since then, studies have found that seabirds such as petrels use smell to find food over the open ocean.',
        stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
        choices: [
          'It presents evidence that challenged the belief described in the previous sentence.',
          'It explains why birds have small olfactory bulbs.',
          'It supports the belief that birds rely mainly on sight to find food.',
          'It summarizes the findings about seabirds described in the final sentence.',
        ],
        correct: 0,
        explanation:
          'The first sentence states a long-held belief: birds had little sense of smell. The bolded sentence says vulture experiments "helped change that view," since the birds found hidden carcasses they could not see. It “presents evidence that challenged the belief described in the previous sentence.” The small olfactory bulbs are the reason for the old belief, not something the bolded sentence explains. The vultures found food they "could not possibly have seen," which undercuts the idea that sight is primary. The seabird findings come after and add to the vulture evidence; the bolded sentence does not summarize them.',
        hint: 'What does "helped change that view" tell you about how this sentence relates to the one before it?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Olfactory bulbs are the basis for the old belief in the first sentence. The bolded sentence never explains their size.',
          },
          2: {
            type: 'MISREAD',
            why: 'The vultures found carcasses they "could not possibly have seen," which points to smell, not sight.',
          },
          3: {
            type: 'MISREAD',
            why: 'The seabird studies come "since then," adding new evidence. The bolded sentence comes first and does not summarize them.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        passage:
          'Choreographer Lena Moraes asks the dancers in her company to rehearse new pieces in a studio without mirrors. Mirrors, she says, train dancers to judge movement by how it looks from the outside, and before long they begin to perform for their own reflections. Without mirrors, dancers must rely on how a movement feels, which Moraes believes produces work that is less polished but more alive.',
        stem: 'Which choice best states the main purpose of the text?',
        choices: [
          'To argue that every dance company should remove the mirrors from its studios',
          "To explain the reasoning behind a choreographer's unusual rehearsal practice",
          'To describe how mirrors first came to be used in dance studios',
          'To criticize dancers who care too much about how audiences see them',
        ],
        correct: 1,
        explanation:
          "The first sentence describes Moraes's practice (rehearsing without mirrors), and the rest gives her reasons: mirrors make dancers focus on appearance, while working without them builds a sense of how movement feels. The text aims “To explain the reasoning behind a choreographer's unusual rehearsal practice.” It reports what Moraes does in her own company, not a recommendation for all companies. The history of mirrors in studios is not discussed. The text does not criticize dancers; Moraes's concern is about what mirrors do to them.",
        hint: "The text describes one choreographer's choice and then explains it. Avoid choices that go beyond her company.",
        traps: {
          0: {
            type: 'TRAP',
            why: "Too broad: the text describes Moraes's choice for her own company. It never says all companies should do the same.",
          },
          2: {
            type: 'TRAP',
            why: 'The text explains why Moraes avoids mirrors, not how they came to be in studios in the first place.',
          },
          3: {
            type: 'TRAP',
            why: 'Moraes blames the mirrors, not the dancers. Nothing in the text faults dancers for caring about audiences.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        passage:
          'Psychologists use the term "spotlight effect" for people\'s tendency to overestimate how much others notice their appearance and mistakes. In one experiment, participants gave a short talk to a group while wearing a shirt with a large ink stain on one sleeve. Beforehand, most predicted that the majority of listeners would notice the stain. Afterward, only 3 of 20 listeners mentioned it.',
        stem: 'Which choice best describes the overall structure of the text?',
        choices: [
          'It describes an experiment and then explains why its results were later questioned.',
          'It defines a tendency and then describes an experiment that casts doubt on it.',
          'It defines a tendency and then describes an experiment that illustrates it.',
          'It presents two competing definitions of a psychological term.',
        ],
        correct: 2,
        explanation:
          'The first sentence defines the spotlight effect. The experiment shows it in action: speakers predicted most listeners would notice the stain, but only 3 of 20 did, so the speakers overestimated how much they would be noticed. The text “defines a tendency and then describes an experiment that illustrates it.” The results fit the definition, so they do not cast doubt on it. Nothing says the results were questioned. Only one definition is given.',
        hint: "Do the experiment's results match the definition in the first sentence or contradict it?",
        traps: {
          0: {
            type: 'TRAP',
            why: 'The text reports the results without any later challenge. The experiment is given as a clear example.',
          },
          1: {
            type: 'MISREAD',
            why: 'Speakers expected most listeners to notice, but few did. That is exactly the overestimate the definition describes.',
          },
          3: {
            type: 'TRAP',
            why: 'The text gives just one definition of the spotlight effect, followed by an example of it.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        passage:
          'The following text is from an original short story.\nInes\'s mother never praised a meal directly. **Instead, she would take a second helping, set down her fork, and say, "Well, the salt was right."** For Ines, who had spent the whole afternoon at the stove, those five words meant more than any compliment from a stranger.',
        stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
        choices: [
          "It reveals that Ines's mother disliked the meal Ines prepared.",
          'It explains why Ines spent the whole afternoon cooking.',
          "It shows that Ines's mother was critical of strangers' compliments.",
          "It illustrates the indirect way Ines's mother expressed approval, as described in the previous sentence.",
        ],
        correct: 3,
        explanation:
          "The first sentence says the mother \"never praised a meal directly.\" The bolded sentence shows what she did \"Instead\": she took a second helping and made a modest remark. It “illustrates the indirect way Ines's mother expressed approval, as described in the previous sentence.” Taking a second helping signals that she enjoyed the meal, and the final sentence calls her words a compliment. Ines's reason for cooking is not given. The comparison with strangers' compliments is Ines's feeling, not the mother's.",
        hint: 'The previous sentence says she never praised a meal "directly." What does "Instead" introduce?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'She takes a second helping, and the last sentence treats her words as a compliment. She liked the meal.',
          },
          1: {
            type: 'TRAP',
            why: "The text says Ines cooked all afternoon but never says why. The bolded sentence is about her mother's response.",
          },
          2: {
            type: 'MISREAD',
            why: "The comparison with strangers' compliments is how Ines feels, in the final sentence. The mother says nothing about strangers.",
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'HARD',
        passage:
          'Because coral skeletons grow in yearly bands, scientists can estimate past ocean temperatures from their chemistry, much as tree rings record past climate on land. Marine geochemist Lucía Romero cautions, however, that one signal often used for this purpose, the ratio of strontium to calcium in each band, is also affected by how fast the coral grows. In a year when a coral grows unusually slowly for reasons unrelated to temperature, she notes, the ratio may indicate cooler water than the coral actually experienced.',
        stem: 'Which choice best states the main purpose of the text?',
        choices: [
          'To identify a factor that can distort a method scientists use to reconstruct past conditions',
          'To argue that corals are less reliable than tree rings as records of past climate',
          'To explain why corals grow more slowly in some years than in others',
          'To show that past ocean temperatures were warmer than scientists have believed',
        ],
        correct: 0,
        explanation:
          'The text describes a method (reading past temperatures from coral chemistry) and then Romero\'s caution that the strontium-to-calcium ratio "is also affected by how fast the coral grows," which can make water appear cooler than it was. The purpose is “To identify a factor that can distort a method scientists use to reconstruct past conditions.” Tree rings are mentioned only as an analogy; the two records are not ranked. The text says slow growth can happen "for reasons unrelated to temperature" but does not explain those reasons. Romero\'s caution applies to particular slow-growth years; she does not conclude that past oceans were warmer overall.',
        hint: 'Romero does not reject the method. What does she say can throw off its results?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Tree rings appear only as a comparison to explain the method. The text never says which record is more reliable.',
          },
          2: {
            type: 'TRAP',
            why: 'Slow growth is the problem Romero identifies, but its causes are never explained, only said to be unrelated to temperature.',
          },
          3: {
            type: 'TRAP',
            why: 'Romero describes possible errors in some years. She never concludes that past temperatures overall were warmer.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'HARD',
        passage:
          'Literary historians have often treated serialized novels of the nineteenth century, published in weekly or monthly installments, as hasty works shaped by commercial pressure. Scholar Joaquín Herrera agrees that their authors wrote under tight deadlines and with a close eye on sales. But he argues that the format also encouraged innovation: because readers responded to each installment in letters and reviews before the next was written, authors could revise their plots midstream, turning their novels into something like a conversation with their audience.',
        stem: 'Which choice best describes the overall structure of the text?',
        choices: [
          'It presents a common view of a literary form and then describes a scholar who rejects every part of that view.',
          "It presents a common view of a literary form, notes a scholar's partial agreement with it, and then explains his argument that the same conditions had an overlooked benefit.",
          "It explains why serialized novels declined in popularity and then describes one scholar's attempt to revive interest in them.",
          "It compares two authors of serialized novels and explains how each responded to readers' letters.",
        ],
        correct: 1,
        explanation:
          'The text gives the common view (serialized novels as hasty, commercial work), then Herrera "agrees" about deadlines and sales, then "But" introduces his argument that serial publication let authors respond to readers and revise. It “presents a common view of a literary form, notes a scholar\'s partial agreement with it, and then explains his argument that the same conditions had an overlooked benefit.” Herrera explicitly agrees with part of the view, so he does not reject all of it. No decline or revival is discussed. No individual authors are named or compared.',
        hint: 'Herrera both agrees and disagrees. Find the choice that captures both moves.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Too strong: Herrera "agrees" that authors faced deadlines and sales pressure before adding his own argument.',
          },
          2: {
            type: 'TRAP',
            why: 'The text never mentions a decline in popularity or an effort to revive interest. It is about how these novels were made.',
          },
          3: {
            type: 'TRAP',
            why: 'The text discusses authors of serialized novels in general. No two authors are named or compared.',
          },
        },
      },
      {
        id: 'q309',
        difficulty: 'HARD',
        passage:
          'When the city of Halvorsen introduced fines for littering in its parks in 1962, the amount of litter barely changed. Officials then tried a different approach: rather than raising the fine, they placed brightly painted bins every fifty meters along park paths. **Within a year, park crews reported collecting about 60 percent less litter from the ground.** The result suggested to officials that many visitors had not been defying the rule so much as finding it inconvenient to follow.',
        stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
        choices: [
          'It provides evidence that the fines had eventually begun to work.',
          'It explains why officials chose not to raise the fine.',
          "It reports an outcome that the final sentence uses as the basis for an interpretation of visitors' earlier behavior.",
          'It introduces a problem that the bins were later designed to solve.',
        ],
        correct: 2,
        explanation:
          'The bolded sentence reports what happened after the bins were installed: 60 percent less litter. The final sentence begins "The result suggested," using that outcome to conclude that visitors had found the rule "inconvenient to follow" rather than defying it. So the bolded sentence “reports an outcome that the final sentence uses as the basis for an interpretation of visitors\' earlier behavior.” The text says fines barely changed anything, and the drop followed the bins, so crediting the fines misreads the sequence. Officials\' reasons for not raising the fine are never given. The bins came before the bolded sentence, so it cannot introduce the problem they were meant to solve.',
        hint: 'Look at the first words of the final sentence: "The result suggested." Which result?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The fines "barely changed" littering. The drop came after the bins were installed, so it is credited to them.',
          },
          1: {
            type: 'TRAP',
            why: 'The text says officials did not raise the fine but never explains why. The bolded sentence reports a result.',
          },
          3: {
            type: 'MISREAD',
            why: 'The bins were already in place before this sentence. It reports what happened after them, not a new problem.',
          },
        },
      },
      {
        id: 'q310',
        difficulty: 'HARD',
        passage:
          "The following text is from an original poem. The speaker addresses an old map.\nYou promise roads the floods have long since taken,\na ferry where there's only river now,\na village lettered in a careful hand\nthat no one living could direct me to.\nAnd still I keep you folded in the drawer,\nnot for the way you show, but for the way\nyou hold the world as someone saw it once,\nexact and certain, on a single day.",
        stem: 'Which choice best states the main purpose of the text?',
        choices: [
          'To criticize a mapmaker for including places that never existed',
          'To describe a journey the speaker once took using the map',
          "To mourn the destruction of the speaker's childhood village in a flood",
          'To express why the speaker values an object even though it no longer serves its practical purpose',
        ],
        correct: 3,
        explanation:
          'The first four lines show that the map is out of date: its roads, ferry and village are gone. Then "And still" turns to why the speaker keeps it: "not for the way you show" (not for directions) "but for the way / you hold the world as someone saw it once." The poem\'s purpose is “To express why the speaker values an object even though it no longer serves its practical purpose.” The places existed once ("long since taken," "only river now"), so the mapmaker was not wrong. No journey is described. The speaker never says the village was theirs or that a flood destroyed it; floods took the roads, and the village is simply lost.',
        hint: 'The poem turns at "And still." What does the speaker say the map is NOT kept for, and what is it kept for?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The roads were "long since taken" and there is "only river now," so these places once existed. The map is outdated, not false.',
          },
          1: {
            type: 'TRAP',
            why: 'The speaker says the map can no longer guide anyone. No trip using it is described.',
          },
          2: {
            type: 'TRAP',
            why: "Floods took the roads, but nothing says the village was the speaker's home or that a flood destroyed it.",
          },
        },
      },
    ],
    'cross-text-connections': [
      {
        id: 'q301',
        difficulty: 'EASY',
        passage:
          '**Text 1**\nA common belief holds that sharks must keep swimming at all times, or they will be unable to breathe and will suffocate.\n\n**Text 2**\nMarine biologist Tamsin Ellery explains that some sharks, such as great whites, do need to swim to push water over their gills. Others, such as nurse sharks, can pump water over their gills with muscles in their mouths, allowing them to rest motionless on the seafloor for long periods.',
        stem: 'Based on the texts, how would Ellery (Text 2) most likely respond to the belief described in Text 1?',
        choices: [
          'She would say that the belief is true of all sharks.',
          'She would say that no sharks need to swim in order to breathe.',
          'She would say that the belief is true of some sharks but not of all sharks.',
          'She would say that sharks breathe by coming to the surface for air.',
        ],
        correct: 2,
        explanation:
          'Ellery says some sharks, like great whites, "do need to swim," while others, like nurse sharks, can breathe while resting. She would say the belief is “true of some sharks but not of all sharks.” Her nurse shark example shows it is not true of all sharks, and her great white example shows that some sharks do need to swim. Neither text says sharks breathe air at the surface.',
        hint: 'Ellery gives two examples. Does she describe all sharks the same way?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Nurse sharks can rest motionless on the seafloor, so Ellery shows the belief does not apply to every shark.',
          },
          1: {
            type: 'TRAP',
            why: 'Too extreme: Ellery says great whites "do need to swim" to keep water flowing over their gills.',
          },
          3: {
            type: 'TRAP',
            why: 'Both texts describe sharks breathing through gills in water. Surfacing for air is never mentioned.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        passage:
          '**Text 1**\nMany people believe that the best way to learn a new skill is to practice it in long, uninterrupted sessions, since longer practice means more repetitions without the distraction of starting and stopping.\n\n**Text 2**\nPsychologist Ivan Petrov had two groups of students practice typing for the same total time. One group practiced in a single 60-minute session; the other practiced in four 15-minute sessions spread over a week. A week later, the second group typed faster and made fewer errors.',
        stem: 'Based on the texts, how would Petrov (Text 2) most likely respond to the belief described in Text 1?',
        choices: [
          'He would agree that long sessions are best because they allow more repetitions.',
          'He would argue that the total time spent practicing does not matter.',
          'He would argue that typing cannot be improved through practice.',
          'He would argue that shorter sessions spread over time can be more effective than one long session.',
        ],
        correct: 3,
        explanation:
          "Both of Petrov's groups practiced for the same total time, but the group with four short sessions over a week did better. He would argue “that shorter sessions spread over time can be more effective than one long session.” His results contradict the belief in long sessions. He kept total time equal, so his study says nothing about whether total time matters. Both groups practiced, and one clearly improved more, so practice is not useless.",
        hint: 'Petrov kept total practice time the same. What did he change, and what happened?',
        traps: {
          0: {
            type: 'MISREAD',
            why: "Petrov's short-session group did better, which contradicts the belief in long sessions.",
          },
          1: {
            type: 'TRAP',
            why: 'Petrov held total time equal for both groups, so his study cannot show whether total time matters.',
          },
          2: {
            type: 'TRAP',
            why: 'Petrov compared two ways of practicing, and one produced faster, more accurate typing. Practice clearly helped.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        passage:
          '**Text 1**\nThe Luddites, English textile workers who smashed machinery in the 1810s, are often portrayed as people who opposed new technology simply because it was new. Their name is still used to describe anyone who resists technological change.\n\n**Text 2**\nHistorian Clara Whitby argues that the Luddites objected less to machines themselves than to how factory owners used them: to replace skilled workers with cheaper, less trained labor and to drive down wages. Many Luddites, she notes, had worked complex looms for years without complaint.',
        stem: 'Based on the texts, how would Whitby (Text 2) most likely respond to the portrayal of the Luddites in Text 1?',
        choices: [
          "She would argue that it misidentifies the main target of the Luddites' objections.",
          'She would argue that the Luddites never actually destroyed any machinery.',
          'She would agree that the Luddites feared all new technology.',
          'She would argue that factory owners exaggerated the damage the Luddites caused.',
        ],
        correct: 0,
        explanation:
          'Text 1 says the Luddites opposed technology "simply because it was new." Whitby argues they objected to "how factory owners used" machines (to cut skilled jobs and wages), and notes that many had used complex looms without complaint. She would say the portrayal “misidentifies the main target of the Luddites\' objections.” She does not dispute that machines were smashed. Her point that Luddites used looms contradicts the idea that they feared all technology. Exaggerated damage is never discussed.',
        hint: 'According to Whitby, what were the Luddites really objecting to?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Whitby does not dispute the machine smashing. She questions why it happened, not whether it did.',
          },
          2: {
            type: 'MISREAD',
            why: 'Whitby notes that many Luddites worked complex looms "without complaint," which shows they did not fear all machines.',
          },
          3: {
            type: 'TRAP',
            why: 'Neither text discusses how much damage occurred or how owners described it. This adds a claim Whitby never makes.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        passage:
          "**Text 1**\nCoffee drinkers often assume that dark-roast coffee contains more caffeine than light roast, since dark roast has a stronger, more bitter flavor.\n\n**Text 2**\nFood chemist Laila Haddad explains that roasting transforms coffee's flavor compounds but has little effect on its caffeine. Measured by weight, light and dark roasts contain about the same amount of caffeine; measured by the scoop, light roast contains slightly more, because its denser beans pack more coffee into the same volume.",
        stem: 'Based on the texts, how would Haddad (Text 2) most likely respond to the assumption described in Text 1?',
        choices: [
          "She would agree with it, since roasting changes coffee's flavor compounds.",
          'She would argue that it wrongly treats a difference in flavor as evidence of a difference in caffeine.',
          'She would argue that dark roast contains more caffeine when measured by the scoop.',
          'She would argue that coffee should always be measured by weight rather than by the scoop.',
        ],
        correct: 1,
        explanation:
          'The coffee drinkers reason from flavor ("stronger, more bitter") to caffeine. Haddad says roasting changes flavor "but has little effect on its caffeine." She would argue the assumption “wrongly treats a difference in flavor as evidence of a difference in caffeine.” She does say roasting changes flavor, but that is exactly why flavor is a poor guide to caffeine, so she would not agree. She says light roast has slightly more caffeine by the scoop, the reverse of the third option. She explains both ways of measuring without recommending one.',
        hint: 'What do the coffee drinkers use as their evidence, and what does Haddad say roasting changes?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Haddad says roasting changes flavor but not caffeine, which is exactly why she would reject the assumption.',
          },
          2: {
            type: 'MISREAD',
            why: 'This reverses her claim: by the scoop, light roast has slightly more caffeine because its beans are denser.',
          },
          3: {
            type: 'TRAP',
            why: 'Haddad describes results for both ways of measuring but never says which one people should use.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        passage:
          '**Text 1**\nSupporters of open-plan offices, which remove walls and private rooms, argue that the design encourages employees to talk face-to-face and work together more often.\n\n**Text 2**\nResearchers Ana Lisboa and Ken Mori tracked employees at two companies before and after the companies moved into open-plan offices. Afterward, face-to-face conversations dropped by about two-thirds, while email and messaging increased. Lacking privacy, the researchers suggest, employees seemed to withdraw rather than engage.',
        stem: "Based on the texts, how would Lisboa and Mori (Text 2) most likely respond to the supporters' argument in Text 1?",
        choices: [
          'They would agree with it, since employees communicated more by email after the move.',
          'They would argue that open-plan offices have no effect on how employees communicate.',
          'They would argue that the design may produce the opposite of the effect the supporters expect.',
          'They would argue that open-plan offices should include more private rooms for meetings.',
        ],
        correct: 2,
        explanation:
          'The supporters expect more face-to-face interaction. Lisboa and Mori found face-to-face conversations "dropped by about two-thirds." They would argue “that the design may produce the opposite of the effect the supporters expect.” The rise in email is not the face-to-face contact supporters promised, so it does not support them. A two-thirds drop is a large effect, not no effect. They do not propose a redesign; they only report and interpret their findings.',
        hint: 'Compare what supporters predict about face-to-face talk with what the researchers measured.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Supporters promised more face-to-face talk. More email alongside a two-thirds drop in conversation is the reverse.',
          },
          1: {
            type: 'TRAP',
            why: 'A two-thirds drop in conversation is a big effect. The researchers found the design changed communication a lot.',
          },
          3: {
            type: 'TRAP',
            why: 'The researchers report and interpret what happened. They never recommend a specific change to the design.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        passage:
          "**Text 1**\nSome architects argue that new buildings in historic districts should copy the styles of their older neighbors, with matching columns, cornices and ornament, so that the district keeps a consistent character.\n\n**Text 2**\nArchitect Priya Raman contends that imitation produces buildings that are neither authentic old structures nor honest new ones. She favors new buildings that match their neighbors' height, materials and window spacing while remaining clearly modern in their details.",
        stem: 'Based on the texts, how would Raman (Text 2) most likely respond to the architects in Text 1?',
        choices: [
          'She would argue that new buildings in historic districts should ignore their surroundings.',
          "She would agree that copying older styles is the best way to protect a district's character.",
          'She would argue that historic districts should not permit new buildings at all.',
          'She would agree that new buildings should fit their surroundings but reject imitation as the way to achieve that fit.',
        ],
        correct: 3,
        explanation:
          'Raman wants new buildings to "match their neighbors\' height, materials and window spacing," so she shares the goal of fitting in. But she rejects copying styles, saying it produces buildings that are "neither authentic old structures nor honest new ones." She would “agree that new buildings should fit their surroundings but reject imitation as the way to achieve that fit.” She explicitly wants buildings to match their neighbors in several ways, so she would not ignore surroundings. She rejects imitation, so she would not call it best. She discusses how to design new buildings, which means she accepts that they will be built.',
        hint: 'Raman agrees with Text 1 on one point and disagrees on another. What is the shared goal, and what is the disputed method?',
        traps: {
          0: {
            type: 'MISREAD',
            why: "Raman wants new buildings to match their neighbors' height, materials and window spacing, so she cares about fitting in.",
          },
          1: {
            type: 'MISREAD',
            why: 'Raman says imitation produces buildings that are "neither authentic" nor "honest," so she rejects copying.',
          },
          2: {
            type: 'TRAP',
            why: 'Too extreme: Raman describes how new buildings should be designed, so she accepts that they will be built.',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'HARD',
        passage:
          '**Text 1**\nFossils of feathered dinosaurs have convinced most paleontologists that feathers first appeared in animals that could not fly. Many researchers have concluded that feathers originally evolved for insulation, keeping small dinosaurs warm.\n\n**Text 2**\nPaleontologist Jun Takeda notes that many early feathered dinosaurs had long, boldly patterned feathers concentrated on their arms and tails, areas that contribute little to keeping the body warm. In living birds, such feathers are used mainly in displays to attract mates. Takeda suggests that display was at least as important as warmth in the early evolution of feathers.',
        stem: 'Based on the texts, how would Takeda (Text 2) most likely respond to the conclusion in Text 1?',
        choices: [
          'He would contend that it may give too little weight to another function suggested by where some early feathers grew.',
          'He would dispute the claim that feathers first appeared in animals that could not fly.',
          'He would argue that early feathers provided no insulation at all.',
          'He would argue that early feathered dinosaurs were able to fly.',
        ],
        correct: 0,
        explanation:
          'Text 1 concludes feathers evolved "for insulation." Takeda points out that many early feathers grew on arms and tails, which "contribute little to keeping the body warm," and resembled display feathers. He says display was "at least as important as warmth," which keeps warmth in the picture while adding display. So he would contend that the conclusion “may give too little weight to another function suggested by where some early feathers grew.” He does not question that early feathered dinosaurs were flightless; he never discusses flight. "At least as important as warmth" means he accepts warmth as one function, so he would not deny insulation entirely.',
        hint: 'Takeda says display was "at least as important as" warmth. Does he reject warmth or add something to it?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Takeda never discusses flight. His argument is about what feathers were for, not which animals had them.',
          },
          2: {
            type: 'TRAP',
            why: 'Too extreme: "at least as important as warmth" treats warmth as a real function alongside display.',
          },
          3: {
            type: 'TRAP',
            why: 'Takeda compares arm and tail feathers to display feathers, not flight feathers. He makes no claim that they flew.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'HARD',
        passage:
          '**Text 1**\nSome historians have cited the scarcity of surviving letters and diaries written by enslaved people in the American South as evidence that very few enslaved people could read or write, noting that many Southern states had laws forbidding anyone to teach them.\n\n**Text 2**\nHistorian Janelle Brooks points out that literacy was dangerous to reveal: an enslaved person caught reading or writing could be whipped or sold away from family. Those who learned in secret had strong reasons to destroy anything they wrote. The scarcity of written records, she argues, may reflect concealment as much as an absence of literacy.',
        stem: "Based on the texts, how would Brooks (Text 2) most likely respond to the historians' reasoning in Text 1?",
        choices: [
          'She would argue that most enslaved people were in fact able to read and write.',
          'She would argue that the evidence they cite could also be explained by the risks of leaving written records.',
          'She would deny that Southern states had laws forbidding the teaching of enslaved people.',
          'She would agree with their reasoning, since the laws made learning to read dangerous.',
        ],
        correct: 1,
        explanation:
          'The historians reason from few surviving documents to low literacy. Brooks argues that literate enslaved people had strong reasons "to destroy anything they wrote," so the scarcity "may reflect concealment as much as an absence of literacy." She would argue “that the evidence they cite could also be explained by the risks of leaving written records.” She does not claim most enslaved people were literate; she says the evidence cannot settle how many were. She does not dispute the laws; the danger she describes fits them. The danger she points to is the reason she questions the historians\' inference, not a reason to agree.',
        hint: 'Brooks does not offer a number. What does she say about the evidence the historians rely on?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Too strong: Brooks says the records "may reflect concealment." She questions the inference without estimating literacy rates.',
          },
          2: {
            type: 'MISREAD',
            why: 'Brooks never disputes these laws. The punishments she describes are consistent with them.',
          },
          3: {
            type: 'MISREAD',
            why: "Brooks uses that danger to explain why records would be destroyed, which undercuts the historians' inference.",
          },
        },
      },
      {
        id: 'q309',
        difficulty: 'HARD',
        passage:
          '**Text 1**\nSeveral studies have found that students who eat breakfast score higher on tests than students who skip it. On this basis, some school districts have argued that free school breakfast programs improve academic performance.\n\n**Text 2**\nEconomist Rafael Duarte studied districts that moved free breakfast from the cafeteria before school into classrooms during the first period. Participation more than doubled. But test scores rose only for students who had previously been skipping breakfast; for students who had already been eating breakfast at home, scores were unchanged.',
        stem: "Based on the texts, Duarte (Text 2) would most likely agree with the districts' argument in Text 1 only to the extent that the programs",
        choices: [
          'serve breakfast in the cafeteria rather than in classrooms.',
          'are used by students who also eat breakfast at home.',
          'reach students who would otherwise not eat breakfast.',
          'are offered to every student in a district.',
        ],
        correct: 2,
        explanation:
          'Duarte found that scores rose "only for students who had previously been skipping breakfast," while students already eating at home saw no change. So he would support the districts\' claim only insofar as the programs “reach students who would otherwise not eat breakfast.” His study moved breakfast into classrooms, which raised participation, so the cafeteria option misreads his setup. Students already eating at home showed no gain. Offering a program to every student does not matter by itself; what mattered was whether it reached students who had been skipping breakfast.',
        hint: "In Duarte's study, which students' scores went up, and which stayed the same?",
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Duarte studied programs that moved breakfast into classrooms, which doubled participation. Nothing favors the cafeteria.',
          },
          1: {
            type: 'MISREAD',
            why: 'Students who already ate at home showed no change in scores, so programs helped them least.',
          },
          3: {
            type: 'TRAP',
            why: 'Availability alone is not what mattered. Duarte found gains only among students who had been skipping breakfast.',
          },
        },
      },
      {
        id: 'q310',
        difficulty: 'HARD',
        passage:
          "**Text 1**\nTranslator Ruth Ansel argues that a translator of poetry must put the poet's meaning first. A translation that changes what the poet said in order to preserve a rhyme or a rhythm, she says, gives readers a new poem rather than the original.\n\n**Text 2**\nTranslator Ömer Kaya contends that in poetry, sound is part of what a poem says. A lullaby's soothing rhythm or a satire's snapping rhymes carry meaning as surely as its words do, he argues, so a translation that discards them is no more faithful than one that alters a few words.",
        stem: "Based on the texts, how would Kaya (Text 2) most likely respond to Ansel's argument in Text 1?",
        choices: [
          'He would agree that literal meaning must come first but suggest adding rhymes where possible.',
          'He would argue that translators should change words freely whenever necessary to keep a rhyme.',
          'He would argue that poetry cannot be translated at all.',
          "He would argue that she defines a poem's meaning too narrowly, so a translation focused only on words can also fail to give readers the original.",
        ],
        correct: 3,
        explanation:
          'Ansel says changing words to keep rhyme or rhythm "gives readers a new poem." Kaya argues that rhythm and rhyme "carry meaning as surely as its words do," so discarding them is "no more faithful" than altering words. He would argue “that she defines a poem\'s meaning too narrowly, so a translation focused only on words can also fail to give readers the original.” He does not accept that literal meaning comes first; he treats sound as part of meaning. Saying a word-focused translation is "no more faithful" does not mean words can be changed "freely." Nothing suggests he thinks translation is impossible.',
        hint: 'Ansel puts "meaning" first. What does Kaya think meaning includes?',
        traps: {
          0: {
            type: 'MISREAD',
            why: "Kaya does not put literal meaning first. He says sound carries meaning too, which challenges Ansel's ranking.",
          },
          1: {
            type: 'TRAP',
            why: 'Too extreme: Kaya says dropping sound is no more faithful than changing words, not that words can change freely.',
          },
          2: {
            type: 'TRAP',
            why: 'Kaya compares how faithful different translations are, which assumes translation is possible.',
          },
        },
      },
    ],
  },
};
