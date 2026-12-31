<div align="center">

# Persona New Tab

**Your browser. Your alter ego.**

A free Chrome extension for choosing a daily mission, protecting focus time and catching up with the world between sessions.

[![Persona CI](https://github.com/persona-charactor/persona/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/persona-charactor/persona/actions/workflows/ci.yml)
[![MIT code](https://img.shields.io/badge/code-MIT-87dfbb)](LICENSE)
![Chrome Manifest V3](https://img.shields.io/badge/Chrome-Manifest_V3-8caaff)

[Install locally](#install-locally) · [Explore](#how-discovery-works) · [Privacy](SECURITY.md) · [Contribute](CONTRIBUTING.md)

</div>

| The Strategist | The Ronin | The Vigilante |
|:---:|:---:|:---:|
| ![Strategist artwork](public/characters/strategist/character.svg) | ![Ronin artwork](public/characters/ronin/character.svg) | ![Vigilante artwork](public/characters/vigilante/character.svg) |

## Try it in one minute

Open a new tab. Press **P** to choose a persona, **M** to set a mission and **F** to start a ten-minute sprint. The background dims while the timer runs. Pause or finish to bring the scene back. Pausing keeps site blocking active until you resume and finish or end the session. Press **E** when you are ready to explore.

| Shortcut | What opens | What to try |
|---|---|---|
| **P** or **C** | Persona switcher | Change the character and atmosphere |
| **M** | Missions | Pick the next thing you want to finish |
| **F** | Focus | Choose 10, 25, 45, 60 or custom minutes and manage distracting sites |
| **E** | Explore | Choose topics, search stories or refresh the feed |
| **,** | Settings | Under Environment, choose Persona, Aurora, Sunset or Midnight |

Keep quick links and draggable notes nearby. The three additional wallpapers use local CSS gradients, so they need no image service or subscription.

## Install locally

Use Node.js 24 and npm. From a terminal run

```sh
git clone https://github.com/persona-charactor/persona.git
cd persona
npm ci
npm run build
```

1. Open `chrome://extensions` in Chrome and enable **Developer mode**.
2. Choose **Load unpacked** and select the generated **dist** folder.
3. Open a new tab. After changes, rebuild and click **Reload** on the extension card.

Use a separate development profile while testing site blocking. The local dashboard works without starting a backend. A Vite preview alone cannot exercise Chrome's extension APIs.

## How discovery works

Open **Explore → Customize** to enable categories on an existing installation. Your saved selections are preserved.

| Feed | What you see |
|---|---|
| Latest News and World | BBC headlines with HTTPS publisher-domain checks and links to the original reporting |
| Startup Funding | TechCrunch Funding headlines filtered for financing terms. Coverage is selective and may include related news |
| GitHub Rising | Public repositories created in the past 30 days, ordered by total stars. This is a discovery ranking independent of GitHub Trending |
| For You | Stories from enabled topics, deduplicated across feeds and ordered by publication date |

A domain check establishes where a link points. It cannot verify a claim. Open the reporting and compare independent sources before relying on it. Missing timestamps are labelled. During outages, previously fetched stories may appear with a cache notice.

## Development

Run `npm run dev` for UI iteration. Before submitting run `npm run typecheck`, `npm test` and `npm run build`. CI also checks the packaged manifest, background worker, icons and pages.

- [Architecture](docs/ARCHITECTURE.md) · [Data model](docs/DATA_MODEL.md) · [Changes](docs/CHANGELOG.md)
- [Contribution guide](CONTRIBUTING.md) · [Community standards](CODE_OF_CONDUCT.md) · [Report a security issue](SECURITY.md)

## Licence and content

Original software and documentation are available under the [MIT licence](LICENSE). Free use of the extension does not grant rights to third-party characters, likenesses, marks, artwork, article content or external images. See [content rights](NOTICE.md) before redistributing a build.
