# Asterweave Functional Requirements

## Purpose and Authority

This document defines the foundational capabilities and responsibility boundaries of Asterweave, elaborating the approved [Product Overview](PRODUCT_OVERVIEW.md). It guides maintainers and human and AI contributors in subsequent architecture, technical contracts and development. These are intended product capabilities, not claims of implementation, verification, compatibility, release or availability.

The [approved requirements decisions in DOC-00098](https://github.com/ja-sanborn/asterweave/issues/98) establish the approval traceability for these requirements. The Product Overview retains its approved product direction; the companion [Non-Functional Requirements](NON_FUNCTIONAL_REQUIREMENTS.md) establish product quality expectations and constraints. Existing project governance and engineering standards remain authoritative for their respective subjects. Changes to material requirements require applicable maintainer approval; requirements approval does not authorize implementation. The [Product Glossary](GLOSSARY.md) provides informative terminology.

## Contents

- [Engine Capabilities and Responsibilities](#engine-capabilities-and-responsibilities)
- [Game World and Entities](#game-world-and-entities)
- [Gameplay Actions and Mechanics](#gameplay-actions-and-mechanics)
- [Narrative, Dialogue and Progression](#narrative-dialogue-and-progression)
- [Gameplay State and Persistence](#gameplay-state-and-persistence)
- [Game Definitions and Loading](#game-definitions-and-loading)
- [Declarative Authoring and Conversion](#declarative-authoring-and-conversion)
- [Asterweave Creator](#asterweave-creator)
- [Application Integration](#application-integration)
- [Game Preparation and Distribution](#game-preparation-and-distribution)
- [Scope Boundaries and Deferred Capabilities](#scope-boundaries-and-deferred-capabilities)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Engine Capabilities and Responsibilities

The engine shall provide reusable interactive fiction gameplay capabilities independently of any particular game, genre, setting or narrative. The core engine shall be independently usable without optional first-party extensions. It shall consume canonical game definitions, establish game instances, evaluate supported gameplay rules, process interactions and maintain authoritative gameplay state. The engine shall enable authors to create games using supported gameplay capabilities without modifying engine source code.

The independently usable core shall provide sufficient foundational gameplay capabilities to support a basic text-based interactive fiction game with a compatible host and authored game definition but without optional first-party extensions. The core need not implement every possible command or mechanic; it shall provide a foundation that first-party extensions can augment. Text-based gameplay is a minimum capability benchmark, not a mandatory input or presentation style. The minimum core concepts, actions and narrative capabilities are established in the following sections.

| Responsibility | Required capability or boundary |
| --- | --- |
| Engine | Own reusable gameplay mechanics, world behavior and authoritative gameplay state; expose applicable gameplay capabilities and outcomes through documented public contracts. |
| Game author | Control game-specific content, rules, narrative and intended experience through supported authoring mechanisms. |
| Host application | Own or coordinate presentation, player input, physical storage and platform-specific services. |
| Supporting tools | Reuse applicable authoritative product functionality without introducing competing gameplay semantics. |

Asterweave shall support optional first-party extensions that augment engine capabilities. Extensions shall remain components of the Asterweave engine rather than independent products or third-party runtime dependencies. They shall reuse authoritative engine functionality rather than establish competing implementations of common gameplay behavior, collaborate with the core and other applicable extensions through documented contracts, and respect authoritative state ownership, validation, security and platform independence. Games shall be capable of utilizing required engine functionality without requiring unrelated optional extensions. See the companion non-functional requirements for modularity and composability constraints.

**Verification expectations:** Demonstrate independent core use, a complete basic authored text-based game using the core and a compatible host without additional gameplay code, optional extension composition and reuse, authoring without source modification, and separation of engine, author and host responsibilities.

Approval: [DOC-00098 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7490093589).

## Game World and Entities

The core shall support the following minimum world concepts. These describe capabilities, not prescribed classes, data structures or schema fields.

| Concept | Meaning |
| --- | --- |
| World | Authored environment in which gameplay occurs. |
| Location | A place within the game world. |
| Connection | A potential means of moving between locations. |
| Player | The participant whose interactions influence gameplay. |
| Character | An authored participant within the world. |
| Object | An identifiable element that may participate in gameplay. |
| Container | An entity capable of containing other entities. |
| Possession | A relationship identifying entities held or carried by another entity. |
| Properties | Authored or mutable characteristics of world elements. |
| Relationships | Associations between world elements. |

The core shall support author-defined worlds containing identifiable locations, entities and relationships; connections between locations and applicable traversal conditions; representation of the player and authored characters; identifiable objects; and containment and possession relationships between applicable entities. Authors shall be able to define worlds, entities, properties and relationships using supported declarative authoring mechanisms, including descriptions, characteristics and initial conditions for applicable world elements.

The core shall support authorized changes to applicable entity properties and relationships and determine applicable entity location, presence, visibility and accessibility according to game-defined conditions. First-party extensions shall be able to augment supported world concepts and behaviors while respecting established engine and state-management contracts. Games shall not be required to utilize every supported world concept or relationship.

Basic possession and containment are core capabilities; advanced inventory mechanics and sophisticated autonomous character behavior are separate considerations.

**Verification expectations:** Demonstrate connected locations, characters, objects, containers, applicable properties and relationships, and authorized changes in a core-only authored game. Games not requiring spatial exploration, containers or characters must not be forced to use them.

Approval: [DOC-00098 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7490143758).

## Gameplay Actions and Mechanics

### Minimum Core Gameplay Actions

The core shall provide the following minimum semantic gameplay actions without optional extensions. These are capability requirements, not mandatory command keywords or necessarily distinct implementation mechanisms; implementations may share authoritative behavior where appropriate. Look combines the previously approved Observe and Examine information-access responsibilities without reducing required expressive coverage. A separate deeper examination action is not established by the initial increment. See [DEV-00200 Decision 4.2](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7755216909).

| Area | Action | Semantic capability |
| --- | --- | --- |
| Exploration and observation | Look | Obtain information about current surroundings or a specific entity. |
| Exploration and observation | Move | Traverse an available connection. |
| Exploration and observation | Inspect contents | Discover accessible contained entities. |
| Possession and manipulation | Acquire | Transfer an accessible object into possession. |
| Possession and manipulation | Release | Release an object from possession. |
| Possession and manipulation | Place | Transfer an object into an eligible container. |
| Possession and manipulation | Retrieve | Retrieve an accessible contained object. |
| Possession and manipulation | Inspect possessions | Obtain information about currently possessed objects. |
| Possession and manipulation | Give | Transfer possession to an eligible character. |
| Object interaction | Open | Open an eligible entity. |
| Object interaction | Close | Close an eligible entity. |
| Object interaction | Lock | Secure an eligible entity. |
| Object interaction | Unlock | Remove an applicable locking restriction. |
| Object interaction | Activate | Activate an eligible entity. |
| Object interaction | Deactivate | Deactivate an eligible entity. |
| Object interaction | Use | Perform an applicable interaction involving one or more entities. |
| Narrative and character interaction | Read | Obtain authored readable content. |
| Narrative and character interaction | Communicate | Initiate an authored character interaction. |
| Narrative and character interaction | Select | Select an available authored choice. |
| Narrative and character interaction | Wait | Perform an authored waiting interaction without requiring physical movement or object manipulation. |

### Data-Driven Gameplay

The core shall interpret validated canonical JSON game definitions and evaluate supported authored rules and conditions against authoritative gameplay state and applicable inputs to determine game-specific outcomes and consequences. The core provides reusable action semantics, validation, rule evaluation, state management and outcome processing, not hard-coded game-specific content, decisions, rules, narrative or outcomes. Authored data cannot bypass engine invariants or authorize unsupported operations. The core provides the reusable mechanics; authors need not reimplement them to define different game-specific results. Hosts present outcomes rather than determine authoritative gameplay results.

Authors shall be able to configure applicability and availability of supported actions and define game-specific outcomes and consequences through supported declarative capabilities without modifying engine source code. The core shall evaluate applicable authored conditions before permitting actions, apply authorized consequences including changes to entity properties, relationships and gameplay state, and support interactions involving multiple entities where applicable. It shall provide interaction outcomes that hosts can interpret and present, including authored feedback for successful, unsuccessful and unavailable interactions. Invalid or prohibited interactions shall not produce unauthorized gameplay state changes.

Equivalent interactions originating from different input methods shall reuse the same underlying gameplay behavior. First-party extensions shall be able to introduce additional actions and augment supported behavior through documented contracts. Games shall not be required to expose every supported action. Save, restore and restart belong to persistence, restoration and game instance lifecycle respectively; quit belongs to host application and session lifecycle, and help to host presentation and interaction guidance. Undo requires separate capability approval.

**Verification expectations:** Demonstrate all minimum actions in the core without optional extensions, including applicable authored conditions, consequences, feedback and integrity protections; equivalent behavior across interaction methods; and augmentation by first-party extensions. Different valid authored definitions shall be able to produce different game-specific results from the same supported action under applicable conditions without changing core implementation. Equivalent definitions and conditions retain equivalent semantics.

Approvals: [DOC-00098 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7490226912) and [Decision 1.4 (data-driven refinement)](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7490301441).

## Narrative, Dialogue and Progression

The core shall support eight foundational narrative capabilities: narrative content associated with applicable interaction outcomes, conditional narrative, narrative branching, authored dialogue, authored choices, progression, author-defined objectives and satisfaction conditions, and author-defined endings and completion conditions.

The core shall support author-defined narrative content associated with gameplay conditions, interactions and outcomes, including linear, branching and nonlinear narrative progression. Narrative availability and progression shall be capable of depending on authoritative gameplay state; narrative interactions shall be capable of producing authorized gameplay consequences. Authors shall be able to define narrative content and progression through supported declarative authoring mechanisms.

The core shall support authored dialogue involving the player and applicable characters and authored choices independently of whether they occur within dialogue or other gameplay contexts. Authors shall be able to define conditions governing dialogue and choice availability. Dialogue and choice selections shall be capable of influencing subsequent dialogue, narrative content and gameplay state. Applicable narrative content, dialogue and choices shall be available through documented public contracts without prescribed presentation.

The core shall support author-defined gameplay and narrative objectives, evaluation of authored conditions determining objective satisfaction, and author-defined completion conditions and alternative endings. Applicable narrative and objective progression shall be maintained as part of authoritative gameplay state. Games shall not be required to use dialogue, explicit objectives, branching narratives or predetermined endings. First-party extensions shall be able to augment narrative, dialogue and progression through documented contracts.

**Verification expectations:** Demonstrate core-only linear narrative, branching choice-based experience, conditional character dialogue, objectives, alternative endings and a hybrid experience in which physical interactions influence narrative progression, without engine source changes or required presentation technology.

Approval: [DOC-00098 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7490301441).

## Gameplay State and Persistence

### Authoritative State and Instance Lifecycle

The engine shall maintain authoritative gameplay state independently of the authored game definition, establishing initial state from applicable authored initial conditions. Gameplay shall not modify the authored game definition. Independent game instances shall maintain isolated state. Gameplay state shall represent applicable mutable properties, relationships, narrative progression and other information necessary for continued gameplay, including support for author-defined variables and progression information. Changes shall occur through validated, authorized engine behavior; hosts and first-party extensions shall access and interact with applicable state through documented contracts.

The engine shall support creating a new game instance from a valid game definition, restarting from applicable authored initial conditions, and concluding and releasing instances without interfering with other instances. Applicable lifecycle information shall be available to hosts.

### Saved Games and Restoration

The engine shall support producing a portable representation of gameplay state sufficient for subsequent restoration. JSON shall be the canonical saved-game data format. Saved-game data shall remain independent of particular hosts, platforms and physical storage mechanisms, and shall contain or identify information necessary to establish its applicable game definition and compatibility requirements. First-party extensions shall support persistence of applicable gameplay state necessary to restore their behavior.

The engine shall validate externally supplied saved-game data before accepting it as authoritative state and shall support restoring gameplay state from compatible, valid saved data. Restoration shall preserve applicable gameplay progress and conditions represented by the saved data. Invalid, incompatible or otherwise unacceptable saved data shall not compromise existing gameplay state. Applicable persistence and restoration outcomes shall be available through documented public contracts.

Host applications shall be responsible for physical storage and retrieval of saved-game data, including any applicable file storage, cloud synchronization or saved-game slot management. Autosave scheduling, if supported, belongs to the host or applicable authored policy. These allocations do not require cloud storage, autosave or slot management. Encryption of saved gameplay state is not a mandatory requirement; encrypted game definitions prepared for distribution remain separately required.

**Verification expectations:** Demonstrate independent instances using the same definition, isolation of state changes, unchanged authored definitions, equivalent progress after restoration, saved-game transfer between compatible hosts, safe rejection of invalid restoration attempts and restart from applicable initial conditions.

Approval: [DOC-00098 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7490578479).

## Game Definitions and Loading

### Canonical Representation

JSON shall be the canonical game definition format consumed by the core engine. Game definitions shall support the information necessary to express approved gameplay capabilities, including game-specific content, rules, conditions, consequences and initial conditions through supported declarative constructs. Authors shall be able to create and maintain canonical game definitions directly without Creator or the declarative authoring language. Definitions shall remain independent of mutable gameplay state, particular hosts and presentation technologies, and support identifying required engine capabilities, applicable first-party extensions, format and compatibility requirements.

| Information category | Illustrative coverage |
| --- | --- |
| Game metadata | Title, identity and applicable version information. |
| World | Locations and connections. |
| Entities | Objects, characters and containers. |
| Properties | Descriptions, characteristics and initial values. |
| Relationships | Location, possession and containment. |
| Interactions | Applicable gameplay actions. |
| Conditions | Requirements for actions and outcomes. |
| Consequences | Authorized property, relationship and state changes. |
| Narrative | Story content, descriptions and feedback. |
| Dialogue | Conversations and available responses. |
| Progression | Objectives, completion conditions and endings. |
| Initial conditions | Starting location, possessions and gameplay variables. |
| Required capabilities | Applicable core functionality and first-party extensions. |

These categories establish expressive coverage, not mandatory fields or a prescribed schema for every game.

### Validation

Externally supplied game definitions shall be validated before acceptance for gameplay. Validation shall address applicable structural, type, value and semantic requirements, identifying invalid references, inconsistent relationships and unsupported required capabilities. Game definitions shall not authorize operations outside supported gameplay capabilities or established security boundaries. Invalid or incompatible definitions shall not establish invalid authoritative gameplay state. Applicable validation failures shall be communicated through documented diagnostic contracts. First-party authoring and loading tools shall conform to authoritative game definition validity requirements without establishing conflicting validation rules.

### Loading and Normalization

Asterweave shall support game definitions supplied as plain JSON, its declarative authoring language or encrypted game definition files. Applicable first-party conversion and loading capabilities shall normalize supported representations into canonical JSON and preserve the gameplay semantics of valid definitions. The core shall remain independent of the original authoring or distribution representation, conversion, decryption and physical file access. Games shall require only conversion and loading capabilities applicable to their supplied representation. Conversion, normalization and decryption shall not exempt definitions from validation. Failed loading or normalization shall not establish an invalid game instance. Applicable outcomes shall be available through documented contracts.

Normalization describes a responsibility, not a prescribed execution pipeline or validation placement. Embedded arbitrary executable JavaScript is excluded from foundational game definitions.

**Verification expectations:** Demonstrate complete games authorable directly in JSON, different game-specific outcomes through distinct authored definitions using the same engine functionality, equivalent behavior across all three supported representations, safe identification and rejection of invalid, inconsistent or incompatible definitions, applicable initial state from valid definitions, and consistent authoritative validity requirements across authoring and runtime loading.

Approval: [DOC-00098 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7490918254).

## Declarative Authoring and Conversion

Asterweave shall provide a dedicated, human-readable declarative game authoring language that supports authoring without traditional programming knowledge. The language shall support expressing approved game definition capabilities, including applicable first-party extensions, sufficiently to author complete games without manual JSON editing to fill functional gaps. This includes world definition (locations and connections), entity definition (objects, characters and containers), properties and relationships, interaction configuration, declarative conditions, declarative consequences, narrative, dialogue and choices, progression (objectives, completion and endings), initial conditions, and required engine capabilities and extensions.

The language shall allow authors to describe game-specific content, conditions, rules and consequences without implementing reusable engine mechanics. Authors shall be able to create and maintain language-based definitions in their preferred text editors without Creator. The language shall preserve the distinction between authored definitions and mutable gameplay state and shall not establish gameplay semantics that cannot be represented through the canonical game definition. It is an authoring representation, not an alternative execution environment or replacement for JavaScript; arbitrary executable scripting is excluded.

Asterweave shall provide a first-party converter translating the language into canonical JSON game definitions, independently usable without Creator. Creator shall utilize the authoritative converter rather than implement competing conversion behavior. Conversion shall preserve gameplay semantics of valid authored content and successful conversion shall produce conforming canonical definitions. The converter shall identify applicable authoring and conversion errors; failures shall provide actionable diagnostics identifying affected authored content where practicable and shall not represent invalid output as a valid definition. Applicable conversion inputs, outputs and outcomes shall be accessible through documented contracts. The core shall not require the language or converter to execute canonical JSON definitions. Runtime validation remains applicable after conversion.

**Verification expectations:** Demonstrate complete game authoring in the language; conversion without Creator; equivalent directly authored JSON and language-authored gameplay; useful diagnostics for invalid authored content; conforming outputs; Creator reuse of conversion functionality; and execution of converted games without the language or converter.

Approval: [DOC-00098 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7491006846).

## Asterweave Creator

Asterweave shall provide Creator as a specialized integrated development environment for interactive fiction authoring without requiring traditional programming knowledge. It shall support complete game authoring using approved game definition capabilities, including applicable first-party extensions. Creator shall reuse authoritative engine, converter and build-tool functionality.

| Capability area | Required functionality |
| --- | --- |
| Language editor | Support authoring using the declarative authoring language. |
| Graphical editor (future enhancement) | Support graphical game creation and configuration, including visual objects, properties, connections and relationships through the Game Designer. |
| Project management | Support creating, opening, modifying and saving game development projects. |
| Validation | Provide applicable game definition validation and diagnostic feedback and assist authors in identifying and correcting authoring errors. |
| Playtesting | Support interactive playtesting using authoritative engine functionality. |
| Debugging | Support inspection of applicable gameplay state and interaction outcomes during playtesting and provide diagnostics to identify gameplay and configuration problems. |
| Game preparation | Externally invoke the standalone first-party Build Tool, supporting explicit project-level extension selection and compatible engine release configuration. |
| Distribution preparation | Support preparation of independent distributions, provide selected player-facing interface options and support their applicable configuration so authors can prepare playable experiences without developing their own host applications. |

Creator's authoring mechanisms shall produce definitions conforming to authoritative canonical JSON requirements and preserve game semantics across supported workflows without establishing competing definition formats or gameplay semantics. Playtesting shall not unintentionally modify authored game definitions. Creator shall provide applicable project extension selections and preparation configuration through the common external Build Tool contracts without independently implementing game preparation functionality. Creator shall communicate applicable game preparation progress, outcomes and diagnostics. Games prepared through Creator shall be playable independently of Creator and the original authoring environment.

Creator architecture shall address coexistence of authoring approaches without competing authoritative representations or unintended loss of authored content. Initial Creator authoring shall use the declarative language only, with interactive script testing. The graphical Game Designer is an approved future enhancement that creates and modifies declarative scripts behind the scenes; it is not an initial IDE delivery prerequisite. Sequential use of language and graphical interfaces against the same authored source is supported; lossless switching between independent representations, simultaneous synchronized editing, general reverse conversion and mandatory direct JSON editing within Creator are not established. HTML-based player interfaces are a potential approach, not a mandatory technology or support commitment.

Creator shall support interactive testing of authored games using authoritative engine functionality. As applicable first-party host capabilities become available, Creator shall support embedded testing experiences with normal execution and breakpoint-based debugging, including controlled suspension, applicable gameplay state inspection and continuation of execution.

The [Creator Architecture](../architecture/CREATOR_ARCHITECTURE.md) and [Creator Contract](../architecture/contracts/CREATOR_CONTRACT.md) elaborate these requirements. Approval: [DOC-00107 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561477734); [DOC-00107 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561679639); [DOC-00107 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561870761); [DOC-00107 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562109982).

**Verification expectations:** Demonstrate creating and maintaining a project, complete language-based authoring and, when the graphical enhancement is implemented, complete graphical game authoring, identification and correction of invalid authored information, playtesting and state inspection, authoritative game preparation, preparation of a playable experience using a provided interface and distribution without requiring players to install or run Creator. Applicable workflows preserve canonical definition requirements and gameplay semantics. Demonstrate applicable semantic breakpoint suspension, inspection and continuation and embedded first-party host testing at the applicable delivery scope; see the [Creator Contract verification expectations](../architecture/contracts/CREATOR_CONTRACT.md#verification-expectations).

Approval: [DOC-00098 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7491056865).

## Application Integration

The engine shall support embedding within independently developed compatible host applications and expose documented public contracts sufficient to integrate supported gameplay capabilities without source modifications. First-party and independently developed hosts shall use the same applicable public engine contracts, without privileged bypass. Hosts shall be able to establish, interact with and manage applicable game instances through supported contracts. All UI/UX and network-originated engine interactions shall pass through the documented public engine API.

Hosts shall interpret player input into supported engine requests and present gameplay information and outcomes to players. They may reuse applicable first-party input interpretation functionality. Hosts shall be able to support individual or combined interaction methods; the engine shall provide equivalent underlying behavior independently of the originating method and shall not require any particular presentation technology or player interaction method. Applicable gameplay information, available interactions, narrative content and outcomes shall be accessible through documented contracts. Hosts shall not bypass authoritative gameplay behavior or establish competing authoritative gameplay state.

Hosts shall provide or coordinate compatible execution environments and applicable platform-specific services, be responsible for physical storage and retrieval of game resources and saved-game data, utilize authoritative persistence and restoration capabilities, and coordinate applicable player session and application lifecycle operations. The engine shall communicate applicable interaction failures, lifecycle outcomes and integration diagnostics through documented contracts. Optional network-dependent host capabilities shall not introduce mandatory network dependencies into the portable engine.

Creator-prepared and independent hosts respect the same applicable validation, security and state-management boundaries; neither requires Creator during gameplay. Independent developers remain responsible for their own interfaces and platform integration. Text, visual, choice-based and other interfaces are possible presentation and interaction approaches, not required technologies or a universal interface inventory.

**Verification expectations:** Demonstrate independent integration without engine modifications, equivalent gameplay across input methods, presentation without competing gameplay logic, host instance management and authoritative persistence, exchange of portable definitions and saves between compatible hosts, common first-party and independent contracts, and offline engine operation notwithstanding optional connected host functionality.

Approval: [DOC-00098 Decision 1.9](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7491108463).

**First-party host converters.** Asterweave shall provide first-party host converters supporting its approved player-facing interface capabilities and applicable Creator playtesting and distribution preparation workflows.

First-party and independently developed host converters participate through the common documented integration boundary; the [Application Integration Architecture](../architecture/APPLICATION_INTEGRATION_ARCHITECTURE.md), [Presentation Contract](../architecture/contracts/PRESENTATION_CONTRACT.md) and [Host Integration Contract](../architecture/contracts/HOST_INTEGRATION_CONTRACT.md) govern their respective responsibilities. The [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#extensible-presentation-configuration) establishes authored presentation data authority and generic validation. The [Authoring Language Contract](../architecture/contracts/AUTHORING_LANGUAGE_CONTRACT.md#author-defined-presentation-parameters) governs language coverage. Applicable Creator playtesting and distribution preparation reuse first-party host converters; independent hosts require neither Creator during gameplay nor first-party converters. See [future integration verification objectives](../architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md#verification-expectations).

Approval: [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).

<a name="compilation-and-distribution"></a>

## Game Preparation and Distribution

### Asterweave Build Tool

Asterweave shall provide a first-party custom Build Tool for preparing game-specific gameplay foundations and applicable complete player-facing distributions using compatible precompiled engine artifacts. It shall be independently usable without Creator, which shall utilize the same authoritative build functionality available through independent use. The tool shall support applicable build configuration and validated game definition inputs.

The Build Tool shall validate the gameplay capabilities required by the canonical game definition against the explicitly selected engine composition.

The Build Tool shall include the complete core engine, explicitly selected first-party extensions and their necessary dependencies using compatible precompiled release artifacts.

The Build Tool shall identify unsatisfied or incompatible required capabilities before representing a build as successful. Applicable build outcomes, failures and diagnostics shall be communicated through documented contracts. See the [Build Tool Contract](../architecture/contracts/BUILD_TOOL_CONTRACT.md).

<a name="compiled-gameplay-foundation"></a>

### Prepared Gameplay Foundation

Each prepared gameplay foundation shall contain the complete minified core JavaScript artifact and separate minified JavaScript artifacts for applicable selected first-party extensions and their necessary extension dependencies.

Game preparation shall exclude unrelated, unselected optional extensions that are not necessary dependencies of the selected engine composition.

Engine release compilation and minification shall preserve applicable gameplay semantics, public integration contracts, platform independence, offline operation and engine dependency restrictions. Prepared games shall not require Node.js, Creator, the Build Tool, development tools or the original source repository as inherent gameplay dependencies. Individual game preparation does not require engine recompilation, minification or bundling.

Game preparation shall produce a separate encrypted JSON game definition using a custom file extension. Encryption and subsequent decryption shall preserve the semantics of the canonical definition. Asterweave shall provide applicable loading and decryption capabilities for encrypted game definitions; encrypted definitions remain subject to authoritative validation requirements. Loading shall preserve portable engine independence from platform-specific cryptography mechanisms. See the companion non-functional requirements for security constraints; encryption does not establish trust or guarantee confidentiality against a player controlling the local execution environment.

The complete core and applicable separate extension artifacts and encrypted JSON definition form the prepared gameplay foundation. They do not independently provide a host or player interface.

### Independent Game Distribution

Asterweave shall support distribution of prepared gameplay foundations for integration into compatible independently developed applications and preparation of complete player-facing distributions using applicable first-party interface options. Complete player-facing distributions shall supply or make available the host application, interface and resources required for the intended experience. Distributed games shall be playable independently of the original authoring and development environment, preserve authoritative behavior established by the authored definition and applicable engine functionality, and have identifiable applicable execution requirements and integration prerequisites. Offline distributions shall provide or make locally available necessary gameplay resources and applicable loading capabilities.

A custom build tool does not require reimplementing every specialist mechanism. Any supporting dependency remains subject to existing evaluation and approval requirements and the zero third-party engine runtime dependency constraint.

**Verification expectations:** Demonstrate independent game preparation, Creator reuse of authoritative build functionality, complete core inclusion, explicit extension selection and dependency satisfaction, exclusion of unrelated unselected extensions, required artifact correctness and definition compatibility, equivalent applicable released and source gameplay, recovery and validation of encrypted definitions, independent gameplay without original authoring and development environments, and preservation of applicable offline, portability and dependency requirements. See [Build Tool Contract](../architecture/contracts/BUILD_TOOL_CONTRACT.md#verification-expectations) and [Distribution Contract](../architecture/contracts/DISTRIBUTION_CONTRACT.md#verification-expectations).

Amendment: [DOC-00106 Decision 1.2.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969) supersedes the identified compilation requirements; unaffected provisions remain applicable.

Approval: [DOC-00098 Decision 1.10](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7491152759).

## Scope Boundaries and Deferred Capabilities

Asterweave is an engine, not a game. Sample and reference games are intended for later demonstration and learning, not to dictate engine design. No requirement for a particular genre, mandatory interaction style or replica of an existing interactive fiction system is established. No third-party extension ecosystem or support commitment is established. Engine presentation, physical storage and platform-specific services remain outside the portable engine.

The following subjects are not established as mandatory foundational capabilities. Deferred capabilities require separate justification and approval; they are not commitments to future implementation or allocation to an extension. Some experiences may be expressible using approved generic authored behavior without dedicated mechanics.

| Area | Deferred or uncommitted capabilities |
| --- | --- |
| World and mechanics | Combat and damage; character statistics and leveling; equipment slots and equipment actions; inventory weight and capacity; crafting and recipes; autonomous character AI; economic systems and trading; coordinate-based movement and physics; procedural world generation. |
| Specialized interactions | Push, pull, throw, break; eat and drink; specialized smell, taste and listen interactions; wear, wield and equip; attack and defend; climb, swim and jump; combine, assemble and repair; buy, sell and barter. |
| Narrative | Dedicated quest management; chapter and scene management; character levels and experience; relationship and reputation systems; cinematic sequencing. AI-generated dialogue and narrative are not established. |
| Persistence and debugging | Undo and redo, gameplay replay, complete action history, time-travel debugging and automatic checkpoint management. |
| Authoring language | Reverse JSON-to-language conversion, multi-file authoring and imports, reusable authoring templates, localization-specific language constructs and custom author-defined syntax. |
| Creator | Simultaneous synchronized graphical and language editing, advanced debugging (including conditional breakpoints and step-through execution), hot reload and arbitrary state modification, integrated source control, collaborative multi-user editing, graphical asset creation and editing, AI-assisted story generation. An extension marketplace and mandatory direct JSON editing within Creator are not established. |
| Hosts and distribution | Native desktop/mobile applications, multiplayer and synchronized shared gameplay, remote engine execution and network protocols, native executable packaging, automated publishing, installers and automatic updates. Community-platform integrations are illustrative only. |

The approved architecture and contracts govern logical responsibilities and constraints, including extension participation and lifecycle, gameplay coordination, randomness and time, state ownership, definition validation, language semantics and conversion, external Build Tool command-line invocation, encrypted game definitions using a custom file extension, distribution preparation and Creator's authoritative editable source. See the [architecture index](../architecture/README.md) and [technical contracts](../architecture/contracts/README.md).

Specific class structures, patterns, module inventories and implementation dependencies, core/extension allocation beyond approved minimum capabilities, extension discovery and lifecycle mechanisms, action representation and execution mechanisms, parser placement, command vocabulary, turn system, state representations and mutation mechanisms, randomness and time mechanisms, data schemas and migrations, rule/expression syntax and default-effect or override mechanisms, file identification, cryptographic algorithms and key management, narrative and dialogue structures, language grammar and keywords, conversion algorithms and concrete invocation interfaces, Creator framework and execution environment, source editing and transformation mechanisms, public API signatures, storage adapters, platform support matrices, release compiler/minifier selection, capability selection and dependency resolution algorithms, concrete Build Tool invocation syntax, the specific custom file extension, distribution layouts and build metadata require subsequent applicable design or compatibility decisions. Digital signing is reserved for subsequent security consideration. These requirements prescribe no such implementation mechanism.

The [Non-Functional Requirements](NON_FUNCTIONAL_REQUIREMENTS.md) establish related constraints and quality boundaries. Detailed subsystem design, exhaustive mechanics, complete schemas and final interfaces are outside the scope of this document.

## Related Documentation

- [Creator Architecture](../architecture/CREATOR_ARCHITECTURE.md)
- [Creator Contract](../architecture/contracts/CREATOR_CONTRACT.md)

- [Application Integration Architecture](../architecture/APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Public Engine API Contract](../architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md)
- [Host Integration Contract](../architecture/contracts/HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](../architecture/contracts/PRESENTATION_CONTRACT.md)
- [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168)
- [Authoring Language Architecture](../architecture/AUTHORING_LANGUAGE_ARCHITECTURE.md)
- [Authoring Language Contract](../architecture/contracts/AUTHORING_LANGUAGE_CONTRACT.md)
- [Conversion Contract](../architecture/contracts/CONVERSION_CONTRACT.md)
- [Requirements](README.md)
- [Product Overview](PRODUCT_OVERVIEW.md)
- [Product Glossary](GLOSSARY.md)
- [Non-Functional Requirements](NON_FUNCTIONAL_REQUIREMENTS.md)
- [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Documentation Standards](../development/DOCUMENTATION_STANDARDS.md)
- [DOC-00093 Decision 5.3.3](https://github.com/ja-sanborn/asterweave/issues/93#issuecomment-7401677740) — approved requirements document responsibilities.
- [DOC-00093 Decision 5.8.1](https://github.com/ja-sanborn/asterweave/issues/93#issuecomment-7403127362) — approved Product Overview amendments.
- [DOC-00098](https://github.com/ja-sanborn/asterweave/issues/98) — approved requirements and development scope.
- [Central Documentation Index](../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
