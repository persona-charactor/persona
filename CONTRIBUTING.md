# Contributing to Persona

Start with the [README](README.md) and [agent and architecture notes](AGENTS.md). Use a GitHub issue for reproducible product bugs or proposals. Send vulnerabilities privately through [SECURITY.md](SECURITY.md).

1. Fork this repository, branch from current master and keep one change per PR. Use Node 24 and npm ci. Keep package-lock.json in sync and exclude dist, secrets, local databases, profiles and generated build state.
2. Keep the dashboard local-first. Avoid blocking network calls at startup, remote code, inline scripting and unnecessary permissions. Explain all changes to manifest access and third-party requests. Do not send notes or browsing history to discovery providers.
3. Use strict TypeScript and existing components. Support keyboard navigation, contrast, narrow windows and reduced motion. Document sources, cache failure and ranking behaviour. Do not claim automated fact-checking.
4. Provide original assets or document creator, source URL, licence and redistribution permission in NOTICE.md. Use fictional sample data. By submitting code or docs you confirm you can contribute them under the repository MIT licence.
5. Run npm run typecheck, npm test and npm run build. Add tests for regressions. Load dist unpacked in a test profile. Check new tab, keyboard shortcuts, offline states and any changed feature. For focus changes, verify rules persist on pause and clear after completion or manual stop, including with the dashboard closed. For news changes, verify source, timestamps and no-result states.
6. Open a PR to master with evidence, screenshots for UI work, risks and rollback steps. Resolve review conversations. Maintainers verify rights, permissions and passing CI before merging. Keep publishing separate from merging.
