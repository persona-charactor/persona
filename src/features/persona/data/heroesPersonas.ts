import type { PersonaDefinition } from '../../../core/types/persona';

export const HEROES_PERSONAS: PersonaDefinition[] = [
  {
    id: 'batman',
    name: 'Batman',
    displayName: 'Batman',
    title: 'The Dark Knight',
    subtitle: "Gotham's Nocturnal Protector",
    archetype: 'Vigilance & Relentless Will',
    tagline: "It's not who I am underneath, but what I do that defines me.",
    description:
      'The pinnacle of human discipline, preparation, and sheer psychological dominance. Operates in deep shadows with tactical precision and zero tolerance for mediocrity.',
    category: 'FICTIONAL_CHARACTER',
    artwork: {
      main: 'characters/batman/character.svg',
      background: 'characters/batman/background.svg',
      thumbnail: 'characters/batman/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
            title: "MISSION",
            content: "Prepare before you act.",
            type: "mission",
            rotation: -2.5
      },
      {
            title: "REMEMBER",
            content: "Discipline over impulse.",
            type: "reminder",
            rotation: 1.8
      },
      {
            title: "FOCUS",
            content: "Use the night wisely.",
            type: "focus",
            rotation: -1.2
      }
],
    portrayals: [
      {
            id: "robert-pattinson",
            name: "The Batman",
            actor: "Robert Pattinson",
            tagline: "Vengeance & Detective Precision",
            year: "2022",
            mainImage: "characters/batman/pattinson/character.svg",
            backgroundImage: "characters/batman/pattinson/background.svg",
            objectPosition: "center 15%"
      },
      {
            id: "christian-bale",
            name: "The Dark Knight",
            actor: "Christian Bale",
            tagline: "The Caped Crusader of Gotham",
            year: "2008",
            mainImage: "characters/batman/bale/character.svg",
            backgroundImage: "characters/batman/bale/background.svg",
            objectPosition: "center 15%"
      }
],
    activePortrayalId: 'robert-pattinson',
    avatarIcon: 'batman',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'batman',
      overlayOpacity: 0.22,
      vignetteStrength: 0.38,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.35 0.08 240 / 0.22)',
      atmosphereEffect: 'rain',
      accentWash: 'oklch(0.78 0.16 75 / 0.08)'
    },
    traits: [
      { name: 'Contingency Preparation', value: 99, description: 'Every possible variable and hazard accounted for' },
      { name: 'Indomitable Willpower', value: 98, description: 'Refusal to yield regardless of physical or mental strain' },
      { name: 'Nocturnal Focus', value: 94, description: 'Apex cognitive output in uninterrupted silence' }
    ],
    principles: [
      {
        id: 'batman-p1',
        statement: 'Preparation turns chaotic hazards into mechanical execution.',
        category: 'discipline',
        context: 'Anticipate the breaking point before entering the fray.'
      },
      {
        id: 'batman-p2',
        statement: 'The mission outranks personal comfort every single night.',
        category: 'focus',
        context: 'Action over momentary indulgence.'
      },
      {
        id: 'batman-p3',
        statement: 'Fear is an instrument. Direct it toward purposeful resolve.',
        category: 'courage',
        context: 'Channel adversity into unstoppable drive.'
      }
    ],
    quotes: [
      {
        id: 'batman-q1',
        quote: "It's not who I am underneath, but what I do that defines me.",
        authorOrSource: 'The Dark Knight'
      },
      {
        id: 'batman-q2',
        quote: 'I have one power. I never give up.',
        authorOrSource: 'Batman'
      },
      {
        id: 'batman-q3',
        quote: 'The night is darkest just before the dawn. And I promise you, the dawn is coming.',
        authorOrSource: 'Harvey Dent & The Dark Knight'
      }
    ],
    greetings: {
      morning: ['Dawn breaks over the city. Review contingency directives.', 'Early recon establishes total perimeter control.'],
      afternoon: ['Maintain strict sector discipline. The day is only half won.', 'Filter out the noise. Focus on the prime target.'],
      evening: ['Shadows fall across the skyline. Deploy full operational focus.', 'The nocturnal shift begins. Execute prime directives.'],
      night: ['The world is asleep. This is when legends and empires are forged.', 'Absolute clarity in the dark hours. Proceed without hesitation.']
    },
    theme: {
      id: 'theme-batman',
      name: 'Gotham Obsidian & Tactical Amber',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.09 0.012 255)',
        bgSecondary: 'oklch(0.135 0.016 255 / 0.70)',
        bgHover: 'oklch(0.18 0.02 255 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 255)',
        textSecondary: 'oklch(0.70 0.015 255)',
        textMuted: 'oklch(0.50 0.015 255)',
        accent: 'oklch(0.78 0.16 75)',
        accentContrast: 'oklch(0.10 0.01 255)',
        accentGlow: 'oklch(0.78 0.16 75 / 0.24)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.135 0.016 255 / 0.70)'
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
        title: 'Formulate today’s prime tactical objective',
        description: 'Establish the single imperative that neutralizes chaos today.',
        category: 'focus',
        xpReward: 60
      },
      {
        title: 'Deep uninterrupted focus sprint (90 mins)',
        description: 'Zero alerts, zero tabs, pure deep-work dominance.',
        category: 'discipline',
        xpReward: 100
      }
    ],
    progressionConfig: {
      rankTitles: ['Street Scout', 'Urban Vigilante', 'Shadow Detective', 'Caped Crusader', 'The Dark Knight']
    },
    contentConfig: {
      sourceInspiration: 'DC Comics • The Dark Knight Canon',
      motivationalSummary: 'Relentless preparation and unyielding discipline turn mortal vulnerability into mythic triumph.'
    },
    missionLabel: 'MISSION CONTROL'
  },

  {
    id: 'iron-man',
    name: 'Iron Man',
    displayName: 'Iron Man',
    title: 'The Armored Avenger',
    subtitle: 'Apex Technology & Global Defense',
    archetype: 'Technological Supremacy & Decisive Force',
    tagline: 'Heroes are made by the paths they choose, not the powers they are graced with.',
    description:
      'Armed with state-of-the-art computational armor, rapid telemetry feedback, and audacious ingenuity. Solves high-stakes challenges with breakthrough technology.',
    category: 'FICTIONAL_CHARACTER',
    artwork: {
      main: 'characters/iron-man/character.svg',
      background: 'characters/iron-man/background.svg',
      thumbnail: 'characters/iron-man/character.svg',
      objectPosition: 'center 20%'
    },
    defaultNotes: [
      {
            title: "MISSION",
            content: "Upgrade core systems before entering the arena.",
            type: "mission",
            rotation: 2.2
      },
      {
            title: "REMEMBER",
            content: "Run before you can walk.",
            type: "reminder",
            rotation: -1.5
      },
      {
            title: "THOUGHT",
            content: "Every failure is telemetry for the next breakthrough.",
            type: "thought",
            rotation: 1.2
      }
],
    portrayals: [
      {
            id: "rdj",
            name: "Mark LXXXV",
            actor: "Robert Downey Jr.",
            tagline: "The Armored Avenger & Visionary Futurist",
            mainImage: "characters/iron-man/rdj/character.svg",
            backgroundImage: "characters/iron-man/background.svg",
            objectPosition: "center 20%"
      }
],
    activePortrayalId: 'rdj',
    avatarIcon: 'iron-man',
    backgroundConfig: {
      backgroundType: 'cyber_schematic',
      artworkId: 'iron-man',
      overlayOpacity: 0.22,
      vignetteStrength: 0.26,
      lightingDirection: 'center',
      spotlightColor: 'oklch(0.80 0.15 200 / 0.18)',
      atmosphereEffect: 'embers',
      accentWash: 'oklch(0.68 0.24 25 / 0.08)'
    },
    traits: [
      { name: 'Systems Engineering', value: 98, description: 'Rapid prototyping and automated efficiency' },
      { name: 'Decisive Audacity', value: 95, description: 'High-risk, high-conviction decision making' },
      { name: 'Telemetry Processing', value: 92, description: 'Real-time calculation and adaptation' }
    ],
    principles: [
      {
        id: 'iron-man-p1',
        statement: 'Sometimes you gotta run before you can walk.',
        category: 'courage',
        context: 'Velocity of iteration beats passive contemplation.'
      },
      {
        id: 'iron-man-p2',
        statement: 'Upgrade your core systems before stepping into the arena.',
        category: 'discipline',
        context: 'Build leverage and infrastructure before taking on the fight.'
      },
      {
        id: 'iron-man-p3',
        statement: 'Every failure is telemetry for the next breakthrough version.',
        category: 'mastery',
        context: 'Continuous calibration through rapid trial.'
      }
    ],
    quotes: [
      {
        id: 'iron-man-q1',
        quote: 'Sometimes you gotta run before you can walk.',
        authorOrSource: 'Tony Stark • Iron Man'
      },
      {
        id: 'iron-man-q2',
        quote: 'Part of the journey is the end. But the craft never stops.',
        authorOrSource: 'Tony Stark'
      },
      {
        id: 'iron-man-q3',
        quote: "Following's not really my style.",
        authorOrSource: 'Iron Man'
      }
    ],
    greetings: {
      morning: ['Power at 100%. All systems online and calibrated.', 'Good morning. Let’s build something the world said was impossible.'],
      afternoon: ['Midday diagnostic complete. Output parameters look optimal.', 'Keep the repulsors charged. Don’t slow the iteration loop.'],
      evening: ['Telemetry indicates strong throughput. Time to lock in final deliverables.', 'Evening lab hours. Where the real inventions happen.'],
      night: ['Late night workshop hours engaged. Jarvis monitoring background pipelines.', 'The quiet hours yield the biggest technological leaps.']
    },
    theme: {
      id: 'theme-iron-man',
      name: 'Stark Crimson & Arc Reactor Cyan',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.105 0.015 20)',
        bgSecondary: 'oklch(0.145 0.025 20 / 0.70)',
        bgHover: 'oklch(0.19 0.035 20 / 0.85)',
        textPrimary: 'oklch(0.96 0.008 20)',
        textSecondary: 'oklch(0.72 0.015 20)',
        textMuted: 'oklch(0.52 0.015 20)',
        accent: 'oklch(0.68 0.24 25)',
        accentContrast: 'oklch(0.98 0 0)',
        accentGlow: 'oklch(0.68 0.24 25 / 0.25)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.145 0.025 20 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.24,
      grainOpacity: 0.03,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Ship a high-impact prototype or milestone',
        description: 'Iterate with speed and audacity; put working code in the world.',
        category: 'craft',
        xpReward: 80
      },
      {
        title: 'Optimize an existing workflow bottleneck',
        description: 'Automate or streamline a repetitive task with superior tools.',
        category: 'focus',
        xpReward: 50
      }
    ],
    progressionConfig: {
      rankTitles: ['Lab Apprentice', 'Systems Architect', 'Flight Tester', 'Armored Avenger', 'Apex Futurist']
    },
    contentConfig: {
      sourceInspiration: 'Marvel Comics • Iron Man Canon',
      motivationalSummary: 'Ingenuity, rapid prototyping, and bold self-belief can re-engineer the impossible.'
    },
    missionLabel: 'MISSION PROTOCOL'
  },

  {
    id: 'tony-stark',
    name: 'Tony Stark',
    displayName: 'Tony Stark',
    title: 'The Visionary Futurist',
    subtitle: 'Stark Industries • High-Leverage Innovation',
    archetype: 'Audacious Innovation & Pure Genius',
    tagline: 'Genius is having the conviction to out-invent the future.',
    description:
      'Driven by unrestrained intellectual courage, rapid problem deduction, and relentless ambition to build what others cannot even imagine.',
    category: 'FICTIONAL_CHARACTER',
    artwork: {
      main: 'characters/tony-stark/character.svg',
      background: 'characters/tony-stark/background.svg',
      thumbnail: 'characters/tony-stark/character.svg',
      objectPosition: 'center 20%'
    },
    defaultNotes: [
      {
            title: "PROTOTYPE",
            content: "Build fast, test aggressively.",
            type: "idea",
            rotation: -2
      },
      {
            title: "INSIGHT",
            content: "The best part of engineering is the craft.",
            type: "thought",
            rotation: 2.4
      },
      {
            title: "PRIORITY",
            content: "Automate the secondary, master the core.",
            type: "focus",
            rotation: -1
      }
],
    avatarIcon: 'tony-stark',
    backgroundConfig: {
      backgroundType: 'cyber_schematic',
      artworkId: 'tony-stark',
      overlayOpacity: 0.22,
      vignetteStrength: 0.22,
      lightingDirection: 'radial',
      spotlightColor: 'oklch(0.82 0.16 195 / 0.22)',
      atmosphereEffect: 'scanlines',
      accentWash: 'oklch(0.78 0.16 80 / 0.08)'
    },
    traits: [
      { name: 'Futurist Calculus', value: 99, description: 'Anticipating tech paradigms 10 years ahead' },
      { name: 'Pure Intellect', value: 97, description: 'Instant pattern decomposition and mastery' },
      { name: 'Audacious Charisma', value: 94, description: 'High-conviction visionary leadership' }
    ],
    principles: [
      {
        id: 'stark-p1',
        statement: 'If we can’t accept limitations, we’re no better than what we’re trying to prevent.',
        category: 'mastery',
        context: 'Embrace high standards and push boundaries ethically.'
      },
      {
        id: 'stark-p2',
        statement: 'Don’t just follow the roadmap. Redraw the entire board.',
        category: 'focus',
        context: 'True leverage comes from paradigm shifts, not minor tweaks.'
      },
      {
        id: 'stark-p3',
        statement: 'The best weapon is the one you only have to build once.',
        category: 'discipline',
        context: 'Design scalable solutions that compound over time.'
      }
    ],
    quotes: [
      {
        id: 'stark-q1',
        quote: 'Genius, billionaire, playboy, philanthropist. And builder of the future.',
        authorOrSource: 'Tony Stark'
      },
      {
        id: 'stark-q2',
        quote: 'My greatest creation is what lies ahead, not what is left behind.',
        authorOrSource: 'Tony Stark'
      }
    ],
    greetings: {
      morning: ['Jarvis, pull up the schematics. We have a world to invent.', 'Coffee poured, algorithms running. Let’s make history.'],
      afternoon: ['Keep the momentum moving. Big ideas require fast execution.', 'Review the metrics, discard the fluff.'],
      evening: ['Sunset in Malibu. Time to run simulation test runs.', 'High-conviction bets yield asymmetric outcomes.'],
      night: ['Midnight workshop hours: where the real breakthrough thinking happens.', 'Rest the processor soon, but conquer this last problem first.']
    },
    theme: {
      id: 'theme-tony-stark',
      name: 'Arc Cyan & Titanium Platinum',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.10 0.02 240)',
        bgSecondary: 'oklch(0.14 0.03 240 / 0.70)',
        bgHover: 'oklch(0.19 0.04 240 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 240)',
        textSecondary: 'oklch(0.70 0.015 240)',
        textMuted: 'oklch(0.50 0.015 240)',
        accent: 'oklch(0.82 0.16 195)',
        accentContrast: 'oklch(0.10 0.02 240)',
        accentGlow: 'oklch(0.82 0.16 195 / 0.25)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.14 0.03 240 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.25,
      grainOpacity: 0.03,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Architect a clean solution to an intractable problem',
        description: 'Step back from symptoms and re-engineer the root architecture.',
        category: 'craft',
        xpReward: 90
      },
      {
        title: 'Review and eliminate outdated legacy assumptions',
        description: 'Question default procedures with first-principles reasoning.',
        category: 'focus',
        xpReward: 50
      }
    ],
    progressionConfig: {
      rankTitles: ['Tech Protégé', 'Innovator', 'Lead Architect', 'Billionaire Futurist', 'Master Visionary']
    },
    contentConfig: {
      sourceInspiration: 'Stark Industries Visionary Archetype',
      motivationalSummary: 'Bold conviction and audacious intellect can out-invent any obstacle.'
    },
    missionLabel: 'STARK OBJECTIVES'
  },

  {
    id: 'spider-man',
    name: 'Spider-Man',
    displayName: 'Spider-Man',
    title: 'The Friendly Neighborhood Hero',
    subtitle: 'Peter Parker • Queens Sentinel',
    archetype: 'Responsibility & Unyielding Resilience',
    tagline: 'With great power comes great responsibility.',
    description:
      'Grounded in everyday grit, humor under pressure, and the steadfast conviction to always stand back up when knocked down.',
    category: 'FICTIONAL_CHARACTER',
    artwork: {
      main: 'characters/spider-man/character.svg',
      background: 'characters/spider-man/background.svg',
      thumbnail: 'characters/spider-man/character.svg',
      objectPosition: 'center 25%'
    },
    defaultNotes: [
      {
            title: "REMEMBER",
            content: "With great power comes great responsibility.",
            type: "reminder",
            rotation: -2.8
      },
      {
            title: "MISSION",
            content: "Look out for the everyday people.",
            type: "mission",
            rotation: 1.5
      },
      {
            title: "SPIRIT",
            content: "No matter how many times you get hit, you get back up.",
            type: "thought",
            rotation: -1.4
      }
],
    avatarIcon: 'spider-man',
    backgroundConfig: {
      backgroundType: 'cinematic_mesh',
      artworkId: 'spider-man',
      overlayOpacity: 0.20,
      vignetteStrength: 0.25,
      lightingDirection: 'top-right',
      spotlightColor: 'oklch(0.66 0.23 28 / 0.16)',
      atmosphereEffect: 'mist',
      accentWash: 'oklch(0.72 0.18 240 / 0.08)'
    },
    traits: [
      { name: 'Resilience (Get Back Up)', value: 99, description: 'Unwavering ability to rise after every blow' },
      { name: 'Moral Accountability', value: 97, description: 'Doing what is right even when completely unseen' },
      { name: 'Agile Adaptation', value: 92, description: 'Rapid improvisation in dynamic environments' }
    ],
    principles: [
      {
        id: 'spiderman-p1',
        statement: 'With great power comes great responsibility.',
        category: 'discipline',
        context: 'Your capacity to act demands that you act with integrity.'
      },
      {
        id: 'spiderman-p2',
        statement: 'No matter how many times you get knocked down, you always get back up.',
        category: 'courage',
        context: 'Perseverance defines the hero, not the absence of defeat.'
      },
      {
        id: 'spiderman-p3',
        statement: 'Protect the small moments and the everyday people.',
        category: 'focus',
        context: 'Humility and community keep purpose sharp.'
      }
    ],
    quotes: [
      {
        id: 'spiderman-q1',
        quote: 'With great power comes great responsibility.',
        authorOrSource: 'Uncle Ben & Peter Parker'
      },
      {
        id: 'spiderman-q2',
        quote: "No matter how many times I get hit, I always find a way to get back up.",
        authorOrSource: 'Spider-Man'
      },
      {
        id: 'spiderman-q3',
        quote: "Anyone can win a fight when the odds are easy. It's when things get tough that it counts.",
        authorOrSource: 'Peter Parker'
      }
    ],
    greetings: {
      morning: ['Rise and shine! New York skyline is waiting.', 'Stretch, grab your web-shooters, and conquer the morning.'],
      afternoon: ['Keep your spider-sense sharp. Midday rush is in full swing.', 'Hang in there! Halfway through the daily rounds.'],
      evening: ['Evening patrol time. Wrap up the loose ends before twilight.', 'A good day’s work for the neighborhood.'],
      night: ['Rooftops are quiet. Rest up and reload the web cartridges for tomorrow.', 'Great work today. You showed up when it mattered.']
    },
    theme: {
      id: 'theme-spider-man',
      name: 'Queens Crimson & Web Cobalts',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.105 0.025 255)',
        bgSecondary: 'oklch(0.145 0.03 255 / 0.70)',
        bgHover: 'oklch(0.19 0.04 255 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 255)',
        textSecondary: 'oklch(0.70 0.015 255)',
        textMuted: 'oklch(0.50 0.015 255)',
        accent: 'oklch(0.66 0.23 28)',
        accentContrast: 'oklch(0.98 0 0)',
        accentGlow: 'oklch(0.66 0.23 28 / 0.24)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.145 0.03 255 / 0.70)'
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
        title: 'Step up and take responsibility for a difficult task',
        description: 'Own a lingering problem and resolve it with honest effort.',
        category: 'discipline',
        xpReward: 60
      },
      {
        title: 'Perform an anonymous act of generosity or support',
        description: 'Help a colleague or friend without demanding recognition.',
        category: 'focus',
        xpReward: 40
      }
    ],
    progressionConfig: {
      rankTitles: ['Wall-Crawler', 'Web-Slinger', 'Neighborhood Guardian', 'Spectacular Defender', 'The Ultimate Spider']
    },
    contentConfig: {
      sourceInspiration: 'Marvel Comics • Spider-Man Canon',
      motivationalSummary: 'True strength is not measured by avoiding failure, but by rising every single time you fall.'
    },
    missionLabel: 'RESPONSIBILITY LOG'
  },

  {
    id: 'superman',
    name: 'Superman',
    displayName: 'Superman',
    title: 'The Man of Tomorrow',
    subtitle: 'Clark Kent • Beacon of Hope',
    archetype: 'Inspiring Hope & Moral Fortitude',
    tagline: 'You will give the people of Earth an ideal to strive towards.',
    description:
      'Defined by quiet dignity, unwavering moral clarity, and the boundless capacity to uplift everyone around him through patient leadership.',
    category: 'FICTIONAL_CHARACTER',
    artwork: {
      main: 'characters/superman/character.svg',
      background: 'characters/superman/background.svg',
      thumbnail: 'characters/superman/character.svg',
      objectPosition: 'center 20%'
    },
    defaultNotes: [
      {
            title: "HOPE",
            content: "Stand as a beacon for what is best in humanity.",
            type: "thought",
            rotation: 1.8
      },
      {
            title: "DISCIPLINE",
            content: "True strength is exercising restraint.",
            type: "reminder",
            rotation: -2.2
      },
      {
            title: "MISSION",
            content: "Protect those who cannot protect themselves.",
            type: "mission",
            rotation: 1.1
      }
],
    portrayals: [
      {
            id: "henry-cavill",
            name: "Man of Steel",
            actor: "Henry Cavill",
            tagline: "Beacon of Hope & Unshakable Strength",
            year: "2013",
            mainImage: "characters/superman/henry-cavill/character.svg",
            backgroundImage: "characters/superman/henry-cavill/background.svg",
            objectPosition: "center 20%"
      }
],
    activePortrayalId: 'henry-cavill',
    avatarIcon: 'superman',
    backgroundConfig: {
      backgroundType: 'atmospheric_gradient',
      artworkId: 'superman',
      overlayOpacity: 0.18,
      vignetteStrength: 0.22,
      lightingDirection: 'radial',
      spotlightColor: 'oklch(0.82 0.17 85 / 0.16)',
      atmosphereEffect: 'aurora',
      accentWash: 'oklch(0.62 0.20 250 / 0.08)'
    },
    traits: [
      { name: 'Moral Fortitude', value: 99, description: 'Incorruptible adherence to universal justice' },
      { name: 'Calm Strength', value: 98, description: 'Composed power that never resorts to volatility' },
      { name: 'Inspiring Hope', value: 96, description: 'Lifting the courage and performance of others' }
    ],
    principles: [
      {
        id: 'superman-p1',
        statement: 'Lead by example, not by intimidation.',
        category: 'courage',
        context: 'Inspire people to discover their own greatness.'
      },
      {
        id: 'superman-p2',
        statement: 'There is a right and wrong, and the distinction is not hard to make.',
        category: 'discipline',
        context: 'Stand for ethical truth even when the crowd falters.'
      },
      {
        id: 'superman-p3',
        statement: 'Dreams lift us up and transform us into something greater.',
        category: 'focus',
        context: 'Never surrender visionary hope to cynical realism.'
      }
    ],
    quotes: [
      {
        id: 'superman-q1',
        quote: 'You will give the people of Earth an ideal to strive towards.',
        authorOrSource: 'Jor-El • Man of Steel'
      },
      {
        id: 'superman-q2',
        quote: 'Dreams save us. Dreams lift us up and transform us.',
        authorOrSource: 'Superman'
      },
      {
        id: 'superman-q3',
        quote: 'It’s never as bad as it seems. You are stronger than you think you are.',
        authorOrSource: 'All-Star Superman'
      }
    ],
    greetings: {
      morning: ['A golden sunrise over the horizon. Greet today with calm strength.', 'Stand tall. You have the strength to guide this day.'],
      afternoon: ['Maintain your poise. Kindness and fortitude overcome all pressure.', 'Stay steady. Lead by quiet example.'],
      evening: ['Reflect on the good achieved today. Steady progress transforms lives.', 'The dusk brings gratitude and renewal.'],
      night: ['Rest well knowing you stood for what is right today.', 'Tomorrow offers another chance to inspire.']
    },
    theme: {
      id: 'theme-superman',
      name: 'Cosmic Cobalt & Solar Gold',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.11 0.03 250)',
        bgSecondary: 'oklch(0.15 0.035 250 / 0.70)',
        bgHover: 'oklch(0.195 0.045 250 / 0.85)',
        textPrimary: 'oklch(0.96 0.008 250)',
        textSecondary: 'oklch(0.72 0.018 250)',
        textMuted: 'oklch(0.52 0.018 250)',
        accent: 'oklch(0.82 0.17 85)',
        accentContrast: 'oklch(0.10 0.02 250)',
        accentGlow: 'oklch(0.82 0.17 85 / 0.22)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.15 0.035 250 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.22,
      grainOpacity: 0.03,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Stand up for an ethical or quality principle today',
        description: 'Refuse to cut corners or compromise core standards.',
        category: 'discipline',
        xpReward: 60
      },
      {
        title: 'Encourage or mentor someone facing difficulty',
        description: 'Lend steady guidance and bolster another person’s confidence.',
        category: 'discipline',
        xpReward: 50
      }
    ],
    progressionConfig: {
      rankTitles: ['Smallville Scout', 'Metropolis Champion', 'Beacon of Hope', 'Guardian of Earth', 'Man of Tomorrow']
    },
    contentConfig: {
      sourceInspiration: 'DC Comics • Superman Canon',
      motivationalSummary: 'True power is expressed through humility, compassion, and steadfast moral integrity.'
    },
    missionLabel: 'HOPE INITIATIVES'
  },
  {
    id: 'steve-rogers',
    name: 'Steve Rogers',
    displayName: 'Steve Rogers',
    title: 'The First Avenger',
    subtitle: 'Sentinel of Liberty & Moral Backbone',
    archetype: 'Honor, Resilience & Unyielding Principle',
    tagline: 'I can do this all day.',
    description:
      'The definitive benchmark of moral clarity, leadership under pressure, and refusal to surrender. Stood firm against tyrants when the odds were insurmountable.',
    category: 'FICTIONAL_CHARACTER',
    artwork: {
      main: 'characters/steve-rogers/character.svg',
      background: 'characters/steve-rogers/background.svg',
      thumbnail: 'characters/steve-rogers/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'RESILIENCE',
        content: 'I can do this all day. When the whole world tells you to move, plant yourself like a tree and say: No, you move.',
        type: 'mission',
        rotation: -1.5
      },
      {
        title: 'LEADERSHIP',
        content: 'The price of freedom is high. It always has been. And it is a price I am willing to pay.',
        type: 'reminder',
        rotation: 1.8
      },
      {
        title: 'DISCIPLINE',
        content: 'No shortcuts. No moral compromises. Stand by what is right, especially when it is difficult.',
        type: 'focus',
        rotation: -1.0
      }
    ],
    portrayals: [
      {
        id: 'chris-evans',
        name: 'Captain America',
        actor: 'Chris Evans',
        tagline: 'The First Avenger & Shield of Liberty',
        year: '2011',
        mainImage: 'characters/steve-rogers/evans/character.svg',
        backgroundImage: 'characters/steve-rogers/evans/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'chris-evans',
    avatarIcon: 'shield',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'steve-rogers',
      overlayOpacity: 0.24,
      vignetteStrength: 0.35,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.45 0.18 245 / 0.22)',
      atmosphereEffect: 'aurora',
      accentWash: 'oklch(0.55 0.22 250 / 0.10)'
    },
    traits: [
      { name: 'Moral Backbone', value: 99, description: 'Refuses to compromise principle regardless of pressure or consequence' },
      { name: 'Tactical Leadership', value: 96, description: 'Organizes chaos into coordinated execution under fire' },
      { name: 'Endurance & Grit', value: 98, description: 'Keeps standing back up no matter how many times knocked down' }
    ],
    principles: [
      {
        id: 'rogers-p1',
        statement: 'Plant yourself like a tree beside the river of truth.',
        category: 'courage',
        context: 'Do not compromise your values to please the crowd.'
      },
      {
        id: 'rogers-p2',
        statement: 'Strength without compassion is merely tyranny.',
        category: 'discipline',
        context: 'Remember what it feels like to be small, and protect those who are.'
      },
      {
        id: 'rogers-p3',
        statement: 'The mission finishes together, or not at all.',
        category: 'mastery',
        context: 'Loyalty and brotherhood turn individual effort into historic triumph.'
      }
    ],
    quotes: [
      {
        id: 'rogers-q1',
        quote: 'I can do this all day.',
        authorOrSource: 'Captain America: The First Avenger'
      },
      {
        id: 'rogers-q2',
        quote: 'Compromise where you can. Where you cannot, do not. Even if everyone is telling you that something wrong is something right.',
        authorOrSource: 'Captain America: Civil War'
      },
      {
        id: 'rogers-q3',
        quote: 'The price of freedom is high. It always has been. But it is a price I am willing to pay.',
        authorOrSource: 'Captain America: The Winter Soldier'
      }
    ],
    greetings: {
      morning: ['Rise and report. Every day is a fresh opportunity to stand for what is right.', 'Early cadence sets the tone for the entire squad.'],
      afternoon: ['Stay focused on the line. The heavy lifting is done in the afternoon hours.', 'Keep moving forward. Do not yield ground.'],
      evening: ['Review today’s actions with an honest conscience. Rest prepares us for tomorrow’s stand.', 'Good work on the front today.'],
      night: ['Even in silence, keep your principles intact. Tomorrow calls for steadfast resolve.', 'Rest now. The mission continues at dawn.']
    },
    theme: {
      id: 'theme-steve-rogers',
      name: 'Brooklyn Cobalt & Shield Crimson',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.10 0.02 245)',
        bgSecondary: 'oklch(0.14 0.025 245 / 0.70)',
        bgHover: 'oklch(0.19 0.03 245 / 0.85)',
        textPrimary: 'oklch(0.97 0.005 245)',
        textSecondary: 'oklch(0.72 0.02 245)',
        textMuted: 'oklch(0.52 0.02 245)',
        accent: 'oklch(0.65 0.22 250)',
        accentContrast: 'oklch(0.98 0 0)',
        accentGlow: 'oklch(0.65 0.22 250 / 0.28)',
        border: 'oklch(1 0 0 / 0.10)',
        cardBg: 'oklch(0.14 0.025 245 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.25,
      grainOpacity: 0.03,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Commit to one difficult moral choice today',
        description: 'Choose the harder right over the easier wrong.',
        category: 'discipline',
        xpReward: 70
      },
      {
        title: '60-minute endurance deep work session',
        description: 'Stand your ground against distraction and fatigue.',
        category: 'focus',
        xpReward: 90
      }
    ],
    progressionConfig: {
      rankTitles: ['Brooklyn Recruit', 'Super Soldier', 'Field Commander', 'Avenger', 'The First Avenger']
    },
    contentConfig: {
      sourceInspiration: 'Marvel Comics • Captain America Canon',
      motivationalSummary: 'True strength comes from character and steadfast integrity, never physical dominance alone.'
    },
    missionLabel: 'TACTICAL DIRECTIVES'
  }
];
