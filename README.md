# Asterweave Interactive Fiction Engine

*Stories woven. Worlds imagined.*

## About

Asterweave is an open-source, platform-independent interactive fiction engine designed to empower storytellers to create imaginative worlds, engaging narratives, and meaningful choices.

Imagine a mysterious world to explore, a conversation that changes the course of a story, or an adventure shaped by the player's decisions. Asterweave is designed to provide reusable gameplay mechanics so authors can focus on the worlds, characters, rules, and stories they want to share.

Asterweave is an engine, not a game. Its goal is to support creative expression across genres without prescribing a setting, narrative structure, or interaction style.

**Asterweave is in initial development.** The creative possibilities and capabilities described below represent the approved product direction, not a claim that every planned capability is available today. See [Project Status](#project-status) for current availability.

## What You Can Create

Inspired by text adventures, visual novels, and Choose Your Own Adventure experiences, Asterweave is intended to support:

- **Text adventures** — Explore locations, interact with objects, and solve problems through text-based commands.
- **Choice-based stories** — Shape relationships, narrative progression, and outcomes through authored decisions.
- **Visual experiences** — Present interactive stories through graphics, dialogue, and multimedia supplied by a host application.
- **Hybrid games** — Combine commands, choices, and object interactions within a single experience.

These are illustrative possibilities, not required game features. Authors will be able to choose interaction methods appropriate to their games, with equivalent gameplay interactions sharing the same underlying engine behavior.

## Who Asterweave Is For

- **Storytellers and game authors** — Create interactive worlds without having to implement common gameplay mechanics or modify the engine itself. The planned authoring approaches aim to accommodate both newcomers to programming and experienced technical authors.
- **Players** — Explore, discover, and make meaningful decisions in independently authored interactive experiences without needing the tools used to create them.
- **Integration developers** — Embed the engine in independently developed applications and create interfaces and presentation suited to their audiences.
- **Contributors** — Help shape and develop an open-source foundation for interactive storytelling.

## Creating Your Game

Asterweave's planned authoring approaches are complementary, giving authors flexibility in how they work:

- **Direct JSON authoring** — Define game content and rules directly in the engine's canonical game definition format using a preferred text editor.
- **Declarative authoring language** — Write games in a human-readable language designed for storytellers without traditional programming experience. A first-party converter will translate authored content into JSON independently of Creator.
- **Asterweave Creator** — A planned integrated development environment (IDE) dedicated to interactive fiction, initially supporting declarative language authoring and interactive script testing, with conversion, game preparation and distribution preparation delivered progressively. The approved future graphical Game Designer creates and modifies the same declarative scripts behind the scenes. Creator is also intended to offer selected player-facing interface options so authors can prepare playable experiences without developing their own host applications.

The authoring tools are intended to be optional during gameplay: players will not need Creator, the Build Tool, the language converter, or the original development environment to experience a prepared game.

## Design Direction

Asterweave is designed around reusable gameplay behavior that is separate from presentation and platform-specific services. The approved direction includes:

- **Flexible interaction** — Games may combine different interaction styles without duplicating their underlying gameplay logic.
- **Portable, offline-first gameplay** — The engine is designed to run without requiring a particular browser, operating system, JavaScript runtime product, user interface, internet connection, or third-party engine runtime dependencies.
- **Embeddable engine** — Independently developed host applications can provide player interfaces, presentation, storage, and other platform-specific services through documented integration contracts, including the initial source-level public boundary.
- **Independent distribution** — The planned standalone Build Tool will prepare games using the complete precompiled minified core, selected separate extension artifacts and an encrypted game definition, with applicable host and resources for independent play.

Browser interfaces, terminals, desktop and mobile applications, and community-platform integrations are examples of potential host experiences, not claims of current or guaranteed platform support. Games will require a compatible execution environment, and optional network-dependent host experiences may require connectivity.

## Project Status

Asterweave is in initial development. The source implements bounded canonical definition acceptance, explicit core composition, authoritative placement and instance lifecycle, Look and Move, the initial public engine API and standalone plain JSON recovery. See the [Developer Integration Guide](docs/guides/DEVELOPER_INTEGRATION_GUIDE.md) and [Samples](samples/README.md).

These are development capabilities, not an official release or a complete playable reference game. Creator, first-party authoring and distribution tools, and the integrated game demonstration are not yet available. No platform support is implied by source availability.

The project's [GitHub Issues](https://github.com/ja-sanborn/asterweave/issues) provide the authoritative development backlog, approved work scope and applicable progress information.

## Documentation

Explore the product direction and terminology:

- [Asterweave Product Overview](docs/requirements/PRODUCT_OVERVIEW.md) — Approved product vision, scope, intended capabilities, and foundational requirements.
- [Asterweave Product Glossary](docs/requirements/GLOSSARY.md) — Informative reference for established product terminology.

For development and contribution documentation, start with the [Central Documentation Index](DOC_INDEX.md) and its [task-specific reading paths](DOC_INDEX.md#reading-paths).

| Resource | Purpose |
| --- | --- |
| [Contributing](CONTRIBUTING.md) | Contributor participation, responsibilities and community communication. |
| [Code of Conduct](CODE_OF_CONDUCT.md) | Community behavior, conduct reporting and moderation. |
| [Issue Management](docs/development/ISSUE_MANAGEMENT.md) | Development backlog, issue lifecycle, authorization and completion requirements. |
| [Programming Language and Runtime Standards](docs/development/LANGUAGE_RUNTIME_STANDARDS.md) | Authoritative language, runtime, portability, compatibility and dependency requirements. |
| [Security Policy](SECURITY.md) | Private vulnerability reporting and information protection. |
| [AI Contributor Instructions](AGENTS.md) | Applicable operational instructions for AI contributors. |

Additional documentation will be introduced as product requirements and capabilities are established.

## Contributing and Community

Asterweave welcomes constructive participation from people of different backgrounds and experience levels, including responsible human-authored, AI-assisted and authorized AI-generated contributions.

Read [CONTRIBUTING.md](CONTRIBUTING.md) for contribution requirements, maintainer authorization boundaries and development participation guidance.

- Use [GitHub Discussions](https://github.com/ja-sanborn/asterweave/discussions) for general questions, community assistance, exploratory ideas and relevant conversations.
- Use [GitHub Issues](https://github.com/ja-sanborn/asterweave/issues) for ordinary defect reports, feature proposals and authorized development work.
- Follow the [Code of Conduct](CODE_OF_CONDUCT.md) for respectful community participation and private reporting of conduct concerns.
- AI contributors must also follow [AGENTS.md](AGENTS.md).

Community participation does not independently authorize implementation or integration of proposed contributions. Follow the applicable project approval and development requirements.

Community assistance is provided on a best-effort basis within available project resources.

## Security

Report suspected security vulnerabilities privately in accordance with the [Security Policy](SECURITY.md).

Do not disclose sensitive vulnerability information through public issues, discussions, pull requests or other public communication channels.

## License and Attribution

Asterweave is licensed under the [Mozilla Public License, version 2.0](LICENSE) (MPL-2.0).

Independent games, integrations and other separately authored material may use different licenses where permitted by applicable licensing obligations.

Asterweave was created by [JA Sanborn](https://github.com/ja-sanborn).

See [AUTHORS.md](AUTHORS.md) and [NOTICE](NOTICE) for project attribution, contributor acknowledgment and licensing notices.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
