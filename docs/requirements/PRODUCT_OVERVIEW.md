# Asterweave Product Overview

*Stories woven. Worlds imagined.*

## Contents

- [Purpose and Authority](#purpose-and-authority)
- [Product Vision and Objectives](#product-vision-and-objectives)
- [Intended Audiences and Use Cases](#intended-audiences-and-use-cases)
- [Product Scope and Boundaries](#product-scope-and-boundaries)
- [Engine Architecture](#engine-architecture)
- [Gameplay Behavior and State](#gameplay-behavior-and-state)
- [Engineering, Security and Compatibility](#engineering-security-and-compatibility)
- [Game Authoring](#game-authoring)
- [Game Preparation, Distribution and Loading](#game-preparation-distribution-and-loading)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Purpose and Authority

This document establishes Asterweave's approved high-level product direction: its vision, objectives, audiences, intended capabilities, boundaries and foundational design requirements. It is primarily intended for maintainers and human and AI contributors, and also provides context for game authors, integration developers and prospective users.

The overview guides subsequent product requirements, architecture, technical contracts, decisions and development planning without prescribing detailed subsystem designs, interfaces or implementation sequencing. Normative statements establish obligations and expectations; explanations and examples provide context without independently creating requirements.

Subsequent requirements, designs and contracts shall remain consistent with the approved product direction unless explicitly amended or superseded through an approved decision. Existing governance, engineering standards and workflows remain authoritative for their respective subjects. Product or design approval does not independently authorize implementation.

The capabilities described are intended functionality, not claims of implementation, verification or release. Compatibility, availability and support claims require applicable evidence. Historical implementations and decisions do not independently establish current requirements or supported capabilities.

## Product Vision and Objectives

Asterweave is an open-source interactive fiction engine designed to empower storytellers to create imaginative worlds, engaging narratives and meaningful interactive experiences. It bridges creative storytelling and software-driven gameplay, allowing authors to focus on their worlds, characters, rules and stories instead of repeatedly implementing common mechanics.

Its objectives are to:

- Enable creative expression across genres and storytelling styles.
- Make game authoring approachable to people without traditional programming experience while retaining flexibility for technical authors.
- Support diverse and combined interaction methods through reusable gameplay capabilities.
- Enable portable, independently distributable games without unnecessary platform or service dependencies.
- Establish dependable, secure, maintainable and composable engine functionality with predictable behavior and clear integration boundaries.

Asterweave draws inspiration from ZIL, Ren'Py, and Choose Your Own Adventure experiences. It should support the general concepts of text-based commands, visual novel interactions, and authored choices without attempting to replicate those systems.

Text-based interaction, visually presented narratives and authored choices are complementary approaches that games may use individually or in combination. Asterweave does not seek to reproduce its inspirations' implementations, languages, interfaces or fictional content.

## Intended Audiences and Use Cases

### Product Audiences

| Audience | Role and intended benefit |
| --- | --- |
| Game authors | Creative storytellers, technical authors and collaborative teams define content, rules, narrative and interactions through direct authoring or dedicated tools. |
| Players | Experience authored worlds through exploration, dialogue, decisions, problem-solving and other game-defined interactions, independently of authoring tools. |
| Integration developers | Embed the engine in applications, providing interaction, presentation, storage and other platform-specific capabilities through documented integration contracts. |

An individual may fulfill more than one role. Authors should not need to modify engine source code to create games using supported capabilities.

### Representative Use Cases

| Use case | Illustrative experience |
| --- | --- |
| Text-based exploration | Explore locations and interact with objects using textual commands. |
| Choice-based storytelling | Select authored alternatives that influence narrative progression and outcomes. |
| Visually presented interactive fiction | Experience narrative and dialogue through graphics or multimedia, with gameplay managed independently of presentation. |
| Hybrid interactive experiences | Combine commands, choices and object interactions using common gameplay behavior. |
| Independent game authoring | Create and maintain definitions in a preferred text editor without Creator. |
| Application integration | Embed the engine in a compatible application with a custom interface and platform services. |
| Independent game distribution | Prepare a game that players can experience without the original authoring or development environment. |

These examples illustrate product applications, not mandatory game features, implementation mechanisms or platform support commitments.

## Product Scope and Boundaries

Asterweave is an interactive fiction engine, not a game. Games will be introduced later as samples and reference implementations. A future configuration application will facilitate game creation but will not be required to run the engine.

The engine shall not be designed around any particular fictional genre, setting, storyline or game. It shall provide general-purpose capabilities that allow storytellers to create their own worlds and experiences.

Sample and reference games demonstrate engine capabilities, support learning and provide practical examples; they remain separate from the engine and do not establish game-specific design requirements.

The broader product includes the core engine, optional first-party extensions, declarative game definitions, authoring language and converter, Creator, a custom build tool, loading capabilities, first-party host converters and documented application integration. The engine owns reusable gameplay behavior; authors own game-specific content, narrative, rules and presentation configuration; integrating applications own presentation and platform services.

Asterweave is not intended to be a single game, a replica of an existing system, or a universal presentation or storage framework. It does not prescribe a fictional setting, narrative structure, player interface, physical storage technology or mandatory interaction style. Creator and development tools are not gameplay prerequisites. The portable engine does not incorporate graphical rendering, audio playback or other platform-specific presentation mechanisms as inherent responsibilities.

Capabilities not established by approved requirements are not implied commitments. Compatible applications may provide additional capabilities outside the engine's boundaries, subject to applicable product requirements.

## Engine Architecture

### Component Responsibilities

The architecture separates the portable gameplay engine from authored data, authoring and distribution tools, and host applications. The following conceptual allocation is not a prescribed module inventory or implementation structure.

| Component | Principal responsibility |
| --- | --- |
| Core engine | Interpret canonical game definitions, provide foundational rule and interaction behavior, maintain and protect authoritative state, and expose documented contracts. |
| First-party extensions | Add optional engine functionality while reusing authoritative behavior and respecting engine boundaries. |
| Game definition | Describe authored content, rules, narrative, initial conditions and intended interactions. |
| Authoring language and converter | Provide independent human-readable authoring and translation to canonical JSON. |
| Creator | Provide a progressive integrated development environment, beginning with declarative language authoring and interactive testing; the future graphical Game Designer works with the same authored scripts. Integrate authoritative conversion, game preparation and distribution capabilities. |
| Build tool | Prepare gameplay foundations and complete distributions using compatible precompiled engine artifacts and encrypted game definitions, independently or through external invocation by Creator. |
| Loading capabilities | Normalize supported game definition representations for the core engine. |
| Host converter | Interpret applicable engine responses and authored presentation data for a consuming host. |
| Host application | Provide or coordinate compatible execution, player interaction, presentation, physical storage and platform-specific services. |

The engine shall consist of cohesive, reusable components. Games should be able to utilize the capabilities they require without being burdened by unrelated functionality. No particular interaction style shall be mandatory.

Physical inclusion of engine artifacts follows the complete-core and selective-extension distribution model; applicable runtime component participation remains controlled through the engine composition contracts. See [Engine Architecture](../architecture/ENGINE_ARCHITECTURE.md), [Build Tool Contract](../architecture/contracts/BUILD_TOOL_CONTRACT.md) and [Distribution Contract](../architecture/contracts/DISTRIBUTION_CONTRACT.md).

Components should have cohesive responsibilities, encapsulated implementations and documented integration boundaries. This supports independent development, maintenance, verification and composition while preserving common gameplay behavior.

Asterweave shall distinguish between its core engine and optional first-party extensions that provide additional functionality. Extensions shall remain components of the Asterweave engine, rather than third-party dependencies or independent products. Extensions shall maintain clear responsibility boundaries, communicate through documented contracts, and reuse authoritative engine functionality rather than duplicating it. The core engine shall remain independently usable without optional extensions.

Extensions remain subject to the engine's engineering, portability, security and state-management requirements. The core engine is independently usable without optional extensions or unrelated supporting capabilities. Specific core and extension allocations, module dependencies, discovery and lifecycle mechanisms remain matters for detailed architecture. No third-party extension ecosystem or support commitment is implied.

### Platform Independence and Offline Operation

The engine shall be embeddable and independent of any particular operating system, browser, JavaScript runtime or user interface. Platform-specific responsibilities shall remain outside the engine.

The engine uses standard ECMAScript and native ECMAScript modules under the [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md). Node.js is the official development and verification runtime, not an inherent requirement of the engine or its distributions. Platform independence does not establish compatibility with every ECMAScript environment.

Games should be capable of running entirely offline, without requiring internet connectivity, external services, AI services or third-party engine runtime dependencies.

The engine has zero third-party runtime dependencies. Game distributions are intended to contain the resources necessary for their intended offline experience. Supporting applications and development tools remain subject to their applicable dependency requirements. Optional connected application capabilities must not undermine the engine's offline-first direction.

## Gameplay Behavior and State

### Gameplay and Presentation

The engine shall be responsible for gameplay mechanics, world behavior and gameplay state independently of how those experiences are presented. Text, graphics, audio and other presentation methods shall not dictate engine design.

Regardless of whether a player types a command, selects a choice, clicks an object or interacts through another interface, equivalent gameplay interactions should use the same underlying engine behavior. Gameplay logic shall not be duplicated between interaction methods.

For example, a text command, an authored choice and a click on a door can initiate equivalent behavior when the game defines them as equivalent interactions. The engine evaluates the rules and current state; the application presents the result. Games need not expose every interaction through every input method. Interaction representation, interpretation, validation and execution mechanisms belong to detailed design.

### Determinism and State Integrity

Given equivalent initial conditions, inputs and random state where applicable, the engine should produce equivalent gameplay outcomes. This supports reliable testing, debugging and reproducible gameplay experiences.

Predictability supports authors' understanding of rules and contributors' ability to reproduce outcomes and investigate defects. Determinism does not prohibit randomness or variation, but equivalent gameplay behavior should not vary unintentionally with the host application or input method. Foundational randomness, event ordering and time-dependent behavior are governed by the [Gameplay Interaction Contract](../architecture/contracts/GAMEPLAY_INTERACTION_CONTRACT.md) and [State Contract](../architecture/contracts/STATE_CONTRACT.md); concrete mechanisms remain subsequent design responsibilities.

Authored game definitions shall remain independent of mutable gameplay state. Each running game shall maintain its own authoritative state, protected against unintended changes, inconsistent data and interference between game instances.

The game definition describes authored content, rules and initial conditions; gameplay state represents the changing conditions of a particular playthrough. Independent sessions may use the same definition without changing it or interfering with one another. Extensions and applications must respect state-management contracts rather than establish competing authoritative state. Foundational state ownership, consistency, validation and persistence obligations are governed by the [State Architecture](../architecture/STATE_ARCHITECTURE.md) and associated contracts; concrete representations and mutation mechanisms remain detailed design responsibilities.

### Data and Saved-Game Portability

Game definitions and saved gameplay state shall be independent of the platforms and applications that consume them. The engine shall not dictate how or where games and saved data are physically stored.

Saved gameplay state shall use JSON as its canonical data format. Encryption of saved gameplay state is not a mandatory requirement.

The engine concerns itself with game definitions, state and applicable restoration behavior rather than physical file or database management. Integrating applications select storage mechanisms subject to applicable contracts. Portable data does not imply compatibility across every version; serialization, validation, versioning and migration require separate specifications.

## Engineering, Security and Compatibility

### Engineering Approach

Object-oriented design, encapsulation and component isolation shall be preferred wherever reasonably possible. The engine shall follow SOLID and DRY principles and apply appropriate Gang of Four design patterns within the capabilities of standard ECMAScript. Exceptions to object-oriented design require documented technical justification and applicable maintainer approval.

The preferred approach emphasizes encapsulation, cohesive responsibilities, controlled dependencies, maintainability and testability. SOLID guides responsibilities and abstractions; DRY promotes reuse of authoritative behavior and knowledge. Design patterns should address demonstrated needs rather than introduce unnecessary complexity. Detailed class structures, composition and pattern selection remain subject to approved technical design and existing engineering standards.

### Security

The engine shall establish clear trust boundaries, validate externally supplied data, protect gameplay state and prevent unauthorized operations. Security shall be a foundational design consideration rather than something added retrospectively.

Game definitions, saved state and other externally supplied information are not inherently trustworthy, even when produced by first-party tools. Security responsibilities must be allocated among the engine, extensions, supporting tools and host applications, preserving state integrity, platform independence and dependency restrictions. Threat models, controls, validation and cryptographic requirements belong to detailed security design.

### Public Contracts and Compatibility

The engine shall expose deliberate, documented public interfaces and data contracts. Internal implementations should be free to evolve without unnecessarily disrupting games and applications that depend upon supported contracts.

Supported public interfaces and data contracts allow games, extensions and applications to use engine capabilities without depending unnecessarily on internal implementation details. Compatibility commitments must be defined and supported by evidence; documentation alone does not guarantee indefinite backward compatibility. Detailed interface and data specifications, versioning, deprecation and migration belong to subsequent approved work.

## Game Authoring

### Game Definitions and Authoring Approaches

Games should be defined through declarative data and configuration rather than requiring authors to modify engine source code. The engine provides reusable behavior, while the game defines its content, rules, narrative and intended experience.

Declarative definitions describe content, relationships, rules and intended behavior rather than implement reusable engine mechanics. The supported constructs and validation rules will be defined through detailed functional requirements and data contracts. Declarative authoring does not imply arbitrary scripting or unrestricted execution of authored instructions.

Asterweave should ultimately empower storytellers who do not necessarily have programming experience, while allowing technically experienced authors to work directly with game definitions without requiring a graphical configuration application.

JSON is the canonical game definition format consumed by the core engine, regardless of the authoring approach. Its structure, data types, validation, versioning and compatibility requirements belong to detailed contracts. Direct JSON authoring, the declarative language and Creator are complementary approaches; none requires a particular editor.

### Declarative Language and Conversion

Asterweave shall provide a human-readable, declarative authoring language that allows storytellers to write games without requiring traditional programming knowledge. A first-party language converter shall translate authored content into the canonical JSON game definition format. The language and converter shall be independently usable without the Creator application, allowing authors to use their preferred text editor. Direct JSON authoring shall remain supported, and the engine shall not require the authoring language or converter during gameplay.

The language should emphasize clarity, consistency and accessibility. The converter translates valid authored content into conforming canonical JSON while preserving its meaning; conversion does not establish trust or remove applicable validation requirements. The core does not depend on the converter for definitions already in canonical form. The [Authoring Language Contract](../architecture/contracts/AUTHORING_LANGUAGE_CONTRACT.md) and [Conversion Contract](../architecture/contracts/CONVERSION_CONTRACT.md) govern foundational semantics and diagnostics; concrete syntax, grammar, schemas and interface mechanisms require subsequent design. Reverse conversion and arbitrary scripting are not implied commitments.

### Asterweave Creator

Creator is the intended specialized integrated development environment (IDE) for interactive fiction development. Initial Creator authoring uses Asterweave's custom declarative language with interactive script testing. The approved future graphical Game Designer creates and modifies that same declarative source rather than establishing a competing representation; it is not an initial IDE delivery prerequisite. As applicable first-party host capabilities become available, Creator supports embedded testing with normal execution and semantic breakpoint debugging. Creator utilizes the first-party language converter and externally invokes the standalone Asterweave Build Tool to prepare games and distributions, supplying applicable project-level extension, engine release and host configuration. It reuses authoritative engine, conversion and build functionality without introducing competing implementations or gameplay semantics. It must respect game definition contracts and established engine behavior.

Creator is also intended to offer selected player-facing interfaces for preparing playable experiences; see [Game Execution and Presentation](#game-execution-and-presentation). Creator and the interfaces it prepares remain distinct, so distributed games do not require Creator at runtime. The [Creator Architecture](../architecture/CREATOR_ARCHITECTURE.md) and [Creator Contract](../architecture/contracts/CREATOR_CONTRACT.md) establish applicable foundational authoring, validation, testing and integration obligations. Concrete editing workflows, internal representations, interfaces, technologies and supported environments remain subject to subsequent applicable design and verification.

<a name="game-compilation-distribution-and-loading"></a>

## Game Preparation, Distribution and Loading

<a name="selective-compilation"></a>

### Selective Game Preparation and Distribution

Asterweave shall support preparation of games using the complete minified core engine, separately minified selected first-party extensions and their necessary dependencies, together with a separate encrypted JSON game definition using a custom file extension.

Engine compilation and minification shall occur during applicable engine release preparation. Individual game builds shall utilize compatible precompiled engine artifacts without requiring game-specific JavaScript compilation, minification or bundling.

Prepared games shall preserve gameplay behavior, platform independence and offline operation without requiring Node.js, Creator, development tools or unrelated optional extensions as inherent gameplay dependencies.

The standalone Build Tool shall be independently executable and externally invoked by Creator. Authors and integrators supply equivalent configuration through common documented external contracts. Explicit extension selections and compatible artifacts, necessary dependencies and canonical requirements are validated; compilation and minification preserve gameplay semantics, security boundaries and portability. The resulting prepared gameplay foundation does not independently supply a host or player-facing interface.

Approval: [DOC-00106 Decision 1.2.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969) — supersedes Product Principle 20's physical selective compilation and single-file requirements. See [Build Tool Architecture](../architecture/BUILD_TOOL_ARCHITECTURE.md) and [Distribution Architecture](../architecture/DISTRIBUTION_ARCHITECTURE.md).

Encryption does not establish trust, prevent all modification or guarantee confidentiality in every execution environment. Encryption discourages casual viewing and modification, not deliberate reverse engineering. Specific encryption mechanisms, recovery information, artifact formats and tooling remain subject to detailed design.

### Independent Game Distribution

Completed games should be distributable and playable without requiring the configuration application, development tools or the Asterweave source repository.

A distribution may provide the prepared gameplay foundation for integration into a separately developed application, or a complete player-facing experience that additionally provides or makes available the host application, interface, presentation and necessary resources. Players do not need access to the authoring environment; the authoring language, converter and Build Tool are not inherent gameplay dependencies.

Independent distribution still requires a compatible execution environment and applicable platform integration. Presentation assets and other application resources remain outside the portable engine's responsibilities. Detailed packaging, resource handling and distribution requirements belong to subsequent specifications.

### Game Execution and Presentation

A host application provides or coordinates the environment, player interface, input handling, presentation and platform services necessary to experience the game. Equivalent gameplay behavior can be presented through HTML/browser interfaces, terminals, desktop or mobile applications, community-platform integrations such as Discord, or other independently developed interfaces. These are illustrative possibilities, not official support commitments.

Creator is intended to offer selected player-facing interface and presentation options so authors can prepare playable experiences without developing their own host applications. HTML-based interfaces are a potential initial approach, not a mandatory technology. Interfaces prepared through Creator are intended to operate independently of Creator during gameplay and must respect the same engine boundaries and contracts as independently developed applications.

Applicable first-party host converters support these workflows. Independently developed host converters may interpret author-defined presentation parameters without changes to the portable engine. Canonical JSON is the sole authored game configuration authority; host-specific data is preserved without engine interpretation. The [Application Integration Architecture](../architecture/APPLICATION_INTEGRATION_ARCHITECTURE.md) and [Presentation Contract](../architecture/contracts/PRESENTATION_CONTRACT.md) explain the distinction from the authoritative language converter. Approval: [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).

Integrators may instead create their own hosts and UI/UX using documented engine contracts. They remain responsible for their execution environments, platform integrations and presentation. Optional network-dependent experiences, such as a Discord integration, may require connectivity to use that particular application; this does not introduce connectivity dependencies into the portable engine or change its offline-first requirements.

Specific presentation options, customization, hosting mechanisms, public interfaces and platform support remain subject to subsequent requirements and design.

### Unified Game Definition Loading

Asterweave shall support game definitions supplied as plain JSON, the declarative authoring language or encrypted game definition files. First-party conversion and loading capabilities shall normalize these supported representations into the same canonical JSON game definition consumed by the core engine. The core engine shall remain independent of the original authoring or distribution format, and equivalent definitions shall retain equivalent gameplay semantics.

The supported input representations converge on the same canonical definition:

| Representation | Normalization responsibility |
| --- | --- |
| Plain JSON | Interpret the canonical format, subject to applicable validation. |
| Declarative authoring language | Translate authored content using the first-party converter. |
| Encrypted game definition | Recover the canonical representation through applicable loading and decryption capabilities. |

Normalization does not establish trust or remove applicable validation, compatibility or data integrity requirements. Equivalent valid definitions retain equivalent gameplay semantics under equivalent conditions. Only the conversion and loading capabilities needed for the supplied representation are required; not every distribution requires the language converter, and decryption is not an inherent core-engine responsibility. Detailed format identification, interfaces, placement, validation, diagnostics and failure handling must preserve platform independence and selective extension distribution.

## Related Documentation

- [Application Integration Architecture](../architecture/APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Public Engine API Contract](../architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md)
- [Host Integration Contract](../architecture/contracts/HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](../architecture/contracts/PRESENTATION_CONTRACT.md)
- [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659)
- [Asterweave Product Glossary](GLOSSARY.md)
- [Central Documentation Index](../../DOC_INDEX.md)
- [Requirements Documentation](README.md)
- [Architecture Documentation](../architecture/README.md)
- [Technical Contracts](../architecture/contracts/README.md)
- [Architectural Decision Records](../architecture/decisions/README.md)
- [Planning Documentation](../planning/README.md)
- [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Documentation Standards](../development/DOCUMENTATION_STANDARDS.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
