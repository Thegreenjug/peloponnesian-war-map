/**
 * The Peloponnesian War - Event & Location Data
 * Based on Donald Kagan's scholarship
 */

const WAR_DATA = {
    // Timeline bounds (using negative years for BC)
    startYear: -432,
    endYear: -404,

    // War phases
    phases: [
        { id: 1, name: "Archidamian War", start: -431, end: -421, color: "#5c6bc0" },
        { id: 2, name: "Argive War", start: -420, end: -416, color: "#26a69a" },
        { id: 3, name: "Sicilian Expedition", start: -415, end: -413, color: "#ef5350" },
        { id: 4, name: "Decelean/Ionian War", start: -413, end: -404, color: "#ab47bc" }
    ],

    // Key cities and permanent locations
    cities: [
        {
            id: "athens",
            name: "Athens",
            coords: [37.9838, 23.7275],
            faction: "athens",
            description: "Capital of the Delian League, center of Athenian democracy and naval power."
        },
        {
            id: "sparta",
            name: "Sparta",
            coords: [37.0755, 22.4303],
            faction: "sparta",
            description: "Capital of the Peloponnesian League, renowned for its military discipline."
        },
        {
            id: "corinth",
            name: "Corinth",
            coords: [37.9060, 22.8800],
            faction: "sparta",
            description: "Major Spartan ally controlling the Isthmus, vital for naval operations."
        },
        {
            id: "thebes",
            name: "Thebes",
            coords: [38.3269, 23.3203],
            faction: "sparta",
            description: "Leading city of Boeotia, allied with Sparta. Near Plataea."
        },
        {
            id: "argos",
            name: "Argos",
            coords: [37.6333, 22.7333],
            faction: "neutral",
            description: "Major Peloponnesian city that remained neutral, later allied briefly with Athens."
        },
        {
            id: "syracuse",
            name: "Syracuse",
            coords: [37.0755, 15.2866],
            faction: "sparta",
            description: "Powerful Dorian city in Sicily, allied with Sparta."
        },
        {
            id: "piraeus",
            name: "Piraeus",
            coords: [37.9475, 23.6413],
            faction: "athens",
            description: "Athens' port, connected to the city by the Long Walls."
        },
        {
            id: "delphi",
            name: "Delphi",
            coords: [38.4824, 22.5010],
            faction: "neutral",
            description: "Sacred sanctuary of Apollo, site of the famous Oracle."
        },
        {
            id: "olympia",
            name: "Olympia",
            coords: [37.6386, 21.6300],
            faction: "neutral",
            description: "Site of the Olympic Games, a pan-Hellenic sanctuary."
        },
        {
            id: "samos",
            name: "Samos",
            coords: [37.7500, 26.9833],
            faction: "athens",
            description: "Key Athenian ally and naval base in the eastern Aegean."
        },
        {
            id: "sardis",
            name: "Sardis",
            coords: [38.4880, 28.0400],
            faction: "persia",
            description: "Persian satrapal capital, seat of Tissaphernes."
        },
        {
            id: "susa",
            name: "Susa (off map)",
            coords: [32.1877, 48.2526],
            faction: "persia",
            description: "Capital of the Persian Empire under Darius II."
        }
    ],

    // War events with full metadata
    events: [
        // ============================================
        // Phase 1: Archidamian War (431-421 BC)
        // ============================================
        {
            id: "theban-attack-plataea",
            name: "Theban Attack on Plataea",
            date: "April 4, 431 BC",
            year: -431,
            month: 4,
            phase: 1,
            type: "battle",
            coords: [38.2167, 23.2667],
            location: "Plataea",
            modernLocation: "Near Thebes, Greece",
            faction: "sparta",
            outcome: "Theban surprise attack fails; captured Thebans executed",
            description: "The war's first military action. Theban forces attempted a surprise attack on Plataea, Athens' ally. The attack failed and Plataeans executed the captured Thebans, ensuring no reconciliation.",
            figures: [
                { name: "Plataeans", faction: "athens" }
            ],
            significance: "Marked the official start of hostilities and eliminated any chance of early peace."
        },
        {
            id: "spartan-invasion-attica-1",
            name: "First Invasion of Attica",
            date: "Summer 431 BC",
            year: -431,
            month: 6,
            phase: 1,
            type: "expedition",
            coords: [38.0500, 23.8000],
            location: "Attica",
            modernLocation: "Region around Athens, Greece",
            faction: "sparta",
            outcome: "Spartans ravage countryside; Athens shelters behind Long Walls",
            description: "King Archidamus II led the Peloponnesian army into Attica, devastating crops and farms. Pericles kept Athenians behind the Long Walls, relying on naval superiority.",
            figures: [
                { name: "Archidamus II", faction: "sparta" },
                { name: "Pericles", faction: "athens" }
            ],
            significance: "Established the pattern of annual invasions and Pericles' defensive strategy."
        },
        {
            id: "funeral-oration",
            name: "Pericles' Funeral Oration",
            date: "Winter 431 BC",
            year: -431,
            month: 12,
            phase: 1,
            type: "political",
            coords: [37.9755, 23.7348],
            location: "Athens (Kerameikos)",
            modernLocation: "Athens, Greece",
            faction: "athens",
            outcome: "Defining statement of Athenian democratic ideals",
            description: "Pericles delivered his famous speech honoring the war dead, articulating the values of Athenian democracy and the city's claim to greatness.",
            figures: [
                { name: "Pericles", faction: "athens" }
            ],
            significance: "Preserved by Thucydides, it remains the most eloquent defense of democratic values from antiquity."
        },
        {
            id: "plague-athens",
            name: "Plague Strikes Athens",
            date: "430 BC",
            year: -430,
            month: 5,
            phase: 1,
            type: "political",
            coords: [37.9838, 23.7275],
            location: "Athens",
            modernLocation: "Athens, Greece",
            faction: "athens",
            outcome: "Devastating losses; estimated 25-30% of population dies",
            description: "A devastating plague struck the overcrowded city. The disease spread rapidly among refugees sheltering from Spartan invasions. Pericles himself would succumb in 429 BC.",
            figures: [
                { name: "Pericles", faction: "athens" }
            ],
            significance: "Crippled Athenian manpower and morale; removed Pericles' moderating influence."
        },
        {
            id: "death-pericles",
            name: "Death of Pericles",
            date: "Autumn 429 BC",
            year: -429,
            month: 9,
            phase: 1,
            type: "political",
            coords: [37.9838, 23.7275],
            location: "Athens",
            modernLocation: "Athens, Greece",
            faction: "athens",
            outcome: "Athens loses its greatest statesman",
            description: "Pericles died of the plague after being briefly deposed and reinstated as strategos. His death left Athens without his strategic vision and political moderation.",
            figures: [
                { name: "Pericles", faction: "athens" }
            ],
            significance: "His death opened the door for more radical leaders like Cleon."
        },
        {
            id: "siege-plataea-begins",
            name: "Siege of Plataea Begins",
            date: "429 BC",
            year: -429,
            month: 6,
            phase: 1,
            type: "siege",
            coords: [38.2167, 23.2667],
            location: "Plataea",
            modernLocation: "Near Thebes, Greece",
            faction: "sparta",
            outcome: "Siege begins; city holds out for two years",
            description: "Sparta and Thebes began a formal siege of Plataea, Athens' loyal ally. The small city would resist until 427 BC.",
            figures: [
                { name: "Archidamus II", faction: "sparta" }
            ],
            significance: "Demonstrated Spartan difficulties in siege warfare."
        },
        {
            id: "battle-naupactus",
            name: "Battle of Naupactus",
            date: "429 BC",
            year: -429,
            month: 8,
            phase: 1,
            type: "battle",
            coords: [38.3931, 21.8283],
            location: "Naupactus",
            modernLocation: "Nafpaktos, Greece",
            faction: "athens",
            outcome: "Athenian victory: 20 ships defeat 77 Peloponnesian warships",
            description: "The Athenian admiral Phormio achieved a stunning naval victory, demonstrating superior seamanship against overwhelming numbers.",
            figures: [
                { name: "Phormio", faction: "athens" }
            ],
            significance: "Proved Athenian naval superiority early in the war."
        },
        {
            id: "mytilene-revolt",
            name: "Revolt of Mytilene",
            date: "428 BC",
            year: -428,
            month: 6,
            phase: 1,
            type: "political",
            coords: [39.1072, 26.5549],
            location: "Mytilene (Lesbos)",
            modernLocation: "Lesbos, Greece",
            faction: "athens",
            outcome: "Revolt suppressed; Mytilenean Debate ensues",
            description: "The city of Mytilene on Lesbos revolted against Athens. After its recapture, the assembly debated whether to execute all adult males—initially voting yes, then reversing the decision.",
            figures: [
                { name: "Cleon", faction: "athens" }
            ],
            significance: "The Mytilenean Debate showcased tensions between harsh and moderate factions in Athens."
        },
        {
            id: "fall-plataea",
            name: "Fall of Plataea",
            date: "427 BC",
            year: -427,
            month: 7,
            phase: 1,
            type: "siege",
            coords: [38.2167, 23.2667],
            location: "Plataea",
            modernLocation: "Near Thebes, Greece",
            faction: "sparta",
            outcome: "City falls; defenders executed",
            description: "After a two-year siege, Plataea surrendered. The surviving defenders were put on trial and executed; the city was razed.",
            figures: [
                { name: "Archidamus II", faction: "sparta" }
            ],
            significance: "Eliminated Athens' foothold near Thebes; Archidamus II died the same year."
        },
        {
            id: "battle-pylos-sphacteria",
            name: "Battle of Pylos & Sphacteria",
            date: "425 BC",
            year: -425,
            month: 7,
            phase: 1,
            type: "battle",
            coords: [36.9333, 21.6667],
            location: "Pylos & Sphacteria",
            modernLocation: "Pylos, Greece",
            faction: "athens",
            outcome: "Athens captures 292 elite Spartan hoplites",
            description: "Demosthenes fortified Pylos in Spartan territory. When Spartans trapped Athenians on the island of Sphacteria, Cleon led a relief force that captured 292 Spartiates—shattering Sparta's myth of invincibility.",
            figures: [
                { name: "Demosthenes", faction: "athens" },
                { name: "Cleon", faction: "athens" }
            ],
            significance: "The surrender of elite Spartans was unprecedented and shifted the war's momentum."
        },
        {
            id: "battle-delium",
            name: "Battle of Delium",
            date: "424 BC",
            year: -424,
            month: 11,
            phase: 1,
            type: "battle",
            coords: [38.4000, 23.5833],
            location: "Delium",
            modernLocation: "Near Tanagra, Boeotia, Greece",
            faction: "sparta",
            outcome: "Major Athenian defeat by Theban forces",
            description: "Athens suffered a significant defeat against the Boeotians led by Thebes. The innovative use of a flamethrower-like device marked a new kind of warfare.",
            figures: [
                { name: "Pagondas", faction: "sparta" }
            ],
            significance: "Showed the limits of Athenian land power and Theban military innovation."
        },
        {
            id: "brasidas-campaign",
            name: "Brasidas' Thracian Campaign",
            date: "424 BC",
            year: -424,
            month: 8,
            phase: 1,
            type: "expedition",
            coords: [40.8500, 24.4167],
            location: "Thrace",
            modernLocation: "Northern Greece",
            faction: "sparta",
            outcome: "Brasidas captures multiple Athenian allies including Amphipolis",
            description: "The Spartan general Brasidas led a daring overland march to Thrace, capturing Amphipolis and encouraging revolts among Athenian allies through promises of autonomy.",
            figures: [
                { name: "Brasidas", faction: "sparta" },
                { name: "Thucydides", faction: "athens" }
            ],
            significance: "Thucydides' failure to prevent Amphipolis' fall led to his 20-year exile."
        },
        {
            id: "battle-amphipolis",
            name: "Battle of Amphipolis",
            date: "422 BC",
            year: -422,
            month: 9,
            phase: 1,
            type: "battle",
            coords: [40.8167, 23.8500],
            location: "Amphipolis",
            modernLocation: "Near Kavala, Greece",
            faction: "sparta",
            outcome: "Both Brasidas and Cleon killed in battle",
            description: "Cleon led an Athenian force to recapture Amphipolis but was defeated and killed. Brasidas also died from wounds. The deaths of both hawks enabled peace negotiations.",
            figures: [
                { name: "Brasidas", faction: "sparta" },
                { name: "Cleon", faction: "athens" }
            ],
            significance: "Removed the most aggressive leaders from both sides, making peace possible."
        },
        {
            id: "peace-nicias",
            name: "Peace of Nicias",
            date: "421 BC",
            year: -421,
            month: 3,
            phase: 1,
            type: "political",
            coords: [37.9838, 23.7275],
            location: "Athens",
            modernLocation: "Athens, Greece",
            faction: "neutral",
            outcome: "50-year peace treaty signed (lasts only 6 years)",
            description: "Nicias negotiated a peace treaty with Sparta, intended to last 50 years. Prisoners were exchanged and a return to pre-war boundaries was attempted.",
            figures: [
                { name: "Nicias", faction: "athens" }
            ],
            significance: "Ended the Archidamian War, though tensions remained unresolved."
        },

        // ============================================
        // Phase 2: Argive War (420-416 BC)
        // ============================================
        {
            id: "alcibiades-alliance",
            name: "Alcibiades' Anti-Spartan Alliance",
            date: "420 BC",
            year: -420,
            month: 6,
            phase: 2,
            type: "political",
            coords: [37.6333, 22.7333],
            location: "Argos",
            modernLocation: "Argos, Greece",
            faction: "athens",
            outcome: "Alliance formed between Athens, Argos, Mantinea, and Elis",
            description: "The young Alcibiades promoted an alliance with Argos and other Peloponnesian states to challenge Spartan hegemony while technically maintaining the Peace of Nicias.",
            figures: [
                { name: "Alcibiades", faction: "athens" }
            ],
            significance: "Demonstrated Alcibiades' aggressive foreign policy and willingness to undermine the peace."
        },
        {
            id: "battle-mantinea",
            name: "Battle of Mantinea",
            date: "418 BC",
            year: -418,
            month: 8,
            phase: 2,
            type: "battle",
            coords: [37.6167, 22.4000],
            location: "Mantinea",
            modernLocation: "Arcadia, Greece",
            faction: "sparta",
            outcome: "Decisive Spartan victory; alliance collapses",
            description: "King Agis II led Sparta to victory against the coalition of Argos, Athens, Mantinea, and Elis. This was the largest hoplite battle of the war.",
            figures: [
                { name: "Agis II", faction: "sparta" }
            ],
            significance: "Sparta reasserted dominance over the Peloponnese and restored its military reputation."
        },
        {
            id: "siege-melos",
            name: "Siege of Melos",
            date: "416 BC",
            year: -416,
            month: 7,
            phase: 2,
            type: "siege",
            coords: [36.6833, 24.4333],
            location: "Melos",
            modernLocation: "Milos, Greece",
            faction: "athens",
            outcome: "Melos conquered; men executed, women and children enslaved",
            description: "Athens demanded the neutral island of Melos submit to its empire. When Melos refused, Athens besieged and conquered it, killing all adult males and enslaving the rest.",
            figures: [],
            significance: "The 'Melian Dialogue' in Thucydides presents Athens' brutal realpolitik at its starkest."
        },

        // ============================================
        // Phase 3: Sicilian Expedition (415-413 BC)
        // ============================================
        {
            id: "sicilian-expedition-launch",
            name: "Sicilian Expedition Launched",
            date: "Summer 415 BC",
            year: -415,
            month: 6,
            phase: 3,
            type: "expedition",
            coords: [37.9475, 23.6413],
            location: "Piraeus (Departure)",
            modernLocation: "Athens, Greece",
            faction: "athens",
            outcome: "Massive fleet departs for Sicily",
            description: "Alcibiades convinced Athens to launch a massive expedition to conquer Syracuse and Sicily. 134 triremes and thousands of troops departed from Piraeus in the largest Greek naval expedition ever mounted.",
            figures: [
                { name: "Alcibiades", faction: "athens" },
                { name: "Nicias", faction: "athens" },
                { name: "Lamachus", faction: "athens" }
            ],
            significance: "The expedition's scale reflected Athens' imperial ambitions—and its overreach."
        },
        {
            id: "alcibiades-defection",
            name: "Alcibiades Defects to Sparta",
            date: "415 BC",
            year: -415,
            month: 9,
            phase: 3,
            type: "political",
            coords: [37.0755, 22.4303],
            location: "Sparta",
            modernLocation: "Sparta, Greece",
            faction: "sparta",
            outcome: "Alcibiades advises Sparta on defeating Athens",
            description: "Recalled to Athens to face charges of sacrilege (mutilating the Hermai), Alcibiades defected to Sparta instead. He advised the Spartans to fortify Decelea and send Gylippus to Syracuse.",
            figures: [
                { name: "Alcibiades", faction: "sparta" }
            ],
            significance: "His defection and advice would prove devastating to Athens."
        },
        {
            id: "siege-syracuse",
            name: "Siege of Syracuse",
            date: "414 BC",
            year: -414,
            month: 6,
            phase: 3,
            type: "siege",
            coords: [37.0755, 15.2866],
            location: "Syracuse",
            modernLocation: "Syracuse, Sicily, Italy",
            faction: "athens",
            outcome: "Athenians besiege the city but fail to complete encirclement",
            description: "The Athenians attempted to encircle Syracuse with siege walls but failed to complete the circumvallation before Spartan help arrived.",
            figures: [
                { name: "Nicias", faction: "athens" },
                { name: "Lamachus", faction: "athens" }
            ],
            significance: "The incomplete siege allowed Syracuse to receive reinforcements."
        },
        {
            id: "gylippus-arrives",
            name: "Gylippus Arrives in Syracuse",
            date: "414 BC",
            year: -414,
            month: 7,
            phase: 3,
            type: "expedition",
            coords: [37.0755, 15.2866],
            location: "Syracuse",
            modernLocation: "Syracuse, Sicily, Italy",
            faction: "sparta",
            outcome: "Spartan general takes command of Syracuse's defense",
            description: "The Spartan general Gylippus arrived with a small force and quickly took command of Syracuse's defense. He rapidly raised local troops and broke the Athenian siege.",
            figures: [
                { name: "Gylippus", faction: "sparta" }
            ],
            significance: "Gylippus' arrival turned the tide against Athens."
        },
        {
            id: "sicilian-disaster",
            name: "Destruction of the Athenian Expedition",
            date: "September 413 BC",
            year: -413,
            month: 9,
            phase: 3,
            type: "battle",
            coords: [37.0600, 15.2900],
            location: "Syracuse (Assinarus River)",
            modernLocation: "Syracuse, Sicily, Italy",
            faction: "sparta",
            outcome: "Total Athenian defeat: 200+ ships, ~40,000 men lost",
            description: "After naval defeats in the Great Harbor, the Athenians retreated overland. They were cut down at the Assinarus River. Survivors were enslaved; generals Nicias and Demosthenes were executed.",
            figures: [
                { name: "Nicias", faction: "athens" },
                { name: "Demosthenes", faction: "athens" },
                { name: "Gylippus", faction: "sparta" }
            ],
            significance: "The catastrophe broke Athenian naval supremacy and emboldened enemies everywhere."
        },

        // ============================================
        // Phase 4: Decelean/Ionian War (413-404 BC)
        // ============================================
        {
            id: "decelea-fortified",
            name: "Fortification of Decelea",
            date: "413 BC",
            year: -413,
            month: 4,
            phase: 4,
            type: "siege",
            coords: [38.1500, 23.7833],
            location: "Decelea",
            modernLocation: "Northern Attica, Greece",
            faction: "sparta",
            outcome: "Permanent Spartan garrison established in Attica",
            description: "Following Alcibiades' advice, King Agis II fortified Decelea in Attica. This permanent garrison cut off overland supply routes, disrupted silver mines, and encouraged 20,000+ slaves to escape.",
            figures: [
                { name: "Agis II", faction: "sparta" }
            ],
            significance: "Transformed the war from seasonal invasions to year-round pressure on Athens."
        },
        {
            id: "persian-alliance",
            name: "Sparta-Persia Alliance",
            date: "412 BC",
            year: -412,
            month: 6,
            phase: 4,
            type: "political",
            coords: [38.4880, 28.0400],
            location: "Sardis",
            modernLocation: "Western Turkey",
            faction: "persia",
            outcome: "Persian gold funds Spartan navy",
            description: "Sparta signed treaties with Persia. The satrap Tissaphernes began funding a Spartan navy in exchange for Persian control over the Greek cities of Asia Minor.",
            figures: [
                { name: "Tissaphernes", faction: "persia" }
            ],
            significance: "Persian intervention was decisive; without it, Sparta could not have defeated Athens at sea."
        },
        {
            id: "ionian-revolts",
            name: "Ionian Cities Revolt from Athens",
            date: "412 BC",
            year: -412,
            month: 7,
            phase: 4,
            type: "political",
            coords: [37.8400, 27.2500],
            location: "Ionia",
            modernLocation: "Western Turkey (Aegean coast)",
            faction: "sparta",
            outcome: "Multiple Athenian allies defect",
            description: "News of the Sicilian disaster encouraged widespread revolts among Athens' Ionian allies. Chios, Miletus, and other cities defected to Sparta.",
            figures: [],
            significance: "The collapse of Athenian control in the east threatened the empire's tribute income."
        },
        {
            id: "oligarchic-coup",
            name: "Oligarchic Coup in Athens",
            date: "411 BC",
            year: -411,
            month: 5,
            phase: 4,
            type: "political",
            coords: [37.9838, 23.7275],
            location: "Athens",
            modernLocation: "Athens, Greece",
            faction: "athens",
            outcome: "Democracy briefly overthrown; restored within months",
            description: "Oligarchs briefly overthrew Athenian democracy, establishing first the Four Hundred, then the Five Thousand. The fleet at Samos remained loyal to democracy and recalled Alcibiades.",
            figures: [
                { name: "Alcibiades", faction: "athens" }
            ],
            significance: "The crisis revealed Athens' internal divisions but democracy ultimately survived."
        },
        {
            id: "battle-cyzicus",
            name: "Battle of Cyzicus",
            date: "410 BC",
            year: -410,
            month: 4,
            phase: 4,
            type: "battle",
            coords: [40.3833, 28.0833],
            location: "Cyzicus",
            modernLocation: "Sea of Marmara, Turkey",
            faction: "athens",
            outcome: "Crushing Athenian naval victory; Sparta offers peace",
            description: "Alcibiades led Athens to a decisive naval victory, destroying the Spartan fleet. Sparta offered peace, but Athens refused.",
            figures: [
                { name: "Alcibiades", faction: "athens" }
            ],
            significance: "Athens' refusal of peace terms proved to be a fatal mistake."
        },
        {
            id: "cyrus-arrives",
            name: "Cyrus the Younger Arrives",
            date: "408 BC",
            year: -408,
            month: 6,
            phase: 4,
            type: "political",
            coords: [38.4880, 28.0400],
            location: "Sardis",
            modernLocation: "Western Turkey",
            faction: "persia",
            outcome: "Persian prince forms alliance with Lysander",
            description: "King Darius II sent his son Cyrus to oversee Persian involvement in the war. Cyrus formed a close personal friendship with the Spartan admiral Lysander and provided generous funding.",
            figures: [
                { name: "Cyrus the Younger", faction: "persia" },
                { name: "Lysander", faction: "sparta" }
            ],
            significance: "Cyrus' decisive support enabled Sparta's final naval buildup."
        },
        {
            id: "alcibiades-returns",
            name: "Alcibiades Returns to Athens",
            date: "407 BC",
            year: -407,
            month: 5,
            phase: 4,
            type: "political",
            coords: [37.9838, 23.7275],
            location: "Athens",
            modernLocation: "Athens, Greece",
            faction: "athens",
            outcome: "Triumphant return; given supreme command",
            description: "After years of exile and defection, Alcibiades returned triumphantly to Athens. He was given command of Athenian forces.",
            figures: [
                { name: "Alcibiades", faction: "athens" }
            ],
            significance: "His return seemed to herald Athenian revival, but it would not last."
        },
        {
            id: "battle-notium",
            name: "Battle of Notium",
            date: "406 BC",
            year: -406,
            month: 3,
            phase: 4,
            type: "battle",
            coords: [38.0333, 26.8833],
            location: "Notium",
            modernLocation: "Near Ephesus, Turkey",
            faction: "sparta",
            outcome: "Athenian defeat; Alcibiades loses command",
            description: "While Alcibiades was away, his subordinate Antiochus engaged Lysander against orders and lost. Alcibiades was blamed and went into permanent exile.",
            figures: [
                { name: "Alcibiades", faction: "athens" },
                { name: "Lysander", faction: "sparta" }
            ],
            significance: "Alcibiades' final removal deprived Athens of its most capable commander."
        },
        {
            id: "battle-arginusae",
            name: "Battle of Arginusae",
            date: "406 BC",
            year: -406,
            month: 8,
            phase: 4,
            type: "battle",
            coords: [39.0333, 26.3000],
            location: "Arginusae Islands",
            modernLocation: "Near Lesbos, Greece",
            faction: "athens",
            outcome: "Athenian victory, but generals executed for failing to rescue survivors",
            description: "Athens won a major naval victory but executed six of its victorious generals for failing to rescue drowning sailors during a storm. This self-inflicted wound crippled Athenian leadership.",
            figures: [],
            significance: "The execution of competent commanders left Athens fatally weakened."
        },
        {
            id: "battle-aegospotami",
            name: "Battle of Aegospotami",
            date: "405 BC",
            year: -405,
            month: 8,
            phase: 4,
            type: "battle",
            coords: [40.3833, 26.7000],
            location: "Aegospotami",
            modernLocation: "Dardanelles, Turkey",
            faction: "sparta",
            outcome: "Lysander destroys entire Athenian fleet (168 ships)",
            description: "Lysander caught the Athenian fleet beached and unready, destroying 168 ships in a surprise attack. Athens' naval power was annihilated in a single day.",
            figures: [
                { name: "Lysander", faction: "sparta" }
            ],
            significance: "The battle ended Athenian naval supremacy and made surrender inevitable."
        },
        {
            id: "siege-athens",
            name: "Siege of Athens",
            date: "405-404 BC",
            year: -404,
            month: 1,
            phase: 4,
            type: "siege",
            coords: [37.9838, 23.7275],
            location: "Athens",
            modernLocation: "Athens, Greece",
            faction: "sparta",
            outcome: "Athens blockaded by land and sea; famine sets in",
            description: "With its fleet destroyed and grain supply cut off, Athens was besieged by Lysander's navy and Spartan land forces. Starvation forced surrender.",
            figures: [
                { name: "Lysander", faction: "sparta" },
                { name: "Agis II", faction: "sparta" }
            ],
            significance: "The final phase of the war as Athens' population starved."
        },
        {
            id: "athens-surrenders",
            name: "Athens Surrenders",
            date: "April 25, 404 BC",
            year: -404,
            month: 4,
            phase: 4,
            type: "political",
            coords: [37.9838, 23.7275],
            location: "Athens",
            modernLocation: "Athens, Greece",
            faction: "sparta",
            outcome: "End of the Peloponnesian War; Athens defeated",
            description: "Athens surrendered unconditionally. Terms: Long Walls demolished, fleet reduced to 12 ships, Delian League dissolved, oligarchic government (the Thirty Tyrants) installed.",
            figures: [
                { name: "Lysander", faction: "sparta" }
            ],
            significance: "The end of Athenian imperial power and the golden age of classical Athens."
        }
    ],

    // ============================================
    // Military Routes & Expeditions
    // ============================================
    routes: [
        {
            id: "sicilian-expedition-outbound",
            name: "Sicilian Expedition (415 BC)",
            year: -415,
            phase: 3,
            type: "naval",
            faction: "athens",
            description: "The Athenian fleet sailed from Piraeus to Corcyra, then across to Italy and down to Syracuse.",
            waypoints: [
                { coords: [37.9475, 23.6413], name: "Piraeus", type: "start" },
                { coords: [37.7833, 23.4500], name: "Aegina" },
                { coords: [36.8000, 22.5667], name: "Cape Malea" },
                { coords: [39.6200, 19.9200], name: "Corcyra (Corfu)", type: "stop" },
                { coords: [39.0667, 17.1167], name: "Croton (Italy)" },
                { coords: [38.1833, 15.5500], name: "Rhegium", type: "stop" },
                { coords: [37.5000, 15.0833], name: "Catana", type: "stop" },
                { coords: [37.0755, 15.2866], name: "Syracuse", type: "end" }
            ]
        },
        {
            id: "brasidas-march",
            name: "Brasidas' March to Thrace (424 BC)",
            year: -424,
            phase: 1,
            type: "land",
            faction: "sparta",
            description: "Brasidas led 1,700 troops overland through Thessaly to capture Amphipolis and other Athenian allies in Thrace.",
            waypoints: [
                { coords: [37.0755, 22.4303], name: "Sparta", type: "start" },
                { coords: [37.9060, 22.8800], name: "Corinth" },
                { coords: [38.9000, 22.4333], name: "Lamia" },
                { coords: [39.6500, 22.4167], name: "Larissa" },
                { coords: [40.5167, 22.9667], name: "Thessaloniki region" },
                { coords: [40.8167, 23.8500], name: "Amphipolis", type: "end" }
            ]
        },
        {
            id: "gylippus-voyage",
            name: "Gylippus Sails to Syracuse (414 BC)",
            year: -414,
            phase: 3,
            type: "naval",
            faction: "sparta",
            description: "Gylippus sailed from Corinth to relieve Syracuse, arriving with a small force that would turn the tide.",
            waypoints: [
                { coords: [37.9060, 22.8800], name: "Corinth", type: "start" },
                { coords: [37.9333, 22.9500], name: "Lechaeum" },
                { coords: [38.4667, 20.5000], name: "Leucas" },
                { coords: [38.5500, 16.2667], name: "Locri (Italy)" },
                { coords: [38.2000, 15.6333], name: "Messana", type: "stop" },
                { coords: [38.0500, 14.0167], name: "Himera" },
                { coords: [37.0755, 15.2866], name: "Syracuse", type: "end" }
            ]
        },
        {
            id: "lysander-aegean",
            name: "Lysander's Aegean Campaign (405 BC)",
            year: -405,
            phase: 4,
            type: "naval",
            faction: "sparta",
            description: "Lysander swept through the Aegean, capturing Athenian-held cities before the decisive battle at Aegospotami.",
            waypoints: [
                { coords: [37.7333, 26.8500], name: "Ephesus", type: "start" },
                { coords: [38.3667, 26.1333], name: "Chios" },
                { coords: [39.1072, 26.5549], name: "Mytilene" },
                { coords: [40.1500, 26.4000], name: "Lampsacus", type: "stop" },
                { coords: [40.3833, 26.7000], name: "Aegospotami", type: "end" }
            ]
        },
        {
            id: "athenian-retreat-sicily",
            name: "Athenian Retreat from Syracuse (413 BC)",
            year: -413,
            phase: 3,
            type: "land",
            faction: "athens",
            description: "The desperate overland retreat of the Athenian army, ending in massacre at the Assinarus River.",
            waypoints: [
                { coords: [37.0755, 15.2866], name: "Syracuse (Great Harbor)", type: "start" },
                { coords: [37.1000, 15.1500], name: "Epipolae" },
                { coords: [37.0833, 15.0500], name: "Inland route" },
                { coords: [37.0600, 15.2900], name: "Assinarus River", type: "end" }
            ]
        },
        {
            id: "spartan-invasion-route",
            name: "Annual Spartan Invasions of Attica",
            year: -431,
            phase: 1,
            type: "land",
            faction: "sparta",
            description: "The standard route for Peloponnesian League armies invading Attica through the Isthmus.",
            waypoints: [
                { coords: [37.0755, 22.4303], name: "Sparta", type: "start" },
                { coords: [37.6167, 22.4000], name: "Mantinea" },
                { coords: [37.9060, 22.8800], name: "Corinth", type: "stop" },
                { coords: [37.9667, 23.0333], name: "Megara" },
                { coords: [38.1000, 23.5500], name: "Eleusis" },
                { coords: [38.0500, 23.8000], name: "Attica", type: "end" }
            ]
        }
    ],

    // ============================================
    // Alliance Territories (Approximate Boundaries)
    // ============================================
    alliances: {
        delianLeague: {
            name: "Delian League (Athenian Empire)",
            faction: "athens",
            description: "Naval empire built on tribute from Aegean islands and Ionian coast cities",
            color: "#1e88e5",
            // Approximate polygon covering Athenian sphere of influence
            territories: [
                {
                    name: "Attica & Euboea",
                    type: "core",
                    polygon: [
                        [38.5000, 23.0000],
                        [38.5000, 24.6000],
                        [37.6000, 24.6000],
                        [37.6000, 23.0000]
                    ]
                },
                {
                    name: "Cyclades Islands",
                    type: "tributary",
                    polygon: [
                        [37.8000, 24.4000],
                        [37.8000, 25.8000],
                        [36.4000, 25.8000],
                        [36.4000, 24.4000]
                    ]
                },
                {
                    name: "Northern Aegean",
                    type: "tributary",
                    polygon: [
                        [40.9000, 23.5000],
                        [40.9000, 26.0000],
                        [39.5000, 26.0000],
                        [39.5000, 23.5000]
                    ]
                },
                {
                    name: "Eastern Aegean & Ionia",
                    type: "tributary",
                    polygon: [
                        [39.5000, 26.0000],
                        [39.5000, 27.5000],
                        [37.0000, 27.5000],
                        [37.0000, 26.0000]
                    ]
                }
            ],
            keyMembers: [
                { name: "Athens", coords: [37.9838, 23.7275], role: "hegemon" },
                { name: "Naxos", coords: [37.1000, 25.3833], role: "member" },
                { name: "Samos", coords: [37.7500, 26.9833], role: "member" },
                { name: "Lesbos", coords: [39.1667, 26.3333], role: "member" },
                { name: "Chios", coords: [38.3667, 26.1333], role: "member" },
                { name: "Thasos", coords: [40.7833, 24.7167], role: "member" },
                { name: "Byzantium", coords: [41.0082, 28.9784], role: "member" }
            ]
        },
        peloponnesianLeague: {
            name: "Peloponnesian League",
            faction: "sparta",
            description: "Land-based alliance of oligarchies led by Sparta",
            color: "#c62828",
            territories: [
                {
                    name: "Laconia (Sparta)",
                    type: "core",
                    polygon: [
                        [37.4000, 22.0000],
                        [37.4000, 23.0000],
                        [36.4000, 23.0000],
                        [36.4000, 22.0000]
                    ]
                },
                {
                    name: "Peloponnese",
                    type: "allied",
                    polygon: [
                        [38.0000, 21.0000],
                        [38.0000, 23.0000],
                        [36.4000, 23.0000],
                        [36.4000, 21.0000]
                    ]
                },
                {
                    name: "Boeotia (Thebes)",
                    type: "allied",
                    polygon: [
                        [38.6000, 22.8000],
                        [38.6000, 23.8000],
                        [38.1000, 23.8000],
                        [38.1000, 22.8000]
                    ]
                },
                {
                    name: "Megaris & Corinthia",
                    type: "allied",
                    polygon: [
                        [38.1000, 22.7000],
                        [38.1000, 23.2000],
                        [37.8000, 23.2000],
                        [37.8000, 22.7000]
                    ]
                }
            ],
            keyMembers: [
                { name: "Sparta", coords: [37.0755, 22.4303], role: "hegemon" },
                { name: "Corinth", coords: [37.9060, 22.8800], role: "member" },
                { name: "Thebes", coords: [38.3269, 23.3203], role: "member" },
                { name: "Megara", coords: [37.9944, 23.3436], role: "member" },
                { name: "Elis", coords: [37.8833, 21.3833], role: "member" },
                { name: "Syracuse", coords: [37.0755, 15.2866], role: "ally" }
            ]
        },
        persianEmpire: {
            name: "Persian Empire (Achaemenid)",
            faction: "persia",
            description: "The great eastern empire that intervened decisively in the war's final phase",
            color: "#f9a825",
            territories: [
                {
                    name: "Asia Minor (Satrapies)",
                    type: "core",
                    polygon: [
                        [41.0000, 28.0000],
                        [41.0000, 35.0000],
                        [36.0000, 35.0000],
                        [36.0000, 28.0000]
                    ]
                }
            ],
            keyMembers: [
                { name: "Sardis", coords: [38.4880, 28.0400], role: "satrapal capital" },
                { name: "Dascylium", coords: [40.3500, 28.9500], role: "satrapal capital" }
            ]
        }
    },

    // ============================================
    // City name mappings (ancient to modern)
    // ============================================
    placeNames: {
        "athens": { ancient: "Athenai", modern: "Athens", greek: "Ἀθῆναι" },
        "sparta": { ancient: "Sparta / Lacedaemon", modern: "Sparti", greek: "Σπάρτη" },
        "corinth": { ancient: "Korinthos", modern: "Korinthos", greek: "Κόρινθος" },
        "thebes": { ancient: "Thebai", modern: "Thiva", greek: "Θῆβαι" },
        "argos": { ancient: "Argos", modern: "Argos", greek: "Ἄργος" },
        "syracuse": { ancient: "Syrakousai", modern: "Siracusa", greek: "Συράκουσαι" },
        "piraeus": { ancient: "Peiraieus", modern: "Piraeus", greek: "Πειραιεύς" },
        "delphi": { ancient: "Delphoi", modern: "Delphi", greek: "Δελφοί" },
        "olympia": { ancient: "Olympia", modern: "Olympia", greek: "Ὀλυμπία" },
        "samos": { ancient: "Samos", modern: "Samos", greek: "Σάμος" },
        "sardis": { ancient: "Sardeis", modern: "Sart", greek: "Σάρδεις" },
        "plataea": { ancient: "Plataiai", modern: "Plataea ruins", greek: "Πλάταιαι" },
        "pylos": { ancient: "Pylos", modern: "Pylos", greek: "Πύλος" },
        "amphipolis": { ancient: "Amphipolis", modern: "Amfipoli", greek: "Ἀμφίπολις" },
        "mytilene": { ancient: "Mytilene", modern: "Mytilini", greek: "Μυτιλήνη" },
        "cyzicus": { ancient: "Kyzikos", modern: "Erdek", greek: "Κύζικος" },
        "aegospotami": { ancient: "Aigospotamoi", modern: "Dardanelles", greek: "Αἰγὸς ποταμοί" },
        "decelea": { ancient: "Dekeleia", modern: "Tatoi", greek: "Δεκέλεια" },
        "mantinea": { ancient: "Mantineia", modern: "Mantineia ruins", greek: "Μαντίνεια" },
        "melos": { ancient: "Melos", modern: "Milos", greek: "Μῆλος" },
        "naupactus": { ancient: "Naupaktos", modern: "Nafpaktos", greek: "Ναύπακτος" },
        "delium": { ancient: "Delion", modern: "Dilesi", greek: "Δήλιον" },
        "corcyra": { ancient: "Korkyra", modern: "Corfu", greek: "Κέρκυρα" },
        "lesbos": { ancient: "Lesbos", modern: "Lesbos", greek: "Λέσβος" },
        "chios": { ancient: "Chios", modern: "Chios", greek: "Χίος" },
        "ephesus": { ancient: "Ephesos", modern: "Selçuk", greek: "Ἔφεσος" },
        "miletus": { ancient: "Miletos", modern: "Milet", greek: "Μίλητος" },
        "byzantium": { ancient: "Byzantion", modern: "Istanbul", greek: "Βυζάντιον" }
    }
};

// Make the data easier to inspect from the browser console.
if (typeof window !== 'undefined') {
    window.WAR_DATA = WAR_DATA;
}

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WAR_DATA;
}
