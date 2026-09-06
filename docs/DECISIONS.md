# Architecture Decision Records (ADRs) — Persona New Tab

---

## ADR-001: Chrome Extension Manifest V3 as Delivery Vehicle
- **Status:** Accepted
- **Context:** The product requires intercepting every new browser tab to provide an immediate mindset shift. Users open tabs dozens of times daily.
- **Decision:** Target Google Chrome Extension Manifest V3 using `chrome_url_overrides.newtab`.
- **Consequences:**
  - *Pros:* Deep browser integration, instant opening via `Ctrl+T` / `Cmd+T`, direct access to `chrome.storage`.
  - *Cons:* Strict Manifest V3 CSP rules (no remote scripts, no inline `eval`).

---

## ADR-002: Vite 6 + React 19 + TypeScript + Tailwind CSS v4 vs Next.js
- **Status:** Accepted
- **Context:** While Next.js is a premier full-stack framework, a Chrome New Tab extension must render in under 80 milliseconds from local disk without network calls or server hydration.
- **Decision:** Adopt **Vite 6** with **React 19**, **TypeScript** (strict mode), and **Tailwind CSS v4**.
- **Consequences:**
  - *Pros:* Sub-second builds, instant development HMR, static single-page bundle without hydration lag, full MV3 CSP compatibility, tiny footprint (< 290KB uncompressed).
  - *Cons:* No built-in SSR (unnecessary for a client-side extension).

---

## ADR-003: Local-First Storage Architecture (`chrome.storage.local` with fallback)
- **Status:** Accepted
- **Context:** User tasks, XP, levels, and preferences must persist securely across browser sessions without requiring an account, login wall, or external cloud database. Furthermore, developers need to run `npm run dev` in standard browsers without extension APIs crashing.
- **Decision:** Implement a dual-mode storage service (`IStorageService`). In extension runtime, use `chrome.storage.local`. In browser development runtime, automatically fall back to `window.localStorage`.
- **Consequences:**
  - *Pros:* Zero latency, complete user privacy, offline functionality, friction-free local development.
  - *Cons:* Data is scoped to the local device until cloud sync is implemented in later phases.

---

## ADR-004: Intellectual Property & Archetype Separation
- **Status:** Accepted
- **Context:** Fictional characters (e.g., Batman, John Wick, Thomas Shelby, Naruto) carry copyright and trademark protections. Distributing protected artwork, logos, or commercial assets in an extension store invites legal risk and takedowns.
- **Decision:** Decouple the core product into **Original Archetypes** (The Vigilante, The Stoic, The Strategist, The Ronin, The Champion). Build the architecture to support user-imported custom personas via JSON and local asset uploads.
- **Consequences:**
  - *Pros:* 100% legally compliant for Chrome Web Store distribution, universally appealing, scalable.
  - *Cons:* Core release cannot bundle official movie/anime stills directly; must rely on original high-aesthetic art, shaders, and tokens.

---

## ADR-005: Theme Engine via Dynamic OKLCH CSS Variables
- **Status:** Accepted
- **Context:** The application must switch themes dynamically when the persona changes, modifying backgrounds, text colors, card borders, and ambient glows without causing layout thrashing or requiring component remounts.
- **Decision:** Inject CSS custom properties using the **OKLCH** color space onto the document root (`document.documentElement.style`), integrated with Tailwind v4 theme configuration.
- **Consequences:**
  - *Pros:* Smooth transitions, native hardware acceleration, perceptually uniform color adjustments, instant switching.
  - *Cons:* Requires modern browser support (all modern Chromium browsers fully support OKLCH).

---

## ADR-006: Apple-Inspired Polish with a Subtle Retro RPG Layer
- **Status:** Accepted
- **Context:** Gamification often degenerates into cluttered, childish, or noisy interfaces. The goal is to elevate productivity for high performers.
- **Decision:** Apply Apple's human interface principles (generous whitespace, subtle glassmorphism, restrained typography, fluid springs) to the overall dashboard, while embedding a disciplined, retro RPG status layer (monospace telemetry, XP bars, streak flames, level ranks).
- **Consequences:**
  - *Pros:* Feels sophisticated, modern, and intrinsically motivating.
  - *Cons:* Requires high discipline during UI design to avoid feature creep or visual clutter.

---

## ADR-007: Feature-Oriented Codebase Architecture
- **Status:** Accepted
- **Context:** As the project expands across multiple AI agents, placing all components in a flat `components/` folder leads to tight coupling, high merge conflict risk, and ambiguity.
- **Decision:** Organize code by domain features under `src/features/` (`persona`, `theme`, `dashboard`, `missions`, `progression`, `settings`, `quicklinks`) with shared infrastructure under `src/core/`.
- **Consequences:**
  - *Pros:* Clean domain boundaries, isolated feature testing, straightforward agent assignment.
  - *Cons:* Requires disciplined import discipline to prevent circular dependencies.

---

## ADR-008: Zero Background Worker Overhead in MVP
- **Status:** Accepted
- **Context:** Manifest V3 extensions often register a service worker in `background.js`. However, for a pure New Tab override, keeping a service worker alive or handling idle wakeups adds needless memory consumption and permission complexity.
- **Decision:** Do not include a background service worker for the MVP. All state, streak calculations, and mission logic execute directly within the New Tab page lifecycle.
- **Consequences:**
  - *Pros:* Zero background memory usage, zero battery drain when tabs are closed, simpler extension packaging.
  - *Cons:* Periodic alarms (if needed later) will require a service worker in post-MVP phases.

---

## ADR-009: Strict MVP Boundaries & Feature Prioritization
- **Status:** Accepted
- **Context:** Productivity tools often fail by trying to build too much at once (AI coaching, cloud sync, marketplace, complex analytics), resulting in half-baked features.
- **Decision:** Strictly limit MVP to: New Tab override, 4 built-in archetypes, dynamic theme engine, clock, omnibox search, daily quest board, XP/level calculation, and local storage. All AI and cloud capabilities are deferred to post-MVP.
- **Consequences:**
  - *Pros:* Fast time-to-market, rock-solid stability, sub-80ms launch speed.
  - *Cons:* Postpones advanced intelligence features.

---

## ADR-010: Decoupled Future AI Architecture (`IPersonaCoachService`)
- **Status:** Accepted
- **Context:** While AI coaching is a key differentiator in the long-term vision, making the MVP depend on external API keys or cloud LLMs would destroy the instant-open performance budget and compromise local privacy.
- **Decision:** Define an interface `IPersonaCoachService` in architecture specifications for future plug-in, but implement zero AI runtime code in MVP.
- **Consequences:**
  - *Pros:* Preserves 100% offline privacy, zero latency, and zero ongoing cloud server costs.
  - *Cons:* Users cannot interact with an AI coach in V1.

---

## ADR-011: Quadratic Leveling Progression Curve
- **Status:** Accepted
- **Context:** The progression system needs an intuitive mathematical model where early levels feel fast and rewarding, while higher levels require sustained consistency over weeks and months.
- **Decision:** Adopt the quadratic formula $\text{Level} = \lfloor \sqrt{\text{Total XP} / 100} \rfloor + 1$.
- **Consequences:**
  - *Pros:* Clean mathematics, low cognitive overhead, predictable milestones (Lvl 1: 0 XP, Lvl 2: 100 XP, Lvl 3: 400 XP, Lvl 4: 900 XP, Lvl 5: 1,600 XP).
  - *Cons:* Linear XP gains make higher levels noticeably harder without streak multipliers.

---

## ADR-012: Isolated PostCSS Boundary for Build Stability
- **Status:** Accepted
- **Context:** When Vite builds in nested user directories on Windows, it walks up the directory tree looking for `postcss.config.*`. If a parent folder contains an external configuration (e.g. referencing uninstalled plugins), Vite crashes during asset compilation.
- **Decision:** Explicitly define an empty local `postcss.config.mjs` and configure `css.postcss: {}` in `vite.config.ts` to isolate the project build boundary.
- **Consequences:**
  - *Pros:* 100% hermetic build environment immune to parent directory configuration leaks.
  - *Cons:* Requires maintaining explicit config isolation.

---

## ADR-013: Centralized Registry & ID-Only Persistence Strategy
- **Status:** Accepted
- **Context:** Personas carry rich static metadata (themes, palettes, typography, quotes, principles, default missions). Duplicating this entire JSON object into `chrome.storage.local` on every persona switch causes storage bloat, data synchronization divergence, and migration friction.
- **Decision:** Maintain full persona definitions in the centralized `PersonaRegistry`. Store exclusively the `activePersonaId` string (e.g. `'vigilante'`) in `chrome.storage.local`. Hydrate metadata dynamically on tab open.
- **Consequences:**
  - *Pros:* Tiny storage footprint (< 100 bytes for persona state), zero migration headaches when built-in archetype text updates, instant reactive multi-tab sync.
  - *Cons:* Custom user-created personas must be registered into the registry upon application boot before ID resolution.

---

## ADR-014: Isolated Clock Tick Lifecycle
- **Status:** Accepted
- **Context:** The digital clock updates once per second (1,000ms). If time state is held at the root dashboard level, the entire DOM tree (search input, quick links dock, principle card, background layer) re-evaluates every second, consuming CPU cycles and risking input latency.
- **Decision:** Confine the 1-second interval to a self-contained hook `useClock` mounted exclusively inside the `<Clock />` and `<Greeting />` leaf components.
- **Consequences:**
  - *Pros:* Zero CPU jitter on typing in search, 0 redundant React renders for search and dock, optimal laptop battery conservation.
  - *Cons:* Any other component requiring current seconds must mount its own timer or subscribe explicitly.
