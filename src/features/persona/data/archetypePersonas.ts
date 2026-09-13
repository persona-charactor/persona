import type { PersonaDefinition } from '../../../core/types/persona';

export const ARCHETYPE_PERSONAS: PersonaDefinition[] = [
  {
    id: 'vigilante',
    name: 'The Vigilante',
    displayName: 'The Vigilante',
    title: 'The Nocturnal Sentinel',
    subtitle: 'Tactical Precision & Ruthless Focus',
    archetype: 'Tactical Nocturnal Focus',
    tagline: 'Discipline forged in the dark. Relentless preparation.',
    description:
      'Engineered for intense, focused deep work and unwavering accountability. Operates with tactical precision and zero tolerance for distraction.',
    category: 'ORIGINAL_ARCHETYPE',
    artwork: {
      main: 'characters/vigilante/character.svg',
      background: 'characters/vigilante/background.svg',
      thumbnail: 'characters/vigilante/character.svg',
      objectPosition: 'center 20%'
    },
    defaultNotes: [
      {
            title: "RECON",
            content: "Map all unknown variables before deployment.",
            type: "focus",
            rotation: -2.2
      },
      {
            title: "TACTICS",
            content: "Silence and swiftness conquer brute force.",
            type: "reminder",
            rotation: 1.9
      },
      {
            title: "DIRECTIVE",
            content: "Own the night sector.",
            type: "mission",
            rotation: -1.3
      }
],
    avatarIcon: 'vigilante',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'vigilante',
      overlayOpacity: 0.20,
      vignetteStrength: 0.35,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.75 0.16 65 / 0.18)',
      atmosphereEffect: 'rain',
      accentWash: 'oklch(0.75 0.16 65 / 0.06)'
    },
    traits: [
      { name: 'Preparation', value: 95, description: 'Every outcome anticipated and planned' },
      { name: 'Tactical Discipline', value: 90, description: 'Direct execution without hesitation' },
      { name: 'Nocturnal Focus', value: 85, description: 'Sustained cognitive stamina in solitude' }
    ],
    principles: [
      {
        id: 'vigilante-p1',
        statement: 'Order demands relentless preparation.',
        category: 'discipline',
        context: 'Plan the mission before chaos arrives.'
      },
      {
        id: 'vigilante-p2',
        statement: 'The directive comes before comfort.',
        category: 'focus',
        context: 'Action over momentary impulse.'
      },
      {
        id: 'vigilante-p3',
        statement: 'Master fear through deliberate action.',
        category: 'courage',
        context: 'Hesitation is the enemy of execution.'
      }
    ],
    quotes: [
      {
        id: 'vigilante-q1',
        quote: 'It is not what we think or promise that defines us, but what we execute.',
        authorOrSource: 'Tactical Directive'
      },
      {
        id: 'vigilante-q2',
        quote: 'Preparation turns overwhelming chaos into mechanical precision.',
        authorOrSource: 'The Command Handbook'
      }
    ],
    greetings: {
      morning: ['Dawn breaks. Assess directives and begin deployment.', 'Early recon yields the highest leverage.'],
      afternoon: ['Maintain sector discipline. The day is half won.', 'Refocus telemetry. Avoid midday drift.'],
      evening: ['Shadows lengthen. Execute your prime objective.', 'Nocturnal hours reward the disciplined.'],
      night: ['The world sleeps. This is when empires are built.', 'Maintain tactical focus into the late hours.']
    },
    theme: {
      id: 'theme-vigilante',
      name: 'Tactical Obsidian & Amber',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.105 0.012 260)',
        bgSecondary: 'oklch(0.145 0.015 260 / 0.65)',
        bgHover: 'oklch(0.19 0.018 260 / 0.80)',
        textPrimary: 'oklch(0.96 0.005 260)',
        textSecondary: 'oklch(0.68 0.015 260)',
        textMuted: 'oklch(0.48 0.015 260)',
        accent: 'oklch(0.75 0.16 65)',
        accentContrast: 'oklch(0.12 0.01 260)',
        accentGlow: 'oklch(0.75 0.16 65 / 0.22)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.145 0.015 260 / 0.65)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.2,
      grainOpacity: 0.04,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Define your prime objective for today',
        description: 'Establish the single imperative that moves the needle.',
        category: 'focus',
        xpReward: 50
      },
      {
        title: 'Complete a 90-minute uninterrupted deep work sprint',
        description: 'Zero notifications, zero tab switching, pure tactical execution.',
        category: 'discipline',
        xpReward: 100
      }
    ],
    progressionConfig: {
      rankTitles: ['Novice Shadow', 'Street Scout', 'Urban Sentinel', 'Dark Guardian', 'Master Tactician']
    },
    contentConfig: {
      sourceInspiration: 'Tactical Vigilante Archetype',
      motivationalSummary: 'Relentless preparation converts vulnerability into decisive victory.'
    },
    missionLabel: 'MISSION DIRECTIVES'
  },

  {
    id: 'stoic',
    name: 'The Stoic',
    displayName: 'The Stoic',
    title: 'Master of Equanimity',
    subtitle: 'Marcus Aurelius & Classical Roman Wisdom',
    archetype: 'Clarity & Emotional Equanimity',
    tagline: 'Master the internal. Dismiss what is beyond control.',
    description:
      'Inspired by classical Roman philosophy. Anchors your focus on personal agency, deliberate contemplation, and emotional resilience.',
    category: 'ORIGINAL_ARCHETYPE',
    artwork: {
      main: 'characters/stoic/character.svg',
      background: 'characters/stoic/background.svg',
      thumbnail: 'characters/stoic/character.svg',
      objectPosition: 'center 20%'
    },
    defaultNotes: [
      {
            title: "CONTROL",
            content: "Focus strictly on what is within your power.",
            type: "reminder",
            rotation: -2
      },
      {
            title: "MEDITATION",
            content: "The obstacle is the way.",
            type: "thought",
            rotation: 2
      },
      {
            title: "VIRTUE",
            content: "Waste no more time arguing what a good man should be. Be one.",
            type: "quote",
            rotation: -1.2
      }
],
    avatarIcon: 'stoic',
    backgroundConfig: {
      backgroundType: 'atmospheric_gradient',
      artworkId: 'stoic',
      overlayOpacity: 0.18,
      vignetteStrength: 0.28,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.72 0.12 75 / 0.16)',
      atmosphereEffect: 'mist',
      accentWash: 'oklch(0.72 0.12 75 / 0.06)'
    },
    traits: [
      { name: 'Equanimity', value: 95, description: 'Calmness in the face of external turbulence' },
      { name: 'Rational Clarity', value: 90, description: 'Cutting through emotional fog to truth' },
      { name: 'Self-Mastery', value: 85, description: 'Complete ownership of personal reactions' }
    ],
    principles: [
      {
        id: 'stoic-p1',
        statement: 'Focus only on what is within your control.',
        category: 'discipline',
        context: 'External events are neutral; your judgment creates the harm.'
      },
      {
        id: 'stoic-p2',
        statement: 'The impediment to action advances action.',
        category: 'courage',
        context: 'What stands in the way becomes the way.'
      },
      {
        id: 'stoic-p3',
        statement: 'Waste no more time arguing what a good person should be. Be one.',
        category: 'mastery',
        context: 'Action surpasses rhetoric.'
      }
    ],
    quotes: [
      {
        id: 'stoic-q1',
        quote: 'You have power over your mind, not outside events. Realize this, and you will find strength.',
        authorOrSource: 'Marcus Aurelius'
      },
      {
        id: 'stoic-q2',
        quote: 'He who fears death will never do anything worthy of a person who is alive.',
        authorOrSource: 'Seneca'
      }
    ],
    greetings: {
      morning: ['A new day presents itself. Greet reality with equanimity.', 'Focus on your duty before the noise begins.'],
      afternoon: ['Stay poised amidst the friction of the day.', 'Is this necessary? Ask yourself continually.'],
      evening: ['Reflect with kindness and rigor on your actions.', 'Peace comes from living in accordance with reason.'],
      night: ['Release the day without regret. Rest in clarity.', 'Tomorrow will arrive in its own time.']
    },
    theme: {
      id: 'theme-stoic',
      name: 'Roman Basalt & Imperial Bronze',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.135 0.01 60)',
        bgSecondary: 'oklch(0.18 0.012 60 / 0.70)',
        bgHover: 'oklch(0.23 0.015 60 / 0.85)',
        textPrimary: 'oklch(0.95 0.008 60)',
        textSecondary: 'oklch(0.70 0.012 60)',
        textMuted: 'oklch(0.50 0.01 60)',
        accent: 'oklch(0.72 0.12 75)',
        accentContrast: 'oklch(0.14 0.01 60)',
        accentGlow: 'oklch(0.72 0.12 75 / 0.18)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.18 0.012 60 / 0.70)'
      },
      typography: {
        fontFamilyHeading: 'Georgia, Cambria, "Times New Roman", serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'md',
      ambientGlowIntensity: 0.15,
      grainOpacity: 0.03,
      retroIntensity: 'minimal',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Perform a morning review of the controllable',
        description: 'Separate what you can influence today from what you cannot.',
        category: 'discipline',
        xpReward: 50
      },
      {
        title: 'Single-task with complete presence for 60 minutes',
        description: 'Refuse divided attention; honor the craft in front of you.',
        category: 'focus',
        xpReward: 75
      }
    ],
    progressionConfig: {
      rankTitles: ['Disciple', 'Practitioner', 'Philosopher', 'Sage', 'Stoic Master']
    },
    contentConfig: {
      sourceInspiration: 'Classical Stoic Tradition',
      motivationalSummary: 'Clarity emerges when external distractions are stripped away.'
    },
    missionLabel: 'DAILY DISCIPLINES'
  },

  {
    id: 'strategist',
    name: 'The Strategist',
    displayName: 'The Strategist',
    title: 'The Grandmaster',
    subtitle: 'Sun Tzu & High-Level Game Theory',
    archetype: 'Systematic Vision & Cold Logic',
    tagline: 'See the entire board. Execute three moves ahead.',
    description:
      'Tailored for analytical thinkers, planners, and leaders. Emphasizes structured long-term foresight, tactical calmness, and asymmetric leverage.',
    category: 'ORIGINAL_ARCHETYPE',
    artwork: {
      main: 'characters/strategist/character.svg',
      background: 'characters/strategist/background.svg',
      thumbnail: 'characters/strategist/character.svg',
      objectPosition: 'center 20%'
    },
    defaultNotes: [
      {
            title: "OBJECTIVE",
            content: "Look three moves ahead of the current tension.",
            type: "focus",
            rotation: 2.3
      },
      {
            title: "PRINCIPIA",
            content: "Do not fight where the enemy expects you.",
            type: "idea",
            rotation: -1.7
      },
      {
            title: "LEVERAGE",
            content: "Position beats exertion.",
            type: "thought",
            rotation: 1.4
      }
],
    avatarIcon: 'strategist',
    backgroundConfig: {
      backgroundType: 'cyber_schematic',
      artworkId: 'strategist',
      overlayOpacity: 0.20,
      vignetteStrength: 0.28,
      lightingDirection: 'radial',
      spotlightColor: 'oklch(0.80 0.14 85 / 0.18)',
      atmosphereEffect: 'scanlines',
      accentWash: 'oklch(0.80 0.14 85 / 0.06)'
    },
    traits: [
      { name: 'Foresight & Calculus', value: 95, description: 'Anticipating cascades and second-order effects' },
      { name: 'Systematic Poise', value: 88, description: 'Objective calculation unclouded by panic' },
      { name: 'Asymmetric Leverage', value: 92, description: 'Finding the small hinge that swings big doors' }
    ],
    principles: [
      {
        id: 'strategist-p1',
        statement: 'Anticipate the third move before making the first.',
        category: 'focus',
        context: 'Foresight eliminates desperate improvisation.'
      },
      {
        id: 'strategist-p2',
        statement: 'Information is leverage; discipline is execution.',
        category: 'mastery',
        context: 'Knowledge without systematic execution is sterile.'
      },
      {
        id: 'strategist-p3',
        statement: 'Calmness under pressure dictates the outcome.',
        category: 'discipline',
        context: 'The one who maintains emotional composure controls the room.'
      }
    ],
    quotes: [
      {
        id: 'strategist-q1',
        quote: 'In the midst of chaos, there is also opportunity.',
        authorOrSource: 'Sun Tzu'
      },
      {
        id: 'strategist-q2',
        quote: 'Strategy without tactics is the slowest route to victory. Tactics without strategy is the noise before defeat.',
        authorOrSource: 'The Strategist Codex'
      }
    ],
    greetings: {
      morning: ['The board is set. Survey your strategic position.', 'Identify the linchpin objective for today.'],
      afternoon: ['Check line of sight. Confirm your operations match the plan.', 'Adjust tactics, never the ultimate vision.'],
      evening: ['Assess the day’s gains with analytical detachment.', 'Position your assets for tomorrow’s advance.'],
      night: ['Quiet hours allow the grand strategy to crystallize.', 'Rest the intellect. Tomorrow demands precision.']
    },
    theme: {
      id: 'theme-strategist',
      name: 'Midnight Navy & Royal Gold',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.115 0.035 250)',
        bgSecondary: 'oklch(0.16 0.04 250 / 0.65)',
        bgHover: 'oklch(0.21 0.045 250 / 0.80)',
        textPrimary: 'oklch(0.96 0.01 250)',
        textSecondary: 'oklch(0.70 0.02 250)',
        textMuted: 'oklch(0.50 0.02 250)',
        accent: 'oklch(0.80 0.14 85)',
        accentContrast: 'oklch(0.12 0.03 250)',
        accentGlow: 'oklch(0.80 0.14 85 / 0.20)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.16 0.04 250 / 0.65)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.2,
      grainOpacity: 0.03,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Map out the 3 critical levers for the week',
        description: 'Isolate high-leverage activities from low-value trivia.',
        category: 'focus',
        xpReward: 50
      },
      {
        title: 'Conduct an objective daily review',
        description: 'Analyze friction points and adjust tactical sequence.',
        category: 'discipline',
        xpReward: 75
      }
    ],
    progressionConfig: {
      rankTitles: ['Analyst', 'Planner', 'Tactician', 'Grandmaster', 'Supreme Strategist']
    },
    contentConfig: {
      sourceInspiration: 'High-Level Strategy & Game Theory',
      motivationalSummary: 'Every decisive victory is won before the battle is fought.'
    },
    missionLabel: 'STRATEGIC OBJECTIVES'
  },

  {
    id: 'ronin',
    name: 'The Ronin',
    displayName: 'The Ronin',
    title: 'The Solitary Craftsman',
    subtitle: 'Miyamoto Musashi & The Way of Pure Craft',
    archetype: 'Solitary Mastery & Pure Craft',
    tagline: 'Walk the solitary path. Sharpen the blade each day.',
    description:
      'Inspired by the uncompromising pursuit of martial and intellectual craftsmanship. Rejects shallow prestige in pursuit of true substance.',
    category: 'ORIGINAL_ARCHETYPE',
    artwork: {
      main: 'characters/ronin/character.svg',
      background: 'characters/ronin/background.svg',
      thumbnail: 'characters/ronin/character.svg',
      objectPosition: 'center 20%'
    },
    defaultNotes: [
      {
            title: "PATH",
            content: "Follow the single path without distraction.",
            type: "reminder",
            rotation: -2.4
      },
      {
            title: "MASTERY",
            content: "One cut, perfectly placed.",
            type: "focus",
            rotation: 1.8
      },
      {
            title: "FREEDOM",
            content: "Carry no regret for past storms.",
            type: "thought",
            rotation: -1.5
      }
],
    avatarIcon: 'ronin',
    backgroundConfig: {
      backgroundType: 'cinematic_mesh',
      artworkId: 'ronin',
      overlayOpacity: 0.20,
      vignetteStrength: 0.32,
      lightingDirection: 'center',
      spotlightColor: 'oklch(0.60 0.22 25 / 0.18)',
      atmosphereEffect: 'mist',
      accentWash: 'oklch(0.60 0.22 25 / 0.06)'
    },
    traits: [
      { name: 'Uncompromising Craft', value: 96, description: 'Refinement until no excess remains' },
      { name: 'Single-Minded Focus', value: 92, description: 'Cutting through trivia with one stroke' },
      { name: 'Resolute Independence', value: 88, description: 'Self-reliance and internal validation' }
    ],
    principles: [
      {
        id: 'ronin-p1',
        statement: 'Do nothing that is of no use.',
        category: 'focus',
        context: 'Strip away every extraneous action and vanity.'
      },
      {
        id: 'ronin-p2',
        statement: 'Step by step, walk the thousand-mile road.',
        category: 'discipline',
        context: 'Mastery is the compounding of deliberate daily reps.'
      },
      {
        id: 'ronin-p3',
        statement: 'Everything you need is already within.',
        category: 'mastery',
        context: 'Do not seek outside yourself what requires internal fortitude.'
      }
    ],
    quotes: [
      {
        id: 'ronin-q1',
        quote: 'The primary thing when you take a tool in your hand is your complete intention to master the craft.',
        authorOrSource: 'The Book of Five Rings'
      },
      {
        id: 'ronin-q2',
        quote: 'There is nothing outside of yourself that can enable you to get better. Everything is within.',
        authorOrSource: 'Miyamoto Musashi'
      }
    ],
    greetings: {
      morning: ['Dawn arrives. The blade requires honest sharpening.', 'Begin your craft in complete silence.'],
      afternoon: ['Refuse distraction. Strike directly at the core of the problem.', 'Maintain your posture and stamina.'],
      evening: ['Examine your work honestly. Did you advance your mastery?', 'The path is long; consistency is all.'],
      night: ['Sheathe the blade for today. Recover strength for tomorrow’s path.', 'Solitude brings clarity.']
    },
    theme: {
      id: 'theme-ronin',
      name: 'Sumi Ink & Temple Vermilion',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.11 0.005 0)',
        bgSecondary: 'oklch(0.155 0.008 0 / 0.70)',
        bgHover: 'oklch(0.20 0.01 0 / 0.85)',
        textPrimary: 'oklch(0.96 0.002 0)',
        textSecondary: 'oklch(0.68 0.005 0)',
        textMuted: 'oklch(0.48 0.005 0)',
        accent: 'oklch(0.60 0.22 25)',
        accentContrast: 'oklch(0.98 0 0)',
        accentGlow: 'oklch(0.60 0.22 25 / 0.22)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.155 0.008 0 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'sm',
      ambientGlowIntensity: 0.2,
      grainOpacity: 0.05,
      retroIntensity: 'subtle',
      density: 'compact'
    },
    defaultMissions: [
      {
        title: 'Deep practice on your primary craft',
        description: 'Devote 120 minutes of undistracted deliberate practice.',
        category: 'craft',
        xpReward: 100
      },
      {
        title: 'Eliminate one useless habit or distraction today',
        description: 'Do nothing that is of no use.',
        category: 'discipline',
        xpReward: 50
      }
    ],
    progressionConfig: {
      rankTitles: ['Wanderer', 'Swordsman', 'Blademaster', 'Kensei', 'Unrivaled Master']
    },
    contentConfig: {
      sourceInspiration: 'The Way of the Solitary Craftsman',
      motivationalSummary: 'Through relentless repetition, craft transcends mere technique.'
    },
    missionLabel: 'WANDERER QUESTS'
  }
];
