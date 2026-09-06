# Project Context — Persona New Tab

## 1. Project Overview
**Persona New Tab** is a high-performance, premium Google Chrome New Tab extension (Manifest V3) centered around personality-, archetype-, and character-inspired mindset experiences.

When a user opens a new browser tab, rather than seeing a generic search page or static wallpaper, they step into a command center tailored to an alter ego or archetype they aspire to emulate. The environment actively reinforces the user's desired traits through atmospheric design, identity principles, daily quests/missions, and RPG progression.

---

## 2. Environment & Tooling
- **Operating System:** Windows (PowerShell)
- **Node.js Runtime:** `v22.21.1`
- **Package Manager:** `npm 10.3.0`
- **Version Control:** `git version 2.39.0.windows.2`
- **Repository Location:** `C:\Users\premchand das\OneDrive\Desktop\persona`
- **Target Platform:** Chromium-based browsers (Chrome, Edge, Brave) via Manifest V3

---

## 3. Current Project State (Phase 0: Initialization)
- **Codebase Status:** Freshly initialized Git repository.
- **Documentation:** Persistent project memory structure established under `/docs/`, `/AGENTS.md`, `/CLAUDE.md`, and `/GEMINI.md`.
- **Implementation Status:** Architecture, design system, and MVP roadmap formulated. No UI or feature code implemented yet; awaiting architectural review and alignment before starting Phase 1 scaffolding.

---

## 4. Repository Structure (Target Layout)
```
persona/
├── .git/
├── .gitignore
├── AGENTS.md                  # Master multi-agent protocol and rules
├── CLAUDE.md                  # Claude-specific CLI references
├── GEMINI.md                  # Gemini / Antigravity CLI references
├── docs/                      # Persistent project memory
│   ├── PROJECT_CONTEXT.md     # Current state, environment, onboarding
│   ├── PRODUCT_VISION.md      # Philosophy, psychology, target users, features
│   ├── ARCHITECTURE.md        # Technical architecture, MV3, data schemas
│   ├── DESIGN_SYSTEM.md       # Apple-like UI + Retro RPG design tokens
│   ├── ROADMAP.md             # Phased execution plan & milestones
│   ├── DECISIONS.md           # Architecture Decision Records (ADRs)
│   └── CHANGELOG.md           # Chronological log of changes
├── src/                       # Extension source code (Phase 1+)
│   ├── assets/                # Icons, ambient audio cues, fonts
│   ├── background/            # MV3 background service worker (if needed)
│   ├── components/            # UI components (dashboard, clock, quest board, etc.)
│   │   ├── common/            # Buttons, inputs, modals, cards
│   │   ├── dashboard/         # Clock, search, quick links, quote banner
│   │   ├── missions/          # Quest cards, streak meter, XP bar
│   │   └── settings/          # Persona selector, theme customization
│   ├── config/                # App constants, defaults
│   ├── data/                  # Persona definitions, archetype presets, quotes
│   │   ├── archetypes/        # Original built-in archetypes
│   │   └── schema.ts          # Persona and mission TypeScript schemas
│   ├── hooks/                 # Custom React hooks (storage, theme, clock)
│   ├── newtab/                # Main New Tab HTML entrypoint & root React tree
│   ├── services/              # Chrome storage wrapper, mission engine, streak engine
│   ├── styles/                # Tailwind CSS v4 entrypoint, theme tokens
│   └── types/                 # TypeScript interfaces and type definitions
├── public/                    # Static extension assets & manifest.json
│   ├── icons/                 # Extension toolbar and store icons
│   └── manifest.json          # Chrome Extension Manifest V3
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 5. Collaboration & Session Workflow
1. **Always read `AGENTS.md` and `docs/PROJECT_CONTEXT.md` first.**
2. **Review `docs/DECISIONS.md` before proposing architecture changes.**
3. **Keep `docs/CHANGELOG.md` updated with completed changes.**
4. **Adhere to local-first Chrome extension performance requirements (<100ms load time).**
