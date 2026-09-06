# Technical Architecture & Engineering Specification — Persona New Tab

---

## 1. High-Level Architecture Overview

Persona New Tab is packaged as a **Google Chrome Extension (Manifest V3)** that overrides the browser new tab page (`chrome_url_overrides.newtab`).

```
+─────────────────────────────────────────────────────────────────────────+
|                       Chrome Browser (Tab Open)                         |
+─────────────────────────────────────────────────────────────────────────+
                                    │
                                    ▼
+─────────────────────────────────────────────────────────────────────────+
|                        newtab.html / index.html                         |
|                    Static HTML Shell (Zero Remote Scripts)              |
+─────────────────────────────────────────────────────────────────────────+
                                    │
                                    ▼
+─────────────────────────────────────────────────────────────────────────+
|                        React 19 Application Root                        |
|                                                                         |
|   ┌─────────────────────────────────────────────────────────────────┐   |
|   │                       Persona Context                           │   |
|   │     Active Persona State, Registry Lookup, Storage Sync         │   |
|   └─────────────────────────────────────────────────────────────────┘   |
|                                    │                                    |
|   ┌────────────────────────────────┴────────────────────────────────┐   |
|   │                         Theme Engine                            │   |
|   │   (Dynamic OKLCH CSS Custom Properties on documentElement)      │   |
|   └─────────────────────────────────────────────────────────────────┘   |
|                                    │                                    |
|   ┌────────────────────────────────┴────────────────────────────────┐   |
|   │                       Feature UI Modules                        │   |
|   │  ┌───────────────┐  ┌──────────────┐  ┌──────────────────────┐  │   |
|   │  │ Clock & Time  │  │ Command Hub  │  │ Search Bar (Omnibox) │  │   |
|   │  └───────────────┘  └──────────────┘  └──────────────────────┘  │   |
|   │  ┌───────────────┐  ┌──────────────┐  ┌──────────────────────┐  │   |
|   │  │ Quick Links   │  │ Principle HUD│  │ Settings & Switcher  │  │   |
|   │  └───────────────┘  └──────────────┘  └──────────────────────┘  │   |
|   └─────────────────────────────────────────────────────────────────┘   |
|                                    │                                    |
|   ┌────────────────────────────────┴────────────────────────────────┐   |
|   │                      Core Domain Engines                        │   |
|   │  • Persona Registry Engine     • Mission & Quest Service (Ph 5) │   |
|   │  • XP & Progression Engine(Ph5)• Streak Engine (Ph 5)           │   |
|   └─────────────────────────────────────────────────────────────────┘   |
|                                    │                                    |
|   ┌────────────────────────────────┴────────────────────────────────┐   |
|   │                  Storage Abstraction Layer                      │   |
|   │    IStorageService -> chrome.storage.local / localStorage       │   |
|   └─────────────────────────────────────────────────────────────────┘   |
+─────────────────────────────────────────────────────────────────────────+
```

---

## 2. Technology Stack Evaluation

| Layer | Selection | Status | Justification & Architecture Impact |
| :--- | :--- | :--- | :--- |
| **Platform** | Chrome Extension MV3 | Implemented | Standard Chromium environment. Native OS/browser shortcut integration (`Ctrl+T` / `Cmd+T`). |
| **Bundler** | Vite 6 | Implemented | Sub-second HMR during development, optimized static tree-shaken output. Relative paths for MV3 CSP. |
| **UI Framework** | React 19 + TypeScript (strict) | Implemented | Maximum component reusability, compile-time type safety, concurrent rendering. |
| **Styling** | Tailwind CSS v4 | Implemented | CSS-first compiler via `@tailwindcss/vite`; zero runtime style calculation; native OKLCH variable support. |
| **Icons** | Lucide React | Implemented | Lightweight SVG icons matching Apple's SF Symbols aesthetic. |
| **State Management**| React Context + Custom Hooks | Implemented | Localized domain contexts (`PersonaContext`). Synchronized reactively with `chrome.storage.local`. |
| **Testing** | Vitest 3 | Implemented | In-process unit testing integrated directly with Vite configuration (33 tests passing). |

---

## 3. Strict MVP Scope Definition

| Priority | Feature | Status | Rationale |
| :--- | :--- | :--- | :--- |
| **MUST HAVE** | Chrome New Tab Override | Implemented | Core operational delivery mechanism. |
| **MUST HAVE** | Foundation & Toolchain Pipeline | Implemented | Clean build, strict TS, zero errors. |
| **MUST HAVE** | Dual-Mode Storage Service | Implemented | `chrome.storage.local` with browser `localStorage` fallback. |
| **MUST HAVE** | Reusable Persona Registry | Implemented | Centralized registry for built-in, custom, and licensed personas. |
| **MUST HAVE** | Dynamic OKLCH Theme Engine | Implemented | Injects tokens into document root without unmounting or reload. |
| **MUST HAVE** | 4 Built-in Original Archetypes | Implemented | The Vigilante, The Stoic, The Strategist, The Ronin. |
| **MUST HAVE** | Persona Switcher Modal | Implemented | Apple-inspired modal with trait meters and preview swatches. |
| **MUST HAVE** | Digital Clock & Time Greeting | Implemented | Isolated 1s clock updates, 12h/24h toggle, persona greetings. |
| **MUST HAVE** | Omnibox Search Bar (`/` hotkey) | Implemented | Multi-engine search + direct URL detection + keyboard focus. |
| **MUST HAVE** | Quick Links Dock | Implemented | Minimalist shortcut launcher with favicon resolution and CRUD. |
| **MUST HAVE** | Persona Principles & Quotes | Implemented | Dynamic wisdom card with cycling and category badge. |
| **MUST HAVE** | Settings Modal | Implemented | Configuration of search engine, clock format, seconds, sound. |
| **MUST HAVE** | Daily Quest Board (CRUD & Complete)| Phase 5 | Core action loop for identity-based productivity. |
| **MUST HAVE** | Basic Progression Engine (XP & Level) | Phase 5 | Immediate behavioral reinforcement and motivation. |
| **SHOULD HAVE**| Audio feedback (toggleable retro tick)| Phase 5/6 | High tactile satisfaction upon mission completion. |
| **SHOULD HAVE**| JSON Data Export / Import | Phase 6 | User data protection and backup safety net. |
| **SHOULD HAVE**| Streak Flame Counter | Phase 5 | Consistency reinforcement across daily logins. |
| **LATER (V2.0)**| Custom Persona Studio | Post-MVP | Allows users to craft custom personas with personal art. |
| **LATER (V2.0)**| Categorized Mission Filters | Post-MVP | Filtering by `[FOCUS]`, `[DISCIPLINE]`, `[CRAFT]`, `[PHYSICAL]`. |
| **LATER (V2.0)**| Ambient Audio Soundscapes | Post-MVP | Rainfall, lo-fi beats, crackling fire audio engine. |
| **FUTURE** | Local / Private AI Persona Coach | Post-MVP | Conversational reflection and AI goal decomposition. |
| **FUTURE** | Encrypted Cloud Sync | Post-MVP | Cross-device progression sync. |
| **FUTURE** | Persona Community Marketplace | Post-MVP | Community archetype sharing. |

---

## 4. Dashboard Subsystem Architecture

### 4.1 Clock Re-render Isolation ([ADR-014](./DECISIONS.md#adr-014-isolated-clock-tick-lifecycle))
To prevent main dashboard re-renders every 1,000 milliseconds:
- Clock interval is encapsulated inside the `useClock` hook used exclusively by `<Clock />` and `<Greeting />`.
- Search bar, Quick Links, and Persona cards are completely isolated from timer re-renders.

### 4.2 Command Search Architecture
- `SearchBar.tsx` evaluates input against `isDirectUrl(query)`.
- If a URL pattern or protocol is detected, the browser navigates directly to the target URL.
- Otherwise, queries are URL-encoded and dispatched via the user's selected search engine (`google`, `duckduckgo`, `brave`, `bing`, `ecosia`).
- Accessible keyboard shortcut `/` focuses and selects text automatically.

### 4.3 Quick Links Persistence & Favicon Architecture
- Shortcuts stored in `chrome.storage.local` under `quickLinks: QuickLinkItem[]`.
- Favicon URLs are resolved dynamically via Google's favicon service (`https://www.google.com/s2/favicons?domain=...&sz=64`) with graceful fallback to a generic Lucide `Globe` icon.

---

## 5. Performance & Quality Budgets (Measured)

- **First Contentful Paint (FCP):** $< 80\text{ ms}$ (inline CSS prevents white flash).
- **Cumulative Layout Shift (CLS):** $0.00$.
- **Measured Bundle Size:**
  - `dist/assets/newtab-NYvFIBNu.js`: $253.43\text{ KB}$ (gzip: $76.87\text{ KB}$).
  - `dist/assets/newtab-BR-8nx0w.css`: $31.92\text{ KB}$ (gzip: $6.30\text{ KB}$).
  - Total: $\sim 285.35\text{ KB}$ uncompressed ($83.17\text{ KB}$ gzip), well within our $350\text{ KB}$ performance budget.
- **Zero External Network Requests on Mount:** All scripts, styles, and assets are local. Favicons load asynchronously without blocking main thread paint.
