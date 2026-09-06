# Changelog — Persona New Tab

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [0.2.0] - 2026-09-06 — Product Architecture & Specification (Phase 1)

### Added
- **User Journey Specification:** Defined complete first-time onboarding, active daily session, and returning user streak validation workflows.
- **Strict MVP Boundaries:** Documented ruthless classification into MUST HAVE, SHOULD HAVE, LATER, and FUTURE categories with rationale.
- **Persona & Theme Engine Models:** Formalized TypeScript schemas for Personas, Traits, Principles, Greetings, and dynamic OKLCH theme tokens.
- **Mission & Quest Domain:** Specified mission CRUD schema, completion mechanics, and daily reset rules.
- **Progression & RPG Engine:** Formulated quadratic leveling formula ($\text{Level} = \lfloor \sqrt{\text{Total XP} / 100} \rfloor + 1$), XP values, and consecutive streak validation algorithm.
- **Storage Strategy:** Dual-mode abstraction layer (`IStorageService`) targeting `chrome.storage.local` with browser `localStorage` fallback.
- **Design System Blueprint:** Detailed token scales for Spacing, Radius, Glassmorphism, Typography, Buttons, Cards, Search Pill, and Quest Board.
- **Extension Architecture:** Zero-background-worker Manifest V3 configuration prioritizing instant startup (<80ms) and local privacy.
- **Architecture Decision Records:** Added ADR-007 (Feature-Oriented Architecture), ADR-008 (Zero Background Worker in MVP), ADR-009 (Strict MVP Boundaries), ADR-010 (Decoupled Future AI Interface), and ADR-011 (Quadratic Leveling Formula).

---

## [0.1.0] - 2026-09-06 — Project Initialization (Phase 0)

### Added
- **Repository Setup:** Initialized isolated Git repository in `C:\Users\premchand das\OneDrive\Desktop\persona` with standard `.gitignore`.
- **Multi-AI Project Memory:**
  - Created master operational guide in [`/AGENTS.md`](../AGENTS.md).
  - Created platform-specific references in [`/CLAUDE.md`](../CLAUDE.md) and [`/GEMINI.md`](../GEMINI.md).
- **Core Architecture & Philosophy Documentation:**
  - [`docs/PROJECT_CONTEXT.md`](./PROJECT_CONTEXT.md): Repository state, environment overview (Node v22, npm 10), and target directory structure.
  - [`docs/PRODUCT_VISION.md`](./PRODUCT_VISION.md): Defined the core identity loop (`PERSONA → ENVIRONMENT → MISSION → BEHAVIOR → PROGRESSION`), behavioral psychology foundations, archetypes, and long-term vision.
  - [`docs/ARCHITECTURE.md`](./ARCHITECTURE.md): Technical architecture specification covering Chrome Extension MV3, Vite + React 19 + TypeScript + Tailwind CSS v4 stack, data models, and local-first storage.
  - [`docs/DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md): "Apple Elegance meets Retro RPG" design framework, OKLCH color tokens, archetype atmospheric presets, typography hierarchy, and component blueprints.
  - [`docs/ROADMAP.md`](./ROADMAP.md): Detailed 6-phase implementation roadmap from MVP to Chrome Web Store readiness and future horizons.
  - [`docs/DECISIONS.md`](./DECISIONS.md): Initial Architecture Decision Records (ADRs 001 through 006).
  - [`docs/CHANGELOG.md`](./CHANGELOG.md): Initialized project changelog.
