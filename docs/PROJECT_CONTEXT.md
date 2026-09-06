# Project Context — Persona New Tab

## 1. Project Overview
**Persona New Tab** is a high-performance, premium Google Chrome New Tab extension (Manifest V3) centered around personality-, archetype-, and character-inspired mindset experiences.

When a user opens a new browser tab, rather than seeing a generic search page or distracting feed, they enter an alter-ego command center. The environment actively reinforces the user's desired identity traits through atmospheric design, persona principles, actionable daily quests, and subtle retro RPG progression.

---

## 2. Environment & Tooling
- **Operating System:** Windows (PowerShell)
- **Node.js Runtime:** `v22.21.1`
- **Package Manager:** `npm 10.3.0`
- **Version Control:** `git version 2.39.0.windows.2`
- **Repository Location:** `C:\Users\premchand das\OneDrive\Desktop\persona`
- **Target Platform:** Chromium-based browsers (Chrome, Edge, Brave) via Manifest V3

---

## 3. Current Project State (Phase 1: Architecture & Specification)
- **Phase 0 (Initialization):** Completed. Git repository isolated, master rules (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`) and persistent project memory established.
- **Phase 1 (Specification):** Completed. Full functional specification, user journey, strict MVP boundary, data schemas, theme engine design, extension lifecycle, and design tokens fully defined.
- **Implementation Status:** Architecture and specifications documented. Ready to begin Phase 2 scaffolding (toolchain & core foundation) upon user sign-off.

---

## 4. Repository Structure & Feature Organization
The codebase follows a **feature-oriented architecture** to maintain strict modularity, high cohesion, and ease of maintenance across multiple AI agents:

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
├── public/                    # Static extension assets & manifest.json
│   ├── icons/                 # Extension toolbar and store icons
│   └── manifest.json          # Chrome Extension Manifest V3
├── src/                       # Application source code
│   ├── core/                  # Cross-cutting foundational infrastructure
│   │   ├── storage/           # Chrome storage wrapper & local fallback
│   │   ├── types/             # Shared TypeScript models & schemas
│   │   ├── constants/         # Default configurations & settings
│   │   └── utils/             # Formatters, sound utilities, date helpers
│   ├── features/              # Feature-oriented domain modules
│   │   ├── persona/           # Persona registry, switcher modal, persona context
│   │   ├── theme/             # OKLCH token manager, dynamic ThemeProvider
│   │   ├── dashboard/         # Clock, contextual greeting, search bar, quote banner
│   │   ├── quicklinks/        # Quick links dock, add/edit modal, favicon helper
│   │   ├── missions/          # Daily quest board, mission item, priority tags
│   │   ├── progression/       # XP engine, level calculation, streak tracker, HUD
│   │   └── settings/          # Settings slide-over drawer, JSON export/import
│   ├── newtab/                # Main entrypoint HTML, React root, layout shell
│   └── styles/                # Tailwind CSS v4 entrypoint, base design tokens
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 5. Multi-AI Collaboration & Development Protocol
1. **Source of Truth:** Never rely on conversation memory alone; inspect the repository and `/docs/` at the start of every session.
2. **Phase Boundary:** Do not skip ahead or implement unapproved features. Build incrementally following `docs/ROADMAP.md`.
3. **No Bloat:** Keep dependencies minimal. Every package must be justified against the <80ms cold start performance budget.
4. **Local-First Privacy:** All user data remains strictly local in `chrome.storage.local`. Zero remote telemetry.
