import type { PersonaDefinition } from '../../../core/types/persona';

export const BUILT_IN_PERSONAS: PersonaDefinition[] = [
  // ==========================================
  // COMICS & HEROES / CINEMATIC ICONS
  // ==========================================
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
    id: 'naruto',
    name: 'Naruto Uzumaki',
    displayName: 'Naruto Uzumaki',
    title: 'The Seventh Hokage',
    subtitle: 'Hero of the Hidden Leaf • Unbreakable Nindo',
    archetype: 'Indomitable Perseverance & Compassion',
    tagline: 'I never go back on my word. That is my ninja way.',
    description:
      'Transforms loneliness and rejection into boundless perseverance, loyalty, and the will of fire. Inspires everyone to surpass their limitations.',
    category: 'ANIME_CHARACTER',
    artwork: {
      main: 'characters/naruto/character.svg',
      background: 'characters/naruto/background.svg',
      thumbnail: 'characters/naruto/character.svg',
      objectPosition: 'center 25%'
    },
    defaultNotes: [
      {
            title: "MISSION",
            content: "Never go back on your word.",
            type: "mission",
            rotation: -2.4
      },
      {
            title: "REMEMBER",
            content: "Believe in yourself.",
            type: "reminder",
            rotation: 2.6
      },
      {
            title: "TRAINING",
            content: "Keep moving forward no matter what.",
            type: "training",
            rotation: -1.5
      }
],
    portrayals: [
      {
            id: "naruto-anime",
            name: "Naruto Uzumaki",
            actor: "Anime (Masashi Kishimoto)",
            tagline: "The Seventh Hokage & Hero of the Hidden Leaf",
            mainImage: "characters/naruto/anime/character.svg",
            backgroundImage: "characters/naruto/anime/background.svg",
            objectPosition: "center 25%"
      }
],
    activePortrayalId: 'naruto-anime',
    avatarIcon: 'naruto',
    backgroundConfig: {
      backgroundType: 'atmospheric_gradient',
      artworkId: 'naruto',
      overlayOpacity: 0.20,
      vignetteStrength: 0.25,
      lightingDirection: 'radial',
      spotlightColor: 'oklch(0.72 0.20 50 / 0.18)',
      atmosphereEffect: 'embers',
      accentWash: 'oklch(0.70 0.18 220 / 0.08)'
    },
    traits: [
      { name: 'Unbreakable Nindo', value: 99, description: 'Refusal to give up regardless of ridicule or hardship' },
      { name: 'Chakra Stamina', value: 98, description: 'Deep cognitive reserves and relentless practice' },
      { name: 'Empathy & Camaraderie', value: 95, description: 'Believing in others until they believe in themselves' }
    ],
    principles: [
      {
        id: 'naruto-p1',
        statement: 'I never go back on my word. That is my ninja way.',
        category: 'discipline',
        context: 'Stand steadfast behind your commitments and goals.'
      },
      {
        id: 'naruto-p2',
        statement: 'If you don’t like your destiny, don’t accept it. Have the courage to change it.',
        category: 'courage',
        context: 'Write your own path through deliberate daily training.'
      },
      {
        id: 'naruto-p3',
        statement: 'Failing doesn’t give you a reason to give up, as long as you believe.',
        category: 'focus',
        context: 'Turn every stumble into rocket fuel for the next rep.'
      }
    ],
    quotes: [
      {
        id: 'naruto-q1',
        quote: 'I never go back on my word. That is my ninja way.',
        authorOrSource: 'Naruto Uzumaki'
      },
      {
        id: 'naruto-q2',
        quote: 'If you don’t like your destiny, don’t accept it. Instead, have the courage to change it.',
        authorOrSource: 'Naruto'
      },
      {
        id: 'naruto-q3',
        quote: 'Hard work is worthless for those that don’t believe in themselves.',
        authorOrSource: 'Naruto Uzumaki'
      }
    ],
    greetings: {
      morning: ['Rise and shine! The Will of Fire burns bright this morning!', 'Believe it! Today is another day to train and surpass yourself.'],
      afternoon: ['Keep the chakra flowing! Don’t slack off before the mission is done.', 'Focus your energy. One clean strike at the objective.'],
      evening: ['Great work today! The village stands stronger because of your effort.', 'A bowl of ramen and honest reflection after a hard day.'],
      night: ['Rest up and recharge your chakra. Tomorrow’s training will be legendary.', 'Never lose faith in tomorrow. Sleep well, shinobi.']
    },
    theme: {
      id: 'theme-naruto',
      name: 'Leaf Sage Orange & Rasengan Blue',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.11 0.015 60)',
        bgSecondary: 'oklch(0.15 0.02 60 / 0.70)',
        bgHover: 'oklch(0.195 0.025 60 / 0.85)',
        textPrimary: 'oklch(0.96 0.006 60)',
        textSecondary: 'oklch(0.72 0.012 60)',
        textMuted: 'oklch(0.52 0.012 60)',
        accent: 'oklch(0.72 0.20 50)',
        accentContrast: 'oklch(0.10 0.01 60)',
        accentGlow: 'oklch(0.72 0.20 50 / 0.25)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.15 0.02 60 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.24,
      grainOpacity: 0.04,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Master a difficult technique through repetitive practice',
        description: 'Put in the reps on your core craft until it becomes second nature.',
        category: 'craft',
        xpReward: 80
      },
      {
        title: 'Overcome a personal moment of self-doubt with direct action',
        description: 'Face the difficult call or task without hesitation.',
        category: 'discipline',
        xpReward: 60
      }
    ],
    progressionConfig: {
      rankTitles: ['Academy Student', 'Genin', 'Chunin', 'Jonin', 'The Seventh Hokage']
    },
    contentConfig: {
      sourceInspiration: 'Masashi Kishimoto • Naruto Canon',
      motivationalSummary: 'Unshakable faith in yourself and relentless hard work can rewrite any destiny.'
    },
    missionLabel: 'NINJA WAY MISSIONS'
  },

  {
    id: 'goku',
    name: 'Son Goku',
    displayName: 'Son Goku',
    title: "Earth's Greatest Defender",
    subtitle: 'Saiyan Warrior • Limit Breaker',
    archetype: 'Boundless Growth & Cheerful Tenacity',
    tagline: "There's always someone stronger. That's what makes it exciting.",
    description:
      'Embodies joyous dedication to self-transcendence. Sees every ceiling as a temporary floor waiting to be shattered through cheerful hard training.',
    category: 'ANIME_CHARACTER',
    artwork: {
      main: 'characters/goku/character.svg',
      background: 'characters/goku/background.svg',
      thumbnail: 'characters/goku/character.svg',
      objectPosition: 'center 20%'
    },
    defaultNotes: [
      {
            title: "TRAINING",
            content: "Push past your limits every single workout.",
            type: "training",
            rotation: 2.4
      },
      {
            title: "MINDSET",
            content: "There is always someone stronger to learn from.",
            type: "thought",
            rotation: -1.8
      },
      {
            title: "MISSION",
            content: "Eat well, train hard, protect your friends.",
            type: "mission",
            rotation: 1.5
      }
],
    portrayals: [
      {
            id: "goku-anime",
            name: "Son Goku (Super Saiyan)",
            actor: "Anime (Akira Toriyama)",
            tagline: "Apex Martial Artist & Universe Protector",
            mainImage: "characters/goku/anime/character.svg",
            backgroundImage: "characters/goku/anime/background.svg",
            objectPosition: "center 20%"
      }
],
    activePortrayalId: 'goku-anime',
    avatarIcon: 'goku',
    backgroundConfig: {
      backgroundType: 'atmospheric_gradient',
      artworkId: 'goku',
      overlayOpacity: 0.18,
      vignetteStrength: 0.22,
      lightingDirection: 'radial',
      spotlightColor: 'oklch(0.82 0.18 90 / 0.18)',
      atmosphereEffect: 'aurora',
      accentWash: 'oklch(0.85 0.08 240 / 0.10)'
    },
    traits: [
      { name: 'Limit-Breaking Drive', value: 99, description: 'Shattering every perceived ceiling with cheerful grit' },
      { name: 'Joy in Deliberate Practice', value: 98, description: 'Loving the training process more than the applause' },
      { name: 'Unwavering Sportsmanship', value: 94, description: 'Deep respect for challenges and opponents' }
    ],
    principles: [
      {
        id: 'goku-p1',
        statement: 'Embrace limits as invitations to surpass them.',
        category: 'courage',
        context: 'Whenever you hit a wall, get excited: your next level is waiting.'
      },
      {
        id: 'goku-p2',
        statement: 'Train with pure joy and relentless dedication.',
        category: 'discipline',
        context: 'Love the daily reps. The compounding results will astonish you.'
      },
      {
        id: 'goku-p3',
        statement: 'Power comes in response to a need, not a selfish desire.',
        category: 'focus',
        context: 'Anchor your stamina in service to something bigger than yourself.'
      }
    ],
    quotes: [
      {
        id: 'goku-q1',
        quote: "There's always someone stronger. That's what makes it exciting.",
        authorOrSource: 'Son Goku • Dragon Ball Z'
      },
      {
        id: 'goku-q2',
        quote: 'Power comes in response to a need, not a desire. You have to create that need.',
        authorOrSource: 'Goku'
      },
      {
        id: 'goku-q3',
        quote: 'I’d rather be a brainless monkey than a heartless monster.',
        authorOrSource: 'Son Goku'
      }
    ],
    greetings: {
      morning: ['Hey, it’s Goku! Time to stretch and see how far we can push today!', 'Early workout done. Ready to break some personal records!'],
      afternoon: ['Keep your ki centered! Train hard, eat well, and stay focused.', 'Awesome energy today! Let’s keep pushing the boundaries!'],
      evening: ['Great session! Muscles are tired, but spirit is fired up.', 'Eat a massive healthy meal and recover for tomorrow’s reps.'],
      night: ['Good sleep is half the training! Rest up, power down your ki, and recover.', 'Tomorrow we break through the next barrier!']
    },
    theme: {
      id: 'theme-goku',
      name: 'Super Saiyan Gold & Kami Cobalt',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.105 0.01 250)',
        bgSecondary: 'oklch(0.145 0.02 250 / 0.70)',
        bgHover: 'oklch(0.19 0.025 250 / 0.85)',
        textPrimary: 'oklch(0.96 0.004 250)',
        textSecondary: 'oklch(0.72 0.012 250)',
        textMuted: 'oklch(0.52 0.012 250)',
        accent: 'oklch(0.82 0.18 90)',
        accentContrast: 'oklch(0.10 0.01 250)',
        accentGlow: 'oklch(0.82 0.18 90 / 0.25)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.145 0.02 250 / 0.70)'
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
        title: 'Push past a current personal best in your craft or training',
        description: 'Add 15 extra minutes or one additional high-quality sprint.',
        category: 'craft',
        xpReward: 80
      },
      {
        title: 'Approach a challenging project with genuine enthusiasm',
        description: 'Treat the obstacle as an exciting training ground.',
        category: 'physical',
        xpReward: 50
      }
    ],
    progressionConfig: {
      rankTitles: ['Turtle School Student', 'Z Warrior', 'Super Saiyan', 'God of Battle', 'Ultra Instinct Master']
    },
    contentConfig: {
      sourceInspiration: 'Akira Toriyama • Dragon Ball Canon',
      motivationalSummary: 'No ceiling is permanent; with joyful effort and dedication, you can transcend any boundary.'
    },
    missionLabel: 'TRAINING PROTOCOL'
  },

  // ==========================================
  // ORIGINAL ARCHETYPES
  // ==========================================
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
