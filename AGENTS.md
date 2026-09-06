# AGENTS.md — AI Development Protocol & Project Memory

Welcome to **Persona New Tab**. This document serves as the master operational guide and protocol for all AI agents (Gemini, Claude, Antigravity, etc.) and engineers contributing to this repository.

---

## 1. Multi-AI Protocol & Source of Truth

This project is built and maintained across multiple AI models and human engineers.

### Core Rules:
1. **Never rely on conversation memory alone.** Every session starts fresh.
2. **Repository documentation is the single source of truth.**
3. **Follow the AI Session Protocol**:
   ```
   READ → UNDERSTAND → INSPECT → PLAN → IMPLEMENT → TEST → DOCUMENT → SUMMARIZE
   ```
4. **Do not immediately start coding.** First inspect what exists and verify module boundaries.
5. **Never recreate existing work.** Check the codebase and `docs/` before implementing any feature.
6. **If documentation conflicts with code:** Inspect the code, determine current reality, and proactively update the documentation or flag the contradiction.

---

## 2. Project Vision & Philosophy

**Persona New Tab** is a premium Chrome New Tab extension designed around **character- and personality-inspired experiences**.

> **"Your browser. Your alter ego."**  
> *"Open a new tab. Enter your mindset."*

### Core Concept
```
PERSONA → ENVIRONMENT → MISSION → BEHAVIOR → PROGRESSION
```

- **Not just a wallpaper extension:** The visual atmosphere reinforces mindset.
- **Not just a quote extension:** Principles guide action.
- **Not just a to-do list:** Missions are contextual quests that develop real-world identity traits.
- **Not just a productivity dashboard:** Identity + Environment + Action drive habit transformation.

---

## 3. Design Philosophy

The product bridges two distinct design aesthetics:
1. **Apple-Like Premium Design**: Generous whitespace, refined typography, subtle depth and glassmorphism, restrained visual hierarchy, fluid micro-interactions, dark-mode first elegance.
2. **Retro RPG Progression Layer**: XP gain, levels, quest boards, daily missions, streaks, subtle retro badges and status meters.
3. **Persona-Specific Atmosphere**: Ambient color palettes, custom typography accents, identity-aligned audio/visual cues without visual clutter.

> **Target Feel:** *"An Apple-designed productivity suite with a sophisticated retro RPG progression layer."*

---

## 4. IP & Copyright Architecture Principle

Many personas draw inspiration from iconic fictional, historical, and pop-culture archetypes.

### Separation Rule:
- **Core Engine & Framework:** 100% agnostic of any specific character or IP.
- **Original Archetypes (Built-in First-Party):** Generic archetypes that require no copyright licensing (e.g., *The Stoic*, *The Strategist*, *The Vigilante*, *The Ronin*, *The Rebel*, *The Champion*).
- **Licensed / Pop-Culture Inspired Packs:** Kept structurally modular and separate from the core distribution.
- **User-Provided Content:** Architecture must allow users to import custom themes, wallpapers, quotes, and mission sets locally without shipping copyrighted assets.

---

## 5. Technical Architecture & Tech Stack

### Target Platform
- **Google Chrome Extension (Manifest V3)**
- New Tab override page (`chrome_url_overrides.newtab`)

### Core Tech Stack
- **Build Tool:** Vite (configured for Chrome Extension output)
- **Framework:** React 19 (TypeScript strict mode)
- **Styling:** Tailwind CSS v4 with OKLCH CSS variable design tokens
- **Icons:** Lucide React (with custom inline SVG support)
- **State & Storage:** Local-first, Chrome `storage.local` with type-safe schema and reactive subscriptions
- **Performance Budget:** Instant paint (< 100ms first meaningful content), 0 cumulative layout shift (CLS).

---

## 6. Engineering Standards

- **TypeScript Strict:** No `any`. Strict null checks. Typed storage, state, and themes.
- **Component Design:** Modular, single-responsibility, accessible, keyboard-navigable.
- **Chrome Extension Security:** Adhere strictly to MV3 CSP (no remote scripts, no inline `eval`, sandboxed logic).
- **Performance:** As a new tab replacement, launch latency is critical. Zero render-blocking remote fetches on initial mount. Local cache first.
- **No Premature Complexity:** Avoid unnecessary heavy dependencies. Keep bundles lightweight.

---

## 7. Persistent Project Memory System

The `/docs` directory is a first-class citizen of this codebase. Whenever you make architectural, design, or roadmap decisions, you MUST update the corresponding document:

| Document | Purpose & Update Trigger |
| :--- | :--- |
| [`/AGENTS.md`](./AGENTS.md) | Agent master rules, engineering principles, and source-of-truth instructions. |
| [`/CLAUDE.md`](./CLAUDE.md) | Claude-specific environment and command guidelines. |
| [`/GEMINI.md`](./GEMINI.md) | Gemini/Antigravity-specific environment and CLI guidelines. |
| [`/docs/PROJECT_CONTEXT.md`](./docs/PROJECT_CONTEXT.md) | High-level repository status, onboarding, and environment state. |
| [`/docs/PRODUCT_VISION.md`](./docs/PRODUCT_VISION.md) | Long-term product philosophy, target users, identity psychology, and non-goals. |
| [`/docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) | System design, data models, MV3 constraints, performance budgets, and file structure. |
| [`/docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) | Visual tokens (OKLCH), typography, layout, Apple+RPG aesthetic rules, component blueprints. |
| [`/docs/ROADMAP.md`](./docs/ROADMAP.md) | Incremental delivery phases, MVP scope, backlog, and status tracking. |
| [`/docs/DECISIONS.md`](./docs/DECISIONS.md) | Architecture Decision Records (ADRs) explaining *why* technical choices were made. |
| [`/docs/CHANGELOG.md`](./docs/CHANGELOG.md) | Chronological record of completed milestones, features, and fixes. |

---

## 8. Current Project State

- **Current Phase:** Phase 0 — Project Initialization & Architecture Approval.
- **Rule:** Do not start generating full UI implementations or premature feature code until the initial architectural foundation and documentation are established and approved.
