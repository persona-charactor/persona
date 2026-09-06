# GEMINI.md — Gemini & Antigravity CLI Guidelines

> Master operational instructions are maintained in [`/AGENTS.md`](./AGENTS.md).  
> All Gemini / Antigravity agents must read and adhere to `AGENTS.md` and the documents in [`/docs/`](./docs/).

---

## Commands
- `npm run dev` — Launch Vite development server with HMR
- `npm run build` — Compile production extension build into `dist/`
- `npm run typecheck` — Run TypeScript compiler check (`tsc --noEmit`)
- `npm run lint` — Run ESLint check
- `npm test` — Run test suite

---

## Antigravity / Gemini Operational Rules
1. Follow the AI Session Protocol: `READ → UNDERSTAND → INSPECT → PLAN → IMPLEMENT → TEST → DOCUMENT → SUMMARIZE`.
2. Do not overwrite user code or established architecture without reviewing [`/docs/DECISIONS.md`](./docs/DECISIONS.md).
3. Ensure high-performance, local-first Chrome Extension MV3 compliance on every code change.
4. Keep documentation in [`/docs/`](./docs/) up to date at all times.
