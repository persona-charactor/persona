# Architecture Decision Records (ADRs) — Persona New Tab

---

## ADR-001: Chrome Extension Manifest V3 as Delivery Vehicle
- **Status:** Accepted
- **Context:** The product requires intercepting every new browser tab to provide an immersive, immediate mindset shift. Users open tabs dozens of times daily.
- **Decision:** Target Google Chrome Extension Manifest V3 using `chrome_url_overrides.newtab`.
- **Consequences:**
  - *Pros:* Deep operating system and browser integration, zero friction (opens instantaneously on `Ctrl+T` / `Cmd+T`), direct access to `chrome.storage` and browser tabs.
  - *Cons:* Strict Manifest V3 CSP rules (no remote scripts, no inline `eval`), service worker lifecycle management instead of persistent background pages.

---

## ADR-002: Vite 6 + React 19 + TypeScript + Tailwind CSS v4 vs Next.js
- **Status:** Accepted
- **Context:** While Next.js is a premier full-stack framework, a Chrome New Tab extension has unique physical constraints: it must render in under 80 milliseconds directly from local extension disk space without network calls or server hydration.
- **Decision:** Adopt **Vite 6** with **React 19**, **TypeScript** (strict mode), and **Tailwind CSS v4**.
- **Consequences:**
  - *Pros:* Sub-second builds, instant development HMR, static single-page bundle without hydration lag, full MV3 CSP compatibility, tiny footprint (< 350KB).
  - *Cons:* No built-in SSR (which is unnecessary for a client-side extension anyway).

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
- **Decision:** Inject CSS custom properties using the **OKLCH** color space onto the document root (`:root` or `html[data-persona="..."]`), integrated with Tailwind v4 theme configuration.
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
