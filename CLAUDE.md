# CLAUDE.md — Claude Code & Multi-AI Guidelines

> Master operational instructions are maintained in [`/AGENTS.md`](./AGENTS.md).  
> All Claude agents must read and adhere to `AGENTS.md` and the documents in [`/docs/`](./docs/).

---

## Commands
- `npm run dev` — Launch Vite development server with HMR
- `npm run build` — Compile production extension build into `dist/`
- `npm run typecheck` — Run TypeScript compiler check (`tsc --noEmit`)
- `npm run lint` — Run ESLint check
- `npm test` — Run test suite

---

## Multi-AI Coordination Rules
1. Always inspect the current repository before making assumptions.
2. Read [`/AGENTS.md`](./AGENTS.md) and [`/docs/PROJECT_CONTEXT.md`](./docs/PROJECT_CONTEXT.md) at the start of any non-trivial session.
3. Keep module boundaries clean and update [`/docs/CHANGELOG.md`](./docs/CHANGELOG.md) upon completing significant features.
4. Record any new architectural decision in [`/docs/DECISIONS.md`](./docs/DECISIONS.md).
