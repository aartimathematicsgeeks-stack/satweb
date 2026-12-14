import type { SatBank } from '../types';

/** Extra craft-and-structure items (part a). Keys are skill slugs of the domain. */
export const BANK: SatBank = { domain: 'craft-and-structure', items: {
  "words-in-context": [
    {
      id: "q101",
      difficulty: "EASY",
      passage: "Archivist Renata Solís had expected the town's nineteenth-century tax ledgers to be ______ after decades in a damp courthouse basement, but the volumes turned out to be in excellent condition: their bindings were intact, their pages were unstained, and even faint pencil notes remained legible.",
      stem: "Which choice completes the text with the most logical and precise word or phrase?",
      choices: [
        "deteriorated",
        "pristine",
        "valuable",
        "organized",
      ],
      correct: 0,
      explanation: "The word \"but\" sets up a contrast between what Solís expected and what she found. She found the ledgers \"in excellent condition,\" so she must have expected the opposite: books damaged by \"decades in a damp courthouse basement.\" “deteriorated” (worn down, in poor condition) fits. “pristine” describes what she actually found, not what she expected, so it ignores the contrast. “valuable” and “organized” are reasonable things to say about old records, but neither is the opposite of \"excellent condition,\" so neither sets up the contrast the sentence requires.",
      hint: "The word \"but\" tells you her expectation was the opposite of what she found. What did she find?",
      traps: {
        1: {
          type: "MISREAD",
          why: "You matched the blank to what Solís found. The word \"but\" means she expected the opposite of excellent condition.",
        },
        2: {
          type: "TRAP",
          why: "Old records may well be valuable, but value is not the opposite of \"excellent condition,\" so the contrast with \"but\" falls apart.",
        },
        3: {
          type: "TRAP",
          why: "Organization is about how records are arranged, not their physical condition, which is what the rest of the sentence describes.",
        },
      },
    },
    {
      id: "q102",
      difficulty: "EASY",
      passage: "Organizers of the Eastside community garden say its purpose goes beyond growing vegetables. By assigning each plot to a pair of households that did not previously know each other, they hope to cultivate friendships among neighbors who had rarely spoken before.",
      stem: "As used in the text, what does the word \"cultivate\" most nearly mean?",
      choices: [
        "till",
        "foster",
        "harvest",
        "refine",
      ],
      correct: 1,
      explanation: "The organizers pair up households that \"did not previously know each other,\" hoping friendships will grow between them. \"Cultivate\" here means to encourage something to develop, so “foster” is correct. “till” is the farming meaning (preparing soil), which fits the garden setting but not friendships. “harvest” means gathering something that has already grown, yet these friendships do not exist yet. “refine” means improving something already there, which again assumes the friendships already exist.",
      hint: "The neighbors \"had rarely spoken before.\" What are the organizers trying to do to friendships that do not exist yet?",
      traps: {
        0: {
          type: "TRAP",
          why: "The garden setting makes the soil meaning tempting, but you cannot till a friendship. Here the word means helping something grow.",
        },
        2: {
          type: "TRAP",
          why: "Harvesting gathers what has already grown. These neighbors are strangers, so there are no friendships yet to gather.",
        },
        3: {
          type: "TRAP",
          why: "Refining improves something that already exists. The text says the neighbors had rarely spoken, so the friendships are new.",
        },
      },
    },
    {
      id: "q103",
      difficulty: "EASY",
      passage: "Marine biologists consider the mimic octopus of Southeast Asia remarkably ______: within seconds, it can change its color, texture and posture to resemble a flatfish, a lionfish or a sea snake, depending on which disguise best suits the threat it faces.",
      stem: "Which choice completes the text with the most logical and precise word or phrase?",
      choices: [
        "aggressive",
        "solitary",
        "versatile",
        "sluggish",
      ],
      correct: 2,
      explanation: "After the colon, the text explains the blank: the octopus can quickly turn itself into several different animals, choosing whichever disguise \"best suits the threat.\" An animal with many abilities that it can switch between is “versatile.” “aggressive” does not fit, since the octopus uses disguises to avoid threats, not to attack. “solitary” describes living alone, which the text never mentions. “sluggish” contradicts \"within seconds.\"",
      hint: "The colon introduces an explanation. What one word describes an animal that can become many different things?",
      traps: {
        0: {
          type: "TRAP",
          why: "Octopuses can be predators, but this text is about disguises used against threats, which shows adaptability, not hostility.",
        },
        1: {
          type: "TRAP",
          why: "Many octopuses do live alone, but the text says nothing about that; it describes the animal's many disguises.",
        },
        3: {
          type: "MISREAD",
          why: "The octopus changes \"within seconds,\" which is the opposite of slow-moving.",
        },
      },
    },
    {
      id: "q104",
      difficulty: "MEDIUM",
      passage: "When engineers reported that a crack had opened along the base of the Millbrook Dam's spillway, the town council agreed that the situation was grave. Members voted that same night to evacuate the homes below the dam and to close the river road until repairs were complete.",
      stem: "As used in the text, what does the word \"grave\" most nearly mean?",
      choices: [
        "engraved",
        "hushed",
        "dignified",
        "dangerous",
      ],
      correct: 3,
      explanation: "The council responded to the crack by evacuating homes \"that same night\" and closing a road, actions taken because people could be harmed. \"Grave\" therefore means serious and threatening, so “dangerous” is correct. “engraved” plays on the related verb (to grave, to carve). “hushed” and “dignified” are tempting because \"grave\" can describe a solemn, quiet manner, as in \"a grave expression,\" but the text describes a threatening situation, not the council's mood.",
      hint: "Look at what the council did right away. Why would a town evacuate homes overnight?",
      traps: {
        0: {
          type: "TRAP",
          why: "This plays on the carving sense of \"grave\" (as in \"engrave\"), which cannot describe a situation like a cracked dam.",
        },
        1: {
          type: "TRAP",
          why: "\"Grave\" can describe a quiet, solemn mood, but the text is about a threat that requires evacuation, not about anyone's tone.",
        },
        2: {
          type: "TRAP",
          why: "A \"grave manner\" can be dignified, but the word here describes a situation so serious that homes were evacuated that night.",
        },
      },
    },
    {
      id: "q105",
      difficulty: "MEDIUM",
      passage: "Although Senator Iris Calloway was known for fiery speeches on the campaign trail, her conduct in committee hearings was notably ______: she rarely raised her voice, asked her questions in an even tone, and allowed witnesses to finish their answers before responding.",
      stem: "Which choice completes the text with the most logical and precise word or phrase?",
      choices: [
        "measured",
        "combative",
        "indifferent",
        "eloquent",
      ],
      correct: 0,
      explanation: "\"Although\" contrasts Calloway's \"fiery\" speeches with her conduct in hearings, and the colon explains that conduct: she was calm, even-toned and patient. “measured” means careful and restrained, which matches. “combative” matches the fiery speeches, not the hearings. “indifferent” suggests a lack of interest, but she asked questions and listened, so calm does not mean uninterested. “eloquent” describes skill with words, which the text does not discuss; the contrast is about temperament.",
      hint: "The word \"Although\" signals a contrast with \"fiery.\" The details after the colon tell you exactly what kind of conduct she showed.",
      traps: {
        1: {
          type: "MISREAD",
          why: "This describes her campaign speeches. \"Although\" signals that her hearing conduct was the opposite of fiery.",
        },
        2: {
          type: "TRAP",
          why: "She was calm, but calm is not the same as uninterested: she asked questions and listened to the full answers.",
        },
        3: {
          type: "TRAP",
          why: "Eloquence is about speaking well. The details after the colon describe restraint and patience, not skill with language.",
        },
      },
    },
    {
      id: "q106",
      difficulty: "MEDIUM",
      passage: "After completing the final survey of the river delta, the engineering firm discharged its last obligation under the contract by delivering a full set of flood-risk maps to the regional water authority. With that delivery, the firm's work on the project officially came to an end.",
      stem: "As used in the text, what does the word \"discharged\" most nearly mean?",
      choices: [
        "released",
        "fulfilled",
        "dismissed",
        "emptied",
      ],
      correct: 1,
      explanation: "The firm \"discharged its last obligation\" by delivering the maps, and with that its work \"officially came to an end.\" The firm completed what the contract required, so \"discharged\" means “fulfilled.” “released” is close, but being released from an obligation means someone else frees you from it; here the firm completed the duty itself. “dismissed” suggests sending away or ignoring the duty. “emptied” is the physical sense of discharge, as with a pipe or a cargo hold.",
      hint: "How did the firm deal with its obligation? It did something (delivered the maps) that ended its work.",
      traps: {
        0: {
          type: "TRAP",
          why: "Close, but a party is released from an obligation by someone else. The firm completed its duty by doing the work.",
        },
        2: {
          type: "TRAP",
          why: "Dismissing an obligation means brushing it aside, but the firm did exactly what the contract required.",
        },
        3: {
          type: "TRAP",
          why: "This is the physical meaning of \"discharge,\" as with water from a pipe. An obligation cannot be emptied out.",
        },
      },
    },
    {
      id: "q107",
      difficulty: "MEDIUM",
      passage: "In a study of mountain wildflowers, ecologist Arjun Mehta found that the average flowering date in his plots had shifted about a week earlier over twenty years. Mehta cautions, however, that the trend is ______: in six of those years, flowering occurred later than in the year before, so any single season may run against the overall pattern.",
      stem: "Which choice completes the text with the most logical and precise word or phrase?",
      choices: [
        "reversible",
        "accelerating",
        "uneven",
        "negligible",
      ],
      correct: 2,
      explanation: "Mehta's caution is explained after the colon: in six years, flowering came later rather than earlier, so the overall trend does not show up every year. A trend with ups and downs is “uneven.” “reversible” is tempting because some years moved the other way, but Mehta does not say the twenty-year trend itself could reverse. Nothing suggests the shift is speeding up, so “accelerating” is unsupported. “negligible” conflicts with the clear shift of about a week.",
      hint: "Read the colon carefully. Does Mehta say the trend could undo itself, or that it does not appear in every single year?",
      traps: {
        0: {
          type: "TRAP",
          why: "Some years ran the other way, but Mehta does not claim the long-term trend could undo itself, only that it varies year to year.",
        },
        1: {
          type: "TRAP",
          why: "Nothing in the text says the shift is getting faster. The caution is about years that went against the pattern.",
        },
        3: {
          type: "MISREAD",
          why: "A shift of about a week over twenty years is a clear result. Mehta questions its consistency, not its size.",
        },
      },
    },
    {
      id: "q108",
      difficulty: "MEDIUM",
      passage: "The following text is from an original short story.\nOld Halvard rarely spoke at the harbor, and the younger fishermen took his silence for coldness. But on the night of the storm, when two boys failed to return from the outer rocks, it was Halvard who rowed out alone to find them, and the village learned that his reserve had hidden a deep and steady loyalty.",
      stem: "As used in the text, what does the word \"reserve\" most nearly mean?",
      choices: [
        "stockpile",
        "reservation",
        "substitute",
        "reticence",
      ],
      correct: 3,
      explanation: "Halvard \"rarely spoke,\" and the others mistook \"his silence for coldness.\" His \"reserve\" is that habit of keeping quiet and keeping his feelings to himself, so it means “reticence.” “stockpile” is the meaning in \"oil reserves.\" “reservation” can mean a doubt or a booking, but the story is about his quiet manner, not doubts or bookings. “substitute” is the sports meaning (\"a reserve player\").",
      hint: "What has the story already told you about how Halvard behaves at the harbor?",
      traps: {
        0: {
          type: "TRAP",
          why: "This is the \"oil reserves\" meaning. Halvard's reserve is his quiet manner, which the story describes as silence.",
        },
        1: {
          type: "TRAP",
          why: "A reservation is a doubt or a booking. Halvard does not doubt anything; he simply keeps his feelings to himself.",
        },
        2: {
          type: "TRAP",
          why: "This is the sports meaning of \"reserve.\" The story is describing a personality trait, not a backup player.",
        },
      },
    },
    {
      id: "q109",
      difficulty: "HARD",
      passage: "Historian Beatriz Olmedo argues that the 1835 Treaty of San Lázaro is often misread as a decisive settlement between the coastal provinces and the interior. In her view, the agreement was largely ______: it affirmed boundaries that both sides had already observed for a generation and resolved none of the disputes over river tolls that had prompted the negotiations in the first place.",
      stem: "Which choice completes the text with the most logical and precise word or phrase?",
      choices: [
        "nominal",
        "conciliatory",
        "unprecedented",
        "punitive",
      ],
      correct: 0,
      explanation: "Olmedo says the treaty is \"misread as a decisive settlement.\" After the colon, she explains why: it only confirmed boundaries already in place and settled none of the real disputes. A treaty that was an agreement in name but changed little is “nominal.” “conciliatory” (aimed at making peace) is tempting because treaties often are, but Olmedo's point is that the treaty did little, not that it soothed either side. “unprecedented” contradicts the fact that it affirmed long-observed boundaries. “punitive” would mean it punished one side, but nothing suggests either party was penalized.",
      hint: "Olmedo's evidence after the colon says what the treaty failed to do. What word describes an agreement that exists more in form than in effect?",
      traps: {
        1: {
          type: "TRAP",
          why: "Treaties often aim to make peace, but Olmedo's evidence is about how little this one changed, not about easing tensions.",
        },
        2: {
          type: "MISREAD",
          why: "The treaty \"affirmed boundaries that both sides had already observed,\" so it repeated old arrangements rather than breaking new ground.",
        },
        3: {
          type: "TRAP",
          why: "Nothing says the treaty punished either side. Rejecting \"decisive\" does not mean one side was penalized.",
        },
      },
    },
    {
      id: "q110",
      difficulty: "HARD",
      passage: "Reviewing the first season of excavations at a hillside site in northern Portugal, archaeologist Tomás Ferreira offered only qualified praise for the team's methods. He commended the careful recording of each layer of soil but noted that too few samples had been dated to support firm conclusions about when the site was first occupied.",
      stem: "As used in the text, what does the word \"qualified\" most nearly mean?",
      choices: [
        "certified",
        "limited",
        "competent",
        "unconditional",
      ],
      correct: 1,
      explanation: "Ferreira praised one part of the work (the careful recording) but criticized another (too few dated samples). Praise with reservations attached is \"qualified\" in the sense of “limited.” “certified” and “competent” come from the familiar sense of being qualified for a job, which describes a person's credentials, not praise. “unconditional” is the opposite: Ferreira attached a clear condition to his approval.",
      hint: "Ferreira praised one thing and criticized another. What kind of praise is that?",
      traps: {
        0: {
          type: "TRAP",
          why: "This is the \"qualified for a job\" meaning. Praise cannot hold a certificate; the word here describes praise with limits.",
        },
        2: {
          type: "TRAP",
          why: "A competent worker is \"qualified,\" but the word describes Ferreira's praise, which he held back because of a weakness.",
        },
        3: {
          type: "MISREAD",
          why: "Ferreira criticized the dating of the samples, so his praise came with a reservation, the opposite of unconditional.",
        },
      },
    },
    {
      id: "q111",
      difficulty: "HARD",
      passage: "Many readers find the late poems of Teresa Viana difficult, and some have attributed their obscurity to declining powers. Critic Hye-jin Lim contends that the difficulty is ______: comparing Viana's manuscripts, Lim shows that the poet repeatedly revised clear early drafts into more fragmented final versions, apparently to make readers slow down.",
      stem: "Which choice completes the text with the most logical and precise word or phrase?",
      choices: [
        "incidental",
        "gratuitous",
        "calculated",
        "intermittent",
      ],
      correct: 2,
      explanation: "Some readers blame the obscurity on \"declining powers,\" that is, on an accident of age. Lim's evidence points the other way: Viana took clear drafts and made them harder on purpose, \"apparently to make readers slow down.\" Difficulty that is intended is “calculated.” “incidental” (happening by chance as a side effect) is the view Lim rejects. “gratuitous” means unnecessary or unjustified; it is tempting because the difficulty was added, but Lim credits it with a purpose. “intermittent” (occurring now and then) says nothing about intention.",
      hint: "Lim is responding to the idea that the obscurity was an accident. What do the revisions show about where the difficulty came from?",
      traps: {
        0: {
          type: "MISREAD",
          why: "This is the view Lim argues against. Her manuscript evidence shows the difficulty was added on purpose, not as a side effect.",
        },
        1: {
          type: "TRAP",
          why: "The difficulty was added, but \"gratuitous\" means pointless. Lim says it had a purpose: to make readers slow down.",
        },
        3: {
          type: "TRAP",
          why: "Nothing in the text says the difficulty comes and goes. The issue is whether it was intended or accidental.",
        },
      },
    },
  ],
  "text-structure-purpose": [
    {
      id: "q101",
      difficulty: "EASY",
      passage: "Every March, as common toads migrate from the woods to their breeding ponds, volunteers in many European towns gather at dusk along busy roads. They collect the toads in buckets, carry them safely across, and record how many they move. In some villages, these counts now stretch back more than thirty years, giving scientists one of the longest continuous records of amphibian populations available anywhere.",
      stem: "Which choice best states the main purpose of the text?",
      choices: [
        "To describe a volunteer practice and explain how it has also become useful to scientists",
        "To argue that roads near breeding ponds should be closed to traffic during toad migrations",
        "To explain why common toads migrate to ponds each spring",
        "To compare toad populations in different European countries",
      ],
      correct: 0,
      explanation: "The first two sentences describe what volunteers do each March, and the last sentence explains that their counts have become \"one of the longest continuous records of amphibian populations.\" The text therefore aims “To describe a volunteer practice and explain how it has also become useful to scientists.” The text never argues for road closures. It mentions that toads migrate to breed but never explains why. No countries are compared.",
      hint: "The text has two parts: what the volunteers do, and what their records have turned into.",
      traps: {
        1: {
          type: "TRAP",
          why: "Road closures might help toads, but the text never proposes them. It describes what volunteers do, not a policy.",
        },
        2: {
          type: "TRAP",
          why: "The migration is the setting, but the text never explains its causes. Its focus is the volunteers and their records.",
        },
        3: {
          type: "TRAP",
          why: "The text speaks of \"many European towns\" in general. It gives no figures for any country, so nothing is compared.",
        },
      },
    },
    {
      id: "q102",
      difficulty: "EASY",
      passage: "The following text is from an original short story.\nNadia had rehearsed the speech for weeks, pacing her bedroom with a stack of note cards. But when she stepped to the podium and saw the rows of faces, the opening line vanished from her mind. She looked down, found her grandmother in the third row, and saw her nod once, slowly. Nadia took a breath, set the cards aside, and began to speak.",
      stem: "Which choice best describes the overall structure of the text?",
      choices: [
        "It describes a character's preparation for an event and then explains why the event was canceled.",
        "It describes a character's preparation, a moment of difficulty, and the encouragement that helps her continue.",
        "It contrasts a character's confidence with her grandmother's nervousness.",
        "It recounts a character's memories of her grandmother and then describes a speech about her.",
      ],
      correct: 1,
      explanation: "The text moves in three steps: Nadia rehearses for weeks, she freezes when \"the opening line vanished from her mind,\" and her grandmother's nod helps her begin. So it “describes a character's preparation, a moment of difficulty, and the encouragement that helps her continue.” The event is not canceled; Nadia begins speaking. It is Nadia, not her grandmother, who is nervous. The story does not say the speech is about her grandmother.",
      hint: "Trace the story from beginning to end: before the speech, at the podium, and after she sees her grandmother.",
      traps: {
        0: {
          type: "MISREAD",
          why: "The story ends with Nadia beginning to speak, so the event goes ahead. Only her memory of the first line fails.",
        },
        2: {
          type: "MISREAD",
          why: "This reverses the roles: Nadia is the one who freezes, and her grandmother calmly nods to steady her.",
        },
        3: {
          type: "TRAP",
          why: "The grandmother appears only in the audience. Nothing suggests the speech is about her or that Nadia recalls the past.",
        },
      },
    },
    {
      id: "q103",
      difficulty: "EASY",
      passage: "Many people picture deserts as endless seas of sand. **In reality, only about a fifth of the world's desert area is covered by sand dunes.** The rest consists of rocky plateaus, gravel plains and dry mountain ranges, landscapes that support a surprising variety of plants and animals.",
      stem: "Which choice best describes the function of the bolded sentence in the text as a whole?",
      choices: [
        "It explains why deserts receive so little rain.",
        "It gives an example of an animal adapted to desert life.",
        "It presents a fact that challenges the common view described in the first sentence.",
        "It summarizes the claims made in the rest of the text.",
      ],
      correct: 2,
      explanation: "The first sentence gives a popular image: deserts as \"endless seas of sand.\" The bolded sentence begins \"In reality\" and gives a fact that contradicts that image. It therefore “presents a fact that challenges the common view described in the first sentence.” The text never discusses rainfall. No animal is mentioned in the bolded sentence. The bolded sentence does not summarize; the last sentence adds new details that build on it.",
      hint: "Notice the words \"In reality.\" What do they signal about the sentence before them?",
      traps: {
        0: {
          type: "TRAP",
          why: "Dry climate is a natural desert topic, but the bolded sentence is about how much desert is sand, not about rain.",
        },
        1: {
          type: "MISREAD",
          why: "The bolded sentence gives a fact about sand coverage. Plants and animals are mentioned only later, and none is named.",
        },
        3: {
          type: "TRAP",
          why: "The bolded sentence comes before the details it would have to summarize, and the final sentence adds new information.",
        },
      },
    },
    {
      id: "q104",
      difficulty: "MEDIUM",
      passage: "When the city of Aurelia built its first public waterworks in 1872, the project's engineer, Margarethe Holm, insisted on placing the intake pipe a full mile upstream of the city's tanneries, though the city council objected to the added cost. Two decades later, as cholera swept through several neighboring towns whose water was drawn from below their industrial districts, Aurelia recorded almost no cases.",
      stem: "Which choice best states the main purpose of the text?",
      choices: [
        "To criticize a city council for refusing to pay for a public waterworks",
        "To explain how cholera spreads through contaminated water",
        "To compare the industrial growth of Aurelia with that of nearby towns",
        "To suggest that an engineer's costly decision later proved its worth",
      ],
      correct: 3,
      explanation: "The first sentence describes Holm's insistence on a more expensive intake location, over the council's objections. The second sentence reports that Aurelia escaped a cholera outbreak that hit towns drawing water \"from below their industrial districts.\" Together they suggest “that an engineer's costly decision later proved its worth.” The council objected to the cost but did not refuse to build the waterworks, which was built. The text implies a link between dirty water and cholera but never explains how the disease spreads. Industrial growth is not compared; the neighboring towns are mentioned only for their cholera cases.",
      hint: "Why does the text mention the council's objection and then the cholera outbreak twenty years later?",
      traps: {
        0: {
          type: "MISREAD",
          why: "The council objected to the added cost, but the waterworks was built. The text focuses on how Holm's choice turned out.",
        },
        1: {
          type: "TRAP",
          why: "The text hints at a link between water and disease but never explains how cholera spreads. That is too broad for this text.",
        },
        2: {
          type: "TRAP",
          why: "Nearby towns appear only to show what happened to places with worse intake locations. Their industries are not compared.",
        },
      },
    },
    {
      id: "q105",
      difficulty: "MEDIUM",
      passage: "Sea otters are often called a keystone species of kelp forests: they eat sea urchins, which graze on kelp, and where otters disappear, urchins can multiply and strip a forest bare. **Researchers studying one California estuary, however, found that otters also aid underwater plants in a less obvious way.** By eating crabs, the otters allowed populations of tiny sea slugs to flourish, and the slugs cleaned algae off seagrass blades, helping the seagrass grow.",
      stem: "Which choice best describes the function of the bolded sentence in the text as a whole?",
      choices: [
        "It shifts the focus from a well-known effect of otters to a less familiar one that the rest of the text explains.",
        "It challenges the claim that sea otters are a keystone species in kelp forests.",
        "It summarizes the evidence presented in the first sentence.",
        "It introduces a criticism of the methods used by researchers in the estuary.",
      ],
      correct: 0,
      explanation: "The first sentence explains the familiar way otters help kelp forests. The bolded sentence says otters \"also\" help plants \"in a less obvious way,\" and the last sentence explains that chain of crabs, slugs and seagrass. So it “shifts the focus from a well-known effect of otters to a less familiar one that the rest of the text explains.” The word \"however\" is tempting to read as a challenge, but the bolded sentence adds a second benefit (\"also\") rather than disputing the first. It does not restate the first sentence, and it says nothing about the researchers' methods.",
      hint: "The word \"also\" is important. Is the bolded sentence replacing the first idea or adding to it?",
      traps: {
        1: {
          type: "MISREAD",
          why: "The word \"however\" can look like a challenge, but \"also\" shows the sentence adds a second benefit rather than disputing the first.",
        },
        2: {
          type: "TRAP",
          why: "The bolded sentence introduces a new finding about seagrass. It does not restate the kelp forest example.",
        },
        3: {
          type: "TRAP",
          why: "Nothing in the text questions how the research was done. The sentence reports the researchers' finding.",
        },
      },
    },
    {
      id: "q106",
      difficulty: "MEDIUM",
      passage: "For years, museum catalogs described the carpets woven in the mountain village of Sarvan as folk crafts made by anonymous women who repeated inherited patterns. Art historian Noor Haddad has complicated that picture. Studying the ledgers of local dye merchants, which list purchases by name, she identified individual weavers and showed that several of them invented new motifs that rival workshops then copied across the region.",
      stem: "Which choice best describes the overall structure of the text?",
      choices: [
        "It describes a weaving technique and then explains why that technique fell out of use.",
        "It presents a long-standing characterization of an art form and then describes research that challenges it.",
        "It compares the weaving traditions of two villages and identifies the older one.",
        "It presents a scholar's theory and then offers evidence that undermines that theory.",
      ],
      correct: 1,
      explanation: "The first sentence gives the older catalog description: anonymous weavers copying \"inherited patterns.\" Then Haddad \"complicated that picture,\" using merchant ledgers to identify named weavers who invented motifs. The text “presents a long-standing characterization of an art form and then describes research that challenges it.” No technique falls out of use. Only one village is discussed. The scholar's work is the challenge here, not the view being undermined, so the last option reverses the roles.",
      hint: "What does the first sentence say about the weavers, and what does Haddad's research show about them?",
      traps: {
        0: {
          type: "TRAP",
          why: "The text never says weaving in Sarvan declined. It is about who made the carpets and whether they were original.",
        },
        2: {
          type: "TRAP",
          why: "Rival workshops are mentioned, but no second village's tradition is described or dated, so nothing is compared.",
        },
        3: {
          type: "MISREAD",
          why: "This reverses the roles: Haddad's research is the challenge, and the older catalog view is what gets undermined.",
        },
      },
    },
    {
      id: "q107",
      difficulty: "MEDIUM",
      passage: "The following text is from an original poem about a city at dawn.\nBefore the buses wake, the street is mine:\nthe baker's lamp, a cat along the line\nof parked and frosted cars, the slow, white breath\nof steam from grates. No horns yet. Not one voice.\nI walk as if the city were a choice\nI get to make again each early day,\nbefore its hundred thousand have their say.",
      stem: "Which choice best states the main purpose of the text?",
      choices: [
        "To criticize the noise and crowding of city life",
        "To describe the route the speaker takes to work each morning",
        "To convey the speaker's sense of ownership and renewal in the quiet hour before the city fills",
        "To mourn the changes that have come to a familiar neighborhood",
      ],
      correct: 2,
      explanation: "The speaker says \"the street is mine,\" lists quiet details (a lamp, a cat, steam) and notes \"No horns yet. Not one voice.\" The speaker walks \"as if the city were a choice / I get to make again each early day,\" before everyone else \"have their say.\" The poem's purpose is “To convey the speaker's sense of ownership and renewal in the quiet hour before the city fills.” The poem implies the city will become busy but never criticizes that. It describes the street, not a route to work. Nothing suggests the neighborhood has changed or that the speaker is grieving.",
      hint: "Look at \"the street is mine\" and \"a choice / I get to make again each early day.\" How does the speaker feel at this hour?",
      traps: {
        0: {
          type: "TRAP",
          why: "The poem hints that the city will get busy, but it never complains about that. It celebrates the quiet hour.",
        },
        1: {
          type: "TRAP",
          why: "The speaker walks, but no destination or job is mentioned. The poem is about a feeling, not a commute.",
        },
        3: {
          type: "TRAP",
          why: "Nothing in the poem says the neighborhood has changed. The mood is fresh and hopeful, not sad.",
        },
      },
    },
    {
      id: "q108",
      difficulty: "MEDIUM",
      passage: "Economists have long observed that people tend to stick with whatever option is selected for them by default. **When one manufacturing company changed its retirement plan so that new employees were enrolled automatically unless they chose to opt out, participation among new hires rose from about 40 percent to nearly 90 percent.** Findings like this suggest that the way a choice is presented can matter as much as the incentives attached to it.",
      stem: "Which choice best describes the function of the bolded sentence in the text as a whole?",
      choices: [
        "It introduces an exception to the pattern described in the first sentence.",
        "It explains why companies prefer automatic enrollment in retirement plans.",
        "It restates the conclusion presented in the final sentence.",
        "It provides a specific example of the general tendency described in the first sentence.",
      ],
      correct: 3,
      explanation: "The first sentence states a general tendency: people stick with default options. The bolded sentence describes one company whose default changed, causing participation to jump from 40 to 90 percent. It “provides a specific example of the general tendency described in the first sentence,” which the final sentence then generalizes from (\"Findings like this\"). It is an example of the pattern, not an exception. The text never says why companies prefer automatic enrollment. The final sentence draws a conclusion from the example; the bolded sentence is the evidence, not a restatement.",
      hint: "Does the company's experience fit the tendency in the first sentence or go against it?",
      traps: {
        0: {
          type: "MISREAD",
          why: "Employees stuck with the new default, so the result fits the tendency in the first sentence rather than breaking it.",
        },
        1: {
          type: "TRAP",
          why: "The sentence reports what happened to participation. It never gives the company's reasons for the change.",
        },
        2: {
          type: "TRAP",
          why: "The final sentence draws a conclusion from \"Findings like this.\" The bolded sentence is the evidence, not the conclusion.",
        },
      },
    },
    {
      id: "q109",
      difficulty: "HARD",
      passage: "Ecologists estimating wolf populations often count tracks in fresh snow, a method that assumes each pack travels as a unit whose members can be told apart. Wildlife biologist Elena Sokolova points out that in the forests she studies, young wolves often leave their packs for weeks at a time, so a lone wolf's tracks may be recorded once on a morning it travels alone and again later as part of a pack. She therefore regards snow-track estimates from these forests as likely inflated.",
      stem: "Which choice best states the main purpose of the text?",
      choices: [
        "To explain why a researcher questions the accuracy of a common method when it is used in a particular setting",
        "To argue that ecologists should stop using snow tracks to estimate wolf populations",
        "To describe how young wolves leave their packs to form new ones",
        "To show that wolf populations in some forests have been underestimated",
      ],
      correct: 0,
      explanation: "The text describes a common method (counting snow tracks), names its assumption, and explains Sokolova's concern: in \"the forests she studies,\" wolves that travel alone and then rejoin packs may be counted twice. Its purpose is “To explain why a researcher questions the accuracy of a common method when it is used in a particular setting.” Sokolova limits her concern to these forests and never says the method should be abandoned everywhere. Wolves leaving packs is the reason for her concern, not the subject; the text never says they form new packs. Counting a wolf twice inflates estimates, so populations would be overestimated, not underestimated.",
      hint: "Pay attention to scope (\"in the forests she studies\") and direction (\"likely inflated\").",
      traps: {
        1: {
          type: "TRAP",
          why: "Too broad: Sokolova questions estimates \"from these forests,\" not the method everywhere, and she never says to stop using it.",
        },
        2: {
          type: "TRAP",
          why: "Young wolves leaving their packs is a supporting detail. The text never says they form new packs; its focus is the counting problem.",
        },
        3: {
          type: "MISREAD",
          why: "Double counting a wolf makes the estimate too high. \"Inflated\" means overestimated, the opposite of this choice.",
        },
      },
    },
    {
      id: "q110",
      difficulty: "HARD",
      passage: "Scholars have often read the letters of the eighteenth-century naturalist Gideon Pratt as evidence of his isolation, since he complains repeatedly that no one in his provincial town shares his interest in insects. Historian Ama Boateng accepts that Pratt felt intellectually alone at home but argues that he was hardly isolated. His letters, she notes, went to more than sixty correspondents across Europe, many of whom sent him specimens and cited his observations in their own publications.",
      stem: "Which choice best describes the overall structure of the text?",
      choices: [
        "It presents an interpretation of a historical figure and then describes a scholar who rejects that interpretation entirely using newly discovered letters.",
        "It presents an interpretation of a historical figure and then describes a scholar who accepts part of the evidence for it but disputes its broader conclusion.",
        "It describes a naturalist's scientific discoveries and then explains why his contemporaries ignored them.",
        "It summarizes two scholars' views of a naturalist and concludes that neither is supported by his letters.",
      ],
      correct: 1,
      explanation: "First, scholars read Pratt's complaints as evidence that he was isolated. Then Boateng \"accepts that Pratt felt intellectually alone at home\" but argues he \"was hardly isolated,\" citing his wide network of correspondents. The text therefore “describes a scholar who accepts part of the evidence for it but disputes its broader conclusion.” Boateng does not reject the interpretation entirely, and the text never says her letters are newly discovered. Pratt's observations were cited by others, so they were not ignored. Boateng's view is presented with support, so the text does not conclude that neither view holds.",
      hint: "What does Boateng accept, and what does she reject? The word \"accepts\" is a strong clue.",
      traps: {
        0: {
          type: "TRAP",
          why: "Too strong: Boateng \"accepts\" that Pratt felt alone at home. Nothing says the letters she uses were newly found.",
        },
        2: {
          type: "MISREAD",
          why: "Other naturalists \"cited his observations in their own publications,\" so his work was noticed, not ignored.",
        },
        3: {
          type: "TRAP",
          why: "Boateng's argument is backed by evidence from the letters. The text does not reject both views.",
        },
      },
    },
    {
      id: "q111",
      difficulty: "HARD",
      passage: "Many viewers find the films of director Kenji Arai slow: a single shot of a kitchen table may last two full minutes. Film scholar Ines Duarte argues that the length is the point. **Because nothing in the frame moves, viewers' eyes begin to wander, and they notice details, such as a cracked cup or an unopened letter, that a faster film would let them overlook.** Those details, Duarte contends, often carry the emotional weight that Arai's sparse dialogue withholds.",
      stem: "Which choice best describes the function of the bolded sentence in the text as a whole?",
      choices: [
        "It concedes that Arai's films are slower than they need to be.",
        "It offers evidence that most viewers prefer Arai's long shots to faster editing.",
        "It explains how a feature that some viewers dislike produces an effect that Duarte values.",
        "It describes a particular scene that Duarte considers the most important in Arai's work.",
      ],
      correct: 2,
      explanation: "The first sentence says viewers find Arai's long shots slow, and Duarte claims \"the length is the point.\" The bolded sentence explains the mechanism: stillness makes eyes wander, so viewers notice telling details. The last sentence says those details carry emotional weight. So the bolded sentence “explains how a feature that some viewers dislike produces an effect that Duarte values.” Duarte defends the length rather than conceding it is excessive. Nothing reports viewers' preferences; in fact many find the films slow. The cracked cup and the letter are examples of details in general, not one scene Duarte ranks above others.",
      hint: "The sentence begins with \"Because.\" What is it explaining about the long shots Duarte defends?",
      traps: {
        0: {
          type: "MISREAD",
          why: "Duarte argues \"the length is the point,\" so the sentence defends the slowness instead of admitting it is a flaw.",
        },
        1: {
          type: "TRAP",
          why: "The text says many viewers find the films slow. The sentence describes what viewers notice, not what they prefer.",
        },
        3: {
          type: "TRAP",
          why: "The cup and letter are offered as examples of details in general (\"such as\"), not as one key scene.",
        },
      },
    },
  ],
  "cross-text-connections": [
    {
      id: "q101",
      difficulty: "EASY",
      passage: "**Text 1**\nCity planners often choose fast-growing tree species for newly built streets. Such trees can shade sidewalks and cool buildings within just a few years of planting, a benefit residents notice quickly.\n\n**Text 2**\nArborist Yusuf Demir notes that fast-growing trees tend to have weaker wood and shorter lifespans; many must be replaced within twenty-five years, while slower-growing oaks can shade a street for a century or more. Demir recommends that cities plant a mix of both kinds of trees.",
      stem: "Based on the texts, how would Demir (Text 2) most likely respond to the planners' preference described in Text 1?",
      choices: [
        "He would acknowledge the quick benefit of fast-growing trees but argue that relying on them alone has long-term drawbacks.",
        "He would argue that fast-growing trees do not actually provide shade within a few years.",
        "He would agree that cities should plant only fast-growing species.",
        "He would claim that oaks grow faster than planners believe.",
      ],
      correct: 0,
      explanation: "Demir does not dispute that fast-growing trees provide quick shade. His concern is that they \"must be replaced within twenty-five years,\" and he recommends \"a mix of both kinds.\" He would “acknowledge the quick benefit of fast-growing trees but argue that relying on them alone has long-term drawbacks.” He never denies the quick shade. Recommending a mix contradicts planting only fast-growing species. He calls oaks \"slower-growing,\" so he would not say they grow fast.",
      hint: "Demir does not reject fast-growing trees completely. What does he recommend instead of using them alone?",
      traps: {
        1: {
          type: "TRAP",
          why: "Demir never questions the quick shade. His concern is how long the trees last, not how fast they grow.",
        },
        2: {
          type: "MISREAD",
          why: "Demir recommends \"a mix of both kinds of trees,\" which rules out planting only fast-growing species.",
        },
        3: {
          type: "MISREAD",
          why: "Demir calls oaks \"slower-growing.\" He values them for their long life, not their speed.",
        },
      },
    },
    {
      id: "q102",
      difficulty: "EASY",
      passage: "**Text 1**\nA popular belief holds that the Great Wall of China is the only human-made structure visible to the naked eye from space. The claim appears in trivia books and classroom posters around the world.\n\n**Text 2**\nAstronauts who have orbited Earth report that the wall, though thousands of kilometers long, is only a few meters wide and similar in color to the land around it. From orbit, they say, it is nearly impossible to pick out without a camera lens, while large cities and highways are much easier to see.",
      stem: "Based on the texts, how would the astronauts in Text 2 most likely respond to the belief described in Text 1?",
      choices: [
        "They would say the belief is correct because the wall is thousands of kilometers long.",
        "They would say the belief is mistaken, since the wall is hard to see from orbit and other structures are easier to spot.",
        "They would say that no human-made structures can be seen from space.",
        "They would say that the wall is visible from space only at night.",
      ],
      correct: 1,
      explanation: "The astronauts report that the wall is \"nearly impossible to pick out without a camera lens\" because it is narrow and blends in, while \"large cities and highways are much easier to see.\" That contradicts both parts of the belief, so they would say it is “mistaken, since the wall is hard to see from orbit and other structures are easier to spot.” The wall's length does not make it visible; its narrow width matters more. The astronauts say cities and highways can be seen, so they would not claim nothing is visible. Night viewing is never mentioned.",
      hint: "What do the astronauts say about the wall, and what do they say about cities and highways?",
      traps: {
        0: {
          type: "MISREAD",
          why: "The astronauts mention the wall's length, but they say it is still nearly impossible to see because it is so narrow.",
        },
        2: {
          type: "TRAP",
          why: "Too extreme: the astronauts say large cities and highways are \"much easier to see,\" so some structures are visible.",
        },
        3: {
          type: "TRAP",
          why: "Neither text mentions night or lighting, so this answer adds a claim the astronauts never make.",
        },
      },
    },
    {
      id: "q103",
      difficulty: "EASY",
      passage: "**Text 1**\nThe architect of the new Westbrook Public Library placed its reading rooms along the north side of the building, where tall windows let in steady, indirect daylight. Natural light, she argued, makes long hours of reading more comfortable than artificial lighting does.\n\n**Text 2**\nSurveys of office workers have found that people seated near windows report less eye strain and better moods than people working in windowless interior spaces. Designer Paul Okafor concludes that buildings should give as many occupants as possible access to daylight.",
      stem: "Based on the texts, the architect in Text 1 and Okafor in Text 2 would most likely agree with which statement?",
      choices: [
        "Libraries should be built without any artificial lighting.",
        "Office workers would be more comfortable working in libraries.",
        "Access to natural light can make indoor spaces more comfortable for the people who use them.",
        "North-facing windows are always better than windows facing other directions.",
      ],
      correct: 2,
      explanation: "The architect says natural light makes reading \"more comfortable,\" and Okafor, citing reduced eye strain and better moods, wants occupants to have \"access to daylight.\" Both would agree that “Access to natural light can make indoor spaces more comfortable for the people who use them.” Neither says artificial lighting should be removed entirely. Neither compares offices with libraries. Only the architect mentions north-facing windows, and she makes no claim about all directions.",
      hint: "Find the idea that appears in both texts, not a detail that appears in only one.",
      traps: {
        0: {
          type: "TRAP",
          why: "Too extreme: both favor daylight, but neither says buildings should have no artificial lighting at all.",
        },
        1: {
          type: "TRAP",
          why: "This blends details from the two texts into a claim neither author makes. Offices and libraries are never compared.",
        },
        3: {
          type: "MISREAD",
          why: "Only Text 1 mentions north-facing windows, and even it does not claim they are always the best choice.",
        },
      },
    },
    {
      id: "q104",
      difficulty: "MEDIUM",
      passage: "**Text 1**\nEach autumn, many gardeners rake every fallen leaf from their lawns and flower beds. A tidy garden, they believe, is a healthy one, since damp piles of decaying leaves can harbor fungus and smother grass.\n\n**Text 2**\nEntomologist Rosa Ibáñez points out that many moths, beetles and bees spend the winter in leaf litter as eggs, larvae or adults. In her surveys, gardens where leaves were left in flower beds over winter supported roughly twice as many insect species the following summer as gardens that were fully cleared. She suggests raking leaves off lawns but leaving them in beds.",
      stem: "Based on the texts, how would Ibáñez (Text 2) most likely respond to the gardeners' practice described in Text 1?",
      choices: [
        "She would argue that leaves should be left on lawns as well as in flower beds.",
        "She would dispute the claim that decaying leaves can harbor fungus.",
        "She would agree that fully cleared gardens are healthier because they host fewer insects.",
        "She would argue that clearing leaves from every part of a garden removes habitat that many insects depend on.",
      ],
      correct: 3,
      explanation: "Ibáñez notes that many insects overwinter in leaf litter and that gardens with leaves left in beds had about twice as many insect species. She would argue “that clearing leaves from every part of a garden removes habitat that many insects depend on.” She actually recommends raking leaves off lawns, so she would not want them left there. She never addresses fungus. Her data treat more insect species as a benefit, so she would not praise cleared gardens for having fewer.",
      hint: "Ibáñez does not object to all raking. Which part of the gardeners' practice does her research argue against?",
      traps: {
        0: {
          type: "MISREAD",
          why: "Ibáñez recommends \"raking leaves off lawns,\" so she would not ask gardeners to leave leaves there.",
        },
        1: {
          type: "TRAP",
          why: "Ibáñez never mentions fungus. Her argument is about insect habitat, so she leaves that claim unchallenged.",
        },
        2: {
          type: "MISREAD",
          why: "Ibáñez reports more insect species where leaves remained as a reason to keep them, not as a problem.",
        },
      },
    },
    {
      id: "q105",
      difficulty: "MEDIUM",
      passage: "**Text 1**\nPopular accounts of the California Gold Rush celebrate the prospectors who struck it rich panning streams in the late 1840s and early 1850s. These stories of sudden fortune helped draw hundreds of thousands of people to California.\n\n**Text 2**\nHistorian Lorna Whitcombe observes that most prospectors earned little or nothing for their labor. The people who profited most reliably, she argues, were those who sold goods and services to miners, such as merchants who charged steep prices for shovels, flour and boots.",
      stem: "Based on the texts, Whitcombe (Text 2) would most likely say that the accounts described in Text 1",
      choices: [
        "give a misleading impression of who generally benefited from the Gold Rush.",
        "exaggerate the total amount of gold found in California.",
        "overlook the hardships faced by merchants who sold supplies to miners.",
        "correctly identify prospectors as the main beneficiaries of the Gold Rush.",
      ],
      correct: 0,
      explanation: "Text 1's accounts center on prospectors who \"struck it rich.\" Whitcombe says most prospectors \"earned little or nothing\" and that merchants profited \"most reliably.\" She would say these accounts “give a misleading impression of who generally benefited from the Gold Rush.” She never discusses how much gold was found in total. She describes merchants as profiting, not suffering hardships. Her view directly contradicts the idea that prospectors were the main beneficiaries.",
      hint: "According to Whitcombe, who actually made money during the Gold Rush?",
      traps: {
        1: {
          type: "TRAP",
          why: "Whitcombe talks about who profited, not how much gold there was. The total amount found is never discussed.",
        },
        2: {
          type: "MISREAD",
          why: "Whitcombe says merchants charged \"steep prices\" and profited reliably. She does not describe them as struggling.",
        },
        3: {
          type: "MISREAD",
          why: "Whitcombe says most prospectors earned little, which contradicts the idea that they were the main winners.",
        },
      },
    },
    {
      id: "q106",
      difficulty: "MEDIUM",
      passage: "**Text 1**\nCritics have praised novelist Adaeze Nwosu for her endings, which tie up every plot thread. Each character's fate is made clear, and readers close her books with a satisfying sense of completion.\n\n**Text 2**\nReviewer Saul Brenner considers Nwosu's endings her weakest feature. Her novels, he writes, spend hundreds of pages showing that people and their choices are tangled and uncertain, only to resolve every conflict in a final chapter as neat as a balanced ledger.",
      stem: "Which choice best describes a difference in how the critics in Text 1 and Brenner in Text 2 view Nwosu's endings?",
      choices: [
        "The critics find the endings surprising, while Brenner finds them predictable.",
        "The critics value the endings' completeness, while Brenner sees that completeness as at odds with the rest of her novels.",
        "The critics focus on the endings' prose style, while Brenner focuses on their characters.",
        "The critics think the endings are too long, while Brenner thinks they are too short.",
      ],
      correct: 1,
      explanation: "Both texts agree on what the endings do: they resolve every conflict. They differ on whether that is good. The critics find it \"satisfying,\" while Brenner says it clashes with novels that show people as \"tangled and uncertain.\" So “The critics value the endings' completeness, while Brenner sees that completeness as at odds with the rest of her novels.” Neither text says the endings are surprising or predictable. Prose style is not discussed. Neither text comments on the length of the endings.",
      hint: "Both texts describe the same feature of the endings. What is it, and how does each judge it?",
      traps: {
        0: {
          type: "TRAP",
          why: "Neither text says anything about surprise. Both agree the endings tie up every thread; they differ on whether that is good.",
        },
        2: {
          type: "TRAP",
          why: "Neither text discusses prose style. Both focus on how completely the endings resolve the plot.",
        },
        3: {
          type: "TRAP",
          why: "The length of the endings is never mentioned. Brenner's complaint is about tidiness, not length.",
        },
      },
    },
    {
      id: "q107",
      difficulty: "MEDIUM",
      passage: "**Text 1**\nAdvocates of four-day school weeks argue that the schedule saves districts substantial money on buses, heating and staff, and gives teachers a full weekday each week for planning.\n\n**Text 2**\nEducation researcher Chen Wei studied districts that switched to a four-day week. Their savings were modest, typically under 2 percent of district budgets. Student math scores declined slightly in the years after the switch, Chen found, especially in districts that did not lengthen the four remaining school days.",
      stem: "Based on the texts, how would Chen (Text 2) most likely respond to the advocates in Text 1?",
      choices: [
        "By arguing that four-day weeks leave teachers too little time for planning",
        "By claiming that four-day weeks increase district costs",
        "By suggesting that the savings they cite are smaller than they imply and that the schedule may carry academic costs",
        "By agreeing that four-day weeks improve student achievement when the remaining days are lengthened",
      ],
      correct: 2,
      explanation: "The advocates claim \"substantial\" savings. Chen found savings \"typically under 2 percent\" and a slight decline in math scores. Chen would respond “By suggesting that the savings they cite are smaller than they imply and that the schedule may carry academic costs.” Teacher planning time is never discussed in Text 2. Modest savings are still savings, so Chen would not say costs rose. Chen says declines were worse where days were not lengthened, which does not mean achievement improved where they were.",
      hint: "Compare the word \"substantial\" in Text 1 with Chen's figures, and note what else Chen measured.",
      traps: {
        0: {
          type: "TRAP",
          why: "Chen's study is about budgets and test scores. Teacher planning time is never discussed in Text 2.",
        },
        1: {
          type: "TRAP",
          why: "Too strong: Chen found savings were modest, not that they disappeared or turned into added costs.",
        },
        3: {
          type: "TRAP",
          why: "Smaller declines where days were lengthened do not show improvement. Chen reports no gains anywhere.",
        },
      },
    },
    {
      id: "q108",
      difficulty: "MEDIUM",
      passage: "**Text 1**\nMany music teachers insist that beginners learn to read notation before they learn to play by ear. Reading, they argue, gives students access to a vast written repertoire and keeps them from depending on memory alone.\n\n**Text 2**\nViolin teacher Sofía Marín has her youngest students learn simple tunes by ear for their first year, introducing notation only once they can play comfortably. She finds that these students develop better intonation and are less likely to quit, and that they learn to read music quickly once they begin.",
      stem: "Based on the texts, how would Marín (Text 2) most likely respond to the teachers in Text 1?",
      choices: [
        "She would argue that reading notation is unnecessary for violinists.",
        "She would agree that beginners should read notation first because it opens up a larger repertoire.",
        "She would claim that students who learn by ear never give up their lessons.",
        "She would contend that delaying notation does not keep students from learning to read music and may bring other benefits.",
      ],
      correct: 3,
      explanation: "Marín delays notation, not abandons it: her students \"learn to read music quickly once they begin,\" and they also show \"better intonation\" and are \"less likely to quit.\" She would contend “that delaying notation does not keep students from learning to read music and may bring other benefits.” She does teach notation, so she would not call it unnecessary. Her method contradicts the idea that reading should come first. \"Less likely to quit\" is not the same as \"never\" quitting.",
      hint: "Does Marín skip notation or simply teach it later? What does she say happens when her students begin reading?",
      traps: {
        0: {
          type: "TRAP",
          why: "Too extreme: Marín introduces notation after the first year, so she clearly thinks students should learn it.",
        },
        1: {
          type: "MISREAD",
          why: "Marín does the opposite: she teaches by ear first and adds notation later.",
        },
        2: {
          type: "TRAP",
          why: "Marín says these students are \"less likely to quit,\" which is weaker than claiming none of them ever do.",
        },
      },
    },
    {
      id: "q109",
      difficulty: "HARD",
      passage: "**Text 1**\nSeveral studies have found that people who take daily walks in parks report lower stress than people who walk the same distance along busy streets. Some researchers conclude that exposure to trees and other vegetation is what reduces stress.\n\n**Text 2**\nEnvironmental psychologist Teresa Ankrah notes that parks are also much quieter than streets. In her experiment, participants walked a wooded park path while wearing headphones that played either recorded birdsong or recorded traffic noise. Those who heard traffic reported stress levels close to those of street walkers, even though they were surrounded by trees.",
      stem: "Based on the texts, how would Ankrah (Text 2) most likely respond to the conclusion in Text 1?",
      choices: [
        "She would argue that a difference in noise, rather than vegetation alone, may explain much of the reduced stress the studies found.",
        "She would argue that walking in parks does not reduce stress at all.",
        "She would argue that the studies overstated how stressful walking on busy streets is.",
        "She would agree with the conclusion, since participants in her study walked among trees.",
      ],
      correct: 0,
      explanation: "Text 1's researchers credit vegetation. Ankrah points out that parks differ in another way, noise, and her experiment separates the two: walkers among trees who heard traffic were about as stressed as street walkers. So she would argue “that a difference in noise, rather than vegetation alone, may explain much of the reduced stress the studies found.” She does not deny that park walks reduce stress; she questions why. Nothing in her study challenges how stressful streets are. Being surrounded by trees did not lower stress for the traffic group, so her results undercut rather than support the conclusion.",
      hint: "Ankrah's experiment keeps the trees but changes one other thing. What does the result suggest about the cause of lower stress?",
      traps: {
        1: {
          type: "TRAP",
          why: "Too extreme: Ankrah accepts that park walkers report less stress. She questions what causes the difference.",
        },
        2: {
          type: "TRAP",
          why: "Ankrah uses street walkers' stress as a benchmark. She never suggests their stress was exaggerated.",
        },
        3: {
          type: "MISREAD",
          why: "Her traffic group walked among trees yet stayed stressed, which weakens the idea that trees are the main cause.",
        },
      },
    },
    {
      id: "q110",
      difficulty: "HARD",
      passage: "**Text 1**\nScholars have long credited the botanist Ingrid Solberg, who lived from 1741 to 1809, with personally collecting the more than four thousand specimens in her celebrated herbarium. As evidence, they cite her notebooks, which record each specimen in her own hand.\n\n**Text 2**\nHistorian Kwame Asiedu argues that Solberg's notebooks show who recorded the specimens, not who gathered them. Letters in her family's archive reveal that dozens of farmers, sailors and servants sent her plants from as far away as southern Africa; Solberg catalogued and pressed them but never visited most of the places they came from.",
      stem: "Based on the texts, how would Asiedu (Text 2) most likely respond to the scholars' claim in Text 1?",
      choices: [
        "He would argue that Solberg's notebooks were actually written by someone else.",
        "He would argue that the scholars mistook evidence of Solberg's cataloguing work for evidence that she gathered the specimens herself.",
        "He would argue that Solberg's herbarium contained far fewer than four thousand specimens.",
        "He would argue that Solberg made no meaningful contribution to botany.",
      ],
      correct: 1,
      explanation: "The scholars use the handwritten notebooks to show that Solberg collected the specimens. Asiedu agrees she wrote the notebooks but says they \"show who recorded the specimens, not who gathered them,\" and letters show many others sent her the plants. He would argue “that the scholars mistook evidence of Solberg's cataloguing work for evidence that she gathered the specimens herself.” He never questions her handwriting. He does not dispute the number of specimens. He credits her with cataloguing and pressing the plants, so he would not say she contributed nothing.",
      hint: "Asiedu does not doubt the notebooks are Solberg's. What does he say they actually prove?",
      traps: {
        0: {
          type: "MISREAD",
          why: "Asiedu accepts that Solberg recorded the specimens. He disputes what the notebooks prove, not who wrote them.",
        },
        2: {
          type: "TRAP",
          why: "Asiedu never questions the size of the collection. He questions who gathered the plants in it.",
        },
        3: {
          type: "TRAP",
          why: "Too extreme: Asiedu says Solberg catalogued and pressed the plants, which is real work. He only reassigns the collecting.",
        },
      },
    },
    {
      id: "q111",
      difficulty: "HARD",
      passage: "**Text 1**\nLinguists have noticed that when a word's meaning shifts, older speakers are often the ones who object that the new usage is incorrect. Some have concluded that resistance to language change is driven mainly by age.\n\n**Text 2**\nIn a survey of attitudes toward recent usage changes, linguist Dalia Mansour found that a respondent's amount of formal schooling predicted objections more strongly than age did. Younger respondents with graduate degrees objected about as often as older respondents with similar schooling, while older respondents without degrees rarely objected.",
      stem: "Based on the texts, how would Mansour (Text 2) most likely respond to the conclusion described in Text 1?",
      choices: [
        "She would reject the observation that older speakers often object to new usages.",
        "She would argue that formal schooling makes people more accepting of language change.",
        "She would argue that another factor explains resistance to language change better than age does.",
        "She would agree with the conclusion, since older respondents in her survey objected more often than younger ones.",
      ],
      correct: 2,
      explanation: "Text 1 concludes that resistance is \"driven mainly by age.\" Mansour found that schooling \"predicted objections more strongly than age did\": among people with similar schooling, age made little difference. She would argue “that another factor explains resistance to language change better than age does.” She never denies that older speakers often object; she questions the cause. Her data link more schooling with more objections, the reverse of greater acceptance. Her survey does not report that older respondents objected more overall, and her comparisons show age mattering little.",
      hint: "In Mansour's survey, which comparison stays about the same when age changes, and which changes a lot?",
      traps: {
        0: {
          type: "TRAP",
          why: "Mansour does not dispute what linguists noticed. She disputes the explanation for it.",
        },
        1: {
          type: "MISREAD",
          why: "This reverses her finding: respondents with graduate degrees objected more, not less.",
        },
        3: {
          type: "MISREAD",
          why: "Her survey shows age mattering little once schooling is similar, which weakens, not supports, the age explanation.",
        },
      },
    },
  ],
} };
