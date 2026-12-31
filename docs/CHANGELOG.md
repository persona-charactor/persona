
# Changelog — Persona New Tab

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [0.23.0] - 2026-09-14 — Character Library Expansion & Dynamic Philosophy Sticky Notes

### Added
- **Expanded Character Library ([`builtInPersonas.ts`](../src/features/persona/data/builtInPersonas.ts)):**
  - Added 19 iconic fictional characters across Cinema, TV, Anime, Manga, Comics, and Gaming, expanding the active character roster to 29:
    - **Anime & Manga:** Guts (*Berserk*), Thorfinn (*Vinland Saga*), Eren Yeager (*Attack on Titan*), Levi Ackerman (*Attack on Titan*), Itachi Uchiha (*Naruto*), Sasuke Uchiha (*Naruto*), Lelouch vi Britannia (*Code Geass*), Light Yagami (*Death Note*), Spike Spiegel (*Cowboy Bebop*), Miyamoto Musashi (*Vagabond*), Satoru Gojo (*Jujutsu Kaisen*), Vegeta (*Dragon Ball Z*).
    - **Cinema & Television:** Walter White (*Breaking Bad*), Tyler Durden (*Fight Club*), Michael Corleone (*The Godfather*), Rust Cohle (*True Detective*), Arthur Morgan (*Red Dead Redemption 2*), Geralt of Rivia (*The Witcher*).
    - **Comics & Heroes:** Steve Rogers (*Captain America*).
  - Each persona features rich worldview lore, signature quotes, distinct visual accents, sound profiles, and specialized watermarks.
- **Dynamic Character Philosophy Sticky Notes ([`useStickyNotes.ts`](../src/features/stickyNotes/hooks/useStickyNotes.ts)):**
  - Sticky notes automatically reflect the worldview, mindset, and philosophy of the currently selected character.
  - When switching characters, the primary sticky note's title, quote content, and watermark dynamically adapt to the active character's philosophy.
  - **Zero Position Disruption:** User-dragged coordinates (`xPercent`, `yPercent`), manual offset, rotation, and z-index are strictly preserved across character changes, tab reloads, and viewport resizes.
  - Custom user-created sticky notes remain completely untouched when switching characters.
- **Custom Vector Emblems & Watermarks ([`characterArtworks.tsx`](../src/features/dashboard/components/characterArtworks.tsx), [`NoteWatermark.tsx`](../src/features/stickyNotes/components/NoteWatermark.tsx)):**
  - Crafted bespoke inline SVG emblems and watermark icons for all characters (e.g., Dragonslayer sword, dagger, flask, flame, wings of freedom, eye/sharingan, crown, death notebook, compass, infinity).
  - Clean vector fallback rendering ensures zero broken image frames even if external image assets are absent.
- **Automated Test Coverage ([`tests/characterExpansionAndDynamicNotes.test.ts`](../tests/characterExpansionAndDynamicNotes.test.ts)):**
  - 8 new unit and integration tests verifying character expansion, category distribution, archetype filtering, philosophy note synchronicity, and coordinate preservation.

### Changed
- **Removed "Original Archetypes" from UI ([`PersonaSwitcherModal.tsx`](../src/features/persona/components/PersonaSwitcherModal.tsx)):**
  - Completely removed the "Original Archetypes" category tab and cards from the Character Selector modal.
  - Streamlined modal tabs into 4 balanced, curated categories: `All Characters` (29), `Cinema & TV` (9), `Anime & Manga` (14), and `Comics & Heroes` (6).
  - Migrated legacy stored archetype selections (`vigilante`, `stoic`, `strategist`, `ronin`) smoothly to `batman` in [`PersonaContext.tsx`](../src/features/persona/context/PersonaContext.tsx).

---

## [0.22.0] - 2026-09-14 — Real-Time Live External Content Pipeline for Explore

### Added
- **Live Authentic Provider Pipeline ([`src/features/explore/services/providers/`](../src/features/explore/services/providers/)):**
  - Converted Explore from mock data to a 100% authentic, real-time live content architecture sourcing current stories from legitimate external APIs and publisher RSS feeds.
  - **GitHub Trending (`githubProvider.ts`):** Live telemetry from GitHub Search API for popular repositories (`stars:>500`), capturing real descriptions, stargazer counts, languages, authors, and canonical repository URLs.
  - **Today in History & History (`wikipediaProvider.ts`):** Official Wikimedia / Wikipedia "On this day" REST API fetching real historical events for the current date with Wikipedia URLs, extracts, and year tags.
  - **Space (`spaceflightProvider.ts`):** Live space exploration articles from Spaceflight News API (SNAPI v4) with original publisher URLs (SpaceNews, NASA Spaceflight, etc.), imagery, and timestamps.
  - **Programming (`devtoProvider.ts`):** Real engineering articles from Dev.to API with author attribution, tag lists, positive reaction metrics, and read times.
  - **TV / Series (`tvmazeProvider.ts`):** Real-time daily broadcast and streaming schedule from TVMaze API with show artwork, network attribution, and episode links.
  - **Anime (`jikanProvider.ts`):** Official MyAnimeList public API (Jikan v4) surfacing currently airing season premieres with synopses, scores, and direct MyAnimeList URLs.
  - **AI & Startups (`hackerNewsProvider.ts`):** Real-time Hacker News Algolia search streams for AI and startup discussions with points, comment counts, author names, and discussion links.
  - **News, Sports & Entertainment RSS (`rssProviders.ts`):** Legitimate, reputable RSS feeds for BBC News, BBC World, NDTV India, BBC Business, BBC Politics, Ars Technica, Phys.org Science, Deadline Movies, Pitchfork Music, BBC Sport, BBC Cricket, BBC Football, and Autosport Formula 1.
- **Zero-Dependency Safe RSS/Atom Parser ([`rssParser.ts`](../src/features/explore/services/rssParser.ts)):**
  - High-performance XML parser extracting `<item>` and `<entry>` blocks, CDATA sections, `<media:thumbnail>` and `<enclosure>` imagery, publication dates, and authors.
  - Built-in sanitization stripping HTML tags, scripts, and unescaping XML entities safely across browser and Node contexts without runtime dependencies.
- **Content Normalization & Canonicalization ([`normalizer.ts`](../src/features/explore/services/normalizer.ts)):**
  - Canonical URL cleaner stripping tracking parameters (`utm_*`, `at_*`, `fbclid`, etc.).
  - Deduplication engine filtering duplicate canonical URLs and duplicate normalized headlines across feeds.
  - Chronological sorting ensuring newest published content always appears first.
- **Freshness & Short-Lived Caching ([`cacheManager.ts`](../src/features/explore/services/cacheManager.ts)):**
  - 10-minute short-lived cache preventing redundant network bursts on frequent tab opening.
  - Forced cache invalidation when users trigger the refresh button or hotkey, requesting fresh live network data.
  - Resilient offline fallback: delivers cached content with a subtle "Cached" badge and notification banner if live network is unreachable.
- **Loading Skeleton & Error Resilience ([`ExplorePanel.tsx`](../src/features/explore/components/ExplorePanel.tsx)):**
  - Multi-card pulse skeleton UI matching Apple design tokens.
  - Clean error card with "Try Again ↻" action button when external network is unavailable.
  - Interactive cards with whole-card navigation to original publisher URLs in standard Chrome tabs (`window.open(url, '_blank', 'noopener,noreferrer')`).
- **Test Suite Expansion ([`tests/explore.test.ts`](../tests/explore.test.ts)):**
  - 17 unit tests verifying parser correctness, HTML sanitization, canonicalization, deduplication, cache expiration, fallback recovery, and feed aggregation.

### Removed
- Removed static mock feed (`src/features/explore/data/mockFeed.ts`). Zero synthetic or placeholder articles remain in the codebase.

## [0.21.0] - 2026-09-13 — Phase 16: Explore Editorial & Telemetry Hub Overlay

### Added
- **Explore Overlay Hub ([`src/features/explore/components/ExplorePanel.tsx`](../src/features/explore/components/ExplorePanel.tsx)):**
  - Premium non-intrusive floating overlay matching the exact interaction pattern of `MissionPanel`, `PersonaSwitcherModal`, `FocusModeModal`, and `SettingsDrawer`.
  - Positioned at `fixed top-12 sm:top-14 right-4 sm:right-6 md:right-8 z-50` with glassmorphic backdrop (`var(--bg-secondary)`), subtle elevation, and outside-click + Escape dismissal.
  - Zero full-screen dark scrim — keeping the homepage, clock, center character visual hero, and widgets fully visible and undisturbed.
  - Mutual panel exclusivity: opening Explore gracefully closes any active Character, Mission, Focus, or Settings panel.
- **Top Header & Keyboard Navigation ([`DashboardHeader.tsx`](../src/features/dashboard/components/DashboardHeader.tsx), [`App.tsx`](../src/newtab/App.tsx)):**
  - Integrated `Explore` button in `DashboardHeader` positioned between `Focus` and `Settings`.
  - Global hotkey `E` bound to toggle the Explore overlay, documented in the footer keyboard hints bar.
- **Editorial Categorization & Personalization:**
  - 22 curated categories organized across 5 core domains: News, Knowledge, Technology, Entertainment, and Sports ([`categories.ts`](../src/features/explore/constants/categories.ts)).
  - "For You" personalized algorithmic feed tab strictly surfacing stories from the user's enabled categories.
  - Full-featured Topic Customizer sub-view (`ExploreCustomizer.tsx`) with domain grouping, select/clear all, and reset to defaults.
  - Type-safe Chrome Local Storage persistence (`AppStorageSchema.explorePreferences`) with validation and fallback backfilling.
- **Modular Content Layer & Search ([`exploreService.ts`](../src/features/explore/services/exploreService.ts)):**
  - Decoupled `ExploreService` and `IExploreContentProvider` interface ready for live RSS / telemetry providers.
  - Instant client-side search filtering across titles, summaries, sources, and tags with real-time responsive updates.
  - Editorial Hero / Featured story card (`ExploreFeaturedCard.tsx`) and responsive story card grid (`ExploreStoryCard.tsx`).
- **Automated Test Suite ([`tests/explore.test.ts`](../tests/explore.test.ts)):**
  - 11 unit tests covering category registries, domain specifications, feed querying, "For You" category filtering, search semantics, and storage schema validation.
  - All 26 test suites (171 tests) passing. Zero typecheck, lint, or Vite build regressions.

## [0.20.0] - 2026-09-13 — Deprecation & Removal: Intel (AI) and Growth Systems

### Removed
- **Intel / Persona AI Subsystem:**
  - Removed "Intel" button and AI Assistant trigger from Dashboard Header (`DashboardHeader.tsx`).
  - Removed `AIAssistantDrawer`, `AIChatMessageList`, `AIMemorySettingsPanel`, `AIPlanPreviewCard`, and `AIVoiceButton` UI components (`src/features/ai/`).
  - Removed client AI service (`src/core/ai/clientAIService.ts`) and Speech/Voice services (`src/core/voice/`).
  - Removed AI types (`src/core/types/ai.ts`), AI memory storage schemas, and settings.
  - Removed backend AI routes (`backend/src/api/routes/aiRoutes.ts`), AI orchestrator, context builder, prompt templates, tool registry, mock/Gemini providers, and `AIMemoryService`.
- **Growth / Adaptive Intelligence Subsystem:**
  - Removed "Growth" tab toggle and `AdaptiveGrowthView` from Mission Panel (`MissionPanel.tsx`), streamlining the directives board.
  - Removed "Adaptive & Growth" settings panel and navigation tab from Settings Drawer (`SettingsDrawer.tsx`).
  - Removed client adaptive types (`src/core/types/adaptive.ts`) and adaptive API methods (`src/core/api/apiClient.ts`).
  - Removed backend adaptive routes (`backend/src/api/routes/adaptiveRoutes.ts`), services (`ActivityService`, `AnalyticsService`, `SignalDetectionService`, `InsightService`, `RecommendationService`, `PersonalizationService`, `AdaptivePlanningService`), and repositories (`activityRepository`, `dailyPlanRepository`, `growthSignalRepository`, `insightRepository`, `recommendationRepository`).
  - Removed obsolete AI and Adaptive documentation guides (`docs/ADAPTIVE_INTELLIGENCE.md`, `docs/AI.md`, `docs/AI_TOOLS.md`, `docs/ANALYTICS.md`, `docs/INSIGHTS.md`).
- **Tests & Verification:**
  - Removed retired test suites (`tests/adaptiveEngine.test.ts`, `tests/aiApiAndIntegration.test.ts`, `tests/aiOrchestration.test.ts`, `tests/aiProviderAndTools.test.ts`).
  - 100% test pass rate maintained across all 25 remaining active test suites (160 tests passing). Zero TypeScript, ESLint, or Vite build regressions.

## [0.19.0] - 2026-09-10 — Phase 15: Premium Character-Themed Sticky Notes

### Added
- **Data-Driven Character Note Theming Architecture ([`noteThemeDeriver.ts`](../src/features/stickyNotes/utils/noteThemeDeriver.ts)):**
  - Modular, extensible character theme derivation engine mapping every persona to a cinematic, tactile visual identity.
  - Built-in bespoke themes for all 14 characters:
    - **Batman & Vigilante:** Gotham Tactical Carbon, tactical amber accent, fine graphite hairline, industrial matte tape strip, subtle bat wing silhouette watermark, `GOTHAM ARCHIVE` badge.
    - **Superman:** Metropolis Heroic Steel, solar gold accent with krypton crimson hairline, brushed titanium clip, diamond shield watermark, `METROPOLIS DISPATCH` badge.
    - **Thomas Shelby:** Garrison Vintage Parchment, warm antique brass accent, vintage typewriter font, brass binder clip, subtle straight-razor watermark, `SHELBY CO. LTD.` badge.
    - **John Wick:** Continental Obsidian Noir, 24k Continental gold hairline accent, gold wafer seal strip, Continental coin / blood oath crest watermark, `CONTINENTAL DOSSIER` badge.
    - **Naruto:** Shinobi Chakra Amber, warm orange accent, cloth wrap tape, subtle Konoha leaf swirl watermark, `KONOHA SCROLL` badge.
    - **Goku:** Turtle Hermit Ki Amber, gi crimson accent, martial woven belt strip, turtle kanji / dragon sphere watermark, `KAME TRAINING LOG` badge.
    - **Iron Man / Tony Stark:** Stark Arc Reactor Telemetry, arc cyan and gold accents, tech HUD strip, arc reactor core schematic watermark, `STARK TELEMETRY` badge.
    - **Spider-Man:** Queens Web-Thread Slate, web crimson and cobalt accents, web-fluid polymer strip, spider silhouette watermark, `DAILY BUGLE DESK` badge.
    - **Sherlock:** 221B Baker Street Study, gaslight amber accent, scholarly serif typography, brass document clip, magnifying glass watermark, `CASE DOSSIER` badge.
    - **Stoic (Marcus Aurelius):** Imperial Roman Slate, antique imperial gold accent, classical serif typography, bronze clip, column & laurel wreath watermark, `MEDITATIONS` badge.
    - **Ronin:** Sumi Ink & Katana Steel, folded steel border, katana crimson accent, silk sageo binding strip, crossed katanas watermark, `BUSHIDO CODE` badge.
    - **Strategist:** Tactical Coordinate Matrix, coordinate cyan accent, analytical monospace, coordinate ruler tape strip, tactical compass / reticle grid watermark, `STRATAGEM MATRIX` badge.
  - Dynamic Universal Fallback: Unmapped or user-created personas automatically derive coherent themes from `theme.colors.bgSecondary`, `theme.colors.accent`, and `theme.typography` with a custom monogram watermark.
- **Tactile Fastener Layer ([`NoteFastener.tsx`](../src/features/stickyNotes/components/NoteFastener.tsx)):**
  - Character-specific physical fasteners: industrial matte carbon tape, antique brass binder clip, gold-embossed Continental seal, brushed titanium clip, shinobi cloth tape, martial woven strip, and tech HUD tape.
- **Subtle Atmospheric Watermarks ([`NoteWatermark.tsx`](../src/features/stickyNotes/components/NoteWatermark.tsx)):**
  - Non-intrusive, low-opacity (4–6%) SVG watermark layer placed in the background beneath note text for deep character immersion without commercial merchandise clutter.
- **Dynamic Theme Transitions & Preserved State ([`DraggableStickyNote.tsx`](../src/features/stickyNotes/components/DraggableStickyNote.tsx)):**
  - Switching characters smoothly morphs the note's surface gradient, border, accent, fastener, and watermark via 300ms CSS transitions.
  - Note text content, left-side dragged position (`xPercent`, `yPercent`), completion status, and stacking order (`zIndex`) are 100% preserved during character changes.
  - High-contrast text rendering with subtle ambient shadow ensures 100% legibility across bright, dark, anime, and photographic wallpapers.
- **Character-Themed Workspace & Add Note Form ([`StickyNotesWorkspace.tsx`](../src/features/stickyNotes/components/StickyNotesWorkspace.tsx)):**
  - "+ Note" floating button and inline note creation form dynamically adopt the active persona's accent, background material, and typography.
- **Comprehensive Test Suite Expansion ([`stickyNotes.test.ts`](../tests/stickyNotes.test.ts)):**
  - Added 7 unit and integration tests verifying Batman, Superman, Shelby, John Wick, Anime, dynamic fallback derivation, and state persistence across persona transitions.
  - 205 unit & integration tests passing across 29 test suites (100% pass rate).

## [0.18.0] - 2026-09-10 — Phase 14: Sticky Notes Fix & Premium Clock Redesign

### Added
- **Deterministic Left-Side Sticky Note Position ([`stickyNote.ts`](../src/core/types/stickyNote.ts), [`useStickyNotes.ts`](../src/features/stickyNotes/hooks/useStickyNotes.ts)):**
  - Configured `DEFAULT_STICKY_NOTE_POSITION = { xPercent: 4, yPercent: 42 }` placing the primary persona directive cleanly within the left column below Search and Quick Links.
  - Zero randomness, zero hero occlusion, zero right/center clutter on initial mount.
- **Persistent Drag Position Engine ([`useStickyNotes.ts`](../src/features/stickyNotes/hooks/useStickyNotes.ts)):**
  - Stores full `StickyNote` schema records (`id`, `position`, `zIndex`, `title`, `content`, `isDefault`, `personaId`) to `chrome.storage.local`.
  - Closing, reloading, or opening new tabs reads saved position from storage without resetting to default.
  - Multi-tab reactive synchronization via `storage.subscribe`.
- **Natural Pointer-Capture Dragging & Clamping ([`DraggableStickyNote.tsx`](../src/features/stickyNotes/components/DraggableStickyNote.tsx)):**
  - High-precision top-left pointer offset calculation prevents any visual jump when drag begins.
  - Preserves rotation angle during drag to eliminate angular displacement.
  - Dynamic boundary clamping (`SAFE_MARGIN = 12`) prevents notes from escaping the workspace viewport.
  - Responsive window resize observer adjusts note coordinates if the viewport shrinks.
- **Apple-Inspired Minimal Digital Clock Redesign ([`Clock.tsx`](../src/features/dashboard/components/Clock.tsx), [`useClock.ts`](../src/features/dashboard/hooks/useClock.ts)):**
  - Generous whitespace, refined system typography (`-apple-system, SF Pro Display, Inter`), and tabular figures (`tabular-nums`).
  - Clear visual hierarchy: Primary large digital time, secondary AM/PM with persona accent color, tertiary clean weekday and date readout.
  - Restrained glassmorphic material (`bg-stone-950/40`, `backdrop-blur-2xl`, hairline border `border-white/[0.08]`) with high-contrast text shadow for 100% legibility across all character backdrops.
  - Removed dummy "Weather unavailable" clutter.
  - Added `visibilitychange` and `window.focus` synchronization in `useClock` to eliminate background tab timer drift.
- **Comprehensive Sticky Notes & Clock Test Suite ([`stickyNotes.test.ts`](../tests/stickyNotes.test.ts)):**
  - 10 unit and integration tests covering left-side default placement, storage persistence across reloads, pointer drag boundary clamping, editing, completion, and deletion.
  - 198 unit & integration tests passing across 29 test suites (100% pass rate).

## [0.17.0] - 2026-09-09 — Phase 13: Focus Mode Real Website Distraction Blocking

### Added
- **Browser/Network-Level DNR Dynamic Rule Engine ([`focusBlocker.ts`](../src/background/focusBlocker.ts), [`background/index.ts`](../src/background/index.ts)):**
  - High-performance Chrome Manifest V3 `declarativeNetRequest` (DNR) dynamic rule engine that blocks distracting websites at the browser network layer before HTTP requests are dispatched or cached PWA shells render.
  - Generates deterministic dynamic redirect rules (`||domain` -> `blocked.html`) for `main_frame` and `sub_frame` resource types.
  - Active-state gating: Rules are installed dynamically ONLY when a Focus Session is running or paused (`session.status === 'running' || session.status === 'paused'`). Rules are cleanly wiped when idle, ended, or completed.
  - Existing open tabs evacuation: Upon starting a focus session, scans open tabs and immediately redirects any matching blocked domain to `blocked.html`.
  - Fallback navigation interceptor & telemetry: `chrome.webNavigation.onBeforeNavigate` records `lastBlockedAttempt` (URL, domain, timestamp) into storage to power the blocked view's contextual information.
- **Strict Domain Normalization & Subdomain Matcher ([`domainMatcher.ts`](../src/features/focus/utils/domainMatcher.ts)):**
  - Canonical domain normalization: handles raw domains (`youtube.com`), full URLs (`https://www.youtube.com/watch?v=123`), subdomains, and trailing dots without saving duplicate variations.
  - Subdomain matching: blocking `youtube.com` automatically protects `www.youtube.com` and `music.youtube.com`.
  - False-positive prevention: exact and dot-separated suffix checking ensures `notyoutube.com` and `youtube-example.com` are never blocked.
- **Cinematic Character-Driven Blocking Page ([`FocusBlockedView.tsx`](../src/features/focus/components/FocusBlockedView.tsx), [`blocked.html`](../blocked.html)):**
  - Standalone extension page bundled via Vite with Apple-like glassmorphic aesthetic.
  - Automatically themed to the active character (`currentPersona`), displaying dynamic character motivation, custom accent glow, and identity badge.
  - Real-time countdown timer reflecting remaining focus time from the single source of truth in storage.
  - Active focus objective / goal display.
  - "Go Back" primary action returning the user to previous useful page or dashboard.
  - "End Focus Session" secondary action protected by a deliberate confirmation prompt to prevent accidental exits.
- **Distraction Website Management UI ([`BlockedWebsitesManager.tsx`](../src/features/focus/components/BlockedWebsitesManager.tsx)):**
  - Master Shield on/off toggle.
  - Normalized URL/domain input with validation and duplicate prevention.
  - Quick-add suggestion chips for popular distracting websites.
  - Empty state with guidance and responsive scrollable domain list.
  - Integrated into `SettingsDrawer.tsx` (`Focus & Shield` tab) and directly accessible in `FocusModeModal.tsx` in `IDLE` state.
- **Distraction Blocking Test Suite ([`distractionBlocking.test.ts`](../tests/distractionBlocking.test.ts)):**
  - Comprehensive unit test coverage for domain normalization, subdomain matching, false-positive protection, active/paused/expired focus rules, DNR rule generation, and storage persistence.
  - 188 unit & integration tests passing across 28 test suites (100% pass rate).

## [0.16.0] - 2026-09-09 — Phase 12: Focus Mode Foundation

### Added
- **Timestamp-Based Resilient Focus Engine ([`useFocusSession.ts`](../src/features/focus/hooks/useFocusSession.ts)):**
  - Resilient timer calculated dynamically from target timestamp (`remainingMs = endAt - Date.now()`). Immune to background tab suspension, inactive windows, and page reloads.
  - Discrete states: `IDLE`, `RUNNING`, `PAUSED`, `COMPLETED`, `ENDED`.
  - Zero-thrash storage architecture: Persists to `IStorageService` (`chrome.storage.local` / `localStorage`) only on explicit state transitions (`startSession`, `pauseSession`, `resumeSession`, `endSession`, `resetSession`, `complete`), never on recurring interval ticks.
  - Built-in session recovery: Automatically checks expiration on mount and converts expired background sessions to `completed` state cleanly.
- **Apple-Like Glassmorphic Focus Mode Modal ([`FocusModeModal.tsx`](../src/features/focus/components/FocusModeModal.tsx)):**
  - Viewport-constrained modal overlay with zero vertical page scrolling and subtle persona-accented glowing backdrop blur.
  - Duration presets: 25m, 45m, 60m + Custom duration input (1 to 180 minutes).
  - Optional Prime Objective / Goal input field to anchor deep work focus.
  - Large, highly legible digital countdown display (`MM:SS`) with progress bar and percent completion telemetry.
  - Dynamic identity integration: Character tagline, quotes, and focus/discipline principles rendered contextually for starting, running, paused, and completed states.
  - Seamless keyboard navigation with Escape key dismissal without interrupting active background sessions.
- **Dashboard Header Integration & Quick Controls ([`DashboardHeader.tsx`](../src/features/dashboard/components/DashboardHeader.tsx), [`App.tsx`](../src/newtab/App.tsx)):**
  - Added `[ 🎯 Focus ]` action button to the top-right header cluster.
  - Live active indicator badge displaying remaining time (`MM:SS`) in the header when a session is running or paused.
  - Global hotkey `F` (or `f`) to instantly launch Focus Mode without shifting the dashboard canvas.
  - Updated dashboard footer shortcuts bar to include the Focus hotkey hint.
- **Focus Mode Test Suite ([`focusMode.test.ts`](../tests/focusMode.test.ts)):**
  - Unit tests covering time formatting, progress percentage math, persona focus motivation generation, schema normalization, storage adapters, state transition lifecycles, and simulated reload expiration recovery.

## [0.15.0] - 2026-09-06 — Clean Viewport UI, Character Card Removal & Floating Non-Intrusive Missions

### Changed
- **Removed Top Character Identity Card ([`DashboardHeader.tsx`](../src/features/dashboard/components/DashboardHeader.tsx)):**
  - Completely removed the redundant top-left character identity card (`[icon] JOHN WICK / Keanu Reeves / SELECT`) from the home screen.
  - Character presence is now purely and dramatically represented by the high-resolution central character artwork hero.
  - Header actions bar automatically rebalanced to the top right without leaving dead empty space.
- **Floating Non-Intrusive Mission Panel ([`MissionPanel.tsx`](../src/features/missions/components/MissionPanel.tsx), [`App.tsx`](../src/newtab/App.tsx)):**
  - Converted the Missions / Objectives panel from a permanent, layout-shifting right column block into a non-intrusive floating overlay popover (`position: fixed`).
  - When closed, the panel disappears entirely from the view, freeing the entire right workspace and leaving only the compact `[ ✓ Missions ]` pill in the header actions bar.
  - When opened, floats smoothly above the experience (`fixed top-12 right-6 z-50 w-80 sm:w-88 max-h-[calc(100vh-80px)]`) with internal scrolling and zero layout shift.
  - Three convenient close triggers: click outside, internal `× Close` button in the header, and `Escape` key shortcut.
  - Added global hotkey `M` to quickly toggle the mission panel open or closed.
- **Strict Viewport Lock:**
  - Enforced `height: 100vh; width: 100vw; overflow: hidden;` across `html`, `body`, `#root`, and main container in `index.html` and `src/styles/index.css`.
  - Right column in main workspace now cleanly anchors the Time/Weather panel to the bottom right without taking over the top area.

## [0.14.0] - 2026-09-06 — Zero-Scroll Viewport Layout, Character Portrayal Engine & Draggable Sticky Notes

### Added
- **Zero-Scroll Viewport Architecture ([`App.tsx`](../src/newtab/App.tsx)):**
  - Completely removed vertical and horizontal page scrolling (`height: 100vh; min-height: 100vh; max-height: 100vh; overflow: hidden;`).
  - Spatial edge-and-center composition: fixed-height header and footer, responsive clamped side panels (`w-[240px] lg:w-[280px] xl:w-[310px]`), and centered character hero bounded by `max-h-[calc(100vh-140px)]`.
  - Works responsively across 1366x768, 1440x900, 1920x1080 and laptop screens with zero scrollbars.
- **Character Portrayal Architecture (`Character -> Portrayal -> Artwork`):**
  - Added `portrayals` configuration to `PersonaDefinition`, supporting multiple official/famous portrayals per character.
  - Live-action character portrayals with authentic actor likenesses:
    - **Batman**: Robert Pattinson (*The Batman 2022*) & Christian Bale (*The Dark Knight Trilogy*).
    - **Superman**: Henry Cavill (*Man of Steel*).
    - **Thomas Shelby**: Cillian Murphy (*Peaky Blinders*).
    - **John Wick**: Keanu Reeves (*The Continental*).
    - **Iron Man**: Robert Downey Jr. (*Mark LXXXV*).
  - Anime characters with authentic anime illustrations:
    - **Naruto**: Recognizable Naruto Uzumaki anime artwork with Konoha headband, whisker marks, and swirling Rasengan.
    - **Son Goku**: Super Saiyan anime artwork with golden multi-tier spiked hair and electric blue ki aura.
  - Interactive portrayal switcher badges in the header and on the hero card allowing instant switching between versions.
- **Free-Position Draggable Sticky Notes System ([`StickyNotesWorkspace.tsx`](../src/features/stickyNotes/components/StickyNotesWorkspace.tsx), [`DraggableStickyNote.tsx`](../src/features/stickyNotes/components/DraggableStickyNote.tsx)):**
  - Removed static inline flow stacking below the character. Notes now live on a dedicated canvas overlay (`absolute inset-0`).
  - True physical drag-and-drop with pointer event tracking, 60fps local drag feedback, and smooth release animation.
  - Normalized percentage coordinates (`xPercent`, `yPercent`) bounded within 8% to 88% of workspace width/height, ensuring notes scale responsively across window resizes and never get lost off-screen.
  - Dynamic z-index layering: active or dragged note automatically rises to the top layer.
  - Position and rotation persistence across browser sessions via `storageService`.
  - Character default notes placed initially in safe non-obstructing positions flanking the lower hero, completely separate from user-created personal notes.

## [0.13.0] - 2026-09-06 — Center Character Hero, Local Asset Architecture & Workspace Sticky Notes


### Added
- **Center Character Hero System (`CenterCharacterHero`):**
  - The active character is now the prominent, high-contrast, recognizable visual hero of the New Tab page.
  - Large-format artwork positioning (scaled dynamically up to 640px height) with custom character spotlight auras, smooth 400ms character-switch transitions, and character-specific `objectPosition`.
- **Local Character Asset Pipeline (`public/characters/<id>/`):**
  - High-resolution standalone vector illustrations (`character.svg`) and environmental scenes (`background.svg`) for all 14 characters, stored locally inside the extension.
  - `getAssetUrl` resolver utility ensuring 100% asset loading in both Vite development server and unpacked Chrome Extension runtime (`chrome.runtime.getURL`).
  - Added `web_accessible_resources` declaration to `manifest.json`.
- **Tactile Workspace Sticky Notes System (`src/features/stickyNotes/`):**
  - Fully replaced the old bottom-center quote/principle card with an organic, physical-style sticky notes workspace.
  - Realistic paper aesthetic: subtle imperfect rotations (-2.5° to +2.5°), corner shadows, frosted tape strips, character-tinted borders, and completion badges.
  - Interactive: inline editing, task completion toggle, hover-delete, and quick-add note button.
  - Data architecture separates character default wisdom notes (e.g. Naruto "Never go back on your word", Batman "Prepare before you act") from persistent user notes stored in `storageService`.
- **Spatial 3-Column Layout:**
  - Left column: Google Search bar + Quick Links dock.
  - Center: Large character hero + floating sticky notes cluster below.
  - Right column: Mission Control panel + Time/Weather/Date panel.
  - Header: Character identity lockup, selector, Intel (AI), and Settings.

### Removed
- Removed old centered `PersonaPrincipleCard` from visual layout in favor of the interactive sticky notes system.

## [0.12.0] - 2026-09-06 — Spatial Layout Redesign, Mission Panel & Time/Weather Panel


### Added
- **`missionLabel` field on `PersonaDefinition`:** Each of the 14 built-in characters now exposes a character-specific mission panel title (e.g. `MISSION CONTROL` for Batman, `MISSION PROTOCOL` for Iron Man, `THE ASSIGNMENT` for John Wick, `NINJA WAY MISSIONS` for Naruto, etc.).
- **Mission Feature (`src/features/missions/`):**
  - `useMissions` hook: full CRUD (add, complete/toggle, delete, clear-completed) over `AppStorageSchema.missions`, scoped per `personaId`, with reactive multi-tab subscriptions via `storage.subscribe`.
  - `MissionPanel` component: right-side panel with character-branded header title from `persona.missionLabel`, inline add-input (Enter to save, Esc to cancel), checkboxes with accent-colored state, hover-reveal delete, completed section, and a "clear completed" footer action. Fully styled with CSS custom properties from the active theme.
- **`TimeWeatherPanel` component (`src/features/dashboard/components/TimeWeatherPanel.tsx`):** Lower-right temporal block using the existing `useClock` hook — prominent time display, date string, and a placeholder weather row (`CloudOff` icon + "Weather unavailable" text, zero fake data).
- **Spatial Two-Column Grid Layout (`App.tsx`):**
  - Replaced the old single centered `<main>` column with a responsive CSS grid: left column (SearchBar + QuickLinksDock) / right column (MissionPanel) in the upper zone, and a second row with PersonaPrincipleCard (lower-center) + TimeWeatherPanel (lower-right).
  - On mobile/small screens collapses to single column gracefully.
  - All existing preference flags (`showSearchBar`, `showQuickLinks`, `showMissions`, `showPrinciples`, `showClock`) still gate each section independently.

### Changed
- `Clock` and `Greeting` components removed from `App.tsx` center stack; time is now rendered via `TimeWeatherPanel`; greeting is preserved inside `useClock` hook context.
- `PersonaPrincipleCard` repositioned from vertical center to lower-left of the lower zone.
- `SearchBar` repositioned from horizontal center to left column upper area.
- `QuickLinksDock` repositioned from horizontal center to left column below search.

### Build
- TypeScript strict: 0 errors. Tests: 25 files / 141 tests — all passing. Bundle: ~435 KB JS / ~121 KB gzip.

## [0.11.0] - 2026-09-06 — Character Background, Identity & Settings System


### Added
- **Integrated Character Background System (`CharacterEnvironmentBackground`):**
  - Full-screen, dynamic, multi-layer canvas reacting directly to the active character.
  - Multi-directional atmospheric spotlights (`top`, `top-right`, `center`, `radial`) powered by character-specific lighting configurations.
  - Scalable vector silhouettes and insignias rendered with smooth multi-stop alpha masks (`mask-image`), ensuring zero boxy/rectangular artifacting and seamless environmental integration.
  - Character-tailored atmospheric effects: rain streaks (Batman, John Wick), drifting fog/mist (Sherlock, Thomas Shelby), embers (Iron Man, Naruto), scanlines (Tony Stark, Strategist), and aurora (Superman, Goku).
  - Multi-stop central readability protection scrim guaranteeing WCAG AAA contrast for all central UI widgets (clock, greeting, search bar, docks, quotes).
- **Subtle, Premium Character Identity Indicator (`DashboardHeader`):**
  - Prominently displays the active character name (e.g. `BATMAN`, `TONY STARK`), title/subtitle (e.g. `The Dark Knight`, `The Visionary Futurist`), and character visual insignia.
  - Interactive click target opening the Character Settings & Selection interface.
  - Subtle, Apple-grade aesthetic without overwhelming the New Tab screen.
- **Declarative Character Settings & Selection Modal (`PersonaSwitcherModal`, `PersonaCard`):**
  - Instant browsing and switching among 14 distinct personas: Batman, Iron Man, Tony Stark, Spider-Man, Superman, Sherlock Holmes, Thomas Shelby, John Wick, Naruto Uzumaki, Son Goku, and the original 4 archetypes (Vigilante, Stoic, Strategist, Ronin).
  - Category tabs: `All Characters`, `Comics & Heroes`, `Cinema & TV`, `Anime & Shonen`, and `Original Archetypes`.
  - Real-time search by name, title, or traits.
  - Immediate, reload-free reactivity: switching updates storage, theme tokens, background canvas, identity lockup, and wisdom quotes in zero milliseconds.
- **Character Vector Artworks Catalog (`characterArtworks.tsx`):**
  - Lightweight, resolution-independent SVG motifs for all 14 characters with zero external HTTP requests.

## [0.10.0] - 2026-09-06 — Persona AI Intelligence & Personal AI Companion (Phase 10)

### Added
- **AI Intelligence Layer Architecture ([ADR-022](./DECISIONS.md#adr-022-multi-layered-ai-intelligence-layer-decoupled-above-domain-services)):**
  - AI positioned strictly as an intelligence layer above application services (`User -> Voice/Text -> AI Orchestrator -> Context/Memory -> Tools -> App Services -> Repositories -> SQLite`).
  - Zero direct database access, zero raw SQL queries, and zero-hallucination mandate for numerical stats.
- **Provider-Agnostic LLM Interface ([ADR-023](./DECISIONS.md#adr-023-provider-agnostic-llm-interface-with-deterministic-mock-and-gemini-function-calling)):**
  - `AIProvider` interface with `MockAIProvider` (deterministic, zero-latency, offline reasoning) and `GeminiAIProvider` (Google Gemini 2.0 / 1.5 Flash function calling).
  - Managed via `AIProviderFactory` with runtime fallback.
- **Strict Tool Registry ([ADR-024](./DECISIONS.md#adr-024-strict-tool-registry-security-schema-validation-account-scoping-and-loop-defense)):**
  - 20 strongly-typed domain tools spanning profile, persona, goals, milestones, habits, habit logs, missions, streaks, progress, and memories.
  - Strict parameter validation against JSON schema, caller-argument account ID sanitization, and max 5-iteration loop breaker.
- **Structured Goal Decomposition & Habit Engine:**
  - `GoalService` managing goals, categories, target dates, and structured milestone completion tracking.
  - `HabitService` managing recurring habits, daily completion logging, and deterministic streak computation.
  - SQLite Schema Migration `002_goals_habits_ai_memory.sql` introducing `goals`, `milestones`, `habits`, `habit_logs`, and `ai_memories` tables.
- **User AI Memory Subsystem ([ADR-026](./DECISIONS.md#adr-026-user-ai-memory-architecture-decoupled-from-domain-product-data)):**
  - `AIMemoryService` managing persistent user context, preferences, and intentions.
  - Inspectable, editable, clearable in the UI via `AIMemorySettingsPanel`.
  - Strict data isolation: clearing AI memory leaves goals, habits, and progression 100% untouched. Sensitive data block.
- **Prompt Injection Hardening ([ADR-025](./DECISIONS.md#adr-025-prompt-injection-hardening-via-structural-context-sandboxing-user_data)):**
  - `AIContextBuilder` sandboxes dynamic user content within `<user_data>` delimiters with anti-tamper system directives.
- **Interactive Plan Synthesis & Approval:**
  - `ProposedPlan` synthesis presented to the user as an interactive `AIPlanPreviewCard` requiring explicit user approval before inserting goals, milestones, habits, or quests.
- **Speech-to-Text & Persona Voice Synthesis:**
  - Web Speech API integration (`SpeechService`) supporting voice directives and persona-tailored acoustic pitch and rate modulation (Vigilante: 1.05 rate/0.90 pitch; Stoic: 0.92 rate/0.95 pitch; Strategist: 1.00 rate/1.05 pitch; Ronin: 0.96 rate/0.92 pitch).
  - Deterministic voice commands for instant navigation and actions.
- **Frontend AI Companion UI:**
  - `AIAssistantDrawer` (Omnipresent `Cmd+K` / `Ctrl+J`), `AIChatMessageList`, `AIPlanPreviewCard`, `AIVoiceButton`, and `AIMemorySettingsPanel` in Settings.
  - "Intel" action button in Dashboard Header.
- **Expanded Test Coverage:**
  - Added 42 new unit and integration tests across 4 new test suites (`tests/goalsAndHabits.test.ts`, `tests/aiProviderAndTools.test.ts`, `tests/aiOrchestration.test.ts`, `tests/aiApiAndIntegration.test.ts`).
  - Repository test suite now totals **141 passing tests across 25 test suites** (100% pass rate).
- **Production Build:**
  - Total bundle size 361.63 KB (101.96 KB gzip) (< 380 KB budget), compiling in under 15s.

---

## [0.8.0] - 2026-09-06 — Backend, Authentication, Cloud Profile & Synchronization Foundation (Phase 8)

### Added
- **Application-Owned Authentication Engine ([ADR-018](./DECISIONS.md#adr-018-application-owned-authentication-architecture-via-native-cryptographic-primitives)):**
  - Node.js native `crypto.scryptSync` password hashing with randomized 16-byte salt and constant-time verification (`backend/src/auth/passwordService.ts`).
  - Standard JWT-compatible HMAC-SHA256 session token generation and verification (`backend/src/auth/tokenService.ts`).
  - Application auth service managing signup, login, session inspection, and token lifecycle (`backend/src/application/authService.ts`).
- **Relational Database & Migration Runner ([ADR-019](./DECISIONS.md#adr-019-embedded-sqlite-with-wal-mode-and-transactional-sql-migrations)):**
  - Node 22 native `node:sqlite` database client with Write-Ahead Logging (WAL) and foreign keys enabled (`backend/src/database/connection.ts`).
  - Relational schema tables: `accounts`, `profiles`, `preferences`, `missions`, `progression`, `sync_log`, `schema_migrations` (`backend/src/database/migrations/001_initial_schema.sql`).
  - Transactional SQL migration runner tracking applied versions in `schema_migrations` (`backend/src/database/migrations/migrationRunner.ts`).
- **Atomic Anonymous-to-Account Migration ([ADR-021](./DECISIONS.md#adr-021-atomic-anonymous-to-account-migration-pipeline)):**
  - Existing local-first operatives can link their entire persona world (archetype, directives, XP, streaks, preferences) to a new cloud account in a single atomic SQLite transaction with zero data loss.
- **RESTful API Delivery Layer:**
  - Strictly-typed lightweight HTTP Router with middleware execution chain and 1 MB request size bounds (`backend/src/api/router.ts`).
  - Strict CORS origin filtering for Chrome Extension IDs and localhost (`backend/src/api/middleware/cors.ts`).
  - Sliding-window rate limiter with IP tracking (`backend/src/api/middleware/rateLimiter.ts`).
  - Endpoints: Health (`/health`, `/readiness`), Auth (`/api/v1/auth/*`), Profile (`/api/v1/profile`), Progression (`/api/v1/progression`), Sync (`/api/v1/sync/*`).
- **Local-First Synchronization Engine ([ADR-020](./DECISIONS.md#adr-020-local-first-bidirectional-synchronization-with-monotonic-progression-invariants)):**
  - Offline sync queue (`src/core/sync/syncQueue.ts`) tracking operations with unique idempotency keys.
  - Background sync engine (`src/core/sync/syncEngine.ts`) with offline network awareness, automatic push/pull, and conflict resolution (monotonic progression integrity, LWW preferences).
- **Settings UI Cloud & Sync Section:**
  - Built `AccountSettingsPanel.tsx` and integrated it as a first-class category in `SettingsDrawer.tsx`.
  - Supports anonymous onboarding, connected operative telemetry, live sync status dot (Synced, Syncing, Offline, Error), manual sync trigger, safe sign-out, and explicit account deletion.
- **Expanded Test Suite:**
  - Added 28 new unit and integration tests across 5 new test suites (`tests/database.test.ts`, `tests/auth.test.ts`, `tests/applicationServices.test.ts`, `tests/api.test.ts`, `tests/clientSyncAndAuth.test.ts`).
  - Test suite now covers **99 passing unit tests across 21 test suites** (100% pass rate).

---

## [0.7.0] - 2026-09-06 — Identity, Local Profile, Data Portability & Cloud-Ready Foundation (Phase 7)

### Added
- **User Identity Domain Layer:**
  - Implemented `UserIdentity` entity abstraction (`id`, `type: 'anonymous' | 'authenticated'`, `createdAt`, `lastActiveAt`, `authProviderId`, `email`) (`src/core/types/identity.ts`).
  - Implemented `IdentityService` singleton with cryptographically secure ID generation (`anon_<uuid/hex>`), session touch, and reset primitives (`src/core/identity/identityService.ts`).
- **Local Profile Subsystem Upgrades:**
  - Enhanced `LocalProfile` with foreign-key `identityId`, schema versioning, `updatedAt` tracking, and `activePersonaId` linking (`src/core/types/profile.ts`).
  - Implemented `ProfileService` singleton supporting moniker mutation, profile projection summaries (`ProfileSummary`), and safe profile erasure (`src/core/profile/profileService.ts`).
- **Automated Storage Migration Runner:**
  - Implemented idempotent `runStorageMigration()` executed on application boot (`App.tsx`), backfilling missing identities and linking unattached legacy profiles without data loss (`src/core/profile/migration.ts`).
- **Standardized Public Export Contract (`PersonaExportV1`):**
  - Standardized JSON backup schema version 1 (`schemaVersion: 1`, `appVersion`, `exportedAt`, `source: 'persona-tab'`) with device token sanitization (`src/core/profile/dataManager.ts`).
- **Interactive Two-Phase Import Verification:**
  - Added dry-run `generateImportPreview()` utility extracting backup summary (archetype, level, XP, mission count) without writing to persistent storage (`src/core/profile/importValidator.ts`).
  - Built interactive `ImportPreviewModal` giving the user full visual clarity and explicit confirmation before applying external backup packages (`src/features/settings/components/DataManagementPanel.tsx`).
- **Granular Reset Capabilities:**
  - Added granular reset controls in `DataManagementPanel`: Reset Directives Only, Reset Progression Only, Reset Preferences Only, and full profile erasure.
  - Added inline display moniker editing with live profile persistence.
- **Unit Test Coverage Expansion:**
  - Created test suites for Identity Service (`tests/identityService.test.ts`), Profile Service (`tests/profileService.test.ts`), Data Portability (`tests/dataPortability.test.ts`), and Migration Runner (`tests/migration.test.ts`).
  - Reached 71 automated tests passing across 16 test suites.
  - Production build: ~343 KB uncompressed (< 350 KB budget), ~95 KB gzip.

---

## [0.6.0] - 2026-09-06 — Personalization, Customization, Settings & Premium Polish (Phase 6)

### Added
- **User Preferences Domain Architecture:**
  - Strongly typed `UserPreferences` schema categorized by Appearance, Dashboard, Search, Clock, Quick Links, Missions, Progression, and Accessibility (`src/core/types/preferences.ts`).
  - Implemented `PreferencesService` singleton managing domain mutations and reactive persistence (`src/core/profile/preferencesService.ts`).
  - Implemented `PreferencesContext` and `usePreferences` hook with automatic multi-tab synchronization via `IStorageService.subscribe()`.
- **Local Profile & Multi-Client Abstraction:**
  - Implemented `LocalProfile` with stable UUID identifier, schema versioning, display moniker, and architectural capability tier (`free` / `premium` / `creator`) without remote authentication dependencies ([ADR-016](./DECISIONS.md#adr-016-local-profile-abstraction-theme-precedence-engine--safe-data-import)).
- **Theme Precedence Engine Refinement:**
  - Deterministic evaluation pipeline: `System Baseline` $\rightarrow$ `Persona Theme Defaults` $\rightarrow$ `User Preference Overrides` (`src/features/theme/themeEngine.ts`).
  - Supports light mode luminance inversion, atmosphere lighting scaling (`subtle`, `balanced`, `immersive`), glass surface opacity (`translucent`, `medium`, `solid`), vignette depth, and readable neutral typography override.
  - Four curated presentation presets: `Cinematic`, `Pure`, `Focus`, and `Retro`.
- **Centralized Motion & Density System:**
  - Defined centralized motion tokens (`instant`, `fast`, `normal`, `expressive`) with automatic `prefers-reduced-motion` compliance (`src/core/theme/motion.ts`).
  - Added layout density modes: `comfortable` ($1.5\text{rem}$ spacing) and `compact` ($1.0\text{rem}$ spacing).
- **Apple-Grade Settings Drawer:**
  - Replaced temporary stub with full `SettingsDrawer` component featuring progressive category disclosure (`Environment`, `Dashboard`, `Directives & RPG`, `Search & Clock`, `Accessibility`, `Data & Identity`).
  - Built reusable `SegmentedControl` and `SettingToggleRow` components.
- **Safe Data Management & Import/Export:**
  - Implemented `DataManager` enabling one-click JSON backup export download (`persona-backup-YYYY-MM-DD.json`).
  - Built security-conscious `validateImportPayload` validating version, whitelisting safe protocols (`http:`, `https:`), and clamping progression bounds to prevent exploits.
  - Isolated safe preference reset from destructive data clear.
- **Expanded Test Suite:**
  - Added unit tests for Preferences Service (`preferencesService.test.ts`), Import Validator (`importValidator.test.ts`), Motion Tokens (`motionTokens.test.ts`), and Theme Precedence (`themePrecedence.test.ts`).
  - Test suite now covers 56 passing unit tests across 12 test suites.
  - Production build: ~327 KB uncompressed (< 350 KB budget), ~92 KB gzip.

---

## [0.5.0] - 2026-09-06 — Core Dashboard & Premium New Tab Experience (Phase 4)

### Added
- **Apple-Inspired Digital Clock & Date HUD:**
  - Implemented [`Clock.tsx`](../src/features/dashboard/components/Clock.tsx) with ultralight 72–96px typography (`font-weight: 200`, tracking `-0.04em`).
  - Isolated 1-second interval execution inside [`useClock.ts`](../src/features/dashboard/hooks/useClock.ts) to prevent root re-renders ([ADR-014](./DECISIONS.md#adr-014-isolated-clock-tick-lifecycle)).
  - Supported 12-hour (with uppercase monospace AM/PM pill) and 24-hour display modes, plus optional seconds.
- **Contextual Mindset Greeting:**
  - Implemented [`Greeting.tsx`](../src/features/dashboard/components/Greeting.tsx) generating persona-aware directives based on time of day (morning, afternoon, evening, night).
- **Command Search Bar:**
  - Implemented [`SearchBar.tsx`](../src/features/dashboard/components/SearchBar.tsx) centered floating glass pill with blur, border focus, and keyboard `/` hotkey activation.
  - Multi-engine search support: Google, DuckDuckGo, Brave, Bing, and Ecosia with quick switcher dropdown.
  - Direct URL navigation (`isDirectUrl()` detection) routing typed domain URLs straight to destination.
- **Quick Links Launcher Dock:**
  - Implemented [`QuickLinksDock.tsx`](../src/features/quicklinks/components/QuickLinksDock.tsx) and [`AddQuickLinkModal.tsx`](../src/features/quicklinks/components/AddQuickLinkModal.tsx).
  - High-res domain favicon resolution using Google Favicon API with fallback Lucide icon.
  - Full CRUD operations with `chrome.storage.local` persistence via [`useQuickLinks.ts`](../src/features/quicklinks/hooks/useQuickLinks.ts).
- **Persona Principle & Quote Wisdom Card:**
  - Implemented [`PersonaPrincipleCard.tsx`](../src/features/dashboard/components/PersonaPrincipleCard.tsx) with tabbed switching between Operating Principles and Quotes, plus a manual cycle trigger.
- **Ambient Lighting Architecture:**
  - Injected an atmospheric radial blur layer (`blur-[140px] opacity-15`) behind the clock stack responding dynamically to `var(--accent)`.
- **Dashboard Settings Modal:**
  - Implemented [`SettingsModalStub.tsx`](../src/features/dashboard/components/SettingsModalStub.tsx) allowing users to configure search engine, 12h/24h clock, show seconds toggle, and sound effects.
- **Expanded Test Suite:**
  - Added unit tests for Clock (`clock.test.ts`), Search Bar (`search.test.ts`), and Quick Links (`quicklinks.test.ts`).
  - Test suite now covers 33 unit tests across 8 test suites (100% passing).
  - Production bundle verified: ~285 KB uncompressed (<350 KB budget), ~83 KB gzip.

---

## [0.4.0] - 2026-09-06 — Persona Registry & Dynamic Theme Engine (Phase 3)

### Added
- Extended `PersonaDefinition` with `PersonaCategory` classification and structured `PersonaTrait` objects.
- Implemented 4 built-in archetypes in [`builtInPersonas.ts`](../src/features/persona/data/builtInPersonas.ts).
- Built centralized `PersonaRegistry` singleton and `PersonaContext` with reactive multi-tab storage sync ([ADR-013](./DECISIONS.md#adr-013-centralized-registry--id-only-persistence-strategy)).
- Built dynamic OKLCH `themeEngine` and Apple-inspired `PersonaSwitcherModal` with trait telemetry meters.

---

## [0.3.0] - 2026-09-06 — Extension Foundation & Scaffolding (Phase 2)

### Added
- Core Toolchain: Vite 6, React 19, TypeScript strict, Tailwind CSS v4, Vitest, Manifest V3.
- Isolated PostCSS boundary ([ADR-012](./DECISIONS.md#adr-012-isolated-postcss-boundary-for-build-stability)).
- Dual-mode `IStorageService` (`ChromeStorageAdapter` and `LocalStorageAdapter`).

---

## [0.2.0] - 2026-09-06 — Product Architecture & Specification (Phase 1)

### Added
- User Journey, strict MVP boundary classification, and ADR-007 through ADR-011.

---

## [0.1.0] - 2026-09-06 — Project Initialization (Phase 0)

### Added
- Isolated Git repository setup and persistent project memory suite.

## Unreleased · Discovery and focus

- Add Startup Funding, publisher checks for BBC and TechCrunch, undated story labels and GitHub Rising. Load preferences beyond six categories in bounded batches and ignore superseded responses.
- Add a ten-minute preset, dim focus backgrounds and three offline gradient wallpapers.
- Add contributor and privacy policies, code licensing, regression coverage and CI. Manual unpacked extension testing and release rights review remain pending.
- Use a Chrome alarm to reconcile focus rules when the dashboard is closed. Record the blocked hostname without a full URL on new attempts.
- Defer feed requests until Explore opens. Upgrade Vitest and refresh locked dependencies. CI now checks high and critical npm advisories.
