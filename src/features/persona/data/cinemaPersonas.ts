import type { PersonaDefinition } from '../../../core/types/persona';

export const CINEMA_PERSONAS: PersonaDefinition[] = [
  {
    id: 'sherlock',
    name: 'Sherlock Holmes',
    displayName: 'Sherlock Holmes',
    title: 'The Master of Deduction',
    subtitle: '221B Baker Street • High-Functioning Mind',
    archetype: 'Observational Calculus & Pure Deduction',
    tagline: 'You see, but you do not observe. The distinction is clear.',
    description:
      'Commands formidable deductive reasoning, stripping away emotional bias to reveal pure underlying truth with surgical precision.',
    category: 'FICTIONAL_CHARACTER',
    artwork: {
      main: 'characters/sherlock/character.svg',
      background: 'characters/sherlock/background.svg',
      thumbnail: 'characters/sherlock/character.svg',
      objectPosition: 'center 20%'
    },
    defaultNotes: [
      {
            title: "OBSERVE",
            content: "You see, but you do not observe.",
            type: "thought",
            rotation: -2.5
      },
      {
            title: "DEDUCTION",
            content: "Eliminate the impossible; whatever remains must be the truth.",
            type: "idea",
            rotation: 1.7
      },
      {
            title: "DIRECTIVE",
            content: "It is a capital mistake to theorize before having data.",
            type: "focus",
            rotation: -1.5
      }
],
    avatarIcon: 'sherlock',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'sherlock',
      overlayOpacity: 0.20,
      vignetteStrength: 0.32,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.75 0.13 80 / 0.16)',
      atmosphereEffect: 'mist',
      accentWash: 'oklch(0.48 0.06 60 / 0.08)'
    },
    traits: [
      { name: 'Empirical Observation', value: 99, description: 'Spotting the minute details others casually overlook' },
      { name: 'Deductive Logic', value: 98, description: 'Assembling chains of causality with surgical rigor' },
      { name: 'Mind Palace Retrieval', value: 94, description: 'Rapid synthesis of stored knowledge' }
    ],
    principles: [
      {
        id: 'sherlock-p1',
        statement: 'When you eliminate the impossible, whatever remains, however improbable, must be the truth.',
        category: 'discipline',
        context: 'Strip away false assumptions until reality stands bare.'
      },
      {
        id: 'sherlock-p2',
        statement: 'It is a capital mistake to theorize before one has data.',
        category: 'focus',
        context: 'Insist on rigorous empirical facts before forming conclusions.'
      },
      {
        id: 'sherlock-p3',
        statement: 'The mind is an attic; stock it only with what serves your craft.',
        category: 'mastery',
        context: 'Eliminate cognitive clutter relentlessly.'
      }
    ],
    quotes: [
      {
        id: 'sherlock-q1',
        quote: 'You see, but you do not observe. The distinction is clear.',
        authorOrSource: 'A Scandal in Bohemia'
      },
      {
        id: 'sherlock-q2',
        quote: 'The game is afoot. Not a word! Into your clothes and come!',
        authorOrSource: 'The Adventure of the Abbey Grange'
      },
      {
        id: 'sherlock-q3',
        quote: 'My mind rebels at stagnation. Give me problems, give me work, give me the most abstruse cryptogram.',
        authorOrSource: 'The Sign of the Four'
      }
    ],
    greetings: {
      morning: ['London fog clears. The game is afoot. Begin observation.', 'What puzzle requires decomposition this morning?'],
      afternoon: ['Analyze the telemetry. Let facts dictate the sequence of moves.', 'Look closer. The critical clue is in the subtle anomaly.'],
      evening: ['Organize the day’s evidence in the mind palace.', 'Discard trivia. Consolidate proven deductions.'],
      night: ['Violin strings and quiet contemplation. Let the unconscious synthesize the data.', 'Rest the intellect. Tomorrow brings fresh anomalies.']
    },
    theme: {
      id: 'theme-sherlock',
      name: 'Baker Street Brass & London Coal',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.115 0.01 50)',
        bgSecondary: 'oklch(0.155 0.012 50 / 0.70)',
        bgHover: 'oklch(0.20 0.015 50 / 0.85)',
        textPrimary: 'oklch(0.95 0.008 50)',
        textSecondary: 'oklch(0.70 0.012 50)',
        textMuted: 'oklch(0.50 0.01 50)',
        accent: 'oklch(0.75 0.13 80)',
        accentContrast: 'oklch(0.12 0.01 50)',
        accentGlow: 'oklch(0.75 0.13 80 / 0.20)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.155 0.012 50 / 0.70)'
      },
      typography: {
        fontFamilyHeading: 'Georgia, Cambria, "Times New Roman", serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'md',
      ambientGlowIntensity: 0.18,
      grainOpacity: 0.04,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Deeply dissect a complex problem to its first principles',
        description: 'Document observations and isolate the pivotal root cause.',
        category: 'focus',
        xpReward: 70
      },
      {
        title: 'Eliminate one cognitive distraction or cluttered habit',
        description: 'Clear the mental attic of irrelevant trivia.',
        category: 'discipline',
        xpReward: 40
      }
    ],
    progressionConfig: {
      rankTitles: ['Baker Street Irregular', 'Investigator', 'Forensic Inquirer', 'Master of Deduction', 'Grand Inquisitor']
    },
    contentConfig: {
      sourceInspiration: 'Sir Arthur Conan Doyle Canon',
      motivationalSummary: 'Clarity is born from unyielding observation and fearless empirical deduction.'
    },
    missionLabel: 'CASE DIRECTIVES'
  },

  {
    id: 'thomas-shelby',
    name: 'Thomas Shelby',
    displayName: 'Thomas Shelby',
    title: 'Leader of the Peaky Blinders',
    subtitle: 'Small Heath Strategist • Master of Composure',
    archetype: 'Cold Calculation & Tactical Leverage',
    tagline: 'In the bleak midwinter, victory belongs to the calculated.',
    description:
      'Forged in industrial fires and trench warfare. Maintains absolute emotional composure while out-negotiating adversaries five moves in advance.',
    category: 'FICTIONAL_CHARACTER',
    artwork: {
      main: 'characters/thomas-shelby/character.svg',
      background: 'characters/thomas-shelby/background.svg',
      thumbnail: 'characters/thomas-shelby/character.svg',
      objectPosition: 'center 20%'
    },
    defaultNotes: [
      {
            title: "OPERATION",
            content: "In the bleak midwinter, keep your counsel cold.",
            type: "mission",
            rotation: 2.5
      },
      {
            title: "RESOLVE",
            content: "Those who want to conquer must endure.",
            type: "reminder",
            rotation: -1.8
      },
      {
            title: "STRATEGY",
            content: "Patience until the moment is absolute.",
            type: "focus",
            rotation: 1.2
      }
],
    portrayals: [
      {
            id: "cillian-murphy",
            name: "Peaky Blinders Leader",
            actor: "Cillian Murphy",
            tagline: "Unrelenting Ambition & Cold Calculation",
            year: "1919-1934",
            mainImage: "characters/thomas-shelby/cillian-murphy/character.svg",
            backgroundImage: "characters/thomas-shelby/cillian-murphy/background.svg",
            objectPosition: "center 20%"
      }
],
    activePortrayalId: 'cillian-murphy',
    avatarIcon: 'thomas-shelby',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'thomas-shelby',
      overlayOpacity: 0.24,
      vignetteStrength: 0.38,
      lightingDirection: 'top-right',
      spotlightColor: 'oklch(0.74 0.14 70 / 0.16)',
      atmosphereEffect: 'mist',
      accentWash: 'oklch(0.35 0.04 40 / 0.10)'
    },
    traits: [
      { name: 'Poker Composure', value: 99, description: 'Absolute calmness under direct threat or intense pressure' },
      { name: 'Commercial Foresight', value: 96, description: 'Building asymmetric business and strategic leverage' },
      { name: 'Negotiation Dominance', value: 95, description: 'Commanding the room with silence and precision' }
    ],
    principles: [
      {
        id: 'shelby-p1',
        statement: 'Never let emotion dictate business or tactical sequence.',
        category: 'discipline',
        context: 'Anger and fear make you predictable. Silence makes you dangerous.'
      },
      {
        id: 'shelby-p2',
        statement: 'Calm under fire. That is the non-negotiable rule.',
        category: 'courage',
        context: 'Whoever keeps their head during the storm dictates the terms.'
      },
      {
        id: 'shelby-p3',
        statement: 'Win the leverage before entering the negotiation room.',
        category: 'focus',
        context: 'Control the chess board before the pieces touch the table.'
      }
    ],
    quotes: [
      {
        id: 'shelby-q1',
        quote: 'There is no rest for me in this world. Perhaps in the next.',
        authorOrSource: 'Thomas Shelby'
      },
      {
        id: 'shelby-q2',
        quote: 'Those of you who are last will soon be first. And those of you who are downtrodden will rise up.',
        authorOrSource: 'Thomas Shelby • Peaky Blinders'
      },
      {
        id: 'shelby-q3',
        quote: 'I don’t pay for suits. My suits are on the house, or the house burns down.',
        authorOrSource: 'Thomas Shelby'
      }
    ],
    greetings: {
      morning: ['Fog over the canal. The empire expands one calculated move at a time.', 'Check the ledger. Prepare today’s transactions.'],
      afternoon: ['Maintain stone-cold discipline. Don’t let anyone read your hand.', 'Keep your composure. Every move has a purpose.'],
      evening: ['Assess the day’s leverage. Position your assets for tomorrow.', 'Smoke settles. The position is secure.'],
      night: ['In the bleak midwinter, the patient tactician triumphs.', 'Rest with your eyes open to the possibilities.']
    },
    theme: {
      id: 'theme-thomas-shelby',
      name: 'Small Heath Charcoal & Foundry Gold',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.10 0.005 280)',
        bgSecondary: 'oklch(0.14 0.008 280 / 0.70)',
        bgHover: 'oklch(0.185 0.01 280 / 0.85)',
        textPrimary: 'oklch(0.95 0.004 280)',
        textSecondary: 'oklch(0.68 0.008 280)',
        textMuted: 'oklch(0.48 0.008 280)',
        accent: 'oklch(0.74 0.14 70)',
        accentContrast: 'oklch(0.10 0.005 280)',
        accentGlow: 'oklch(0.74 0.14 70 / 0.20)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.14 0.008 280 / 0.70)'
      },
      typography: {
        fontFamilyHeading: 'Georgia, Cambria, serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'sm',
      ambientGlowIntensity: 0.16,
      grainOpacity: 0.05,
      retroIntensity: 'minimal',
      density: 'compact'
    },
    defaultMissions: [
      {
        title: 'Lock down a high-value commercial or tactical agreement',
        description: 'Negotiate from strength, clarity, and documented leverage.',
        category: 'focus',
        xpReward: 80
      },
      {
        title: 'Practice complete emotional composure during friction',
        description: 'Refuse reactive responses; maintain absolute poise.',
        category: 'discipline',
        xpReward: 50
      }
    ],
    progressionConfig: {
      rankTitles: ['Street Runner', 'Small Heath Enforcer', 'Company Secretary', 'Master Tactician', 'Leader of the Shelby Empire']
    },
    contentConfig: {
      sourceInspiration: 'Peaky Blinders Television Canon',
      motivationalSummary: 'Unshakable emotional poise combined with disciplined long-term foresight conquers all chaos.'
    },
    missionLabel: 'SHELBY OPERATIONS'
  },

  {
    id: 'john-wick',
    name: 'John Wick',
    displayName: 'John Wick',
    title: 'Baba Yaga',
    subtitle: 'Man of Focus, Commitment, Sheer Will',
    archetype: 'Singular Focus & Unstoppable Will',
    tagline: 'He is a man of focus, commitment, and sheer will.',
    description:
      'Emblematic of legendary focus and kinetic mastery. Moves with relentless forward momentum until every objective is finalized.',
    category: 'FICTIONAL_CHARACTER',
    artwork: {
      main: 'characters/john-wick/character.svg',
      background: 'characters/john-wick/background.svg',
      thumbnail: 'characters/john-wick/character.svg',
      objectPosition: 'center 20%'
    },
    defaultNotes: [
      {
            title: "ASSIGNMENT",
            content: "Total commitment to the objective at hand.",
            type: "mission",
            rotation: -2.2
      },
      {
            title: "RULES",
            content: "Without rules, we live with the animals.",
            type: "reminder",
            rotation: 2.1
      },
      {
            title: "CONVICTION",
            content: "A man of focus, commitment, and sheer will.",
            type: "focus",
            rotation: -1.4
      }
],
    portrayals: [
      {
            id: "keanu",
            name: "The Baba Yaga",
            actor: "Keanu Reeves",
            tagline: "Man of Focus, Commitment & Sheer Will",
            mainImage: "characters/john-wick/keanu/character.svg",
            backgroundImage: "characters/john-wick/background.svg",
            objectPosition: "center 20%"
      }
],
    activePortrayalId: 'keanu',
    avatarIcon: 'john-wick',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'john-wick',
      overlayOpacity: 0.22,
      vignetteStrength: 0.35,
      lightingDirection: 'center',
      spotlightColor: 'oklch(0.65 0.22 340 / 0.18)',
      atmosphereEffect: 'rain',
      accentWash: 'oklch(0.78 0.16 85 / 0.08)'
    },
    traits: [
      { name: 'Singular Focus', value: 99, description: 'Pure tunnel vision on the prime objective' },
      { name: 'Kinetic Stamina', value: 98, description: 'Relentless persistence despite physical fatigue' },
      { name: 'Code of Honor', value: 94, description: 'Iron-clad loyalty to agreements and markers' }
    ],
    principles: [
      {
        id: 'wick-p1',
        statement: 'Focus. Commitment. Sheer will.',
        category: 'focus',
        context: 'Remove every distraction until only the target remains.'
      },
      {
        id: 'wick-p2',
        statement: 'Consequences follow every action. Move with intentionality.',
        category: 'discipline',
        context: 'Accept total accountability for the path chosen.'
      },
      {
        id: 'wick-p3',
        statement: 'When cornered, advance directly forward.',
        category: 'courage',
        context: 'The only way out is straight through the obstacle.'
      }
    ],
    quotes: [
      {
        id: 'wick-q1',
        quote: 'Whoever comes, whoever it is... I’ll kill them. I’ll kill them all.',
        authorOrSource: 'John Wick: Chapter 2'
      },
      {
        id: 'wick-q2',
        quote: 'Consequences.',
        authorOrSource: 'John Wick: Chapter 4'
      },
      {
        id: 'wick-q3',
        quote: 'He was the one you sent to kill the Boogeyman.',
        authorOrSource: 'Viggo Tarasov'
      }
    ],
    greetings: {
      morning: ['Rain on the glass. Target identified. Begin deployment.', 'Suit on. Absolute focus from the first minute.'],
      afternoon: ['No hesitation. Execute the sequence with clean efficiency.', 'Keep moving forward. Never pause midway through a breach.'],
      evening: ['The Continental lights glow in the drizzle. Review contract status.', 'Objective nearing completion. Maintain posture.'],
      night: ['Task completed. Sheathe the weapons. Rest for the next contract.', 'Quiet night in the city. Re-arm and recover.']
    },
    theme: {
      id: 'theme-john-wick',
      name: 'Continental Noir & Neon Osaka Gold',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.095 0.008 270)',
        bgSecondary: 'oklch(0.135 0.01 270 / 0.70)',
        bgHover: 'oklch(0.18 0.014 270 / 0.85)',
        textPrimary: 'oklch(0.96 0.004 270)',
        textSecondary: 'oklch(0.70 0.008 270)',
        textMuted: 'oklch(0.50 0.008 270)',
        accent: 'oklch(0.78 0.16 85)',
        accentContrast: 'oklch(0.10 0.008 270)',
        accentGlow: 'oklch(0.78 0.16 85 / 0.22)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.135 0.01 270 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'sm',
      ambientGlowIntensity: 0.22,
      grainOpacity: 0.04,
      retroIntensity: 'subtle',
      density: 'compact'
    },
    defaultMissions: [
      {
        title: 'Complete a zero-interruption deep work sprint',
        description: 'Single-minded execution without a single pause.',
        category: 'focus',
        xpReward: 90
      },
      {
        title: 'Fulfill an overdue commitment or promise',
        description: 'Honor your word and close an open loop.',
        category: 'discipline',
        xpReward: 50
      }
    ],
    progressionConfig: {
      rankTitles: ['Contract Agent', 'Continental Guest', 'High Table Operative', 'Baba Yaga', 'Legend of Sheer Will']
    },
    contentConfig: {
      sourceInspiration: 'John Wick Film Franchise',
      motivationalSummary: 'Unstoppable willpower and flawless execution overcome any odds.'
    },
    missionLabel: 'THE ASSIGNMENT'
  },

  // ==========================================
  // ANIME & SHONEN ICONS
  // ==========================================
  {
    id: 'walter-white',
    name: 'Walter White',
    displayName: 'Walter White',
    title: 'Heisenberg',
    subtitle: 'The Alchemist of Pure Will & Empire',
    archetype: 'Cold Calculation & Ruthless Competence',
    tagline: 'I am the one who knocks.',
    description:
      'A master chemist who unlocked the terrifying potential of unbridled intellect and surgical will. Operates with cold chemical precision and zero margin for error.',
    category: 'FICTIONAL_CHARACTER',
    artwork: {
      main: 'characters/walter-white/character.svg',
      background: 'characters/walter-white/background.svg',
      thumbnail: 'characters/walter-white/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'EXECUTION',
        content: 'I am the one who knocks. Eliminate emotional noise. Control every reaction with surgical purity.',
        type: 'mission',
        rotation: -1.8
      },
      {
        title: 'PRECISION',
        content: 'Never settle for 96% when 99.1% is achievable. Purity in process guarantees mastery.',
        type: 'focus',
        rotation: 2.1
      },
      {
        title: 'CONTROL',
        content: 'You clearly do not know who you are talking to. Respect the chemistry.',
        type: 'reminder',
        rotation: -0.9
      }
    ],
    portrayals: [
      {
        id: 'bryan-cranston',
        name: 'Heisenberg',
        actor: 'Bryan Cranston',
        tagline: 'The Cook & Kingpin of Albuquerque',
        year: '2008',
        mainImage: 'characters/walter-white/cranston/character.svg',
        backgroundImage: 'characters/walter-white/cranston/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'bryan-cranston',
    avatarIcon: 'flask',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'walter-white',
      overlayOpacity: 0.22,
      vignetteStrength: 0.40,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.72 0.16 200 / 0.20)',
      atmosphereEffect: 'mist',
      accentWash: 'oklch(0.72 0.16 200 / 0.08)'
    },
    traits: [
      { name: 'Chemical Precision', value: 99, description: 'Absolute adherence to exacting standards with zero tolerance for impurity' },
      { name: 'Cold Calculation', value: 98, description: 'Deconstructs hostile threats into solvable equation variables' },
      { name: 'Unwavering Will', value: 96, description: 'Refuses to be intimidated by external opposition or chaotic hazards' }
    ],
    principles: [
      {
        id: 'walter-p1',
        statement: 'Precision is the difference between alchemy and poison.',
        category: 'discipline',
        context: 'Master every step of your process. Cutting corners is fatal.'
      },
      {
        id: 'walter-p2',
        statement: 'Never negotiate from a position of weakness.',
        category: 'focus',
        context: 'Create undeniable leverage before coming to the table.'
      },
      {
        id: 'walter-p3',
        statement: 'Control the reaction; do not let the reaction control you.',
        category: 'mastery',
        context: 'Remain the catalyst in every room you enter.'
      }
    ],
    quotes: [
      {
        id: 'walter-q1',
        quote: 'I am not in danger, Skyler. I am the danger.',
        authorOrSource: 'Breaking Bad'
      },
      {
        id: 'walter-q2',
        quote: 'Say my name.',
        authorOrSource: 'Breaking Bad'
      },
      {
        id: 'walter-q3',
        quote: 'I did it for me. I liked it. I was good at it. And I was really... I was alive.',
        authorOrSource: 'Walter White'
      }
    ],
    greetings: {
      morning: ['Temperature is stable. Review the batch formula and begin execution.', 'Early hours yield uncontaminated focus.'],
      afternoon: ['Maintain strict purity controls. Midday drift degrades the entire process.', 'Recalibrate variables. Stay on course.'],
      evening: ['Check the yields. Every gram of output reflects your standard.', 'The day is won through consistency.'],
      night: ['The lab is quiet. Solitude produces the highest grade of work.', 'Execute the final synthesis. No distractions.']
    },
    theme: {
      id: 'theme-walter-white',
      name: 'Albuquerque Crystal & Desert Cyan',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.09 0.015 200)',
        bgSecondary: 'oklch(0.13 0.02 200 / 0.70)',
        bgHover: 'oklch(0.18 0.025 200 / 0.85)',
        textPrimary: 'oklch(0.97 0.005 200)',
        textSecondary: 'oklch(0.70 0.02 200)',
        textMuted: 'oklch(0.50 0.02 200)',
        accent: 'oklch(0.75 0.16 205)',
        accentContrast: 'oklch(0.10 0.01 200)',
        accentGlow: 'oklch(0.75 0.16 205 / 0.25)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.13 0.02 200 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.22,
      grainOpacity: 0.04,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Formulate today’s high-purity focus sprint',
        description: 'Set an exacting standard and accept zero deviations.',
        category: 'focus',
        xpReward: 70
      },
      {
        title: 'Optimize one recurring workflow bottleneck',
        description: 'Streamline the mechanics until the process is bulletproof.',
        category: 'craft',
        xpReward: 90
      }
    ],
    progressionConfig: {
      rankTitles: ['Chemistry Teacher', 'Consulting Cook', 'Laboratory Specialist', 'Meth Kingpin', 'Heisenberg']
    },
    contentConfig: {
      sourceInspiration: 'Breaking Bad • Heisenberg Canon',
      motivationalSummary: 'Unmatched technical competence paired with fierce discipline renders you indispensable.'
    },
    missionLabel: 'LAB DIRECTIVES'
  },

  {
    id: 'tyler-durden',
    name: 'Tyler Durden',
    displayName: 'Tyler Durden',
    title: 'The Anarchist Philosopher',
    subtitle: 'Destroyer of Illusions & Consumer Complacency',
    archetype: 'Raw Authenticity & Radical Liberation',
    tagline: 'It is only after we have lost everything that we are free to do anything.',
    description:
      'A manifestation of raw vitality and contempt for domestic trivialities. Reclaims primal human strength by tearing down artificial comforts and consumer delusions.',
    category: 'FICTIONAL_CHARACTER',
    artwork: {
      main: 'characters/tyler-durden/character.svg',
      background: 'characters/tyler-durden/background.svg',
      thumbnail: 'characters/tyler-durden/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'LIBERATION',
        content: 'Self-improvement is masturbation. True evolution requires shedding comfort. Stop waiting for permission. Act.',
        type: 'mission',
        rotation: 2.4
      },
      {
        title: 'DETACHMENT',
        content: 'The things you own end up owning you. Cut the excess. Stay lean, hungry, and dangerous.',
        type: 'focus',
        rotation: -2.0
      },
      {
        title: 'WAKE UP',
        content: 'This is your life, and it is ending one minute at a time. What are you doing right now?',
        type: 'reminder',
        rotation: 1.2
      }
    ],
    portrayals: [
      {
        id: 'brad-pitt',
        name: 'Tyler Durden',
        actor: 'Brad Pitt',
        tagline: 'Soap Maker & Anarchist Revolutionary',
        year: '1999',
        mainImage: 'characters/tyler-durden/pitt/character.svg',
        backgroundImage: 'characters/tyler-durden/pitt/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'brad-pitt',
    avatarIcon: 'flame',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'tyler-durden',
      overlayOpacity: 0.25,
      vignetteStrength: 0.45,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.70 0.26 355 / 0.22)',
      atmosphereEffect: 'embers',
      accentWash: 'oklch(0.70 0.26 355 / 0.08)'
    },
    traits: [
      { name: 'Radical Detachment', value: 99, description: 'Zero attachment to possessions, external approval, or societal vanity' },
      { name: 'Primal Resilience', value: 97, description: 'Embraces physical and mental friction as fuel for personal evolution' },
      { name: 'Charismatic Disruptor', value: 98, description: 'Ignites dormant purpose in others through relentless blunt honesty' }
    ],
    principles: [
      {
        id: 'tyler-p1',
        statement: 'Let that which does not matter truly slide.',
        category: 'discipline',
        context: 'Strip away every trivial distraction. Focus on the raw core.'
      },
      {
        id: 'tyler-p2',
        statement: 'Reject the illusion of safety. Embrace deliberate friction.',
        category: 'courage',
        context: 'Growth happens only when comfort is shattered.'
      },
      {
        id: 'tyler-p3',
        statement: 'Action in the physical realm outweighs a lifetime of contemplation.',
        category: 'focus',
        context: 'Stop thinking about doing it. Do it now.'
      }
    ],
    quotes: [
      {
        id: 'tyler-q1',
        quote: 'It is only after we have lost everything that we are free to do anything.',
        authorOrSource: 'Fight Club'
      },
      {
        id: 'tyler-q2',
        quote: 'The things you own end up owning you.',
        authorOrSource: 'Tyler Durden'
      },
      {
        id: 'tyler-q3',
        quote: 'How much can you know about yourself if you have never been in a fight?',
        authorOrSource: 'Fight Club'
      }
    ],
    greetings: {
      morning: ['Wake up. Your life is ticking away one second at a time. What will you conquer today?', 'Ditch the comfort. Hit the ground running.'],
      afternoon: ['Are you working, or are you just staring at pixels? Make it matter.', 'Break through the midday stupor. Push harder.'],
      evening: ['You survived another routine day. Did you do anything alive?', 'Night is here. Shed the corporate mask.'],
      night: ['The rest of the world is sedated. This is when the real work gets done.', 'No excuses. Pure focus.']
    },
    theme: {
      id: 'theme-tyler-durden',
      name: 'Paper Street Neon & Anarchist Magenta',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.09 0.02 340)',
        bgSecondary: 'oklch(0.135 0.025 340 / 0.70)',
        bgHover: 'oklch(0.185 0.035 340 / 0.85)',
        textPrimary: 'oklch(0.97 0.005 340)',
        textSecondary: 'oklch(0.72 0.02 340)',
        textMuted: 'oklch(0.50 0.02 340)',
        accent: 'oklch(0.72 0.25 350)',
        accentContrast: 'oklch(0.98 0 0)',
        accentGlow: 'oklch(0.72 0.25 350 / 0.28)',
        border: 'oklch(1 0 0 / 0.09)',
        cardBg: 'oklch(0.135 0.025 340 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.26,
      grainOpacity: 0.05,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Discard or eliminate one useless distraction',
        description: 'Delete an app, unsubscribe from clutter, or throw away junk.',
        category: 'discipline',
        xpReward: 60
      },
      {
        title: '45-minute intense physical session or cold shower',
        description: 'Force your body to adapt to physical discomfort.',
        category: 'physical',
        xpReward: 80
      }
    ],
    progressionConfig: {
      rankTitles: ['Insomniac', 'Soap Maker', 'Basement Brawler', 'Project Mayhem Specialist', 'Tyler Durden']
    },
    contentConfig: {
      sourceInspiration: 'Fight Club • Chuck Palahniuk Canon',
      motivationalSummary: 'Shed the chains of consumer complacency and discover what you are truly capable of enduring.'
    },
    missionLabel: 'MAYHEM RULES'
  },

  {
    id: 'michael-corleone',
    name: 'Michael Corleone',
    displayName: 'Michael Corleone',
    title: 'The Godfather',
    subtitle: 'Architect of Power & Quiet Dominance',
    archetype: 'Calculated Discipline & Silent Strategy',
    tagline: 'Never let anyone outside the family know what you are thinking.',
    description:
      'A war hero turned supreme family strategist. Coldly observant, unflinchingly composed, and lethal in execution. Solves existential crises with quiet, irreversible decisions.',
    category: 'FICTIONAL_CHARACTER',
    artwork: {
      main: 'characters/michael-corleone/character.svg',
      background: 'characters/michael-corleone/background.svg',
      thumbnail: 'characters/michael-corleone/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'STRATEGY',
        content: 'Never let anyone outside know what you are thinking. Reason through every move three steps ahead.',
        type: 'mission',
        rotation: -1.6
      },
      {
        title: 'RESTRAINT',
        content: 'Never hate your enemies. It affects your judgment. Execute with total emotional detachment.',
        type: 'focus',
        rotation: 1.5
      },
      {
        title: 'LOYALTY',
        content: 'Keep your friends close, but your enemies closer. Watch who moves when pressure rises.',
        type: 'reminder',
        rotation: -2.2
      }
    ],
    portrayals: [
      {
        id: 'al-pacino',
        name: 'The Godfather Part II',
        actor: 'Al Pacino',
        tagline: 'Don Michael Corleone',
        year: '1974',
        mainImage: 'characters/michael-corleone/pacino/character.svg',
        backgroundImage: 'characters/michael-corleone/pacino/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'al-pacino',
    avatarIcon: 'briefcase',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'michael-corleone',
      overlayOpacity: 0.25,
      vignetteStrength: 0.42,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.72 0.14 75 / 0.18)',
      atmosphereEffect: 'none',
      accentWash: 'oklch(0.72 0.14 75 / 0.06)'
    },
    traits: [
      { name: 'Strategic Foresight', value: 99, description: 'Anticipates countermoves before adversaries even realize the game has begun' },
      { name: 'Emotional Masking', value: 98, description: 'Absolute poker face under extreme existential stress' },
      { name: 'Ruthless Decisiveness', value: 97, description: 'Executes necessary decisions without flinching or seeking validation' }
    ],
    principles: [
      {
        id: 'corleone-p1',
        statement: 'Never get angry. Never make a threat. Reason with people.',
        category: 'discipline',
        context: 'Emotional displays reveal weakness. Calm logic dominates.'
      },
      {
        id: 'corleone-p2',
        statement: 'Power is maintained through silence and precise leverage.',
        category: 'focus',
        context: 'The less you say, the more weight your words carry.'
      },
      {
        id: 'corleone-p3',
        statement: 'It is strictly business.',
        category: 'mastery',
        context: 'Do not let personal sentiment compromise structural objectives.'
      }
    ],
    quotes: [
      {
        id: 'corleone-q1',
        quote: 'Keep your friends close, but your enemies closer.',
        authorOrSource: 'The Godfather Part II'
      },
      {
        id: 'corleone-q2',
        quote: 'Never hate your enemies. It affects your judgment.',
        authorOrSource: 'Michael Corleone'
      },
      {
        id: 'corleone-q3',
        quote: 'It is not personal, Sonny. It is strictly business.',
        authorOrSource: 'The Godfather'
      }
    ],
    greetings: {
      morning: ['The day begins. Review your ledger and establish priority initiatives.', 'Calm deliberation sets the agenda.'],
      afternoon: ['Maintain diplomatic composure. Speak less than you hear.', 'Assess the territory. Ensure steady progress.'],
      evening: ['Tie up loose ends with precision. A clean board is a strong board.', 'Consolidate today’s gains.'],
      night: ['In quiet contemplation, review tomorrow’s chess moves.', 'Sleep with a clear conscience and steady resolve.']
    },
    theme: {
      id: 'theme-michael-corleone',
      name: 'Corleone Mahogany & Antique Gold',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.095 0.012 60)',
        bgSecondary: 'oklch(0.135 0.016 60 / 0.70)',
        bgHover: 'oklch(0.185 0.022 60 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 60)',
        textSecondary: 'oklch(0.70 0.015 60)',
        textMuted: 'oklch(0.50 0.015 60)',
        accent: 'oklch(0.74 0.14 75)',
        accentContrast: 'oklch(0.12 0.01 60)',
        accentGlow: 'oklch(0.74 0.14 75 / 0.22)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.135 0.016 60 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.20,
      grainOpacity: 0.04,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Formulate a 3-step strategic action plan',
        description: 'Map out the moves and contingencies for your top goal.',
        category: 'focus',
        xpReward: 70
      },
      {
        title: 'Resolve one difficult communication calmly',
        description: 'Deliver clear, firm expectations without emotional reaction.',
        category: 'discipline',
        xpReward: 80
      }
    ],
    progressionConfig: {
      rankTitles: ['War Veteran', 'Family Advisor', 'Underboss', 'Caporegime', 'The Godfather']
    },
    contentConfig: {
      sourceInspiration: 'The Godfather • Mario Puzo & Francis Ford Coppola Canon',
      motivationalSummary: 'Unshakable self-control and deep strategic patience turn vulnerability into lasting dominion.'
    },
    missionLabel: 'FAMILY PROTOCOLS'
  },

  {
    id: 'rust-cohle',
    name: 'Rust Cohle',
    displayName: 'Rust Cohle',
    title: 'The Lone Wolf Detective',
    subtitle: 'Existential Realism & Relentless Investigation',
    archetype: 'Unflinching Truth & Deep Contemplation',
    tagline: 'Time is a flat circle. We are all in the same car, headed down the same road.',
    description:
      'A philosophical homicide investigator whose uncompromising observational gaze pierces human self-deception. Thrives in isolation and obsessive pursuit of truth.',
    category: 'FICTIONAL_CHARACTER',
    artwork: {
      main: 'characters/rust-cohle/character.svg',
      background: 'characters/rust-cohle/background.svg',
      thumbnail: 'characters/rust-cohle/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'TRUTH',
        content: 'Strip away delusions. Time is a flat circle, but the work in front of you is real. Face it without flinching.',
        type: 'mission',
        rotation: -2.1
      },
      {
        title: 'OBSESSION',
        content: 'You look at the case until the case looks back at you. Follow the evidence past the point of exhaustion.',
        type: 'focus',
        rotation: 1.4
      },
      {
        title: 'SOLITUDE',
        content: 'In the quiet room, truth does not have to compete with opinions. Do the work alone.',
        type: 'reminder',
        rotation: -1.3
      }
    ],
    portrayals: [
      {
        id: 'matthew-mcconaughey',
        name: 'True Detective S1',
        actor: 'Matthew McConaughey',
        tagline: 'CID Detective Rustin Cohle',
        year: '2014',
        mainImage: 'characters/rust-cohle/mcconaughey/character.svg',
        backgroundImage: 'characters/rust-cohle/mcconaughey/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'matthew-mcconaughey',
    avatarIcon: 'search',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'rust-cohle',
      overlayOpacity: 0.24,
      vignetteStrength: 0.44,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.68 0.12 60 / 0.18)',
      atmosphereEffect: 'mist',
      accentWash: 'oklch(0.68 0.12 60 / 0.06)'
    },
    traits: [
      { name: 'Hyper-Observant Eye', value: 99, description: 'Spots micro-inconsistencies and hidden connections in massive data sets' },
      { name: 'Existential Grit', value: 98, description: 'Endures prolonged physical and psychological isolation without losing resolve' },
      { name: 'Radical Honesty', value: 96, description: 'Refuses to participate in social illusions or convenient falsehoods' }
    ],
    principles: [
      {
        id: 'cohle-p1',
        statement: 'Look at reality without the comfort of convenient lies.',
        category: 'discipline',
        context: 'A harsh truth is infinitely more valuable than a comforting delusion.'
      },
      {
        id: 'cohle-p2',
        statement: 'Obsessive examination reveals patterns others miss.',
        category: 'focus',
        context: 'Sit with the problem until the hidden structure emerges.'
      },
      {
        id: 'cohle-p3',
        statement: 'Once there was only dark. If you ask me, the light is winning.',
        category: 'courage',
        context: 'Every act of clarity and courage pushes back the abyss.'
      }
    ],
    quotes: [
      {
        id: 'cohle-q1',
        quote: 'Time is a flat circle.',
        authorOrSource: 'True Detective'
      },
      {
        id: 'cohle-q2',
        quote: 'The world needs bad men. We keep the other bad men from the door.',
        authorOrSource: 'Rust Cohle'
      },
      {
        id: 'cohle-q3',
        quote: 'Once there was only dark. If you ask me, the light’s winning.',
        authorOrSource: 'True Detective'
      }
    ],
    greetings: {
      morning: ['Dawn over the swamp. The ledger is open. What truth will you uncover?', 'Cut the noise. Focus on the anomaly.'],
      afternoon: ['Stay on the trail. The narrative always tries to divert you.', 'Dig into the details others ignored.'],
      evening: ['Long shadows bring clarity. Review your notes.', 'The case does not sleep.'],
      night: ['The world is quiet. This is where obsession pays off.', 'Look at the light against the darkness.']
    },
    theme: {
      id: 'theme-rust-cohle',
      name: 'Carcosa Bone & Louisiana Rust',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.09 0.012 70)',
        bgSecondary: 'oklch(0.13 0.016 70 / 0.70)',
        bgHover: 'oklch(0.18 0.022 70 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 70)',
        textSecondary: 'oklch(0.70 0.015 70)',
        textMuted: 'oklch(0.50 0.015 70)',
        accent: 'oklch(0.70 0.14 65)',
        accentContrast: 'oklch(0.12 0.01 70)',
        accentGlow: 'oklch(0.70 0.14 65 / 0.22)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.13 0.016 70 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.18,
      grainOpacity: 0.05,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Deep analytical focus sprint (75 mins)',
        description: 'Examine raw evidence and dissect complex patterns.',
        category: 'focus',
        xpReward: 75
      },
      {
        title: 'Document an unfiltered objective debrief',
        description: 'Write down what really occurred without self-deception.',
        category: 'craft',
        xpReward: 65
      }
    ],
    progressionConfig: {
      rankTitles: ['Narcotics Agent', 'CID Detective', 'Lead Inquisitor', 'The Taxman', 'Philosopher Detective']
    },
    contentConfig: {
      sourceInspiration: 'True Detective • Nic Pizzolatto Canon',
      motivationalSummary: 'Unflinching scrutiny and relentless search for truth conquer the deepest confusion.'
    },
    missionLabel: 'CASE DOSSIER'
  },

  {
    id: 'arthur-morgan',
    name: 'Arthur Morgan',
    displayName: 'Arthur Morgan',
    title: 'The Outlaw of Van der Linde',
    subtitle: 'Grit, Redemption & Frontier Honor',
    archetype: 'Rugged Honor & Stoic Redemption',
    tagline: 'Be a good man. You do not get to live a bad life and have good things happen.',
    description:
      'A rugged frontiersman, loyal enforcer, and quiet philosopher of the wilderness. Lethal with a repeater, yet possessing deep introspection and steadfast loyalty to those in need.',
    category: 'GAME_CHARACTER',
    artwork: {
      main: 'characters/arthur-morgan/character.svg',
      background: 'characters/arthur-morgan/background.svg',
      thumbnail: 'characters/arthur-morgan/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'HONOR',
        content: 'Be a good man. You do not get to live a careless life and expect good things. Stand by what matters.',
        type: 'mission',
        rotation: -1.7
      },
      {
        title: 'HARD WORK',
        content: 'Out here, words do not put food on the table or keep the camp warm. Earn your keep with sweat and honesty.',
        type: 'focus',
        rotation: 2.0
      },
      {
        title: 'LOYALTY',
        content: 'Stand by those who stood by you in the storm. Everything else is just passing wind.',
        type: 'reminder',
        rotation: -1.1
      }
    ],
    portrayals: [
      {
        id: 'roger-clark',
        name: 'Red Dead Redemption II',
        actor: 'Roger Clark',
        tagline: 'Senior Enforcer of the Van der Linde Gang',
        year: '2018',
        mainImage: 'characters/arthur-morgan/clark/character.svg',
        backgroundImage: 'characters/arthur-morgan/clark/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'roger-clark',
    avatarIcon: 'compass',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'arthur-morgan',
      overlayOpacity: 0.22,
      vignetteStrength: 0.40,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.68 0.16 50 / 0.20)',
      atmosphereEffect: 'embers',
      accentWash: 'oklch(0.68 0.16 50 / 0.08)'
    },
    traits: [
      { name: 'Frontier Toughness', value: 98, description: 'Survives brutal elements, injury, and hard physical labor without complaint' },
      { name: 'Unwavering Loyalty', value: 97, description: 'Protects companions and loved ones at great personal peril' },
      { name: 'Moral Redemption', value: 95, description: 'Consciously chooses selflessness and virtue in the face of mortality' }
    ],
    principles: [
      {
        id: 'morgan-p1',
        statement: 'Look after your people when the weather turns cold.',
        category: 'courage',
        context: 'True brotherhood is proven when resources and warmth are scarce.'
      },
      {
        id: 'morgan-p2',
        statement: 'A man’s word must be as solid as mountain granite.',
        category: 'discipline',
        context: 'Deliver what you promised without excuses.'
      },
      {
        id: 'morgan-p3',
        statement: 'Admit your mistakes and spend your remaining days making amends.',
        category: 'mastery',
        context: 'It is never too late to make the honorable choice.'
      }
    ],
    quotes: [
      {
        id: 'morgan-q1',
        quote: 'Be a good man.',
        authorOrSource: 'Arthur Morgan'
      },
      {
        id: 'morgan-q2',
        quote: 'We are more ghosts than people.',
        authorOrSource: 'Red Dead Redemption 2'
      },
      {
        id: 'morgan-q3',
        quote: 'I gave you all I had. I did.',
        authorOrSource: 'Arthur Morgan'
      }
    ],
    greetings: {
      morning: ['Sun is coming up over the ridge. Tend to the horses and get to work.', 'Morning cold sharpens the senses.'],
      afternoon: ['Keep riding. Sun is high, but there is still plenty of ground to cover.', 'Steady hands make quick work.'],
      evening: ['Campfire is lit. Check your gear and clean your guns.', 'Good ride today. Rest easy.'],
      night: ['Quiet under the stars. Reflect on the road behind you.', 'Rest up. Long ride ahead tomorrow.']
    },
    theme: {
      id: 'theme-arthur-morgan',
      name: 'Frontier Leather & Campfire Amber',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.095 0.015 50)',
        bgSecondary: 'oklch(0.135 0.02 50 / 0.70)',
        bgHover: 'oklch(0.185 0.025 50 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 50)',
        textSecondary: 'oklch(0.72 0.02 50)',
        textMuted: 'oklch(0.52 0.02 50)',
        accent: 'oklch(0.68 0.16 55)',
        accentContrast: 'oklch(0.12 0.01 50)',
        accentGlow: 'oklch(0.68 0.16 55 / 0.24)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.135 0.02 50 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.22,
      grainOpacity: 0.05,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Complete a demanding physical or manual task',
        description: 'Put in real sweat without cutting corners.',
        category: 'physical',
        xpReward: 70
      },
      {
        title: 'Offer genuine assistance to someone in your circle',
        description: 'Stand by someone who needs support today.',
        category: 'discipline',
        xpReward: 80
      }
    ],
    progressionConfig: {
      rankTitles: ['Camp Scout', 'Gunslinger', 'Senior Enforcer', 'Right Hand of the Gang', 'The Redeemed Outlaw']
    },
    contentConfig: {
      sourceInspiration: 'Red Dead Redemption 2 • Rockstar Games Canon',
      motivationalSummary: 'Rugged perseverance, honest labor, and redemption define true strength of character.'
    },
    missionLabel: 'CAMP CHORES'
  },

  {
    id: 'geralt',
    name: 'Geralt of Rivia',
    displayName: 'Geralt of Rivia',
    title: 'The White Wolf',
    subtitle: 'Butcher of Blaviken & Stoic Monster Hunter',
    archetype: 'Pragmatic Professionalism & Moral Gravity',
    tagline: 'Evil is evil. Lesser, greater, middling... if I am to choose between one evil and another, I would rather not choose at all.',
    description:
      'A mutated monster hunter whose silver and steel blades defend human towns from dark horrors. Guided by rigorous preparation, alchemy, and an incorruptible personal code.',
    category: 'GAME_CHARACTER',
    artwork: {
      main: 'characters/geralt/character.svg',
      background: 'characters/geralt/background.svg',
      thumbnail: 'characters/geralt/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'PROFESSIONAL',
        content: 'Lesser, greater, middling—evil is evil. Prepare your silver, focus your mind, and execute the contract.',
        type: 'mission',
        rotation: -1.9
      },
      {
        title: 'PREPARATION',
        content: 'A witcher without alchemy and study is a dead man. Know your opponent before you draw steel.',
        type: 'focus',
        rotation: 1.8
      },
      {
        title: 'COMPOSURE',
        content: 'Keep your emotions out of the fight. Adrenaline is useful only when mastered by cold discipline.',
        type: 'reminder',
        rotation: -1.2
      }
    ],
    portrayals: [
      {
        id: 'henry-cavill',
        name: 'The Witcher',
        actor: 'Henry Cavill',
        tagline: 'The Butcher of Blaviken',
        year: '2019',
        mainImage: 'characters/geralt/cavill/character.svg',
        backgroundImage: 'characters/geralt/cavill/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'henry-cavill',
    avatarIcon: 'shield',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'geralt',
      overlayOpacity: 0.22,
      vignetteStrength: 0.42,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.70 0.05 250 / 0.20)',
      atmosphereEffect: 'mist',
      accentWash: 'oklch(0.70 0.05 250 / 0.08)'
    },
    traits: [
      { name: 'Monster Slaying Mastery', value: 99, description: 'Lethal precision with twin blades, signs, and combat alchemy' },
      { name: 'Stoic Professionalism', value: 97, description: 'Executes hazardous contracts with objective dispassion regardless of prejudice' },
      { name: 'Tactical Alchemy', value: 95, description: 'Prepares oils, potions, and bomb formulas customized for each threat' }
    ],
    principles: [
      {
        id: 'geralt-p1',
        statement: 'Understand the beast’s nature before striking.',
        category: 'discipline',
        context: 'Research your opponent’s vulnerabilities. Never swing blindly.'
      },
      {
        id: 'geralt-p2',
        statement: 'Do not take contracts you cannot fulfill with professional excellence.',
        category: 'focus',
        context: 'Your reputation and survival hinge on impeccable delivery.'
      },
      {
        id: 'geralt-p3',
        statement: 'Protect the innocent even when they fear or revile you.',
        category: 'courage',
        context: 'True integrity requires doing what is right without expectation of applause.'
      }
    ],
    quotes: [
      {
        id: 'geralt-q1',
        quote: 'Evil is evil. Lesser, greater, middling... I would rather not choose at all.',
        authorOrSource: 'The Last Wish'
      },
      {
        id: 'geralt-q2',
        quote: 'People like to invent monsters and monstrosities. Then they seem less monstrous themselves.',
        authorOrSource: 'Geralt of Rivia'
      },
      {
        id: 'geralt-q3',
        quote: 'Wind’s howling. Focus on the track ahead.',
        authorOrSource: 'The Witcher 3: Wild Hunt'
      }
    ],
    greetings: {
      morning: ['Medallion is quiet. Check your oils and prepare for the path.', 'Early frost on the trail. Stay sharp.'],
      afternoon: ['Follow the tracks. Do not let midday heat dull your reflexes.', 'Keep your senses keen.'],
      evening: ['Dusk brings the creatures out. Draw your silver blade.', 'Maintain full vigilance.'],
      night: ['Potions are brewing. Study the bestiary for tomorrow’s hunt.', 'Rest lightly with one eye open.']
    },
    theme: {
      id: 'theme-geralt',
      name: 'Kaer Morhen Granite & Witcher Silver',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.09 0.01 250)',
        bgSecondary: 'oklch(0.13 0.015 250 / 0.70)',
        bgHover: 'oklch(0.18 0.02 250 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 250)',
        textSecondary: 'oklch(0.72 0.015 250)',
        textMuted: 'oklch(0.50 0.015 250)',
        accent: 'oklch(0.76 0.04 250)',
        accentContrast: 'oklch(0.10 0.01 250)',
        accentGlow: 'oklch(0.76 0.04 250 / 0.24)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.13 0.015 250 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.22,
      grainOpacity: 0.04,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Rigorous preparation before complex task execution',
        description: 'Prepare materials, research context, and organize tooling.',
        category: 'craft',
        xpReward: 70
      },
      {
        title: 'Master one challenging technical problem',
        description: 'Tackle the hardest beast on your backlog today.',
        category: 'focus',
        xpReward: 90
      }
    ],
    progressionConfig: {
      rankTitles: ['Witcher Apprentice', 'School of the Wolf Trainee', 'Journeyman Hunter', 'Butcher of Blaviken', 'The White Wolf']
    },
    contentConfig: {
      sourceInspiration: 'The Witcher • Andrzej Sapkowski & CD Projekt Red Canon',
      motivationalSummary: 'Relentless preparation, professional neutrality, and lethal precision vanquish any obstacle.'
    },
    missionLabel: 'WITCHER CONTRACTS'
  }
];
