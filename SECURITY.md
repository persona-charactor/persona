# Privacy and security

Use [private vulnerability reporting](https://github.com/persona-charactor/persona/security/advisories/new) for sensitive issues. If unavailable, request a private channel without posting details. Include the affected commit, Chrome version and redacted reproduction steps. Never attach tokens, real notes, browsing history or private profiles.

The Manifest V3 extension uses storage for local state, alarms for focus expiry even with the dashboard closed, declarativeNetRequest for focus redirects, and tabs and webNavigation for site checks. Its current host permission covers all HTTP and HTTPS sites. This is broad access. Inspect public/manifest.json and src/background before installing. Keep tests in a separate Chrome profile.

Opening Explore contacts external publishers, APIs and image hosts. They can receive network metadata. Search queries go to your selected search provider. The development fallback can proxy feed URLs via AllOrigins. Optional account and sync features involve a backend. Local-first does not mean all functionality stays offline.

Maintainers should reproduce privately, assess user impact, remove exposed credentials, prepare a regression test and coordinate a fix. See [security architecture](docs/SECURITY.md).
