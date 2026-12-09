# Asterweave System Architecture

## Purpose and Authority

This document establishes the approved product-level architecture of Asterweave: its major components, responsibilities, relationships, information flows and execution boundaries. It describes architectural commitments, not implemented capabilities, verified compatibility or release availability.

The [Product Overview](../requirements/PRODUCT_OVERVIEW.md), [Functional Requirements](../requirements/FUNCTIONAL_REQUIREMENTS.md) and [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md) govern approved product requirements. The [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md) and other applicable engineering standards remain authoritative for their subjects. The [approved DOC-00099 decisions](https://github.com/ja-sanborn/asterweave/issues/99) establish this architecture's approval traceability. [ADR-00001](decisions/ADR-00001_MODULAR_ENGINE_CENTERED_SYSTEM_ARCHITECTURE.md) records its enduring architectural rationale. The [Product Glossary](../requirements/GLOSSARY.md) is informative.

This document establishes logical boundaries; it does not authorize implementation or prescribe detailed engine architecture, module inventories, class hierarchies, specific patterns, algorithms, schemas, API signatures, technologies or deployment topology. Subsequent architecture and technical contracts shall elaborate these boundaries within their approved responsibilities. Material changes require applicable approval and explicit supersession.

## Contents

- [Architectural Principles](#architectural-principles)
- [System Context](#system-context)
- [Component Responsibilities](#component-responsibilities)
- [Component Relationships and Dependencies](#component-relationships-and-dependencies)
- [System Information Architecture](#system-information-architecture)
- [System Data Flows](#system-data-flows)
- [Deployment and Execution Architecture](#deployment-and-execution-architecture)
- [Security and Trust Boundaries](#security-and-trust-boundaries)
- [Interoperability and Compatibility](#interoperability-and-compatibility)
- [Architectural Constraints and Invariants](#architectural-constraints-and-invariants)
- [Subsystem Architecture Responsibilities](#subsystem-architecture-responsibilities)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Architectural Principles

Asterweave shall adopt a modular, engine-centered system architecture comprising a portable interactive fiction engine, optional first-party engine extensions, supporting authoring and conversion capabilities, Creator, standalone game preparation and distribution capabilities, applicable loading capabilities, external host converters, and compatible host applications.

Each major component shall maintain cohesive responsibilities and deliberate architectural boundaries. Components shall collaborate through applicable documented contracts and reuse authoritative functionality rather than establish competing implementations of common gameplay, conversion, validation or preparation behavior.

The architecture shall preserve independent core engine usability, platform independence, selective composition, offline gameplay, independent authoring and build capabilities, and gameplay independence from Creator and the original development environment.

The system architectural model shall not prescribe unnecessary distributed services, separate processes, package boundaries, repository structures, application frameworks or specific subsystem implementation mechanisms.

Approval: [DOC-00099 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497457553).

## System Context

Asterweave is an engine, not a game. Authors provide game-specific content and rules; the engine supplies reusable gameplay behavior; hosts present experiences and coordinate platform services. Creator integrates authoring and preparation capabilities without becoming a prerequisite for gameplay. Independent authors and integrators may use only the applicable capabilities.

The following logical view identifies the product's principal boundaries. The arrows indicate use of a capability, not data transfer or a mandatory physical deployment arrangement.

```text
Authoring and preparation
  Creator --> Converter, external Build Tool, playtest host
  Independent workflows --> Applicable converter or Build Tool
  Engine release preparation --> Precompiled core and extension artifacts
  Build Tool --> Compatible release artifacts and preparation capabilities

Gameplay and playtesting
  Compatible host --> Applicable loading capabilities (as needed)
  Compatible host --> Applicable host converter
  Compatible host / host converter --> Public engine API
                      |
                      v
                  Portable engine
                  +-----------------------------+
                  | Core engine                 |
                  | Optional first-party        |
                  | extensions                  |
                  +-----------------------------+
```

The language converter translates language-based definitions; host converters interpret applicable engine responses and authored presentation data for their consuming hosts; the standalone Build Tool prepares gameplay foundations and complete distributions from precompiled artifacts; loading capabilities normalize supplied representations. The host provides the interface and services outside the portable engine. The core remains independently usable, and optional extensions participate only as required. Direct JSON authoring and source-based gameplay need not use conversion or game preparation. The diagram does not require separate applications for every logical capability.

## Component Responsibilities

| Component or representation | Primary responsibility | Boundary |
| --- | --- | --- |
| Core engine | Reusable gameplay mechanics, authoritative state, rule evaluation and instance lifecycle | No presentation, physical storage, authoring or platform-specific services |
| First-party extensions | Augment supported engine capabilities | Respect core contracts, state ownership and portability |
| Game definition | Declarative representation of game content, rules, initial conditions and presentation configuration | Data, not executable application logic or mutable gameplay state |
| Authoring language | Human-readable representation of game definitions | Does not establish independent gameplay semantics |
| Converter | Translate authoring language into canonical JSON | Independent of Creator; no competing gameplay implementation |
| Creator | Integrated authoring, project management, playtesting, debugging and distribution preparation | Reuses authoritative components rather than reimplementing them |
| Engine release preparation | Compile, minify and verify complete core and separate extension release artifacts | Not an individual game build responsibility |
| Build Tool | Validate explicitly selected engine composition and prepare requested game output | Standalone, externally invoked by Creator; not required during gameplay |
| Loading capabilities | Recover and normalize supported game definition representations | Keep conversion, decryption and physical resource access outside the portable engine |
| Distribution capabilities | Prepare independent gameplay foundations and player-facing distributions | No competing gameplay semantics or mandatory authoring dependencies |
| Host converter | Interpret applicable structured responses and authored presentation data | External to engine; no authoritative gameplay evaluation |
| Host application | Player interaction, presentation, resource access, physical storage and platform services | Uses public engine contracts; does not own authoritative gameplay state |

The game definition and authoring language are representations rather than executing components. Distribution capabilities describe responsibilities rather than mandate a separate application. The core's minimum world, gameplay and narrative capabilities are governed by the Functional Requirements. Creator shall support the approved language-based authoring workflow, project management, diagnostics, playtesting, debugging, game preparation and distribution preparation, without duplicating authoritative product functionality. The graphical Game Designer is an approved future enhancement over the same declarative source, not a prerequisite for initial Creator authoring. See [Creator Architecture](CREATOR_ARCHITECTURE.md).

## Component Relationships and Dependencies

Asterweave shall establish cohesive component responsibilities and controlled, directed dependencies consistent with its modular, engine-centered system architecture.

Components shall depend only upon capabilities necessary to fulfill their approved responsibilities and shall collaborate through applicable documented contracts. Mandatory component dependencies shall not form circular relationships.

The portable engine shall remain independent of its consuming applications, authoring representations and tools, game preparation and distribution tools, physical resource access mechanisms and platform-specific services. The core engine shall remain independently usable without optional first-party extensions.

First-party extensions shall augment authoritative engine capabilities through approved contracts without establishing competing gameplay behavior or state ownership.

Creator and other supporting applications shall reuse applicable authoritative capabilities without introducing reverse dependencies upon themselves. Conversion and game preparation shall remain independently usable without Creator. Creator externally invokes the Build Tool using the common documented contracts. Development-time semantic debugging uses documented applicable execution integration, with authoritative engine suspension and continuation and no reverse dependency on Creator. See [Creator Contract](contracts/CREATOR_CONTRACT.md) and [Public Engine API Contract](contracts/PUBLIC_ENGINE_API_CONTRACT.md#development-time-debugging). [DOC-00107 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561870761).

First-party and independently developed host applications shall utilize the same applicable public engine contracts and retain responsibility for presentation, player interaction and platform-specific services.

Shared functionality shall retain clear authoritative ownership and consistent semantics without requiring premature abstraction, unnecessary shared dependencies or specific implementation structures.

Detailed module organization, interface signatures, extension mechanisms, validation placement and subsystem implementation designs shall be established through subsequent applicable architectural work.

### Dependency Direction

| Consumer | Applicable capabilities used | Constraint |
| --- | --- | --- |
| First-party extension | Core and explicitly defined extension dependencies | Core does not require optional implementations; may coordinate selected extensions through approved contracts |
| Creator | Language converter, validation, engine through playtesting, applicable first-party host converters, build and distribution preparation | Consumed capabilities do not depend on Creator |
| Host | Public engine API and applicable loading, host converter or input interpretation capabilities | No privileged access, presentation-dependent engine logic or competing authoritative state |
| Host converter | Public engine response and authored presentation data | No reverse engine dependency or privileged state access |
| Loading capabilities | Applicable conversion or decryption mechanisms | Engine does not depend on original representations or physical resource access |
| Engine release preparation | Engine source and approved development tools | No inherent gameplay dependency |
| Build and distribution preparation | Compatible precompiled release artifacts, explicit selections, applicable validated definitions and resources | Build Tool is not a gameplay runtime dependency |

Dependencies must be justified by component responsibilities. Components must not depend on undocumented internal details; optional capabilities must not become mandatory indirectly. Shared authoritative functionality shall be reused through controlled interfaces. Build-time dependencies shall not unintentionally become gameplay runtime dependencies. Supporting application dependencies shall not compromise the portable engine boundary.

The core and first-party extensions shall preserve portability and offline operation. The core shall remain free of mandatory optional extension implementations; extension collaboration is not prohibited. Registration, discovery, initialization and lifecycle remain engine architecture decisions.

### Shared Functionality Ownership

| Subject | Authoritative responsibility |
| --- | --- |
| Gameplay behavior and state | Engine |
| Canonical game definition semantics | Approved game definition contracts |
| Definition validation | Authoritative validity requirements and applicable validation capabilities |
| Authoring language conversion | Converter |
| Engine compilation and minification | Engine release preparation |
| Game preparation | Standalone Build Tool |
| Presentation | Host application |
| Physical resource access | Host or applicable supporting application |
| Authoring project management | Creator |

One authoritative behavior does not imply one mandatory shared runtime module. Determine reusable validation placement in applicable subsystem architecture. Do not prescribe a generic utilities layer, shared framework or mandatory dependency merely to centralize functionality.

Approval: [DOC-00099 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497552880).

## System Information Architecture

Asterweave shall establish a canonical representation model in which supported game authoring, conversion, game preparation, distribution and loading workflows preserve the authoritative semantics of canonical JSON game definitions.

Supported authoring and distribution representations shall converge upon canonical game definition semantics without introducing competing authoritative gameplay representations or requiring unnecessary transformation stages.

The portable engine shall consume conforming canonical game definitions independently of their original authoring, storage or distribution representations. Applicable conversion, decryption and physical resource access responsibilities shall remain outside the portable engine.

Authored game definitions, active gameplay state and saved-game data shall maintain distinct responsibilities and lifecycles. Gameplay shall not modify authored game definitions, and authoritative gameplay state shall remain engine-owned and isolated between independent game instances.

| Information category | Authoritative responsibility | Representation |
| --- | --- | --- |
| Authored game definition | Game author | Canonical JSON |
| Authored presentation configuration | Game author | Extensible data within canonical JSON; host-interpreted |
| Language-based game definition | Game author | Declarative authoring language |
| Authoring project information | Creator | Distinct logical development project; physical representation to be determined |
| Precompiled engine functionality | Engine release preparation | Complete minified core and separate minified extension artifacts |
| Encrypted game definition | Build Tool | Separate encrypted JSON file |
| Active gameplay state | Engine | Internal representation to be determined |
| Saved-game data | Engine | Canonical JSON |
| Player interaction requests | Host application | Public engine API contract |
| Gameplay outcomes | Engine | Public engine API contract |
| Presentation resources | Host or applicable authoring project | Host-appropriate representations |

The authored definition has an author-controlled lifecycle. It supplies applicable initial conditions and remains unchanged by gameplay. Active state has an engine-controlled lifecycle, established from applicable initial conditions or valid saved data and modified only through authorized behavior. Saved-game data has an engine-defined, host-stored lifecycle: the engine produces, validates and restores the representation; the host physically stores and retrieves it.

Canonical game definitions and saved-game data are distinct contracts, not interchangeable simply because both use JSON. Canonical JSON does not require internal manipulation of serialized JSON text, immutable structures, event sourcing or database persistence. Internal representations may be selected subsequently without establishing another authoritative gameplay format.

## System Data Flows

The following logical flows describe semantic relationships and acceptance boundaries, not a required sequential execution pipeline. Authoring, preparation, distribution, gameplay and persistence may be undertaken independently as applicable; unnecessary transformations and tools are not required.

### Authoring and Conversion

```text
Direct JSON authoring ------------------------------------------+
Language editor ---------> Authored script --> Converter ------+--> Canonical
Future Game Designer ----/                                          game definition
```

All supported authoring approaches converge on canonical game definition semantics. Direct JSON authoring requires neither Creator nor converter. Language-based authoring uses the authoritative converter independently or through Creator. Within Creator the declarative script is the single authoritative editable source; the future Game Designer creates and modifies that source, using the same converter. Canonical JSON remains authoritative for gameplay. Concrete source transformation mechanisms remain deferred; sequential use of editors on the same source does not require general reverse conversion, simultaneous synchronized editing or switching between independent authoritative representations.

<a name="compilation-and-distribution"></a>

### Game Preparation and Distribution

```text
Engine release preparation --> Complete core + separate extensions
Creator or independent caller --> Definition + explicit selections

Compatible release artifacts + validated definition + selections
                               |
                               v
                       Standalone Build Tool
                               |
                               v
                    Prepared gameplay foundation
                    - Complete core
                    - Selected extensions and dependencies
                    - Separate encrypted JSON definition
                               |
                               v
                    Complete distribution (when requested)
                    - Foundation + compatible host/interface
                    - Applicable loader/converter + resources
```

Engine release preparation compiles and minifies the reusable complete core and separate extension artifacts. The standalone Build Tool validates explicit project or external selections, required dependencies, artifact compatibility and canonical definition requirements without mandatory game-specific compilation or bundling. Encryption preserves canonical semantics; the separate encrypted JSON definition uses a custom file extension. The resulting foundation does not itself supply a particular host or player interface. Complete distributions additionally supply or make available compatible host, interface, applicable host converter and loading capabilities and necessary resources. Build tooling is not required during gameplay.

See [Build Tool Architecture](BUILD_TOOL_ARCHITECTURE.md) and [Distribution Architecture](DISTRIBUTION_ARCHITECTURE.md). [DOC-00106 Decision 1.2.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969) explicitly supersedes mandatory physical selective core compilation and single-file artifact organization; other approved system boundaries remain applicable.

### Game Definition Loading

```text
Plain JSON ---------> Parse/recover as applicable --+
Authoring language -> Convert ----------------------+--> Canonical
Encrypted JSON -----> Decrypt/recover --------------+    semantics
                                                            |
                                                            v
                                            Applicable validity checks
                                                            |
                                                            v
                                            Engine instance acceptance
```

All three supported representations converge on canonical semantics before acceptance for gameplay. Conversion, parsing and decryption do not establish trust. The engine remains independent of original representation, physical resource access, conversion and decryption mechanisms. The diagram identifies logical obligations; it does not prescribe validation placement or an execution order.

Externally supplied information shall satisfy applicable authoritative validation and compatibility requirements before acceptance. Parsing, conversion, compilation, encryption or decryption shall not independently establish validity or trust.

### Gameplay Interactions

```text
Player input -> Host application -> Public engine API -> Portable engine
Portable engine -> Public engine API -> Host converter -> Host presentation

Input: semantic requests; output: outcomes and applicable authored data.
```

Player interactions and gameplay outcomes shall flow through applicable documented public engine contracts. Host applications shall retain responsibility for input interpretation, presentation and physical resource storage and retrieval.

All UI/UX and network-originated engine interactions pass through the documented public engine API. Hosts translate player input into supported requests and present applicable outcomes without independently reproducing authoritative gameplay decisions. Equivalent interactions through typed commands, graphical interactions, dialogue choices or other supported input methods preserve equivalent gameplay semantics.

Host converters are logical external components, not third-party engine extensions. They interpret applicable authored presentation data without requiring engine knowledge of host identity or semantics. Canonical configuration, generic validation and preservation are governed by the [Game Definition Contract](contracts/GAME_DEFINITION_CONTRACT.md#extensible-presentation-configuration); host-specific interpretation by the [Presentation Contract](contracts/PRESENTATION_CONTRACT.md); integration by the [Application Integration Architecture](APPLICATION_INTEGRATION_ARCHITECTURE.md). First-party converters are planned product deliverables; independent converters use the same public contracts. Approval: [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).

### Gameplay Persistence and Restoration

```text
Engine-owned state <--> JSON saved-game data <--> Host-managed storage
                    Save and restore          Physical storage/retrieval
```

The engine produces, validates and restores saved-game data; the host manages physical storage and retrieval. Restoration requires an applicable compatible definition and engine capabilities, not the original authoring environment. Saved-game data remains portable across compatible hosts and independent of physical storage technology. Invalid or incompatible restoration must not compromise existing authoritative state.

The system architecture shall establish logical information flows and ownership boundaries without prescribing mandatory execution pipelines, internal data structures, validation implementation placement, schemas, API signatures or subsystem-specific transformation mechanisms.

Approval for information architecture and data flows: [DOC-00099 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497639014).

## Deployment and Execution Architecture

Asterweave shall establish capability-based deployment and execution boundaries consistent with its modular, engine-centered system architecture.

The system architecture shall distinguish engine development, game authoring, game preparation, playtesting and player gameplay as logical execution contexts. These contexts may coexist without requiring separate applications, processes, repositories or physical environments.

| Context | Participating capabilities | Purpose |
| --- | --- | --- |
| Engine development | Source code, development tooling and tests | Develop and verify Asterweave |
| Engine release preparation | Approved compilation, minification and verification tooling | Prepare reusable release artifacts |
| Game authoring | Creator, external editors, converter and applicable validation | Create and maintain games |
| Game preparation | Standalone Build Tool and applicable distribution capabilities | Validate and prepare games using release artifacts |
| Playtesting | Creator or another compatible host, engine and applicable loading capabilities | Execute games during development |
| Player gameplay | Compatible host, selected engine capabilities, game definition and required resources | Play independently of the authoring environment |

```text
Development environment              Game authoring/preparation
Source, tests, Node.js and npm       Creator or independent workflows
                                     Conversion/game preparation as applicable
                                               |
                                               v
                                     Applicable distribution artifacts
                                               |
                                               v
Compatible gameplay environment
+------------------------------------------------------------------+
| Host, presentation, resource access and platform services        |
| Public engine contracts                                          |
| +--------------------------------------------------------------+ |
| | Portable engine: core and selected first-party extensions    | |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

The diagram separates logical development and gameplay contexts. Playtesting may occur within Creator or another host using the same authoritative engine capabilities. Source-based integration is also permitted; the distribution path does not require game preparation for every workflow.

### Portable Engine Execution Boundary

The portable engine, including applicable first-party extensions, shall execute within compatible ECMAScript environments without inherent dependencies upon a particular operating system, browser, runtime product, presentation technology or platform-specific service.

Development tools, Creator, the Build Tool, conversion and release compilation mechanisms shall not become mandatory gameplay dependencies when their capabilities are unnecessary for the supplied game representation or distribution.

Playtesting and independent gameplay shall utilize authoritative engine functionality through applicable contracts and preserve established gameplay semantics, state ownership and validation boundaries.

Prepared gameplay foundations shall remain independently usable by compatible host applications with applicable loading capabilities. Complete player-facing distributions shall provide or make available the host, interface, loading capabilities and resources necessary for their intended gameplay experience.

Platform-specific services shall remain outside the portable engine. Supporting applications may utilize applicable approved platform facilities and dependencies without compromising engine portability, offline operation or dependency restrictions.

| Within the portable engine | Outside the portable engine |
| --- | --- |
| Gameplay mechanics and rule evaluation | UI, graphics and multimedia |
| Authoritative gameplay state and validation | Physical filesystem access and browser storage |
| Game instance lifecycle and saved-game representation | Physical saved-game storage and platform-specific application lifecycle |
| Public integration contracts and first-party extensions | Network communication and platform-specific cryptography |

The [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md) remain authoritative, including finalized ECMAScript, native ECMAScript modules for engine source and zero third-party engine runtime dependencies. Node.js 26.x LTS and npm are approved development and verification tooling, not inherent gameplay dependencies.

### Illustrative Deployment Scenarios

| Scenario | Applicable execution arrangement |
| --- | --- |
| Direct, uncompiled engine integration | A compatible independent host uses engine modules and canonical JSON without Creator, conversion or compilation |
| Creator playtesting | Creator uses authoritative engine functionality through applicable contracts; gameplay state is distinct from authored definitions |
| Prepared game integration | A compatible host uses the prepared gameplay foundation and applicable loading capabilities without the original development environment |
| Complete player-facing distribution | Supplies or makes available the precompiled engine artifacts, encrypted definition, host/interface and applicable loading capabilities/resources for independent gameplay |

These examples are non-exhaustive and do not establish actual availability, verified compatibility, a particular executable format, installer, directory layout or packaging technology. A language-based definition may use the converter independently of Creator.

### Runtime Dependencies and Offline Operation

| Dependency category | Examples |
| --- | --- |
| Engine development | npm, test infrastructure and approved development tooling |
| Supporting application execution | Creator functionality and applicable approved application dependencies |
| Game preparation | Build Tool, applicable conversion and release artifact consumption |
| Gameplay execution | Selected engine capabilities, compatible host, applicable loading capabilities and resources |

Dependency classification follows actual execution responsibilities rather than manifest labels. A minifier executing within Creator is a Creator runtime dependency even if absent from the engine and resulting game. No new dependency or tooling is approved by this architecture.

Offline gameplay shall not require external services when necessary local capabilities and resources are available. Optional network-enabled host functionality shall not introduce mandatory network dependencies into the portable engine.

Offline operation is a foundational property, not a special mode. Local resources and applicable loading capabilities must be available. Cloud-managed saved games and community-platform integration illustrate optional host-managed connectivity, not product commitments. Remote engine execution, multiplayer infrastructure, mandatory cloud services and networking protocols are not established.

Execution requirements, compatibility limitations and support claims shall conform to established requirements and verification standards. Architectural portability shall not independently establish verified platform compatibility.

Specific runtime products for supporting applications, deployment technologies, distribution layouts, packaging mechanisms and platform support commitments shall remain subject to subsequent applicable architectural and implementation decisions.

Approval: [DOC-00099 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497712656).

## Security and Trust Boundaries

The approved model is consumer-owned security with engine-owned integrity.

**Asterweave protects the integrity of gameplay, not the security of the environment in which gameplay occurs.**

- Host applications own their application and platform security.
- Supporting tools own security concerns arising from their respective execution environments.
- The engine owns data validation, gameplay correctness, encapsulation and state integrity.
- Asterweave does not provide a security sandbox, authentication system, permissions framework or general-purpose security infrastructure.
- Interoperability continues to be governed through shared authoritative contracts.

```text
Host application and execution environment
+------------------------------------------------------------------+
| Host-owned security: independent scripts, authentication,        |
| network services, physical storage, UI and host dependencies     |
|                         |                                        |
|                   Public engine API                              |
|                         v                                        |
| +--------------------------------------------------------------+ |
| | Portable engine: logical integrity boundary                  | |
| | Data validation, safe interpretation, gameplay rules,        | |
| | encapsulation, authoritative state and instance isolation    | |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

This is a responsibility boundary, not a security sandbox. Independently developed hosts may contain executable scripts, network integrations, authentication mechanisms and third-party libraries independent of the engine. Their developers own applicable application, platform and network security, authentication and authorization, physical data protection and host dependencies. First-party hosts and supporting tools retain responsibility for the security of their own software and execution environments.

The engine shall validate externally supplied game definitions, saved-game data and public API inputs as applicable before relying on them; enforce supported gameplay operations, preserve state integrity and isolate instances; and interpret authored definitions as data rather than arbitrary executable JavaScript. Syntactically valid JSON can still contain invalid references, prohibited relationships, unsupported operations, excessive resource demands or values violating gameplay invariants. Appropriate handling is required under applicable defensive coding standards. Hosts and extensions shall not bypass controlled interfaces or authoritative state ownership.

First-party origin, prior processing, parsing, conversion or decryption do not establish trust or validity. Encrypted definitions remain subject to authoritative validation after decryption. Encryption and decryption remain proportionate to approved objectives; platform-specific cryptography stays outside the engine. No guarantee of confidentiality against a player controlling the execution environment, protection against reverse engineering, DRM, anti-cheat or complex cryptographic infrastructure is established.

Logical boundaries, encapsulation and documented interfaces do not guarantee isolation from hostile executable code within a shared execution environment. Asterweave does not secure independent host scripts or control behavior outside its engine. This does not waive Asterweave's obligations for its own software under the [Security Policy](../../SECURITY.md), [Defensive Coding and Security](../development/coding/DEFENSIVE_CODING.md) and approved non-functional requirements.

Applicable integrity, failure containment and interoperability obligations remain integrated into their responsible architecture documents and contracts. No separate Security Architecture or Compatibility Architecture document is required. Detailed validation, state protection and cryptographic mechanisms remain for subsequent applicable design.

Approval: [DOC-00099 Decision 1.5 — Revised Option C](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497891688).

## Interoperability and Compatibility

Interoperability is governed by shared authoritative semantics and applicable documented contracts. First-party and independent hosts use the same public engine contracts, without privileged bypass. Supporting components must conform to applicable shared obligations without dependence on undocumented implementation internals.

| Boundary | Architectural expectation |
| --- | --- |
| Game definitions | Equivalent semantics across supported representations |
| Saved games | Portability across compatible hosts and execution environments |
| Public engine API | Consistent applicable integration obligations |
| First-party extensions | Compatible required engine capabilities and documented dependencies |
| Authoring and conversion | Authoritative definition semantics and validity requirements |
| Compiled artifacts | Preserve applicable gameplay semantics and integration contracts |
| Execution environments | Satisfy applicable runtime capability requirements |

Identify and handle applicable incompatible information, unsatisfied capabilities and invalid inputs according to governing contracts. The existing compatibility classifications and verification requirements govern support claims; architectural suitability for browser, terminal, desktop, mobile or other environments does not establish official support. Independent integrators verify their chosen environments. No specific platform support matrix, versioning convention, migration mechanism or support commitment is established.

Approvals: [Decisions 1.3](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497639014), [1.4](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497712656) and [1.5](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497891688).

## Architectural Constraints and Invariants

The following invariants apply across the product.

| Invariant | Architectural consequence |
| --- | --- |
| Semantic equivalence | Supported representations preserve applicable gameplay meaning |
| Authoritative ownership | Components do not establish competing gameplay semantics or state |
| Definition preservation | Gameplay does not modify authored game definitions |
| Instance isolation | Independent instances do not unintentionally share mutable state |
| Validation | Transformation or decryption does not bypass authoritative validity requirements |
| Selective processing | Only capabilities needed for the chosen workflow or representation are required |
| Representation independence | Engine does not depend on original authoring or distribution representations |
| Failure containment | Failed transformations, loading or restoration do not establish invalid authoritative gameplay state |

Apply the approved predictability, reliability and integrity requirements, including equivalent applicable conditions, defined random and time-dependent semantics, and preservation of state consistency. Failure of an independent instance must not compromise unrelated instances. A failed build must not be represented as successful, a failed load must not establish an invalid instance, and unacceptable restoration must not compromise existing state. Invalid or unavailable gameplay interactions are handled through applicable outcome contracts; an unsuccessful interaction may intentionally produce an authorized authored consequence. This does not prescribe transactions, rollback, recovery mechanisms or detailed diagnostic formats.

Preserve approved engineering principles and constraints, including object-oriented preference, encapsulation, SOLID, DRY, proportionate complexity, composability and zero third-party engine runtime dependencies. Follow the [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md) for applicable performance, usability, accessibility, testability and verification expectations. No new numerical targets, universal compatibility claims or detailed implementation commitments are introduced.

## Subsystem Architecture Responsibilities

The system-level architecture provides sufficient foundational boundaries for subsequent subsystem work. No separate system-level technical contract is necessary within the approved DOC-00099 scope. Establish applicable normative contracts and enduring decisions in their responsible subsequent stories; avoid duplicating normative content. Detailed subsystem designs and future implementation require their own approvals.

| Story | Architecture and applicable contract responsibility |
| --- | --- |
| [DOC-00100](https://github.com/ja-sanborn/asterweave/issues/100) | Engine organization, core/extension collaboration, lifecycle, encapsulation and extension contracts |
| [DOC-00101](https://github.com/ja-sanborn/asterweave/issues/101) | Gameplay interactions, rules, outcomes, determinism and failure responsibilities |
| [DOC-00102](https://github.com/ja-sanborn/asterweave/issues/102) | State ownership, mutation, isolation, time/randomness, persistence and saved-game contracts |
| [DOC-00103](https://github.com/ja-sanborn/asterweave/issues/103) | Canonical definitions, validation, normalization and loading contracts — see [Game Definition Architecture](GAME_DEFINITION_ARCHITECTURE.md) and applicable contracts |
| [DOC-00104](https://github.com/ja-sanborn/asterweave/issues/104) | Authoring language, independent conversion, integrated loading and diagnostics — see [Authoring Language Architecture](AUTHORING_LANGUAGE_ARCHITECTURE.md) and applicable contracts |
| [DOC-00105](https://github.com/ja-sanborn/asterweave/issues/105) | Public API, application integration, presentation and platform boundaries |
| [DOC-00106](https://github.com/ja-sanborn/asterweave/issues/106) | Build and distribution, precompiled artifact selection, encryption and packaging responsibilities |
| [DOC-00107](https://github.com/ja-sanborn/asterweave/issues/107) | Creator authoring, validation, playtesting and component integration |

These relationships do not activate the stories or modify native dependencies. Approval: [DOC-00099 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497930433).

## Related Documentation

- [Creator Architecture](CREATOR_ARCHITECTURE.md)
- [Creator Contract](contracts/CREATOR_CONTRACT.md)

- [Build Tool Architecture](BUILD_TOOL_ARCHITECTURE.md)
- [Distribution Architecture](DISTRIBUTION_ARCHITECTURE.md)
- [ADR-00018](decisions/ADR-00018_PRECOMPILED_MODULAR_ENGINE_DISTRIBUTION.md)
- [Application Integration Architecture](APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Public Engine API Contract](contracts/PUBLIC_ENGINE_API_CONTRACT.md)
- [Host Integration Contract](contracts/HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](contracts/PRESENTATION_CONTRACT.md)
- [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659)
- [Authoring Language Architecture](AUTHORING_LANGUAGE_ARCHITECTURE.md)
- [Authoring Language Contract](contracts/AUTHORING_LANGUAGE_CONTRACT.md)
- [Conversion Contract](contracts/CONVERSION_CONTRACT.md)
- [Game Definition Architecture](GAME_DEFINITION_ARCHITECTURE.md)
- [Game Definition Contract](contracts/GAME_DEFINITION_CONTRACT.md)
- [Game Definition Loading Contract](contracts/GAME_DEFINITION_LOADING_CONTRACT.md)
- [Product Overview](../requirements/PRODUCT_OVERVIEW.md)
- [Functional Requirements](../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Engine Architecture](ENGINE_ARCHITECTURE.md) — foundational engine architecture elaborating the approved system boundaries.
- [Engine Extension Contract](contracts/ENGINE_EXTENSION_CONTRACT.md) — applicable first-party extension obligations.
- [Architecture](README.md)
- [Technical Contracts](contracts/README.md)
- [ADR-00001 — Modular Engine-Centered System Architecture](decisions/ADR-00001_MODULAR_ENGINE_CENTERED_SYSTEM_ARCHITECTURE.md)
- [Central Documentation Index](../../DOC_INDEX.md)
- [DOC-00099 — Establish system architecture](https://github.com/ja-sanborn/asterweave/issues/99)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
