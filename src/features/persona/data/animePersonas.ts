import type { PersonaDefinition } from '../../../core/types/persona';

export const ANIME_PERSONAS: PersonaDefinition[] = [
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

    id: 'guts',
    name: 'Guts',
    displayName: 'Guts',
    title: 'The Black Swordsman',
    subtitle: 'The Struggler Who Defies Fate',
    archetype: 'Indomitable Defiance & Raw Grit',
    tagline: 'Even if force is exerted upon you, you must push forward. Struggle, contend, endure.',
    description:
      'A lone warrior marked by the Brand of Sacrifice who wages war against demonic horrors and inescapable causality. Wields the massive Dragon Slayer sword with pure human will.',
    category: 'ANIME_CHARACTER',
    artwork: {
      main: 'characters/guts/character.svg',
      background: 'characters/guts/background.svg',
      thumbnail: 'characters/guts/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'STRUGGLE',
        content: 'Struggle, contend, endure. Never surrender to causality. If destiny stands in your way, cut it down.',
        type: 'mission',
        rotation: -2.3
      },
      {
        title: 'ENDURANCE',
        content: 'Pain is just proof that you are still breathing. Keep swinging your blade until the night ends.',
        type: 'focus',
        rotation: 1.7
      },
      {
        title: 'RESOLVE',
        content: 'Do not pray for an easy path. Forge the iron inside you until it shatters mountains.',
        type: 'reminder',
        rotation: -1.2
      }
    ],
    portrayals: [
      {
        id: 'black-swordsman',
        name: 'The Black Swordsman',
        actor: 'Berserk Canon',
        tagline: 'Defier of the God Hand',
        year: '1997',
        mainImage: 'characters/guts/swordsman/character.svg',
        backgroundImage: 'characters/guts/swordsman/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'black-swordsman',
    avatarIcon: 'sword',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'guts',
      overlayOpacity: 0.26,
      vignetteStrength: 0.48,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.60 0.22 25 / 0.22)',
      atmosphereEffect: 'embers',
      accentWash: 'oklch(0.60 0.22 25 / 0.08)'
    },
    traits: [
      { name: 'Indomitable Will', value: 99, description: 'Refuses surrender even when bone, flesh, and destiny shatter' },
      { name: 'Berserk Physicality', value: 98, description: 'Wields the colossal Dragon Slayer with superhuman power' },
      { name: 'Combat Adaptation', value: 96, description: 'Survives lethal odds through pure instinct and tenacity' }
    ],
    principles: [
      {
        id: 'guts-p1',
        statement: 'Never bow your head to supposed gods or fate.',
        category: 'courage',
        context: 'Causality is merely a cage for those who refuse to fight back.'
      },
      {
        id: 'guts-p2',
        statement: 'When you are in the dark, move forward one agonizing step at a time.',
        category: 'discipline',
        context: 'Do not wait for dawn; cut your way through the shadows.'
      },
      {
        id: 'guts-p3',
        statement: 'Action in blood and sweat outweighs passive surrender.',
        category: 'focus',
        context: 'Take up your sword and make reality bend.'
      }
    ],
    quotes: [
      {
        id: 'guts-q1',
        quote: 'Struggle, contend, endure. For that alone is the sword of one who defies death.',
        authorOrSource: 'Berserk'
      },
      {
        id: 'guts-q2',
        quote: 'If you are always worrying about crushing the ants beneath you, you will not be able to walk.',
        authorOrSource: 'Guts'
      },
      {
        id: 'guts-q3',
        quote: 'Even if we painstakingly piece together something lost, it doesn’t mean things will ever go back to how they were.',
        authorOrSource: 'Berserk'
      }
    ],
    greetings: {
      morning: ['Another sunrise survived. Pick up the sword and prepare for the fray.', 'The night was long, but you are still standing.'],
      afternoon: ['Keep swinging. Do not let fatigue make a coward of you.', 'Iron sharpens iron. Push harder.'],
      evening: ['Shadows gather. The brand bleeds, but your grip is firm.', 'Steel yourself for the night watch.'],
      night: ['The demons are out. Stand your ground and cut through the darkness.', 'Endure. Dawn is coming.']
    },
    theme: {
      id: 'theme-guts',
      name: 'Eclipse Slate & Dragon Slayer Crimson',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.085 0.012 25)',
        bgSecondary: 'oklch(0.125 0.016 25 / 0.70)',
        bgHover: 'oklch(0.175 0.022 25 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 25)',
        textSecondary: 'oklch(0.70 0.015 25)',
        textMuted: 'oklch(0.50 0.015 25)',
        accent: 'oklch(0.65 0.24 25)',
        accentContrast: 'oklch(0.98 0 0)',
        accentGlow: 'oklch(0.65 0.24 25 / 0.28)',
        border: 'oklch(1 0 0 / 0.09)',
        cardBg: 'oklch(0.125 0.016 25 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.26,
      grainOpacity: 0.06,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Intense physical endurance workout',
        description: 'Push your body until weakness leaves the system.',
        category: 'physical',
        xpReward: 80
      },
      {
        title: 'Uninterrupted deep struggle sprint (90 mins)',
        description: 'Confront the heaviest beast on your backlog without flinching.',
        category: 'focus',
        xpReward: 100
      }
    ],
    progressionConfig: {
      rankTitles: ['Mercenary Stray', 'Band of the Hawk Raider', 'Hundred Man Slayer', 'The Black Swordsman', 'The Struggler']
    },
    contentConfig: {
      sourceInspiration: 'Berserk • Kentaro Miura Canon',
      motivationalSummary: 'Relentless defiance against impossible odds turns mortal suffering into mythic triumph.'
    },
    missionLabel: 'STRUGGLER RECORD'
  },

  {
    id: 'thorfinn',
    name: 'Thorfinn',
    displayName: 'Thorfinn Karlsefni',
    title: 'The Pacifist Warrior',
    subtitle: 'A True Warrior Needs No Sword',
    archetype: 'Transcendence of Violence & Inner Peace',
    tagline: 'I have no enemies. No one has any enemies.',
    description:
      'A former child assassin consumed by vengeance who awakened to the ultimate truth of humanity: true strength is building peace, bearing hardship, and having no enemies.',
    category: 'ANIME_CHARACTER',
    artwork: {
      main: 'characters/thorfinn/character.svg',
      background: 'characters/thorfinn/background.svg',
      thumbnail: 'characters/thorfinn/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'TRUE WARRIOR',
        content: 'I have no enemies. No one has any enemies. A true warrior needs no sword.',
        type: 'mission',
        rotation: -1.4
      },
      {
        title: 'CREATION',
        content: 'It is easy to destroy with anger. It takes true courage to till the soil and build something that lasts.',
        type: 'focus',
        rotation: 1.6
      },
      {
        title: 'PATIENCE',
        content: 'Endure the blows without returning hate. Walk away from unnecessary battles and keep your heart clear.',
        type: 'reminder',
        rotation: -0.8
      }
    ],
    portrayals: [
      {
        id: 'farmland-thorfinn',
        name: 'Farmland Thorfinn',
        actor: 'Vinland Saga',
        tagline: 'The Pacifist of Ketil’s Farm',
        year: '2023',
        mainImage: 'characters/thorfinn/farmland/character.svg',
        backgroundImage: 'characters/thorfinn/farmland/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'farmland-thorfinn',
    avatarIcon: 'shield',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'thorfinn',
      overlayOpacity: 0.20,
      vignetteStrength: 0.38,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.75 0.16 85 / 0.20)',
      atmosphereEffect: 'aurora',
      accentWash: 'oklch(0.75 0.16 85 / 0.08)'
    },
    traits: [
      { name: 'Moral Transcendence', value: 99, description: 'Complete liberation from vengeance, anger, and petty rivalries' },
      { name: 'Unyielding Endurance', value: 97, description: 'Endures 100 strikes without hatred or raising a hand in violence' },
      { name: 'Inner Stillness', value: 95, description: 'Maintains profound equanimity in the presence of hostile provocation' }
    ],
    principles: [
      {
        id: 'thorfinn-p1',
        statement: 'No one in this world is your enemy.',
        category: 'discipline',
        context: 'Recognize the shared humanity in all people. Hate only burns the vessel.'
      },
      {
        id: 'thorfinn-p2',
        statement: 'Violence is the failure of imagination and patience.',
        category: 'courage',
        context: 'Seek peaceful solutions with ten times the effort of warfare.'
      },
      {
        id: 'thorfinn-p3',
        statement: 'Till the land and build a sanctuary where people can live without fear.',
        category: 'mastery',
        context: 'Pour your energy into constructive creation, not destruction.'
      }
    ],
    quotes: [
      {
        id: 'thorfinn-q1',
        quote: 'I have no enemies.',
        authorOrSource: 'Vinland Saga Season 2'
      },
      {
        id: 'thorfinn-q2',
        quote: 'A true warrior doesn’t need a sword.',
        authorOrSource: 'Thors & Thorfinn'
      },
      {
        id: 'thorfinn-q3',
        quote: 'You don’t have enemies. No one has any enemies. There is no one in this world that you need to hurt.',
        authorOrSource: 'Thors'
      }
    ],
    greetings: {
      morning: ['Dawn touches the wheat fields. Begin today’s honest labor with gratitude.', 'Peace begins with your first breath.'],
      afternoon: ['Till the soil with steady hands. Quiet labor heals the soul.', 'Stay patient when tension rises.'],
      evening: ['The harvest is earned. Rest your tired hands with a peaceful heart.', 'Let go of any resentment before twilight.'],
      night: ['Calm under the northern sky. Sleep with zero malice in your mind.', 'Tomorrow we build anew.']
    },
    theme: {
      id: 'theme-thorfinn',
      name: 'Vinland Earth & Golden Harvest',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.095 0.015 80)',
        bgSecondary: 'oklch(0.135 0.02 80 / 0.70)',
        bgHover: 'oklch(0.185 0.025 80 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 80)',
        textSecondary: 'oklch(0.72 0.02 80)',
        textMuted: 'oklch(0.52 0.02 80)',
        accent: 'oklch(0.78 0.16 85)',
        accentContrast: 'oklch(0.12 0.01 80)',
        accentGlow: 'oklch(0.78 0.16 85 / 0.24)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.135 0.02 80 / 0.70)'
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
        title: 'Practice total non-reactivity during conflict',
        description: 'Respond with calm composure rather than defensive anger.',
        category: 'discipline',
        xpReward: 75
      },
      {
        title: 'Complete a session of constructive creation',
        description: 'Build something positive that adds value to someone else.',
        category: 'craft',
        xpReward: 85
      }
    ],
    progressionConfig: {
      rankTitles: ['Vengeful Dagger', 'Ketil Farm Laborer', 'Awakened Freeman', 'Vinland Pathfinder', 'True Warrior']
    },
    contentConfig: {
      sourceInspiration: 'Vinland Saga • Makoto Yukimura Canon',
      motivationalSummary: 'True strength transcends violence; real power is the ability to build peace and have no enemies.'
    },
    missionLabel: 'FARMLAND COVENANT'
  },

  {
    id: 'eren-yeager',
    name: 'Eren Yeager',
    displayName: 'Eren Yeager',
    title: 'The Attack Titan',
    subtitle: 'The Seeker of Absolute Freedom',
    archetype: 'Unstoppable Momentum & Relentless Resolve',
    tagline: 'If you win, you live. If you lose, you die. If you do not fight, you cannot win. Tatakae.',
    description:
      'Driven by an uncompromising desire for freedom, Eren breaks through every cage and boundary erected to contain him. Marches relentlessly toward the horizon.',
    category: 'ANIME_CHARACTER',
    artwork: {
      main: 'characters/eren-yeager/character.svg',
      background: 'characters/eren-yeager/background.svg',
      thumbnail: 'characters/eren-yeager/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'TATAKAE',
        content: 'If you win, you live. If you do not fight, you cannot win. Keep moving forward until the objective is won.',
        type: 'mission',
        rotation: -2.0
      },
      {
        title: 'FREEDOM',
        content: 'I will keep moving forward until all my enemies are destroyed. Refuse any cage that limits your horizon.',
        type: 'focus',
        rotation: 1.9
      },
      {
        title: 'MOMENTUM',
        content: 'Hesitation seals defeat. Tear down the wall between where you are and where you must be.',
        type: 'reminder',
        rotation: -1.5
      }
    ],
    portrayals: [
      {
        id: 'attack-titan',
        name: 'The Attack Titan',
        actor: 'Attack on Titan Final Season',
        tagline: 'The Founder & Liberator',
        year: '2020',
        mainImage: 'characters/eren-yeager/titan/character.svg',
        backgroundImage: 'characters/eren-yeager/titan/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'attack-titan',
    avatarIcon: 'flame',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'eren-yeager',
      overlayOpacity: 0.24,
      vignetteStrength: 0.45,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.68 0.20 155 / 0.20)',
      atmosphereEffect: 'embers',
      accentWash: 'oklch(0.68 0.20 155 / 0.08)'
    },
    traits: [
      { name: 'Relentless Drive', value: 99, description: 'Moves forward with unstoppable kinetic momentum toward freedom' },
      { name: 'Titan Willpower', value: 98, description: 'Shatters physical limits and pain barriers to achieve objectives' },
      { name: 'Unfiltered Freedom', value: 97, description: 'Rejects all cages, societal constraints, and predetermined fates' }
    ],
    principles: [
      {
        id: 'eren-p1',
        statement: 'Tatakae: Fight for what you hold sacred.',
        category: 'courage',
        context: 'Those who do not fight have already conceded their liberty.'
      },
      {
        id: 'eren-p2',
        statement: 'Never accept confinement or dictated limitations.',
        category: 'discipline',
        context: 'Tear down the walls in your mind before challenging the world.'
      },
      {
        id: 'eren-p3',
        statement: 'The moment you stop moving forward, you lose.',
        category: 'focus',
        context: 'Keep your momentum alive through every storm.'
      }
    ],
    quotes: [
      {
        id: 'eren-q1',
        quote: 'If you win, you live. If you lose, you die. If you don’t fight, you can’t win!',
        authorOrSource: 'Attack on Titan'
      },
      {
        id: 'eren-q2',
        quote: 'I will keep moving forward. Until my enemies are destroyed.',
        authorOrSource: 'Eren Yeager'
      },
      {
        id: 'eren-q3',
        quote: 'Ever since I was born, there has been this wall. What is beyond it? I have to see it.',
        authorOrSource: 'Attack on Titan'
      }
    ],
    greetings: {
      morning: ['Wake up. The walls are still standing. Break through them today.', 'Move forward. No excuses.'],
      afternoon: ['Do not slow down. Momentum is your greatest weapon.', 'Push through the obstacles.'],
      evening: ['The day is fading, but the fire inside burns hotter.', 'Refuse to surrender your ground.'],
      night: ['Look past the horizon. Tomorrow we march again.', 'Tatakae.']
    },
    theme: {
      id: 'theme-eren-yeager',
      name: 'Wall Maria Emerald & Attack Titan Amber',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.09 0.015 150)',
        bgSecondary: 'oklch(0.13 0.02 150 / 0.70)',
        bgHover: 'oklch(0.18 0.025 150 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 150)',
        textSecondary: 'oklch(0.70 0.02 150)',
        textMuted: 'oklch(0.50 0.02 150)',
        accent: 'oklch(0.70 0.20 155)',
        accentContrast: 'oklch(0.10 0.01 150)',
        accentGlow: 'oklch(0.70 0.20 155 / 0.25)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.13 0.02 150 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.24,
      grainOpacity: 0.05,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Attack your most intimidating task head-on',
        description: 'Tackle the central barrier without procrastination.',
        category: 'focus',
        xpReward: 80
      },
      {
        title: '60-minute relentless deep work sprint',
        description: 'Lock in and produce results with zero interruptions.',
        category: 'discipline',
        xpReward: 90
      }
    ],
    progressionConfig: {
      rankTitles: ['104th Cadet', 'Scout Vanguard', 'Titan Shifter', 'Liberator of Paradis', 'The Attack Titan']
    },
    contentConfig: {
      sourceInspiration: 'Attack on Titan • Hajime Isayama Canon',
      motivationalSummary: 'Unshakable will and relentless forward momentum tear down any barrier to human freedom.'
    },
    missionLabel: 'SCOUT DIRECTIVES'
  },

  {
    id: 'levi-ackerman',
    name: 'Levi Ackerman',
    displayName: 'Levi Ackerman',
    title: 'Humanity’s Strongest Soldier',
    subtitle: 'Captain of the Special Operations Squad',
    archetype: 'Lethal Discipline & Clean Execution',
    tagline: 'Make the decision with no regrets. Believe in yourself, or believe in your comrades.',
    description:
      'The absolute pinnacle of combat efficiency, tactical agility, and exacting discipline. Slices through towering chaos with surgical perfection and spotless standards.',
    category: 'ANIME_CHARACTER',
    artwork: {
      main: 'characters/levi-ackerman/character.svg',
      background: 'characters/levi-ackerman/background.svg',
      thumbnail: 'characters/levi-ackerman/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'DISCIPLINE',
        content: 'Make the decision with no regrets. Choose the option you can live with, and execute without hesitation.',
        type: 'mission',
        rotation: -1.5
      },
      {
        title: 'PRECISION',
        content: 'Clean environment, clean execution. Remove dust and disorder before taking flight.',
        type: 'focus',
        rotation: 2.0
      },
      {
        title: 'FOCUS',
        content: 'No one knows the outcome beforehand. Trust your blade, commit completely, and cut deep.',
        type: 'reminder',
        rotation: -0.9
      }
    ],
    portrayals: [
      {
        id: 'captain-levi',
        name: 'Captain Levi',
        actor: 'Attack on Titan',
        tagline: 'Special Operations Squad Leader',
        year: '2013',
        mainImage: 'characters/levi-ackerman/captain/character.svg',
        backgroundImage: 'characters/levi-ackerman/captain/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'captain-levi',
    avatarIcon: 'sword',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'levi-ackerman',
      overlayOpacity: 0.22,
      vignetteStrength: 0.42,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.72 0.14 195 / 0.20)',
      atmosphereEffect: 'rain',
      accentWash: 'oklch(0.72 0.14 195 / 0.08)'
    },
    traits: [
      { name: 'Combat Efficiency', value: 99, description: 'Executes high-speed tactical maneuvers with zero wasted motion' },
      { name: 'Razor Focus', value: 98, description: 'Cuts through emotional clutter to make cold, calculated decisions' },
      { name: 'Relentless Cleanliness', value: 96, description: 'Demands spotless order and disciplined hygiene in all quarters' }
    ],
    principles: [
      {
        id: 'levi-p1',
        statement: 'The only thing we are allowed to do is believe we will not regret the choice we made.',
        category: 'discipline',
        context: 'Make your call, own it completely, and never look back with excuses.'
      },
      {
        id: 'levi-p2',
        statement: 'Order in your quarters translates directly to order on the battlefield.',
        category: 'focus',
        context: 'Eliminate physical and digital chaos before undertaking serious work.'
      },
      {
        id: 'levi-p3',
        statement: 'Speed and precision neutralize overwhelming size.',
        category: 'mastery',
        context: 'A sharp, disciplined strike overcomes massive obstacles.'
      }
    ],
    quotes: [
      {
        id: 'levi-q1',
        quote: 'The only thing we’re allowed to do is believe that we won’t regret the choice we made.',
        authorOrSource: 'Levi Ackerman'
      },
      {
        id: 'levi-q2',
        quote: 'Give up on your dreams and die for us. Lead the recruits straight into hell.',
        authorOrSource: 'Attack on Titan'
      },
      {
        id: 'levi-q3',
        quote: 'A clean room is a sharp mind.',
        authorOrSource: 'Captain Levi'
      }
    ],
    greetings: {
      morning: ['Your desk is filthy. Clean it, grab your blades, and get ready.', 'Early discipline prevents messy casualties.'],
      afternoon: ['Maintain sector readiness. Do not get sloppy just because the sun is high.', 'Cut through the drift.'],
      evening: ['Inspect your gear. Tomorrow requires razor sharpness.', 'Clean work on the field today.'],
      night: ['Quiet down. Sleep is mandatory for physical precision tomorrow.', 'Rest. No regrets.']
    },
    theme: {
      id: 'theme-levi-ackerman',
      name: 'Survey Corps Steel & Scout Teal',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.09 0.015 200)',
        bgSecondary: 'oklch(0.13 0.02 200 / 0.70)',
        bgHover: 'oklch(0.18 0.025 200 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 200)',
        textSecondary: 'oklch(0.70 0.02 200)',
        textMuted: 'oklch(0.50 0.02 200)',
        accent: 'oklch(0.74 0.14 195)',
        accentContrast: 'oklch(0.10 0.01 200)',
        accentGlow: 'oklch(0.74 0.14 195 / 0.24)',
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
        title: 'Deep clean and organize your physical workspace',
        description: 'Remove all clutter, wipe surfaces, and restore total order.',
        category: 'discipline',
        xpReward: 60
      },
      {
        title: 'Execute a complex task with zero revisions or defects',
        description: 'Aim for surgical perfection on the very first pass.',
        category: 'craft',
        xpReward: 90
      }
    ],
    progressionConfig: {
      rankTitles: ['Underground Scavenger', 'Scout Recruit', 'Squad Member', 'Special Ops Captain', 'Humanity’s Strongest']
    },
    contentConfig: {
      sourceInspiration: 'Attack on Titan • Special Operations Squad Canon',
      motivationalSummary: 'Uncompromising standards, surgical speed, and decisions without regret overcome any giant.'
    },
    missionLabel: 'SPECIAL OPS LOG'
  },

  {
    id: 'itachi',
    name: 'Itachi Uchiha',
    displayName: 'Itachi Uchiha',
    title: 'The Shadow Guardian',
    subtitle: 'Silent Martyr of the Hidden Leaf',
    archetype: 'Ultimate Sacrifice & Detached Wisdom',
    tagline: 'Those who cannot acknowledge themselves will eventually fail.',
    description:
      'A prodigy of the Sharingan who bore the unbearable burden of hatred and betrayal to preserve peace from the shadows. Transcends ego, pride, and personal comfort.',
    category: 'ANIME_CHARACTER',
    artwork: {
      main: 'characters/itachi/character.svg',
      background: 'characters/itachi/background.svg',
      thumbnail: 'characters/itachi/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'SACRIFICE',
        content: 'Self-sacrifice is the hallmark of a true shinobi. Carry the burden in silence and protect what truly matters.',
        type: 'mission',
        rotation: -2.0
      },
      {
        title: 'HUMILITY',
        content: 'Those who cannot acknowledge themselves will eventually fail. See your true self without vanity.',
        type: 'focus',
        rotation: 1.5
      },
      {
        title: 'CLARITY',
        content: 'People live their lives bound by what they accept as correct and true. Look past the illusion.',
        type: 'reminder',
        rotation: -1.1
      }
    ],
    portrayals: [
      {
        id: 'akatsuki-itachi',
        name: 'Akatsuki Itachi',
        actor: 'Naruto Shippuden',
        tagline: 'Wielder of the Mangekyo Sharingan',
        year: '2007',
        mainImage: 'characters/itachi/akatsuki/character.svg',
        backgroundImage: 'characters/itachi/akatsuki/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'akatsuki-itachi',
    avatarIcon: 'eye',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'itachi',
      overlayOpacity: 0.25,
      vignetteStrength: 0.45,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.62 0.25 25 / 0.22)',
      atmosphereEffect: 'mist',
      accentWash: 'oklch(0.62 0.25 25 / 0.08)'
    },
    traits: [
      { name: 'Tactical Wisdom', value: 99, description: 'Understands geopolitical consequences decades before others perceive the threat' },
      { name: 'Emotional Transcendence', value: 98, description: 'Bears universal condemnation to preserve the greater good in secret' },
      { name: 'Genjutsu Mastery', value: 97, description: 'Manipulates perception and illusion with supreme psychological insight' }
    ],
    principles: [
      {
        id: 'itachi-p1',
        statement: 'Bear the blame and the shadow so the village may walk in the light.',
        category: 'courage',
        context: 'True heroism requires zero applause and total selfless resolve.'
      },
      {
        id: 'itachi-p2',
        statement: 'True strength is forged in silent endurance, not boastful display.',
        category: 'discipline',
        context: 'Let your achievements speak through results, never vanity.'
      },
      {
        id: 'itachi-p3',
        statement: 'Do not judge reality by your own narrow preconceptions.',
        category: 'focus',
        context: 'Look deeper into human motivation before drawing conclusions.'
      }
    ],
    quotes: [
      {
        id: 'itachi-q1',
        quote: 'Those who cannot acknowledge themselves will eventually fail.',
        authorOrSource: 'Itachi Uchiha'
      },
      {
        id: 'itachi-q2',
        quote: 'People live their lives bound by what they accept as correct and true. That is how they define reality.',
        authorOrSource: 'Naruto Shippuden'
      },
      {
        id: 'itachi-q3',
        quote: 'Even the strongest of opponents always has a weakness.',
        authorOrSource: 'Itachi Uchiha'
      }
    ],
    greetings: {
      morning: ['Crows scatter at dawn. See the reality of today without illusion.', 'Begin with calm introspection.'],
      afternoon: ['Maintain your focus through the midday glare. Truth requires patience.', 'Stay centered.'],
      evening: ['The moon rises. Review your actions through the lens of clarity.', 'Night favors the watchful.'],
      night: ['Under the Tsukuyomi moon, reflect in absolute silence.', 'Rest now. Your burden is carried honorably.']
    },
    theme: {
      id: 'theme-itachi',
      name: 'Uchiha Crow & Tsukuyomi Crimson',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.085 0.015 25)',
        bgSecondary: 'oklch(0.125 0.02 25 / 0.70)',
        bgHover: 'oklch(0.175 0.025 25 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 25)',
        textSecondary: 'oklch(0.70 0.02 25)',
        textMuted: 'oklch(0.50 0.02 25)',
        accent: 'oklch(0.62 0.25 25)',
        accentContrast: 'oklch(0.98 0 0)',
        accentGlow: 'oklch(0.62 0.25 25 / 0.28)',
        border: 'oklch(1 0 0 / 0.09)',
        cardBg: 'oklch(0.125 0.02 25 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.25,
      grainOpacity: 0.05,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Perform a crucial task quietly without seeking recognition',
        description: 'Complete high-impact work purely for the mission’s sake.',
        category: 'discipline',
        xpReward: 70
      },
      {
        title: 'Analyze a complex dilemma from three opposing perspectives',
        description: 'Shatter cognitive biases before making your decision.',
        category: 'focus',
        xpReward: 85
      }
    ],
    progressionConfig: {
      rankTitles: ['Genin Prodigy', 'Chunin Captain', 'Anbu Leader', 'Akatsuki Rogue', 'Silent Guardian of Konoha']
    },
    contentConfig: {
      sourceInspiration: 'Naruto Shippuden • Masashi Kishimoto Canon',
      motivationalSummary: 'Selfless sacrifice, profound self-awareness, and calm clarity turn darkness into lasting light.'
    },
    missionLabel: 'UCHIHA CODEX'
  },

  {
    id: 'sasuke',
    name: 'Sasuke Uchiha',
    displayName: 'Sasuke Uchiha',
    title: 'The Avenger of the Sharingan',
    subtitle: 'Lone Seeker of Absolute Truth & Power',
    archetype: 'Burning Independence & Uncompromising Ambition',
    tagline: 'My dream doesn’t exist in the future. It lies in the past. That’s the only place it exists.',
    description:
      'A solitary prodigy driven by fierce pride, electric speed, and uncompromising ambition. Forges his own path away from consensus and strikes with lightning precision.',
    category: 'ANIME_CHARACTER',
    artwork: {
      main: 'characters/sasuke/character.svg',
      background: 'characters/sasuke/background.svg',
      thumbnail: 'characters/sasuke/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'RESOLVE',
        content: 'Sever the chains of complacency. Do not compromise your ambition for comfort. Forge your destiny in fire.',
        type: 'mission',
        rotation: -1.8
      },
      {
        title: 'CHIDORI',
        content: 'Concentrate all your power into a single pinpoint strike. Diffuse energy is wasted energy.',
        type: 'focus',
        rotation: 2.2
      },
      {
        title: 'INDEPENDENCE',
        content: 'Do not follow the herd. Walk the difficult road alone if that is what truth requires.',
        type: 'reminder',
        rotation: -1.0
      }
    ],
    portrayals: [
      {
        id: 'hebi-sasuke',
        name: 'Hebi Sasuke',
        actor: 'Naruto Shippuden',
        tagline: 'Leader of Taka & Avenger',
        year: '2008',
        mainImage: 'characters/sasuke/hebi/character.svg',
        backgroundImage: 'characters/sasuke/hebi/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'hebi-sasuke',
    avatarIcon: 'zap',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'sasuke',
      overlayOpacity: 0.24,
      vignetteStrength: 0.44,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.70 0.24 280 / 0.22)',
      atmosphereEffect: 'aurora',
      accentWash: 'oklch(0.70 0.24 280 / 0.08)'
    },
    traits: [
      { name: 'Lightning Precision', value: 99, description: 'Focuses immense chakra and energy into singular, fatal strikes' },
      { name: 'Relentless Ambition', value: 98, description: 'Refuses to let any opponent or obstacle stand above his ceiling' },
      { name: 'Fierce Independence', value: 96, description: 'Carves his own solitary path irrespective of societal dogma' }
    ],
    principles: [
      {
        id: 'sasuke-p1',
        statement: 'Concentrate your energy into a singular, devastating strike.',
        category: 'discipline',
        context: 'Scattered effort yields mediocre results. Focus like Chidori.'
      },
      {
        id: 'sasuke-p2',
        statement: 'Never accept second best when absolute supremacy is within reach.',
        category: 'courage',
        context: 'Compromise is the luxury of the weak. Demand excellence.'
      },
      {
        id: 'sasuke-p3',
        statement: 'Walk your own path, even if you must walk it alone.',
        category: 'mastery',
        context: 'Do not seek validation from the crowd.'
      }
    ],
    quotes: [
      {
        id: 'sasuke-q1',
        quote: 'Having too many bonds causes one to lose focus, weakening their strongest wish, their greatest desire.',
        authorOrSource: 'Sasuke Uchiha'
      },
      {
        id: 'sasuke-q2',
        quote: 'I have long since closed my eyes... My only goal is in the darkness.',
        authorOrSource: 'Naruto Shippuden'
      },
      {
        id: 'sasuke-q3',
        quote: 'I will walk my own path.',
        authorOrSource: 'Sasuke Uchiha'
      }
    ],
    greetings: {
      morning: ['Draw your blade. Waste no time on pleasantries.', 'Focus your chakra on the prime target.'],
      afternoon: ['Chidori requires pure concentration. Filter out the noise.', 'Keep moving forward.'],
      evening: ['Review today’s strikes. Eradicate every imperfection.', 'Solitude sharpens the blade.'],
      night: ['The storm gathers. Master the lightning in the dark.', 'Rest lightly. Tomorrow demands more.']
    },
    theme: {
      id: 'theme-sasuke',
      name: 'Chidori Electric Indigo & Susanoo Violet',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.09 0.02 280)',
        bgSecondary: 'oklch(0.13 0.025 280 / 0.70)',
        bgHover: 'oklch(0.18 0.035 280 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 280)',
        textSecondary: 'oklch(0.72 0.02 280)',
        textMuted: 'oklch(0.50 0.02 280)',
        accent: 'oklch(0.70 0.24 280)',
        accentContrast: 'oklch(0.98 0 0)',
        accentGlow: 'oklch(0.70 0.24 280 / 0.26)',
        border: 'oklch(1 0 0 / 0.09)',
        cardBg: 'oklch(0.13 0.025 280 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.24,
      grainOpacity: 0.05,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Channel singular focus into one demanding project',
        description: 'Execute without checking notifications or switching tabs.',
        category: 'focus',
        xpReward: 75
      },
      {
        title: 'Eliminate one dependency that slows your speed',
        description: 'Take full autonomous ownership of a major deliverable.',
        category: 'discipline',
        xpReward: 85
      }
    ],
    progressionConfig: {
      rankTitles: ['Academy Prodigy', 'Rookie of the Year', 'Chidori Specialist', 'Susanoo Awakened', 'The Supporting Kage']
    },
    contentConfig: {
      sourceInspiration: 'Naruto Shippuden • Uchiha Clan Canon',
      motivationalSummary: 'Relentless focus, lightning precision, and fierce independence turn adversity into absolute mastery.'
    },
    missionLabel: 'AVENGER DOSSIER'
  },

  {
    id: 'lelouch',
    name: 'Lelouch Lamperouge',
    displayName: 'Lelouch Lamperouge',
    title: 'Zero',
    subtitle: 'Mastermind of the Black Knights',
    archetype: 'Strategic Genius & The Mask of Revolution',
    tagline: 'The only ones who should kill are those who are prepared to be killed.',
    description:
      'A tactical prodigy who commands the world’s greatest geopolitical chessboard. Uses high intellect, dramatic flair, and absolute commitment to tear down tyranny.',
    category: 'ANIME_CHARACTER',
    artwork: {
      main: 'characters/lelouch/character.svg',
      background: 'characters/lelouch/background.svg',
      thumbnail: 'characters/lelouch/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'CHECKMATE',
        content: 'The only ones who should kill are those who are prepared to be killed. Play the board to victory.',
        type: 'mission',
        rotation: -2.1
      },
      {
        title: 'STRATEGY',
        content: 'If the king does not lead, how can he expect his subordinates to follow? Step onto the frontline.',
        type: 'focus',
        rotation: 1.8
      },
      {
        title: 'CALCULATION',
        content: 'Anticipate your opponent’s reaction to your reaction. The entire sequence must be locked down.',
        type: 'reminder',
        rotation: -1.4
      }
    ],
    portrayals: [
      {
        id: 'zero',
        name: 'Zero',
        actor: 'Code Geass',
        tagline: 'Leader of the Black Knights',
        year: '2006',
        mainImage: 'characters/lelouch/zero/character.svg',
        backgroundImage: 'characters/lelouch/zero/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'zero',
    avatarIcon: 'crown',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'lelouch',
      overlayOpacity: 0.24,
      vignetteStrength: 0.42,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.68 0.26 310 / 0.22)',
      atmosphereEffect: 'aurora',
      accentWash: 'oklch(0.68 0.26 310 / 0.08)'
    },
    traits: [
      { name: 'Grandmaster Intellect', value: 99, description: 'Calculates entire battle timelines and human psychology 10 moves ahead' },
      { name: 'Charismatic Command', value: 98, description: 'Inspires total devotion and coordinates massive operations flawlessly' },
      { name: 'Unflinching Commitment', value: 97, description: 'Willing to shoulder the burden of villainy to achieve ultimate liberation' }
    ],
    principles: [
      {
        id: 'lelouch-p1',
        statement: 'If the king does not lead, his subjects will not follow.',
        category: 'discipline',
        context: 'True leadership requires bearing the maximum personal risk.'
      },
      {
        id: 'lelouch-p2',
        statement: 'Sacrifice must serve an undeniable strategic breakthrough.',
        category: 'focus',
        context: 'Never waste resources or morale on superficial skirmishes.'
      },
      {
        id: 'lelouch-p3',
        statement: 'The only ones who should kill are those who are prepared to be killed.',
        category: 'courage',
        context: 'Hold yourself to the exact same consequences you impose on the world.'
      }
    ],
    quotes: [
      {
        id: 'lelouch-q1',
        quote: 'The only ones who should kill are those who are prepared to be killed.',
        authorOrSource: 'Code Geass'
      },
      {
        id: 'lelouch-q2',
        quote: 'If the king does not lead, how can he expect his subordinates to follow?',
        authorOrSource: 'Lelouch Lamperouge'
      },
      {
        id: 'lelouch-q3',
        quote: 'I, Lelouch vi Britannia, command you: Obey me, world!',
        authorOrSource: 'Code Geass R2'
      }
    ],
    greetings: {
      morning: ['The board is set. Survey the pieces and initiate the opening gambit.', 'Victory begins in the opening moves.'],
      afternoon: ['Maintain positional pressure. Force the opponent into check.', 'Execute the calculated sequence.'],
      evening: ['Assess today’s captured squares. Consolidate your position.', 'The revolution proceeds on schedule.'],
      night: ['In quiet darkness, formulate tomorrow’s master strategy.', 'Checkmate is only a matter of time.']
    },
    theme: {
      id: 'theme-lelouch',
      name: 'Black Knights Royal Amethyst & Gold',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.09 0.02 310)',
        bgSecondary: 'oklch(0.135 0.025 310 / 0.70)',
        bgHover: 'oklch(0.185 0.035 310 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 310)',
        textSecondary: 'oklch(0.72 0.02 310)',
        textMuted: 'oklch(0.50 0.02 310)',
        accent: 'oklch(0.68 0.26 310)',
        accentContrast: 'oklch(0.98 0 0)',
        accentGlow: 'oklch(0.68 0.26 310 / 0.26)',
        border: 'oklch(1 0 0 / 0.09)',
        cardBg: 'oklch(0.135 0.025 310 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.24,
      grainOpacity: 0.05,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Map out a 4-step strategic plan for a major milestone',
        description: 'Anticipate risks, dependencies, and countermoves.',
        category: 'focus',
        xpReward: 75
      },
      {
        title: 'Assume personal frontline leadership on a tough project',
        description: 'Lead by example and set the standard for the team.',
        category: 'discipline',
        xpReward: 85
      }
    ],
    progressionConfig: {
      rankTitles: ['Exiled Prince', 'Chess Hustler', 'Zero', 'Supreme Leader of the Black Knights', 'The 99th Emperor']
    },
    contentConfig: {
      sourceInspiration: 'Code Geass • Sunrise Canon',
      motivationalSummary: 'Grandmaster strategy, charismatic leadership, and absolute conviction reshape reality.'
    },
    missionLabel: 'ZERO DIRECTIVES'
  },

  {
    id: 'light-yagami',
    name: 'Light Yagami',
    displayName: 'Light Yagami',
    title: 'Kira',
    subtitle: 'The Architect of the New World',
    archetype: 'Intellectual Supremacy & Methodical Execution',
    tagline: 'I will become the god of a new world.',
    description:
      'An honors student of terrifying intellect and methodical discipline who wages a silent psychological war to reshape reality. Leaves zero margin for human error.',
    category: 'ANIME_CHARACTER',
    artwork: {
      main: 'characters/light-yagami/character.svg',
      background: 'characters/light-yagami/background.svg',
      thumbnail: 'characters/light-yagami/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'DOMINANCE',
        content: 'Master the details. Methodical planning and unshakeable discipline dictate who rules the outcome.',
        type: 'mission',
        rotation: -1.7
      },
      {
        title: 'PLANNING',
        content: 'Everything is proceeding exactly according to plan. Calculate every move to the millisecond.',
        type: 'focus',
        rotation: 1.9
      },
      {
        title: 'DISCIPLINE',
        content: 'Never show your hand. Let your public discipline conceal your private ambition.',
        type: 'reminder',
        rotation: -1.0
      }
    ],
    portrayals: [
      {
        id: 'kira',
        name: 'Kira',
        actor: 'Death Note',
        tagline: 'The God of the New World',
        year: '2006',
        mainImage: 'characters/light-yagami/kira/character.svg',
        backgroundImage: 'characters/light-yagami/kira/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'kira',
    avatarIcon: 'book',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'light-yagami',
      overlayOpacity: 0.25,
      vignetteStrength: 0.44,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.65 0.25 20 / 0.22)',
      atmosphereEffect: 'none',
      accentWash: 'oklch(0.65 0.25 20 / 0.08)'
    },
    traits: [
      { name: 'Meticulous Intellect', value: 99, description: 'Spots micro-inconsistencies and controls variables with mathematical precision' },
      { name: 'Psychological Deduction', value: 98, description: 'Anticipates human deception and turns opponents’ moves against them' },
      { name: 'Flawless Facade', value: 97, description: 'Maintains pristine public discipline while executing ruthless private agendas' }
    ],
    principles: [
      {
        id: 'light-p1',
        statement: 'Plan every contingency before taking the first step.',
        category: 'discipline',
        context: 'An unexpected variable is merely the result of lazy preparation.'
      },
      {
        id: 'light-p2',
        statement: 'In all things, you cannot win with defense alone; you must attack.',
        category: 'courage',
        context: 'Take proactive control of the narrative and the board.'
      },
      {
        id: 'light-p3',
        statement: 'Never act under the influence of panic or flattery.',
        category: 'focus',
        context: 'Cold logic must govern every keystroke and spoken word.'
      }
    ],
    quotes: [
      {
        id: 'light-q1',
        quote: 'I will become the god of a new world.',
        authorOrSource: 'Death Note'
      },
      {
        id: 'light-q2',
        quote: 'In all things, one cannot win with defense alone. To win, you must attack.',
        authorOrSource: 'Light Yagami'
      },
      {
        id: 'light-q3',
        quote: 'Exactly as planned.',
        authorOrSource: 'Death Note'
      }
    ],
    greetings: {
      morning: ['Open the ledger. Today’s schedule must be executed with mathematical precision.', 'Zero margin for error.'],
      afternoon: ['Maintain the flawless exterior. Let cold intellect steer the work.', 'The plan proceeds without deviation.'],
      evening: ['Review the results. Everything must fall into place.', 'Consistency builds absolute dominion.'],
      night: ['The world sleeps in ignorance. Write the future in silence.', 'Everything is proceeding according to plan.']
    },
    theme: {
      id: 'theme-light-yagami',
      name: 'Death Note Obsidian & Kira Crimson',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.085 0.015 20)',
        bgSecondary: 'oklch(0.125 0.02 20 / 0.70)',
        bgHover: 'oklch(0.175 0.025 20 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 20)',
        textSecondary: 'oklch(0.70 0.02 20)',
        textMuted: 'oklch(0.50 0.02 20)',
        accent: 'oklch(0.65 0.25 20)',
        accentContrast: 'oklch(0.98 0 0)',
        accentGlow: 'oklch(0.65 0.25 20 / 0.28)',
        border: 'oklch(1 0 0 / 0.09)',
        cardBg: 'oklch(0.125 0.02 20 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.24,
      grainOpacity: 0.05,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Plan tomorrow’s schedule down to the exact hour',
        description: 'Eliminate all ambiguity and map every operational window.',
        category: 'discipline',
        xpReward: 70
      },
      {
        title: '90-minute high-focus intellectual study or research block',
        description: 'Absorb and synthesize dense technical material without distraction.',
        category: 'focus',
        xpReward: 90
      }
    ],
    progressionConfig: {
      rankTitles: ['Valedictorian', 'Kira', 'Police Taskforce Lead', 'L’s Successor', 'God of the New World']
    },
    contentConfig: {
      sourceInspiration: 'Death Note • Tsugumi Ohba Canon',
      motivationalSummary: 'Unrivaled intellectual discipline, contingency planning, and cold precision dictate the outcome.'
    },
    missionLabel: 'NOTE OF JUSTICE'
  },

  {
    id: 'spike-spiegel',
    name: 'Spike Spiegel',
    displayName: 'Spike Spiegel',
    title: 'Space Cowboy',
    subtitle: 'Fluid Bounty Hunter of the Bebop',
    archetype: 'Jeet Kune Do Flow & Effortless Nonchalance',
    tagline: 'Whatever happens, happens.',
    description:
      'An effortlessly cool martial artist and ex-syndicate operative. Moves like water, shoots with instinctive grace, and carries existential weight with an ironic grin.',
    category: 'ANIME_CHARACTER',
    artwork: {
      main: 'characters/spike-spiegel/character.svg',
      background: 'characters/spike-spiegel/background.svg',
      thumbnail: 'characters/spike-spiegel/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'FLOW',
        content: 'Whatever happens, happens. Stay fluid like water. Carry your weight, but never let it slow your stride.',
        type: 'mission',
        rotation: -1.6
      },
      {
        title: 'JEET KUNE DO',
        content: 'Be soft, yet not yielding. Be firm, yet not hard. Adapt instantly to whatever comes at you.',
        type: 'focus',
        rotation: 2.1
      },
      {
        title: 'PERSPECTIVE',
        content: 'I am not going there to die. I am going there to find out if I am really alive.',
        type: 'reminder',
        rotation: -1.1
      }
    ],
    portrayals: [
      {
        id: 'cowboy-bebop',
        name: 'Space Cowboy',
        actor: 'Cowboy Bebop',
        tagline: 'Bounty Hunter of the Bebop',
        year: '1998',
        mainImage: 'characters/spike-spiegel/bebop/character.svg',
        backgroundImage: 'characters/spike-spiegel/bebop/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'cowboy-bebop',
    avatarIcon: 'compass',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'spike-spiegel',
      overlayOpacity: 0.22,
      vignetteStrength: 0.40,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.72 0.16 230 / 0.20)',
      atmosphereEffect: 'mist',
      accentWash: 'oklch(0.72 0.16 230 / 0.08)'
    },
    traits: [
      { name: 'Fluid Adaptability', value: 99, description: 'Flows effortlessly through unexpected chaos without panic or rigidity' },
      { name: 'Jeet Kune Do Mastery', value: 98, description: 'Instinctive, lightning-fast physical and mental counters' },
      { name: 'Cool Detachment', value: 97, description: 'Maintains relaxed swagger under high-stakes life-or-death scenarios' }
    ],
    principles: [
      {
        id: 'spike-p1',
        statement: 'Be like water: flow around obstacles or crash through them.',
        category: 'discipline',
        context: 'Do not stiffen in the face of pressure. Relax and respond.'
      },
      {
        id: 'spike-p2',
        statement: 'Whatever happens, happens.',
        category: 'courage',
        context: 'Accept reality as it unfolds. Panic changes nothing.'
      },
      {
        id: 'spike-p3',
        statement: 'Carry your weight with grace.',
        category: 'focus',
        context: 'Past baggage is part of your journey, but it must not hinder your present stride.'
      }
    ],
    quotes: [
      {
        id: 'spike-q1',
        quote: 'Whatever happens, happens.',
        authorOrSource: 'Cowboy Bebop'
      },
      {
        id: 'spike-q2',
        quote: 'You’re gonna carry that weight.',
        authorOrSource: 'Cowboy Bebop'
      },
      {
        id: 'spike-q3',
        quote: 'I’m not going there to die. I’m going there to find out if I’m really alive.',
        authorOrSource: 'Spike Spiegel'
      }
    ],
    greetings: {
      morning: ['Sun’s up in the viewport. Grab a cup of black coffee and see what bounties are open.', 'Keep it easy.'],
      afternoon: ['Move with the groove. Don’t force the rhythm; flow with it.', 'Take it as it comes.'],
      evening: ['Put on some jazz. Review the day’s woolongs and unwind.', 'Smooth sailing into the sunset.'],
      night: ['Stars outside are cold and quiet. Stay relaxed.', 'See you, Space Cowboy.']
    },
    theme: {
      id: 'theme-spike-spiegel',
      name: 'Bebop Twilight Jazz & Electric Blue',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.09 0.015 230)',
        bgSecondary: 'oklch(0.13 0.02 230 / 0.70)',
        bgHover: 'oklch(0.18 0.025 230 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 230)',
        textSecondary: 'oklch(0.72 0.02 230)',
        textMuted: 'oklch(0.50 0.02 230)',
        accent: 'oklch(0.72 0.16 230)',
        accentContrast: 'oklch(0.10 0.01 230)',
        accentGlow: 'oklch(0.72 0.16 230 / 0.24)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.13 0.02 230 / 0.70)'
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
        title: 'Approach a tense scenario with calm, relaxed body language',
        description: 'Do not tense up; respond with poise and effortless composure.',
        category: 'discipline',
        xpReward: 65
      },
      {
        title: 'Complete a creative flow-state work block (60 mins)',
        description: 'Immerse yourself without friction, like water finding its course.',
        category: 'craft',
        xpReward: 80
      }
    ],
    progressionConfig: {
      rankTitles: ['Red Dragon Operative', 'Bebop Drifter', 'Woolong Hunter', 'Space Cowboy', 'Legendary Hunter']
    },
    contentConfig: {
      sourceInspiration: 'Cowboy Bebop • Shinichiro Watanabe Canon',
      motivationalSummary: 'Fluid adaptability, effortless grace, and philosophical detachment keep you untouchable in chaos.'
    },
    missionLabel: 'BEBOP LOGBOOK'
  },

  {
    id: 'musashi',
    name: 'Miyamoto Musashi',
    displayName: 'Miyamoto Musashi',
    title: 'The Sword Saint',
    subtitle: 'The Way of the Incomparable Void',
    archetype: 'The Dokkōdō & Supreme Self-Mastery',
    tagline: 'There is nothing outside of yourself that can ever enable you to get better, stronger, richer, quicker, or smarter.',
    description:
      'The peerless samurai philosopher who wandered Japan seeking the meaning of invincibility. Discovered that true mastery is cutting away ego and merging with the void.',
    category: 'ANIME_CHARACTER',
    artwork: {
      main: 'characters/musashi/character.svg',
      background: 'characters/musashi/background.svg',
      thumbnail: 'characters/musashi/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'THE VOID',
        content: 'There is nothing outside yourself that will make you better. Cut away vanity and hesitation. Step by step.',
        type: 'mission',
        rotation: -2.2
      },
      {
        title: 'DOKKODO',
        content: 'Do not seek ease. Accept everything just the way it is. Think lightly of yourself and deeply of the world.',
        type: 'focus',
        rotation: 1.7
      },
      {
        title: 'PRECISION',
        content: 'Practice ten thousand times until the sword moves by itself. Mastery is the elimination of doubt.',
        type: 'reminder',
        rotation: -1.3
      }
    ],
    portrayals: [
      {
        id: 'vagabond-musashi',
        name: 'Vagabond Musashi',
        actor: 'Vagabond',
        tagline: 'The Way of the Sword',
        year: '1998',
        mainImage: 'characters/musashi/vagabond/character.svg',
        backgroundImage: 'characters/musashi/vagabond/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'vagabond-musashi',
    avatarIcon: 'sword',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'musashi',
      overlayOpacity: 0.22,
      vignetteStrength: 0.42,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.74 0.18 140 / 0.20)',
      atmosphereEffect: 'mist',
      accentWash: 'oklch(0.74 0.18 140 / 0.08)'
    },
    traits: [
      { name: 'Sword Saint Mastery', value: 99, description: 'Transfers physical fencing into supreme spiritual and philosophical clarity' },
      { name: 'Relentless Self-Discipline', value: 99, description: 'Walks the solitary path of rigorous training without complaint' },
      { name: 'Philosophical Enlightenment', value: 96, description: 'Understands that true invincibility is oneness with all things' }
    ],
    principles: [
      {
        id: 'musashi-p1',
        statement: 'Do nothing that is of no use.',
        category: 'discipline',
        context: 'Prune every superfluous habit, word, and distraction from your daily routine.'
      },
      {
        id: 'musashi-p2',
        statement: 'Think lightly of yourself and deeply of the world.',
        category: 'mastery',
        context: 'Let go of ego and vanity. Focus entirely on observing truth.'
      },
      {
        id: 'musashi-p3',
        statement: 'Step by step, walk the thousand-mile road.',
        category: 'focus',
        context: 'Grand mastery is merely the continuous accumulation of small disciplined steps.'
      }
    ],
    quotes: [
      {
        id: 'musashi-q1',
        quote: 'There is nothing outside of yourself that can ever enable you to get better, stronger, richer, quicker, or smarter. Everything is within.',
        authorOrSource: 'The Book of Five Rings'
      },
      {
        id: 'musashi-q2',
        quote: 'Do not regret what you have done.',
        authorOrSource: 'Dokkōdō'
      },
      {
        id: 'musashi-q3',
        quote: 'Preoccupied with a single leaf... you won’t see the tree.',
        authorOrSource: 'Vagabond'
      }
    ],
    greetings: {
      morning: ['Morning mist rises over the bamboo. Pick up your wooden sword and begin your drills.', 'The Way begins with the first breath.'],
      afternoon: ['Polish your spirit as you would polish a mirror. Wipe away all hesitation.', 'One cut. One truth.'],
      evening: ['Sit in stillness. The day’s sword strokes settle into memory.', 'The void is silent and deep.'],
      night: ['Reflect on the Dokkōdō. Think lightly of yourself and deeply of the world.', 'Sleep cleanly. Tomorrow the path continues.']
    },
    theme: {
      id: 'theme-musashi',
      name: 'Vagabond Sumi Ink & Bamboo Green',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.09 0.015 135)',
        bgSecondary: 'oklch(0.13 0.02 135 / 0.70)',
        bgHover: 'oklch(0.18 0.025 135 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 135)',
        textSecondary: 'oklch(0.72 0.02 135)',
        textMuted: 'oklch(0.50 0.02 135)',
        accent: 'oklch(0.74 0.18 140)',
        accentContrast: 'oklch(0.10 0.01 135)',
        accentGlow: 'oklch(0.74 0.18 140 / 0.24)',
        border: 'oklch(1 0 0 / 0.08)',
        cardBg: 'oklch(0.13 0.02 135 / 0.70)'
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
        title: 'Prune one useless habit or repetitive distraction',
        description: 'Apply the rule: Do nothing that is of no use.',
        category: 'discipline',
        xpReward: 70
      },
      {
        title: '100 repetitions of a core physical or technical skill',
        description: 'Focus solely on flawless form and deliberate repetition.',
        category: 'craft',
        xpReward: 90
      }
    ],
    progressionConfig: {
      rankTitles: ['Takezo', 'Wandering Ronin', 'Yoshioka Challenger', 'Sword Saint', 'Master of the Void']
    },
    contentConfig: {
      sourceInspiration: 'Vagabond • Takehiko Inoue & Eiji Yoshikawa Canon',
      motivationalSummary: 'Self-mastery, shedding of ego, and unwavering dedication to the craft reveal the infinite within.'
    },
    missionLabel: 'THE WAY OF THE VOID'
  },

  {
    id: 'gojo',
    name: 'Satoru Gojo',
    displayName: 'Satoru Gojo',
    title: 'The Honored One',
    subtitle: 'Bearer of the Six Eyes & Limitless Infinity',
    archetype: 'Absolute Confidence & Limitless Horizon',
    tagline: 'Throughout heaven and earth, I alone am the honored one.',
    description:
      'The strongest jujutsu sorcerer in existence. Relaxed, charismatic, and completely untouchable due to his Limitless cursed technique. Redefines reality by his mere presence.',
    category: 'ANIME_CHARACTER',
    artwork: {
      main: 'characters/gojo/character.svg',
      background: 'characters/gojo/background.svg',
      thumbnail: 'characters/gojo/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'LIMITLESS',
        content: 'Throughout heaven and earth, I alone am the honored one. Step into the arena knowing your strength.',
        type: 'mission',
        rotation: -1.7
      },
      {
        title: 'EXPANSION',
        content: 'When you operate with absolute clarity, infinity exists between you and distraction. Expand your domain.',
        type: 'focus',
        rotation: 2.3
      },
      {
        title: 'CONFIDENCE',
        content: 'Don’t worry, I’m the strongest. Turn pressure into play. You have already won.',
        type: 'reminder',
        rotation: -1.1
      }
    ],
    portrayals: [
      {
        id: 'blindfold-gojo',
        name: 'The Honored One',
        actor: 'Jujutsu Kaisen',
        tagline: 'Special Grade Sorcerer',
        year: '2020',
        mainImage: 'characters/gojo/blindfold/character.svg',
        backgroundImage: 'characters/gojo/blindfold/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'blindfold-gojo',
    avatarIcon: 'sparkles',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'gojo',
      overlayOpacity: 0.22,
      vignetteStrength: 0.40,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.78 0.18 220 / 0.25)',
      atmosphereEffect: 'aurora',
      accentWash: 'oklch(0.78 0.18 220 / 0.10)'
    },
    traits: [
      { name: 'Limitless Power', value: 99, description: 'Manipulates space and infinity with absolute mastery and zero effort' },
      { name: 'Unshakeable Confidence', value: 99, description: 'Smiles in the face of existential catastrophe because victory is inevitable' },
      { name: 'Six Eyes Vision', value: 98, description: 'Perceives energy flows and underlying architecture at the atomic level' }
    ],
    principles: [
      {
        id: 'gojo-p1',
        statement: 'Know your worth and never shrink to accommodate small minds.',
        category: 'courage',
        context: 'Step into every room fully owning your immense capability.'
      },
      {
        id: 'gojo-p2',
        statement: 'Create space between you and chaos; let nothing unworthy touch you.',
        category: 'discipline',
        context: 'Infinity means distraction can never close the gap.'
      },
      {
        id: 'gojo-p3',
        statement: 'Inspire and empower those around you to surpass the ceiling.',
        category: 'mastery',
        context: 'True strength builds an entire generation of champions.'
      }
    ],
    quotes: [
      {
        id: 'gojo-q1',
        quote: 'Throughout heaven and earth, I alone am the honored one.',
        authorOrSource: 'Jujutsu Kaisen'
      },
      {
        id: 'gojo-q2',
        quote: 'Don’t worry, I’m the strongest.',
        authorOrSource: 'Satoru Gojo'
      },
      {
        id: 'gojo-q3',
        quote: 'Dying to win and risking death to win are completely different, Megumi.',
        authorOrSource: 'Satoru Gojo'
      }
    ],
    greetings: {
      morning: ['Good morning! Ready to show everyone how effortless greatness looks?', 'Infinity is ready. Let’s do this.'],
      afternoon: ['Relax, don’t stress. When you are the strongest, work feels like play.', 'Domain Expansion: Total Productivity.'],
      evening: ['Another day conquered without breaking a sweat.', 'Keep that swagger into the night.'],
      night: ['Look up at the stars. The universe is limitless, and so are you.', 'Rest easy. Nothing can touch you.']
    },
    theme: {
      id: 'theme-gojo',
      name: 'Jujutsu Void & Six Eyes Azure',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.09 0.02 225)',
        bgSecondary: 'oklch(0.13 0.025 225 / 0.70)',
        bgHover: 'oklch(0.18 0.035 225 / 0.85)',
        textPrimary: 'oklch(0.97 0.005 225)',
        textSecondary: 'oklch(0.72 0.02 225)',
        textMuted: 'oklch(0.52 0.02 225)',
        accent: 'oklch(0.78 0.18 220)',
        accentContrast: 'oklch(0.10 0.01 225)',
        accentGlow: 'oklch(0.78 0.18 220 / 0.28)',
        border: 'oklch(1 0 0 / 0.10)',
        cardBg: 'oklch(0.13 0.025 225 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.26,
      grainOpacity: 0.04,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Command an intimidating challenge with total ease',
        description: 'Step up with calm confidence and execute without anxiety.',
        category: 'focus',
        xpReward: 75
      },
      {
        title: 'Mentor or assist a peer with your core expertise',
        description: 'Lift someone else to a higher operational level.',
        category: 'craft',
        xpReward: 85
      }
    ],
    progressionConfig: {
      rankTitles: ['Jujutsu Prodigy', 'Special Grade Sorcerer', 'Tokyo Tech Teacher', 'Six Eyes Wielder', 'The Honored One']
    },
    contentConfig: {
      sourceInspiration: 'Jujutsu Kaisen • Gege Akutami Canon',
      motivationalSummary: 'Limitless potential, absolute self-belief, and playful confidence render you untouchable.'
    },
    missionLabel: 'SIX EYES DOMAIN'
  },

  {
    id: 'vegeta',
    name: 'Vegeta',
    displayName: 'Vegeta',
    title: 'Prince of all Saiyans',
    subtitle: 'Unyielding Pride & Infinite Transcendence',
    archetype: 'Ferocious Pride & Relentless Self-Surpassing',
    tagline: 'There is only one certainty in life. A strong man stands above and conquers all.',
    description:
      'The proud royal Saiyan warrior whose ferocious work ethic and refusal to be outdone drives him to continually shatter mortal and divine limits. Pure determination in flesh.',
    category: 'ANIME_CHARACTER',
    artwork: {
      main: 'characters/vegeta/character.svg',
      background: 'characters/vegeta/background.svg',
      thumbnail: 'characters/vegeta/character.svg',
      objectPosition: 'center 15%'
    },
    defaultNotes: [
      {
        title: 'SAIYAN PRIDE',
        content: 'There is only one certainty: the strong conquer. Never settle. Break through your ceiling every single day.',
        type: 'mission',
        rotation: -2.2
      },
      {
        title: 'SURPASS',
        content: 'I do not train to beat others. I train so that yesterday’s version of myself looks pathetic.',
        type: 'focus',
        rotation: 1.8
      },
      {
        title: 'RELENTLESS',
        content: 'Push through the agony. When your muscles scream, that is when the real transformation begins.',
        type: 'reminder',
        rotation: -1.3
      }
    ],
    portrayals: [
      {
        id: 'saiyan-prince',
        name: 'Prince of all Saiyans',
        actor: 'Dragon Ball Z',
        tagline: 'Proud Royal Warrior',
        year: '1989',
        mainImage: 'characters/vegeta/prince/character.svg',
        backgroundImage: 'characters/vegeta/prince/background.svg',
        objectPosition: 'center 15%'
      }
    ],
    activePortrayalId: 'saiyan-prince',
    avatarIcon: 'flame',
    backgroundConfig: {
      backgroundType: 'silhouette_noir',
      artworkId: 'vegeta',
      overlayOpacity: 0.24,
      vignetteStrength: 0.44,
      lightingDirection: 'top',
      spotlightColor: 'oklch(0.68 0.26 295 / 0.22)',
      atmosphereEffect: 'aurora',
      accentWash: 'oklch(0.68 0.26 295 / 0.08)'
    },
    traits: [
      { name: 'Ferocious Pride', value: 99, description: 'Refuses to bow, yield, or admit defeat under any circumstance' },
      { name: 'Infinite Work Ethic', value: 99, description: 'Pushes past exhaustion in 500x gravity chambers without taking days off' },
      { name: 'Combat Evolution', value: 98, description: 'Shatters mortal and divine limits through pure indomitable grit' }
    ],
    principles: [
      {
        id: 'vegeta-p1',
        statement: 'Pride is not an excuse to rest; it is an obligation to outwork everyone.',
        category: 'discipline',
        context: 'Earn your royal stature through sweat, discipline, and iron resolve.'
      },
      {
        id: 'vegeta-p2',
        statement: 'Never accept second place to anyone, especially who you were yesterday.',
        category: 'courage',
        context: 'Treat complacency as your greatest enemy.'
      },
      {
        id: 'vegeta-p3',
        statement: 'Suffering in training produces invincibility in battle.',
        category: 'focus',
        context: 'Embrace high friction as the catalyst for transformation.'
      }
    ],
    quotes: [
      {
        id: 'vegeta-q1',
        quote: 'There is only one certainty in life. A strong man stands above and conquers all!',
        authorOrSource: 'Dragon Ball Z'
      },
      {
        id: 'vegeta-q2',
        quote: 'Every time I reach a new level of strength, a greater power appears. I will surpass them all!',
        authorOrSource: 'Vegeta'
      },
      {
        id: 'vegeta-q3',
        quote: 'I will not be defeated by anyone!',
        authorOrSource: 'Vegeta'
      }
    ],
    greetings: {
      morning: ['Gravity chamber is set. Quit standing around and push your limits!', 'No time for weakness. Train!'],
      afternoon: ['Is that the best you can do? A true Saiyan never lets up!', 'Push past the burn. Surpass your ceiling!'],
      evening: ['Wipe the blood away. Tomorrow we push the gravity higher.', 'Rest only to fuel tomorrow’s breakthrough.'],
      night: ['Even in silence, Saiyan pride never dims.', 'Tomorrow we break through the next wall.']
    },
    theme: {
      id: 'theme-vegeta',
      name: 'Royal Saiyan Armor & Ultra Ego Violet',
      mode: 'dark',
      colors: {
        bgPrimary: 'oklch(0.09 0.02 295)',
        bgSecondary: 'oklch(0.13 0.025 295 / 0.70)',
        bgHover: 'oklch(0.18 0.035 295 / 0.85)',
        textPrimary: 'oklch(0.96 0.005 295)',
        textSecondary: 'oklch(0.72 0.02 295)',
        textMuted: 'oklch(0.50 0.02 295)',
        accent: 'oklch(0.68 0.26 295)',
        accentContrast: 'oklch(0.98 0 0)',
        accentGlow: 'oklch(0.68 0.26 295 / 0.26)',
        border: 'oklch(1 0 0 / 0.09)',
        cardBg: 'oklch(0.13 0.025 295 / 0.70)'
      },
      typography: {
        fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
        fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
      },
      borderRadius: 'lg',
      ambientGlowIntensity: 0.24,
      grainOpacity: 0.05,
      retroIntensity: 'subtle',
      density: 'comfortable'
    },
    defaultMissions: [
      {
        title: 'Push past perceived exhaustion in an intense physical session',
        description: 'Add an extra set or sprint when your mind tells you to quit.',
        category: 'physical',
        xpReward: 80
      },
      {
        title: 'Surpass your personal record on a difficult task',
        description: 'Outperform your best past standard with ferocious pride.',
        category: 'focus',
        xpReward: 100
      }
    ],
    progressionConfig: {
      rankTitles: ['Saiyan Prince', 'Elite Warrior', 'Super Saiyan', 'Majin Awakened', 'Ultra Ego Master']
    },
    contentConfig: {
      sourceInspiration: 'Dragon Ball Z • Akira Toriyama Canon',
      motivationalSummary: 'Relentless work ethic, fierce pride, and unyielding determination continually shatter all limits.'
    },
    missionLabel: 'ROYAL SAIYAN PRIDE'
  }
];
